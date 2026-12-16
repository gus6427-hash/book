/* 섹션 5 · favourites — 별 다섯 받은 책을 흰 선반에 비스듬히 세워 진열 (표지 + 책등) */
(() => {
const { B, $, el, cover, spineArt } = RA;
const favs = B.filter(b => b.rating === 5);

function build() {
  const box = $('#favShelves'); box.innerHTML = '';
  const per = innerWidth < 640 ? 3 : 5;
  for (let i = 0; i < favs.length; i += per) {
    const row = el('div', 'fshelf rv');
    favs.slice(i, i + per).forEach(b => {
      const w = Math.max(84, Math.min(170, innerWidth * .13)), h = Math.round(w / .68), T = Math.max(8, Math.round(b.ratio * h));
      const f = el('div', 'fbook'); f.title = b.title; f.style.cssText = `width:${w}px;height:${h}px`;
      const box = el('div', 'fb3d');
      const front = el('div', 'fb-front'); front.style.transform = `translateZ(${T/2}px)`; front.append(cover(b, w));
      const sp = el('div', 'fb-spine'); sp.style.cssText = `width:${T}px;left:${(w-T)/2}px;transform:rotateY(-90deg) translateZ(${w/2}px)`; sp.append(spineArt(b));
      const pg = el('div', 'fb-pages pages'); pg.style.cssText = `width:${T}px;left:${(w-T)/2}px;transform:rotateY(90deg) translateZ(${w/2-2}px)`;
      box.append(pg, sp, front); f.append(box);
      f.onclick = () => RA.openPanel(b.i);
      row.append(f);
    });
    box.append(row);
  }
  RA.observe();
}

build();
RA.onResize.push(build);
})();
