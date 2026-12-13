/* ============================================================
   별담 — 1회 단건 결제 상태와 결제 화면
   정식 결제 연동 전까지는 체험 모드로 동작합니다.
   토스페이먼츠 단건 결제 연결 지점은 README의 연동 안내를 참고하세요.
   (월구독·자동결제·정기결제 없음 — 6,900원 1회 결제)
   ============================================================ */
(function () {
  'use strict';

  var KEY = 'byeoldam.membership.v1';   // 기존 방문자의 저장값과 호환
  var PLAN = {
    id: 'byeoldam-onetime',
    name: '별담 전체 리포트',
    price: 6900,
    cycle: 'once',
    autoRenew: false
  };

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function read() {
    try {
      var raw = localStorage.getItem(KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  }
  function write(v) {
    try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {}
  }
  function isActive() {
    var m = read();
    return !!(m && m.status === 'active');
  }
  function fmtDate(d) {
    return d.getFullYear() + '년 ' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일';
  }

  /* ---------- 결제 모달 ---------- */
  var modal, currentMethod = 'card';

  function setStep(n) {
    if (!modal) return;
    $$('[data-step]', modal).forEach(function (el) {
      el.hidden = Number(el.dataset.step) !== n;
    });
    $$('[data-step-dot]', modal).forEach(function (el) {
      el.classList.toggle('on', Number(el.dataset.stepDot) <= n);
    });
    var card = $('.modal-card', modal);
    if (card) card.scrollTop = 0;
  }

  function open() {
    modal = $('#checkout');
    if (!modal) return;
    if (isActive()) {
      // 이미 전체 리포트를 결제한 경우 다시 결제하지 않고 안내만
      if (window.ByeoldamToast) window.ByeoldamToast('이미 전체 리포트를 열어 두셨습니다. 오늘의 운세로 이동합니다.');
      setTimeout(function () { location.href = 'today.html'; }, 700);
      return;
    }
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    setStep(1);
    var agree = $('#agree-all');
    if (agree) agree.checked = false;
    var btn = $('[data-pay-submit]', modal);
    if (btn) {
      btn.disabled = true;
      btn.textContent = '동의하고 결제하기';
    }
  }

  function close() {
    if (!modal) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  function complete() {
    var now = new Date();
    var m = {
      plan: PLAN.id, name: PLAN.name, price: PLAN.price, cycle: 'once',
      status: 'active', test: true, method: currentMethod,
      autoRenew: false, paidOnce: true,
      purchasedAt: now.toISOString()
    };
    write(m);

    var box = $('#receipt-box');
    if (box) {
      box.innerHTML =
        '상품 ' + PLAN.name + ' (1회 결제)<br>' +
        '결제 금액 ' + PLAN.price.toLocaleString('ko-KR') + '원 · ' + fmtDate(now) + '<br>' +
        '결제 수단 ' + (currentMethod === 'card' ? '신용·체크카드' : '계좌 간편결제') + '<br>' +
        '<b>자동결제 없음</b> · 다음 달에 다시 청구되지 않습니다<br>' +
        '<span style="color:var(--warn)">체험 모드로 처리되었습니다. 실제 금액은 청구되지 않았습니다.</span>';
    }
    setStep(3);
    updateHeadCta();
    if (window.ByeoldamOnSubscribe) window.ByeoldamOnSubscribe(m);
  }

  function updateHeadCta() {
    var cta = $('.head-cta');
    if (!cta) return;
    if (isActive()) {
      cta.textContent = '내 리포트';
      cta.setAttribute('href', 'index.html#report');
    }
  }

  function bind() {
    modal = $('#checkout');
    if (!modal) return;

    modal.addEventListener('click', function (e) {
      if (e.target === modal) close();
    });
    $$('[data-close-modal]', modal).forEach(function (b) {
      b.addEventListener('click', close);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('open')) close();
    });

    $$('[data-go-step]', modal).forEach(function (b) {
      b.addEventListener('click', function () { setStep(Number(b.dataset.goStep)); });
    });

    $$('.pay-method', modal).forEach(function (el) {
      el.addEventListener('click', function () {
        $$('.pay-method', modal).forEach(function (o) {
          o.classList.remove('sel');
          o.setAttribute('aria-checked', 'false');
        });
        el.classList.add('sel');
        el.setAttribute('aria-checked', 'true');
        currentMethod = el.dataset.pay;
      });
      el.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.click(); }
      });
    });

    updateHeadCta();

    var agree = $('#agree-all');
    var submit = $('[data-pay-submit]', modal);
    if (agree && submit) {
      var sync = function () { submit.disabled = !agree.checked; };
      agree.addEventListener('change', sync);
      sync();
      submit.addEventListener('click', function () {
        if (!agree.checked) return;
        submit.disabled = true;
        submit.textContent = '처리 중…';
        // 결제창 호출 지점 (정식 연동 시 토스페이먼츠 단건 결제 승인으로 교체)
        setTimeout(function () {
          submit.textContent = '동의하고 결제하기';
          complete();
        }, 900);
      });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind);
  else bind();

  window.ByeoldamCheckout = { open: open, close: close, isActive: isActive, plan: PLAN, read: read };
})();
