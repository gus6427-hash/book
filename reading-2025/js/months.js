/* 섹션 3 · months — 열두 달 선반 + 이달의 한 권. 달을 묶어 한 줄에: 1 / 2·3 / 4·5·6 / 7·8·9 / 10·11·12 */
(() => {
const { B, $, el, esc, MONTHS, SEASON, stars, spineArt, chip } = RA;
const box = $('#monthRows');
const GROUPS = [[1], [2, 3], [4, 5, 6], [7, 8, 9], [10, 11, 12]];

/* 책등 크기 — height: 기본 높이(px) · widen: 실제 두께 비율을 몇 배로 넓힐지 · min/max: 두께 하한·상한(px) */
const SPINE = { height: 250, widen: 1.7, min: 24, max: 60 };
const spineW = b => Math.min(SPINE.max, Math.max(SPINE.min, Math.round(b.ratio * Math.round(SPINE.height * b.tall) * SPINE.widen)));

GROUPS.forEach(g => {
  const row = el('div', 'mgroup rv');
  g.forEach(m => {
    const list = B.filter(b => b.m === m);
    const size = list.reduce((s, b) => s + spineW(b) + 2, 0) + 24;   // 칸 너비의 비율로 씀 — 책이 많은 달은 넓게
    const cell = el('div', 'mcell'); cell.style.flex = `${size} 1 ${size}px`;

    const label = el('div', 'mlabel', `<span class="mn">${String(m).padStart(2,'0')}${chip(m)}</span>
      <span class="me">${MONTHS[m-1]} · ${SEASON(m)}</span><span class="mc">${list.length}권</span>`);

    const shelf = el('div', 'mshelf');
    list.forEach(b => {
      const s = el('button', 'mspine'); s.setAttribute('aria-label', b.title);
      const h = Math.round(SPINE.height * b.tall);
      s.style.cssText = `width:${spineW(b)}px;height:${h}px`;
      s.append(spineArt(b, 'm'), el('span', 'tip', esc(b.title)));
      s.onclick = () => RA.openPanel(b.i);
      shelf.append(s);
    });

    if (!list.length) {   // 책을 한 권도 끝내지 못한 달
      shelf.style.minHeight = '90px';
      shelf.append(el('p', 'mrest', '이 달은 쉬어 갔습니다'));
      cell.append(label, shelf);
      row.append(cell);
      return;
    }

    // 이달의 한 권: 별점 높은 순, 같으면 오래 붙든 책 — 책장 아래에 놓음
    const pick = [...list].sort((a, b) => b.rating - a.rating || b.days - a.days)[0];
    const pk = el('button', 'mpick', `<span class="pk-k">${m}월의 책</span><span class="pk-t">${esc(pick.title)}</span>
      <span class="pk-n">${esc(pick.note)}</span><span class="pk-s">${pick.days}일</span>`);
    pk.onclick = () => RA.openPanel(pick.i);

    cell.append(label, shelf, pk);
    row.append(cell);
  });
  box.append(row);
});
})();
