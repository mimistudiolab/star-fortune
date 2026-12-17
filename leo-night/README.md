# 아기 사자 레오의 반짝이는 밤 / Leo's Sparkly Night

미미스튜디오랩 웹 동화책 (유아 3~6세, 밤 루틴 동화)

- 라이브: https://mimistudiolab.github.io/leo-night/
- 저장소: https://github.com/mimistudiolab/leo-night

## 구성

```
index.html                 뷰어 셸
assets/css/app.css         레이아웃·3D 페이지 넘김·자막·잠금 UI
assets/js/scenes.js        이야기 데이터(장면·대사·이미지·영상·음성 경로)
assets/js/app.js           엔진(페이지 넘김, Canvas 파티클, 낭독, 자장가, 잠금)
assets/img/*.webp          장면 이미지(828px, q82)
assets/video/*.mp4         장면 모션 영상(720x1280, 5~6초 루프, 무음)
assets/audio/nar-{ko,en}-{0..6}.mp3   장면별 낭독
assets/audio/bgm.mp3       자장가 배경음
masters/                   원본 PNG(배포 제외, .gitignore)
logs/                      생성 로그(배포 제외)
```

## 기능

- 3D 페이지 넘김(rotateY + 빛 스윕), 스와이프·화살표·휠·점 이동
- Canvas 파티클: 반짝이는 별, 별똥별, 떠다니는 비눗방울/반짝이, 터치 버스트
- 장면별 모션: 켄번즈 / 드리프트 / 호흡 + 시차(패럴랙스)
- 자막 라인 stagger 애니메이션, 표지 골드 shimmer
- 한/영 전환(대사·낭독·UI 동시 전환), 자동 읽기·자동 넘김
- 낭독: 장면 진입 시 자동 재생(첫 터치 후), 재생/정지 버튼
  - mp3가 없으면 브라우저 음성(Web Speech)으로 임시 대체
- 자장가 ON/OFF, 낭독 중 자동 덕킹
- 잠금: 1~2페이지 무료 → 3페이지부터 잠금 카드
  - `체험용 전체 열람 열기` 시 sessionStorage로 이 기기에서만 해제(검수용)

## 배포

```bash
cd work/web-storybook-sleepy-penguin
git add -A && git commit -m "leo-night: 웹 동화책 배포"
git push origin main
```

GitHub Pages: main 브랜치 루트, legacy build.

## 남은 작업 (사용량 크레딧 소진으로 보류)

| 대상 | 파일 | 상태 |
|---|---|---|
| 표지 영상 | assets/video/cover.mp4 | 미생성 |
| 양치 영상 | assets/video/brush.mp4 | 완료 |
| 정리 영상 | assets/video/toys.mp4 | 완료 |
| 이불 영상 | assets/video/bed.mp4 | 미생성 |
| 별빛 영상 | assets/video/stars.mp4 | 미생성 |
| 엄마 영상 | assets/video/mama.mp4 | 미생성 |
| 잠든 영상 | assets/video/sleep.mp4 | 미생성 |
| 낭독 14개 | assets/audio/nar-{ko,en}-{0..6}.mp3 | 미생성 |
| 자장가 | assets/audio/bgm.mp3 | 미생성 |

파일만 채워 넣으면 scenes.js를 고치지 않아도 자동으로 재생됩니다.
(영상: 720x1280 세로, 5~6초, 무음, faststart / 낭독: mp3)

## 검수 팁

- `?scene=4` 로 해당 장면부터 열 수 있음
- `?unlock=1` 로 잠금 해제 상태로 열 수 있음
