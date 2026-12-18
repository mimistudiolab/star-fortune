/* ===== 어른들을 위한 레오 — 저녁 힐링 모션 에세이 엔진 ===== */
(function () {
  "use strict";

  const STORY = window.STORY;
  const $ = (s, r) => (r || document).querySelector(s);
  const KEY = "msl-leo-adult-1";

  const LS = {
    get(k, d) { try { const v = localStorage.getItem(KEY + ":" + k); return v === null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(KEY + ":" + k, String(v)); } catch (e) {} }
  };
  const SS = {
    get(k) { try { return sessionStorage.getItem(KEY + ":" + k); } catch (e) { return null; } },
    set(k, v) { try { sessionStorage.setItem(KEY + ":" + k, String(v)); } catch (e) {} }
  };

  // 어른들을 위한 레오 1호: 표지와 첫 장면(freeScenes)까지는 무료 맛보기,
  // 그 뒤는 전체판 안내(잠금) 카드를 보여 준다.
  const FULL_OPEN = false;

  // 2026-12-18 영문판(검로드) 배포용: ?lang=en / ?lang=ko 로 첫 화면 언어를 지정한다.
  // 주소의 언어는 이번 방문에만 적용하고, 기기에 저장된 언어 설정은 바꾸지 않는다.
  const LANG_PARAM = (() => {
    try {
      const v = (new URLSearchParams(location.search).get("lang") || "").toLowerCase();
      return v === "en" || v === "ko" ? v : null;
    } catch (e) { return null; }
  })();

  const state = {
    lang: LANG_PARAM || (LS.get("lang", "ko") === "en" ? "en" : "ko"),
    index: 0,
    unlocked: FULL_OPEN || SS.get("unlock") === "1",
    autoRead: LS.get("auto", "1") !== "0",
    bgmOn: LS.get("bgm", "0") === "1",
    sound: LS.get("sound", "1") !== "0",
    started: false,
    audioMissing: {},
    audioFallback: {}
  };

  const I18N = {
    ko: {
      brand: "미미스튜디오랩",
      langLabel: "한국어",
      lockEyebrow: "여기서부터는",
      lockTitle: "전체 이야기가 이어집니다",
      lockDesc: "빗소리와 피아노, 그리고 어른 사자 레오의 저녁 에세이.<br>8장면을 천천히 이어서 읽어 보세요.",
      lockItem1: "8장면 전체 · 한국어·영어 낭독",
      lockItem2: "빗소리·피아노 배경음악과 모션 그림",
      lockItem3: "어른용 힐링 컬러링 5장 (A4 PDF)",
      cta1: "검로드에서 전체판 받기 (US$7.99)",
      trial: "체험용 전체 열람 열기",
      note: "결제와 다운로드는 검로드에서 안전하게 진행됩니다.",
      previewBack: "무료 맛보기로 돌아가기",
      readPlay: "이 장면 읽어 주기",
      readPause: "낭독 멈추기",
      autoOn: "자동 읽기", autoOff: "자동 읽기",
      bgmOn: "배경음악", bgmOff: "배경음악",
      endedTitle: "오늘의 한 장을 다 읽었어요",
      endedDesc: "언제든 다시, 천천히 읽어 주세요.",
      again: "처음부터 다시 읽기",
      toastAudioMissing: "낭독 음성을 준비 중이에요. 잠시만 기다려 주세요.",
      toastTrial: "체험용 전체 열람이 열렸어요.",
      toastBuy: "상점 페이지로 이동합니다.",
      swipe: "밀어서 넘기기"
    },
    en: {
      brand: "Mimi Studio Lab",
      langLabel: "English",
      lockEyebrow: "From here",
      lockTitle: "The rest of the story opens here",
      lockDesc: "Rain, soft piano, and an evening essay with grown-up Leo.<br>Read all 8 pages, slowly.",
      lockItem1: "All 8 pages · Korean & English narration",
      lockItem2: "Rain and piano music · motion art",
      lockItem3: "5 adult healing coloring pages (A4 PDF)",
      cta1: "Get the full edition on Gumroad (US$7.99)",
      trial: "Open full preview (for review)",
      note: "Checkout and downloads are handled safely on Gumroad.",
      previewBack: "Back to the free preview",
      readPlay: "Read this page to me",
      readPause: "Pause reading",
      autoOn: "Auto-read", autoOff: "Auto-read",
      bgmOn: "Music", bgmOff: "Music",
      endedTitle: "You've reached the end of tonight's pages",
      endedDesc: "Come back anytime for another quiet read.",
      again: "Read again from the start",
      toastAudioMissing: "The narration is still being prepared.",
      toastTrial: "Full preview unlocked. Please use it for review only.",
      toastBuy: "Opening the shop page.",
      swipe: "Swipe to turn"
    }
  };
  const t = (k) => (I18N[state.lang] && I18N[state.lang][k]) || I18N.ko[k] || "";
  const pageLabel = (n) => (state.lang === "en" ? "Page " + n : n + "번째 장면");

  /* ---------- DOM ---------- */
  const stage = $("#stage");
  const dotsEl = $("#dots");
  const pagerEl = $("#pager");
  const lockEl = $("#lock");
  const toastEl = $("#toast");
  const langBtn = $("#langBtn");
  const soundBtn = $("#soundBtn");
  const prevBtn = $("#prevBtn");
  const nextBtn = $("#nextBtn");
  const readBtn = $("#readBtn");
  const autoBtn = $("#autoBtn");
  const bgmBtn = $("#bgmBtn");
  const trialBtn = $("#trialBtn");
  const els = [];

  /* ---------- 장면 생성 ---------- */
  function buildScenes() {
    STORY.scenes.forEach((s, i) => {
      const sec = document.createElement("section");
      sec.className = "scene";
      sec.dataset.id = s.id;
      sec.dataset.kind = s.kind;
      sec.dataset.motion = s.motion || "kenburns";
      sec.dataset.state = i === 0 ? "active" : "idle";
      sec.setAttribute("aria-label", s.id);

      const art = document.createElement("div");
      art.className = "art";
      const inner = document.createElement("div");
      inner.className = "art-inner";
      const img = document.createElement("img");
      img.src = s.image;
      img.alt = "";
      img.decoding = "async";
      img.addEventListener("load", () => img.classList.add("loaded"));
      inner.appendChild(img);
      if (s.video) {
        const v = document.createElement("video");
        v.muted = true; v.loop = true; v.playsInline = true; v.preload = "none";
        v.setAttribute("muted", ""); v.setAttribute("playsinline", ""); v.setAttribute("webkit-playsinline", "");
        v.dataset.src = s.video;
        v.poster = s.image;
        v.addEventListener("loadeddata", () => v.classList.add("loaded"));
        v.addEventListener("error", () => { v.style.display = "none"; });
        inner.appendChild(v);
      }
      art.appendChild(inner);
      sec.appendChild(art);

      const glow = document.createElement("div");
      glow.className = "flip-glow";
      sec.appendChild(glow);

      if (s.kind === "cover") {
        const ui = document.createElement("div");
        ui.className = "cover-ui";
        ui.innerHTML =
          '<span class="cover-badge"></span>' +
          '<h1 class="cover-title"></h1>' +
          '<p class="cover-sub"></p>';
        sec.appendChild(ui);
      }

      if (s.ending) {
        const end = document.createElement("div");
        end.className = "ending";
        end.innerHTML = '<h3></h3><p></p><button class="again" type="button"></button>';
        sec.appendChild(end);
      }

      const cap = document.createElement("div");
      cap.className = "caption";
      cap.innerHTML = '<div class="caption-inner"></div>';
      sec.appendChild(cap);

      stage.appendChild(sec);
      els.push(sec);
    });
  }

  /* ---------- 자막/표지 텍스트 ---------- */
  function applyText() {
    document.documentElement.lang = state.lang;
    document.body.dataset.lang = state.lang;
    // 공유·검색에 보이는 문서 제목도 고른 언어를 따른다.
    if (STORY.title && STORY.title[state.lang]) document.title = STORY.title[state.lang];

    STORY.scenes.forEach((s, i) => {
      const sec = els[i];
      const lines = (s.lines && s.lines[state.lang]) || (s.lines && s.lines.ko) || [];
      const box = $(".caption-inner", sec);
      box.innerHTML = "";
      lines.forEach((line, li) => {
        const sp = document.createElement("span");
        sp.className = "line" + (li === lines.length - 1 && lines.length > 2 ? " em" : "");
        sp.style.setProperty("--i", li);
        sp.textContent = line;
        box.appendChild(sp);
      });

      if (s.kind === "cover") {
        const tl = (STORY.titleLines && STORY.titleLines[state.lang]) || [STORY.title[state.lang]];
        const tEl = $(".cover-title", sec);
        tEl.textContent = "";
        tl.forEach((part, pi) => {
          tEl.appendChild(document.createTextNode(part));
          if (pi < tl.length - 1) tEl.appendChild(document.createElement("br"));
        });
        tEl.setAttribute("aria-label", tl.join(" "));
        tEl.setAttribute("aria-label", tl.join(" "));
        const bEl = $(".cover-badge", sec);
        if (bEl) bEl.textContent = (STORY.badge && (STORY.badge[state.lang] || STORY.badge.ko)) || STORY.badge || "EVENING ESSAY";
        $(".cover-sub", sec).textContent = STORY.subtitle[state.lang];
      }
      if (s.ending) {
        $(".ending h3", sec).textContent = t("endedTitle");
        $(".ending p", sec).textContent = t("endedDesc");
        $(".ending .again", sec).textContent = t("again");
      }
    });

    // 정적 UI 문구
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (I18N[state.lang][key] !== undefined) el.innerHTML = I18N[state.lang][key];
    });
    $(".lang-cur").textContent = state.lang === "ko" ? "한국어" : "English";
    langBtn.setAttribute("aria-label", state.lang === "ko" ? "Switch to English" : "한국어로 바꾸기");
    const en = state.lang === "en";
    const A = state.lang === "en"
      ? { stage: "Evening essay", sound: "Sound on and off", prev: "Previous page", next: "Next page", dots: "Choose a page" }
      : { stage: "저녁 에세이", sound: "소리 켜기/끄기", prev: "이전 장면", next: "다음 장면", dots: "장면 선택" };
    stage.setAttribute("aria-label", A.stage);
    soundBtn.setAttribute("aria-label", A.sound);
    prevBtn.setAttribute("aria-label", A.prev);
    nextBtn.setAttribute("aria-label", A.next);
    dotsEl.setAttribute("aria-label", A.dots);
    readBtn.setAttribute("aria-label", t("readPlay"));
    updateReadUI();
  }

  /* ---------- 페이지 넘김 ---------- */
  function go(next, opts) {
    opts = opts || {};
    next = Math.max(0, Math.min(STORY.scenes.length - 1, next));
    if (next === state.index && !opts.force) return;
    const forward = next > state.index;
    const cur = els[state.index];
    const nxt = els[next];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!reduce) {
      cur.dataset.state = forward ? "out-left" : "out-right";
      nxt.classList.add("no-anim");
      nxt.dataset.state = forward ? "in-right" : "in-left";
      void nxt.offsetWidth;
      nxt.classList.remove("no-anim");
    } else {
      cur.dataset.state = "idle";
    }
    nxt.dataset.state = "active";

    state.index = next;
    afterSceneChange(forward);
  }

  function afterSceneChange() {
    els.forEach((sec, i) => {
      const v = $("video", sec);
      if (v && v.dataset.src) {
        if (i === state.index) {
          if (!v.getAttribute("src")) v.setAttribute("src", v.dataset.src);
          const p = v.play();
          if (p && p.catch) p.catch(() => {});
        } else if (!v.paused) {
          v.pause();
        }
      }
    });
    // 자막 재생 애니메이션 재시작
    const cap = $(".caption-inner", els[state.index]);
    if (cap) { cap.style.animation = "none"; void cap.offsetWidth; cap.style.animation = ""; }

    updateChrome();
    updateLock();
    stopNarration();
    if (state.autoRead) setTimeout(playNarration, 420);
    hideSwipeHint();
  }

  function updateChrome() {
    prevBtn.disabled = state.index === 0;
    nextBtn.disabled = state.index === STORY.scenes.length - 1;
    pagerEl.textContent = (state.index + 1) + " / " + STORY.scenes.length;
    dotsEl.innerHTML = "";
    STORY.scenes.forEach((s, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "dot" + (i === state.index ? " active" : "") + (i >= STORY.freeScenes && !state.unlocked ? " locked" : "");
      b.setAttribute("aria-label", state.lang === "en" ? "Page " + (i + 1) : (i + 1) + "번째 장면");
      b.addEventListener("click", () => go(i));
      dotsEl.appendChild(b);
    });
  }

  /* ---------- 범위/스와이프/키보드 ---------- */
  let dragX = null, dragY = null, moved = false;
  stage.addEventListener("pointerdown", (e) => { dragX = e.clientX; dragY = e.clientY; moved = false; });
  stage.addEventListener("pointermove", (e) => {
    if (dragX === null) return;
    if (Math.abs(e.clientX - dragX) > 14) moved = true;
    // 시차 효과
    const sec = els[state.index];
    const art = $(".art", sec);
    if (art && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const dx = (e.clientX / window.innerWidth - 0.5) * -14;
      const dy = (e.clientY / window.innerHeight - 0.5) * -10;
      art.style.transform = "translate3d(" + dx + "px," + dy + "px,0) scale(1.03)";
    }
  });
  stage.addEventListener("pointerup", (e) => {
    if (dragX === null) return;
    const dx = e.clientX - dragX;
    const dy = e.clientY - dragY;
    dragX = null;
    if (Math.abs(dx) > 52 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      go(state.index + (dx < 0 ? 1 : -1));
    } else if (!moved) {
      tapAt(e.clientX, e.clientY);
    }
  });
  stage.addEventListener("pointercancel", () => { dragX = null; });

  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === " ") { e.preventDefault(); go(state.index + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(state.index - 1); }
  });

  /* ---------- 오디오: 낭독 ---------- */
  const narration = new Audio();
  narration.preload = "auto";
  let pendingPlay = false;
  let speechOn = false;
  let toastOnceShown = false;

  narration.addEventListener("ended", () => {
    updateReadUI();
    if (state.autoRead && state.index < STORY.scenes.length - 1) {
      setTimeout(() => { if (narration.ended) go(state.index + 1); }, 2600);
    }
  });
  narration.addEventListener("error", () => {
    // 낭독 음성이 아직 없을 때: 브라우저 음성으로 임시 대체
    if (!pendingPlay && narration.paused) return;
    pendingPlay = false;
    state.audioFallback[state.lang] = true;
    if (speakFallback()) {
      if (!toastOnceShown) { toastOnceShown = true; toast(t("toastAudioMissing")); }
    }
  });

  function narrationSrc() {
    const s = STORY.scenes[state.index];
    if (s && s.audio) return s.audio.replace("{lang}", state.lang);
    return "assets/audio/nar-" + state.lang + "-" + state.index + ".mp3";
  }

  function sceneText() {
    const s = STORY.scenes[state.index];
    const lines = (s.lines && (s.lines[state.lang] || s.lines.ko)) || [];
    return lines.join(" ");
  }

  function speakFallback() {
    if (!("speechSynthesis" in window)) return false;
    const text = sceneText();
    if (!text) return false;
    try { speechSynthesis.cancel(); } catch (e) {}
    const u = new SpeechSynthesisUtterance(text);
    u.lang = state.lang === "ko" ? "ko-KR" : "en-US";
    u.rate = 0.86; u.pitch = 1.03; u.volume = 0.95;
    const pick = () => {
      const vs = speechSynthesis.getVoices() || [];
      const want = state.lang === "ko" ? "ko" : "en";
      return vs.find((v) => v.lang && v.lang.toLowerCase().indexOf(want) === 0);
    };
    const v0 = pick();
    if (v0) u.voice = v0;
    u.onend = () => {
      speechOn = false;
      updateReadUI();
      if (state.autoRead && state.index < STORY.scenes.length - 1) {
        setTimeout(() => { if (!speechOn) go(state.index + 1); }, 2600);
      }
    };
    u.onerror = () => { speechOn = false; updateReadUI(); };
    speechOn = true;
    speechSynthesis.speak(u);
    updateReadUI();
    duckBgm(true);
    return true;
  }

  function playNarration() {
    if (!state.sound) return;
    if (state.index >= STORY.freeScenes && !state.unlocked) return;
    if (state.audioFallback[state.lang]) { speakFallback(); return; }
    const src = narrationSrc();
    if (!narration.src.endsWith(src)) {
      narration.src = src;
      narration.load();
    }
    pendingPlay = true;
    const p = narration.play();
    if (p && p.catch) p.catch(() => {});
    updateReadUI();
    duckBgm(true);
  }

  function stopNarration() {
    pendingPlay = false;
    if (!narration.paused) { narration.pause(); }
    if (speechOn) {
      speechOn = false;
      try { speechSynthesis.cancel(); } catch (e) {}
    }
    duckBgm(false);
    updateReadUI();
  }

  function toggleNarration() {
    if (speechOn) { stopNarration(); return; }
    if (narration.paused || narration.ended) playNarration(); else stopNarration();
  }

  function updateReadUI() {
    const playing = speechOn || (!narration.paused && !narration.ended);
    readBtn.classList.toggle("playing", playing);
    readBtn.setAttribute("aria-pressed", playing ? "true" : "false");
    $(".ico-read", readBtn).textContent = playing ? "❚❚" : "▶";
    readBtn.setAttribute("aria-label", playing ? t("readPause") : t("readPlay"));
  }

  /* ---------- 오디오: 자장가 ---------- */
  const bgm = new Audio();
  bgm.loop = true; bgm.preload = "none"; bgm.volume = 0;
  let bgmReady = false, bgmFadeTimer = null;
  bgm.addEventListener("canplay", () => { bgmReady = true; });
  bgm.addEventListener("error", () => { bgmBtn.classList.add("unavailable"); });

  function setBgm(on) {
    state.bgmOn = on;
    LS.set("bgm", on ? "1" : "0");
    bgmBtn.setAttribute("aria-pressed", on ? "true" : "false");
    if (on) {
      if (!bgm.getAttribute("src")) bgm.src = STORY.bgm;
      bgm.play().catch(() => {});
      fadeBgm(0.26);
    } else {
      fadeBgm(0);
      setTimeout(() => { if (!state.bgmOn) bgm.pause(); }, 500);
    }
  }
  function fadeBgm(target) {
    clearInterval(bgmFadeTimer);
    bgmFadeTimer = setInterval(() => {
      const d = target - bgm.volume;
      if (Math.abs(d) < 0.02) { bgm.volume = Math.max(0, Math.min(1, target)); clearInterval(bgmFadeTimer); return; }
      bgm.volume = Math.max(0, Math.min(1, bgm.volume + d * 0.18));
    }, 55);
  }
  function duckBgm(duck) {
    if (!state.bgmOn) return;
    fadeBgm(duck ? 0.09 : 0.26);
  }

  /* ---------- 효과음 (WebAudio) ---------- */
  let actx = null;
  function ensureAudio() {
    if (!actx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      actx = new AC();
    }
    if (actx.state === "suspended") actx.resume();
    return actx;
  }
  function tone(opts) {
    if (!state.sound) return;
    const ctx = ensureAudio();
    if (!ctx) return;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = opts.type || "sine";
    const now = ctx.currentTime;
    o.frequency.setValueAtTime(opts.freq, now);
    if (opts.slideTo) o.frequency.exponentialRampToValueAtTime(opts.slideTo, now + (opts.dur || 0.4));
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(opts.gain || 0.06, now + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, now + (opts.dur || 0.4));
    o.connect(g).connect(ctx.destination);
    o.start(now);
    o.stop(now + (opts.dur || 0.4) + 0.05);
  }
  function sfxSparkle() {
    [1046, 1318, 1568, 2093].forEach((f, i) =>
      setTimeout(() => tone({ freq: f, dur: 0.5, gain: 0.045, type: "triangle" }), i * 60));
  }
  function sfxBubble() { tone({ freq: 380, slideTo: 950, dur: 0.18, gain: 0.05, type: "sine" }); }
  function sfxPop() { tone({ freq: 700, slideTo: 240, dur: 0.14, gain: 0.04, type: "sine" }); }

  /* ---------- Canvas: 따뜻한 먼지와 보케 ---------- */
  const canvas = $("#fx");
  const ctx2d = canvas.getContext("2d");
  const fx = { w: 0, h: 0, dpr: 1, t: 0, motes: [], bokeh: [], bursts: [], running: true };

  function resizeFx() {
    fx.dpr = Math.min(window.devicePixelRatio || 1, 2);
    fx.w = window.innerWidth; fx.h = window.innerHeight;
    canvas.width = Math.floor(fx.w * fx.dpr);
    canvas.height = Math.floor(fx.h * fx.dpr);
    canvas.style.width = fx.w + "px";
    canvas.style.height = fx.h + "px";
    ctx2d.setTransform(fx.dpr, 0, 0, fx.dpr, 0, 0);

    fx.motes = [];
    const n = Math.round((fx.w * fx.h) / 16000);
    for (let i = 0; i < Math.min(70, Math.max(26, n)); i++) {
      fx.motes.push({
        x: Math.random() * fx.w, y: Math.random() * fx.h,
        r: 0.8 + Math.random() * 1.8,
        vx: (Math.random() - 0.5) * 5, vy: -(3 + Math.random() * 8),
        ph: Math.random() * 6.28, sp: 0.4 + Math.random() * 0.9,
        a: 0.16 + Math.random() * 0.4
      });
    }
    fx.bokeh = [];
    for (let i = 0; i < 7; i++) {
      fx.bokeh.push({
        x: Math.random() * fx.w, y: Math.random() * fx.h,
        r: 26 + Math.random() * 60,
        vx: (Math.random() - 0.5) * 3, vy: -(2 + Math.random() * 4),
        ph: Math.random() * 6.28, a: 0.05 + Math.random() * 0.07
      });
    }
  }

  function drawFx() {
    if (!fx.running) return;
    fx.t += 0.016;
    ctx2d.clearRect(0, 0, fx.w, fx.h);

    for (const b of fx.bokeh) {
      b.x += b.vx * 0.016; b.y += b.vy * 0.016;
      if (b.y < -b.r * 2) { b.y = fx.h + b.r; b.x = Math.random() * fx.w; }
      const gg = ctx2d.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
      gg.addColorStop(0, "rgba(255,206,140," + (b.a * (0.7 + 0.3 * Math.sin(fx.t * 0.5 + b.ph))) + ")");
      gg.addColorStop(1, "rgba(255,206,140,0)");
      ctx2d.fillStyle = gg;
      ctx2d.beginPath(); ctx2d.arc(b.x, b.y, b.r, 0, 6.283); ctx2d.fill();
    }

    for (const m of fx.motes) {
      m.x += (m.vx + Math.sin(fx.t * m.sp + m.ph) * 4) * 0.016;
      m.y += m.vy * 0.016;
      if (m.y < -8) { m.y = fx.h + 8; m.x = Math.random() * fx.w; }
      if (m.x < -8) m.x = fx.w + 8; else if (m.x > fx.w + 8) m.x = -8;
      const tw = 0.55 + 0.45 * Math.sin(fx.t * m.sp * 1.4 + m.ph);
      ctx2d.globalAlpha = m.a * tw;
      ctx2d.fillStyle = "rgba(255,224,170,1)";
      ctx2d.beginPath(); ctx2d.arc(m.x, m.y, m.r, 0, 6.283); ctx2d.fill();
    }
    ctx2d.globalAlpha = 1;

    for (let i = fx.bursts.length - 1; i >= 0; i--) {
      const b = fx.bursts[i]; b.life += 0.016;
      if (b.life > b.max) { fx.bursts.splice(i, 1); continue; }
      const a = 1 - b.life / b.max;
      ctx2d.globalAlpha = a * 0.5;
      ctx2d.strokeStyle = "rgba(255,214,150,1)"; ctx2d.lineWidth = 1.2;
      ctx2d.beginPath(); ctx2d.arc(b.x, b.y, 10 + b.life * 90, 0, 6.283);
      ctx2d.stroke();
    }
    ctx2d.globalAlpha = 1;
    requestAnimationFrame(drawFx);
  }

  /* ---------- 터치 반응 ---------- */
  function tapAt(x, y) {
    fx.bursts.push({ x, y, life: 0, max: 1.3 });
    tone({ freq: 392, dur: 0.7, gain: 0.022, type: "sine" });
    if (navigator.vibrate) { try { navigator.vibrate(8); } catch (e) {} }
  }

  /* ---------- 잠금 ---------- */
  function updateLock() {
    const locked = state.index >= STORY.freeScenes && !state.unlocked;
    lockEl.hidden = !locked;
    document.body.classList.toggle("locked", locked);
    if (locked) stopNarration();
  }

  const previewBtn = $("#previewBtn");
  if (previewBtn) previewBtn.addEventListener("click", () => { go(0); });
  // .lock-cta 는 HTML 에 적힌 실제 검로드 주소로 바로 이동한다.

  /* ---------- 토스트 ---------- */
  let toastTimer = null;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  /* ---------- 상단/하단 버튼 ---------- */
  function markStarted() {
    if (state.started) return;
    state.started = true;
    if (state.bgmOn) setBgm(true);
    if (state.autoRead) setTimeout(() => { if (narration.paused) playNarration(); }, 260);
  }
  document.addEventListener("pointerdown", markStarted, { once: true });
  document.addEventListener("keydown", markStarted, { once: true });

  langBtn.addEventListener("click", () => {
    state.lang = state.lang === "ko" ? "en" : "ko";
    LS.set("lang", state.lang);
    stopNarration();
    applyText();
    updateChrome();
    if (state.autoRead) setTimeout(playNarration, 260);
    burst(window.innerWidth * 0.5, window.innerHeight * 0.42, 18, "star");
  });

  soundBtn.addEventListener("click", () => {
    state.sound = !state.sound;
    LS.set("sound", state.sound ? "1" : "0");
    soundBtn.setAttribute("aria-pressed", state.sound ? "true" : "false");
    if (!state.sound) { stopNarration(); if (state.bgmOn) setBgm(false); }
    else if (state.bgmOn) setBgm(true);
  });

  prevBtn.addEventListener("click", () => go(state.index - 1));
  nextBtn.addEventListener("click", () => go(state.index + 1));
  readBtn.addEventListener("click", () => { markStarted(); toggleNarration(); });

  autoBtn.addEventListener("click", () => {
    state.autoRead = !state.autoRead;
    LS.set("auto", state.autoRead ? "1" : "0");
    autoBtn.setAttribute("aria-pressed", state.autoRead ? "true" : "false");
    if (!state.autoRead) stopNarration();
    else playNarration();
  });

  bgmBtn.addEventListener("click", () => { markStarted(); setBgm(!state.bgmOn); });

  function hideSwipeHint() { /* 스와이프 힌트 없음 */ }

  /* ---------- 시작 ---------- */
  function init() {
    buildScenes();
    applyText();
    updateChrome();
    resizeFx();
    drawFx();
    els[0].dataset.state = "active";
    updateLock();

    autoBtn.setAttribute("aria-pressed", state.autoRead ? "true" : "false");
    bgmBtn.setAttribute("aria-pressed", state.bgmOn ? "true" : "false");
    soundBtn.setAttribute("aria-pressed", state.sound ? "true" : "false");

    // 첫 장면 영상 재생
    const v0 = $("video", els[0]);
    if (v0 && v0.dataset.src) { v0.setAttribute("src", v0.dataset.src); v0.play().catch(() => {}); }

    // 화면 회전/리사이즈
    let rz;
    window.addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(resizeFx, 180); });
    document.addEventListener("visibilitychange", () => {
      fx.running = !document.hidden;
      if (!document.hidden) requestAnimationFrame(drawFx);
      if (document.hidden) { if (!narration.paused) narration.pause(); updateReadUI(); }
    });

    // QA: ?scene=3 으로 특정 장면부터 보기
    const q = new URLSearchParams(location.search);
    if (q.has("scene")) {
      const n = parseInt(q.get("scene"), 10);
      if (!isNaN(n)) go(n - 1, { force: true });
    }
  }

  init();
})();
