/* 분류 — 분류별 권수 막대와 책등. 소설·인문사회 / 에세이·글쓰기기록·과학건축·영화, 두 줄로 나란히 */
{
  const { P, KINDS, $, esc, img, spineSrc } = SN;
  const ROWS = [['소설', '인문·사회'], ['에세이', '글쓰기·기록', '과학·건축', '영화']];
  const H = 200;   // 책등 높이(px). 너비는 실제 책등 비율 × 1.6 (너무 얇지 않게)
  const w = p => Math.round(Math.min(64, Math.max(20, p.ratio * H * 1.6)));
  const max = Math.max(...Object.keys(KINDS).map(k => P.filter(p => p.kind === k).length));
  const kind = k => {
    const [c, t] = KINDS[k], ps = P.filter(p => p.kind === k);
    const size = ps.reduce((s, p) => s + w(p) + 6, 0);   // 책등이 한 줄로 다 들어가는 너비 — 칸 너비의 비율로 씀
    return `<div class="kind" style="--c:${c};--t:${t};flex:${size} 1 ${size}px"><h3>${esc(k)}<small>${ps.length}권</small></h3>
      <div class="bar"><i style="width:${ps.length / max * 100}%"></i></div>
      <div class="spines">${ps.map(p => `<button data-id="${p.id}" title="${esc(p.title)}" style="width:${w(p)}px"><span>${esc(p.title)}</span>${img(spineSrc(p))}</button>`).join('')}</div></div>`;
  };
  $('kindList').innerHTML = ROWS.map(r => `<div class="kind-row">${r.filter(k => KINDS[k]).map(kind).join('')}</div>`).join('');
  $('kindList').addEventListener('click', e => { const b = e.target.closest('button'); if (b) SN.open(b.dataset.id); });
}
