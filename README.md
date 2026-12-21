# Truth의 기록장

읽고 기록하는 개인 사이트. 빌드 과정 없는 정적 사이트(HTML · CSS · JS)라 폴더를 그대로 올리면 됩니다.

## 구성
| 경로 | 내용 |
|---|---|
| `index.html` + `assets/home.css` · `assets/home.js` · `assets/speckle.svg` | 첫 화면 — 잉크 반점 흰 종이 위 흑백 포스터풍, 소주제 버튼 |
| `short/` | 짧은 글들 — 서평 25편의 작은 사이트 (메뉴: 서가 · 분류 · 문장 · 목록, 책을 누르면 오른쪽에 글). 글 내용은 `short/posts.js`, 섹션별 모양은 `short/css/`, 동작은 `short/js/` |
| `reading-2026/` | 2026 독서 결산 (자세한 구성은 `reading-2026/README.md`) |
| `reading-2025/` | 2025 독서 결산 — 2026과 같은 디자인·구성 (자세한 구성은 `reading-2025/README.md`) |
| `travel/` | 여행 기록 — 다녀온 곳의 풍경과 짧은 기록. 여행지는 `travel/trips.js` 배열에 한 곳씩 추가 (장소·지역·날짜·한 줄·풍경 사진·블로그 주소). 공통 `css/base.css`·`header.css`, 카드 `css/travel.css` · `js/travel.js` |

- 소주제 버튼은 `index.html`의 `<nav class="links">` 안에 있습니다. 준비 중인 항목은 `<div class="card off">`, 열린 항목은 `<a class="card" href="폴더/index.html">`. 카드 왼쪽 책등 색은 `style="--spine:#색"`.
- 짧은 글들의 표지·책등은 교보문고·알라딘 이미지입니다(`short/posts.js`의 cover·spine). 불러오지 못하면 분류 색 타이포 표지가 대신 보입니다.
- 표지·책등 내려받기: `short/get_images.bat` 더블클릭 (또는 short 폴더에서 `python tools/get_images.py`). 교보문고 표지와 알라딘 책등을 `short/covers/`, `short/spines/`에 저장하고 내려받은 파일을 쓰도록 바꿉니다.
- 분류 이름과 색은 `short/js/core.js`의 `KINDS`, 글마다의 분류는 `short/posts.js`의 `kind`.
- 짧은 글 주소: `short/index.html#n01` ~ `#n25` (제목 가나다순)
- 각 소주제 페이지는 왼쪽 위 `← 기록장` 버튼으로 첫 화면에 돌아옵니다.

## 내 컴퓨터에서 보기
이 폴더에서 `python -m http.server` 실행 후 http://localhost:8000

## GitHub Pages로 배포
1. 이 폴더를 GitHub 저장소로 올립니다 (`.nojekyll` 포함).
2. 저장소 Settings → Pages → Branch를 `main` / `(root)`로 저장.
3. 1–2분 뒤 `https://<아이디>.github.io/<저장소>/` 가 첫 화면, `…/reading-2026/`·`…/reading-2025/` 가 독서 결산입니다.
