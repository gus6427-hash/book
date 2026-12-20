/* 여행 일기 — trips.js 의 데이터를 카드로 그림 */
{
  const list = [...(window.TRIPS || [])].sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  const el = document.getElementById('trips');
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const only = u => /^(https?:\/\/|photos\/)/.test(u || '');   // 안전한 주소만

  document.getElementById('tripCount').textContent = String(list.length).padStart(2, '0');

  if (!list.length) {
    el.outerHTML = '<div class="empty"><b>아직 채우는 중입니다</b>다녀온 곳을 하나씩 기록해 둘게요.</div>';
  } else {
    el.innerHTML = list.map(t => `
      <li class="trip">
        <div class="ph${only(t.photo) ? '' : ' none'}">${only(t.photo) ? `<img src="${esc(t.photo)}" alt="${esc(t.place)} 풍경" loading="lazy">` : 'NO PHOTO'}</div>
        <div class="meta"><span>${esc(t.region)}</span><span>${esc(t.date)}</span></div>
        <h3>${esc(t.place)}</h3>
        ${t.note ? `<p>${esc(t.note)}</p>` : ''}
        ${only(t.link) ? `<a class="more" href="${esc(t.link)}" target="_blank" rel="noopener">블로그에서 읽기 →</a>` : ''}
      </li>`).join('');
  }

  const top = document.querySelector('.top');
  const onScroll = () => top.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
}
