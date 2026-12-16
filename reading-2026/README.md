# 2026 독서결산 (reading-2026)

[Truth의 기록장](../index.html)의 소주제 중 하나입니다.

노션 「2026 - 독서일지」로 만든 한 페이지 독서 결산. 빌드 과정 없는 정적 사이트(HTML · CSS · JS)라 그대로 올리면 됩니다.

## 구성
상단 메뉴의 섹션마다 CSS·JS 파일이 하나씩 있습니다. 고칠 섹션의 파일만 열면 됩니다.

| 섹션 | CSS | JS |
|---|---|---|
| 공통 (변수·섹션 제목·푸터) | `css/base.css` | `js/core.js` (헬퍼·계절 팔레트·표지 그리기) |
| 헤더 메뉴 (섹션 이동) | `css/header.css` | `js/nav.js` |
| 표지·책등 그림 | `css/book-art.css` | `js/core.js` |
| shelf (스크롤 3D 책장 · 넘김 속도는 맨 위 `SPEED`) | `css/shelf.css` | `js/shelf.js` |
| numbers | `css/numbers.css` | `js/numbers.js` |
| months (열두 달 선반) | `css/months.css` | `js/months.js` |
| taste (장르·작가·별점) | `css/taste.css` | `js/taste.js` |
| favourites (별 다섯 서가) | `css/favourites.css` | `js/favourites.js` |
| index (전체 목록) | `css/index.css` | `js/index.js` |
| 상세 패널 | `css/panel.css` | `js/panel.js` |
| 시작 (헤더 카운터·메뉴 밑줄·리사이즈) | — | `js/app.js` |

- `spines/` — 교보문고 책등 실사 이미지 (`01.jpg` = 책 번호). 없는 책은 표지 색으로 만든 책등을 씁니다. 책 두께도 이 이미지 비율을 따릅니다.
- `spines/m/` — 열두 달 선반용 선명한 책등 (`make_data.py`가 `spines/`에서 화면 크기의 3배로 리샘플·선명화해 자동 생성). 크기는 `js/months.js`의 `SPINE` 값과 맞춰 둡니다.
- `js/books.js` — 책 데이터와 통계 (자동 생성)
- `covers/` — 교보문고에서 내려받은 표지 (`01.jpg` = 책 번호). 파일이 없는 책은 교보문고 링크(`tools/covers.tsv`의 ISBN)로, 그것도 없으면 타이포 표지로 보입니다. 표지를 바꾸려면 같은 이름의 jpg로 덮어쓰고 데이터를 다시 만드세요.
- `tools/` — 데이터 다시 만들기: `reading-2026` 폴더에서 `python tools/make_data.py tools/books.tsv js/books.js` (books.tsv = 책 목록, covers.tsv = 표지 ISBN)

스크립트는 모듈이 아니라 일반 스크립트라 `index.html`을 더블클릭해도 열립니다. 모든 파일은 `window.RA` 하나를 함께 쓰고, `index.html`의 스크립트 순서(books → core → nav → panel → 섹션들 → app)를 지켜야 합니다.

## 내 컴퓨터에서 보기
Book 폴더(사이트 맨 위)에서 `python -m http.server` 실행 후 http://localhost:8000/reading-2026/

## 배포
사이트 전체 배포 방법은 맨 위 `README.md`를 보세요.
