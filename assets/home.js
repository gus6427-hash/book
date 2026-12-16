/* 첫 화면 — 짧은 글들 편수만 posts.js 에서 채움 */
{
  const n = (window.POSTS || []).length;
  if (n) document.getElementById('shortCount').textContent = n;
}
