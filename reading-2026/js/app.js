/* 마지막에 실행: 헤더 카운터 · 등장 효과 시작 · 창 크기 변경 */
(() => {
const { N, $ } = RA;

// MY LIBRARY [00] → [64]
const c = $('#libCount'), t0 = performance.now();
const tick = t => { const k = Math.min(1, (t - t0) / 1600);
  c.textContent = String(Math.round(N * (1 - (1 - k) ** 3))).padStart(2, '0'); if (k < 1) requestAnimationFrame(tick); };
requestAnimationFrame(tick);

RA.observe();

let rT;
addEventListener('resize', () => { clearTimeout(rT); rT = setTimeout(() => RA.onResize.forEach(f => f()), 200); });
})();
