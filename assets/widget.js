/* 호텔 더 보타닉 세운명동 — 분양 안내 AI 컨시어지 · 방문예약(FormSubmit AJAX 접수) 위젯
 * 외부 유료 API 없이 내장 규칙/키워드 기반으로 동작합니다.
 * 답변 데이터는 이 사이트(index.html)에 기록된 검증 정보만 사용합니다.
 * 방문예약은 FormSubmit AJAX(sinhwa9865@naver.com)로 접수 후 대표번호 1555-1903으로 안내 연락드립니다.
 */
(function () {
  "use strict";
  if (window.__bnWidget) return;
  window.__bnWidget = true;

  var TEL_HREF = "tel:15551903";
  var TEL_TEXT = "1555-1903";
  var FORM_ENDPOINT = "https://formsubmit.co/ajax/sinhwa9865@naver.com";
  var FORM_SUBJECT = "[호텔 더 보타닉] 새 방문예약 접수";
  var COMPLEX_NAME = "호텔 더 보타닉 세운명동";
  var ICON_CHECK = '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 12.5l5 5 10-11"/></svg>';
  var ICON_PHONE_LG = '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';
  var FALLBACK_TEXT = "문의하신 내용은 현재 안내 자료에서 확인되지 않습니다. 분양가·계약 조건 등 세부 내용은 1555-1903 또는 방문예약으로 바로 확인해 드립니다.";

  var ICON_SPARKLE = '<svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true"><path d="M12 0c.72 6.62 4.66 10.56 12 12-7.34 1.44-11.28 5.38-12 12-.72-6.62-4.66-10.56-12-12C7.34 10.56 11.28 6.62 12 0z" fill="currentColor"/></svg>';
  var AVATAR_SRC = "assets/ai-bot-cutout.webp";
  var ICON_PHONE = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';
  var ICON_PHONE_SM = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';
  var ICON_MIC = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2.8" width="6" height="10.6" rx="3"/><path d="M5.2 11a6.8 6.8 0 0 0 13.6 0"/><path d="M12 17.8v3.2"/></svg>';
  var ICON_SEND = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5.5"/><path d="M5.8 11.7L12 5.5l6.2 6.2"/></svg>';

  /* ───────── 상담 지식 데이터 (index.html 기록 기준) ───────── */
  var TOPICS = [
    { id: "price", label: "분양가가 궁금해요" },
    { id: "area", label: "객실 면적·타입" },
    { id: "ops", label: "운영 실적 OCC·ADR" },
    { id: "yield", label: "배당수익률" },
    { id: "operate", label: "위탁운영 구조" },
    { id: "facility", label: "호텔 부대시설" },
    { id: "location", label: "입지·교통" },
    { id: "visit", label: "방문예약·문의" }
  ];

  var KB = [
    {
      id: "greet",
      keys: ["안녕", "하이", "반가", "헬로", "hello"],
      text: "안녕하세요! 호텔 더 보타닉 세운명동 분양 안내 AI 컨시어지입니다.\n아래 질문을 누르거나 궁금한 내용을 직접 입력해 주세요."
    },
    {
      id: "price", topic: "분양가",
      keys: ["분양가", "분양 금액", "분양금액", "가격", "얼마", "금액", "시세", "평당", "분양가표", "50.03", "49.85", "46.45", "41.36", "42.03", "30.27", "30.78", "23.36", "50㎡", "49㎡", "46㎡", "41㎡", "42㎡", "30㎡", "23㎡", "50a", "50b", "30a", "30b", "30c", "23b", "23c", "41", "42", "46", "49", "50"],
      text: "2026년 12월 8일 기준 분양가표(부가세 포함) · 101동 150세대 + 102동 125세대 = 총 275세대입니다.\n• 23.36㎡(23B·23C, 3세대): 6.30~6.54억원\n• 30.27~30.78㎡(30A·30B·30C, 80세대): 8.04~8.46억원\n• 41.36~42.03㎡(41·42, 47세대): 9.31~9.84억원\n• 46.45㎡(46, 20세대): 10.00~10.12억원\n• 49.85㎡(49, 43세대): 10.11~10.24억원\n• 50.03㎡(50A·50B, 82세대): 10.12~10.28억원\n최저 6.30억원(23.36㎡) ~ 최고 10.28억원(50.03㎡)이며, 동·호수·층·계약 시점 및 계약 조건에 따라 달라질 수 있습니다.\n정확한 분양가와 계약 조건은 1555-1903 전화 상담 또는 방문예약으로 확인해 주세요."
    },
    {
      id: "area", topic: "객실 면적·타입",
      keys: ["면적", "평형", "평수", "전용면적", "전용 면적", "타입", "객실 타입", "객실타입", "객실", "방 타입", "방타입", "침대", "트윈", "더블", "스위트", "펫", "반려견", "남산", "전망", "취사", "세탁", "주방", "구조", "레지던스", "장기 숙박", "장기숙박"],
      text: "객실 면적은 전용 23.36㎡ ~ 50.03㎡로, 분양가표 기준 6개 면적 구분(23B·C / 30A·B·C / 41·42 / 46 / 49 / 50A·B)입니다.\n• 호텔 객실 타입: 슈페리어 더블 · 슈페리어 트윈 · 프리미어 디럭스 트윈 · 프리미어 디럭스 패밀리 트윈 · 프리미어 스위트 트윈 · 프리미어 스위트 더블 · 프리미어 스위트 트리플 · 시그니처 보타닉 스위트 · 남산뷰 객실\n• 프리미어 스위트 더블: 침실·거실 분리형, 남산과 N서울타워가 보이는 스위트 객실\n• 펫 프리미어 디럭스 패밀리 트윈: 반려견 동반 객실(펫 전용 어메니티 제공)\n• 취사·세탁이 가능한 장기 숙박형 레지던스 객실입니다.\n면적별 상세 유형과 분양 조건은 1555-1903으로 확인해 주세요."
    },
    {
      id: "ops", topic: "운영 실적",
      keys: ["운영 실적", "운영실적", "실적", "점유율", "객실점유율", "occ", "adr", "평균객실료", "객실료", "매출", "객실매출", "총매출", "영업이익", "수익배분", "배분금액", "판매객실", "가용객실", "세대당", "디블록플러스", "공문", "8월", "9월", "10월", "3개월", "월별", "호텔 운영"],
      text: "2026년 8~10월 호텔 운영실적입니다(운영사 디블록플러스 세운명동점 공문, 2026.11.10 기준).\n• 2026년 8월: OCC 81.29% · ADR 234,304원 · 세대당 평균 배분금액 4,399,361원\n• 2026년 9월: OCC 85.14% · ADR 234,714원 · 세대당 평균 배분금액 4,496,073원\n• 2026년 10월: OCC 85.60% · ADR 291,969원 · 세대당 평균 배분금액 6,049,082원\n• 3개월 평균: OCC 84.01% · ADR 253,662원\nOCC = 판매객실 ÷ 가용객실, ADR = 객실매출 ÷ 판매객실 기준입니다. 과거 실적은 미래 수익을 보장하지 않습니다.\n상세 자료는 1555-1903으로 확인해 주세요."
    },
    {
      id: "yield", topic: "배당수익률",
      keys: ["배당", "배당수익률", "배당수익율", "수익률", "수익율", "yield", "시뮬레이션", "환산", "연환산", "투자", "월 수익", "월수익", "수익", "6.94", "7.09", "9.54", "0.59", "7.11", "5.86", "0.49"],
      text: "운영사 공문(2026.11.10) 표기 월 배당수익률은 2026년 8월 6.94% · 9월 7.09% · 10월 9.54%입니다(운영사 자체 산정 기준).\n분양가 기준 단순 환산 시뮬레이션(예: 50.03㎡ 평균 분양가 10.21억원)은 다음과 같습니다.\n• 2026년 10월 배분금액 6,049,082원 기준: 월 0.59% · 단순 연환산 7.11%\n• 3개월 평균 배분금액 4,981,505원 기준: 월 0.49% · 단순 연환산 5.86%\n전용면적·평균 분양가에 따라 달라지며, 시뮬레이션은 단순 가정에 따른 참고 자료로 투자 권유나 수익 보장이 아닙니다. 과거 실적은 미래 수익을 보장하지 않으며 원금 손실이 발생할 수 있습니다."
    },
    {
      id: "operate", topic: "위탁운영",
      keys: ["위탁운영", "위탁 운영", "위탁", "운영사", "운영업체", "운영 구조", "운영구조", "수수료", "정산", "시행사", "시공사", "시행", "시공", "대우건설", "디블록파트너스", "신탁", "자금관리", "배분 구조", "배분구조"],
      text: "호텔 전문 운영업체가 객실 운영과 관리를 담당하는 위탁운영 구조입니다.\n• 운영사: 디블록플러스 세운명동점\n• 시행: 디블록파트너스(주) · 시공: 대우건설 · 자금관리: 대신자산신탁(주)\n• 수익배분 대상금액 = 영업이익 − 객실 위탁운영 수수료(영업이익의 5%)\n• 세대당 평균 배분금액 = 수익배분 대상금액 ÷ 수익배분 대상 세대수(2026년 10월 수익배분표 기준 754세대)\n위탁운영 조건·수수료·정산 방식은 계약 조건에 따라 달라질 수 있으며, 운영 실적에 따라 배분금액이 변동되거나 없을 수 있습니다. 세부 조건은 1555-1903으로 확인해 주세요."
    },
    {
      id: "facility", topic: "호텔 부대시설",
      keys: ["부대시설", "편의시설", "시설", "보타닉 키친", "보타닉키친", "키친", "다이닝", "코워킹", "워크룸", "라운지", "웰니스", "헬스", "피트니스", "짐", "스크리닝", "영화", "골프", "미팅룸", "와인", "쉐프", "플레이", "웰컴", "비즈니스", "호텔 시설", "호텔시설"],
      text: "호텔 부대시설은 다음과 같습니다.\n• 보타닉 키친(호텔 다이닝) · 다이닝 라운지(장기 투숙객용 커뮤널 다이닝)\n• 코워킹 스튜디오(프라이빗 워크룸을 갖춘 업무·휴게 라운지)\n• 웰니스 짐(피트니스) · 스크리닝룸(리클라이너 좌석·대형 스크린) · 골프 스튜디오(스크린 골프)\n• 그 외: 플레이 라운지 · 웰컴 라운지 · 미팅룸 · 와인 라이브러리 · 프라이빗 쉐프 테이블 · 비즈니스 라운지\n부대시설 및 운영 내용은 호텔 사정에 따라 변경될 수 있습니다."
    },
    {
      id: "location", topic: "입지·교통",
      keys: ["입지", "교통", "지하철", "지하철역", "역세권", "을지로", "을지로3가", "을지로4가", "종로3가", "세운지구", "세운", "재정비", "개발", "주소", "위치", "어디", "찾아오는", "오시는길", "오시는 길", "주변", "2호선", "3호선", "5호선", "인근"],
      text: "• 주소: 서울특별시 중구 을지로19길 23-1 (입정동 281번지 일원 · 산림동 302번지 일원)\n• 지하철: 을지로3가역 · 을지로4가역 · 종로3가역 인근(2호선·3호선·5호선 등 도심 지하철 이용)\n• 위치: 세운 3-6·3-7구역(세운재정비촉진지구) 일원으로, 세운지구 재정비 사업 등 주변 도심 개발 계획이 추진 중입니다.\n개발 계획은 사업 여건 및 인허가에 따라 변경될 수 있습니다. 방문 상담은 1555-1903으로 예약해 주세요."
    },
    {
      id: "visit", topic: "방문예약·문의",
      keys: ["방문예약", "방문 예약", "예약", "방문", "상담", "전화", "번호", "문의", "연락", "1555", "tel", "전화상담", "전화 상담"],
      text: "방문예약·분양 상담은 대표번호 1555-1903 전화로 안내해 드립니다.\n• 분양가·운영 자료·계약 조건을 전화로 바로 안내해 드립니다.\n• 아래 방문예약 버튼에서 희망 일시를 선택하신 뒤 전화 상담으로 연결하실 수 있습니다.\n또는 아래 전화 상담 버튼을 눌러 바로 1555-1903으로 연결해 주세요."
    },
    {
      id: "overview", topic: "사업개요",
      keys: ["사업개요", "개요", "규모", "층수", "몇층", "지하", "지상", "몇개동", "동 개수", "756", "396", "360", "준공", "개관", "대지", "연면적", "생활형숙박", "생활형 숙박", "생숙", "건물", "용도", "호텔 더 보타닉", "호텔더보타닉", "보타닉"],
      text: "• 사업명: 호텔 더 보타닉 세운명동(생활형숙박시설)\n• 규모: 지하 6층 ~ 지상 20층, 2개동 총 756실 (1단지 3-6BL 396실 · 2단지 3-7BL 360실)\n• 대지·연면적: 1단지 2,787.60㎡ · 연면적 36,006.07㎡ / 2단지 2,193.10㎡ · 연면적 27,342.77㎡\n• 준공·개관: 2024년 9월 12일 준공 · 2024년 12월 20일 개관\n• 시행 디블록파트너스(주) · 시공 대우건설 · 자금관리 대신자산신탁(주)\n생활형숙박시설로 주택법상 주택이 아니어서 전입신고 및 실거주는 불가능합니다."
    },
    {
      id: "notice", topic: "유의사항",
      keys: ["유의", "유의사항", "주의", "전입", "실거주", "거주", "계약서", "등기", "전매", "원금", "손실", "면책", "투자권유", "투자 권유", "보장", "세금", "취득세", "대출", "계약금", "중도금", "잔금", "규제", "분양권"],
      text: "계약 전 반드시 확인해 주세요.\n• 생활형숙박시설은 주택법상 주택이 아니며 전입신고 및 실거주가 불가능합니다.\n• 분양계약 시 용도·면적·등기·전매·위탁운영 조건과 비용 부담을 계약서에서 확인하셔야 합니다.\n• 위탁운영은 운영사·계약 조건에 따라 수익배분 구조·수수료·정산 방식이 달라질 수 있고, 운영 실적에 따라 배분금액이 변동되거나 없을 수 있습니다.\n• 운영 실적은 2026년 8~10월 과거 실적이며, 배당수익률 시뮬레이션은 단순 가정에 따른 참고 자료로 미래 수익을 보장하지 않습니다. 원금 손실이 발생할 수 있습니다.\n• 계약금·대출·세금 등 세부 조건은 안내 자료에 없으므로 1555-1903으로 확인해 주세요."
    }
  ];

  function kbById(id) {
    for (var i = 0; i < KB.length; i++) if (KB[i].id === id) return KB[i];
    return null;
  }
  function normalize(s) {
    return String(s || "").toLowerCase().replace(/\s+/g, "");
  }
  function answerFor(q) {
    var n = normalize(q);
    if (!n) return null;
    var best = null, bestScore = 0;
    for (var i = 0; i < KB.length; i++) {
      var e = KB[i], score = 0;
      for (var j = 0; j < e.keys.length; j++) {
        var k = normalize(e.keys[j]);
        if (k && n.indexOf(k) !== -1) score += k.length;
      }
      if (score > bestScore) { bestScore = score; best = e; }
    }
    return bestScore > 0 ? best : null;
  }

  /* ───────── DOM 구성 ───────── */
  var root = document.createElement("div");
  root.className = "bn-root";
  root.id = "bnRoot";
  root.innerHTML = [
    '<button type="button" class="bn-fab" id="bnFab" aria-haspopup="dialog" aria-controls="bnBotModal" aria-expanded="false" aria-label="24시간 대기중 · 호텔 더 보타닉 분양 안내 AI 상담 열기">',
      '<span class="bn-fab-top"><img src="' + AVATAR_SRC + '" alt="" width="64" height="77"></span>',
      '<span class="bn-fab-sparkle bn-sp1" aria-hidden="true">' + ICON_SPARKLE + '</span>',
      '<span class="bn-fab-sparkle bn-sp2" aria-hidden="true">' + ICON_SPARKLE + '</span>',
      '<span class="bn-fab-sparkle bn-sp3" aria-hidden="true">' + ICON_SPARKLE + '</span>',
      '<span class="bn-fab-txt"><span class="bn-fab-sheen" aria-hidden="true"></span><small><i class="bn-fab-live" aria-hidden="true"></i>24시간 대기중!</small><strong>AI 상담</strong></span>',
    '</button>',

    '<div class="bn-bot-modal" id="bnBotModal" role="dialog" aria-modal="true" aria-labelledby="bnBotTitle" hidden>',
      '<div class="bn-bot-backdrop" data-bn-close-bot></div>',
      '<section class="bn-bot-panel" id="bnBotPanel" tabindex="-1">',
        '<header class="bn-bot-head">',
          '<div class="bn-bot-id">',
            '<span class="bn-bot-avatar"><img src="' + AVATAR_SRC + '" alt="" width="38" height="46"></span>',
            '<div class="bn-bot-brand"><span class="bn-bot-eyebrow">BOTANIK SEWOON MYEONGDONG</span><strong id="bnBotTitle">분양 안내 AI 컨시어지</strong></div>',
          '</div>',
          '<button type="button" class="bn-x" data-bn-close-bot aria-label="분양 안내 AI 컨시어지 닫기">×</button>',
        '</header>',
        '<div class="bn-util-bar">',
          '<button type="button" class="bn-util" id="bnVoiceToggle" role="switch" aria-checked="false"><span>음성 안내</span><span class="bn-switch" aria-hidden="true"></span><span class="bn-state" id="bnVoiceState">꺼짐</span></button>',
          '<span class="bn-util-sep" aria-hidden="true"></span>',
          '<button type="button" class="bn-util" id="bnNewChat">대화 초기화</button>',
          '<span class="bn-util-sep" aria-hidden="true"></span>',
          '<button type="button" class="bn-util" id="bnPrevQ">이전 질문</button>',
          '<button type="button" class="bn-util gold" data-bn-open-visit>방문예약</button>',
        '</div>',
        '<div class="bn-topics"><div class="bn-topics-label">자주 찾는 질문</div><div class="bn-topic-grid" id="bnTopicGrid"></div></div>',
        '<div class="bn-chat" id="bnChat" aria-live="polite"></div>',
        '<div class="bn-bot-foot">',
          '<div class="bn-composer">',
            '<input class="bn-input" id="bnInput" type="text" autocomplete="off" placeholder="궁금한 내용을 입력해 주세요" aria-label="질문 입력">',
            '<button type="button" class="bn-c-btn bn-mic" id="bnMic" aria-label="음성 입력">' + ICON_MIC + '</button>',
            '<button type="button" class="bn-c-btn send" id="bnSend" aria-label="전송">' + ICON_SEND + '</button>',
          '</div>',
          '<p class="bn-foot-note">개인정보를 입력하지 마세요. 음성 입력은 브라우저의 음성 인식을 이용합니다.</p>',
        '</div>',
      '</section>',
    '</div>',

    '<div class="bn-visit-modal" id="bnVisitModal" role="dialog" aria-modal="true" aria-labelledby="bnVisitTitle" hidden>',
      '<div class="bn-visit-backdrop" data-bn-close-visit></div>',
      '<section class="bn-visit-panel" id="bnVisitPanel" tabindex="-1">',
        '<div class="bn-vm-grip" aria-hidden="true"></div>',
        '<header class="bn-vm-head">',
          '<div class="bn-vm-heading">',
            '<span class="bn-vm-eyebrow">BOTANIK SEWOON · 1555-1903</span>',
            '<h3 class="bn-vm-title" id="bnVisitTitle">방문예약 · 분양 상담</h3>',
            '<p class="bn-vm-sub">1:1 분양 상담 · 호텔 더 보타닉 세운명동</p>',
          '</div>',
          '<button type="button" class="bn-x bn-vm-close" data-bn-close-visit aria-label="방문예약 닫기">×</button>',
        '</header>',
        '<ol class="bn-steps" aria-label="예약 진행 단계">',
          '<li class="bn-step is-active" data-step="1" aria-current="step"><span class="bn-step-no">1</span><span class="bn-step-txt">일시 선택</span></li>',
          '<li class="bn-step-line" aria-hidden="true"></li>',
          '<li class="bn-step" data-step="2"><span class="bn-step-no">2</span><span class="bn-step-txt">예약자 정보</span></li>',
        '</ol>',
        '<div class="bn-vm-body" id="bnVisitBody">',
          '<section class="bn-vm-step" id="bnStep1" aria-label="1단계 일시 선택">',
            '<div class="bn-cal">',
              '<div class="bn-cal-head">',
                '<button type="button" class="bn-cal-nav" id="bnCalPrev" aria-label="이전 달">‹</button>',
                '<strong class="bn-cal-month" id="bnCalLabel">2026년 12월</strong>',
                '<button type="button" class="bn-cal-nav" id="bnCalNext" aria-label="다음 달">›</button>',
              '</div>',
              '<div class="bn-cal-dow" aria-hidden="true"><span class="sun">일</span><span>월</span><span>화</span><span>수</span><span>목</span><span>금</span><span class="sat">토</span></div>',
              '<div class="bn-cal-grid" id="bnCalGrid" role="group" aria-label="방문 희망 날짜 선택"></div>',
            '</div>',
            '<div class="bn-time-wrap" id="bnTimeWrap">',
              '<div class="bn-time-group">',
                '<div class="bn-time-label"><span class="bn-time-label-en">AM</span>오전</div>',
                '<div class="bn-time-grid" id="bnTimeAm" role="group" aria-label="오전 시간 선택"></div>',
              '</div>',
              '<div class="bn-time-group">',
                '<div class="bn-time-label"><span class="bn-time-label-en">PM</span>오후</div>',
                '<div class="bn-time-grid" id="bnTimePm" role="group" aria-label="오후 시간 선택"></div>',
              '</div>',
            '</div>',
            '<p class="bn-vm-hint">' + ICON_PHONE_SM + '<span>접수하신 방문예약은 확인 후 대표번호 1555-1903으로 안내 연락드립니다.</span></p>',
            '<p class="bn-vm-err" id="bnStep1Err" role="alert"></p>',
            '<button type="button" class="bn-vm-primary" id="bnStep1Next" disabled>다음 · 예약자 정보 입력</button>',
          '</section>',
          '<section class="bn-vm-step" id="bnStep2" aria-label="2단계 예약자 정보" hidden>',
            '<div class="bn-pickbar">',
              '<div class="bn-pickbar-txt"><span class="bn-pickbar-label">선택한 일시</span><strong id="bnPickSummary">—</strong></div>',
              '<button type="button" class="bn-pickbar-change" id="bnPickChange">변경</button>',
            '</div>',
            '<form id="bnVisitForm" novalidate>',
              '<div class="bn-hp" aria-hidden="true"><label for="bnHoney">회사명</label><input id="bnHoney" name="_honey" type="text" tabindex="-1" autocomplete="off"></div>',
              '<div class="bn-ul-field" id="bnFName">',
                '<label for="bnName">예약자 성함</label>',
                '<input id="bnName" type="text" placeholder="성함을 입력해 주세요" autocomplete="name" maxlength="20">',
              '</div>',
              '<div class="bn-ul-field" id="bnFPhone">',
                '<label for="bnPhone">휴대폰 번호</label>',
                '<input id="bnPhone" type="tel" inputmode="numeric" placeholder="010-0000-0000" autocomplete="tel" maxlength="13">',
              '</div>',
              '<label class="bn-consent-v2" for="bnAgree">',
                '<input type="checkbox" id="bnAgree">',
                '<span class="bn-chk" aria-hidden="true"></span>',
                '<span class="bn-consent-txt">방문 상담 안내를 위한 개인정보 수집·이용에 동의합니다.</span>',
              '</label>',
              '<p class="bn-vm-err" id="bnErr" role="alert"></p>',
              '<div class="bn-vm-actions">',
                '<button type="button" class="bn-vm-back" id="bnStep2Back">이전</button>',
                '<button type="submit" class="bn-vm-primary bn-vm-submit" id="bnSubmitBtn">사전 방문예약 접수하기</button>',
              '</div>',
            '</form>',
          '</section>',
          '<section class="bn-vm-step bn-done" id="bnStep3" aria-label="예약 접수 확인" hidden>',
            '<div class="bn-done-ic" id="bnDoneIc">' + ICON_CHECK + '</div>',
            '<h4 class="bn-done-title" id="bnDoneTitle">방문예약이 접수되었습니다.</h4>',
            '<p class="bn-done-sub" id="bnDoneSub">확인 후 대표번호 1555-1903으로 안내 연락드리겠습니다.</p>',
            '<div class="bn-summary"><div><span>방문 희망일</span><b id="bnSumDate"></b></div><div><span>방문 희망시간</span><b id="bnSumTime"></b></div><div><span>예약자 성함</span><b id="bnSumName"></b></div><div><span>연락처</span><b id="bnSumPhone"></b></div></div>',
            '<a class="bn-done-go" id="bnGoReserve" href="' + TEL_HREF + '">' + ICON_PHONE + '전화 문의 · 1555-1903</a>',
            '<button type="button" class="bn-done-copy" id="bnRetry" hidden>다시 시도</button>',
            '<p class="bn-done-note" id="bnDoneNote" hidden></p>',
            '<button type="button" class="bn-done-back" id="bnBackEdit" hidden>일정 수정하기</button>',
            '<button type="button" class="bn-done-close" id="bnDoneClose" data-bn-close-visit>닫기</button>',
          '</section>',
        '</div>',
      '</section>',
    '</div>'
  ].join("");
  document.body.appendChild(root);

  var fabBtn = root.querySelector("#bnFab");
  var botModal = root.querySelector("#bnBotModal");
  var panel = root.querySelector("#bnBotPanel");
  var chatEl = root.querySelector("#bnChat");
  var topicGrid = root.querySelector("#bnTopicGrid");
  var inputEl = root.querySelector("#bnInput");
  var sendBtn = root.querySelector("#bnSend");
  var micBtn = root.querySelector("#bnMic");
  var newChatBtn = root.querySelector("#bnNewChat");
  var prevBtn = root.querySelector("#bnPrevQ");
  var voiceToggle = root.querySelector("#bnVoiceToggle");
  var voiceState = root.querySelector("#bnVoiceState");

  var visitModal = root.querySelector("#bnVisitModal");
  var visitPanel = root.querySelector("#bnVisitPanel");
  var visitBody = root.querySelector("#bnVisitBody");
  var stepsEl = root.querySelector(".bn-steps");
  var step1El = root.querySelector("#bnStep1");
  var step2El = root.querySelector("#bnStep2");
  var step3El = root.querySelector("#bnStep3");
  var form = root.querySelector("#bnVisitForm");
  var nameField = root.querySelector("#bnFName");
  var phoneField = root.querySelector("#bnFPhone");
  var nameInput = root.querySelector("#bnName");
  var phoneInput = root.querySelector("#bnPhone");
  var agreeInput = root.querySelector("#bnAgree");
  var errEl = root.querySelector("#bnErr");
  var step1Err = root.querySelector("#bnStep1Err");
  var calPrev = root.querySelector("#bnCalPrev");
  var calNext = root.querySelector("#bnCalNext");
  var calLabel = root.querySelector("#bnCalLabel");
  var calGrid = root.querySelector("#bnCalGrid");
  var timeWrap = root.querySelector("#bnTimeWrap");
  var timeAm = root.querySelector("#bnTimeAm");
  var timePm = root.querySelector("#bnTimePm");
  var pickSummary = root.querySelector("#bnPickSummary");
  var pickChange = root.querySelector("#bnPickChange");
  var step1Next = root.querySelector("#bnStep1Next");
  var step2Back = root.querySelector("#bnStep2Back");
  var doneTitle = root.querySelector("#bnDoneTitle");
  var doneSub = root.querySelector("#bnDoneSub");
  var sumName = root.querySelector("#bnSumName");
  var sumPhone = root.querySelector("#bnSumPhone");
  var sumDate = root.querySelector("#bnSumDate");
  var sumTime = root.querySelector("#bnSumTime");
  var goReserve = root.querySelector("#bnGoReserve");
  var backEdit = root.querySelector("#bnBackEdit");
  var submitBtn = root.querySelector("#bnSubmitBtn");
  var honeyInput = root.querySelector("#bnHoney");
  var retryBtn = root.querySelector("#bnRetry");
  var doneNote = root.querySelector("#bnDoneNote");
  var doneIc = root.querySelector("#bnDoneIc");
  var doneClose = root.querySelector("#bnDoneClose");

  /* 주제 버튼 */
  TOPICS.forEach(function (t) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "bn-topic";
    b.setAttribute("data-topic", t.id);
    b.textContent = t.label;
    topicGrid.appendChild(b);
  });

  function pad2(n) { return (n < 10 ? "0" : "") + n; }

  /* ───────── 날짜 유틸 ───────── */
  var DOW = ["일", "월", "화", "수", "목", "금", "토"];
  function startOfDay(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  var TODAY = startOfDay(new Date());
  function ymd(d) { return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate()); }
  function parseISO(s) {
    var p = String(s || "").split("-");
    if (p.length !== 3) return null;
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    return isNaN(d.getTime()) ? null : d;
  }
  function fmtDate(iso) {
    var d = parseISO(iso);
    if (!d) return iso;
    return d.getFullYear() + "년 " + (d.getMonth() + 1) + "월 " + d.getDate() + "일 (" + DOW[d.getDay()] + ")";
  }

  function fmtShortDate(iso) {
    var d = parseISO(iso);
    if (!d) return iso || "";
    return d.getFullYear() + "." + pad2(d.getMonth() + 1) + "." + pad2(d.getDate()) + " (" + DOW[d.getDay()] + ")";
  }

  /* ───────── AI 상담사 ───────── */
  var askedStack = [];
  var voiceOn = false;

  function renderAnswer(text) {
    var lines = String(text).split("\n");
    var out = "";
    for (var i = 0; i < lines.length; i++) {
      var l = lines[i];
      if (l.indexOf("• ") === 0) out += '<span class="bn-li">' + l.slice(2) + "</span>";
      else out += '<span class="bn-line">' + l + "</span>";
    }
    out += '<span class="bn-actions"><a class="bn-act" href="' + TEL_HREF + '">' + ICON_PHONE + "전화 상담 " + TEL_TEXT + '</a><button type="button" class="bn-act visit" data-bn-open-visit>방문예약</button></span>';
    return out;
  }
  function plainText(html) {
    var tmp = document.createElement("div");
    tmp.innerHTML = html;
    return (tmp.textContent || "").replace(/\s+/g, " ").trim();
  }
  function speakIfOn(html) {
    if (!voiceOn) return;
    if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") return;
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(plainText(html));
      u.lang = "ko-KR";
      u.rate = 1;
      window.speechSynthesis.speak(u);
    } catch (e) { /* noop */ }
  }
  function addMsg(role, content) {
    var d = document.createElement("div");
    d.className = "bn-msg " + role;
    if (role === "user") d.textContent = content;
    else d.innerHTML = content;
    chatEl.appendChild(d);
    chatEl.scrollTop = chatEl.scrollHeight;
    if (role === "bot") speakIfOn(content);
    return d;
  }
  function setActiveTopic(id) {
    var btns = topicGrid.querySelectorAll(".bn-topic");
    for (var i = 0; i < btns.length; i++) {
      if (id && btns[i].getAttribute("data-topic") === id) btns[i].classList.add("active");
      else btns[i].classList.remove("active");
    }
  }
  function askText(q, opts) {
    q = (q || "").trim();
    if (!q) return;
    opts = opts || {};
    addMsg("user", q);
    panel.classList.add("chatting");
    var entry = opts.topicId ? kbById(opts.topicId) : answerFor(q);
    addMsg("bot", renderAnswer(entry ? entry.text : FALLBACK_TEXT));
    if (!opts.noPush) askedStack.push({ q: q, topicId: opts.topicId || null });
    setActiveTopic(opts.topicId || null);
  }
  function greet() {
    addMsg("bot", "안녕하세요! 호텔 더 보타닉 세운명동 <b>분양 안내 AI 컨시어지</b>입니다.<br>아래 질문을 누르거나 궁금한 내용을 직접 입력해 주세요. 24시간 언제든 안내해 드립니다.<br>자세한 분양가·계약 조건은 " + TEL_TEXT + " 또는 방문예약으로 확인하실 수 있습니다.");
  }

  topicGrid.addEventListener("click", function (e) {
    var b = e.target && e.target.closest ? e.target.closest(".bn-topic") : null;
    if (!b) return;
    askText(b.textContent, { topicId: b.getAttribute("data-topic") });
  });

  function submitInput() {
    var q = inputEl.value.trim();
    if (!q) { try { inputEl.focus(); } catch (e) {} return; }
    inputEl.value = "";
    askText(q);
  }
  sendBtn.addEventListener("click", submitInput);
  inputEl.addEventListener("keydown", function (e) {
    if (e.key === "Enter") { e.preventDefault(); submitInput(); }
  });

  newChatBtn.addEventListener("click", function () {
    chatEl.innerHTML = "";
    askedStack = [];
    panel.classList.remove("chatting");
    setActiveTopic(null);
    if (voiceOn) { try { window.speechSynthesis.cancel(); } catch (e) {} }
    greet();
  });

  prevBtn.addEventListener("click", function () {
    if (!askedStack.length) {
      addMsg("bot", "아직 이전 질문 내역이 없습니다. 위 주제 버튼을 누르거나 궁금한 내용을 입력해 보세요.");
      return;
    }
    var item = askedStack.length >= 2 ? askedStack[askedStack.length - 2] : askedStack[askedStack.length - 1];
    panel.classList.add("chatting");
    addMsg("user", "이전 질문 · " + item.q);
    var entry = item.topicId ? kbById(item.topicId) : answerFor(item.q);
    addMsg("bot", renderAnswer(entry ? entry.text : FALLBACK_TEXT));
    setActiveTopic(item.topicId || null);
  });

  /* 음성 상담 토글 (Web Speech Synthesis) */
  voiceToggle.addEventListener("click", function () {
    if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") {
      addMsg("bot", "이 브라우저에서는 음성 안내(답변 읽어주기)를 지원하지 않습니다.");
      return;
    }
    voiceOn = !voiceOn;
    voiceToggle.setAttribute("aria-checked", voiceOn ? "true" : "false");
    voiceState.textContent = voiceOn ? "켜짐" : "꺼짐";
    if (!voiceOn) { try { window.speechSynthesis.cancel(); } catch (e) {} }
    else addMsg("bot", "음성 안내를 켰습니다. 이제 답변을 소리로 읽어 드립니다.");
  });

  /* 음성 입력 (Web Speech API SpeechRecognition) */
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  var recognizer = null;
  var listening = false;
  function setListening(on) {
    listening = on;
    micBtn.classList.toggle("listening", on);
    micBtn.setAttribute("aria-label", on ? "음성 입력 중지" : "음성 입력");
  }
  micBtn.addEventListener("click", function () {
    if (!SR) {
      addMsg("bot", "이 브라우저에서는 음성 입력을 지원하지 않습니다. 키보드로 궁금한 내용을 입력해 주세요.");
      return;
    }
    if (listening) { try { recognizer && recognizer.stop(); } catch (e) {} return; }
    try {
      recognizer = new SR();
      recognizer.lang = "ko-KR";
      recognizer.interimResults = false;
      recognizer.maxAlternatives = 1;
      recognizer.onstart = function () { setListening(true); };
      recognizer.onresult = function (ev) {
        var text = "";
        try { text = ev.results[0][0].transcript || ""; } catch (e) {}
        text = text.trim();
        if (text) { inputEl.value = text; askText(text); inputEl.value = ""; }
      };
      recognizer.onerror = function (ev) {
        setListening(false);
        if (ev && ev.error === "not-allowed") addMsg("bot", "마이크 권한이 필요합니다. 브라우저의 마이크 권한을 허용한 뒤 다시 눌러 주세요.");
        else addMsg("bot", "음성 입력을 사용할 수 없습니다. 키보드로 궁금한 내용을 입력해 주세요.");
      };
      recognizer.onend = function () { setListening(false); };
      recognizer.start();
    } catch (e) {
      setListening(false);
      addMsg("bot", "음성 입력을 시작하지 못했습니다. 키보드로 궁금한 내용을 입력해 주세요.");
    }
  });

  /* ───────── 모달 열기/닫기 ───────── */
  function syncLock() {
    var locked = !botModal.hidden || !visitModal.hidden;
    if (locked) document.body.classList.add("bn-lock");
    else document.body.classList.remove("bn-lock");
  }
  function openBot() {
    visitModal.hidden = true;
    botModal.hidden = false;
    fabBtn.setAttribute("aria-expanded", "true");
    syncLock();
    chatEl.scrollTop = chatEl.scrollHeight;
    try { panel.focus({ preventScroll: true }); } catch (e) { try { panel.focus(); } catch (e2) {} }
  }
  function closeBot() {
    if (botModal.hidden) return;
    botModal.hidden = true;
    fabBtn.setAttribute("aria-expanded", "false");
    if (voiceOn) { try { window.speechSynthesis.cancel(); } catch (e) {} }
    if (listening && recognizer) { try { recognizer.stop(); } catch (e) {} }
    syncLock();
  }
  function openVisit() {
    closeBot();
    if (completed) resetVisitForm();
    visitModal.hidden = false;
    syncLock();
    try { visitPanel.focus({ preventScroll: true }); } catch (e) { try { visitPanel.focus(); } catch (e2) {} }
  }
  function closeVisit() {
    if (visitModal.hidden) return;
    visitModal.hidden = true;
    syncLock();
  }

  fabBtn.addEventListener("click", function () {
    if (botModal.hidden) openBot(); else closeBot();
  });
  root.addEventListener("click", function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    if (t.closest("[data-bn-open-visit]")) { e.preventDefault(); openVisit(); return; }
    if (t.closest("[data-bn-close-bot]")) { e.preventDefault(); closeBot(); return; }
    if (t.closest("[data-bn-close-visit]")) { e.preventDefault(); closeVisit(); return; }
  });
  /* 페이지 본문·헤더·HERO·RESERVATION·하단 고정 바의 [data-bn-open-visit] 버튼 → 방문예약 모달 직결(AI 상담창 거치지 않음) */
  document.addEventListener("click", function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var trigger = t.closest("[data-bn-open-visit]");
    if (!trigger || root.contains(trigger)) return;
    e.preventDefault();
    openVisit();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (!visitModal.hidden) closeVisit();
    else if (!botModal.hidden) closeBot();
  });

  /* ───────── 방문예약 폼 v2 (2단계 위저드 + FormSubmit AJAX 접수 확인) ───────── */
  var selDate = "";
  var selTime = "";
  var completed = false;
  var currentStep = 1;
  var lastCopyStr = "";
  var submitting = false;
  var viewYear = TODAY.getFullYear();
  var viewMonth = TODAY.getMonth();
  var MAX_MONTHS = 6;
  var AM_SLOTS = ["10:00", "11:00", "12:00"];
  var PM_SLOTS = ["13:00", "14:00", "15:00", "16:00", "17:00", "18:00"];

  function fmtPhone(d) {
    if (d.indexOf("02") === 0) {
      if (d.length > 6) return d.slice(0, 2) + "-" + d.slice(2, 6) + "-" + d.slice(6, 10);
      if (d.length > 2) return d.slice(0, 2) + "-" + d.slice(2);
      return d;
    }
    if (d.length > 7) return d.slice(0, 3) + "-" + d.slice(3, 7) + "-" + d.slice(7, 11);
    if (d.length > 3) return d.slice(0, 3) + "-" + d.slice(3);
    return d;
  }
  phoneInput.addEventListener("input", function () {
    var d = phoneInput.value.replace(/\D/g, "").slice(0, 11);
    phoneInput.value = fmtPhone(d);
  });

  function fmtPick(iso, time) {
    return fmtShortDate(iso) + " · " + time;
  }
  function monthIdx(y, m) { return y * 12 + m; }

  function buildTimeButtons() {
    timeAm.innerHTML = "";
    timePm.innerHTML = "";
    [[timeAm, AM_SLOTS], [timePm, PM_SLOTS]].forEach(function (pair) {
      var box = pair[0], slots = pair[1];
      slots.forEach(function (t) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "bn-time-btn";
        b.setAttribute("data-time", t);
        b.setAttribute("aria-pressed", t === selTime ? "true" : "false");
        b.textContent = t;
        box.appendChild(b);
      });
    });
  }

  function renderCal() {
    calLabel.textContent = viewYear + "년 " + (viewMonth + 1) + "월";
    var curIdx = monthIdx(TODAY.getFullYear(), TODAY.getMonth());
    var idx = monthIdx(viewYear, viewMonth);
    calPrev.disabled = idx <= curIdx;
    calNext.disabled = idx >= curIdx + (MAX_MONTHS - 1);
    calGrid.innerHTML = "";
    var firstDow = new Date(viewYear, viewMonth, 1).getDay();
    var daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    for (var p = 0; p < firstDow; p++) {
      var padCell = document.createElement("span");
      padCell.className = "bn-cal-pad";
      padCell.setAttribute("aria-hidden", "true");
      calGrid.appendChild(padCell);
    }
    for (var dd = 1; dd <= daysInMonth; dd++) {
      var date = new Date(viewYear, viewMonth, dd);
      var iso = ymd(date);
      var dow = date.getDay();
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "bn-cal-day";
      if (dow === 0) btn.classList.add("is-sun");
      if (dow === 6) btn.classList.add("is-sat");
      if (iso === ymd(TODAY)) btn.classList.add("is-today");
      if (date < TODAY) { btn.disabled = true; btn.classList.add("is-off"); }
      if (iso === selDate) { btn.classList.add("is-selected"); btn.setAttribute("aria-pressed", "true"); }
      else btn.setAttribute("aria-pressed", "false");
      btn.setAttribute("data-date", iso);
      btn.setAttribute("aria-label", date.getFullYear() + "년 " + (date.getMonth() + 1) + "월 " + dd + "일 " + DOW[dow] + "요일");
      btn.innerHTML = '<span class="d">' + dd + '</span>';
      calGrid.appendChild(btn);
    }
  }

  function updateStep1State() {
    step1Next.disabled = !(selDate && selTime);
    if (selDate && selTime) pickSummary.textContent = fmtPick(selDate, selTime);
    else if (selDate) pickSummary.textContent = fmtShortDate(selDate) + " · 시간 선택";
    else pickSummary.textContent = "—";
  }

  function selectDate(iso) {
    if (!iso) return;
    selDate = iso;
    step1Err.textContent = "";
    renderCal();
    updateStep1State();
  }

  function selectTime(t) {
    if (!t) return;
    selTime = t;
    step1Err.textContent = "";
    var btns = timeWrap.querySelectorAll(".bn-time-btn");
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute("aria-pressed", btns[i].getAttribute("data-time") === t ? "true" : "false");
    }
    updateStep1State();
  }

  function goStep(n) {
    currentStep = n;
    step1El.hidden = n !== 1;
    step2El.hidden = n !== 2;
    step3El.hidden = n !== 3;
    var items = stepsEl.querySelectorAll(".bn-step");
    for (var i = 0; i < items.length; i++) {
      var s = +items[i].getAttribute("data-step");
      items[i].classList.toggle("is-active", s === n);
      items[i].classList.toggle("is-done", s < n);
      if (s === n) items[i].setAttribute("aria-current", "step");
      else items[i].removeAttribute("aria-current");
    }
    visitBody.scrollTop = 0;
  }

  calGrid.addEventListener("click", function (e) {
    var b = e.target && e.target.closest ? e.target.closest(".bn-cal-day") : null;
    if (!b || b.disabled) return;
    selectDate(b.getAttribute("data-date"));
  });
  calPrev.addEventListener("click", function () {
    if (calPrev.disabled) return;
    viewMonth -= 1;
    if (viewMonth < 0) { viewMonth = 11; viewYear -= 1; }
    renderCal();
  });
  calNext.addEventListener("click", function () {
    if (calNext.disabled) return;
    viewMonth += 1;
    if (viewMonth > 11) { viewMonth = 0; viewYear += 1; }
    renderCal();
  });
  timeWrap.addEventListener("click", function (e) {
    var b = e.target && e.target.closest ? e.target.closest(".bn-time-btn") : null;
    if (!b) return;
    selectTime(b.getAttribute("data-time"));
  });
  step1Next.addEventListener("click", function () {
    if (step1Next.disabled) return;
    goStep(2);
    try { nameInput.focus({ preventScroll: true }); } catch (e) {}
  });
  pickChange.addEventListener("click", function () { goStep(1); });
  step2Back.addEventListener("click", function () { goStep(1); });

  function resetVisitForm() {
    form.reset();
    selDate = "";
    selTime = "";
    completed = false;
    lastCopyStr = "";
    errEl.textContent = "";
    step1Err.textContent = "";
    [nameField, phoneField].forEach(function (f) { f.classList.remove("err"); });
    step3El.classList.remove("is-success", "is-fallback");
    retryBtn.hidden = true;
    doneNote.hidden = true;
    doneNote.textContent = "";
    backEdit.hidden = true;
    if (honeyInput) honeyInput.value = "";
    setSubmitting(false);
    viewYear = TODAY.getFullYear();
    viewMonth = TODAY.getMonth();
    buildTimeButtons();
    renderCal();
    updateStep1State();
    goStep(1);
  }

  function setSubmitting(on) {
    submitting = on;
    submitBtn.disabled = on;
    submitBtn.classList.toggle("is-loading", on);
    submitBtn.setAttribute("aria-busy", on ? "true" : "false");
    submitBtn.textContent = on ? "접수 중..." : "사전 방문예약 접수하기";
    retryBtn.disabled = on;
    retryBtn.textContent = on ? "접수 중..." : "다시 시도";
    pickChange.disabled = on;
    step2Back.disabled = on;
  }

  function fillSummary(data) {
    sumName.textContent = data.name;
    sumPhone.textContent = data.phone;
    sumDate.textContent = fmtShortDate(data.date);
    sumTime.textContent = data.time;
  }

  function showSuccess(data) {
    completed = true;
    step3El.classList.remove("is-fallback");
    step3El.classList.add("is-success");
    doneIc.innerHTML = ICON_CHECK;
    doneTitle.textContent = "방문예약이 접수되었습니다.";
    doneSub.textContent = "확인 후 대표번호 " + TEL_TEXT + "으로 안내 연락드리겠습니다.";
    fillSummary(data);
    goReserve.innerHTML = ICON_PHONE + "전화 문의 · " + TEL_TEXT;
    goReserve.setAttribute("href", TEL_HREF);
    retryBtn.hidden = true;
    doneNote.hidden = true;
    doneNote.textContent = "";
    backEdit.hidden = true;
    goStep(3);
    try { goReserve.focus({ preventScroll: true }); } catch (e) {}
  }

  function showFallback(data, copied) {
    step3El.classList.remove("is-success");
    step3El.classList.add("is-fallback");
    doneIc.innerHTML = ICON_PHONE_LG;
    doneTitle.textContent = "방문예약 접수 연결이 원활하지 않습니다.";
    doneSub.textContent = copied
      ? "선택하신 방문 일정이 클립보드에 자동으로 복사되었습니다. 아래 버튼으로 전화 연결 후 말씀해 주시면 방문예약을 도와드립니다."
      : "아래 버튼으로 전화 연결 후, 선택하신 일정과 성함·연락처를 말씀해 주시면 방문예약을 도와드립니다.";
    fillSummary(data);
    goReserve.innerHTML = ICON_PHONE + "전화로 방문예약 · " + TEL_TEXT;
    goReserve.setAttribute("href", TEL_HREF);
    retryBtn.hidden = false;
    doneNote.hidden = false;
    doneNote.textContent = "잠시 후 다시 시도하시거나, 전화로 바로 예약해 주세요.";
    backEdit.hidden = false;
    goStep(3);
    try { goReserve.focus({ preventScroll: true }); } catch (e) {}
  }

  function fail(msg, fieldEl, focusEl) {
    errEl.textContent = msg;
    if (fieldEl) fieldEl.classList.add("err");
    if (focusEl && focusEl.focus) { try { focusEl.focus(); } catch (e) {} }
  }

  function copyText(text) {
    return new Promise(function (resolve) {
      var fallback = function () {
        var ok = false;
        try {
          var ta = document.createElement("textarea");
          ta.value = text;
          ta.setAttribute("readonly", "");
          ta.style.cssText = "position:fixed;left:-9999px;top:0;opacity:0";
          document.body.appendChild(ta);
          ta.select();
          ta.setSelectionRange(0, text.length);
          ok = document.execCommand("copy");
          document.body.removeChild(ta);
        } catch (e) { ok = false; }
        resolve(ok);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { resolve(true); }, fallback);
      } else fallback();
    });
  }

  function buildPayload(data) {
    return {
      "단지명": COMPLEX_NAME,
      "방문 희망일": fmtShortDate(data.date),
      "방문 희망시간": data.time,
      "예약자 성함": data.name,
      "연락처": data.phone,
      "_subject": FORM_SUBJECT,
      "_template": "table",
      "_captcha": "false",
      "_honey": honeyInput ? honeyInput.value : ""
    };
  }

  function submitVisit() {
    if (submitting) return;
    errEl.textContent = "";
    [nameField, phoneField].forEach(function (f) { f.classList.remove("err"); });
    var name = nameInput.value.trim();
    var digits = phoneInput.value.replace(/\D/g, "");
    if (name.length < 1) { fail("예약자 성함을 입력해 주세요.", nameField, nameInput); return; }
    if (digits.length < 9 || digits.length > 11 || digits.charAt(0) !== "0") { fail("휴대폰 번호를 정확히 입력해 주세요. (예: 010-1234-5678)", phoneField, phoneInput); return; }
    if (!agreeInput.checked) { fail("방문 상담 안내를 위한 개인정보 수집·이용에 동의해 주세요.", null, agreeInput); return; }
    if (!selDate || !selTime) { goStep(1); return; }

    var data = { name: name, phone: phoneInput.value, date: selDate, time: selTime };
    var copyStr = [
      "[호텔 더 보타닉 세운명동 방문예약]",
      "방문 희망일: " + fmtShortDate(data.date),
      "방문 희망시간: " + data.time,
      "예약자 성함: " + data.name,
      "연락처: " + data.phone
    ].join("\n");
    lastCopyStr = copyStr;
    var payload = buildPayload(data);
    /* 클립보드 복사는 사용자 제스처(제출 클릭) 안에서 바로 시작해 두고, 전송 실패 시 폴백 안내에 사용 */
    var copiedPromise = copyText(copyStr);
    setSubmitting(true);

    var finished = false;
    var ctrl = ("AbortController" in window) ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { try { ctrl.abort(); } catch (e) {} }, 15000) : null;
    function finish(ok) {
      if (finished) return;
      finished = true;
      if (timer) clearTimeout(timer);
      setSubmitting(false);
      if (ok) {
        showSuccess(data);
      } else {
        copiedPromise.then(function (copied) { showFallback(data, copied); });
      }
    }

    try {
      fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(payload),
        signal: ctrl ? ctrl.signal : undefined
      }).then(function (res) {
        return res.json().catch(function () { return null; }).then(function (json) {
          var good = !!(res.ok && json && (json.success === true || json.success === "true"));
          finish(good);
        });
      }).catch(function () {
        finish(false);
      });
    } catch (e) {
      finish(false);
    }
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    submitVisit();
  });

  retryBtn.addEventListener("click", function () {
    submitVisit();
  });

  backEdit.addEventListener("click", function () {
    goStep(1);
  });

  buildTimeButtons();
  renderCal();
  updateStep1State();
  goStep(1);

  greet();
})();
