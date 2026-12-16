/* 분류 — 분류별 권수 막대와 책등 */
{
  const { P, KINDS, $, esc, img, spineSrc } = SN;
  const H = 200;   // 책등 높이(px). 너비는 실제 책등 비율 × 1.6 (너무 얇지 않게)
  const w = p => Math.round(Math.min(64, Math.max(20, p.ratio * H * 1.6)));
  const max = Math.max(...Object.keys(KINDS).map(k => P.filter(p => p.kind === k).length));
  $('kindList').innerHTML = Object.entries(KINDS).map(([k, [c, t]]) => {
    const ps = P.filter(p => p.kind === k);
    return `<div class="kind" style="--c:${c};--t:${t}"><h3>${esc(k)}<small>${ps.length} NOTES</small></h3><div>
      <div class="bar"><i style="width:${ps.length / max * 100}%"></i></div>
      <div class="spines">${ps.map(p => `<button data-id="${p.id}" title="${esc(p.title)}" style="width:${w(p)}px"><span>${esc(p.title)}</span>${img(spineSrc(p))}</button>`).join('')}</div></div></div>`;
  }).join('');
  $('kindList').addEventListener('click', e => { const b = e.target.closest('button'); if (b) SN.open(b.dataset.id); });
}
