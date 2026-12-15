export default function Brand() {
  return (
    <a className="brand" href="#home" aria-label="anchaeai 처음으로">
      {/* 처마 지붕 아래 대문 → 중문 → 불 켜진 안채 */}
      <svg width="36" height="36" viewBox="0 0 40 40" aria-hidden="true">
        <rect x="1" y="2" width="38" height="36" rx="12" fill="var(--blue)" />
        <path d="M4.5 12Q11 13 14 7.5H26Q29 13 35.5 12Q31 16 27 16H13Q9 16 4.5 12Z" fill="var(--paper)" />
        <path d="M8.5 32V19.5H31.5V32M14 32V24H26V32" fill="none" stroke="var(--paper)" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="17.5" y="27" width="5" height="6.4" rx="1" fill="#e9a93c" />
      </svg>
      <span>anchae<em>ai</em></span>
    </a>
  );
}
