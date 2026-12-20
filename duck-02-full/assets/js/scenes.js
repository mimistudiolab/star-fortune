/* Story data — Little Duckling's Sunny Pond (10 pages: cover + 9 scenes)
   narration files: assets/audio/nar-en-{id}.mp3 */
window.STORY = {
  "id": "duck-02",
  "title": {
    "en": "Little Duckling's Sunny Pond · Pip & Puddle"
  },
  "titleLines": {
    "en": [
      "Little Duckling's",
      "Sunny Pond"
    ]
  },
  "subtitle": {
    "en": "A cozy sunshiny day for two"
  },
  "badge": "SUNNY POND STORY",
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
          "Good morning, sunny pond!",
          "Pip and Puddle float along."
        ]
      }
    },
    {
      "id": "morning",
      "kind": "scene",
      "image": "assets/img/scene-1-morning.webp",
      "audio": "assets/audio/nar-{lang}-morning.mp3",
      "motion": "drift",
      "ambient": "sparkle",
      "lines": {
        "en": [
          "The sun peeks up! Hello, day!",
          "Pip stretches his wings wide.",
          "Wake up, sleepy little Puddle."
        ]
      }
    },
    {
      "id": "lilypad",
      "kind": "scene",
      "image": "assets/img/scene-2-lilypad.webp",
      "audio": "assets/audio/nar-{lang}-lilypad.mp3",
      "motion": "breathe",
      "ambient": "sparkle",
      "lines": {
        "en": [
          "Look! A tiny yellow water lily!",
          "It opens wide for the sun.",
          "Puddle's eyes shine bright!"
        ]
      }
    },
    {
      "id": "paddle",
      "kind": "scene",
      "image": "assets/img/scene-3-paddle.webp",
      "audio": "assets/audio/nar-{lang}-paddle.mp3",
      "motion": "drift",
      "ambient": "sparkle",
      "lines": {
        "en": [
          "Paddle, paddle, little feet!",
          "Little rings of ripples grow.",
          "One, two, three! Here they go!"
        ]
      }
    },
    {
      "id": "dragonfly",
      "kind": "scene",
      "image": "assets/img/scene-4-dragonfly.webp",
      "audio": "assets/audio/nar-{lang}-dragonfly.mp3",
      "motion": "breathe",
      "ambient": "sparkle",
      "video": "assets/video/dragonfly.mp4",
      "lines": {
        "en": [
          "Zoom! A dragonfly zips by!",
          "It lands on Puddle's little beak.",
          "Puddle giggles! Hello there!"
        ]
      }
    },
    {
      "id": "splashy",
      "kind": "scene",
      "image": "assets/img/scene-5-splashy.webp",
      "audio": "assets/audio/nar-{lang}-splashy.mp3",
      "motion": "drift",
      "ambient": "sparkle",
      "video": "assets/video/splashy.mp4",
      "lines": {
        "en": [
          "Ready, set, jump... SPLASH!",
          "Water drops dance in the sun!",
          "Pip and Puddle laugh out loud!"
        ]
      }
    },
    {
      "id": "peekaboo",
      "kind": "scene",
      "image": "assets/img/scene-6-peekaboo.webp",
      "audio": "assets/audio/nar-{lang}-peekaboo.mp3",
      "motion": "breathe",
      "ambient": "sparkle",
      "video": "assets/video/peekaboo.mp4",
      "lines": {
        "en": [
          "Who is peeking from the pad?",
          "Ribbit! Hello, shy little frog!",
          "Come and play with us today!"
        ]
      }
    },
    {
      "id": "sunnap",
      "kind": "scene",
      "image": "assets/img/scene-7-sunnap.webp",
      "audio": "assets/audio/nar-{lang}-sunnap.mp3",
      "motion": "drift",
      "ambient": "sparkle",
      "lines": {
        "en": [
          "Warm sun and soft feathers...",
          "Shhh... it's time for a sun nap.",
          "Puddle snuggles close to Pip."
        ]
      }
    },
    {
      "id": "sunset",
      "kind": "scene",
      "image": "assets/img/scene-8-sunset.webp",
      "audio": "assets/audio/nar-{lang}-sunset.mp3",
      "motion": "drift",
      "ambient": "sparkle",
      "lines": {
        "en": [
          "The sky turns pink and gold.",
          "Goodnight, sun! What a day!",
          "Thank you, pond, for today."
        ]
      }
    },
    {
      "id": "goodnight",
      "kind": "scene",
      "image": "assets/img/scene-9-goodnight.webp",
      "audio": "assets/audio/nar-{lang}-goodnight.mp3",
      "motion": "drift",
      "ambient": "sparkle",
      "video": "assets/video/goodnight.mp4",
      "ending": true,
      "lines": {
        "en": [
          "Twinkle, twinkle, little stars.",
          "Goodnight, little sunny pond.",
          "\"Same time tomorrow?\" \"Yes!\""
        ]
      }
    }
  ]
};
