/* 공통: 헬퍼 · 계절 팔레트 · 표지/책등 그리기 · 등장 효과
   모든 섹션 스크립트는 window.RA 하나를 함께 씁니다. */
(() => {
const B = window.BOOKS, N = B.length;
const $ = (s, r = document) => r.querySelector(s);
const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const SEASON = m => m===12||m<=2 ? '겨울' : m<=5 ? '봄' : m<=8 ? '여름' : '가을';
/* 달마다 4색 — 책 색은 이 안에서만 고른다 */
const PAL = {
  1:['#E6EBEE','#2B3A4A','#A9BBC8','#C9472E'],  2:['#DDD8EA','#3E3550','#F1E8DC','#B86B77'],
  3:['#E4EDD3','#F2C7C9','#5F8550','#F1E2A0'],  4:['#F4D5D9','#93BF8E','#F1E3B6','#3F6B4E'],
  5:['#CDE2B2','#2F6B3A','#F3EBC9','#E07A5F'],  6:['#A2CCC4','#1F4E5F','#ECE6CC','#F0B23D'],
  7:['#2E7FB8','#F2D25E','#E8F2F2','#E4572E'],  8:['#EF8C3C','#1B8F82','#FFF1D3','#B9503A'],
  9:['#D8C49F','#8C5E3C','#E9DFC8','#5B6C3A'],  10:['#B9502F','#E2A857','#4A3B2C','#EFE4D2'],
  11:['#8A7F72','#3B3A36','#D8D1C6','#9E3B2E'], 12:['#1E3A34','#B22234','#ECE9E2','#C9A86A']
};
const hash = s => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
const lum = hex => { const n = parseInt(hex.slice(1), 16), f = v => { v /= 255; return v <= .03928 ? v/12.92 : ((v+.055)/1.055)**2.4; };
  return .2126*f(n>>16) + .7152*f(n>>8&255) + .0722*f(n&255); };

B.forEach((b, i) => {
  b.i = i; b.m = +b.end.slice(5, 7);
  const p = PAL[b.m], h = hash(b.title);
  b.bg = p[h % 4]; b.acc = p[(h % 4 + 1 + (h >> 3) % 3) % 4];
  if (b.acc === b.bg) b.acc = p[(h + 2) % 4];
  b.ink = lum(b.bg) > .32 ? '#151515' : '#F7F5EF';
  // 책등 두께: 실사 책등이 있으면 실제 책의 비율(폭/높이), 없으면 보통 책 두께에 읽은 날수만큼 살짝 더함
  b.ratio = b.ratio || Math.min(.13, .06 + b.days * .0012);
  b.thick = b.ratio * 340;
  b.tall = 0.9 + (h % 11) / 100;                              // 책마다 키를 조금씩 다르게
});

const stars = r => '★'.repeat(r) + '☆'.repeat(5 - r);
const fmt = d => d.slice(5).replace('-', '.');
const vars = b => `--c-bg:${b.bg};--c-ink:${b.ink};--c-acc:${b.acc}`;
// 실제 표지에서 뽑은 책등 색(b.sp)이 있으면 그 색, 없으면 계절 팔레트
const spVars = b => b.sp ? `--c-bg:${b.sp.bg};--c-ink:${b.sp.ink};--c-acc:${b.sp.acc}` : vars(b);
B.forEach(b => { b.spineBg = b.sp ? b.sp.bg : b.bg; });
const chip = m => `<i class="chip" style="background:${PAL[m][0]};box-shadow:inset 0 0 0 1px rgba(0,0,0,.12)"></i>`;

/* 표지: covers/ 의 내려받은 파일 → 안 되면 교보문고 링크 → 그래도 없으면 타이포 표지 */
function cover(b, w) {
  const len = b.title.length, fs = w * (len < 7 ? .14 : len < 13 ? .11 : len < 20 ? .09 : .075);
  const d = el('div', 'cover'); d.style.cssText = vars(b);
  d.innerHTML = `<span class="c-no">No.${b.id} — ${MONTHS[b.m-1].slice(0,3).toUpperCase()}</span>
    <span class="c-title" style="font-size:${fs}px">${esc(b.title)}</span><i class="c-mark"></i>
    <span class="c-author">${esc(b.author)}</span>`;
  const srcs = [b.img, b.cover].filter(Boolean);
  if (!srcs.length) return d;
  const img = new Image(); img.alt = b.title; img.loading = 'lazy'; img.referrerPolicy = 'no-referrer';
  img.onload = () => d.classList.add('has-img');
  img.onerror = () => { srcs.shift(); srcs.length ? (img.src = srcs[0]) : img.remove(); };
  img.src = srcs[0]; d.prepend(img);
  return d;
}
function spineArt(b, variant) {
  if (b.spine) {                       // 책등 실사 이미지 (열두 달 선반은 그 크기에 맞춰 선명하게 만든 spines/m/ 사용)
    const src = variant === 'm' && b.spineM ? b.spineM : b.spine;
    const s = el('div', 'spine-art photo'); s.style.backgroundImage = `url("${src}")`;
    s.setAttribute('aria-label', b.title);
    return s;
  }
  const s = el('div', 'spine-art' + (b.sp ? ' real' : '')); s.style.cssText = spVars(b);
  s.innerHTML = `<i class="s-band"></i><span class="s-title">${esc(b.title)}</span><span class="s-author">${esc(b.author.split(/[\/,]/)[0].trim())}</span><i class="s-mark"></i>`;
  return s;
}

/* 화면에 들어오면 .in 을 붙이고, 각 섹션이 등록한 onReveal 을 실행 */
let io;
function observe() {
  io = io || new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    e.target.dispatchEvent(new CustomEvent('reveal'));
    io.unobserve(e.target);
  }), { threshold: .18 });
  document.querySelectorAll('.rv:not(.in)').forEach(x => io.observe(x));
}

window.RA = { B, N, S: window.STATS, $, el, esc, MONTHS, SEASON, PAL, stars, fmt, cover, spineArt, chip, observe,
  openPanel: () => {}, panelOpen: () => document.body.classList.contains('open'), onResize: [] };
})();
