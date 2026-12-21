/* ===== Pip & Puddle web storybook engine ===== */
(function () {
  "use strict";

  const STORY = window.STORY;
  const $ = (s, r) => (r || document).querySelector(s);
  const KEY = "msl-duck-01";

  const LS = {
    get(k, d) { try { const v = localStorage.getItem(KEY + ":" + k); return v === null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(KEY + ":" + k, String(v)); } catch (e) {} }
  };
  const SS = {
    get(k) { try { return sessionStorage.getItem(KEY + ":" + k); } catch (e) { return null; } },
    set(k, v) { try { sessionStorage.setItem(KEY + ":" + k, String(v)); } catch (e) {} }
  };

  // duck-01: cover and the first two scenes (freeScenes) are free; after that a purchase card.
  // The buyer full edition build (duck-01-full) sets FULL_OPEN = true to open every page.
  const FULL_OPEN = false;

  const LANG_PARAM = (() => { const v = new URLSearchParams(location.search).get("lang"); return v === "en" || v === "ko" || v === "es" || v === "zh" ? v : null; })();
  const state = {
    lang: LANG_PARAM || (["ko", "en", "es", "zh"].indexOf(LS.get("lang", "en")) >= 0 ? LS.get("lang", "en") : "en"),
    index: 0,
    unlocked: FULL_OPEN,
    autoRead: LS.get("auto", "1") !== "0",
    bgmOn: LS.get("bgm", "0") === "1",
    sound: LS.get("sound", "1") !== "0",
    started: false,
    audioMissing: {},
    audioFallback: {}
  };

  const I18N = {
    en: {
      brand: "MM Studio Lab",
      langLabel: "English",
      lockEyebrow: "From here",
      lockTitle: "The rest of the story is waiting!",
      lockDesc: "All 10 pages, narration in English, Korean, Spanish & Chinese, gentle music and 5 printable coloring pages.",
      lockItem1: "All 10 pages · 4-language narration",
      lockItem2: "Animated scenes · background music",
      lockItem3: "5 printable coloring pages (PDF)",
      lockCta: "Get the full storybook · $7.99",
      lockNote: "Secure checkout on Gumroad. Your download includes the full storybook link and the coloring pages.",
      previewBtn: "Back to the free preview",
      readPlay: "Read to me",
      readPause: "Pause reading",
      autoOn: "Auto-read", autoOff: "Auto-read",
      bgmOn: "Music", bgmOff: "Music",
      endedTitle: "The End",
      endedDesc: "Thanks for splashing along!",
      again: "Read it again!",
      toastAudioMissing: "The narration is still being prepared.",
      swipe: "Swipe to turn"
    },
    ko: {
      brand: "MM Studio Lab",
      langLabel: "한국어",
      lockEyebrow: "여기부터",
      lockTitle: "이야기의 나머지가 기다리고 있어요!",
      lockDesc: "전체 10장면, 한국어·영어·스페인어·중국어 낭독, 잔잔한 음악과 색칠 도안 5장까지.",
      lockItem1: "전체 10장면 · 4개 국어 낭독",
      lockItem2: "움직이는 장면 · 배경음악",
      lockItem3: "색칠 도안 5장 (PDF)",
      lockCta: "전체 동화책 보기 · $7.99",
      lockNote: "Gumroad에서 안전하게 결제합니다. 구매 후 전체 동화책 링크와 색칠 도안을 받으실 수 있어요.",
      previewBtn: "무료 맛보기로 돌아가기",
      readPlay: "읽어 주기",
      readPause: "읽기 멈춤",
      autoOn: "자동 읽기", autoOff: "자동 읽기",
      bgmOn: "음악", bgmOff: "음악",
      endedTitle: "끝",
      endedDesc: "함께 첨벙첨벙 즐거웠어요!",
      again: "다시 읽기!",
      toastAudioMissing: "낭독을 준비 중이에요.",
      swipe: "밀어서 넘기기"
    },
    es: {
      brand: "MM Studio Lab",
      langLabel: "Español",
      lockEyebrow: "Desde aquí",
      lockTitle: "¡El resto de la historia te espera!",
      lockDesc: "Las 10 páginas, narración en español, inglés, coreano y chino, música suave y 5 páginas para colorear.",
      lockItem1: "Las 10 páginas · narración en 4 idiomas",
      lockItem2: "Escenas animadas · música de fondo",
      lockItem3: "5 páginas para colorear (PDF)",
      lockCta: "Ver el cuento completo · $7.99",
      lockNote: "Pago seguro en Gumroad. Tu compra incluye el enlace al cuento completo y las páginas para colorear.",
      previewBtn: "Volver a la vista gratuita",
      readPlay: "Léeme",
      readPause: "Pausar lectura",
      autoOn: "Lectura automática", autoOff: "Lectura automática",
      bgmOn: "Música", bgmOff: "Música",
      endedTitle: "Fin",
      endedDesc: "¡Gracias por chapotear conmigo!",
      again: "¡Leer otra vez!",
      toastAudioMissing: "La narración todavía se está preparando.",
      swipe: "Desliza para girar"
    },
    zh: {
      brand: "MM Studio Lab",
      langLabel: "中文",
      lockEyebrow: "从这里开始",
      lockTitle: "故事的后续在等你！",
      lockDesc: "全部10页，中文、英文、韩文、西班牙文朗读，轻柔音乐和5张涂色画。",
      lockItem1: "全部10页 · 四种语言朗读",
      lockItem2: "动态画面 · 背景音乐",
      lockItem3: "5张可打印涂色画（PDF）",
      lockCta: "看完整绘本 · $7.99",
      lockNote: "在 Gumroad 安全结账。购买后可获得完整绘本链接和涂色画。",
      previewBtn: "回到免费试读",
      readPlay: "读给我听",
      readPause: "暂停朗读",
      autoOn: "自动朗读", autoOff: "自动朗读",
      bgmOn: "音乐", bgmOff: "音乐",
      endedTitle: "故事结束",
      endedDesc: "谢谢你一起哗啦哗啦玩水！",
      again: "再读一遍！",
      toastAudioMissing: "朗读还在准备中。",
      swipe: "滑动翻页"
    }
  };
  const t = (k) => (I18N[state.lang] && I18N[state.lang][k]) || I18N.en[k] || "";
  const pageLabel = (n) => (state.lang === "ko" ? n + "번째 장면" : state.lang === "es" ? "Página " + n : state.lang === "zh" ? "第 " + n + " 页" : "Page " + n);

  /* ---------- DOM ---------- */
  const stage = $("#stage");
  const dotsEl = $("#dots");
  const pagerEl = $("#pager");
  const lockEl = $("#lock");
  const toastEl = $("#toast");
  const soundBtn = $("#soundBtn");
  const prevBtn = $("#prevBtn");
  const nextBtn = $("#nextBtn");
  const readBtn = $("#readBtn");
  const autoBtn = $("#autoBtn");
  const bgmBtn = $("#bgmBtn");
  const els = [];

  /* ---------- build scenes ---------- */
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
          '<span class="cover-badge">' + (STORY.badge || "PICTURE BOOK") + '</span>' +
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

  /* ---------- caption / cover text ---------- */
  function applyText() {
    document.documentElement.lang = state.lang;
    document.body.dataset.lang = state.lang;
    // document title
    if (STORY.title && STORY.title[state.lang]) document.title = STORY.title[state.lang];

    STORY.scenes.forEach((s, i) => {
      const sec = els[i];
      const lines = (s.lines && s.lines[state.lang]) || (s.lines && s.lines.en) || [];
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
        $(".cover-sub", sec).textContent = STORY.subtitle[state.lang];
      }
      if (s.ending) {
        $(".ending h3", sec).textContent = t("endedTitle");
        $(".ending p", sec).textContent = t("endedDesc");
        $(".ending .again", sec).textContent = t("again");
      }
    });

    // static UI labels
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (I18N[state.lang][key] !== undefined) el.innerHTML = I18N[state.lang][key];
    });
    document.querySelectorAll(".lang-btn").forEach((b) => {
      b.setAttribute("aria-pressed", b.dataset.lang === state.lang ? "true" : "false");
    });
    const A = state.lang === "en"
      ? { stage: "Storybook", sound: "Sound on and off", prev: "Previous page", next: "Next page", dots: "Choose a page" }
      : state.lang === "es"
      ? { stage: "Cuento", sound: "Sonido encendido y apagado", prev: "Página anterior", next: "Página siguiente", dots: "Elegir página" }
      : state.lang === "zh"
      ? { stage: "绘本", sound: "声音开/关", prev: "上一页", next: "下一页", dots: "选择页面" }
      : { stage: "동화책", sound: "소리 켜기/끄기", prev: "이전 장면", next: "다음 장면", dots: "장면 선택" };
    stage.setAttribute("aria-label", A.stage);
    soundBtn.setAttribute("aria-label", A.sound);
    prevBtn.setAttribute("aria-label", A.prev);
    nextBtn.setAttribute("aria-label", A.next);
    dotsEl.setAttribute("aria-label", A.dots);
    readBtn.setAttribute("aria-label", t("readPlay"));
    updateReadUI();
  }

  /* ---------- page turn ---------- */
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
    // restart caption animation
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
      b.setAttribute("aria-label", pageLabel(i + 1));
      b.addEventListener("click", () => go(i));
      dotsEl.appendChild(b);
    });
  }

  /* ---------- drag / swipe / keyboard ---------- */
  let dragX = null, dragY = null, moved = false;
  stage.addEventListener("pointerdown", (e) => { dragX = e.clientX; dragY = e.clientY; moved = false; });
  stage.addEventListener("pointermove", (e) => {
    if (dragX === null) return;
    if (Math.abs(e.clientX - dragX) > 14) moved = true;
    // parallax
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

  /* ---------- audio: narration ---------- */
  const narration = new Audio();
  narration.preload = "auto";
  let pendingPlay = false;
  let speechOn = false;
  let toastOnceShown = false;

  narration.addEventListener("ended", () => {
    updateReadUI();
    if (state.autoRead && state.index < STORY.scenes.length - 1) {
      setTimeout(() => { if (narration.ended) go(state.index + 1); }, 1400);
    }
  });
  narration.addEventListener("error", () => {
    // If the narration file is missing: fall back to browser speech.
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
    const lines = (s.lines && (s.lines[state.lang] || s.lines.en)) || [];
    return lines.join(" ");
  }

  function speakFallback() {
    if (!("speechSynthesis" in window)) return false;
    const text = sceneText();
    if (!text) return false;
    try { speechSynthesis.cancel(); } catch (e) {}
    const u = new SpeechSynthesisUtterance(text);
    u.lang = state.lang === "ko" ? "ko-KR" : state.lang === "es" ? "es-419" : state.lang === "zh" ? "zh-CN" : "en-US";
    u.rate = 0.86; u.pitch = 1.03; u.volume = 0.95;
    const pick = () => {
      const vs = speechSynthesis.getVoices() || [];
      const want = state.lang === "ko" ? "ko" : state.lang === "es" ? "es" : state.lang === "zh" ? "zh" : "en";
      return vs.find((v) => v.lang && v.lang.toLowerCase().indexOf(want) === 0);
    };
    const v0 = pick();
    if (v0) u.voice = v0;
    u.onend = () => {
      speechOn = false;
      updateReadUI();
      if (state.autoRead && state.index < STORY.scenes.length - 1) {
        setTimeout(() => { if (!speechOn) go(state.index + 1); }, 1400);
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

  /* ---------- audio: background music ---------- */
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
      fadeBgm(0.30);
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
    fadeBgm(duck ? 0.16 : 0.30);
  }

  /* ---------- sound effects (WebAudio) ---------- */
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

  /* ---------- canvas particles ---------- */
  const canvas = $("#fx");
  const ctx2d = canvas.getContext("2d");
  const fx = {
    w: 0, h: 0, dpr: 1, t: 0,
    stars: [], dust: [], streaks: [], bursts: [],
    ambient: "stars", nextStreak: 0, nextDust: 0, running: true
  };

  function resizeFx() {
    fx.dpr = Math.min(window.devicePixelRatio || 1, 2);
    fx.w = window.innerWidth; fx.h = window.innerHeight;
    canvas.width = Math.floor(fx.w * fx.dpr);
    canvas.height = Math.floor(fx.h * fx.dpr);
    canvas.style.width = fx.w + "px";
    canvas.style.height = fx.h + "px";
    ctx2d.setTransform(fx.dpr, 0, 0, fx.dpr, 0, 0);

    fx.stars = [];
    const n = Math.round((fx.w * fx.h) / 8000);
    for (let i = 0; i < Math.min(240, Math.max(70, n)); i++) {
      fx.stars.push({
        x: Math.random() * fx.w, y: Math.random() * fx.h * 0.75,
        r: Math.random() * 1.7 + 0.4, p: Math.random() * Math.PI * 2,
        sp: 0.6 + Math.random() * 1.6, gold: Math.random() > 0.42
      });
    }
    fx.dust = [];
  }

  function star4(g, x, y, r, rot) {
    g.save(); g.translate(x, y); g.rotate(rot || 0);
    g.beginPath();
    g.moveTo(0, -r);
    g.quadraticCurveTo(r * 0.18, -r * 0.18, r, 0);
    g.quadraticCurveTo(r * 0.18, r * 0.18, 0, r);
    g.quadraticCurveTo(-r * 0.18, r * 0.18, -r, 0);
    g.quadraticCurveTo(-r * 0.18, -r * 0.18, 0, -r);
    g.closePath(); g.fill(); g.restore();
  }

  function spawnDust(kind) {
    const x = Math.random() * fx.w;
    if (kind === "bubble") {
      fx.dust.push({ kind: "bubble", x, y: fx.h + 20, r: 6 + Math.random() * 20, vy: -(18 + Math.random() * 30), vx: (Math.random() - 0.5) * 12, life: 0, max: 11 + Math.random() * 5, hue: 190 + Math.random() * 60 });
    } else if (kind === "sparkle") {
      const cols = ["rgba(255,226,150,1)", "rgba(255,250,220,1)", "rgba(255,180,220,1)", "rgba(190,230,255,1)", "rgba(200,255,220,1)"];
      fx.dust.push({ kind: "spark", x: Math.random() * fx.w, y: Math.random() * fx.h * 0.92, r: 1.6 + Math.random() * 3.6, vy: -(8 + Math.random() * 22), vx: (Math.random() - 0.5) * 12, life: 0, max: 4 + Math.random() * 4, col: cols[(Math.random() * cols.length) | 0], shape: Math.random() > 0.6 ? "star" : "dot" });
    } else {
      fx.dust.push({ kind: "spark", x, y: -10, r: 1.2 + Math.random() * 2.8, vy: 24 + Math.random() * 46, vx: (Math.random() - 0.5) * 16, life: 0, max: 7 + Math.random() * 5, col: "rgba(255,226,150,1)", shape: "star" });
    }
  }

  function burst(x, y, n, mode) {
    const colors = mode === "bubble"
      ? ["rgba(180,235,255,.95)", "rgba(255,255,255,.95)", "rgba(205,245,255,.85)", "rgba(255,200,240,.85)"]
      : ["rgba(255,214,130,1)", "rgba(255,248,225,1)", "rgba(255,170,80,.95)", "rgba(255,150,205,.95)", "rgba(170,215,255,.9)", "rgba(190,255,215,.9)"];
    const parts = [];
    const count = n || 34;
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 50 + Math.random() * 240;
      const shapes = mode === "bubble" ? ["bubble", "star", "dot"] : ["star", "star", "heart", "note", "dot"];
      parts.push({
        x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 50,
        r: (mode === "bubble" ? 2.6 : 2.4) + Math.random() * (mode === "bubble" ? 7 : 5),
        rot: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 5,
        c: colors[(Math.random() * colors.length) | 0],
        shape: shapes[(Math.random() * shapes.length) | 0]
      });
    }
    fx.bursts.push({ x, y, parts, life: 0, max: 1.45, ring: mode !== "bubble" });
  }

  function heartShape(g, x, y, r, rot) {
    g.save(); g.translate(x, y); g.rotate(rot || 0); g.beginPath();
    g.moveTo(0, r * 0.75);
    g.bezierCurveTo(-r * 1.5, -r * 0.35, -r * 0.55, -r * 1.35, 0, -r * 0.45);
    g.bezierCurveTo(r * 0.55, -r * 1.35, r * 1.5, -r * 0.35, 0, r * 0.75);
    g.closePath(); g.fill(); g.restore();
  }

  function noteShape(g, x, y, r, rot) {
    g.save(); g.translate(x, y); g.rotate(rot || 0);
    g.beginPath(); g.ellipse(0, r * 0.6, r * 0.62, r * 0.48, -0.4, 0, Math.PI * 2); g.fill();
    g.fillRect(r * 0.42, -r * 1.05, r * 0.24, r * 1.7);
    g.beginPath(); g.moveTo(r * 0.6, -r * 1.05); g.quadraticCurveTo(r * 1.35, -r * 0.75, r * 0.7, -r * 0.25); g.closePath(); g.fill();
    g.restore();
  }

  function drawFx() {
    if (!fx.running) return;
    fx.t += 0.016;
    ctx2d.clearRect(0, 0, fx.w, fx.h);
    const t = fx.t;

    // stars
    ctx2d.save();
    ctx2d.globalCompositeOperation = "lighter";
    for (const s of fx.stars) {
      const tw = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * s.sp + s.p));
      ctx2d.globalAlpha = 0.7 * tw;
      ctx2d.fillStyle = s.gold ? "rgba(255,226,166,1)" : "rgba(222,238,255,1)";
      const rr = s.r * (0.85 + tw * 0.6);
      ctx2d.beginPath();
      ctx2d.arc(s.x, s.y, rr, 0, Math.PI * 2);
      ctx2d.fill();
      // glow halo
      const g = ctx2d.createRadialGradient(s.x, s.y, 0, s.x, s.y, rr * 7);
      g.addColorStop(0, s.gold ? "rgba(255,214,140," + (0.36 * tw) + ")" : "rgba(190,222,255," + (0.3 * tw) + ")");
      g.addColorStop(1, "rgba(255,214,140,0)");
      ctx2d.fillStyle = g;
      ctx2d.beginPath();
      ctx2d.arc(s.x, s.y, rr * 7, 0, Math.PI * 2);
      ctx2d.fill();
      if (s.r > 1.1) {
        ctx2d.globalAlpha = 0.5 * tw;
        ctx2d.fillStyle = "rgba(255,240,200,1)";
        ctx2d.fillRect(s.x - s.r * 5, s.y - 0.5, s.r * 10, 1);
        ctx2d.fillRect(s.x - 0.5, s.y - s.r * 5, 1, s.r * 10);
      }
    }
    ctx2d.restore();

    // ambient particles
    fx.nextDust -= 0.016;
    if (fx.nextDust <= 0) {
      const amb = fx.ambient;
      if (amb === "bubbles") { spawnDust("bubble"); if (Math.random() > 0.55) spawnDust("sparkle"); }
      else if (amb === "sparkle") spawnDust(Math.random() > 0.35 ? "sparkle" : "fall");
      else if (amb === "starfall") spawnDust(t > 0 && Math.random() > 0.45 ? "sparkle" : "fall");
      else if (Math.random() > 0.7) spawnDust("sparkle");
      fx.nextDust = amb === "bubbles" ? 0.075 : (amb === "sparkle" ? 0.055 : 0.1);
    }

    for (let i = fx.dust.length - 1; i >= 0; i--) {
      const p = fx.dust[i];
      p.life += 0.016;
      p.x += p.vx * 0.016;
      p.y += p.vy * 0.016;
      if (p.kind === "bubble") { p.vx += Math.sin(fx.t * 2 + p.y * 0.02) * 0.6; p.vy *= 0.997; }
      const a = Math.max(0, Math.min(1, p.life / 0.6)) * Math.max(0, Math.min(1, (p.max - p.life) / 1.4));
      if (p.life > p.max || p.y < -40 || p.y > fx.h + 40) { fx.dust.splice(i, 1); continue; }
      ctx2d.save();
      ctx2d.globalCompositeOperation = "lighter";
      if (p.kind === "bubble") {
        ctx2d.globalAlpha = a * 0.55;
        const g = ctx2d.createRadialGradient(p.x - p.r * 0.3, p.y - p.r * 0.3, p.r * 0.1, p.x, p.y, p.r);
        g.addColorStop(0, "rgba(255,255,255,.95)");
        g.addColorStop(0.55, "hsla(" + p.hue + ",100%,88%,.35)");
        g.addColorStop(1, "hsla(" + p.hue + ",100%,70%,.08)");
        ctx2d.fillStyle = g;
        ctx2d.beginPath(); ctx2d.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = "rgba(255,255,255,.5)"; ctx2d.lineWidth = 0.7; ctx2d.stroke();
      } else {
        ctx2d.globalAlpha = a;
        ctx2d.fillStyle = p.col || "rgba(255,222,150,1)";
        if (p.shape === "star") star4(ctx2d, p.x, p.y, p.r * 1.3, p.life * 1.6);
        else { ctx2d.beginPath(); ctx2d.arc(p.x, p.y, p.r * 0.8, 0, Math.PI * 2); ctx2d.fill(); }
      }
      ctx2d.restore();
    }

    // shooting stars
    fx.nextStreak -= 0.016;
    if (fx.nextStreak <= 0) {
      fx.nextStreak = 1.9 + Math.random() * 3.2;
      if (fx.ambient === "starfall" || Math.random() > 0.5) {
        fx.streaks.push({ x: fx.w * (0.35 + Math.random() * 0.7), y: -20, vx: -120 - Math.random() * 120, vy: 220 + Math.random() * 160, life: 0, max: 1.6, len: 90 + Math.random() * 90 });
      }
    }
    for (let i = fx.streaks.length - 1; i >= 0; i--) {
      const s = fx.streaks[i];
      s.life += 0.016; s.x += s.vx * 0.016; s.y += s.vy * 0.016;
      const a = Math.max(0, 1 - s.life / s.max);
      if (s.life > s.max || s.y > fx.h + 60) { fx.streaks.splice(i, 1); continue; }
      const nx = s.x - s.vx * 0.09, ny = s.y - s.vy * 0.09;
      const grd = ctx2d.createLinearGradient(s.x, s.y, nx, ny);
      grd.addColorStop(0, "rgba(255,240,200," + (0.85 * a) + ")");
      grd.addColorStop(1, "rgba(255,220,150,0)");
      ctx2d.strokeStyle = grd; ctx2d.lineWidth = 2.4; ctx2d.lineCap = "round";
      ctx2d.beginPath(); ctx2d.moveTo(s.x, s.y); ctx2d.lineTo(nx, ny); ctx2d.stroke();
    }

    // tap burst
    for (let i = fx.bursts.length - 1; i >= 0; i--) {
      const b = fx.bursts[i];
      b.life += 0.016;
      if (b.life > b.max) { fx.bursts.splice(i, 1); continue; }
      const a = 1 - b.life / b.max;
      ctx2d.save();
      ctx2d.globalAlpha = a;
      ctx2d.globalCompositeOperation = "lighter";
      if (b.ring) {
        ctx2d.strokeStyle = "rgba(255,224,160," + (0.6 * a) + ")";
        ctx2d.lineWidth = 1.4;
        ctx2d.beginPath();
        ctx2d.arc(b.x, b.y, 8 + b.life * 120, 0, Math.PI * 2);
        ctx2d.stroke();
      }
      for (const p of b.parts) {
        const px = p.x + p.vx * b.life;
        const py = p.y + p.vy * b.life + 60 * b.life * b.life;
        ctx2d.globalAlpha = a;
        ctx2d.fillStyle = p.c;
        if (p.shape === "star") star4(ctx2d, px, py, p.r * 1.15, p.rot + p.vr * b.life);
        else if (p.shape === "heart") heartShape(ctx2d, px, py, p.r * 1.1, p.rot + p.vr * b.life);
        else if (p.shape === "note") noteShape(ctx2d, px, py, p.r * 1.1, p.rot + p.vr * b.life);
        else if (p.shape === "bubble") {
          ctx2d.beginPath(); ctx2d.arc(px, py, p.r, 0, Math.PI * 2); ctx2d.fill();
          ctx2d.strokeStyle = "rgba(255,255,255,.6)"; ctx2d.lineWidth = 0.6; ctx2d.stroke();
        } else {
          ctx2d.beginPath(); ctx2d.arc(px, py, p.r, 0, Math.PI * 2); ctx2d.fill();
        }
      }
      ctx2d.restore();
    }

    requestAnimationFrame(drawFx);
  }

  /* ---------- tap reactions ---------- */
  function tapAt(x, y) {
    const amb = (STORY.scenes[state.index].ambient) || "stars";
    if (amb === "bubbles") { burst(x, y, 24, "bubble"); sfxBubble(); }
    else { burst(x, y, 40, "star"); sfxSparkle(); }
    if (navigator.vibrate) { try { navigator.vibrate(12); } catch (e) {} }
  }

  /* ---------- lock (purchase card after the free preview) ---------- */
  function updateLock() {
    const locked = state.index >= STORY.freeScenes && !state.unlocked;
    if (lockEl) lockEl.hidden = !locked;
    document.body.classList.toggle("locked", locked);
    if (locked) stopNarration();
  }

  const previewBtn = $("#previewBtn");
  if (previewBtn) previewBtn.addEventListener("click", () => { go(Math.max(0, STORY.freeScenes - 1)); });

  /* ---------- toast ---------- */
  let toastTimer = null;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  /* ---------- top / bottom buttons ---------- */
  function markStarted() {
    if (state.started) return;
    state.started = true;
    if (state.bgmOn) setBgm(true);
    if (state.autoRead) setTimeout(() => { if (narration.paused) playNarration(); }, 260);
  }
  document.addEventListener("pointerdown", markStarted, { once: true });
  document.addEventListener("keydown", markStarted, { once: true });

  const langBar = $("#langBar");
  if (langBar) {
    langBar.addEventListener("click", (e) => {
      const b = e.target.closest(".lang-btn");
      if (!b) return;
      const next = b.dataset.lang;
      if (!next || next === state.lang) return;
      state.lang = next;
      LS.set("lang", state.lang);
      stopNarration();
      applyText();
      updateChrome();
      if (state.autoRead) setTimeout(playNarration, 260);
      burst(window.innerWidth * 0.5, window.innerHeight * 0.42, 18, "star");
    });
  }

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

  function hideSwipeHint() { /* no swipe hint */ }

  /* ---------- start ---------- */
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

    // play the first scene video
    const v0 = $("video", els[0]);
    if (v0 && v0.dataset.src) { v0.setAttribute("src", v0.dataset.src); v0.play().catch(() => {}); }

    // resize
    let rz;
    window.addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(resizeFx, 180); });
    document.addEventListener("visibilitychange", () => {
      fx.running = !document.hidden;
      if (!document.hidden) requestAnimationFrame(drawFx);
      if (document.hidden) { if (!narration.paused) narration.pause(); updateReadUI(); }
    });

    // QA: open a specific scene with ?scene=3
    const q = new URLSearchParams(location.search);
    if (q.has("scene")) {
      const n = parseInt(q.get("scene"), 10);
      if (!isNaN(n)) go(n - 1, { force: true });
    }
  }

  init();
})();
