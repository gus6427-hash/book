/* 섹션 1 · shelf — 한 권씩 빠져나와 표지로 도는 3D 책장
   페이지 스크롤과는 따로 움직인다: 버튼 · 드래그/스와이프 · 가로 휠 · 방향키 · 책등 클릭 · 월 표시 */
(() => {
const { B, N, $, el, MONTHS, SEASON, stars, fmt, cover, spineArt, chip } = RA;

/* ── 넘김 속도 (밀리초) ─────────────────────────────
   step : 한 권 옆으로 넘어갈 때 걸리는 시간. 작을수록 빠름 (예: 350 빠름 · 600 보통 · 900 느림)
   max  : 월 표시처럼 여러 권을 한 번에 건너뛸 때의 최대 시간
   멀리 갈수록 조금씩 길어지되 max 를 넘지 않음. 화면 주사율과 상관없이 같은 속도. */
const SPEED = { step: 600, max: 1400 };
const sec = $('#shelf'), wrap = $('#books'), cap = $('#caption'), scene = $('.scene', sec);
let H, W, GAP, items = [], pref = [];
let target = 0, pos = 0, cur = -1;

/* 책 한 권 = 앞표지 · 책등 · 뒤표지 · 페이지 단면 2개로 된 상자 */
function makeBook(b, T, h) {
  const bk = el('div', 'book');
  bk.style.cssText = `width:${W}px;height:${h}px;margin:${-h/2 + (H - h)/2}px 0 0 ${-W/2}px`;
  const face = (cls, css, child) => { const f = el('div', 'face ' + cls); f.style.cssText = css; if (child) f.append(child); return f; };
  const sh = el('div', 'shadow'); sh.style.cssText = `width:${W*1.1}px;top:${h - 9}px`;
  bk.append(
    sh,
    face('', `width:${W}px;height:${h}px;background:${b.spineBg};transform:rotateY(180deg) translateZ(${T/2}px)`),
    face('pages', `width:${T}px;height:${h-6}px;top:3px;left:${(W-T)/2}px;transform:rotateY(90deg) translateZ(${W/2-2}px)`),
    face('pages', `width:${W-4}px;height:${T}px;top:${(h-T)/2}px;transform:rotateX(90deg) translateZ(${h/2-2}px)`),
    face('spine', `width:${T}px;height:${h}px;left:${(W-T)/2}px;transform:rotateY(-90deg) translateZ(${W/2}px)`, spineArt(b)),
    face('front', `width:${W}px;height:${h}px;transform:translateZ(${T/2}px)`, cover(b, W))
  );
  bk.addEventListener('click', () => { if (moved) return; b.i === cur ? RA.openPanel(b.i) : goTo(b.i); });
  return bk;
}

function build() {
  wrap.innerHTML = ''; items = []; pref = [];
  const vh = innerHeight, vw = innerWidth;
  H = Math.round(Math.min(380, vh * .4, vw * .62)); W = Math.round(H * .68); GAP = Math.max(18, W * .12);
  const k = H / 340;
  $('.floor', sec).style.top = `calc(50% + ${H/2}px)`;
  let acc = 0;
  B.forEach(b => {
    const h = Math.round(H * b.tall), T = Math.max(8, Math.round(b.ratio * h));
    pref.push(acc + T / 2); acc += T + 2;
    const bk = makeBook(b, T, h);
    wrap.append(bk); items.push({ el: bk, T });
  });
  render(true);
}

function render(force) {
  const p = pos, fl = Math.floor(p), fr = p - fl;
  const Sp = pref[fl] + ((pref[Math.min(N-1, fl+1)] ?? pref[fl]) - pref[fl]) * fr;
  const span = innerWidth / 2 + 60;
  items.forEach((it, i) => {
    const d = i - p, m = Math.min(1, Math.abs(d)), s = Math.sign(d);
    const x = s * (W / 2 + GAP) * m + (pref[i] - Sp);
    if (Math.abs(x) - it.T > span) { it.el.classList.add('far'); return; }
    it.el.classList.remove('far');
    it.el.style.transform = `translate3d(${x}px,0,${-(W/2) * m + (1 - m) * 40}px) rotateY(${90 * m}deg)`;
  });
  $('#trackBar').style.width = (p / (N - 1) * 100) + '%';
  const c = Math.round(p);
  if (c !== cur || force) setCaption(c);
}

function setCaption(c) {
  cur = c; const b = B[c];
  $('#curMonth').innerHTML = `${chip(b.m)}${String(b.m).padStart(2,'0')} — ${MONTHS[b.m-1]} · ${SEASON(b.m)}`;
  $('#curNo').textContent = `${b.id} / ${N}`;
  document.querySelectorAll('.tick').forEach(t => t.classList.toggle('on', +t.dataset.m === b.m));
  $('#prevBook').disabled = c === 0; $('#nextBook').disabled = c === N - 1;
  cap.classList.add('swap');
  clearTimeout(setCaption.t);
  setCaption.t = setTimeout(() => {
    $('.cap-title', cap).textContent = b.title;
    $('.cap-sub', cap).textContent = `${b.author}  ·  ${fmt(b.start)} — ${fmt(b.end)}  ·  ${stars(b.rating)}`;
    $('.cap-note', cap).textContent = b.note;
    cap.classList.remove('swap');
  }, 160);
}

const clamp = v => Math.min(N - 1, Math.max(0, v));
const ease = t => 1 - (1 - t) ** 3;           // 빠르게 출발해 부드럽게 멈춤
let anim = null;                                 // { from, to, t0, dur }
const goTo = i => {
  target = clamp(Math.round(i));
  const dist = Math.abs(target - pos);
  if (dist < .001) return;
  const dur = Math.min(SPEED.max, SPEED.step * (1 + Math.log2(Math.max(1, dist)) * .35));
  anim = { from: pos, to: target, t0: performance.now(), dur };
};
function loop(now) {
  if (anim) {
    const k = Math.min(1, (now - anim.t0) / anim.dur);
    pos = anim.from + (anim.to - anim.from) * ease(k);
    if (k === 1) anim = null;
    render();
  } else if (drag && moved && Math.abs(target - pos) > .0005) {   // 드래그 중에는 손가락을 바로 따라감
    pos = target; render();
  }
  requestAnimationFrame(loop);
}

/* 버튼 · 월 표시 */
$('#prevBook').onclick = () => goTo(cur - 1);
$('#nextBook').onclick = () => goTo(cur + 1);
const ticks = $('#ticks');
for (let m = 1; m <= 12; m++) {
  const first = B.findIndex(b => b.m === m);
  if (first < 0) continue;
  const t = el('button', 'tick', `${m}<span>월</span>`);
  t.dataset.m = m; t.style.left = (first / (N - 1) * 100) + '%';
  t.setAttribute('aria-label', `${m}월 첫 책으로`);
  t.onclick = () => goTo(first);
  ticks.append(t);
}

/* 드래그 · 스와이프: 손가락을 따라 책이 움직이고, 놓으면 가까운 책에 멈춤 */
let drag = null, moved = false;
scene.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, t: target }; moved = false; });
addEventListener('pointermove', e => {
  if (!drag) return;
  const dx = e.clientX - drag.x;
  if (!moved && Math.abs(dx) < 6) return;
  if (!moved && Math.abs(e.clientY - drag.y) > Math.abs(dx)) { drag = null; return; }   // 세로로 밀면 페이지 스크롤
  moved = true; anim = null; target = clamp(drag.t - dx / 26);
});
addEventListener('pointerup', () => { if (drag && moved) goTo(target); drag = null; setTimeout(() => moved = false, 0); });

/* 트랙패드 가로 스크롤 — 세로 스크롤은 그대로 페이지로 */
let acc = 0;
scene.addEventListener('wheel', e => {
  if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
  e.preventDefault(); acc += e.deltaX;
  if (Math.abs(acc) > 40) { goTo(cur + Math.sign(acc)); acc = 0; }
}, { passive: false });

/* 방향키: 책장이 화면 대부분을 차지할 때만 */
addEventListener('keydown', e => {
  if (RA.panelOpen()) return;
  const r = sec.getBoundingClientRect();
  if (r.top > innerHeight * .4 || r.bottom < innerHeight * .6) return;
  if (e.key === 'ArrowRight') { e.preventDefault(); goTo(cur + 1); }
  if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(cur - 1); }
  if (e.key === 'Enter') RA.openPanel(cur);
});

build(); render(true); requestAnimationFrame(loop);
RA.onResize.push(build);
})();
