/* ============================================================
   Mimi Studio Lab — platform config
   ------------------------------------------------------------
   [토스페이먼츠 실결제 연결 방법]
   심사 승인 후 토스페이먼츠 상점관리자에서 발급한 클라이언트 키
   (live_ck_... 또는 test_ck_...)를 아래 clientKey 에 그대로 붙여넣으면
   /kr/ 결제 모달의 [토스페이먼츠로 결제하기] 버튼이 곧바로 결제창을 엽니다.
   (success.html / fail.html 로 돌아오며, 최종 승인은 서버에서
    paymentKey 로 토스 승인 API를 호출해 처리해야 합니다.)
   ============================================================ */
window.PLATFORM_CONFIG = {
  toss: {
    clientKey: '',                 // ← 승인 후 발급받은 클라이언트 키를 여기에
    mid: 'bill_gmimih4gj',         // 가맹점 MID (건강환경연구소)
    merchantName: '건강환경연구소',
    reviewStatus: '심사중'
  },
  gumroadScript: 'https://gumroad.com/js/gumroad.js'
};
