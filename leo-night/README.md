# 아기 사자 레오의 반짝이는 밤 / Leo's Sparkly Night

미미스튜디오랩 웹 동화책 (유아 3~6세, 밤 루틴 동화) — 표지 + 9장면 = 10페이지

- 라이브(현재): https://mimistudiolab.github.io/star-fortune/leo-night/
  - mimistudiolab 조직에 저장소 생성 권한이 없어 `mimistudiolab/star-fortune` 저장소의 `/leo-night/` 하위 경로에 임시 배포
- 라이브(목표): https://mimistudiolab.github.io/leo-night/ — `mimistudiolab/leo-night` 저장소가 생기면 그대로 푸시
- 로컬 소스: `work/web-storybook-sleepy-penguin/`

## 구성

```
index.html                 뷰어 셸
assets/css/app.css         레이아웃·3D 페이지 넘김·자막·(미사용)잠금 UI
assets/js/scenes.js        이야기 데이터(장면·대사·이미지·영상·음성 경로)
assets/js/app.js           엔진(페이지 넘김, Canvas 파티클, 낭독, 자장가, 잠금)
assets/img/*.webp          장면 이미지(828px, q82)
assets/video/*.mp4         장면 모션 영상(720x1280, 5~6초 루프, 무음)
assets/audio/nar-{ko,en}-{id}.mp3   장면별 낭독(id: cover·bath·brush·toys·book·bed·stars·mama·sleep·dream)
assets/audio/bgm.mp3       자장가 배경음
masters/                   원본 PNG(배포 제외, .gitignore)
logs/                      생성 로그(배포 제외)
```

## 페이지 순서 (10페이지)

| # | id | 장면 | 영상 |
|---|---|---|---|
| 1 | cover | 표지 — 밤이 되었어요 | cover.mp4 |
| 2 | bath | 따뜻한 거품 목욕 → 별무늬 잠옷 | bath.mp4 |
| 3 | brush | 치카치카 양치 | brush.mp4 |
| 4 | toys | 장난감 정리 | toys.mp4 |
| 5 | book | 그림책 한 장 + 인형 친구들에게 잘 자 | book.mp4 |
| 6 | bed | 이불 속으로 폭신, 큰 하품 | bed.mp4 |
| 7 | stars | 창밖 별빛, 별들이 인사 | — (이미지 + Canvas 별똥별) |
| 8 | mama | 엄마 사자 이마 뽀뽀 | mama.mp4 |
| 9 | sleep | 스르르 잠든 레오, 달빛 | sleep.mp4 |
| 10 | dream | 별빛 구름 타고 꿈나라로 (엔딩 카드) | dream.mp4 |

## 기능

- 3D 페이지 넘김(rotateY + 빛 스윕), 스와이프·화살표·휠·점 이동
- Canvas 파티클: 반짝이는 별, 별똥별, 떠다니는 비눗방울/반짝이, 터치 버스트
- 장면별 모션: 켄번즈 / 드리프트 / 호흡 + 시차(패럴랙스)
- 자막 라인 stagger 애니메이션, 표지 골드 shimmer
- 한/영 전환(대사·낭독·UI·문서 제목 동시 전환), 자동 읽기·자동 넘김
- 낭독: 장면 진입 시 자동 재생(첫 터치 후), 재생/정지 버튼
  - mp3가 없으면 브라우저 음성(Web Speech)으로 임시 대체
- 자장가 ON/OFF, 낭독 중 자동 덕킹
- 언어 주소 파라미터: `?lang=en` 이면 처음부터 영어 자막·영어 낭독·영어 UI, `?lang=ko` 는 한국어
  - 주소의 언어는 이번 방문에만 적용되고, 기기에 저장된 언어 설정은 바꾸지 않음
- 전체 열람: 2026-12-18 `전체적으로 다 보여줘야지` 지시로 잠금 게이트 기본 비활성화 — 링크를 열면 1~10페이지 모두 잠금 없이 열림
  - 잠금 코드(`freeScenes`, `#lock`, `?unlock=1`)는 되살릴 수 있게 그대로 두되 `FULL_OPEN = true`로 꺼 둠

## 배포

```bash
cd work/web-storybook-sleepy-penguin
git add -A && git commit -m "leo-night: 웹 동화책 배포"
git push origin main
```

GitHub Pages: main 브랜치 루트, legacy build.

## 미디어 현황

| 대상 | 파일 | 상태 |
|---|---|---|
| 표지 | assets/video/cover.mp4 | AI 영상 루프 6초 |
| 목욕 | assets/video/bath.mp4 | AI 영상 루프 6초 |
| 양치 | assets/video/brush.mp4 | AI 영상 루프 6초 |
| 장난감 정리 | assets/video/toys.mp4 | AI 영상 루프 6초 |
| 그림책 | assets/video/book.mp4 | AI 영상 루프 6초 |
| 이불·하품 | assets/video/bed.mp4 | AI 영상 루프 6초 |
| 별빛 | — | 이미지 + Canvas 별똥별 모션 (영상 생성이 콘텐츠 심사에 막혀 대체) |
| 엄마 사자 | assets/video/mama.mp4 | AI 영상 루프 5초 |
| 잠든 레오 | assets/video/sleep.mp4 | AI 영상 루프 5초 |
| 꿈나라 | assets/video/dream.mp4 | AI 영상 루프 6초 |
| 낭독 | assets/audio/nar-{ko,en}-{id}.mp3 | 한국어 storyteller-9 / 영어 Aoede, 20개 |
| 자장가 | assets/audio/bgm.mp3 | 인스트루멘탈 2분 1초 (루프) |

## 디자인 기준 (아이 눈높이)

- 본문 자막: 주아체(Jua) 800, 모바일 24~30px, 줄간격 1.45, 어두운 반투명 패널 + 굵은 그림자
- 강조 문장: 금빛 그라데이션 쉬머, 27~34px, 900
- 표지 제목: 34~46px, 900, 금빛 shimmer + 글로우
- 반짝임: Canvas 별(최대 240개, 발광 후광) · 별똥별 · 무지갯빛 비눗방울 · 반짝이 가루
- 터치: 별·하트·음표·비눗방울이 팡 터지는 마법가루 + 효과음
- 브랜드 문구는 화면에 노출하지 않음(아이들이 그림에 집중)
- 새 장면 이미지도 같은 레오(픽사풍 3D, 별무늬 파자마) 기준으로 생성 — 얼굴·파자마·방 소품 유지

## 검수 팁

- `?scene=5` 로 해당 장면부터 열 수 있음 (1~10)
- `?lang=en&scene=10` 처럼 언어와 장면을 함께 지정 가능
- 지금은 기본이 전체 열람이라 `?unlock=1` 없이도 1~10페이지가 모두 열림(파라미터는 계속 동작)
