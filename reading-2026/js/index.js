/* 섹션 6 · index — 월별/별점 필터가 있는 전체 목록 + 첫 책·마지막 책 */
(() => {
const { B, N, $, el, esc, MONTHS, stars, fmt } = RA;
let filter = 'all';
const fBox = $('#filters');

[['all', '전체'], ...MONTHS.map((_, i) => [i + 1, `${i + 1}월`]), ['5', '★5']].forEach(([k, label]) => {
  const btn = el('button', k === 'all' ? 'on' : '', label);
  btn.onclick = () => { filter = k; fBox.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === btn)); draw(); };
  fBox.append(btn);
});

function draw() {
  const body = $('#indexBody'); body.innerHTML = '';
  B.filter(b => filter === 'all' || (filter === '5' ? b.rating === 5 : b.m === filter)).forEach(b => {
    const tr = el('tr', '', `<td>${b.id}</td><td class="t">${esc(b.title)}</td><td class="hide-s">${esc(b.author)}</td>
      <td class="hide-s">${b.genres.join(', ')}</td><td>${fmt(b.end)}</td><td class="hide-s">${b.days}</td><td class="r">${stars(b.rating)}</td>`);
    tr.onclick = () => RA.openPanel(b.i);
    body.append(tr);
  });
}
draw();

$('#firstNote').textContent = `${B[0].note} — 『${B[0].title}』`;
$('#lastNote').textContent = `${B[N-1].note} — 『${B[N-1].title}』`;
})();
