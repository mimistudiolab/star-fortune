/* 이야기 데이터 — 미미스튜디오랩 『아기 사자 레오의 반짝이는 밤』 */
window.STORY = {
  id: "leo-night",
  brand: "미미스튜디오랩",
  title: { ko: "아기 사자 레오의 반짝이는 밤", en: "Leo's Sparkly Night" },
  titleLines: { ko: ["아기 사자 레오의", "반짝이는 밤"], en: ["Leo's", "Sparkly Night"] },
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
      image: "assets/img/scene-0-cover.webp",
      video: "assets/video/cover.mp4",
      motion: "kenburns",
      ambient: "stars",
      lines: {
        ko: ["밤이 되었어요.", "레오의 반짝이는 밤!"],
        en: ["Night has come.", "Leo's sparkly night!"]
      }
    },
    {
      id: "brush",
      kind: "scene",
      image: "assets/img/scene-1-brush.webp",
      video: "assets/video/brush.mp4",
      motion: "drift",
      ambient: "bubbles",
      lines: {
        ko: ["레오는 이를 닦아요.", "치카치카, 부글부글.", "비눗방울이 둥실둥실."],
        en: ["Leo brushes his teeth.", "Scrub-scrub, bubbly foam.", "Bubbles float up high."]
      }
    },
    {
      id: "toys",
      kind: "scene",
      image: "assets/img/scene-2-toys.webp",
      video: "assets/video/toys.mp4",
      motion: "kenburns",
      ambient: "sparkle",
      lines: {
        ko: ["장난감은 제자리로.", "인형도, 공도, 블록도", "모두 제 집으로!"],
        en: ["Toys go back home.", "Doll, ball and blocks —", "all back in place!"]
      }
    },
    {
      id: "bed",
      kind: "scene",
      image: "assets/img/scene-3-bed.webp",
      video: "assets/video/bed.mp4",
      motion: "breathe",
      ambient: "sparkle",
      lines: {
        ko: ["잠옷 입고 이불 속으로,", "폭신!", "레오가 크게 하아암—"],
        en: ["Cozy pajamas, under the blanket —", "plop!", "A great big yawn —"]
      }
    },
    {
      id: "stars",
      kind: "scene",
      image: "assets/img/scene-4-stars.webp",
      motion: "drift",
      ambient: "starfall",
      lines: {
        ko: ["창밖으로 별빛이 쏟아져요.", "반짝, 반짝.", "별들이 인사해요."],
        en: ["Starlight pours in.", "Twinkle, twinkle.", "The stars wave good night."]
      }
    },
    {
      id: "mama",
      kind: "scene",
      image: "assets/img/scene-5-mama.webp",
      video: "assets/video/mama.mp4",
      motion: "breathe",
      ambient: "sparkle",
      lines: {
        ko: ["엄마 사자가 이마에 뽀뽀!", "\"잘 자, 내 아기 사자.\""],
        en: ["Mama lion kisses his forehead.", "\"Sleep well, my little lion.\""]
      }
    },
    {
      id: "sleep",
      kind: "scene",
      image: "assets/img/scene-6-sleep.webp",
      video: "assets/video/sleep.mp4",
      motion: "breathe",
      ambient: "starfall",
      ending: true,
      lines: {
        ko: ["레오는 스르르 잠들었어요.", "달빛이 방 안에 머물러요.", "잘 자요, 레오."],
        en: ["Leo drifts off to sleep.", "Moonlight stays in the room.", "Good night, Leo."]
      }
    }
  ]
};
