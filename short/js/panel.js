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

  /* 글을 쪽으로 나눔 — 스크롤 대신 클릭으로 넘김.
     실제로 본문 칸에 넣어 보며 넘치기 직전까지 채운다(화면 크기에 맞게 쪽 수가 달라짐). */
  const sentences = s => s.split(/(?<=[.!?…”"』」)])\s+/).filter(Boolean);
  const fits = items => { const el = $('pBody'); el.innerHTML = items.map(block).join(''); return el.scrollHeight <= el.clientHeight + 1; };
  const paginate = body => {
    const pages = []; let cur = [];
    const mode = () => $('panel').classList.toggle('compact', pages.length > 0);
    const flush = () => {
      while (cur.length && cur[cur.length - 1][0] === 'hr') cur.pop();
      const tail = [];
      while (cur.length > 1 && cur[cur.length - 1][0] === 'h') tail.unshift(cur.pop());   // 제목만 쪽 끝에 남지 않게
      if (cur.length) pages.push(cur);
      cur = tail; mode();
    };
    mode();
    const queue = [...body];
    while (queue.length) {
      const [k, v] = queue.shift();
      if (k === 'hr' && !cur.length) continue;
      cur.push([k, v]);
      if (fits(cur)) continue;
      cur.pop();
      if (k === 'p' || k === 'q') {                          // 남은 자리에 앞 문장들만 채우고 나머지는 다음 쪽으로
        const ss = sentences(v); let head = '', i = 0;
        for (; i < ss.length; i++) {
          const t = head ? `${head} ${ss[i]}` : ss[i];
          cur.push([k, t]); const ok = fits(cur); cur.pop();
          if (!ok) break; head = t;
        }
        if (head && i < ss.length) { cur.push([k, head]); queue.unshift([k, ss.slice(i).join(' ')]); flush(); continue; }
      }
      if (cur.length) { flush(); queue.unshift([k, v]); continue; }   // 새 쪽에서 다시
      cur.push([k, v]); flush();                                       // 한 쪽보다 긴 덩어리는 그대로(칸 안에서 스크롤)
    }
    flush();
    return pages.length ? pages : [[]];
  };
  let pages = [], pg = 0, post = null;
  const repaginate = () => {           // 창 크기·글꼴이 바뀌면 쪽을 다시 나눔
    if (!post || !document.body.classList.contains('open')) return;
    const keep = pg; pages = paginate(post.body); showPage(keep);
  };
  let t; addEventListener('resize', () => { clearTimeout(t); t = setTimeout(repaginate, 200); });
  document.fonts && document.fonts.ready.then(repaginate);
  function showPage(n) {
    pg = Math.max(0, Math.min(pages.length - 1, n));
    $('pBody').innerHTML = pages[pg].map(block).join('');
    $('pBody').scrollTop = 0;
    $('pgNo').textContent = `${pg + 1} / ${pages.length}`;
    $('pgPrev').disabled = pg === 0;
    $('pgNext').disabled = pg === pages.length - 1;
    $('panel').classList.toggle('compact', pg > 0);              // 둘째 쪽부터는 머리말을 줄임
    $('panel').classList.toggle('last', pg === pages.length - 1); // 마지막 쪽에서만 이전·다음 글
  }

  function show(id) {
    const i = P.findIndex(p => p.id === id), p = P[i];
    if (!p) return close(true);
    $('panel').setAttribute('style', vars(p));
    $('pCover').innerHTML = cover(p);
    $('pTitle').textContent = p.title;
    $('pAuthor').textContent = p.author;
    $('pMeta').textContent = [p.kind, p.date].filter(Boolean).join(' · ');
    post = p; document.body.classList.add('open');   // 본문 칸 크기를 재려면 먼저 열어 둠
    pages = paginate(p.body); showPage(0);
    nav($('pPrev'), P[i - 1], '← 이전 글');
    nav($('pNext'), P[i + 1], '다음 글 →');
    $('panel').scrollTop = 0;
    document.body.classList.add('open');
    $('panel').setAttribute('aria-hidden', 'false');
    document.title = `${p.title} — 짧은 글들`;
  }
  function close(silent) {
    document.body.classList.remove('open');
    $('panel').setAttribute('aria-hidden', 'true');
    document.title = '짧은 글들 — 첫장';
    if (!silent && /^#n\d+$/.test(location.hash)) history.pushState('', '', location.pathname + (last || ''));
  }
  const route = () => {
    const h = location.hash.slice(1);
    if (/^n\d+$/.test(h)) show(h); else { last = location.hash; close(true); }
  };
  $('closePanel').onclick = () => close();
  $('veil').onclick = () => close();
  $('pgPrev').onclick = () => showPage(pg - 1);
  $('pgNext').onclick = () => showPage(pg + 1);
  addEventListener('keydown', e => {
    if (e.key === 'Escape') close();
    else if (document.body.classList.contains('open')) {
      if (e.key === 'ArrowRight') showPage(pg + 1);
      else if (e.key === 'ArrowLeft') showPage(pg - 1);
    }
  });
  addEventListener('hashchange', route);
  SN.open = id => (location.hash = id);
  SN.route = route;
}
