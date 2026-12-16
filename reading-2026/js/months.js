/* 섹션 3 · months — 열두 달 선반 + 이달의 한 권 */
(() => {
const { B, $, el, esc, MONTHS, SEASON, stars, spineArt, chip } = RA;
const box = $('#monthRows');

/* 책등 크기 — height: 기본 높이(px) · widen: 실제 두께 비율을 몇 배로 넓힐지 · min/max: 두께 하한·상한(px) */
const SPINE = { height: 250, widen: 1.7, min: 24, max: 60 };

for (let m = 1; m <= 12; m++) {
  const list = B.filter(b => b.m === m);
  const row = el('div', 'mrow rv');

  const label = el('div', 'mlabel', `<span class="mn">${String(m).padStart(2,'0')}${chip(m)}</span>
    <span class="me">${MONTHS[m-1]} · ${SEASON(m)}</span><span class="mc">${list.length} books</span>`);

  const shelf = el('div', 'mshelf');
  list.forEach(b => {
    const s = el('button', 'mspine'); s.setAttribute('aria-label', b.title);
    // 책등을 한눈에 고를 수 있게: 실제 두께 비율은 살리되 전체를 키우고, 아무리 얇아도 24px 이상
    const h = Math.round(SPINE.height * b.tall);
    s.style.cssText = `width:${Math.min(SPINE.max, Math.max(SPINE.min, Math.round(b.ratio * h * SPINE.widen)))}px;height:${h}px`;
    s.append(spineArt(b, 'm'), el('span', 'tip', esc(b.title)));
    s.onclick = () => RA.openPanel(b.i);
    shelf.append(s);
  });

  // 이달의 한 권: 별점 높은 순, 같으면 오래 붙든 책
  const pick = [...list].sort((a, b) => b.rating - a.rating || b.days - a.days)[0];
  const pk = el('button', 'mpick', `<span class="pk-k">${m}월의 책</span><span class="pk-t">${esc(pick.title)}</span>
    <span class="pk-n">${esc(pick.note)}</span><span class="pk-s">${stars(pick.rating)} · ${pick.days}일</span>`);
  pk.onclick = () => RA.openPanel(pick.i);
  shelf.append(pk);

  row.append(label, shelf);
  box.append(row);
}
})();
