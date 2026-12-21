/* 섹션 6 · index — 월별 필터가 있는 전체 목록(5개씩 쪽 넘김) + 첫 책·마지막 책 */
(() => {
const { B, N, $, el, esc, MONTHS, stars, fmt } = RA;
const PER = 5;
let filter = 'all', pg = 0;
const fBox = $('#filters');

[['all', '전체'], ...MONTHS.map((_, i) => [i + 1, `${i + 1}월`]).filter(([m]) => B.some(b => b.m === m))].forEach(([k, label]) => {
  const btn = el('button', k === 'all' ? 'on' : '', label);
  btn.onclick = () => { filter = k; pg = 0; fBox.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === btn)); draw(); };
  fBox.append(btn);
});

function draw() {
  const body = $('#indexBody'); body.innerHTML = '';
  const rows = B.filter(b => filter === 'all' || b.m === filter);
  const pages = Math.max(1, Math.ceil(rows.length / PER));
  pg = Math.min(pg, pages - 1);
  $('#indexPager').innerHTML = pages < 2 ? '' :
    `<button data-go="${pg - 1}" ${pg === 0 ? 'disabled' : ''}>← 이전</button><span>${pg + 1} / ${pages}</span><button data-go="${pg + 1}" ${pg === pages - 1 ? 'disabled' : ''}>다음 →</button>`;
  rows.slice(pg * PER, pg * PER + PER).forEach(b => {
    const tr = el('tr', '', `<td>${b.id}</td><td class="t">${esc(b.title)}</td><td class="hide-s">${esc(b.author)}</td>
      <td class="hide-s">${b.genres.join(', ')}</td><td>${fmt(b.end)}</td><td class="hide-s">${b.days}</td><td class="r">${stars(b.rating)}</td>`);
    tr.onclick = () => RA.openPanel(b.i);
    body.append(tr);
  });
}
$('#indexPager').onclick = e => {
  const b = e.target.closest('button[data-go]'); if (!b || b.disabled) return;
  pg = +b.dataset.go; draw();
};
draw();

$('#firstNote').textContent = `${B[0].note} — 『${B[0].title}』`;
$('#lastNote').textContent = `${B[N-1].note} — 『${B[N-1].title}』`;
})();
