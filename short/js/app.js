/* 시작 — 편수 채우기 · 메뉴 밑줄 · 헤더 선 · 주소로 글 열기 */
{
  const { P, $ } = SN;
  $('noteCount').textContent = String(P.length).padStart(2, '0');
  const top = document.querySelector('.top');
  addEventListener('scroll', () => top.classList.toggle('scrolled', scrollY > 10), { passive: true });
  const links = [...document.querySelectorAll('[data-nav]')];
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.dataset.nav === e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  links.forEach(a => io.observe($(a.dataset.nav)));
  SN.route();
}
