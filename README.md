# DropShelf — 디지털 제품 · 템플릿 스토어

enp(`@e0ruv`)가 직접 만든 디지털 제품과 템플릿을 한 선반에 모은 개인 스토어입니다. 빌드 도구 없이 순수 HTML/CSS/JS + JSON으로 동작하고, GitHub Pages에 그대로 올라갑니다.

- 라이브: https://e0ruv.github.io/dropshelf/ (GitHub Pages, `main` / root)
- 로컬 실행: `python3 -m http.server 8000` 후 `http://localhost:8000/`

## 디자인 (화이트 · 라이트 에디토리얼)

- **깔끔한 화이트 스토어**: 배경 `#FFFFFF`, 보조 표면 `#F5F5F7`, 1px 헤어라인 보더 `#E5E5E7`, 본문 잉크 `#111111`, 보조 텍스트 `#6B7280` / `#555558`, Apple 시스템 폰트 스택(`-apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "SF Pro Display", sans-serif`), 숫자는 `tabular-nums`.
- **그라디언트·글로우 0**: 그라디언트 텍스트/배경, 글로우 섀도, 후광 배지, 영문 대문자 아이브로우 슬로건 없음. 주 버튼은 단색 `#111111` + 흰 글자, 필터 활성 상태도 단색 `#111111`. 포인트는 절제된 단색 액센트 `#3182F6` 하나만(아트워크 일부·포커스 링) 사용합니다.
- **평면 SVG 아트워크 8종**(640×360, 인라인 · 외부 이미지 0 · 그라디언트 0): RVC 파형, WaveKit BPM 다이얼+EQ, piggy 저금통+계단 그래프, travel 보딩패스, spend 12개월 막대, preset 페이더 5열, mockup 링크+ORVELL 워드마크, AIRadar 레이더. 모두 `#F5F5F7` 바탕 + 잉크 `#1D1D1F` + 회색 + 단색 액센트.
- **카드**: 흰 표면 + 1px 헤어라인, 호버 시 보더만 짙어지고(`#BDBDC3`) "자세히" 버튼이 `#111111`로 반전. 그림자·컬러 글로우·확대 효과 없음. 상태 배지는 흰 바탕 + 1px 보더 + 작은 점(무료=초록, 테스트=앰버, 준비 중=회색).
- **레이아웃**: 데스크톱 3열(ENP RVC Pro만 2열 피처드 가로 카드) · 태블릿 2열 · 모바일 1열. 390×844 아이폰 16 Pro, 320px 좁은 화면까지 가로 오버플로 0.
- **모바일 모달은 바텀시트**(흰 표면, 20px 상단 라운드), 닫기 버튼은 모달 스크롤 중에도 상단에 고정(`position: sticky`). Esc · 배경 클릭 · 닫기 버튼, 포커스 트랩과 열기 전 포커스 복원 포함.
- **접근성**: 스킵 링크, `aria-pressed` 필터, 스트레치드 타이틀 버튼(카드 전체 클릭 가능), `role="dialog"` · `aria-modal`, `aria-live` 결과 수, `sr-only` 제목.

## 제품 카탈로그 (`data/products.json`)

| # | 제품 | 카테고리 | 상태 | 가격 | 연결 |
|---|---|---|---|---|---|
| 1 | ENP RVC Pro | 오디오·AI | 테스트 모드 | ₩11,900 / 월 | 상세 https://e0ruv.github.io/enp-rvc/ · 구독(Polar 공개 링크, **테스트 모드**) |
| 2 | WaveKit | 오디오·AI | 무료 공개 | ₩0 무료 | https://e0ruv.github.io/wavekit/ |
| 3 | enp-piggy 저축 트래커 템플릿 | 생활·웹 앱 | 무료 공개 | ₩0 무료 공개 | https://e0ruv.github.io/enp-piggy/ |
| 4 | enp-travel 보딩패스 버킷리스트 템플릿 | 생활·웹 앱 | 무료 공개 | ₩0 무료 공개 | https://e0ruv.github.io/enp-travel/ |
| 5 | enp-spend 월 지출 트래커 템플릿 | 생활·웹 앱 | 무료 공개 | ₩0 무료 공개 | https://e0ruv.github.io/enp-spend/ |
| 6 | 보컬 믹싱 프리셋 팩 Vol.1 | 오디오·AI | 출시 준비 중 | 가격 미정 | 결제 버튼 없음(비활성) · "준비 중 · 전역 후 정식 오픈 예정" |
| 7 | 3D 크롬·스트릿 그래픽 목업 팩 | 디자인 | 출시 준비 중 | 가격 미정 | 결제 버튼 없음(비활성) · 스타일 미리보기 → https://e0ruv.github.io/orvell/ |
| 8 | AIRadar | 큐레이션 | 무료 공개 | ₩0 무료 | https://e0ruv.github.io/airadar/ |

- 상태 3종을 카드 배지·상세 모달·상단 스토어 현황에 일관되게 표시합니다: `무료 공개`(초록 점) 5 · `테스트 모드`(앰버 점) 1 · `출시 준비 중`(회색 점) 2.
- **정직성 규칙**: 출시 전 제품에 가짜 결제 버튼·가짜 가격·가짜 다운로드 수·가짜 리뷰·가짜 할인은 없습니다. `coming_soon` 제품은 모달에 비활성 "준비 중" 버튼만 있고 결제 링크가 없습니다(테스트로 검증).
- **Polar 링크**: 저장소·DOM에 허용된 결제 링크는 ENP RVC Pro의 공개 기본 링크 하나뿐입니다. `data/products.json`의 `links.checkout`에 정확히 1회 존재하며, 카드 목록 DOM에는 모달을 열기 전까지 등장하지 않습니다.

## 기능

- **카테고리 필터 필**: `전체 8` · `오디오·AI 3` · `생활·웹 앱 3` · `디자인 1` · `큐레이션 1` (개수는 데이터에서 계산). 푸터 카테고리 링크도 같은 필터를 트리거.
- **제품 카드**: SVG 아트워크 + 상태 배지 + 카테고리 + 제목 + 요약(2줄) + 특징 불릿 + 가격 + "자세히". 카드 어디를 눌러도(타이틀 스트레치드 버튼) 상세 모달이 열립니다.
- **상세 모달**: 큰 아트워크, 카테고리·상태 배지, 이름, 가격 + 가격 안내(테스트 모드/미정), 설명, `포함 · 특징`, `안내 사항`(연한 회색 박스), 상태별 CTA.
  - 테스트 모드: `구독하기 (테스트 모드)` (공개 Polar 링크) + `상세 보기`(enp-rvc)
  - 무료 공개: `무료로 열기` (각 사이트)
  - 출시 준비 중: 비활성 `준비 중 · 전역 후 정식 오픈 예정` (프리셋) / `스타일 미리보기`(ORVELL) + 비활성 `준비 중` (목업)
- **헤더/히어로/푸터**: DropShelf 브랜드 마크(SVG 드롭+선반), `스토어 현황`(상태별 개수 + Polar), 기준일 `2026-12-25`. 푸터 생태계 링크 4개(ENP RVC · WaveKit · AIRadar · ORVELL) + GitHub `@e0ruv`. 이메일은 하드코딩하지 않았습니다.
- **SEO**: `<title>`, `<meta name="description">`, canonical(`https://e0ruv.github.io/dropshelf/`), Open Graph(`og:image` 1200×630 PNG), Twitter Card, JSON-LD(`WebSite` + `ItemList`), `robots.txt`, `sitemap.xml`, SVG 파비콘 + 180px 애플 터치 아이콘.
- **의존성 0**: 외부 폰트·CDN·이미지 없음. 모든 아이콘/아트워크가 인라인 SVG 또는 저장소 내 SVG/PNG.
- **CSS**: 전부 라이트 테마(`css/store.css`) — `linear-gradient`/`radial-gradient` 0건, 컬러 글로우 섀도 0건, 다크 배경 0건. 상태 배지·버튼·카드는 단색 + 1px 헤어라인.

## 파일 구조

```
index.html            헤더 · 히어로 · 스토어 현황 · 필터/그리드 컨테이너 · 푸터 · 모달 · SEO/JSON-LD
css/store.css         화이트 라이트 테마, 카드/모달/반응형(1024 · 639 · 359px 브레이크포인트)
js/app.js             데이터 로드, 필터, 카드/모달 렌더, 제품별 SVG 아트워크 8종, 키보드/포커스 처리
data/products.json    제품 8종 · 카테고리 · 상태 · 가격 · 링크 · 특징 · 안내
icons/favicon.svg     드롭+선반 심볼 (SVG)
icons/og-image.png    OG/Twitter 이미지 1200×630
icons/apple-touch-icon.png  180×180
robots.txt · sitemap.xml
work/                 로컬 테스트/스크린샷 (gitignore — 저장소에는 올라가지 않음)
```

## 검증

- **로컬 Playwright(`work/test_store.py local`)**: 235/235 통과 — `work/`는 `.gitignore` 대상.
  - 데스크톱 1440×900 · 모바일 390×844 · 좁은 화면 320×568에서 가로 오버플로 0(`scrollWidth <= innerWidth`), 콘솔/페이지 에러 0, 실패 요청 0, 흰 본문 배경(`rgb(255, 255, 255)`).
  - 라이트 락 정적 검사: CSS·아트워크에 gradient 0건, `text-transform`/`uppercase` 0건, 다크 배경 토큰(`#09090d`·`#07070c`) 0건.
  - 필터 5종 카드 수(8/3/3/1/1)와 `aria-pressed`, 카테고리 일치, 필터 후 오버플로 0.
  - RVC 모달: 공개 Polar 링크 정확히 1개 + 문구 `구독하기 (테스트 모드)`, 상세 링크, 가격 안내 `월 ₩11,900 · Polar 결제 심사 중(테스트 모드)`, 특징 4개. DOM·저장소 어디에도 비공개 파트너 링크는 없음(저장소 전체 grep 0건).
  - 무료 5종 모달 링크(href) 검증, 출시 준비 중 2종은 결제 링크 0 + 비활성 버튼, 목업은 ORVELL 미리보기 링크.
  - 모달 열기/닫기(Esc · 닫기 버튼 · 배경 클릭), 열기 시 포커스 이동, 닫은 뒤 포커스 복원, 모달 높이가 뷰포트 안에 들어옴.
  - 저장소 전체 grep으로 비공개 Polar 접두사 0건, 허용 호스트(`e0ruv.github.io`, `github.com`, `buy.polar.sh`) 외 외부 링크 0건.
- **라이브 Playwright(`work/test_store.py live`)**: 198/198 통과 — `https://e0ruv.github.io/dropshelf/` (GitHub Pages `built`, HTTP 200, 커밋 `ec13eb5`). 같은 스위트를 실제 배포 URL에 대해 실행하고 라이브 스크린샷을 저장했습니다:
  - `work/live-mobile-home.png` (390×844)
  - `work/live-desktop-home.png` (1440×900)
  - `work/live-mobile-modal.png` (390×844, RVC 모달)
- 연결된 사이트 HTTP 상태(2026-12-25): enp-rvc · wavekit · enp-piggy · enp-travel · enp-spend · airadar · orvell 모두 200.
