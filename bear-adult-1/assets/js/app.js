/* ===== 아기 곰 힐링 1호 — 저녁 힐링 모션북 엔진 ===== */
(function () {
  "use strict";

  const STORY = window.STORY;
  const $ = (s, r) => (r || document).querySelector(s);
  const KEY = "msl-bear-adult-1";

  const LS = {
    get(k, d) { try { const v = localStorage.getItem(KEY + ":" + k); return v === null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(KEY + ":" + k, String(v)); } catch (e) {} }
  };
  const SS = {
    get(k) { try { return sessionStorage.getItem(KEY + ":" + k); } catch (e) { return null; } },
    set(k, v) { try { sessionStorage.setItem(KEY + ":" + k, String(v)); } catch (e) {} }
  };

  // 아기 곰 힐링 1호: 표지와 첫 장면(freeScenes)까지는 무료 맛보기,
  // 그 뒤는 전체판 안내(잠금) 카드를 보여 준다.
  // (소장용 전체판 배포본에서는 빌드가 FULL_OPEN = true 로 바꿔 잠금 없이 연다.)
  const FULL_OPEN = false;

  const state = {
    index: 0,
    unlocked: FULL_OPEN || SS.get("unlock") === "1",
    autoRead: LS.get("auto", "1") !== "0",
    bgmOn: LS.get("bgm", "0") === "1",
    sound: LS.get("sound", "1") !== "0",
    started: false,
    audioFallback: false
  };

  const T = {
    readPlay: "이 장면 읽어 주기",
    readPause: "낭독 멈추기",
    endedTitle: "오늘의 한 장을 다 읽었어요",
    endedDesc: "언제든 다시, 천천히 읽어 주세요.",
    again: "처음부터 다시 읽기",
    toastAudioMissing: "낭독 음성을 준비 중이에요. 잠시만 기다려 주세요."
  };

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

  /* ---------- 장면 생성 ---------- */
  function buildScenes() {
    STORY.scenes.forEach((s, i) => {
      const sec = document.createElement("section");
      sec.className = "scene";
      sec.dataset.id = s.id;
      sec.dataset.kind = s.kind || "scene";
      sec.dataset.motion = s.motion || "kenburns";
      sec.dataset.state = i === 0 ? "active" : "idle";
      sec.setAttribute("aria-label", (i + 1) + "번째 장면");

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
        end.querySelector(".again").addEventListener("click", () => { stopNarration(); go(0); });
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
    document.title = STORY.title;

    STORY.scenes.forEach((s, i) => {
      const sec = els[i];
      const lines = s.lines || [];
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
        const tl = STORY.titleLines || [STORY.title];
        const tEl = $(".cover-title", sec);
        tEl.textContent = "";
        tl.forEach((part, pi) => {
          tEl.appendChild(document.createTextNode(part));
          if (pi < tl.length - 1) tEl.appendChild(document.createElement("br"));
        });
        tEl.setAttribute("aria-label", tl.join(" "));
        const bEl = $(".cover-badge", sec);
        if (bEl) bEl.textContent = STORY.badge || "아기 곰 힐링 1호";
        const subEl = $(".cover-sub", sec);
        if (subEl) subEl.textContent = STORY.subtitle || "";
      }
      if (s.ending) {
        $(".ending h3", sec).textContent = T.endedTitle;
        $(".ending p", sec).textContent = T.endedDesc;
        $(".ending .again", sec).textContent = T.again;
      }
    });

    readBtn.setAttribute("aria-label", T.readPlay);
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
      b.setAttribute("aria-label", (i + 1) + "번째 장면");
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
    state.audioFallback = true;
    if (speakFallback()) {
      if (!toastOnceShown) { toastOnceShown = true; toast(T.toastAudioMissing); }
    }
  });

  function narrationSrc() {
    const s = STORY.scenes[state.index];
    if (s && s.audio) return s.audio;
    return "assets/audio/nar-ko-" + state.index + ".mp3";
  }

  function sceneText() {
    const s = STORY.scenes[state.index];
    const lines = (s && s.lines) || [];
    return lines.join(" ");
  }

  function speakFallback() {
    if (!("speechSynthesis" in window)) return false;
    const text = sceneText();
    if (!text) return false;
    try { speechSynthesis.cancel(); } catch (e) {}
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "ko-KR";
    u.rate = 0.86; u.pitch = 1.03; u.volume = 0.95;
    const pick = () => {
      const vs = speechSynthesis.getVoices() || [];
      return vs.find((v) => v.lang && v.lang.toLowerCase().indexOf("ko") === 0);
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
    if (state.audioFallback) { speakFallback(); return; }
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
    readBtn.setAttribute("aria-label", playing ? T.readPause : T.readPlay);
  }

  /* ---------- 오디오: 배경음악 (피아노 + 빗소리·벽난로) ---------- */
  const bgm = new Audio();
  bgm.loop = true; bgm.preload = "none"; bgm.volume = 0;
  let bgmFadeTimer = null;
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
    if (lockEl) lockEl.hidden = !locked;
    document.body.classList.toggle("locked", locked);
    if (locked) stopNarration();
  }

  const previewBtn = $("#previewBtn");
  if (previewBtn) previewBtn.addEventListener("click", () => { go(0); });
  // .lock-cta 는 HTML 에 적힌 실제 스마트스토어 주소로 바로 이동한다.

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
