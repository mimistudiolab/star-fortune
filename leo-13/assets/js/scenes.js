/* 이야기 데이터 — 『조용조용 도서관 탐험』 (10페이지 · 표지 + 9장면)
   낭독 파일: assets/audio/nar-{lang}-{id}.mp3 */
window.STORY = {
  "id": "leo-13",
  "title": {
    "ko": "조용조용 도서관 탐험",
    "en": "Quiet, Quiet Library Adventure"
  },
  "titleLines": {
    "ko": [
      "조용조용",
      "도서관 탐험"
    ],
    "en": [
      "Quiet, Quiet",
      "Library Adventure"
    ]
  },
  "subtitle": {
    "ko": "작은 목소리로 떠나는 신나는 책 속 여행",
    "en": "A whisper-small voice opens a big world of stories"
  },
  "badge": "LIBRARY STORY",
  "freeScenes": 2,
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
        "ko": [
          "오늘은 도서관에 가는 날!",
          "조용조용, 무슨 책이 기다릴까?"
        ],
        "en": [
          "Today we visit the library!",
          "Quiet, quiet! What's inside?"
        ]
      }
    },
    {
      "id": "arrive",
      "kind": "scene",
      "image": "assets/img/scene-1-arrive.webp",
      "audio": "assets/audio/nar-{lang}-arrive.mp3",
      "motion": "drift",
      "ambient": "sparkle",
      "video": "assets/video/arrive.mp4",
      "lines": {
        "ko": [
          "살금살금, 도서관 문을 열어요.",
          "“안녕하세요!” 작게 인사해요."
        ],
        "en": [
          "Leo tiptoes through the door.",
          "\"Hello,\" he whispers softly."
        ]
      }
    },
    {
      "id": "whisper",
      "kind": "scene",
      "image": "assets/img/scene-2-whisper.webp",
      "audio": "assets/audio/nar-{lang}-whisper.mp3",
      "motion": "breathe",
      "ambient": "sparkle",
      "video": "assets/video/whisper.mp4",
      "lines": {
        "ko": [
          "도서관에서는 작게 말해요.",
          "“쉿, 이렇게요!”"
        ],
        "en": [
          "In the library, we whisper.",
          "\"Shh! Like this,\" Leo shows."
        ]
      }
    },
    {
      "id": "shelf",
      "kind": "scene",
      "image": "assets/img/scene-3-shelf.webp",
      "audio": "assets/audio/nar-{lang}-shelf.mp3",
      "motion": "drift",
      "ambient": "sparkle",
      "video": "assets/video/shelf.mp4",
      "lines": {
        "ko": [
          "높은 책장에 그림책이 가득!",
          "레오는 눈이 동그래져요."
        ],
        "en": [
          "So many picture books to see!",
          "Leo's eyes grow big and round."
        ]
      }
    },
    {
      "id": "pick",
      "kind": "scene",
      "image": "assets/img/scene-4-pick.webp",
      "audio": "assets/audio/nar-{lang}-pick.mp3",
      "motion": "breathe",
      "ambient": "sparkle",
      "video": "assets/video/pick.mp4",
      "lines": {
        "ko": [
          "레오는 그림책을 한 권 골라요.",
          "조심조심, 살며시 꺼내요."
        ],
        "en": [
          "Leo picks one special book.",
          "He pulls it out very gently."
        ]
      }
    },
    {
      "id": "read",
      "kind": "scene",
      "image": "assets/img/scene-5-read.webp",
      "audio": "assets/audio/nar-{lang}-read.mp3",
      "motion": "drift",
      "ambient": "sparkle",
      "video": "assets/video/read.mp4",
      "lines": {
        "ko": [
          "포근한 쿠션에 앉아서",
          "조용조용, 책 속으로 들어가요."
        ],
        "en": [
          "On a soft cushion, Leo reads.",
          "Quietly he slips inside."
        ]
      }
    },
    {
      "id": "wow",
      "kind": "scene",
      "image": "assets/img/scene-6-wow.webp",
      "audio": "assets/audio/nar-{lang}-wow.mp3",
      "motion": "breathe",
      "ambient": "sparkle",
      "video": "assets/video/wow.mp4",
      "lines": {
        "ko": [
          "어느새 책 속 우주가 반짝!",
          "“우와...” 레오는 숨을 멈춰요."
        ],
        "en": [
          "Stars dance out of the book!",
          "\"Whoa...\" Leo gasps in wonder."
        ]
      }
    },
    {
      "id": "oops",
      "kind": "scene",
      "image": "assets/img/scene-7-oops.webp",
      "audio": "assets/audio/nar-{lang}-oops.mp3",
      "motion": "drift",
      "ambient": "sparkle",
      "video": "assets/video/oops.mp4",
      "lines": {
        "ko": [
          "책이 쿵, 바닥에 떨어져요.",
          "“앗!” 레오는 깜짝 놀라요."
        ],
        "en": [
          "Oh no! The book slips down!",
          "Leo gasps, cheeks bright pink!"
        ]
      }
    },
    {
      "id": "sorry",
      "kind": "scene",
      "image": "assets/img/scene-8-sorry.webp",
      "audio": "assets/audio/nar-{lang}-sorry.mp3",
      "motion": "breathe",
      "ambient": "sparkle",
      "video": "assets/video/sorry.mp4",
      "lines": {
        "ko": [
          "사서 선생님께 고개를 숙이며",
          "“죄송해요, 조심할게요.”"
        ],
        "en": [
          "Leo bows low to the kind owl.",
          "\"Sorry! I will be careful.\""
        ]
      }
    },
    {
      "id": "bye",
      "kind": "scene",
      "image": "assets/img/scene-9-bye.webp",
      "audio": "assets/audio/nar-{lang}-bye.mp3",
      "motion": "drift",
      "ambient": "sparkle",
      "video": "assets/video/bye.mp4",
      "ending": true,
      "lines": {
        "ko": [
          "조용조용, 약속을 지켰어요!",
          "레오는 멋진 도서관 친구!",
          "다음에 또 올게요!"
        ],
        "en": [
          "Leo kept his quiet promise!",
          "What a happy library friend!",
          "See you next time, library!"
        ]
      }
    }
  ]
};
