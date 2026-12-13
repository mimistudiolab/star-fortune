/* ============================================================
   별담 — 황금 별 채우기 + 성진(星塵) 캔버스
   <div class="starfield" data-stars="30">        → CSS 반짝임 별
   <div class="starfield" data-stars="60" data-dust> → 그 위에 Canvas 금빛 입자(마우스·스크롤 반응)
   ============================================================ */
(function () {
  'use strict';

  var REDUCE = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  function paint(boxes, prefix) {
    var S = window.StarContent;
    if (!S) return;
    Array.prototype.forEach.call(boxes, function (box, i) {
      if (!box || box.dataset.starsDone === '1') return;
      box.dataset.starsDone = '1';
      var n = parseInt(box.getAttribute('data-stars'), 10) || 26;
      var seed = (box.getAttribute('data-stars-seed') || prefix || 'byeoldam') + '|' + i;
      var rnd = S.rng(S.hash(seed));
      var html = '';
      for (var k = 0; k < n; k++) {
        var x = (rnd() * 100).toFixed(2);
        var y = (rnd() * 100).toFixed(2);
        var s = (0.7 + rnd() * 1.5).toFixed(2);
        var delay = (rnd() * 6).toFixed(2);
        var dur = (2.8 + rnd() * 3.8).toFixed(2);
        var big = rnd() > 0.79;
        html += '<i class="tw' + (big ? ' spark' : '') + '" style="left:' + x + '%;top:' + y +
          '%;--s:' + s + ';animation-delay:' + delay + 's;animation-duration:' + dur + 's"></i>';
      }
      box.insertAdjacentHTML('beforeend', html);
    });
  }

  /* ---------- 성진(星塵) 캔버스 ----------
     · 금빛 입자가 아주 느리게 떠오르며 반짝인다
     · 마우스가 지나가면 시차를 두고 따라 흔들리고, 스크롤하면 층마다 다르게 흐른다
     · 화면 밖으로 나가거나 탭이 가려지면 애니메이션을 멈춘다 (배터리·CPU 절약) */
  var sprite = null;
  function getSprite() {
    if (sprite) return sprite;
    var c = document.createElement('canvas');
    c.width = c.height = 64;
    var g = c.getContext('2d');
    var grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grd.addColorStop(0, 'rgba(255,255,252,1)');
    grd.addColorStop(0.18, 'rgba(255,246,214,0.96)');
    grd.addColorStop(0.44, 'rgba(246,214,150,0.62)');
    grd.addColorStop(0.74, 'rgba(201,164,104,0.18)');
    grd.addColorStop(1, 'rgba(201,164,104,0)');
    g.fillStyle = grd;
    g.beginPath();
    g.arc(32, 32, 32, 0, Math.PI * 2);
    g.fill();
    sprite = c;
    return c;
  }

  var CANVAS_OK = (function () {
    try { return !!document.createElement('canvas').getContext('2d'); } catch (e) { return false; }
  })();

  function mountDust(box) {
    if (!CANVAS_OK || !box || box.dataset.dustDone === '1') return;
    box.dataset.dustDone = '1';

    var cv = document.createElement('canvas');
    cv.className = 'dust';
    cv.setAttribute('aria-hidden', 'true');
    box.appendChild(cv);
    var ctx = cv.getContext('2d');
    if (!ctx) return;

    var dpr = Math.min(1.75, window.devicePixelRatio || 1);
    var sp = getSprite();
    var w = 1, h = 1, parts = [], raf = 0, running = false, last = 0;
    var mx = 0, my = 0, tx = 0, ty = 0;

    function seed() {
      var n = Math.round((w * h) / 19000);
      n = Math.max(14, Math.min(92, n));
      if (w < 560) n = Math.min(n, 34);
      parts = [];
      for (var i = 0; i < n; i++) {
        parts.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 0.5 + Math.random() * 1.9,
          d: 0.25 + Math.random() * 0.75,   // 시차 깊이
          vy: 3 + Math.random() * 11,        // 떠오르는 속도(px/s)
          ph: Math.random() * Math.PI * 2,
          tw: 0.5 + Math.random() * 1.7,     // 반짝임 속도
          a: 0.35 + Math.random() * 0.55
        });
      }
    }

    function draw(now) {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';
      var scroll = (window.scrollY || window.pageYOffset || 0);
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        var x = p.x + tx * 30 * p.d;
        var y = p.y + ty * 22 * p.d - scroll * 0.045 * p.d;
        y = ((y % (h + 20)) + h + 20) % (h + 20) - 10;
        x = ((x % (w + 20)) + w + 20) % (w + 20) - 10;
        var tw = 0.5 + 0.5 * Math.sin(now / 1000 * p.tw + p.ph);
        var alpha = p.a * (0.22 + 0.78 * tw * tw);
        var r = p.r * (1.4 + 2.6 * tw);
        ctx.globalAlpha = alpha;
        ctx.drawImage(sp, x - r, y - r, r * 2, r * 2);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
    }

    function frame(now) {
      if (!running) return;
      if (!cv.isConnected) { running = false; return; }
      var dt = last ? Math.min(48, now - last) : 16;
      last = now;
      tx += (mx - tx) * 0.055;
      ty += (my - ty) * 0.055;
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        p.y -= p.vy * dt / 1000 * (0.45 + p.d);
        if (p.y < -12) { p.y = h + 12; p.x = Math.random() * w; }
      }
      draw(now);
      raf = requestAnimationFrame(frame);
    }

    function start() {
      if (REDUCE || running) return;
      running = true; last = 0;
      raf = requestAnimationFrame(frame);
    }
    function stop() {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    }

    function size() {
      var r = box.getBoundingClientRect();
      w = Math.max(1, Math.round(r.width));
      h = Math.max(1, Math.round(r.height));
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      cv.style.width = '100%';
      cv.style.height = '100%';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
      draw(performance.now());
    }

    size();

    if (REDUCE) return;   // 움직임 줄이기: 정지된 입자만 보여 준다

    box.addEventListener('pointermove', function (e) {
      var r = box.getBoundingClientRect();
      mx = ((e.clientX - r.left) / Math.max(1, r.width)) * 2 - 1;
      my = ((e.clientY - r.top) / Math.max(1, r.height)) * 2 - 1;
    }, { passive: true });
    box.addEventListener('pointerleave', function () { mx = 0; my = 0; }, { passive: true });

    if ('ResizeObserver' in window) {
      var ro = new ResizeObserver(function () { size(); });
      ro.observe(box);
    } else {
      window.addEventListener('resize', size);
    }

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        es.forEach(function (en) { if (en.isIntersecting) start(); else stop(); });
      }, { threshold: 0.01 }).observe(box);
    } else {
      start();
    }

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop();
      else if (box.getBoundingClientRect().bottom > 0) start();
    });
  }

  window.ByeoldamStars = function (prefix) {
    paint(document.querySelectorAll('.starfield:not([data-stars-done])'), prefix);
    Array.prototype.forEach.call(document.querySelectorAll('.starfield[data-dust]'), mountDust);
  };

  function boot() {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function () { window.ByeoldamStars('byeoldam'); });
    } else {
      window.ByeoldamStars('byeoldam');
    }
  }
  boot();
})();
