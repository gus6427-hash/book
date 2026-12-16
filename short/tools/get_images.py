# -*- coding: utf-8 -*-
"""짧은 글들 — 표지·책등 이미지 내려받기 (한 번만 실행)

  short 폴더의 get_images.bat 을 더블클릭하거나,
  short 폴더에서:  python tools/get_images.py

  posts.js 에 적힌 교보문고 표지(cover)와 알라딘 책등(spine)을
  short/covers/n01.jpg, short/spines/n01.jpg 로 저장하고,
  다 받으면 js/core.js 의 LOCAL 을 true 로 바꿔 내려받은 파일을 쓰게 합니다.
"""
import json, os, re, sys, time, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))   # short 폴더
HEAD = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36"}

def load_posts():
    s = open(os.path.join(ROOT, "posts.js"), encoding="utf-8").read()
    s = s[s.index("window.POSTS"):]
    return json.loads(s[s.index("["): s.rindex("]") + 1])

def get(url, dest):
    ref = "https://www.aladin.co.kr/" if "aladin" in url else "https://product.kyobobook.co.kr/"
    req = urllib.request.Request(url, headers={**HEAD, "Referer": ref})
    with urllib.request.urlopen(req, timeout=20) as r:
        data = r.read()
    if len(data) < 500:
        raise ValueError("이미지가 너무 작음")
    with open(dest, "wb") as f:
        f.write(data)
    return len(data)

def main():
    posts = load_posts()
    os.makedirs(os.path.join(ROOT, "covers"), exist_ok=True)
    os.makedirs(os.path.join(ROOT, "spines"), exist_ok=True)
    fail = []
    for p in posts:
        for kind, url in (("covers", p.get("cover")), ("spines", p.get("spine"))):
            if not url:
                continue
            dest = os.path.join(ROOT, kind, p["id"] + ".jpg")
            if os.path.exists(dest) and os.path.getsize(dest) > 500:
                print(f"  있음   {kind}/{p['id']}.jpg  {p['title']}")
                continue
            try:
                n = get(url, dest)
                print(f"  받음   {kind}/{p['id']}.jpg  {p['title']}  ({n // 1024}KB)")
            except Exception as e:
                fail.append(f"{kind}/{p['id']} {p['title']}: {e}")
                print(f"  실패   {kind}/{p['id']}.jpg  {p['title']}  — {e}")
            time.sleep(0.3)

    core = os.path.join(ROOT, "js", "core.js")
    if not fail:
        s = open(core, encoding="utf-8").read()
        s = re.sub(r"const LOCAL = (true|false);", "const LOCAL = true;", s)
        open(core, "w", encoding="utf-8").write(s)
        print("\n완료: 이미지 50개를 모두 받았고, 이제 내려받은 파일을 씁니다 (js/core.js 의 LOCAL = true).")
    else:
        print(f"\n{len(fail)}개를 받지 못했습니다. 인터넷 연결을 확인하고 다시 실행하세요 (받은 파일은 건너뜁니다).")
        for f in fail:
            print("  -", f)

if __name__ == "__main__":
    main()
    if sys.platform.startswith("win"):
        input("\n엔터를 누르면 창이 닫힙니다.")
