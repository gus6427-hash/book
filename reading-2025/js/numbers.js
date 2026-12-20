/* 섹션 2 · numbers — 숫자 8칸, 섹션에 들어올 때마다 0부터 다시 카운트업 */
(() => {
const { B, S, $, el, esc, MONTHS } = RA;
const topAuthor = S.authors[0], longB = B.find(b => b.id === S.longest.id);
const peak = S.months.indexOf(Math.max(...S.months));

const NUMS = [
  ['Books finished',   S.total,          '권',  '한 해 동안 끝까지 읽은 책'],
  ['Average rating',   S.avg,            '/ 5', `별 다섯 ${S.ratings[5]}권 · 넷 ${S.ratings[4]}권 · 셋 ${S.ratings[3]}권`],
  ['Busiest month',    peak + 1,         '월',  `${peak + 1}월에만 ${S.months[peak]}권`],
  ['Reading days',     S.totalDays,      '일',  '책마다 읽은 날수를 모두 더하면'],
  ['Most read author', topAuthor[1],     '권',  `${topAuthor[0]} — 다음은 ${S.authors[1][0]} ${S.authors[1][1]}권`],
  ['Longest read',     S.longest.days,   '일',  `『${longB.title}』`],
  ['Read in a day',    S.sameDay,        '권',  '시작한 날 덮은 책'],
  ['Genres',           S.genres.length,  '개',  `가장 많은 건 ${S.genres[0][0]} ${S.genres[0][1]}권`]
];

let run = 0;   // 진행 중인 애니메이션을 새 것으로 바꿀 때 쓰는 번호
function countUp(node, delay) {
  const v = +node.dataset.v, dec = String(v).includes('.') ? 2 : 0, u = node.querySelector('small').outerHTML, my = run;
  const t0 = performance.now() + delay;
  const step = t => { if (my !== run) return;
    const k = Math.min(1, Math.max(0, (t - t0) / 1400)), e = 1 - (1 - k) ** 4;
    node.innerHTML = (v * e).toFixed(dec) + u; if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
const reset = () => { run++; box.querySelectorAll('.v').forEach(n => n.innerHTML = (String(n.dataset.v).includes('.') ? '0.00' : '0') + n.querySelector('small').outerHTML); };

const box = $('#nums');
NUMS.forEach(([k, v, u, d]) => {
  const n = el('div', 'num rv');
  n.innerHTML = `<span class="k">${k}</span><span class="v" data-v="${v}">0<small>${u}</small></span><span class="d">${esc(d)}</span>`;
  box.append(n);
});

// 섹션이 화면에 들어오면 재생, 완전히 벗어나면 0으로 되돌려 다음 방문 때 다시 재생
new IntersectionObserver(([e]) => {
  if (e.isIntersecting) { run++; box.querySelectorAll('.v').forEach((n, i) => countUp(n, i * 70)); }
  else reset();
}, { threshold: .25 }).observe(box);
})();
