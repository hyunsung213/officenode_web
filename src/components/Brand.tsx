/* 로고: AnchaeAI의 머리글자 A. 두 획으로 세운 A의 가로획 자리에 강조색 정사각형 하나 —
   글자 가장 안쪽의 공간(안채)을 채운다는 뜻. 지붕·처마 같은 형태는 쓰지 않는다. */
export function LogoMark({ size = 24 }: { size?: number }) {
  return (
    <svg className="logo-mark" width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <path d="M8.5 35L20 5.5L31.5 35" fill="none" stroke="currentColor" strokeWidth="6.6" strokeLinejoin="round" strokeLinecap="round" />
      <rect x="16.2" y="21" width="7.6" height="7.6" rx="1.6" style={{ fill: "var(--accent)" }} />
    </svg>
  );
}

/** 로고타입: 심볼 + "Anchae" 먹색 + "AI" 강조색 */
export function Logotype({ size = 24 }: { size?: number }) {
  return (
    <span className="logotype" style={{ fontSize: size * 0.86 }}>
      <LogoMark size={size} />
      <span>Anchae<span className="logotype-ai">AI</span></span>
    </span>
  );
}

export default function Brand({ href = "#home" }: { href?: string }) {
  return (
    <a className="brand" href={href} aria-label="AnchaeAI 처음으로">
      <Logotype />
    </a>
  );
}
