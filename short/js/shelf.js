/* 서가 — 분류 칩으로 거르기 + 표지 격자 */
{
  const { P, KINDS, $, esc, short, cover } = SN;
  $('covers').innerHTML = P.map(p =>
    `<li data-k="${esc(p.kind)}"><button data-id="${p.id}">${cover(p)}<span class="cap"><b>${esc(p.title)}</b><span>${esc(short(p.author))}</span></span></button></li>`).join('');
  const kinds = ['전체', ...Object.keys(KINDS)];
  const n = k => k === '전체' ? P.length : P.filter(p => p.kind === k).length;
  $('chips').innerHTML = kinds.map((k, i) => `<button aria-pressed="${i === 0}" data-k="${esc(k)}">${esc(k)}<i>${n(k)}</i></button>`).join('');
  $('chips').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $('chips').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
    $('covers').querySelectorAll('li').forEach(li => li.classList.toggle('hide', b.dataset.k !== '전체' && li.dataset.k !== b.dataset.k));
  });
  $('covers').addEventListener('click', e => { const b = e.target.closest('button'); if (b) SN.open(b.dataset.id); });
}
