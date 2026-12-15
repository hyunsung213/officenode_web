export const CONTACT_EMAIL = "hyunsung213312@gmail.com";

export interface SimSourceCard {
  id: string;
  title: string;
  path: string;
  location: string;
  modifiedAt: string;
  contextBefore: string;
  highlightedText: string;
  contextAfter: string;
}

interface Example {
  id: string;
  chipLabel: string;
  question: string;
  answer: string;
  restrictedForStaff?: boolean;
  sources: SimSourceCard[];
}

const standard: SimSourceCard = {
  id: "ab1204-r3",
  title: "검사기준서_AB-1204_Rev.3.hwpx",
  path: String.raw`\\NAS\품질팀\검사기준서\검사기준서_AB-1204_Rev.3.hwpx`,
  location: "3페이지 · 치수 및 열처리 기준",
  modifiedAt: "2026-09-14",
  contextBefore: "본 규격은 A사 전장 하우징 납품품 AB-1204의 최종 출하 검사에 적용한다.",
  highlightedText: "외경 공차 ±0.05 mm, 열처리 경도 HRC 60 이상, 표면 조도 Ra 0.8 μm 이하.",
  contextAfter: "2026년 9월 15일 출하분부터 본 기준을 적용한다.",
};

export const SIM_SCENARIOS: Example[] = [
  {
    id: "education",
    chipLabel: "교육비 지원",
    question: "올해 자기계발 교육비는 얼마까지 지원돼?",
    answer: "1인당 연간 120만 원까지 지원해요. 수강 전에 팀장 승인을 받고, 수료 후 영수증을 제출하세요.",
    sources: [{
      id: "training",
      title: "임직원_복리후생_규정.pdf",
      path: String.raw`\\NAS\전사공용\사규\임직원_복리후생_규정.pdf`,
      location: "4페이지 · 제8조 교육비",
      modifiedAt: "2026-01-02",
      contextBefore: "직원은 직무 역량 향상을 위한 외부 강의와 온라인 과정을 신청할 수 있다.",
      highlightedText: "자기계발 교육비는 1인당 연간 120만 원 한도 내에서 실비로 지원한다.",
      contextAfter: "수강 전 소속 팀장 승인을 받고, 수료 후 영수증을 경영지원팀에 제출한다.",
    }],
  },
  {
    id: "ab1204-latest",
    chipLabel: "최신 검사 기준",
    question: "AB-1204의 최신 검사 기준이 뭐야?",
    answer: "9월에 개정된 Rev.3 기준으로 외경 공차는 ±0.05 mm, 열처리 경도는 HRC 60 이상, 표면 조도는 Ra 0.8 μm 이하입니다.",
    sources: [standard],
  },
  {
    id: "ab1204-diff",
    chipLabel: "이전 버전과 비교",
    question: "AB-1204 검사 기준이 이전과 어떻게 달라졌어?",
    answer: "외경 공차는 ±0.15 → ±0.08 → ±0.05 mm로 좁아졌어요. 경도 하한은 HRC 55에서 58, 최신판에서는 60으로 높아졌습니다.",
    sources: [
      { ...standard, location: "3페이지 · 개정 이력", highlightedText: "Rev.2 → Rev.3 외경 공차 ±0.08 → ±0.05 mm, 표면 경도 HRC 58 → 60 이상." },
      {
        id: "ab1204-r1",
        title: "검사기준서_AB-1204_Rev.1.hwpx",
        path: String.raw`\\NAS\품질팀\검사기준서\구버전\검사기준서_AB-1204_Rev.1.hwpx`,
        location: "2페이지 · 초기 양산 기준",
        modifiedAt: "2025-03-11",
        contextBefore: "초기 양산 단계의 고객사 승인 기준이다.",
        highlightedText: "외경 공차 ±0.15 mm, 열처리 경도 HRC 55 이상, 표면 조도 Ra 1.6 μm 이하.",
        contextAfter: "이 문서는 이후 개정되어 비교용으로만 보관한다.",
      },
    ],
  },
  {
    id: "excel-bom-merge",
    chipLabel: "엑셀 공정 단가",
    question: "GH-4410 표면처리 단가와 소요 기간을 알려줘.",
    answer: "표준 단가는 개당 4,200원(부가세 별도)이고, 3영업일이 걸려요. 담당 라인은 ANOD-01입니다.",
    sources: [{
      id: "gh4410",
      title: "품목별_공정단가_2026.xlsx",
      path: String.raw`\\NAS\생산관리팀\공정단가\품목별_공정단가_2026.xlsx`,
      location: "표면처리 시트 · 18행",
      modifiedAt: "2026-08-29",
      contextBefore: "공정 분류 — 경질 아노다이징, 외장 하우징 부품",
      highlightedText: "GH-4410 | 경질 아노다이징 25 μm | 4,200원 | 3영업일 | ANOD-01",
      contextAfter: "금액은 부가세 별도. 긴급 주문은 생산관리팀과 사전에 협의한다.",
    }],
  },
  {
    id: "exec-salary-rbac",
    chipLabel: "연봉표 열람 권한",
    question: "올해 부장급 연봉 상한은 얼마야?",
    restrictedForStaff: true,
    answer: "2026년 부장급 기본 연봉 상한은 1억 500만 원입니다. 성과급은 별도입니다.",
    sources: [{
      id: "pay",
      title: "직급별_연봉표_2026.hwpx",
      path: String.raw`\\NAS\임원실\인사보상\직급별_연봉표_2026.hwpx`,
      location: "1페이지 · 직급별 보상",
      modifiedAt: "2026-02-03",
      contextBefore: "임원실 전용 문서. 2026년도 정기 임금 조정 확정안.",
      highlightedText: "부장급 기본 연봉 상한은 1억 500만 원으로 하며 성과급을 제외한다.",
      contextAfter: "이 표는 대표이사와 등기임원만 열람할 수 있다.",
    }],
  },
];

export const FAQ_ITEMS = [
  {
    id: "deployment",
    q: "기존 PC 한 대로도 시작할 수 있나요?",
    a: "네. 작은 팀이라면 늘 켜 두는 사무실 PC 한 대에 AnchaeAI를 설치해 시작할 수 있어요. 추가 서버는 필요 없고, 인원과 문서가 늘면 자리를 비운 다른 사무실 PC의 유휴 자원도 함께 써서 문서 읽기와 AI 작업을 나눠 처리합니다. 다른 직원은 사내 주소를 브라우저로 열어 사용합니다.",
    details: [
      "1~5명 · 4코어 CPU, 메모리 16GB, SSD 여유 공간 100GB 이상의 PC로 경량 모델을 실행할 수 있어요.",
      "10~30명 · 메모리 16~32GB, GPU 메모리 8~12GB, SSD 512GB~1TB 구성을 권장해요.",
      "30명 이상 · 문서 규모와 동시 사용자 수에 따라 메모리 32~64GB, GPU 메모리 12~24GB, SSD 1~2TB와 추가로 활용할 사내 PC를 검토해요.",
    ],
  },
  {
    id: "problem",
    q: "외부 인터넷이 없는 사무실에서도 쓸 수 있나요?",
    a: "네. 온프레미스 방식이라 설치 파일과 AI 모델을 오프라인으로 준비할 수 있어요. 문서 읽기, 검색, 답변 생성은 모두 사내망에서 이루어집니다. 외부 AI 서비스에 회사 자료를 올릴 필요가 없어요.",
  },
  {
    id: "capabilities",
    q: "어떤 문서와 폴더를 연결할 수 있나요?",
    a: "사내 NAS와 PC의 공유 폴더를 읽기 전용으로 연결해요. 한글(HWP·HWPX), 엑셀, 워드, 파워포인트, PDF를 검색하고 스캔본은 문자 인식으로 읽습니다. 구형 오피스 파일이나 DRM 문서는 도입 전에 실제 환경에서 호환 여부를 확인해요.",
  },
  {
    id: "access",
    q: "누구나 모든 문서를 검색할 수 있나요?",
    a: "폴더 접근 권한과 부서·직급별 정책을 함께 적용해요. 본인이 열람할 수 있는 문서만 검색 결과와 답변의 근거에 포함됩니다. 인사이동이 있으면 관리자가 권한을 변경하거나 계정을 비활성화할 수 있어요.",
  },
  {
    id: "benchmarks",
    q: "문서가 많아도 빠르게 찾을 수 있나요?",
    a: "RTX 3050을 장착한 사내망 PC 3대로 문서 557,690건을 색인한 시험 환경에서, 10명이 동시에 검색했을 때 약 0.81초가 걸렸습니다. 이 수치는 문서를 찾는 시간이며 AI가 답변을 작성하는 시간은 별도예요. 실제 속도는 장비와 문서 구성에 따라 달라집니다.",
  },
  {
    id: "pilot",
    q: "도입 전에 우리 회사 문서로 시연할 수 있나요?",
    a: "네. 도입 문의를 통해 무료 시연이나 소규모 파일럿을 신청하세요. 사용하실 PC와 문서 종류를 확인한 뒤 사내에서 시험할 폴더의 범위와 일정을 함께 정합니다. 문의할 때 실제 파일이나 기밀 내용은 보내지 않으셔도 됩니다.",
  },
];

/* ── 첫 화면 스크롤 이야기 (HanokStory) ─────────────────────────────
   문구만 고치면 화면에 그대로 반영됩니다. title의 \n은 줄바꿈입니다. */
export const STORY_INTRO = {
  name: "안채",
  slogan: "회사의 가장 안쪽에 두는 AI",
  lead: "추가 서버 없이, 자리를 비운 사무실 PC의 유휴 자원으로.\n회사 문서는 사내망 밖으로 나가지 않습니다.",
  hint: "스크롤해서 안으로",
};

const storySource = SIM_SCENARIOS[0].sources[0];

export const STORY_STEPS = [
  {
    id: "problem",
    tick: "문제",
    kicker: "문제",
    title: "AI를 쓰려면 서버를 사거나,\n문서를 밖으로 보내야 했습니다.",
    body: "한글·엑셀·PDF는 NAS와 각자의 PC에 흩어져 있습니다. 전용 AI 서버는 작은 회사에 부담이고, 외부 AI에 올리기엔 회사 기밀이 걸립니다.",
    formats: ["HWP·HWPX", "Excel", "Word", "PPT", "PDF", "스캔본(OCR)"],
    formatsNote: "읽을 수 있는 문서",
  },
  {
    id: "idle-pc",
    tick: "유휴 PC",
    kicker: "추가 서버 0대",
    title: "자리를 비운 PC가\nAI가 됩니다.",
    body: "회의·외근·퇴근으로 비어 있는 사무실 PC의 유휴 자원을 모아 문서를 읽고, 색인하고, AI 답변을 만듭니다. 주인이 자리로 돌아오면 작업은 다른 유휴 PC로 넘어갑니다.",
    stats: [
      { value: "557,690건", label: "색인한 문서" },
      { value: "약 0.81초", label: "10명 동시 검색" },
    ],
    note: "시험 환경: RTX 3050 PC 3대, 답변 생성을 뺀 검색 시간 기준",
  },
  {
    id: "permission",
    tick: "권한",
    kicker: "권한대로",
    title: "볼 수 있는 사람에게,\n볼 수 있는 문서만.",
    body: "질문은 유휴 PC들이 나눠 처리하되 폴더 권한과 부서·직급 정책을 그대로 따릅니다. 열 수 없는 문서는 검색 결과에도, 답변의 근거에도 들어가지 않습니다.",
    asker: "품질팀 사원의 질문",
    checks: [
      { label: "전사 공용 · 복리후생 규정", allowed: true },
      { label: "임원실 · 직급별 연봉표", allowed: false },
    ],
  },
  {
    id: "on-premise",
    tick: "사내망",
    kicker: "원문 근거까지",
    title: "사내망 밖으로는\n한 줄도 나가지 않습니다.",
    body: "답변마다 원문 파일·페이지·근거 문장을 함께 보여 줍니다. 인터넷이 끊겨도 사내망에서 그대로 동작합니다.",
    source: {
      file: storySource.title,
      location: storySource.location,
      quote: storySource.highlightedText,
    },
  },
];

/* ── 핵심 가치 (사실만) ── */
export const VALUES = [
  { icon: "server", title: "추가 서버 없이", body: "자리를 비운 사무실 PC의 유휴 자원을 모아 문서를 읽고, 색인하고, 답변을 만듭니다." },
  { icon: "shield", title: "권한 그대로", body: "폴더 권한과 부서·직급 정책을 따라 볼 수 있는 문서만 답변에 씁니다." },
  { icon: "quote", title: "원문 근거", body: "답변마다 원문 파일·페이지·근거 문장을 함께 보여 줍니다." },
  { icon: "offline", title: "오프라인 · 사내망 전용", body: "인터넷이 끊겨도 동작하고, 회사 문서는 사내망 밖으로 나가지 않습니다." },
] as const;

/* ── 도입 사양 (FAQ의 권장 사양과 같은 수치) ── */
export const SPECS = [
  { team: "1~5명", note: "경량 모델 실행", rows: [["CPU", "4코어"], ["메모리", "16GB"], ["SSD 여유 공간", "100GB 이상"]] },
  { team: "10~30명", note: "권장 구성", rows: [["메모리", "16~32GB"], ["GPU 메모리", "8~12GB"], ["SSD", "512GB~1TB"]] },
  { team: "30명 이상", note: "문서 규모·동시 사용자 수에 따라", rows: [["메모리", "32~64GB"], ["GPU 메모리", "12~24GB"], ["SSD", "1~2TB"], ["추가", "활용할 사내 PC 검토"]] },
];
export const SPECS_NOTE = "시험 환경: RTX 3050 PC 3대로 문서 557,690건을 색인하고 10명이 동시에 검색했을 때 약 0.81초(답변 생성을 뺀 검색 시간 기준). 실제 속도는 장비와 문서 구성에 따라 달라집니다.";
