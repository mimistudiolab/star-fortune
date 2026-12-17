/* 이야기 데이터 — 미미스튜디오랩 『아기 사자 레오의 반짝이는 밤』
   10페이지(표지 + 9장면) · 낭독 파일은 장면 id 기준: assets/audio/nar-{lang}-{id}.mp3 */
window.STORY = {
  id: "leo-night",
  brand: "미미스튜디오랩",
  title: { ko: "아기 사자 레오의 반짝이는 밤", en: "Leo's Sparkly Night" },
  titleLines: { ko: ["아기 사자 레오의", "반짝이는 밤"], en: ["Leo's", "Sparkly Night"] },
  subtitle: {
    ko: "목욕하고, 양치하고, 정리하고, 포근하게 잠드는 밤 루틴 동화",
    en: "A cozy bedtime story: bath time, brushing teeth, tidy-up, and sweet dreams."
  },
  freeScenes: 2,          // 1~2페이지 무료, 3페이지부터 잠금
  bgm: "assets/audio/bgm.mp3",
  scenes: [
    {
      id: "cover",
      kind: "cover",
      image: "assets/img/scene-0-cover.webp",
      video: "assets/video/cover.mp4",
      audio: "assets/audio/nar-{lang}-cover.mp3",
      motion: "kenburns",
      ambient: "stars",
      lines: {
        ko: ["밤이 되었어요.", "레오의 반짝이는 밤!"],
        en: ["Nighttime is here.", "Leo's sparkly night!"]
      }
    },
    {
      id: "bath",
      kind: "scene",
      image: "assets/img/scene-7-bath.webp",
      video: "assets/video/bath.mp4",
      audio: "assets/audio/nar-{lang}-bath.mp3",
      motion: "drift",
      ambient: "bubbles",
      lines: {
        ko: ["따뜻한 물에 보글보글,", "거품 목욕을 해요.", "별무늬 잠옷을 입으면, 반짝!"],
        en: ["Warm water, bubble, bubble,", "Leo takes a cozy bubble bath.", "Star pajamas! Sparkle!"]
      }
    },
    {
      id: "brush",
      kind: "scene",
      image: "assets/img/scene-1-brush.webp",
      video: "assets/video/brush.mp4",
      audio: "assets/audio/nar-{lang}-brush.mp3",
      motion: "drift",
      ambient: "bubbles",
      lines: {
        ko: ["레오는 이를 닦아요.", "치카치카, 부글부글.", "비눗방울이 둥실둥실."],
        en: ["Leo brushes his teeth.", "Brush, brush, brush! Bubbly foam.", "Bubbles bobble up, up, up!"]
      }
    },
    {
      id: "toys",
      kind: "scene",
      image: "assets/img/scene-2-toys.webp",
      video: "assets/video/toys.mp4",
      audio: "assets/audio/nar-{lang}-toys.mp3",
      motion: "kenburns",
      ambient: "sparkle",
      lines: {
        ko: ["장난감은 제자리로.", "인형도, 공도, 블록도", "모두 제 집으로!"],
        en: ["Toys go back home.", "Doll, ball, and blocks,", "all back in place!"]
      }
    },
    {
      id: "book",
      kind: "scene",
      image: "assets/img/scene-8-book.webp",
      video: "assets/video/book.mp4",
      audio: "assets/audio/nar-{lang}-book.mp3",
      motion: "breathe",
      ambient: "sparkle",
      lines: {
        ko: ["그림책을 한 장 넘겨요.", "곰인형, 잘 자.", "인형 친구들도 모두 잘 자!"],
        en: ["Leo turns one page.", "“Good night, teddy bear.”", "Good night, all my toys!"]
      }
    },
    {
      id: "bed",
      kind: "scene",
      image: "assets/img/scene-3-bed.webp",
      video: "assets/video/bed.mp4",
      audio: "assets/audio/nar-{lang}-bed.mp3",
      motion: "breathe",
      ambient: "sparkle",
      lines: {
        ko: ["잠옷 입고 이불 속으로,", "폭신!", "레오가 크게 하아암—"],
        en: ["Pajamas on, under the covers,", "so soft!", "A big, big yawn... Yaawn!"]
      }
    },
    {
      id: "stars",
      kind: "scene",
      image: "assets/img/scene-4-stars.webp",
      audio: "assets/audio/nar-{lang}-stars.mp3",
      motion: "drift",
      ambient: "starfall",
      lines: {
        ko: ["창밖으로 별빛이 쏟아져요.", "반짝, 반짝.", "별들이 인사해요."],
        en: ["Starlight pours in.", "Twinkle, twinkle...", "The stars say good night."]
      }
    },
    {
      id: "mama",
      kind: "scene",
      image: "assets/img/scene-5-mama.webp",
      video: "assets/video/mama.mp4",
      audio: "assets/audio/nar-{lang}-mama.mp3",
      motion: "breathe",
      ambient: "sparkle",
      lines: {
        ko: ["엄마 사자가 이마에 뽀뽀!", "\"잘 자, 내 아기 사자.\""],
        en: ["Mama Lion kisses his forehead... mwah!", "“Sleep tight, my little lion.”"]
      }
    },
    {
      id: "sleep",
      kind: "scene",
      image: "assets/img/scene-6-sleep.webp",
      video: "assets/video/sleep.mp4",
      audio: "assets/audio/nar-{lang}-sleep.mp3",
      motion: "breathe",
      ambient: "starfall",
      lines: {
        ko: ["레오는 스르르 잠들었어요.", "달빛이 방 안에 머물러요.", "잘 자요, 레오."],
        en: ["Leo drifts off to sleep.", "Moonlight lingers in the room.", "Good night, Leo."]
      }
    },
    {
      id: "dream",
      kind: "scene",
      image: "assets/img/scene-9-dream.webp",
      video: "assets/video/dream.mp4",
      audio: "assets/audio/nar-{lang}-dream.mp3",
      motion: "drift",
      ambient: "starfall",
      ending: true,
      lines: {
        ko: ["레오는 별빛 구름을 타고,", "포근한 꿈나라로", "두둥실, 두둥실."],
        en: ["Leo rides a cloud of starlight,", "off to cozy Dreamland,", "floating, floating, soft and slow."]
      }
    }
  ]
};
