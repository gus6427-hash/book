/* 문장 — 오래 남은 문장 10개. 바꾸려면 아래 목록에서 [글 번호, 문장] 을 고치면 됨 */
{
  const { P, $, esc, short, vars } = SN;
  const PICK = [
    ['n11', '혼의 눈물은 차갑구나. 그토록 참을성 있게 긴 숨을 들이쉬는 나무들의 입과 코로, 저렇게 세찬 비가 퍼붓고 있다.'],
    ['n19', '통나무, 사람이 결박되어 있는 통나무 말이다.'],
    ['n18', '기억이란 때때로 내게 가장 귀중한 감정적 자산 중 하나가 되었고, 살아가기 위한 실마리가 되기도 했다.'],
    ['n12', '단지 잊고 있었을 뿐이다. 이를테면 소설이란 무엇보다 하나의 이야기라는 사실을, 소설은 ‘소설처럼’ 읽어야 한다는 사실을.'],
    ['n09', '사랑이란 어디 있을까? 팔딱팔딱 뛰는 나의 가슴속에 있지.'],
    ['n22', '악으로 악을 무찌른 자리에는 악이 남는다.'],
    ['n21', '상대가 실패하고 방황하더라도 다시 돌아올 때까지 기다려 주는 여백, 그게 사랑이래요.'],
    ['n06', '인간은 인간적인 장소에서 살 권리가 있다.'],
    ['n20', '청춘에게는 체력이 있다. 비교적 읽을 힘이 있다. 그래서 나는 읽는다.'],
    ['n07', '웃고 싶어 영화관을 찾았지만 끝내 웃을 수 없었다.'],
  ];
  const by = Object.fromEntries(P.map(p => [p.id, p]));
  $('lineList').innerHTML = PICK.filter(([id]) => by[id]).map(([id, s], i) => {
    const p = by[id];
    return `<button class="line" data-id="${id}" style="${vars(p)}"><span class="ln">${String(i + 1).padStart(2, '0')}</span><q>${esc(s)}</q><span class="src"><b>${esc(p.title)}</b> · ${esc(short(p.author))}</span></button>`;
  }).join('');
  $('lineList').addEventListener('click', e => { const b = e.target.closest('button'); if (b) SN.open(b.dataset.id); });
}
