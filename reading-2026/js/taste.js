/* 섹션 4 · taste — 장르 막대 · 작가 순위 · 별점 점그래프 */
(() => {
const { S, $, el, esc } = RA;
const GC = ['#111','#55554F','#8E8E86','#BDBDB5','#2F4A3F','#B5452F','#D7A64B','#6F86A0','#A57E5C','#C9C9C2'];
const total = S.genres.reduce((a, g) => a + g[1], 0);

S.genres.forEach(([g, c], i) => {
  const seg = el('i'); seg.title = `${g} ${c}`;
  seg.style.cssText = `flex:${c};background:${GC[i]};transition-delay:${i * 60}ms`;
  $('#genreBar').append(seg);
  $('#genreList').append(el('li', '', `<span><i class="chip" style="background:${GC[i]}"></i>${g}</span><b>${c} <small>${Math.round(c / total * 100)}%</small></b>`));
});

S.authors.forEach(([a, c]) => $('#authorList').append(el('li', '', `<span>${esc(a)}</span><b>${c}권</b>`)));

const rd = $('#ratingDots');
[5, 4, 3].forEach(r => {
  const c = S.ratings[r] || 0, row = el('div', 'rrow', `<span class="stars">${'★'.repeat(r)}</span>`);
  const dots = el('div', 'dots');
  for (let i = 0; i < c; i++) { const d = el('i'); d.style.transitionDelay = i * 22 + 'ms'; dots.append(d); }
  row.append(dots, el('b', '', c));
  rd.append(row);
});
rd.append(el('p', 'avg', `<strong>${S.avg}</strong>평균 별점`));

$('#taste').classList.add('rv');
})();
