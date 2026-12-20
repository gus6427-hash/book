/* 문장들 — 책 25권마다 한 문장, 5개씩 5쪽. 클릭으로 쪽을 넘김.
   CURATED 에 [글 번호: 문장] 을 적으면 그 문장을 쓰고, 없는 책은 글 속 인용문(없으면 첫 문장)을 자동으로 씀. */
{
  const { P, $, esc, short, vars } = SN;
  const PER = 5;
  const CURATED = {
    n11: '혼의 눈물은 차갑구나. 그토록 참을성 있게 긴 숨을 들이쉬는 나무들의 입과 코로, 저렇게 세찬 비가 퍼붓고 있다.',
    n19: '통나무, 사람이 결박되어 있는 통나무 말이다.',
    n18: '기억이란 때때로 내게 가장 귀중한 감정적 자산 중 하나가 되었고, 살아가기 위한 실마리가 되기도 했다.',
    n12: '단지 잊고 있었을 뿐이다. 이를테면 소설이란 무엇보다 하나의 이야기라는 사실을, 소설은 ‘소설처럼’ 읽어야 한다는 사실을.',
    n09: '사랑이란 어디 있을까? 팔딱팔딱 뛰는 나의 가슴속에 있지.',
    n22: '악으로 악을 무찌른 자리에는 악이 남는다.',
    n21: '상대가 실패하고 방황하더라도 다시 돌아올 때까지 기다려 주는 여백, 그게 사랑이래요.',
    n06: '인간은 인간적인 장소에서 살 권리가 있다.',
    n20: '청춘에게는 체력이 있다. 비교적 읽을 힘이 있다. 그래서 나는 읽는다.',
    n07: '웃고 싶어 영화관을 찾았지만 끝내 웃을 수 없었다.',
  };
  /* 자동 고르기: 글 속 인용문 → 본문 문단 순으로, 번호·영문뿐인 줄은 건너뛰고 첫 문장(15~120자)을 씀 */
  const first = s => {
    const t = s.replace(/^\d+\.\s*/, '').replace(/ \/+ /g, ' ').trim();
    const sent = t.split(/(?<=[.!?”’』」])\s/)[0];
    return /[가-힣]/.test(sent) && sent.length >= 15 && sent.length <= 120 ? sent : null;
  };
  const auto = p => {
    for (const [k, v] of p.body) {                 // 인용문은 통째로(150자 이하)
      if (k !== 'q') continue;
      const t = v.replace(/^\d+\.\s*/, '').trim();
      if (/[가-힣]/.test(t) && t.length >= 15 && t.length <= 150) return t;
    }
    for (const [k, v] of p.body) if (k === 'lead' || k === 'p') { const s = first(v); if (s) return s; }
    return p.title;
  };
  const items = P.map(p => [p, CURATED[p.id] || auto(p)]);
  const pages = Math.ceil(items.length / PER);
  let pg = 0;

  const render = () => {
    $('lineList').innerHTML = items.slice(pg * PER, pg * PER + PER).map(([p, s], i) =>
      `<button class="line" data-id="${p.id}" style="${vars(p)}"><span class="ln">${String(pg * PER + i + 1).padStart(2, '0')}</span><q>${esc(s)}</q><span class="src"><b>${esc(p.title)}</b> · ${esc(short(p.author))}</span></button>`).join('');
    $('linePager').innerHTML =
      `<button data-go="${pg - 1}" ${pg === 0 ? 'disabled' : ''}>← 이전</button>` +
      `<span class="nums">${Array.from({ length: pages }, (_, i) => `<button data-go="${i}" aria-current="${i === pg}">${i + 1}</button>`).join('')}</span>` +
      `<button data-go="${pg + 1}" ${pg === pages - 1 ? 'disabled' : ''}>다음 →</button>`;
  };
  $('lineList').addEventListener('click', e => { const b = e.target.closest('button'); if (b) SN.open(b.dataset.id); });
  $('linePager').addEventListener('click', e => {
    const b = e.target.closest('button[data-go]'); if (!b || b.disabled) return;
    pg = +b.dataset.go; render();
    $('lines').scrollIntoView({ block: 'start' });   // 새 쪽의 첫 문장이 보이게
  });
  render();
}
