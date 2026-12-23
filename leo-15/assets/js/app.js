/* ===== MM Studio Lab 웹 동화책 엔진 ===== */
(function () {
  "use strict";

  const STORY = window.STORY;
  const $ = (s, r) => (r || document).querySelector(s);
  const KEY = "msl-leo-15";

  const LS = {
    get(k, d) { try { const v = localStorage.getItem(KEY + ":" + k); return v === null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(KEY + ":" + k, String(v)); } catch (e) {} }
  };
  const SS = {
    get(k) { try { return sessionStorage.getItem(KEY + ":" + k); } catch (e) { return null; } },
    set(k, v) { try { sessionStorage.setItem(KEY + ":" + k, String(v)); } catch (e) {} }
  };

  // 2026-12-18 전체 열람 해제: 링크를 열면 누구나 1페이지(표지)부터 10페이지(엔딩)까지
  // 잠금 카드 없이 바로 볼 수 있도록 잠금 게이트를 기본 비활성화한다.
  const FULL_OPEN = true;

  // 2026-12-18 영문판(검로드) 배포용: ?lang=en / ?lang=ko / ?lang=es / ?lang=zh 로 첫 화면 언어를 지정한다.
  // 주소의 언어는 이번 방문에만 적용하고, 기기에 저장된 언어 설정은 바꾸지 않는다.
  const LANG_PARAM = (() => {
    try {
      const v = (new URLSearchParams(location.search).get("lang") || "").toLowerCase();
      return v === "en" || v === "ko" || v === "es" || v === "zh" ? v : null;
    } catch (e) { return null; }
  })();

  const state = {
    lang: LANG_PARAM || (["ko", "en", "es", "zh"].indexOf(LS.get("lang", "ko")) >= 0 ? LS.get("lang", "ko") : "ko"),
    index: 0,
    unlocked: FULL_OPEN || SS.get("unlock") === "1",
    autoRead: LS.get("auto", "1") !== "0",
    sing: LS.get("sing", "1") !== "0",
    bgmOn: LS.get("bgm", "0") === "1",
    sound: LS.get("sound", "1") !== "0",
    started: false,
    audioMissing: {},
    audioFallback: {}
  };

  const I18N = {
    ko: {
      brand: "MM Studio Lab",
      langLabel: "한국어",
      lockEyebrow: "여기서부터는",
      lockTitle: "전체 10장면이 열려 있어요",
      lockDesc: "영·한·스페인어·중국어 낭독과 배경음악까지 모두 담았어요.<br>아이와 함께 천천히 넘겨 보세요.",
      lockItem1: "전체 10장면 · 4개 국어 낭독과 동요",
      lockItem2: "배경음악 · 모션 그림",
      lockItem3: "언제든 다시 볼 수 있는 열람권",
      cta1: "스마트스토어에서 열람권 받기",
      cta2: "크몽에서 구매하기",
      trial: "체험용 전체 열람 열기",
      note: "검수용 체험 열람은 이 기기에서만 열려요.",
      readPlay: "이 장면 읽어 주기",
      readPause: "낭독 멈추기",
      singPlay: "이 장면 노래 부르기",
      singPause: "노래 멈추기",
      singOn: "🎵 노래", singOff: "🎵 노래",
      fullOn: "🎵 전체 동요", fullOff: "🎵 전체 동요",
      autoOn: "자동", autoOff: "자동",
      bgmOn: "배경음악", bgmOff: "배경음악",
      endedTitle: "이야기 끝",
      endedDesc: "오늘도 참 잘했어요!",
      again: "처음부터 다시 보기",
      toastAudioMissing: "낭독 음성을 준비 중이에요. 잠시만 기다려 주세요.",
      toastTrial: "체험용 전체 열람이 열렸어요. 검수용으로만 확인해 주세요.",
      toastBuy: "열람권 판매 페이지를 준비 중이에요.",
      swipe: "밀어서 넘기기"
    },
    en: {
      brand: "MM Studio Lab",
      langLabel: "English",
      lockEyebrow: "From here",
      lockTitle: "All 10 scenes are open",
      lockDesc: "English, Korean, Spanish and Chinese narration, plus background music.<br>Turn the pages slowly, together.",
      lockItem1: "All 10 scenes · 4-language narration & sing-along song",
      lockItem2: "Background music · animated art",
      lockItem3: "Unlimited access, anytime",
      cta1: "Get the storybook",
      cta2: "Buy on Gumroad",
      trial: "Open full preview (for review)",
      note: "The review preview opens only on this device.",
      readPlay: "Read to me",
      readPause: "Pause reading",
      singPlay: "Sing this page",
      singPause: "Pause song",
      singOn: "🎵 Sing", singOff: "🎵 Sing",
      fullOn: "🎵 Full song", fullOff: "🎵 Full song",
      autoOn: "Auto", autoOff: "Auto",
      bgmOn: "Music", bgmOff: "Music",
      endedTitle: "The End",
      endedDesc: "You did a great job today!",
      again: "Read it again!",
      toastAudioMissing: "The narration is still being prepared.",
      toastTrial: "Full preview unlocked. Please use it for review only.",
      toastBuy: "The purchase page is being prepared.",
      swipe: "Swipe to turn"
    },
    es: {
      brand: "MM Studio Lab",
      langLabel: "Español",
      lockEyebrow: "Desde aquí",
      lockTitle: "Los 10 escenarios están abiertos",
      lockDesc: "Narración en español, inglés, coreano y chino, además de música de fondo.<br>Pasen las páginas con calma, juntos.",
      lockItem1: "Los 10 escenarios · narración y canción en 4 idiomas",
      lockItem2: "Música de fondo · arte animado",
      lockItem3: "Acceso ilimitado, cuando quieras",
      cta1: "Consigue el cuento",
      cta2: "Comprar en Gumroad",
      trial: "Abrir vista completa (para revisión)",
      note: "La vista de revisión se abre solo en este dispositivo.",
      readPlay: "Léeme",
      readPause: "Pausar lectura",
      singPlay: "Cantar esta página",
      singPause: "Pausar canción",
      singOn: "🎵 Cantar", singOff: "🎵 Cantar",
      fullOn: "🎵 Canción", fullOff: "🎵 Canción",
      autoOn: "Auto", autoOff: "Auto",
      bgmOn: "Música", bgmOff: "Música",
      endedTitle: "Fin",
      endedDesc: "¡Lo hiciste muy bien hoy!",
      again: "¡Leer otra vez!",
      toastAudioMissing: "La narración todavía se está preparando.",
      toastTrial: "Vista completa desbloqueada. Úsala solo para revisión.",
      toastBuy: "La página de compra se está preparando.",
      swipe: "Desliza para girar"
    },
    zh: {
      brand: "MM Studio Lab",
      langLabel: "中文",
      lockEyebrow: "从这里开始",
      lockTitle: "10个场景全部开放",
      lockDesc: "中文、英文、韩文和西班牙文朗读，还有背景音乐。<br>和孩子一起慢慢翻看吧。",
      lockItem1: "全部10个场景 · 四种语言朗读和唱歌",
      lockItem2: "背景音乐 · 动态图画",
      lockItem3: "随时可以再看的阅读权限",
      cta1: "获取这本绘本",
      cta2: "在Gumroad购买",
      trial: "打开完整预览（供审核）",
      note: "审核预览仅在此设备上打开。",
      readPlay: "读给我听",
      readPause: "暂停朗读",
      singPlay: "唱这一页",
      singPause: "暂停唱歌",
      singOn: "🎵 唱歌", singOff: "🎵 唱歌",
      fullOn: "🎵 整首歌", fullOff: "🎵 整首歌",
      autoOn: "自动", autoOff: "自动",
      bgmOn: "音乐", bgmOff: "音乐",
      endedTitle: "故事结束",
      endedDesc: "你今天真棒！",
      again: "再读一遍！",
      toastAudioMissing: "朗读还在准备中。",
      toastTrial: "完整预览已解锁，仅供审核使用。",
      toastBuy: "购买页面正在准备中。",
      swipe: "滑动翻页"
    }
  };
  const t = (k) => (I18N[state.lang] && I18N[state.lang][k]) || I18N.ko[k] || "";
  const pageLabel = (n) => (state.lang === "en" ? "Page " + n : state.lang === "es" ? "Página " + n : state.lang === "zh" ? "第 " + n + " 页" : n + "번째 장면");

  /* ---------- DOM ---------- */
  const stage = $("#stage");
  const dotsEl = $("#dots");
  const pagerEl = $("#pager");
  const lockEl = $("#lock");
  const toastEl = $("#toast");
  const langBar = $("#langBar");
  const soundBtn = $("#soundBtn");
  const prevBtn = $("#prevBtn");
  const nextBtn = $("#nextBtn");
  const readBtn = $("#readBtn");
  const autoBtn = $("#autoBtn");
  const bgmBtn = $("#bgmBtn");
  const trialBtn = $("#trialBtn");
  const singBtn = $("#singBtn");
  const fullBtn = $("#fullBtn");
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
    readBtn.setAttribute("aria-label", t(state.sing ? "singPlay" : "readPlay"));
    document.body.classList.toggle("singing", state.sing);
    if (singBtn) singBtn.setAttribute("aria-pressed", state.sing ? "true" : "false");
    if (!state.sing) clearLyricHighlight();
    updateFullUI();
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
    afterSceneChange(forward, opts.fromFull);
  }

  function afterSceneChange(forward, fromFull) {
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
    if (fullActive) {
      if (!fromFull) seekFullToScene(state.index);
    } else if (state.autoRead) {
      setTimeout(playNarration, 420);
    }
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
    clearLyricHighlight();
    if (state.autoRead && !fullActive && state.index < STORY.scenes.length - 1) {
      setTimeout(() => { if (narration.ended && !fullActive) go(state.index + 1); }, 1400);
    }
  });
  narration.addEventListener("timeupdate", () => {
    if (fullActive || !state.sing) return;
    if (!(narration.duration > 0)) return;
    setLyricProgress(narration.currentTime / narration.duration);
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

  function singSrc() {
    const s = STORY.scenes[state.index];
    if (s && s.sing) return (typeof s.sing === "string" ? s.sing : s.sing[state.lang]) || null;
    return null;
  }

  function currentAudioSrc() {
    if (state.sing) {
      const sg = singSrc();
      if (sg) return sg;
    }
    return narrationSrc();
  }

  function lyricLines() {
    const box = $(".caption-inner", els[state.index]);
    return box ? Array.prototype.slice.call(box.querySelectorAll(".line")) : [];
  }
  function clearLyricHighlight() {
    if (!els[state.index]) return;
    lyricLines().forEach((l) => l.classList.remove("sing-now"));
  }
  function setLyricProgress(p) {
    const lines = lyricLines();
    if (!lines.length) return;
    if (!(p > 0)) { lines.forEach((l) => l.classList.remove("sing-now")); return; }
    const q = Math.max(0, Math.min(0.999, (p - 0.05) / 0.9));
    const idx = Math.min(lines.length - 1, Math.floor(q * lines.length));
    lines.forEach((l, i) => l.classList.toggle("sing-now", i === idx));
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
    if (fullActive) return;
    if (state.index >= STORY.freeScenes && !state.unlocked) return;
    if (state.audioFallback[state.lang] && !state.sing) { speakFallback(); return; }
    const src = currentAudioSrc();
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
    clearLyricHighlight();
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
    readBtn.setAttribute("aria-label", playing ? t(state.sing ? "singPause" : "readPause") : t(state.sing ? "singPlay" : "readPlay"));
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

  /* ---------- 오디오: 전체 동요 (이어 듣기 · 자동 넘김) ---------- */
  const fullAudio = new Audio();
  fullAudio.preload = "none";
  let fullActive = false;

  function songMeta() { return (STORY.song && STORY.song[state.lang]) || null; }
  function segAt(t) {
    const m = songMeta();
    if (!m || !m.start) return 0;
    for (let i = m.start.length - 1; i >= 0; i--) { if (t >= m.start[i] - 0.06) return i; }
    return 0;
  }
  function seekFullToScene(idx) {
    const m = songMeta();
    if (!m || !m.start || m.start[idx] === undefined) return;
    try { fullAudio.currentTime = m.start[idx] + 0.02; } catch (e) {}
  }
  function updateFullUI() {
    if (fullBtn) {
      fullBtn.style.display = songMeta() ? "" : "none";
      fullBtn.setAttribute("aria-pressed", fullActive ? "true" : "false");
      fullBtn.setAttribute("aria-label", fullActive ? t("fullOff") : t("fullOn"));
    }
    document.body.classList.toggle("fullsong", fullActive);
  }
  function stopFullSong() {
    fullActive = false;
    if (!fullAudio.paused) fullAudio.pause();
    clearLyricHighlight();
    updateFullUI();
    duckBgm(false);
  }
  function startFullSong() {
    const m = songMeta();
    if (!m || !state.sound) return;
    stopNarration();
    fullActive = true;
    if (!fullAudio.getAttribute("src") || !fullAudio.src.endsWith(m.src)) {
      fullAudio.src = m.src;
      fullAudio.load();
    }
    const go_ = () => { seekFullToScene(state.index); const p = fullAudio.play(); if (p && p.catch) p.catch(() => {}); };
    if (fullAudio.readyState >= 1) go_(); else fullAudio.addEventListener("loadedmetadata", go_, { once: true });
    updateFullUI();
    duckBgm(true);
  }
  function toggleFullSong() { if (fullActive) stopFullSong(); else startFullSong(); }
  fullAudio.addEventListener("timeupdate", () => {
    if (!fullActive) return;
    const m = songMeta();
    if (!m || !m.start) return;
    const t = fullAudio.currentTime;
    const si = segAt(t);
    if (si !== state.index) go(si, { fromFull: true });
    if (m.start[state.index] !== undefined && m.dur[state.index]) {
      setLyricProgress((t - m.start[state.index]) / m.dur[state.index]);
    }
  });
  fullAudio.addEventListener("ended", () => {
    stopFullSong();
    if (state.autoRead) setTimeout(playNarration, 500);
  });
  fullAudio.addEventListener("error", () => { if (fullActive) stopFullSong(); });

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

  /* ---------- Canvas 파티클 ---------- */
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

    // 별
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
      // 발광 후광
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

    // 환경 파티클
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

    // 별똥별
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

    // 터치 버스트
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

  /* ---------- 터치 반응 ---------- */
  function tapAt(x, y) {
    const amb = (STORY.scenes[state.index].ambient) || "stars";
    if (amb === "bubbles") { burst(x, y, 24, "bubble"); sfxBubble(); }
    else { burst(x, y, 40, "star"); sfxSparkle(); }
    if (navigator.vibrate) { try { navigator.vibrate(12); } catch (e) {} }
  }

  /* ---------- 잠금 ---------- */
  function updateLock() {
    const locked = state.index >= STORY.freeScenes && !state.unlocked;
    lockEl.hidden = !locked;
    document.body.classList.toggle("locked", locked);
    if (locked) stopNarration();
  }

  trialBtn.addEventListener("click", () => {
    state.unlocked = true;
    SS.set("unlock", "1");
    updateLock();
    updateChrome();
    toast(t("toastTrial"));
    if (state.autoRead) setTimeout(playNarration, 300);
  });

  document.querySelectorAll(".lock-cta").forEach((a) => {
    a.addEventListener("click", (e) => { e.preventDefault(); toast(t("toastBuy")); });
    a.setAttribute("href", "#");
  });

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

  if (langBar) {
    langBar.addEventListener("click", (e) => {
      const b = e.target.closest(".lang-btn");
      if (!b) return;
      const next = b.dataset.lang;
      if (!next || next === state.lang) return;
      state.lang = next;
      LS.set("lang", state.lang);
      stopNarration();
      const wasFull = fullActive;
      if (wasFull) stopFullSong();
      applyText();
      updateChrome();
      if (wasFull) setTimeout(startFullSong, 60);
      else if (state.autoRead) setTimeout(playNarration, 260);
      burst(window.innerWidth * 0.5, window.innerHeight * 0.42, 18, "star");
    });
  }

  soundBtn.addEventListener("click", () => {
    state.sound = !state.sound;
    LS.set("sound", state.sound ? "1" : "0");
    soundBtn.setAttribute("aria-pressed", state.sound ? "true" : "false");
    if (singBtn) singBtn.setAttribute("aria-pressed", state.sing ? "true" : "false");
    updateFullUI();
    if (!state.sound) { stopNarration(); stopFullSong(); if (state.bgmOn) setBgm(false); }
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

  if (singBtn) singBtn.addEventListener("click", () => {
    markStarted();
    state.sing = !state.sing;
    LS.set("sing", state.sing ? "1" : "0");
    singBtn.setAttribute("aria-pressed", state.sing ? "true" : "false");
    stopNarration();
    applyText();
    burst(window.innerWidth * 0.5, window.innerHeight * 0.42, 14, "star");
    if (!fullActive && state.autoRead) setTimeout(playNarration, 260);
  });
  if (fullBtn) fullBtn.addEventListener("click", () => { markStarted(); toggleFullSong(); });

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
    if (singBtn) singBtn.setAttribute("aria-pressed", state.sing ? "true" : "false");
    updateFullUI();

    // 첫 장면 영상 재생
    const v0 = $("video", els[0]);
    if (v0 && v0.dataset.src) { v0.setAttribute("src", v0.dataset.src); v0.play().catch(() => {}); }

    // 화면 회전/리사이즈
    let rz;
    window.addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(resizeFx, 180); });
    document.addEventListener("visibilitychange", () => {
      fx.running = !document.hidden;
      if (!document.hidden) requestAnimationFrame(drawFx);
      if (document.hidden) { if (!narration.paused) narration.pause(); if (!fullAudio.paused) fullAudio.pause(); updateReadUI(); }
    });

    // QA: ?scene=3 으로 특정 장면부터 보기
    const q = new URLSearchParams(location.search);
    if (q.has("scene")) {
      const n = parseInt(q.get("scene"), 10);
      if (!isNaN(n)) go(n - 1, { force: true });
    }
    if (q.has("unlock")) { state.unlocked = true; updateLock(); updateChrome(); }
  }

  init();
})();
