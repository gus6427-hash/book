/* 공통 — 데이터 · 분류 색 · 헬퍼 · 표지 그리기. 모든 파일이 window.SN 하나를 함께 씀 */
{
  const P = window.POSTS || [];
  /* 분류별 표지 색 (배경, 글자). 분류를 바꾸려면 tools 없이 posts.js 의 kind 값을 고치면 됨 */
  const KINDS = {
    '소설':       ['#7a2e22', '#f6ece0'],
    '인문·사회':  ['#2f4a3a', '#eef0e6'],
    '에세이':     ['#c9a46a', '#2a1f12'],
    '글쓰기·기록':['#2b3a55', '#eef1f6'],
    '과학·건축':  ['#5a5f66', '#f3f3f0'],
    '영화':       ['#141414', '#f2f0ea'],
  };
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const short = a => a.replace(/\s*\(.*\)$/, '');
  const col = p => KINDS[p.kind] || ['#333', '#fff'];
  const vars = p => `--c:${col(p)[0]};--t:${col(p)[1]}`;

  /* 실제 표지 · 책등
     cover: 교보문고 표지, spine: 알라딘 책등 (posts.js). 인터넷 이미지를 바로 불러옴.
     이미지를 내려받아 short/covers/n01.jpg · short/spines/n01.jpg 로 저장했다면 LOCAL 을 true 로.
     이미지를 못 불러오면 분류 색 타이포 표지/책등이 그대로 보임. */
  const LOCAL = false;
  const coverSrc = p => LOCAL ? `covers/${p.id}.jpg` : p.cover;
  const spineSrc = p => LOCAL ? `spines/${p.id}.jpg` : p.spine;
  const img = src => src ? `<img src="${esc(src)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">` : '';
  const cover = p =>
    `<div class="cover" style="${vars(p)}"><span class="ck">${esc(p.kind)}</span><span class="ct">${esc(p.title)}</span><span class="ca">${esc(short(p.author))}</span>${img(coverSrc(p))}</div>`;

  window.SN = { P, KINDS, $, esc, short, col, vars, cover, img, spineSrc };
}
