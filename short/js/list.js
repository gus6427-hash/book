/* 목록 — 번호 · 제목 · 저자 · 분류 */
{
  const { P, $, esc, short, vars } = SN;
  $('listCount').textContent = P.length;
  $('rows').innerHTML = P.map((p, i) =>
    `<li><button data-id="${p.id}" style="${vars(p)}"><span class="no">${String(i + 1).padStart(2, '0')}</span><b>${esc(p.title)}</b><span class="au">${esc(short(p.author))}</span><span class="kd">${esc(p.kind)}</span></button></li>`).join('');
  $('rows').addEventListener('click', e => { const b = e.target.closest('button'); if (b) SN.open(b.dataset.id); });
}
