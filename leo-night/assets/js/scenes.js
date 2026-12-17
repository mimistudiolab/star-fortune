/* 이야기 데이터 — 미미스튜디오랩 『아기 사자 레오의 반짝이는 밤』 */
window.STORY = {
  id: "leo-night",
  brand: "미미스튜디오랩",
  title: { ko: "아기 사자 레오의 반짝이는 밤", en: "Leo's Sparkly Night" },
  subtitle: {
    ko: "양치하고, 정리하고, 포근하게 잠드는 밤 루틴 동화",
    en: "A bedtime-routine story: brush, tidy up, and drift off to sleep"
  },
  freeScenes: 2,          // 1~2페이지 무료, 3페이지부터 잠금
  bgm: "assets/audio/bgm.mp3",
  scenes: [
    {
      id: "cover",
      kind: "cover",
      image: "assets/img/webp/scene-0-cover.webp",
      video: "assets/video/cover.mp4",
      motion: "kenburns",
      ambient: "stars",
      lines: {
        ko: ["밤이 되었어요.", "아기 사자 레오의 반짝이는 밤이 시작돼요."],
        en: ["Night has come.", "Little Leo's sparkly night begins."]
      }
    },
    {
      id: "brush",
      kind: "scene",
      image: "assets/img/webp/scene-1-brush.webp",
      video: "assets/video/brush.mp4",
      motion: "drift",
      ambient: "bubbles",
      lines: {
        ko: ["레오는 이를 반짝반짝 닦아요.", "치카치카, 부글부글.", "비눗방울이 동글동글 날아가요."],
        en: ["Leo brushes his teeth until they shine.", "Scrub-scrub, bubbly foam.", "Round bubbles float up and away."]
      }
    },
    {
      id: "toys",
      kind: "scene",
      image: "assets/img/webp/scene-2-toys.webp",
      video: "assets/video/toys.mp4",
      motion: "kenburns",
      ambient: "sparkle",
      lines: {
        ko: ["장난감은 제자리로, 반짝반짝.", "인형도, 공도, 블록도", "모두 자기 집으로 돌아가요."],
        en: ["Toys go back where they belong, sparkle-sparkle.", "Doll, ball and blocks —", "every one goes home."]
      }
    },
    {
      id: "bed",
      kind: "scene",
      image: "assets/img/webp/scene-3-bed.webp",
      video: "assets/video/bed.mp4",
      motion: "breathe",
      ambient: "sparkle",
      lines: {
        ko: ["포근한 잠옷을 입고, 이불 속으로 폭신.", "레오가 크게 하품을 해요.", "하아암—"],
        en: ["In cozy pajamas, into the blanket — plop.", "Leo gives a big, big yawn.", "Yaaawn —"]
      }
    },
    {
      id: "stars",
      kind: "scene",
      image: "assets/img/webp/scene-4-stars.webp",
      video: "assets/video/stars.mp4",
      motion: "drift",
      ambient: "starfall",
      lines: {
        ko: ["창밖으로 별빛이 쏟아져요.", "반짝, 반짝.", "별들이 레오에게 잘 자라고 인사해요."],
        en: ["Starlight pours in through the window.", "Twinkle, twinkle.", "The stars say good night to Leo."]
      }
    },
    {
      id: "mama",
      kind: "scene",
      image: "assets/img/webp/scene-5-mama.webp",
      video: "assets/video/mama.mp4",
      motion: "breathe",
      ambient: "sparkle",
      lines: {
        ko: ["엄마 사자가 다가와 이마에 뽀뽀를 해요.", "\"잘 자, 내 아기 사자.\""],
        en: ["Mama lion comes close and kisses his forehead.", "\"Sleep well, my little lion.\""]
      }
    },
    {
      id: "sleep",
      kind: "scene",
      image: "assets/img/webp/scene-6-sleep.webp",
      video: "assets/video/sleep.mp4",
      motion: "breathe",
      ambient: "starfall",
      ending: true,
      lines: {
        ko: ["레오는 스르르 잠이 들었어요.", "달빛이 방 안에 머물러요.", "잘 자요, 레오."],
        en: ["Leo drifts softly off to sleep.", "Moonlight stays in the room.", "Good night, Leo."]
      }
    }
  ]
};
