/* 헤더 메뉴 — 어디서든 원하는 섹션으로 바로 이동
   가까우면 부드럽게 스크롤, 멀면(긴 책장을 건너뛸 때) 잠깐 흐렸다가 바로 도착 */
(() => {
const links = [...document.querySelectorAll('[data-nav]')];
const top = document.querySelector('.top');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

function go(id, push = true) {
  const el = document.getElementById(id);
  if (!el) return;
  const y = el.getBoundingClientRect().top + scrollY - (id === 'shelf' ? 0 : 64);
  const far = Math.abs(y - scrollY) > innerHeight * 2.5;
  if (push) history.replaceState(null, '', '#' + id);
  if (!far || reduce) { scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' }); return; }
  document.body.classList.add('jumping');
  setTimeout(() => {
    scrollTo({ top: y, behavior: 'auto' });
    requestAnimationFrame(() => document.body.classList.remove('jumping'));
  }, 200);
}
RA.go = go;

// 메뉴 · 로고 · '맨 위로' 등 data-nav 가 붙은 링크 모두
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const id = a.getAttribute('href').slice(1) || 'top';
  e.preventDefault();
  go(id);
  a.closest('nav')?.scrollTo?.({ left: a.offsetLeft - 40, behavior: 'smooth' });
});

// 지금 보고 있는 섹션의 메뉴에 밑줄
const nav = top.querySelector('nav');
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  links.forEach(a => {
    const on = a.dataset.nav === e.target.id;
    a.classList.toggle('on', on);
    if (on && nav.scrollWidth > nav.clientWidth) nav.scrollTo({ left: a.offsetLeft - 40, behavior: 'smooth' });
  });
}), { rootMargin: '-45% 0px -50% 0px' });
links.forEach(a => io.observe(document.getElementById(a.dataset.nav)));

// 스크롤하면 헤더 아래 가는 선
addEventListener('scroll', () => top.classList.toggle('scrolled', scrollY > 20), { passive: true });

// 주소에 #섹션 이 붙어 들어오면 그 자리로
if (location.hash.length > 1) setTimeout(() => go(location.hash.slice(1), false), 300);
})();
