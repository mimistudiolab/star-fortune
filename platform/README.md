# MM 스튜디오 랩 콘텐츠 플랫폼 (MM Studio Lab — Content Platform)

`mimistudiolab.github.io` (repo: `mimistudiolab/star-fortune`) 안의 `/platform/` 웹앱입니다.
한·영 통합 허브, 국내 전용(원화), 글로벌 영문(달러) 세 가지 화면이 **하나의 카탈로그 JSON**(`assets/data/catalog.json`)을 공유합니다.

## 주소

| 화면 | URL |
|---|---|
| ① 한·영 통합 허브 | https://mimistudiolab.github.io/star-fortune/platform/ |
| ② 국내 전용 (₩ · 토스페이먼츠 준비) | https://mimistudiolab.github.io/star-fortune/platform/kr/ |
| ③ 글로벌 영문 ($ · Gumroad Overlay) | https://mimistudiolab.github.io/star-fortune/platform/en/ |

기존 `star-fortune/leo-*/`, `star-fortune/tax-pro/` 페이지와 충돌하지 않습니다.

## 구성

```
platform/
├── index.html                 통합 허브 (한국어/English 토글)
├── kr/index.html              국내 전용 (원화, 토스페이먼츠 결제 모달, 내 서재)
│   ├── success.html           토스 결제 성공 리다이렉트
│   └── fail.html              토스 결제 실패/취소 리다이렉트
├── en/index.html              글로벌 영문 (USD, Gumroad Overlay Checkout)
├── assets/
│   ├── css/platform.css
│   ├── js/config.js           토스페이먼츠 클라이언트 키 설정
│   ├── js/platform.js         카탈로그 렌더 · 모달 · 미리보기 · 내 서재 · 결제
│   ├── js/studio.js           ✍️ 나만의 레오 스튜디오 (4컷 카드 · 선물 카드북)
│   ├── data/catalog.json      ★ 전체 상품 카탈로그 (단일 소스)
│   ├── leo/leo-01..11/        표지·1장면 미리보기 영상·한/영 낭독
│   ├── img/                   Cozy 컬러링북·전자책 표지, 멤버십 커버
│   └── healing/               어른들의 힐링관 (에세이 표지·장면 영상·ASMR·저널링 PDF·컬러링 표지)
└── README.md
```

## 레오 12~20편을 추가할 때 — `catalog.json`에 한 줄만

`assets/data/catalog.json` 의 `leo` 배열에 아래 형식의 객체를 **한 줄**로 추가하면 허브·국내·글로벌 화면에 자동으로 나타납니다.

```json
{"id":"leo-12","num":12,"dir":"leo-12","badge":"NEW STORY","ko":{"title":"…","sub":"…","lines":["…","…"]},"en":{"title":"…","sub":"…","lines":["…","…"]},"cover":"assets/leo/leo-12/cover.webp","video":"assets/leo/leo-12/cover.mp4","audio":{"ko":"assets/leo/leo-12/cover.ko.mp3","en":"assets/leo/leo-12/cover.en.mp3"},"gumroad":"https://mimistudiolab.gumroad.com/l/<slug>","priceUsd":7.99,"freeKo":true}
```

1. `platform/assets/leo/leo-12/` 에 `cover.webp`(표지), `cover.mp4`(표지 1장면 영상), `cover.ko.mp3`·`cover.en.mp3`(표지 낭독)를 넣습니다.
2. `dir` 은 기존 동화 페이지 폴더명(`star-fortune/leo-12/`)입니다. **전체 열람하기** 링크는 `readerBase + dir + '/'` 로 자동 생성됩니다.
3. `gumroad` 상품 URL(`$7.99`)을 넣으면 글로벌 화면의 Buy 버튼이 바로 Gumroad Overlay 로 열립니다.
4. 카탈로그만 고치면 되고 HTML/JS 수정은 필요 없습니다.

## 토스페이먼츠 실결제 연결 (국내 전용)

`assets/js/config.js` 의 `PLATFORM_CONFIG.toss.clientKey` 에 승인 후 발급된 **클라이언트 키**(`live_ck_…` / `test_ck_…`)를 붙여넣으면
국내 페이지의 모든 [결제하기] 모달에서 `TossPayments(clientKey).payment().requestPayment({ method:'CARD', ... })` 가 실행됩니다.

- 가맹점: 건강환경연구소 · MID `bill_gmimih4gj` · 현재 상태: **심사중**
- 승인 전에는 결제 버튼이 잠겨 있고, 모달에서 **스마트스토어/유페이퍼 링크** 또는 **예약·알림 신청**(localStorage)으로 안내합니다.
- 성공 리다이렉트는 `kr/success.html`, 실패는 `kr/fail.html` 입니다.
- **주의**: 토스페이먼츠 최종 승인은 서버에서 `paymentKey` 로 승인 API(`POST /v1/payments/confirm`)를 호출해야 합니다. 현재 정적 페이지만으로는 "승인 확인 중" 상태까지만 기록됩니다. 서버(또는 서버리스 함수)를 붙일 때 이 흐름을 연결하세요.

## Gumroad Overlay Checkout (글로벌 영문)

- `en/index.html` 은 렌더링 후 `https://gumroad.com/js/gumroad.js` 를 동적으로 불러옵니다.
- 구매 버튼은 `<a class="gumroad-button" href="https://mimistudiolab.gumroad.com/l/<slug>">` 형태입니다.
  (gumroad.js 는 `data-gumroad-overlay-checkout` 속성이 **없을 때** 페이지 안 팝업(iframe)을 엽니다.)
- 레오 1~11편 $7.99, Cozy 컬러링북 3종 $5.99~$6.99 가 바로 연결되어 있습니다.
- 월간 멤버십 `little-leo-all-access` ($4.99/mo)은 2026-12-19 07:30 KST 공개 예정입니다. 그 전에는 "Opens Dec 19 · 7:30 AM KST" 로 표시되고, 공개 시각이 지나면 자동으로 Gumroad 버튼이 활성화됩니다(`membership.launchAt`).
- 어른들의 힐링관 상품(에세이 1호, 컬러링+ASMR 패키지)은 아직 Gumroad 상품이 없어 **Coming soon · Notify me** 상태입니다. 상품이 만들어지면 `healing.items[].gumroad` 에 URL을 넣어 주세요.

## 🌙 어른들의 힐링관 (Adult Healing Lounge)

모든 화면(허브 · 국내 · 글로벌)에 같은 컴포넌트로 들어 있습니다.

1. **어른들을 위한 힐링 레오 모션 에세이 1호** — 「오늘도 수고한 나에게 / After a Long Day」 · ₩9,900 / $7.99
   - 표지 장면 1장면 미리보기 영상 + 낭독 (`assets/healing/essay-scene-ko|en.mp4`)
   - 밤 11시 수면 · 빗소리 ASMR 톤의 나레이션 (빗소리 합성 + 낭독)
2. **퇴근 후 3분 번아웃 위로 에세이 + 저널링 PDF** — 힐링관 THEME 02
   - 3분 에세이 본문(접기/펼치기), 4쪽 저널링 PDF 무료 맛보기 (`burnout-journal-ko|en.pdf`)
3. **✍️ 나만의 레오 스튜디오** — THEME 03 (클라이언트 전용, 외부 API 없음)
   - 이름/호칭 · 오늘의 기분(번아웃·불면·새 출발·감사) · 테마 색감(5종) → **4컷 힐링 카드** 캔버스 생성 → 이미지 저장 / 공유 / 내 카드북 저장
   - **선물용 감사·위로 카드북 모드**: 받는 사람 이름 + 한마디 입력 → 미리보기 카드 → 이미지 저장
4. **어른들의 힐링 컬러링 + ASMR 오디오북 패키지** — 보태니컬·만다라 도안 + 빗소리/벽난로 ASMR · ₩11,900 / $8.99
   - ASMR 빗소리 샘플 재생 (`assets/healing/asmr-rain-sample.mp3`)

## 내 서재 (localStorage)

| 키 | 내용 |
|---|---|
| `msl.library.v1` | 보관함(무료 PDF, 결제 기록) |
| `msl.reservations.v1` | 예약·알림 신청 목록 |
| `msl.cards.v1` | 나만의 레오 스튜디오에서 저장한 카드(최대 8장) |
| `msl.customerKey` | 토스페이먼츠 익명 고객 키 |

## 브랜드 표기

모든 화면·카탈로그에는 `MM 스튜디오 랩` / `MM Studio Lab` 만 사용합니다. (실명·소속 없음)
전자책 표지 중 실명이 들어 있던 2종(그록봇·마음의 퇴근 시간)은 플랫폼용 썸네일에서 브랜드 표기로 정리했습니다.
