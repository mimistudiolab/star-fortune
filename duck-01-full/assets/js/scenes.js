/* Story data — Splash, Splash, Rainy Day! (10 pages: cover + 9 scenes)
   narration files: assets/audio/nar-en-{id}.mp3 */
window.STORY = {
  "id": "duck-01",
  "title": {
    "en": "Splash, Splash, Rainy Day! · Pip & Puddle"
  },
  "titleLines": {
    "en": [
      "Splash, Splash,",
      "Rainy Day!"
    ]
  },
  "subtitle": {
    "en": "Sharing a rainy day, one splash at a time"
  },
  "badge": "RAINY DAY STORY",
  "freeScenes": 3,
  "bgm": "assets/audio/bgm.mp3",
  "scenes": [
    {
      "id": "cover",
      "kind": "cover",
      "image": "assets/img/scene-0-cover.webp",
      "audio": "assets/audio/nar-{lang}-cover.mp3",
      "motion": "kenburns",
      "ambient": "sparkle",
      "video": "assets/video/cover.mp4",
      "lines": {
        "en": [
          "Pitter-patter, splash, splash,",
          "Pip and Puddle love to play!"
        ]
      }
    },
    {
      "id": "rain",
      "kind": "scene",
      "image": "assets/img/scene-1-rain.webp",
      "audio": "assets/audio/nar-{lang}-rain.mp3",
      "motion": "drift",
      "ambient": "sparkle",
      "lines": {
        "en": [
          "Pitter-patter, drip-drop!",
          "Soft raindrops tap the pond.",
          "Pip peeks out. Puddle hides."
        ]
      }
    },
    {
      "id": "raincoat",
      "kind": "scene",
      "image": "assets/img/scene-2-raincoat.webp",
      "audio": "assets/audio/nar-{lang}-raincoat.mp3",
      "motion": "breathe",
      "ambient": "sparkle",
      "lines": {
        "en": [
          "Zip, zip, snap!",
          "Pip buttons up his raincoat,",
          "sunny, bright, and yellow!"
        ]
      }
    },
    {
      "id": "shy",
      "kind": "scene",
      "image": "assets/img/scene-3-shy.webp",
      "audio": "assets/audio/nar-{lang}-shy.mp3",
      "motion": "drift",
      "ambient": "sparkle",
      "lines": {
        "en": [
          "\"The rain is so loud,\"",
          "says Puddle, hiding under",
          "a big green leaf."
        ]
      }
    },
    {
      "id": "hood",
      "kind": "scene",
      "image": "assets/img/scene-4-hood.webp",
      "audio": "assets/audio/nar-{lang}-hood.mp3",
      "motion": "breathe",
      "ambient": "sparkle",
      "video": "assets/video/hood.mp4",
      "lines": {
        "en": [
          "\"Come under my hood!\"",
          "\"We can share it!\"",
          "Puddle hops in close to Pip."
        ]
      }
    },
    {
      "id": "firstsplash",
      "kind": "scene",
      "image": "assets/img/scene-5-firstsplash.webp",
      "audio": "assets/audio/nar-{lang}-firstsplash.mp3",
      "motion": "drift",
      "ambient": "sparkle",
      "video": "assets/video/firstsplash.mp4",
      "lines": {
        "en": [
          "Splash, splash! Four little feet",
          "hop into one tiny puddle.",
          "Giggles everywhere!"
        ]
      }
    },
    {
      "id": "bigsplash",
      "kind": "scene",
      "image": "assets/img/scene-6-bigsplash.webp",
      "audio": "assets/audio/nar-{lang}-bigsplash.mp3",
      "motion": "breathe",
      "ambient": "sparkle",
      "video": "assets/video/bigsplash.mp4",
      "lines": {
        "en": [
          "Splash, splash! A bigger jump!",
          "A bright crown of water drops",
          "sparkles in the air!"
        ]
      }
    },
    {
      "id": "rainbow",
      "kind": "scene",
      "image": "assets/img/scene-7-rainbow.webp",
      "audio": "assets/audio/nar-{lang}-rainbow.mp3",
      "motion": "drift",
      "ambient": "sparkle",
      "lines": {
        "en": [
          "The clouds part!",
          "A rainbow made for two!",
          "Puddle's eyes sparkle."
        ]
      }
    },
    {
      "id": "puddle-turn",
      "kind": "scene",
      "image": "assets/img/scene-8-puddle-turn.webp",
      "audio": "assets/audio/nar-{lang}-puddle-turn.mp3",
      "motion": "breathe",
      "ambient": "sparkle",
      "video": "assets/video/puddle-turn.mp4",
      "lines": {
        "en": [
          "Puddle hops in all by herself!",
          "Splash, splash!",
          "Puddle is not shy anymore."
        ]
      }
    },
    {
      "id": "tomorrow",
      "kind": "scene",
      "image": "assets/img/scene-9-tomorrow.webp",
      "audio": "assets/audio/nar-{lang}-tomorrow.mp3",
      "motion": "drift",
      "ambient": "sparkle",
      "ending": true,
      "lines": {
        "en": [
          "The rain is over. Puddles stay.",
          "\"Same time tomorrow?\"",
          "\"Yes, please!\" Warm hugs!"
        ]
      }
    }
  ]
};
