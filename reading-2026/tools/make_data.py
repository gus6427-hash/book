import json, datetime as dt, collections, sys

G = {"Fiction":"소설","Essay":"에세이","Pilosophy":"철학","Self-Help":"자기계발",
     "social politics":"사회·정치","Science Fiction":"SF","economic":"경제",
     "science":"과학","Historical":"역사","Poetry":"시"}
rows = []
for line in open(sys.argv[1], encoding="utf-8"):
    line = line.rstrip("\n")
    if not line: continue
    t,a,s,e,g,r,c = line.split("\t")
    sd, ed = dt.date.fromisoformat(s), dt.date.fromisoformat(e)
    assert sd <= ed, t
    rows.append(dict(title=t, author=a, start=s, end=e,
        genres=[G[x] for x in g.split(",")], rating=int(r), note=c.strip(),
        days=(ed-sd).days+1))
rows.sort(key=lambda b:(b["end"], b["start"]))
for i,b in enumerate(rows): b["id"] = f"{i+1:02d}"
import os
cv = os.path.join(os.path.dirname(os.path.abspath(__file__)), "covers.tsv")
if os.path.exists(cv):
    isbn = dict(l.split("\t") for l in open(cv, encoding="utf-8").read().split("\n") if l and not l.startswith("#"))
    for b in rows:
        if b["id"] in isbn: b["cover"] = f"https://contents.kyobobook.co.kr/sih/fit-in/458x0/pdt/{isbn[b['id']]}.jpg"
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
for b in rows:   # covers/<id>.jpg 로 내려받은 표지가 있으면 그것을 먼저 쓴다
    if os.path.exists(os.path.join(root, "covers", b["id"] + ".jpg")): b["img"] = f"covers/{b['id']}.jpg"

# 책등 색: 표지 왼쪽 가장자리(실제 책등과 이어지는 부분)의 색 + 표지에서 가장 눈에 띄는 색
def spine_colors(path):
    from PIL import Image
    im = Image.open(path).convert("RGB").resize((60, 90))
    px = [im.getpixel((x, y)) for x in range(0, 4) for y in range(4, 86)]
    px.sort(key=sum); bg = px[len(px) // 2]
    q = Image.open(path).convert("RGB").resize((40, 60)).quantize(6).convert("RGB")
    cols = sorted(q.getcolors(), reverse=True)
    dist = lambda a, c: sum((x - y) ** 2 for x, y in zip(a, c)) ** .5
    acc = next((c for n, c in cols if dist(c, bg) > 70), cols[0][1])
    lum = (0.299 * bg[0] + 0.587 * bg[1] + 0.114 * bg[2]) / 255
    hexc = lambda c: "#%02x%02x%02x" % c
    return {"bg": hexc(bg), "acc": hexc(acc), "ink": "#151515" if lum > .55 else "#f7f5ef"}
try:
    from PIL import Image
    for b in rows:
        if "img" in b: b["sp"] = spine_colors(os.path.join(root, b["img"]))
        sp = os.path.join(root, "spines", b["id"] + ".jpg")   # 교보문고 책등 실사 (spines/<id>.jpg)
        if os.path.exists(sp):
            w, h = Image.open(sp).size
            b["spine"] = f"spines/{b['id']}.jpg"; b["ratio"] = round(w / h, 4)
            # 열두 달 선반용 선명한 책등: 화면에 보일 크기의 3배로 미리 고품질 리샘플 + 선명화
            # (js/months.js 의 SPINE = { height: 250, widen: 1.7, min: 24, max: 60 } 과 맞춰 둘 것)
            from PIL import ImageFilter
            hh = 7
            for ch in b["title"]: hh = (hh * 31 + ord(ch)) & 0xffffffff
            dh = round(250 * (0.9 + (hh % 11) / 100)); dw = min(60, max(24, round(b["ratio"] * dh * 1.7)))
            os.makedirs(os.path.join(root, "spines", "m"), exist_ok=True)
            mp = os.path.join(root, "spines", "m", b["id"] + ".jpg")
            Image.open(sp).convert("RGB").resize((dw * 3, dh * 3), Image.LANCZOS) \
                .filter(ImageFilter.UnsharpMask(radius=1.2, percent=90, threshold=2)).save(mp, quality=94, subsampling=0)
            b["spineM"] = f"spines/m/{b['id']}.jpg"
except ImportError:
    print("Pillow 가 없어 책등 색은 계절 팔레트로 둡니다 (pip install pillow)")

n=len(rows); months=collections.Counter(int(b["end"][5:7]) for b in rows)
gen=collections.Counter(g for b in rows for g in b["genres"])
rat=collections.Counter(b["rating"] for b in rows)
def norm(a):
    for k in ["에리히 프롬","도스토"]:
        if k in a: return "에리히 프롬" if k=="에리히 프롬" else "표도르 도스토옙스키"
    if a=="김화영": return "알베르 카뮈"
    return a
au=collections.Counter(norm(b["author"]) for b in rows)
longest=max(rows,key=lambda b:b["days"])
stats=dict(total=n, avg=round(sum(b["rating"] for b in rows)/n,2),
  months=[months.get(m,0) for m in range(1,13)],
  genres=gen.most_common(), ratings={k:rat[k] for k in (5,4,3)},
  authors=[x for x in au.most_common() if x[1]>1],
  longest=dict(id=longest["id"],days=longest["days"]),
  sameDay=sum(1 for b in rows if b["days"]==1),
  totalDays=sum(b["days"] for b in rows))
print(json.dumps(stats,ensure_ascii=False))
with open(sys.argv[2],"w",encoding="utf-8") as f:
    f.write("/* 2026 독서일지 (Notion) — 자동 생성. 표지: covers/<id>.jpg (내려받은 파일) → 없으면 교보문고 링크(tools/covers.tsv 의 ISBN) */\n")
    f.write("window.BOOKS = "+json.dumps(rows,ensure_ascii=False,indent=1)+";\n")
    f.write("window.STATS = "+json.dumps(stats,ensure_ascii=False)+";\n")
