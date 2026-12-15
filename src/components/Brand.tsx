/* 로고: ㅁ자 한옥 지붕을 위에서 내려다본 모양.
   네 채가 마당을 감싸고, 모서리마다 추녀마루(대각선 틈), 바깥 변은 안으로 휜 처마 곡선.
   가장 안쪽 안채(위쪽 채)만 주칠색 — 이야기 첫 장면에서 열리는 바로 그 지붕. */
export const MARK_PATHS = {
  anchae: "M4.3 3.5Q20 6.1 35.7 3.5L26.2 13H13.8Z",
  wings: "M3.5 4.3Q6.1 20 3.5 35.7L13 26.2V13.8ZM36.5 4.3Q33.9 20 36.5 35.7L27 26.2V13.8ZM4.3 36.5Q20 33.9 35.7 36.5L26.2 27H13.8Z",
  tiles: "M16.6 6.5V12.3M20 6.7V12.3M23.4 6.5V12.3",
};

export function LogoMark({ size = 34 }: { size?: number }) {
  return (
    <svg className="logo-mark" width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <path d={MARK_PATHS.wings} fill="currentColor" />
      <path d={MARK_PATHS.anchae} style={{ fill: "var(--vermilion)" }} />
      <path d={MARK_PATHS.tiles} stroke="#000" strokeOpacity=".22" strokeWidth=".7" />
    </svg>
  );
}

export default function Brand({ href = "#home" }: { href?: string }) {
  return (
    <a className="brand" href={href} aria-label="안채 anchaeai 처음으로">
      <LogoMark />
      <span className="brand-ko">안채</span>
      <span className="brand-en">anchaeai</span>
    </a>
  );
}
