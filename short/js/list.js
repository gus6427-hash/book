/* 목록 — 분류별 원형 그래프 + 5개씩 쪽으로 나눈 번호·제목·저자·분류.
   그래프 범례를 누르면 그 분류만 보고, 다시 누르면 전체로 돌아옴. */
{
  const { P, KINDS, $, esc, short, vars } = SN;
  const PER = 5;
  let kind = null, pg = 0;
  $('listCount').textContent = P.length;

  /* 원형 그래프 (도넛) — 분류 색 그대로 */
  const R = 70, C = 2 * Math.PI * R;
  const counts = Object.keys(KINDS).map(k => [k, P.filter(p => p.kind === k).length]).filter(([, n]) => n);
  const donut = () => {
    let acc = 0;
    const arcs = counts.map(([k, n]) => {
      const len = n / P.length * C, off = -acc; acc += len;
      const dim = kind && kind !== k ? ' dim' : '';
      return `<circle class="arc${dim}" data-k="${esc(k)}" cx="90" cy="90" r="${R}" fill="none" stroke="${KINDS[k][0]}" stroke-width="26"
        stroke-dasharray="${Math.max(len - 2, 0.5)} ${C - Math.max(len - 2, 0.5)}" stroke-dashoffset="${off}" transform="rotate(-90 90 90)"><title>${esc(k)} ${n}권</title></circle>`;
    }).join('');
    const total = kind ? counts.find(([k]) => k === kind)[1] : P.length;
    $('donut').innerHTML =
      `<svg viewBox="0 0 180 180" role="img" aria-label="분류별 권수 원형 그래프">${arcs}
        <text x="90" y="${kind ? 90 : 101.5}" class="dn">${total}<tspan class="un" dx="2">권</tspan></text>${kind ? `<text x="90" y="110" class="dl">${esc(kind)}</text>` : ''}</svg>
       <ul class="legend">${counts.map(([k, n]) =>
        `<li><button data-k="${esc(k)}" aria-pressed="${kind === k}" style="--c:${KINDS[k][0]}"><i></i><span>${esc(k)}</span><b>${n}</b><em>${Math.round(n / P.length * 100)}%</em></button></li>`).join('')}</ul>`;
  };

  const render = () => {
    const rows = P.map((p, i) => [p, i]).filter(([p]) => !kind || p.kind === kind);
    const pages = Math.max(1, Math.ceil(rows.length / PER));
    pg = Math.min(pg, pages - 1);
    $('rows').innerHTML = rows.slice(pg * PER, pg * PER + PER).map(([p, i]) =>
      `<li><button data-id="${p.id}" style="${vars(p)}"><span class="no">${String(i + 1).padStart(2, '0')}</span><b>${esc(p.title)}</b><span class="au">${esc(short(p.author))}</span><span class="kd">${esc(p.kind)}</span></button></li>`).join('');
    $('listPager').innerHTML = pages < 2 ? '' :
      `<button data-go="${pg - 1}" ${pg === 0 ? 'disabled' : ''}>← 이전</button>` +
      `<span class="nums">${Array.from({ length: pages }, (_, i) => `<button data-go="${i}" aria-current="${i === pg}">${i + 1}</button>`).join('')}</span>` +
      `<button data-go="${pg + 1}" ${pg === pages - 1 ? 'disabled' : ''}>다음 →</button>`;
    donut();
  };

  $('rows').addEventListener('click', e => { const b = e.target.closest('button'); if (b) SN.open(b.dataset.id); });
  $('listPager').addEventListener('click', e => {
    const b = e.target.closest('button[data-go]'); if (!b || b.disabled) return;
    pg = +b.dataset.go; render();
    $('list').scrollIntoView({ block: 'start' });
  });
  $('donut').addEventListener('click', e => {
    const t = e.target.closest('[data-k]'); if (!t) return;
    kind = kind === t.dataset.k ? null : t.dataset.k; pg = 0; render();
  });
  render();
}
