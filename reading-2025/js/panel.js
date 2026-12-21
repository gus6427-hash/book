/* 상세 패널 — 표지 · 정보 표 · 한줄평, 이전/다음, Esc */
(() => {
const { B, N, $, MONTHS, SEASON, stars, cover } = RA;
let cur = 0;

function open(i) {
  cur = i; const b = B[i];
  const pc = $('#panelCover'); pc.innerHTML = ''; pc.append(cover(b, Math.min(400, innerWidth * .4)));
  $('#pNo').textContent = `No.${b.id} — ${MONTHS[b.m-1]} · ${SEASON(b.m)}`;
  $('#pTitle').textContent = b.title;
  $('#pAuthor').textContent = b.author;
  $('#pMeta').innerHTML = [['Started', b.start.replace(/-/g, '.')], ['Finished', b.end.replace(/-/g, '.')],
    ['Days', b.days + '일'], ['Genre', b.genres.join(', ')], ['Rating', stars(b.rating)]]
    .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
  $('#pNote').textContent = b.note;
  $('#pPrev').style.visibility = i ? '' : 'hidden';
  $('#pNext').style.visibility = i < N - 1 ? '' : 'hidden';
  document.body.classList.add('open'); $('#panel').setAttribute('aria-hidden', 'false');
}
function close() { document.body.classList.remove('open'); $('#panel').setAttribute('aria-hidden', 'true'); }

$('#closePanel').onclick = close; $('#veil').onclick = close;
$('#pPrev').onclick = () => open(cur - 1); $('#pNext').onclick = () => open(cur + 1);
addEventListener('keydown', e => {
  if (!RA.panelOpen()) return;
  if (e.key === 'Escape') close();
  if (e.key === 'ArrowRight' && cur < N - 1) open(cur + 1);
  if (e.key === 'ArrowLeft' && cur > 0) open(cur - 1);
});

RA.openPanel = open;
})();
