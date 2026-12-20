/* 취향 집합소 첫 페이지 — 여행 일기 곳 수를 trips.js 에서 채움 */
{
  const n = (window.TRIPS || []).length;
  document.getElementById('tripCount').textContent = n;
}
