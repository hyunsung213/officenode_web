import { DESKS, MEETING_SEATS, NODES, PEOPLE } from "./officeWalkers";
import styles from "./HanokStory.module.css";

/* 하나의 좌표계(가로 1000)에 한옥 정면도(지면선 y=880 위)와 ㅁ자 평면도(y 40~880)를 함께 그린다.
   스크롤 엔진이 지면선을 축으로 정면도를 접고 평면도를 펼쳐 카메라가 위로 넘어가는 듯 보이게 한다. */

const C = {
  ink: "#1d1e21", ink2: "#2b2d31",
  tile: "#383a40", tileHi: "#50535a", tileLo: "#25272b",
  wood: "#7a4e2d", woodDark: "#5a3920", woodLight: "#a87a52", pillar: "#8a5a36",
  plaster: "#f3ede1", floor: "#f3e8d0", stone: "#d8cdb8", stoneDark: "#b9ac94",
  pine: "#3d5a40", pineDark: "#2b4230", pineLight: "#5d7b5c",
  vermilion: "#b8432c", indigo: "#2f4a8a",
};

const GROUND = 880;
const PILLARS = [170, 290, 400, 600, 710, 830];

// 처마선: 가운데는 수평, 양 끝(x=62, 938)으로 갈수록 들려 올라가는 앙곡
const eaveY = (x: number) => {
  const d = Math.abs(x - 500);
  return d <= 200 ? 596 : 596 - 36 * Math.pow((d - 200) / 238, 2.2);
};
const range = (from: number, to: number, step: number) => {
  const out: number[] = [];
  for (let v = from; v <= to + 0.001; v += step) out.push(Math.round(v * 10) / 10);
  return out;
};
const eaveLine = (from: number, to: number, off = 0) =>
  (from < to ? range(from, to, 8) : range(to, from, 8).reverse()).map((x) => `${x} ${(eaveY(x) + off).toFixed(1)}`).join("L");
const topX = (x: number) => 300 + ((x - 62) / 876) * 400;

const ROOF_FACE = `M300 482H700C770 508 870 548 938 560L${eaveLine(938, 62)}C130 548 230 508 300 482Z`;
const EAVE_BAND = `M${eaveLine(62, 938)}L${eaveLine(938, 62, 10)}Z`;
const SOFFIT = `M${eaveLine(104, 896, 9)}L896 630L104 630Z`;
const TILE_X = range(68, 932, 12);
const COURSES = [1, 2, 3, 4, 5, 6].map((k) =>
  range(62, 938, 16).map((x) => {
    const t = k / 7;
    return `${(x + (topX(x) - x) * t).toFixed(1)} ${(eaveY(x) + (482 - eaveY(x)) * t).toFixed(1)}`;
  }).join("L"),
);

/* ── 평면도 벽체 (문 자리는 비워 둔다) ── */
const WALLS = [
  "M130 110H870V800H540M460 800H130V110",
  "M130 320H326M364 320H370M630 320H636M674 320H870M370 110V320M630 110V320",
  "M320 320V380M320 420V535M320 575V640M130 470H320",
  "M680 320V380M680 420V540M680 580V640M680 470H870",
  "M130 640H460V705M460 735V800M540 800V735M540 705V640H870",
].join("");

const SEGMENTS: [number, number, number, number][] = [
  [130, 110, 870, 110], [870, 110, 870, 800], [130, 800, 870, 800], [130, 110, 130, 800],
  [130, 320, 870, 320], [320, 320, 320, 640], [680, 320, 680, 640], [130, 640, 870, 640],
  [370, 110, 370, 320], [630, 110, 630, 320], [460, 640, 460, 800], [540, 640, 540, 800],
  [130, 470, 320, 470], [680, 470, 870, 470],
];
const PILLAR_DOTS = Array.from(
  new Set(
    SEGMENTS.flatMap(([x1, y1, x2, y2]) => {
      const n = Math.max(1, Math.round(Math.hypot(x2 - x1, y2 - y1) / 92));
      return Array.from({ length: n + 1 }, (_, i) => `${Math.round(x1 + ((x2 - x1) * i) / n)},${Math.round(y1 + ((y2 - y1) * i) / n)}`);
    }),
  ),
).map((p) => p.split(",").map(Number));

const DOCS: [number, number, string][] = [
  [212, 654, "HWP"], [303, 658, "XLS"], [398, 652, "PDF"], [638, 654, "HWP"], [733, 658, "PDF"],
  [170, 800, "PDF"], [266, 806, "HWP"], [692, 804, "XLS"], [790, 800, "HWP"],
  [800, 336, "PDF"], [848, 326, "HWP"], [708, 436, "XLS"], [714, 598, "HWP"],
];

const FLOWS = [
  "M846 376C806 300 650 214 548 206",
  "M285 662C300 480 384 268 462 218",
  "M715 662C700 500 616 300 538 226",
  "M244 392C300 300 400 232 456 206",
];

function Door({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  // 띠살문 한 짝: 세로살 + 위·가운데·아래 가로살 묶음
  const bands = [y + 8, y + h * 0.5 - 4, y + h - 16];
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill="#f7f1e4" stroke={C.wood} strokeWidth="3" />
      <rect x={x + 2} y={y + 2} width={w - 4} height={h - 4} fill="url(#hk-lattice)" />
      {bands.map((b) => [0, 4, 8].map((o) => <rect key={b + o} x={x + 1.5} y={b + o} width={w - 3} height="1.6" fill={C.woodLight} />))}
    </g>
  );
}

function Window({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill="#f7f1e4" stroke={C.wood} strokeWidth="3" />
      <path d={range(x + 8, x + w - 4, 8).map((v) => `M${v} ${y}V${y + h}`).join("") + range(y + 8, y + h - 4, 8).map((v) => `M${x} ${v}H${x + w}`).join("")} stroke={C.woodLight} strokeWidth="1.4" />
    </g>
  );
}

function Elevation() {
  return (
    <>
      {/* 먼 산과 해 */}
      <g data-el="far">
        <circle cx="736" cy="446" r="70" fill="#ece0ca" />
        <circle cx="736" cy="446" r="54" fill="#efe5d2" />
        <path d="M-700 640C-480 560-300 606-150 552C10 496 160 560 300 522C430 488 530 532 650 500C790 462 900 520 1040 486C1190 452 1340 520 1700 560V880H-700Z" fill="#e6decf" />
        <path d="M-700 714C-480 652-300 700-120 656C40 616 200 676 360 640C520 606 660 662 820 630C980 598 1120 650 1260 626C1420 600 1560 650 1700 640V880H-700Z" fill="#ddd3c1" />
        {/* 소나무 */}
        <path d="M946 812C942 760 960 704 942 654C928 616 938 574 922 530L931 527C948 572 941 614 955 652C975 704 957 760 969 812Z" fill="#6b4a35" />
        <path d="M948 606C970 594 990 576 1006 552M940 566C916 552 896 542 874 538M934 548C950 528 970 514 990 508" stroke="#6b4a35" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        {[[924, 520, 52, 13], [990, 546, 40, 11], [872, 540, 38, 11], [952, 484, 34, 12], [1004, 506, 26, 9], [906, 580, 30, 9], [968, 600, 26, 8]].map(([cx, cy, rx, ry]) => (
          <g key={cx + "-" + cy}>
            <ellipse cx={cx + 2} cy={cy + 4} rx={rx} ry={ry} fill={C.pineDark} />
            <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={C.pine} />
            <ellipse cx={cx - 5} cy={cy - 4} rx={rx * 0.66} ry={ry * 0.45} fill={C.pineLight} opacity=".6" />
          </g>
        ))}
      </g>

      {/* 마당 지면 */}
      <rect x="-3000" y={GROUND} width="7000" height="1200" fill="#e9dfcb" />
      <rect x="-3000" y={GROUND} width="7000" height="2" fill="#cdbfa6" />
      {[[500, 896, 34], [462, 914, 26], [530, 930, 22]].map(([cx, cy, rx]) => <ellipse key={cy} cx={cx} cy={cy} rx={rx} ry="5" fill="#d6cab3" />)}

      {/* 담장 */}
      {[[18, 150, "M10 812L20 798H150V812Z"], [850, 982, "M990 812L980 798H850V812Z"]].map(([x1, x2, cap]) => (
        <g key={String(x1)}>
          <rect x={x1 as number} y="812" width={(x2 as number) - (x1 as number)} height="68" fill="#dccaa8" />
          {range((x1 as number) + 10, (x2 as number) - 10, 22).map((x, i) => (
            <ellipse key={x} cx={x + (i % 2) * 6} cy={i % 3 === 0 ? 834 : 850} rx="9" ry="6" fill="#c9b48e" />
          ))}
          <rect x={x1 as number} y="862" width={(x2 as number) - (x1 as number)} height="18" fill="#c3ae88" />
          <path d={cap as string} fill={C.tile} />
          <rect x={(x1 as number) + 2} y="796" width={(x2 as number) - (x1 as number) - 4} height="4" fill={C.tileLo} />
          {range((x1 as number) + 6, (x2 as number) - 4, 9).map((x) => <circle key={x} cx={x} cy="810" r="2.6" fill={C.tileHi} />)}
        </g>
      ))}

      {/* 기단과 계단 */}
      <rect x="150" y="836" width="700" height="44" fill={C.stone} />
      <rect x="150" y="836" width="700" height="3" fill="#e8e0cf" />
      <path d={"M150 858H850" + range(175, 825, 50).map((x) => `M${x} 836V858`).join("") + range(200, 800, 50).map((x) => `M${x} 858V880`).join("")} stroke={C.stoneDark} strokeWidth="1.4" />
      <rect x="448" y="856" width="104" height="24" fill="#e0d6c2" stroke={C.stoneDark} strokeWidth="1.2" />
      <rect x="434" y="868" width="132" height="12" fill="#e7dfcd" stroke={C.stoneDark} strokeWidth="1.2" />

      {/* 마루 밑 그늘과 주초 */}
      <rect x="160" y="812" width="680" height="24" fill="#4b3d30" />
      {PILLARS.map((x) => <path key={x} d={`M${x - 13} 836L${x - 9} 822H${x + 9}L${x + 13} 836Z`} fill="#c9bda7" />)}

      {/* 칸마다 벽·창호 */}
      {[[170, 290], [710, 830]].map(([a, b]) => (
        <g key={a}>
          <rect x={a} y="646" width={b - a} height="160" fill={C.plaster} />
          <rect x={a} y="656" width={b - a} height="6" fill={C.wood} />
          <rect x={a} y="748" width={b - a} height="6" fill={C.wood} />
          <Window x={a + 30} y={672} w={b - a - 60} h={64} />
          <rect x={a} y="770" width={b - a} height="36" fill="#d9c3a0" stroke={C.wood} strokeWidth="2.5" />
          <path d={`M${a + (b - a) / 3} 770V806M${a + ((b - a) * 2) / 3} 770V806`} stroke={C.wood} strokeWidth="3" />
        </g>
      ))}
      {[[290, 400], [600, 710]].map(([a, b]) => (
        <g key={a}>
          <rect x={a} y="646" width={b - a} height="160" fill={C.plaster} />
          <path d={range(a + 8, b - 8, 7).map((x) => `M${x} 648V660`).join("")} stroke={C.woodLight} strokeWidth="1.6" />
          <rect x={a} y="660" width={b - a} height="5" fill={C.wood} />
          <Door x={a + 8} y={666} w={(b - a - 18) / 2} h={140} />
          <Door x={a + 10 + (b - a - 18) / 2} y={666} w={(b - a - 18) / 2} h={140} />
        </g>
      ))}
      {/* 대청: 문을 들어 올린 채 열려 있고, 안쪽에 AI PC 불빛 */}
      <rect x="400" y="646" width="200" height="160" fill="url(#hk-interior)" />
      <path d={range(420, 580, 20).map((x) => `M${x} 690V790`).join("") + "M410 712H590M410 760H590"} stroke="#4a4237" strokeWidth="2" />
      <ellipse cx="500" cy="772" rx="96" ry="46" fill="url(#hk-aiGlow)" className={styles.elevGlow} />
      <rect x="478" y="752" width="44" height="28" rx="2" fill="#15171c" />
      <rect x="482" y="756" width="36" height="19" fill="#5d7bd0" />
      <rect x="452" y="782" width="96" height="6" fill={C.woodDark} />
      <path d="M458 788V800M542 788V800" stroke={C.woodDark} strokeWidth="3" />
      {range(406, 560, 49).map((x) => <Window key={x} x={x + 2} y={648} w={44} h={22} />)}
      <rect x="400" y="790" width="200" height="16" fill="#b68457" />
      <path d={range(412, 592, 18).map((x) => `M${x} 790V806`).join("")} stroke="#9a6a42" strokeWidth="1.2" />
      <rect x="160" y="804" width="680" height="10" fill="#946640" />
      <rect x="160" y="804" width="680" height="2" fill="#b98c5f" />

      {/* 기둥과 창방 */}
      {PILLARS.map((x) => <rect key={x} x={x - 8} y="646" width="16" height="178" fill="url(#hk-pillar)" />)}
      <rect x="140" y="628" width="720" height="18" fill={C.wood} />
      <rect x="140" y="628" width="720" height="3" fill={C.woodLight} />

      {/* 지붕: 두 쪽으로 나뉘어 열린다 */}
      <g data-el="roofL">
        <use href="#hk-roof" clipPath="url(#hk-clipL)" />
      </g>
      <g data-el="roofR">
        <use href="#hk-roof" clipPath="url(#hk-clipR)" />
      </g>
    </>
  );
}

function Roof() {
  return (
    <g id="hk-roof">
      <path d={SOFFIT} fill={C.woodDark} />
      {range(110, 890, 12).filter((x) => eaveY(x) + 17 < 626).map((x) => (
        <circle key={x} cx={x} cy={(eaveY(x) + 17).toFixed(1)} r="2.7" fill="#eadfc8" />
      ))}
      {PILLARS.map((x) => <rect key={x} x={x - 13} y="618" width="26" height="12" fill={C.woodDark} />)}
      <path d={ROOF_FACE} fill={C.tile} />
      <g clipPath="url(#hk-clipFace)">
        {TILE_X.map((x) => (
          <g key={x}>
            <path d={`M${x} ${eaveY(x).toFixed(1)}L${topX(x).toFixed(1)} 482`} stroke={C.tileLo} strokeWidth="2.4" />
            <path d={`M${x + 6} ${eaveY(x + 6).toFixed(1)}L${topX(x + 6).toFixed(1)} 482`} stroke={C.tileHi} strokeWidth="3" />
          </g>
        ))}
        {COURSES.map((d) => <path key={d} d={"M" + d} stroke={C.tileLo} strokeWidth="1.2" fill="none" opacity=".45" />)}
      </g>
      <path d={EAVE_BAND} fill={C.tileLo} />
      {range(70, 930, 12).map((x) => (
        <g key={x}>
          <circle cx={x} cy={(eaveY(x) + 5).toFixed(1)} r="4" fill={C.tileHi} />
          <circle cx={x} cy={(eaveY(x) + 5).toFixed(1)} r="1.4" fill={C.tileLo} />
        </g>
      ))}
      <path d="M300 486C230 512 130 552 58 556Q48 554 44 544M700 486C770 512 870 552 942 556Q952 554 956 544" stroke={C.tileLo} strokeWidth="8" strokeLinecap="round" fill="none" />
      <rect x="292" y="466" width="416" height="24" fill={C.tileLo} />
      <rect x="298" y="474" width="404" height="4" fill="#ece5d7" />
      <rect x="298" y="482" width="404" height="1.6" fill="#ece5d7" opacity=".55" />
      <path d="M292 490L280 458Q290 452 300 462V490ZM708 490L720 458Q710 452 700 462V490Z" fill={C.tileLo} />
    </g>
  );
}

function Person({ shirt, hair, x, y, a }: (typeof PEOPLE)[number]) {
  return (
    <g data-person="" transform={`translate(${x} ${y}) rotate(${a})`}>
      <ellipse cx="2" cy="2.5" rx="8" ry="11" fill="#000" opacity=".13" />
      <ellipse rx="6.4" ry="10.5" fill={shirt} />
      <circle cx="1.2" r="5.6" fill={hair} />
    </g>
  );
}

function Plan() {
  const occupied = new Set(PEOPLE.map((p) => p.home));
  return (
    <>
      {/* 담장 안 마당 흙, 기단(ㅁ자), 처마선 */}
      <rect x="48" y="48" width="904" height="824" fill="#eee5d3" />
      <path d="M116 96H884V814H116ZM334 334V626H666V334Z" fill="#ddd3c0" fillRule="evenodd" />
      <rect x="334" y="334" width="332" height="292" fill="url(#hk-gravel)" />

      {/* 방 바닥 */}
      <g>
        <rect x="130" y="110" width="240" height="210" fill={C.floor} />
        <rect x="370" y="110" width="260" height="210" fill="url(#hk-maru)" />
        <rect x="630" y="110" width="240" height="210" fill={C.floor} />
        <rect x="130" y="320" width="190" height="150" fill={C.floor} />
        <rect x="130" y="470" width="190" height="170" fill="url(#hk-maru)" />
        <rect x="680" y="320" width="190" height="150" fill="#ebe3d3" />
        <rect x="680" y="470" width="190" height="170" fill={C.floor} />
        <rect x="130" y="640" width="330" height="160" fill={C.floor} />
        <rect x="540" y="640" width="330" height="160" fill={C.floor} />
        <rect x="460" y="640" width="80" height="160" fill="#e2d9c6" />
      </g>

      {/* 상태별 강조 구역 */}
      <rect className={styles.zDesks} x="130" y="640" width="330" height="160" />
      <rect className={styles.zDesks} x="540" y="640" width="330" height="160" />
      <rect className={styles.zDesks} x="680" y="470" width="190" height="170" />
      <rect className={styles.zNas} x="680" y="320" width="190" height="150" />
      <rect className={styles.zAnchae} x="130" y="110" width="740" height="210" />
      <rect className={styles.zExec} x="130" y="320" width="190" height="150" />

      {/* 마당: 소나무, 평상, 디딤돌 */}
      {range(360, 600, 34).map((y, i) => <ellipse key={y} cx={500 + (i % 2 ? 5 : -5)} cy={y} rx="15" ry="10" fill="#d3c7b0" stroke="#c2b59c" />)}
      <ellipse cx="402" cy="402" rx="46" ry="42" fill="#000" opacity=".08" />
      {[[392, 392, 40, C.pineDark], [372, 380, 22, C.pine], [408, 372, 20, C.pine], [412, 404, 22, C.pine], [380, 408, 18, C.pine], [384, 374, 10, C.pineLight], [410, 388, 9, C.pineLight], [398, 410, 8, C.pineLight]].map(([cx, cy, r, f]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} fill={f as string} />
      ))}
      <rect x="552" y="388" width="76" height="46" fill="#c49a6c" stroke={C.wood} strokeWidth="2" />
      <path d={range(562, 620, 9.5).map((x) => `M${x} 388V434`).join("")} stroke="#a47a4e" strokeWidth="1.2" />

      {/* 안채 · 대청: 늘 켜 둔 AI PC */}
      <circle cx="500" cy="208" r="74" fill="url(#hk-aiGlowPlan)" className={styles.aiGlow} />
      <rect x="452" y="190" width="96" height="40" rx="3" fill={C.pillar} stroke={C.woodDark} strokeWidth="1.5" />
      <rect x="474" y="194" width="44" height="7" rx="1.5" fill={C.ink2} />
      <rect x="477" y="200" width="38" height="2.4" fill="#6f8ad6" />
      <rect x="484" y="210" width="24" height="7" rx="1" fill="#efe8da" />
      <rect x="526" y="196" width="16" height="26" rx="2" fill={C.ink2} />
      <circle cx="534" cy="203" r="2.2" fill="#8fa6f0" className={styles.led} />
      {/* 안방·건넌방 가구 */}
      <rect x="150" y="128" width="70" height="24" fill={C.pillar} stroke={C.woodDark} />
      <circle cx="172" cy="140" r="2" fill="#d9b25c" /><circle cx="198" cy="140" r="2" fill="#d9b25c" />
      <rect x="780" y="128" width="72" height="22" fill={C.pillar} stroke={C.woodDark} />
      <path d="M150 300l14-14 14 14 14-14 14 14" stroke={C.woodLight} strokeWidth="3" fill="none" />

      {/* 임원실 */}
      <rect x="140" y="332" width="14" height="124" fill={C.woodDark} />
      <path d={range(340, 448, 12).map((y) => `M142 ${y}H152`).join("")} stroke="#c9a77f" strokeWidth="5" />
      <rect x="183" y="382" width="84" height="36" rx="2" fill={C.pillar} stroke={C.woodDark} strokeWidth="1.5" />
      <rect x="208" y="384" width="34" height="6" rx="1.5" fill={C.ink2} />
      <rect x="211" y="389" width="28" height="2" fill="#6f8ad6" />
      <rect x="214" y="348" width="22" height="18" rx="5" fill="#4b4f57" />

      {/* 회의실 */}
      <rect x="160" y="533" width="110" height="44" rx="8" fill="#c9a77f" stroke={C.wood} strokeWidth="1.5" />
      {MEETING_SEATS.map((s) => <rect key={s} x={NODES[s][0] - 8} y={NODES[s][1] - 7} width="16" height="14" rx="4" fill="#80848c" />)}

      {/* 문서고: NAS와 문서함 */}
      <rect x="836" y="338" width="30" height="88" rx="2" fill={C.ink2} />
      {[352, 368, 384, 400, 416].map((y, i) => (
        <g key={y}>
          <rect x="840" y={y - 5} width="22" height="10" fill="#3a3d44" />
          <circle cx="857" cy={y} r="1.8" fill={i % 2 ? "#e0b13b" : "#6fd08c"} className={styles.led} style={{ animationDelay: i * 0.37 + "s" }} />
        </g>
      ))}
      {[700, 736, 772].map((x) => (
        <g key={x}>
          <rect x={x} y="330" width="32" height="22" fill="#b79a74" stroke={C.wood} />
          <path d={`M${x + 8} 330V352M${x + 16} 330V352M${x + 24} 330V352`} stroke={C.wood} />
        </g>
      ))}
      <text className={styles.tag} x="851" y="442" textAnchor="middle">NAS</text>

      {/* 책상들 */}
      {DESKS.map(({ seat, x, y, monitor }) => (
        <g key={seat} data-desk={seat} data-on={occupied.has(seat)} className={styles.desk}>
          <rect x={NODES[seat][0] - 8} y={NODES[seat][1] - 7} width="16" height="14" rx="4" fill="#80848c" />
          <rect x={x - 30} y={y - 12} width="60" height="24" rx="2" fill="#c9a77f" stroke={C.wood} strokeWidth="1.2" />
          <rect x={x - 13} y={y + monitor * 7 - 2.5} width="26" height="5" rx="1" fill={C.ink2} />
          <rect className={styles.screen} x={x - 11} y={y + monitor * 7 - (monitor > 0 ? 2.5 : 0.2)} width="22" height="2.6" />
          <rect x={x - 8} y={y - monitor * 3 - 2.5} width="16" height="5" rx="1" fill="#efe8da" />
        </g>
      ))}

      {/* 벽, 기둥, 문 */}
      <path d={WALLS} stroke={C.ink2} strokeWidth="5" fill="none" />
      <path d="M370 320H630" stroke={C.woodLight} strokeWidth="2" strokeDasharray="10 4" />
      <path d="M326 320H364M636 320H674M680 380V420M680 540V580M320 535V575M460 705V735M540 705V735" stroke={C.woodLight} strokeWidth="1.5" />
      {PILLAR_DOTS.map(([x, y]) => <rect key={`${x}-${y}`} x={x - 5.5} y={y - 5.5} width="11" height="11" fill={C.woodDark} />)}
      <path d="M104 84H896V826H104ZM346 346V614H654V346Z" stroke={C.wood} strokeWidth="1.5" strokeDasharray="9 7" fill="none" opacity=".45" />
      {/* 임원실 문: 권한 단계에서 닫힌다 */}
      <g className={styles.execDoors}>
        <rect className={styles.doorA} x="317" y="380" width="6" height="21" fill={C.wood} />
        <rect className={styles.doorB} x="317" y="399" width="6" height="21" fill={C.wood} />
      </g>

      {/* 담장과 대문 */}
      <path d="M470 872H48V48H952V872H530" stroke="#c9b48f" strokeWidth="22" fill="none" />
      <path d="M470 872H48V48H952V872H530" stroke={C.tile} strokeWidth="14" fill="none" />
      <path d="M470 872H48V48H952V872H530" stroke={C.tileHi} strokeWidth="14" strokeDasharray="2 4.6" fill="none" />
      <path d="M470 872H48V48H952V872H530" stroke={C.tileLo} strokeWidth="2.4" fill="none" />
      <path className={styles.wallGlow} d="M470 872H48V48H952V872H530" pathLength="100" />
      <rect x="456" y="856" width="88" height="32" fill={C.tile} />
      <path d={range(460, 540, 5).map((x) => `M${x} 857V887`).join("")} stroke={C.tileHi} strokeWidth="2" />
      <rect x="456" y="870" width="88" height="4" fill={C.tileLo} />

      {/* 라벨 */}
      <g className={styles.labels}>
        <text x="500" y="146" textAnchor="middle"><tspan className={styles.labelKo}>안채</tspan><tspan dx="8">AI PC</tspan></text>
        <text x="225" y="458" textAnchor="middle"><tspan className={styles.labelKo}>사랑채</tspan><tspan dx="6">임원실</tspan></text>
        <text x="225" y="626" textAnchor="middle">회의실</text>
        <text x="760" y="460" textAnchor="middle"><tspan className={styles.labelKo}>곳간</tspan><tspan dx="6">문서고</tspan></text>
        <text x="775" y="500" textAnchor="middle">업무실</text>
        <text x="295" y="842" textAnchor="middle"><tspan className={styles.labelKo}>행랑채</tspan><tspan dx="6">업무 공간</tspan></text>
        <text x="705" y="842" textAnchor="middle"><tspan className={styles.labelKo}>행랑채</tspan><tspan dx="6">업무 공간</tspan></text>
        <text x="610" y="600" textAnchor="middle" className={styles.labelKo}>마당</text>
        <text x="500" y="912" textAnchor="middle" className={styles.labelKo}>대문</text>
        <text x="130" y="30" textAnchor="middle" className={styles.labelKo}>담장</text>
      </g>

      {/* 1단계: 흩어진 문서 + 막힌 외부 AI */}
      <g className={styles.docs}>
        {DOCS.map(([x, y, kind], i) => (
          <g key={i} transform={`translate(${x} ${y}) scale(1.45)`}>
            <g className={styles.doc} style={{ animationDelay: (i % 5) * -0.6 + "s" }}>
              <path d="M-8-10H4L9-5V10H-8Z" fill="#fffdf8" stroke={C.wood} strokeWidth="1.3" />
              <path d="M4-10V-5H9" fill="none" stroke={C.wood} strokeWidth="1.1" />
              <rect x="-8" y="1" width="17" height="6" fill={kind === "HWP" ? C.indigo : kind === "XLS" ? "#3d6b4f" : C.vermilion} />
              <text x="0.5" y="6.1" textAnchor="middle" className={styles.docKind}>{kind}</text>
            </g>
          </g>
        ))}
      </g>
      <g className={styles.cloud}>
        <path d="M846 372L952 300" stroke={C.vermilion} strokeWidth="2.5" strokeDasharray="6 6" />
        <path d="M968 290L1022 254" stroke="#9c958a" strokeWidth="2" strokeDasharray="3 7" />
        <path d="M1028 262a24 24 0 0 1 8-46 32 32 0 0 1 60-6 22 22 0 0 1 26 30 18 18 0 0 1-6 22Z" fill="#fbf8f2" stroke="#8d877c" strokeWidth="2.5" />
        <text x="1074" y="248" textAnchor="middle" className={styles.cloudText}>외부 AI</text>
        <circle cx="952" cy="300" r="15" fill={C.vermilion} />
        <path d="M945 293l14 14M959 293l-14 14" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* 2단계: 문서가 안채로 모인다 */}
      <g className={styles.flows}>
        {FLOWS.map((d) => <path key={d} d={d} className={styles.flowBase} />)}
        {FLOWS.map((d) => <path key={d} d={d} className={styles.flow} />)}
      </g>

      {/* 3단계: 질문이 안채에 갔다가 허락된 문서만 들고 돌아온다 */}
      <g className={styles.ask}>
        <path data-el="askPath" d="M285 680C290 520 400 300 486 224" className={styles.askPath} />
        <g className={styles.lock} transform="translate(320 400)">
          <g className={styles.lockIcon}>
            <circle r="17" fill={C.vermilion} />
            <path d="M-5.5-2v-4a5.5 5.5 0 0 1 11 0v4" stroke="#fff" strokeWidth="2.6" fill="none" />
            <rect x="-8" y="-2.5" width="16" height="12" rx="2" fill="#fff" />
          </g>
        </g>
        <g data-el="packet" transform="translate(285 680)">
          <g data-el="packetQ">
            <circle r="11" fill={C.indigo} stroke="#fff" strokeWidth="2.5" />
            <text y="4.6" textAnchor="middle" className={styles.packetText}>?</text>
          </g>
          <g data-el="packetA" visibility="hidden">
            <path d="M-9-11H4L10-5V11H-9Z" fill="#fff" stroke={C.indigo} strokeWidth="2.2" />
            <path d="M-4 1l3 3 6-7" stroke="#3d6b4f" strokeWidth="2.6" fill="none" strokeLinecap="round" />
          </g>
        </g>
      </g>

      <g>
        {PEOPLE.map((p) => <Person key={p.home} {...p} />)}
      </g>
    </>
  );
}

export default function HanokScene() {
  return (
    <>
      <defs>
        <linearGradient id="hk-pillar" x1="0" x2="1">
          <stop offset="0" stopColor="#6e4527" />
          <stop offset=".35" stopColor="#a87a52" />
          <stop offset="1" stopColor="#7a4e2d" />
        </linearGradient>
        <linearGradient id="hk-interior" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1f2024" />
          <stop offset="1" stopColor="#35322d" />
        </linearGradient>
        <radialGradient id="hk-aiGlow">
          <stop offset="0" stopColor="#8fa6f0" stopOpacity=".75" />
          <stop offset=".5" stopColor="#5d7bd0" stopOpacity=".25" />
          <stop offset="1" stopColor="#5d7bd0" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="hk-aiGlowPlan">
          <stop offset="0" stopColor="#b8432c" stopOpacity=".28" />
          <stop offset=".6" stopColor="#b8432c" stopOpacity=".1" />
          <stop offset="1" stopColor="#b8432c" stopOpacity="0" />
        </radialGradient>
        <pattern id="hk-lattice" width="5.5" height="10" patternUnits="userSpaceOnUse">
          <rect x="2.2" width="1.2" height="10" fill="#c29a70" />
        </pattern>
        <pattern id="hk-maru" width="52" height="26" patternUnits="userSpaceOnUse">
          <rect width="52" height="26" fill="#dcc39d" />
          <path d="M0 .5H52M.5 0V26M26 0V26M0 13H26M26 6.5H52M26 19.5H52" stroke="#c4a67c" strokeWidth="1" />
        </pattern>
        <pattern id="hk-gravel" width="18" height="18" patternUnits="userSpaceOnUse">
          <rect width="18" height="18" fill="#ebe1cc" />
          <circle cx="4" cy="5" r="1" fill="#d5c8ae" />
          <circle cx="13" cy="12" r="1.1" fill="#d5c8ae" />
        </pattern>
        <pattern id="hk-grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" stroke="#7a4e2d" strokeOpacity=".09" strokeWidth="1" />
        </pattern>
        <pattern id="hk-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="3" height="10" fill="#b8432c" fillOpacity=".28" />
        </pattern>
        <clipPath id="hk-clipFace"><path d={ROOF_FACE} /></clipPath>
        <clipPath id="hk-clipL"><rect x="-200" y="300" width="700.8" height="400" /></clipPath>
        <clipPath id="hk-clipR"><rect x="499.2" y="300" width="700" height="400" /></clipPath>
        <Roof />
      </defs>
      <rect x="-3000" y="-3000" width="7000" height="7000" fill="url(#hk-grid)" />
      <g data-el="plan" opacity="0" transform={`matrix(1 0 0 0.001 0 ${GROUND * 0.999})`}>
        <Plan />
      </g>
      <g data-el="elev">
        <Elevation />
      </g>
    </>
  );
}
