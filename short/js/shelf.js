/* 서가 — 분류 칩으로 거르기 + 표지를 한 줄로 늘어놓은 가로 서가 */
{
  const { P, KINDS, $, esc, short, cover } = SN;
  const kinds = ['전체', ...Object.keys(KINDS)];
  const n = k => k === '전체' ? P.length : P.filter(p => p.kind === k).length;
  $('chips').innerHTML = kinds.map((k, i) => `<button aria-pressed="${i === 0}" data-k="${esc(k)}">${esc(k)}<i>${n(k)}</i></button>`).join('');

  const render = k => {
    const items = k === '전체' ? P : P.filter(p => p.kind === k);
    $('covers').innerHTML = items.map(p =>
      `<li><button data-id="${p.id}">${cover(p)}<span class="cap"><b>${esc(p.title)}</b><span>${esc(short(p.author))}</span></span></button></li>`).join('');
    $('covers').scrollLeft = 0;
  };
  $('chips').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $('chips').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
    render(b.dataset.k);
  });
  $('covers').addEventListener('click', e => { const b = e.target.closest('button[data-id]'); if (b) SN.open(b.dataset.id); });
  render('전체');
}
