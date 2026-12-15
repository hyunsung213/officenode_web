/* 로고: 겹겹의 둥근 사각형. 안쪽으로 갈수록 위로 물러나 "가장 안쪽 공간"을 들여다보는 깊이를 만들고,
   가장 안쪽 칸만 강조색으로 채운다. 지붕·처마·문살 같은 전통 요소는 쓰지 않는다. */
export function LogoMark({ size = 26 }: { size?: number }) {
  return (
    <svg className="logo-mark" width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <rect x="3.5" y="3.5" width="33" height="33" rx="10" fill="none" stroke="currentColor" strokeWidth="3" />
      <rect x="10.5" y="8.5" width="19" height="19" rx="5.5" fill="none" stroke="currentColor" strokeWidth="3" />
      <rect x="16" y="12.5" width="8" height="8" rx="2.2" style={{ fill: "var(--accent)" }} />
    </svg>
  );
}

export default function Brand({ href = "#home" }: { href?: string }) {
  return (
    <a className="brand" href={href} aria-label="anchaeai 처음으로">
      <LogoMark />
      <span className="brand-en">anchaeai</span>
    </a>
  );
}
