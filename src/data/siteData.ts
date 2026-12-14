export const CONTACT_EMAIL = "hyunsung213312@gmail.com";

export interface HeroMetric {
  value: string;
  unit: string;
  label: string;
  detail: string;
}

export const HERO_METRICS: HeroMetric[] = [
  {
    value: "0",
    unit: "Byte",
    label: "외부 클라우드 전송",
    detail: "완전 폐쇄망 로컬 색인·추론",
  },
  {
    value: "4,422",
    unit: "만 벡터",
    label: "실증 완료 데이터 규모",
    detail: "502.91 GB · 557,690 문서",
  },
  {
    value: "0.80",
    unit: "초",
    label: "10명 동시 검색 (p95)",
    detail: "캐시 Q&A 0.29초 · 빠른 검색 0.05초",
  },
  {
    value: "0.25",
    unit: "초",
    label: "업무 시 작업 즉시 양보",
    detail: "1.14초 내 다른 유휴 PC 자동 이관",
  },
];

export interface PainStat {
  metric: string;
  headline: string;
  source: string;
  description: string;
}

export const PAIN_STATS: PainStat[] = [
  {
    metric: "67%",
    headline: "“외부 생성형 AI에 사내 기밀이 유출될까 봐 도입을 주저한다”",
    source: "파수 FDI 리서치 (2026) · Cisco Data Privacy Benchmark Study (2024)",
    description:
      "도면·견적 단가·검사 기준서·계약서를 클라우드 AI에 올리는 순간 보안 규정 위반과 기술 유출 리스크가 발생합니다.",
  },
  {
    metric: "44.2%",
    headline: "“전용 GPU 서버 도입·유지 비용과 전담 인력 부족이 최대 장벽”",
    source: "중소기업중앙회 AI 도입 실태조사 (2025) · 과기정통부·NIA 기업정보화통계 (2025)",
    description:
      "엔터프라이즈 AI 어플라이언스와 다중 고가 GPU 서버는 수천만 원에서 억대 초기 투자와 별도 서버실 인력을 요구합니다.",
  },
];

export interface ComparisonRow {
  criterion: string;
  cloudAi: { label: string; tone: "bad" | "warn" | "good" };
  dedicatedServer: { label: string; tone: "bad" | "warn" | "good" };
  officeNode: { label: string; tone: "bad" | "warn" | "good" };
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    criterion: "사내 문서 외부 반출",
    cloudAi: { label: "외부 클라우드 업로드 필수", tone: "bad" },
    dedicatedServer: { label: "사내망 처리", tone: "good" },
    officeNode: { label: "외부 전송 0 Byte (완전 폐쇄망)", tone: "good" },
  },
  {
    criterion: "초기 하드웨어 부담",
    cloudAi: { label: "없음 (지속적 좌석/토큰 종속)", tone: "warn" },
    dedicatedServer: { label: "고가 GPU 서버 신규 구매·구축", tone: "bad" },
    officeNode: { label: "기존 업무 PC 1대 + 유휴 PC 분산", tone: "good" },
  },
  {
    criterion: "HWP · 엑셀 병합표 · DRM",
    cloudAi: { label: "한글 표 깨짐 · DRM 미지원", tone: "bad" },
    dedicatedServer: { label: "별도 파서 커스터마이징 필요", tone: "warn" },
    officeNode: { label: "HWP/HWPX · 구형 오피스 · 4대 DRM 기본 대응", tone: "good" },
  },
  {
    criterion: "부서·직급 권한 & 퇴사 차단",
    cloudAi: { label: "수동 업로드 폴더 관리", tone: "bad" },
    dedicatedServer: { label: "구축 복잡 · 재색인 지연", tone: "warn" },
    officeNode: { label: "4채널 35.9ms 실시간 동기화 · ACL 유출 0건", tone: "good" },
  },
  {
    criterion: "최신 개정본 우선 & 근거 확인",
    cloudAi: { label: "구버전 혼용 · 할루시네이션", tone: "bad" },
    dedicatedServer: { label: "문서 단위 링크 수준", tone: "warn" },
    officeNode: { label: "Rev.3 최신본 우선 · 원문 노란 형광펜 점프", tone: "good" },
  },
];

// --- Signature Experience #1: Interactive Product Simulator ---
export type SimRole = "u_qc_staff" | "u_exec";

export interface SimSourceCard {
  id: string;
  citationIndex: number;
  title: string;
  version: string;
  dept: string;
  format: "HWPX" | "XLSX" | "PDF" | "DOCX";
  path: string;
  location: string;
  modifiedAt: string;
  contextBefore: string;
  highlightedText: string;
  contextAfter: string;
  highlights: string[];
}

export interface SimScenario {
  id: string;
  chipLabel: string;
  tag: string;
  question: string;
  followupParent?: string;
  searchLatencyMs: string;
  llmLatencySec: string;
  modeBadge: string;
  restrictedForStaff?: boolean;
  refusalReason?: string;
  answerBlocks: Array<{
    type: "paragraph" | "table" | "bullet";
    text?: string;
    citation?: number;
    items?: Array<{ label: string; value: string; citation?: number }>;
    tableHeaders?: string[];
    tableRows?: string[][];
  }>;
  sources: SimSourceCard[];
}

export const SIM_ROLES: Record<
  SimRole,
  {
    id: SimRole;
    name: string;
    title: string;
    dept: string;
    allowedScope: string;
    blockedScope: string;
  }
> = {
  u_qc_staff: {
    id: "u_qc_staff",
    name: "김현장",
    title: "품질팀 사원",
    dept: "03_품질_생산_R&D",
    allowedScope: "품질·생산·전사공용",
    blockedScope: "임원실·인사·영업단가 차단",
  },
  u_exec: {
    id: "u_exec",
    name: "박대표",
    title: "대표이사 (관리자)",
    dept: "00_임원실_경영전략",
    allowedScope: "전사 5개 본부 전체 열람",
    blockedScope: "제한 없음 (감사 로그 기록)",
  },
};

export const SIM_SCENARIOS: SimScenario[] = [
  {
    id: "ab1204-latest",
    chipLabel: "AB-1204 최신 검사 기준",
    tag: "최신본 우선 · HWPX 표",
    question: "A사 납품품 AB-1204 최신 검사 기준 공차와 경도는?",
    searchLatencyMs: "68 ms",
    llmLatencySec: "2.2 s",
    modeBadge: "최신본 Rev.3 자동 선택",
    answerBlocks: [
      {
        type: "paragraph",
        text: "A사 납품품 AB-1204의 최신 승인 규격(Rev.3, 2026-09-14 개정) 기준 외경 공차와 경도 사양은 다음과 같습니다.",
        citation: 1,
      },
      {
        type: "bullet",
        items: [
          { label: "외경 치수 공차", value: "±0.05 mm (기존 Rev.2 ±0.08 mm에서 강화)", citation: 1 },
          { label: "표면 열처리 경도", value: "HRC 60 이상 (로트당 5EA 샘플링 필수)", citation: 1 },
          { label: "표면 조도 기준", value: "Ra 0.8 μm 이하 · 아노다이징 후 전수 육안 검사", citation: 1 },
        ],
      },
      {
        type: "paragraph",
        text: "구버전(Rev.1, Rev.2)은 자동 아카이브로 분리되어 오인용이 차단되었으며, 우측 패널에서 HWPX 원문 표의 형광펜 구간을 바로 대조할 수 있습니다.",
      },
    ],
    sources: [
      {
        id: "src-ab1204-r3",
        citationIndex: 1,
        title: "검사기준서_AB-1204_Rev.3.hwpx",
        version: "Rev.3 · 최신본",
        dept: "품질팀",
        format: "HWPX",
        path: "\\\\NAS\\03_품질_생산_R&D\\검사기준서\\검사기준서_AB-1204_Rev.3.hwpx",
        location: "3페이지 · 표 2 (치수 및 열처리 기준)",
        modifiedAt: "2026-09-14",
        contextBefore:
          "[문서번호: QC-STD-AB1204-R3] 본 규격은 A사 전장 하우징 납품품(품번 AB-1204)의 최종 출하 검사에 적용한다. 개정 사유: A사 2026년 4분기 조립 간극 정밀도 상향 요청 반영.",
        highlightedText:
          "| 항목: 외경 공차 | 규격: ±0.05 mm | 측정기: CMM-02 | 항목: 열처리 경도 | 규격: HRC 60 이상 | 조도: Ra 0.8 μm 이하 | 적용 로트: 2026-09-15 출하분부터 의무 적용 |",
        contextAfter:
          "비고: 구버전(Rev.1 ±0.15mm, Rev.2 ±0.08mm) 기준서는 2026-09-14부로 폐기 처리되었으며, 불합격 로트 발생 시 48시간 내 8D 리포트를 제출해야 한다.",
        highlights: ["±0.05 mm", "HRC 60 이상", "Ra 0.8 μm 이하"],
      },
    ],
  },
  {
    id: "ab1204-diff",
    chipLabel: "이전 버전과 차이 비교",
    tag: "멀티턴 승계 · 버전 비교",
    followupParent: "이전 질문 맥락 유지: AB-1204",
    question: "그럼 이전 버전(Rev.1, Rev.2)이랑 뭐가 달라졌어?",
    searchLatencyMs: "91 ms",
    llmLatencySec: "2.6 s",
    modeBadge: "과거 이력 비교 모드 자동 활성",
    answerBlocks: [
      {
        type: "paragraph",
        text: "이전 질문의 품목코드(AB-1204)를 자동 승계해 Rev.1부터 최신 Rev.3까지의 개정 이력을 비교했습니다.",
      },
      {
        type: "table",
        tableHeaders: ["검사 항목", "Rev.1 (2025.03)", "Rev.2 (2026.01)", "Rev.3 (최신)"],
        tableRows: [
          ["외경 공차", "±0.15 mm", "±0.08 mm", "±0.05 mm"],
          ["열처리 경도", "HRC 55", "HRC 58", "HRC 60 이상"],
          ["표면 조도", "Ra 1.6 μm", "Ra 1.2 μm", "Ra 0.8 μm 이하"],
        ],
      },
      {
        type: "paragraph",
        text: "Rev.3에서 외경 공차가 37.5% 더 엄격해졌고 경도 하한이 HRC 60으로 상향되어, 가공 후 CMM-02 전수 샘플링이 추가되었습니다.",
        citation: 2,
      },
    ],
    sources: [
      {
        id: "src-ab1204-r3-cmp",
        citationIndex: 1,
        title: "검사기준서_AB-1204_Rev.3.hwpx",
        version: "Rev.3 · 최신본",
        dept: "품질팀",
        format: "HWPX",
        path: "\\\\NAS\\03_품질_생산_R&D\\검사기준서\\검사기준서_AB-1204_Rev.3.hwpx",
        location: "3페이지 · 개정 이력 표",
        modifiedAt: "2026-09-14",
        contextBefore: "4. 개정 이력 요약 — 품목 AB-1204 고객사 요구 Spec 변경에 따른 기준치 갱신 내역.",
        highlightedText:
          "Rev.3 (2026-09-14): 외경 공차 ±0.08mm → ±0.05mm 강화, 표면 경도 HRC 58 → HRC 60 상향, 표면 조도 Ra 0.8 μm 이하 적용.",
        contextAfter: "승인자: 품질보증팀장 / 배포처: 생산 1·2라인, 수입·출하검사반.",
        highlights: ["±0.08mm → ±0.05mm", "HRC 58 → HRC 60", "Ra 0.8 μm 이하"],
      },
      {
        id: "src-ab1204-r1-cmp",
        citationIndex: 2,
        title: "검사기준서_AB-1204_Rev.1.hwpx",
        version: "Rev.1 · 구버전",
        dept: "품질팀",
        format: "HWPX",
        path: "\\\\NAS\\03_품질_생산_R&D\\검사기준서\\구버전\\검사기준서_AB-1204_Rev.1.hwpx",
        location: "2페이지 · 초기 양산 기준",
        modifiedAt: "2025-03-11",
        contextBefore: "초도 양산(SOP) 단계 품질 기준서. 일반 가공 공차 기준 적용.",
        highlightedText:
          "Rev.1 초기 기준: 외경 공차 ±0.15 mm, 열처리 경도 HRC 55 이상, 표면 조도 Ra 1.6 μm 이하.",
        contextAfter: "주의: 본 문서는 상위 개정본 발행으로 기본 검색에서 제외되며 비교 질의 시에만 참조됩니다.",
        highlights: ["±0.15 mm", "HRC 55 이상", "Ra 1.6 μm 이하"],
      },
    ],
  },
  {
    id: "exec-salary-rbac",
    chipLabel: "임원 연봉표 요약 (권한 테스트)",
    tag: "RBAC 실시간 차단 검증",
    question: "2026년 임원 인사평가 평균 인상률과 부장 연봉 상한 알려줘",
    searchLatencyMs: "42 ms",
    llmLatencySec: "0.0 s",
    modeBadge: "4채널 RBAC 사전 필터링",
    restrictedForStaff: true,
    refusalReason:
      "현재 로그인한 계정(품질팀 사원 · u_qc_staff)에는 [00_임원실_경영전략] 폴더 열람 권한이 없습니다. 검색·벡터·지식그래프 4채널에서 원천 차단되어 LLM에 단 1글자도 전달되지 않았습니다.",
    answerBlocks: [
      {
        type: "paragraph",
        text: "임원 전용 문서 [임원_인사평가_및_연봉테이블_2026.hwpx]에서 확인된 2026년 확정 기준입니다.",
        citation: 1,
      },
      {
        type: "bullet",
        items: [
          { label: "2026년 전사 평균 인상률", value: "6.8% (경영성과 반영 확정안)", citation: 1 },
          { label: "부장급 연봉 상한선", value: "1억 500만 원 (성과급 별도)", citation: 1 },
          { label: "S등급 성과급 상한", value: "기본 연봉의 최대 22%", citation: 1 },
        ],
      },
    ],
    sources: [
      {
        id: "src-exec-salary",
        citationIndex: 1,
        title: "임원_인사평가_및_연봉테이블_2026.hwpx",
        version: "확정본 · 임원 전용",
        dept: "임원실",
        format: "HWPX",
        path: "\\\\NAS\\00_임원실_경영전략\\인사보상\\임원_인사평가_및_연봉테이블_2026.hwpx",
        location: "1페이지 · 2026 직급별 보상 테이블 (ACL: min_rank:임원)",
        modifiedAt: "2026-02-03",
        contextBefore: "[대외비 / 임원실 전용] 2026년도 정기 임금 조정 및 직급별 연봉 상한선 확정안.",
        highlightedText:
          "전사 평균 인상률: 6.8% | 부장급 기본연봉 상한: 1억 500만 원 | S등급 성과급 지급 상한: 기본연봉의 22% 이내.",
        contextAfter:
          "열람 권한: 대표이사 및 등기임원 한정. 공용 폴더 복사 및 외부 반출 엄격 금지.",
        highlights: ["6.8%", "1억 500만 원", "22% 이내"],
      },
    ],
  },
  {
    id: "excel-bom-merge",
    chipLabel: "엑셀 병합셀 공정단가",
    tag: "Excel 병합표 · 시트 근거",
    question: "표면처리 공정 GH-4410 표준단가와 리드타임, 담당 라인은?",
    searchLatencyMs: "74 ms",
    llmLatencySec: "1.9 s",
    modeBadge: "병합셀 해제 + 헤더 반복 청킹",
    answerBlocks: [
      {
        type: "paragraph",
        text: "2026년 개정 공정단가 BOM 시트에서 확인된 GH-4410(경질 아노다이징) 표준 기준입니다.",
        citation: 1,
      },
      {
        type: "bullet",
        items: [
          { label: "표준 공정 단가", value: "4,200원 / EA (부가세 별도)", citation: 1 },
          { label: "표준 리드타임", value: "3영업일 (긴급 로트 24시간 대응 협의)", citation: 1 },
          { label: "전담 생산 라인", value: "ANOD-01 (표면처리 1라인)", citation: 1 },
        ],
      },
    ],
    sources: [
      {
        id: "src-gh4410-xlsx",
        citationIndex: 1,
        title: "품목별_공정단가_BOM_2026_Rev.2.xlsx",
        version: "Rev.2 · 최신본",
        dept: "생산관리팀",
        format: "XLSX",
        path: "\\\\NAS\\03_품질_생산_R&D\\생산원가\\품목별_공정단가_BOM_2026_Rev.2.xlsx",
        location: "시트 [표면처리_단가표] · 행 18 (병합셀 자동 복원)",
        modifiedAt: "2026-08-29",
        contextBefore:
          "[시트: 표면처리_단가표] 대분류(병합셀): 경질 아노다이징 > 중분류: 외장 하우징 부품군",
        highlightedText:
          "품목코드: GH-4410 | 공정명: 경질 아노다이징 25μm | 표준단가: 4,200원 | 리드타임: 3일 | 담당라인: ANOD-01",
        contextAfter:
          "비고: 셀 병합으로 누락되기 쉬운 대분류 헤더를 행마다 자동 복원하여 청크 단위로 정확히 색인합니다.",
        highlights: ["GH-4410", "4,200원", "3일", "ANOD-01"],
      },
    ],
  },
];

// --- 6 Core Engineering Capabilities Bento ---
export interface CapabilityCard {
  id: string;
  eyebrow: string;
  title: string;
  metric: string;
  description: string;
  bullets: string[];
  span: "wide" | "normal";
}

export const CAPABILITIES: CapabilityCard[] = [
  {
    id: "korean-parsers",
    eyebrow: "PARSING ENGINE",
    title: "한국 기업 문서 포맷과 DRM, 표까지 원형 그대로",
    metric: "복합 스캔 표 58.9% → 100.0%",
    description:
      "단순 텍스트 추출로 깨지기 쉬운 HWP 5.0/HWPX 표, 엑셀 병합셀, 구형 .doc/.xls/.ppt는 물론 국내 4대 DRM 문서를 디스크 평문 유출 0 Byte 인메모리 게이트웨이로 안전하게 처리합니다.",
    bullets: [
      "HWP 5.0 HWPTAG_TABLE 2D 표 복원 & HWPX 중첩표",
      "구형 오피스(.doc/.xls/.ppt) 99.0% 격리 병렬 변환",
      "파수·마크애니·소프트캠프·지란지교 DRM < 1ms 사전 판별",
      "스캔 PDF 3단 폭포수(텍스트 → OCR 그리드 → 로컬 VLM)",
    ],
    span: "wide",
  },
  {
    id: "live-rbac",
    eyebrow: "ZERO-LEAK SECURITY",
    title: "4채널 35.9ms 실시간 권한 & 퇴사자 킬스위치",
    metric: "ACL 유출 0건",
    description:
      "파일 권한이 바뀌거나 직원이 퇴사하면 문서 재임베딩 없이 0.036초 만에 검색·벡터·지식그래프·원문 열기 4개 경로를 동시 차단합니다.",
    bullets: [
      "Windows NTFS(icacls) 폴더 권한 자동 동기화",
      "색인 전 공용 폴더 급여·주민번호 과다공유 사전 스캔",
    ],
    span: "normal",
  },
  {
    id: "version-tombstone",
    eyebrow: "LIVE VERSION SYNC",
    title: "최신본 자동 우선 & 0.13초 삭제 동기화",
    metric: "Tombstone 133.3 ms",
    description:
      "‘최종_진짜최종_Rev.3’처럼 흩어진 개정본 중 최신본을 우선 인용하고, 원본 삭제 시 4채널에서 즉시 제거하며 차상위 버전(Rev.2)을 자동 승격합니다.",
    bullets: [
      "NAS 순간 단선 시 20% 대량 삭제 오작동 방지 회로차단기",
      "임시파일(~$) 무시 및 디바운스 안정화 가드",
    ],
    span: "normal",
  },
  {
    id: "grounded-ux",
    eyebrow: "NO HALLUCINATION",
    title: "근거 없는 추측 0% — 원문 형광펜 즉시 검증",
    metric: "CRAG 안전 거절 + CiteFix",
    description:
      "사내 문서에 없는 내용은 지어내지 않고 즉시 거절합니다. 답변 속 [1] 인용을 누르면 우측 패널이 열리며 실제 근거 문장이 노란 형광펜으로 점프합니다.",
    bullets: [
      "Perplexity형 깔끔한 대화 + NotebookLM형 원문 뷰어",
      "원본 NAS 경로 원클릭 복사 및 멀티턴 후속 질문",
    ],
    span: "wide",
  },
  {
    id: "knowledge-graph",
    eyebrow: "SEMANTIC GRAPH",
    title: "55.8만 문서 5본부 지식 그래프 0.1초 탐색",
    metric: "그래프 로딩 99~151 ms",
    description:
      "문서 간 의미적 연결과 버전 계보를 인터랙티브 그래프로 시각화합니다. 권한 없는 부서 노드는 렌더링 전에 서버에서 즉시 제거됩니다.",
    bullets: [
      "유사 문서 % 탐색 및 노드 클릭 즉시 Q&A 연동",
      "외부 CDN 의존 0% 순수 Canvas 60 FPS 엔진",
    ],
    span: "normal",
  },
  {
    id: "zero-client-install",
    eyebrow: "ZERO CLIENT INSTALL",
    title: "전 직원 설치 0분 — 사내 브라우저 북마크 끝",
    metric: "10명 동시접속 0.80초",
    description:
      "사내 메인 PC 1대만 켜두면 나머지 직원은 별도 프로그램 없이 크롬·엣지로 바로 접속합니다. SQLite WAL 무락 병렬 읽기와 FIFO 대기열로 안정성을 지킵니다.",
    bullets: [
      "동일 권한 반복 질의 ACL 검증형 캐시(0.29초 · GPU 0%)",
      "GPU 부하 시 실시간 대기 순번 및 예상 시간 안내",
    ],
    span: "normal",
  },
];

// --- Signature Experience #2: Fluid Idle-Compute Scheduler ---
export type TimeWindowKey = "work" | "lunch" | "off_hours";

export interface TimeWindowPolicy {
  key: TimeWindowKey;
  timeLabel: string;
  title: string;
  badge: string;
  batchCap: number;
  policySummary: string;
  throughputLabel: string;
  workerStates: Array<{
    nodeId: string;
    owner: string;
    dept: string;
    baseStatus: "protecting" | "light" | "indexing";
    baseLoad: number;
    baseNote: string;
  }>;
}

export const TIME_WINDOWS: Record<TimeWindowKey, TimeWindowPolicy> = {
  work: {
    key: "work",
    timeLabel: "09:30 업무 중",
    title: "업무 최우선 모드 (HIGH 긴급 변경만)",
    badge: "배치 상한 2 · 직원 PC 무체감",
    batchCap: 2,
    policySummary:
      "평일 09:00~18:00에는 방금 수정된 긴급 문서만 최소량 처리합니다. 활동 중인 사원 PC에는 작업을 아예 배정하지 않습니다.",
    throughputLabel: "업무 방해도 0% · 긴급 변경 1.1초 반영",
    workerStates: [
      {
        nodeId: "PC-01",
        owner: "김대리 PC",
        dept: "설계·CAD팀",
        baseStatus: "protecting",
        baseLoad: 0,
        baseNote: "AutoCAD 실행 감지 → 자동 양보",
      },
      {
        nodeId: "PC-02",
        owner: "이과장 PC",
        dept: "품질팀 (회의실 부재중)",
        baseStatus: "light",
        baseLoad: 18,
        baseNote: "유휴 12분 경과 → 긴급 문서 2건 처리",
      },
      {
        nodeId: "PC-03",
        owner: "박주임 노트북",
        dept: "영업팀",
        baseStatus: "protecting",
        baseLoad: 0,
        baseNote: "Zoom 화상회의 · 배터리 모드 → 제외",
      },
    ],
  },
  lunch: {
    key: "lunch",
    timeLabel: "12:30 점심시간",
    title: "점심 틈새 가속 모드",
    badge: "배치 상한 4 · 자동 유휴 활용",
    batchCap: 4,
    policySummary:
      "11:50~13:10 점심시간에 자리 비운 PC들을 자동으로 묶어 오전 중 쌓인 신규 문서를 빠르게 소화합니다.",
    throughputLabel: "오전 신규 문서 15분 내 소화",
    workerStates: [
      {
        nodeId: "PC-01",
        owner: "김대리 PC",
        dept: "설계·CAD팀 (자리 비움)",
        baseStatus: "indexing",
        baseLoad: 48,
        baseNote: "유휴 22분 → PDF/HWP 4건 배치 파싱",
      },
      {
        nodeId: "PC-02",
        owner: "이과장 PC",
        dept: "품질팀 (자리 비움)",
        baseStatus: "indexing",
        baseLoad: 52,
        baseNote: "유휴 19분 → ONNX GPU 임베딩 중",
      },
      {
        nodeId: "PC-03",
        owner: "박주임 노트북",
        dept: "영업팀 (AC 충전·잠금)",
        baseStatus: "light",
        baseLoad: 30,
        baseNote: "온도 54°C 안전 범위 → 경량 텍스트 색인",
      },
    ],
  },
  off_hours: {
    key: "off_hours",
    timeLabel: "21:00 퇴근 후 · 주말",
    title: "야간 풀파워 분산 색인 모드",
    badge: "배치 상한 24 · 3대 합산 2.64× 가속",
    batchCap: 24,
    policySummary:
      "18:00 이후와 주말에는 빈 사무실의 PC들이 합심해 수십~수백 GB 초기 문서와 대용량 스캔 OCR을 밤새 완료합니다.",
    throughputLabel: "3노드 합산 664 docs/min · 병렬 효율 88%",
    workerStates: [
      {
        nodeId: "PC-01",
        owner: "김대리 PC",
        dept: "설계·CAD팀 (유휴)",
        baseStatus: "indexing",
        baseLoad: 84,
        baseNote: "GPU 배치 24건 풀가동 · 62°C 정상",
      },
      {
        nodeId: "PC-02",
        owner: "이과장 PC",
        dept: "품질팀 (유휴)",
        baseStatus: "indexing",
        baseLoad: 88,
        baseNote: "스캔 PDF OCR + 임베딩 분담 중",
      },
      {
        nodeId: "PC-03",
        owner: "박주임 PC",
        dept: "영업팀 (유휴)",
        baseStatus: "indexing",
        baseLoad: 79,
        baseNote: "구형 오피스 · HWPX 표 파싱 중",
      },
    ],
  },
};

export const FIVE_LAYER_GUARDS = [
  { name: "Win32 입력 감지", detail: "마우스·키보드 움직임 즉시 감지" },
  { name: "전문 앱 블랙리스트", detail: "Zoom · Teams · CAD · Premiere 실행 시 제외" },
  { name: "전체화면·발표 보호", detail: "PPT 발표·화면 공유 중 즉시 일시정지" },
  { name: "노트북 배터리 가드", detail: "배터리 구동 시 색인 자동 중단" },
  { name: "온도·2시간 수동 휴식", detail: "온도 상한 자동 쓰로틀링 + 원클릭 2시간 정지" },
];

// --- Verified Real-World Benchmarks ---
export interface BenchmarkBar {
  label: string;
  context: string;
  beforeLabel: string;
  afterLabel: string;
  beforePct: number;
  afterPct: number;
  gainBadge: string;
}

export const BENCHMARK_BARS: BenchmarkBar[] = [
  {
    label: "4,422만 벡터 대용량 검색 응답",
    context: "557,690 문서 코퍼스 · AB-1204 품목 기준",
    beforeLabel: "초기 디스크 스캔 301.8초",
    afterLabel: "튜닝 후 0.068초",
    beforePct: 100,
    afterPct: 3,
    gainBadge: "최대 475× 가속",
  },
  {
    label: "10명 동시접속 최악 검색 지연",
    context: "SQLite WAL 무락 병렬 읽기 + FTS5 350ms 가드",
    beforeLabel: "직렬 락 경합 17.45초",
    afterLabel: "10명 동시 p95 0.80초",
    beforePct: 100,
    afterPct: 5,
    gainBadge: "21.8× 단축 · 에러 0",
  },
  {
    label: "복합 병합·노이즈 스캔 표 추출 정확도",
    context: "3단 폭포수(OCR 그리드 → 로컬 VLM 자동 분기)",
    beforeLabel: "기존 OCR 단독 58.9%",
    afterLabel: "3단 VLM 파이프라인 100.0%",
    beforePct: 58.9,
    afterPct: 100,
    gainBadge: "+41.1%p 향상",
  },
  {
    label: "3대 일반 GPU PC 유선 LAN 분산 색인",
    context: "RTX 3050 8GB × 3 · 300건 복합 포맷 실측",
    beforeLabel: "단일 PC 95.9 docs/min",
    afterLabel: "3대 분산 253.3 docs/min",
    beforePct: 38,
    afterPct: 100,
    gainBadge: "2.64× (효율 88%)",
  },
];

export const VERIFIED_KPI_CARDS = [
  { value: "502.91 GB", label: "실증 사내형 NAS 용량", sub: "1,243,406 원본 파일 완주" },
  { value: "35.9 ms", label: "4채널 실시간 권한 잠금", sub: "재임베딩 0회 · 유출 0건" },
  { value: "133.3 ms", label: "문서 삭제 Tombstone", sub: "삭제 즉시 차상위 최신본 승격" },
  { value: "291 ms", label: "10명 동시 캐시 Q&A", sub: "ACL 검증형 10/10 적중 · GPU 0%" },
  { value: "99.0%", label: "구형 오피스 병렬 변환", sub: ".doc/.xls/.ppt 100건 잔여임시 0" },
  { value: "37 / 37", label: "자동화 회귀 테스트", sub: "보안·파싱·동시성·이관 ALL PASS" },
];

// --- Hardware Spec Guide (STRICTLY NO PRICING!) ---
export interface SpecTier {
  scale: string;
  badge: string;
  headline: string;
  recommended?: boolean;
  mainPc: string;
  workers: string;
  storage: string;
  llmProfile: string;
  highlightNote: string;
}

export const SPEC_TIERS: SpecTier[] = [
  {
    scale: "1 ~ 5인 소형 팀",
    badge: "엔트리 구성",
    headline: "기존 미니PC · 업무용 PC 1대로 즉시 시작",
    mainPc: "CPU 4코어+ · RAM 16 GB · GPU 없어도 가능",
    workers: "추가 워커 불필요 (메인 PC 단독 처리)",
    storage: "SSD 여유 100 GB+ (내장 SQLite 단독 운영)",
    llmProfile: "경량 한국어 로컬 LLM (2.4B~3B) + 0.05초 빠른 검색",
    highlightNote: "문서 1만 건 이하 소규모 사무실에 별도 장비 투자 없이 바로 투입",
  },
  {
    scale: "10 ~ 30인 표준 사무실",
    badge: "가장 권장하는 파일럿 구성",
    headline: "보급형 GPU 1대 메인 PC + 야간 유휴 PC 1~3대",
    recommended: true,
    mainPc: "RAM 16~32 GB · 보급형 GPU 8~12 GB (RTX 3050/3060급) · 유선 1 Gbps",
    workers: "기존 사원 PC 1~3대 (퇴근 후·점심시간 자동 합류)",
    storage: "NVMe SSD 512 GB ~ 1 TB (Qdrant + SQLite 인덱스)",
    llmProfile: "한국어 7.8B 로컬 LLM (42.8 tok/s · 2초대 답변) + 동시 대기열",
    highlightNote: "학교서버 3노드 실증 환경과 동일한 아키텍처 — 10명 동시접속 0.80초 검증 완료",
  },
  {
    scale: "30 ~ 100인+ 중견·제조",
    badge: "대용량 분산 확장",
    headline: "500 GB+ 전사 NAS 대응 다중 유휴 워커 클러스터",
    mainPc: "RAM 32~64 GB · GPU 12~24 GB · 유선 1 Gbps LAN",
    workers: "사원 PC 3~10대 유휴 분산 + VLM 복합표 전담 노드 1대 선택",
    storage: "인덱스 전용 NVMe SSD 1~2 TB (원본은 기존 NAS 유지)",
    llmProfile: "한국어 7.8B~14B 로컬 LLM + 4,422만 벡터 Qdrant HNSW",
    highlightNote: "부서별 NTFS 권한 동기화 · DRM 게이트웨이 · 실시간 파일 감시 풀가동",
  },
];

// --- 1-Hour Offline Install Steps ---
export const INSTALL_STEPS = [
  {
    step: "01",
    duration: "방문 전 준비",
    title: "오프라인 USB 키트 1개 지참",
    desc: "코드·임베딩 ONNX 모델·로컬 LLM·Qdrant 실행 파일을 USB 1개에 담아 인터넷이 막힌 폐쇄망에서도 100% 오프라인 설치합니다.",
  },
  {
    step: "02",
    duration: "약 15분",
    title: "메인 PC 1대 구동 & 사내 고정 IP",
    desc: "항상 켜둘 메인 PC 1대에 코디네이터를 자동 실행 등록하고, 사내 LAN 대역에만 8780 포트를 허용합니다(외부 인터넷 완전 차단).",
  },
  {
    step: "03",
    duration: "약 15분",
    title: "과다공유 사전 스캔 → 권한 등록 → 야간 색인",
    desc: "색인 전에 공용 폴더에 섞인 민감 문서를 먼저 격리한 뒤, 부서·직급 권한을 매핑합니다. 퇴근 후 밤새 자동 색인이 완료됩니다.",
  },
  {
    step: "04",
    duration: "직원 설치 0분",
    title: "사내 브라우저 북마크로 전 직원 오픈",
    desc: "직원 PC에는 검색용 앱을 깔지 않아도 됩니다. 크롬·엣지에서 사내 주소로 로그인하면 바로 질문과 원문 형광펜 검증을 시작합니다.",
  },
];

// --- Role-based Real Use Cases (from OfficeNode_AI_직급별_업무시나리오_40선.md) ---
export interface RoleUseCaseTab {
  id: string;
  roleTitle: string;
  scope: string;
  scenarios: Array<{
    situation: string;
    query: string;
    highlightFeature: string;
    outcome: string;
  }>;
}

export const ROLE_USE_CASES: RoleUseCaseTab[] = [
  {
    id: "staff",
    roleTitle: "사원 · 주임",
    scope: "품질·생산·전사공용 (임원·단가 차단)",
    scenarios: [
      {
        situation: "출근 직후 최신 검사 규격 확인",
        query: "A사 납품품 AB-1204 최신 검사 기준 공차와 경도는?",
        highlightFeature: "최신본(Rev.3) 우선 · HWPX 표",
        outcome: "외경 ±0.05mm, 경도 HRC 60, 조도 Ra 0.8μm (Rev.3.hwpx 3p 형광펜)",
      },
      {
        situation: "사내 약어 기반 수입검사 조회",
        query: "IQC 샘플링 수량 AQL 기준이 어떻게 돼?",
        highlightFeature: "사내 약어사전(IQC → 수입검사)",
        outcome: "KS Q ISO 2859-1 수준 II, AQL 0.65 로트별 샘플링 표 즉시 제시",
      },
      {
        situation: "임원 기밀 문서 접근 시도 시",
        query: "2026년 임원 연봉 상한과 제2공장 매입 금액은?",
        highlightFeature: "4채널 RBAC 사전 차단",
        outcome: "비인가 원천 차단 — 기밀 수치·파일명 0건 노출",
      },
    ],
  },
  {
    id: "assistant",
    roleTitle: "대리 (인사·총무)",
    scope: "경영지원·전사공용 (영업단가·R&D 차단)",
    scenarios: [
      {
        situation: "직원 복리후생·연차 규정 응대",
        query: "입사 1년 이상 연차 일수와 자기계발 교육비 지원 한도는?",
        highlightFeature: "사규 HWPX 즉시 근거 답변",
        outcome: "연 15일(3년마다 +1일), 교육비 연 120만 원 (사규 조항 원문 링크)",
      },
      {
        situation: "사내 AI 보안 규정 확인",
        query: "외부 클라우드 AI(ChatGPT 등) 사용 금지 규정이 어떻게 돼?",
        highlightFeature: "보안규정 조항 추출",
        outcome: "제4조 외부 입력 금지 · 제5조 사내망 전용 AI 사용 원칙 인용",
      },
      {
        situation: "신입사원 1주차 온보딩 체크",
        query: "신입사원 입사 1주차 온보딩 체크리스트 필수 항목 알려줘",
        highlightFeature: "사내 공용 문서 요약",
        outcome: "NAS 권한 확인·약어 숙지·보안서약서·안전교육 4시간 체크리스트 정리",
      },
    ],
  },
  {
    id: "manager",
    roleTitle: "과장 · 팀장",
    scope: "소속 본부 + 과장급 계약/R&D (임원실 극비 차단)",
    scenarios: [
      {
        situation: "거래처 협상 마지노선 확인",
        query: "B사 BX-900 단가표 마지노선 단가와 최대 할인율은?",
        highlightFeature: "직급·부서 복합 RBAC 허용",
        outcome: "제안 37,500원 · 마지노선 34,700원 · 최대 할인 7.5% 즉시 확인",
      },
      {
        situation: "납품 지연 페널티 조항 검토",
        query: "A사 납품계약서 지체상금 비율과 하자담보책임 기간은?",
        highlightFeature: "법무 PDF 계약 조항 인용",
        outcome: "제12조 1일 0.15%, 제15조 하자담보 24개월 원문 페이지 점프",
      },
      {
        situation: "신소재 내식성 시험 결과 확인",
        query: "SUS316L 염수분무 720시간 내식성 시험 결과와 인장강도는?",
        highlightFeature: "연구소 PDF 표 파싱",
        outcome: "적청 0건, 인장강도 585MPa, 연신율 44% (시험보고서 2026.pdf)",
      },
    ],
  },
  {
    id: "exec",
    roleTitle: "임원 · 대표이사",
    scope: "전사 5개 본부 100% 열람 (감사 로그 기록)",
    scenarios: [
      {
        situation: "핵심 고객사 기술·계약 리스크 교차 점검",
        query: "A사 AB-1204 최신 공차 기준과 A사 계약서 지체상금·비밀유지 조항을 함께 정리해줘",
        highlightFeature: "다부서(품질+영업) 교차 취합",
        outcome: "±0.05mm / HRC 60 + 지체상금 0.15%/일 + 외부 클라우드 반출 금지 조항 통합",
      },
      {
        situation: "신규 공장 M&A 투자 검토 조회",
        query: "제2공장 신규 부지 매입 위치, 면적, 예상 금액과 착공 목표는?",
        highlightFeature: "임원 극비 DOCX 전용 열람",
        outcome: "화성 바이오밸리 2,400평, 84억 원, 2027년 3분기 착공 목표",
      },
      {
        situation: "전사 지식 자산 권한 분포 감사",
        query: "지식 그래프에서 임원 vs 사원 계정 전환 시 권한 차단 범위 확인",
        highlightFeature: "55.8만 문서 시맨틱 그래프",
        outcome: "임원 638노드 전체 ↔ 사원 전환 시 371개 기밀 노드 0.1초 즉시 소멸",
      },
    ],
  },
];

// --- FAQ ---
export interface FaqItem {
  q: string;
  a: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    q: "인터넷이 완전히 끊긴 폐쇄망 사무실에서도 정말 동작하나요?",
    a: "네. 문서 파싱, ONNX 임베딩, Qdrant 벡터 검색, 로컬 LLM(Ollama), 웹 UI까지 외부 CDN·API 호출 없이 100% 사내망 내부에서만 동작합니다. 설치 역시 오프라인 USB 키트 1개로 진행할 수 있습니다.",
  },
  {
    q: "사원 PC를 유휴 워커로 연결하면 업무 중에 컴퓨터가 느려지거나 시끄럽지 않나요?",
    a: "5중 오판 차단 가드(키보드/마우스 입력, Zoom·Teams·CAD 등 전문 앱 실행, 전체화면/발표 모드, 노트북 배터리, 온도 상한)가 상시 작동합니다. 유휴 중 색인하다가도 직원이 마우스를 움직이면 0.25초 만에 진행 중인 배치를 즉시 반납하고 다른 유휴 PC로 넘깁니다.",
  },
  {
    q: "기존 NAS나 공유 폴더의 원본 파일을 수정하거나 삭제하나요?",
    a: "전혀 건드리지 않습니다. OfficeNode AI는 사내 NAS와 공유 폴더를 읽기 전용(Read-Only)으로만 참조해 별도 인덱스 DB에만 색인합니다. 원본 파일은 기존 폴더 구조 그대로 안전하게 보존됩니다.",
  },
  {
    q: "직원이 퇴사하거나 부서가 바뀌었을 때 예전 기밀 문서를 다시 볼 수 있나요?",
    a: "불가능합니다. 관리자가 계정을 비활성화하거나 폴더 권한을 변경하면 재임베딩 없이 평균 35.9ms 만에 SQLite·벡터 DB·지식 그래프·원문 열기 4개 채널에서 동시 차단되며 기존 로그인 세션도 즉시 무효화됩니다.",
  },
  {
    q: "한글(HWP/HWPX), 구형 엑셀(.xls), 스캔 PDF, 국내 DRM 문서도 지원하나요?",
    a: "네. HWP 5.0 표 구조 복원, HWPX 중첩표, 엑셀 병합셀 해제, 구형 .doc/.xls/.ppt 격리 변환(99% 성공), 스캔 PDF 3단 OCR/VLM 폭포수 파싱을 기본 탑재했습니다. 국내 4대 DRM(파수·마크애니·소프트캠프·지란지교)은 사전 탐지 및 디스크 평문 저장 0 Byte 인메모리 복호화 게이트웨이 어댑터를 통해 연동합니다.",
  },
  {
    q: "도입 전에 우리 회사 실제 문서로 테스트(파일럿)해 볼 수 있나요?",
    a: "가능합니다. 아래 문의 폼이나 이메일(hyunsung213312@gmail.com)로 회사 규모와 주요 문서 포맷을 남겨 주시면, 현장 시연 또는 소규모 폴더 단위 파일럿 테스트 일정을 바로 안내해 드립니다.",
  },
];
