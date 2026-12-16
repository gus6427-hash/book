/* 글 패널 — 주소 끝 #n01 이면 그 글이 열림 (링크로 바로 공유 가능) */
{
  const { P, $, esc, short, vars, cover } = SN;
  const block = ([k, v]) =>
    k === 'h' ? `<h3>${esc(v)}</h3>` :
    k === 'q' ? `<blockquote>${esc(v)}</blockquote>` :
    k === 'lead' ? `<p class="lead">${esc(v).replace(/ \/\/ /g, '<br><br>').replace(/ \/ /g, '<br>')}</p>` :
    k === 'hr' ? '<hr>' : `<p>${esc(v)}</p>`;
  const nav = (el, p, label) => {
    el.innerHTML = p ? `<small>${label}</small><b>${esc(p.title)}</b>` : '';
    el.onclick = p ? () => (location.hash = p.id) : null;
  };
  let last = '';

  function show(id) {
    const i = P.findIndex(p => p.id === id), p = P[i];
    if (!p) return close(true);
    $('panel').setAttribute('style', vars(p));
    $('pCover').innerHTML = cover(p);
    $('pNo').textContent = `NO. ${String(i + 1).padStart(2, '0')} / ${P.length}`;
    $('pTitle').textContent = p.title;
    $('pAuthor').textContent = p.author;
    $('pMeta').textContent = [p.kind, p.date].filter(Boolean).join(' · ');
    $('pBody').innerHTML = p.body.map(block).join('');
    nav($('pPrev'), P[i - 1], '← PREV');
    nav($('pNext'), P[i + 1], 'NEXT →');
    $('panel').scrollTop = 0;
    document.body.classList.add('open');
    $('panel').setAttribute('aria-hidden', 'false');
    document.title = `${p.title} — 짧은 글들`;
  }
  function close(silent) {
    document.body.classList.remove('open');
    $('panel').setAttribute('aria-hidden', 'true');
    document.title = '짧은 글들 — Truth의 기록장';
    if (!silent && /^#n\d+$/.test(location.hash)) history.pushState('', '', location.pathname + (last || ''));
  }
  const route = () => {
    const h = location.hash.slice(1);
    if (/^n\d+$/.test(h)) show(h); else { last = location.hash; close(true); }
  };
  $('closePanel').onclick = () => close();
  $('veil').onclick = () => close();
  addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  addEventListener('hashchange', route);
  SN.open = id => (location.hash = id);
  SN.route = route;
}
