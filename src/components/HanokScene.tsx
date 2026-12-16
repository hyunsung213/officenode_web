import { DESKS, MEETING_SEATS, NAS, NODES, PEOPLE, ringAt } from "./officeWalkers";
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

/* ── 평면도: 현대식 사무실 (발자국과 벽 위치는 한옥 그대로, 문 자리는 비워 둔다) ── */
const WALLS = [
  "M130 110H870V800H540M460 800H130V110",
  "M130 320H326M364 320H440M560 320H636M674 320H870M370 110V320M630 110V320",
  "M320 320V380M320 420V535M320 575V640M130 470H320",
  "M680 320V380M680 420V540M680 580V640M680 470H870",
  "M130 640H460V705M460 735V800M540 800V735M540 705V640H870",
].join("");
const BOUNDARY = "M470 872H60Q48 872 48 860V60Q48 48 60 48H940Q952 48 952 60V860Q952 872 940 872H530";

const P = {
  ground: "#ffffff", floor: "#ffffff", wall: "#27272a", furniture: "#ececec", edge: "#d4d4d4",
  lawn: "#e2ebdf", tree: "#c6d8c0", treeDark: "#afc8a8", label: "#8a8a8a", accent: "#2f5bea",
};

const DOCS: [number, number, string][] = [
  [212, 654, "HWP"], [303, 658, "XLS"], [398, 652, "PDF"], [638, 654, "HWP"], [733, 658, "PDF"],
  [170, 800, "PDF"], [266, 806, "HWP"], [692, 804, "XLS"], [790, 800, "HWP"],
  [400, 160, "PDF"], [600, 150, "HWP"], [252, 262, "XLS"], [748, 262, "PDF"], [714, 598, "HWP"],
];

// NAS → 각 PC로 문서 묶음이 흘러가는 선 (그 PC가 유휴일 때만 보인다)
const feedPath = ([x, y]: [number, number]) => {
  const [nx, ny] = NAS;
  const mx = (nx + x) / 2 + (x < nx ? -40 : 40);
  const my = (ny + y) / 2 - 30;
  return `M${nx} ${ny}Q${mx.toFixed(0)} ${my.toFixed(0)} ${x} ${y}`;
};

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
        <path d="M-3000 640H-700C-480 560-300 606-150 552C10 496 160 560 300 522C430 488 530 532 650 500C790 462 900 520 1040 486C1190 452 1340 520 1700 560H4000V880H-3000Z" fill="#e6decf" />
        <path d="M-3000 714H-700C-480 652-300 700-120 656C40 616 200 676 360 640C520 606 660 662 820 630C980 598 1120 650 1260 626C1420 600 1560 650 1700 640H4000V880H-3000Z" fill="#ddd3c1" />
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
      {/* 대청: 문을 들어 올린 채 열려 있고, 안쪽엔 평범한 사무실 PC들 — 자리 빈 두 대가 켜져 일한다 */}
      <rect x="400" y="646" width="200" height="160" fill="url(#hk-interior)" />
      <path d={range(420, 580, 20).map((x) => `M${x} 690V790`).join("") + "M410 712H590M410 760H590"} stroke="#4a4237" strokeWidth="2" />
      <ellipse cx="500" cy="770" rx="104" ry="44" fill="url(#hk-glow)" className={styles.elevGlow} />
      {[436, 480, 524].map((x, i) => (
        <g key={x}>
          <rect x={x} y="752" width="40" height="27" rx="2" fill="#15171c" />
          <rect x={x + 3} y="755" width="34" height="19" fill={i === 1 ? "#6b7280" : "#4f78ff"} />
        </g>
      ))}
      <rect x="424" y="781" width="152" height="6" fill={C.woodDark} />
      <path d="M430 787V800M570 787V800" stroke={C.woodDark} strokeWidth="3" />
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
      <ellipse cx="2" cy="2.5" rx="8" ry="11" fill="#000" opacity=".1" />
      <ellipse rx="6.4" ry="10.5" fill={shirt} />
      <circle cx="1.2" r="5.6" fill={hair} />
    </g>
  );
}

function Label({ x, y, children, anchor = "middle" }: { x: number; y: number; children: string; anchor?: "middle" | "start" }) {
  return <text x={x} y={y} textAnchor={anchor} className={styles.label}>{children}</text>;
}

function Plan() {
  return (
    <>
      {/* 제품 창 본문의 흰 바탕 (평면도와 함께 나타난다) */}
      <rect x="-3000" y="-3000" width="7000" height="7000" fill="#fff" />
      {/* 대지, 건물 바닥, 정원 */}
      <rect x="48" y="48" width="904" height="824" rx="12" fill={P.ground} />
      <rect x="130" y="110" width="740" height="690" fill={P.floor} />
      <rect x="460" y="640" width="80" height="160" fill="#f6f6f6" />
      <rect x="320" y="320" width="360" height="320" fill="#f7f7f7" />
      <rect x="364" y="364" width="272" height="232" rx="10" fill={P.lawn} />
      <rect x="490" y="364" width="20" height="232" fill="#f7f7f7" />
      {[[400, 398, 30], [604, 574, 22], [394, 566, 18]].map(([cx, cy, r]) => (
        <g key={cx}>
          <circle cx={cx} cy={cy} r={r} fill={P.tree} />
          <circle cx={cx - r * 0.25} cy={cy - r * 0.25} r={r * 0.55} fill={P.treeDark} opacity=".55" />
        </g>
      ))}
      <rect x="562" y="424" width="56" height="12" rx="6" fill={P.edge} />
      <rect x="404" y="448" width="12" height="44" rx="6" fill={P.edge} />

      {/* 상태별 강조 구역 */}
      <rect className={styles.zDesks} x="130" y="640" width="330" height="160" />
      <rect className={styles.zDesks} x="540" y="640" width="330" height="160" />
      <rect className={styles.zDesks} x="680" y="470" width="190" height="170" />
      <rect className={styles.zNas} x="130" y="110" width="740" height="210" />
      <rect className={styles.zExec} x="130" y="320" width="190" height="150" />

      {/* 가장 안쪽: 문서 보관 (NAS + 공유 폴더) */}
      <circle cx={NAS[0]} cy={NAS[1] - 40} r="80" fill="url(#hk-nasGlow)" className={styles.nasGlow} />
      {[456, 500, 544].map((x, i) => (
        <g key={x}>
          <rect x={x - 17} y="150" width="34" height="74" rx="4" fill={P.wall} />
          {[164, 180, 196, 212].map((y, k) => (
            <g key={y}>
              <rect x={x - 12} y={y - 4} width="24" height="8" rx="1.5" fill="#3f3f46" />
              <circle cx={x + 8} cy={y} r="1.8" fill={(i + k) % 3 ? "#4ade80" : "#8ea8ff"} className={styles.led} style={{ animationDelay: (i * 4 + k) * 0.23 + "s" }} />
            </g>
          ))}
        </g>
      ))}
      {[[150, 128], [150, 176], [150, 224], [780, 128], [780, 176], [780, 224]].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <rect x={x} y={y} width="72" height="32" rx="4" fill={P.furniture} stroke={P.edge} />
          <path d={`M${x + 18} ${y + 4}V${y + 28}M${x + 36} ${y + 4}V${y + 28}M${x + 54} ${y + 4}V${y + 28}`} stroke={P.edge} />
        </g>
      ))}

      {/* 임원실 · 회의실 · 라운지 */}
      <rect x="140" y="334" width="16" height="120" rx="3" fill={P.furniture} stroke={P.edge} />
      <rect x="160" y="533" width="110" height="44" rx="10" fill={P.furniture} stroke={P.edge} />
      {MEETING_SEATS.map((s) => <circle key={s} cx={NODES[s][0]} cy={NODES[s][1]} r="7" fill={P.edge} />)}
      <rect x="696" y="330" width="120" height="20" rx="4" fill={P.furniture} stroke={P.edge} />
      <rect x="828" y="330" width="26" height="22" rx="4" fill={P.wall} />
      <circle cx="790" cy="430" r="16" fill={P.furniture} stroke={P.edge} />

      {/* NAS → 유휴 PC 문서 흐름 (유휴일 때만) */}
      <g className={styles.feeds}>
        {DESKS.map((d) => <path key={d.seat} data-feed={d.seat} d={feedPath(ringAt(d))} className={styles.feed} />)}
      </g>

      {/* 책상 = 계산 노드. data-on: 주인이 앉아 있음, data-idle: 자리를 비워 작업 중 */}
      {DESKS.map((d) => {
        const exec = d.seat === "seatX";
        const w = exec ? 84 : 60;
        const h = exec ? 34 : 24;
        const [rx, ry] = ringAt(d);
        return (
          <g key={d.seat} data-desk={d.seat} data-on="true" data-idle="false" className={styles.desk}>
            <circle cx={d.x} cy={d.y} r="32" className={styles.halo} />
            <circle cx={NODES[d.seat][0]} cy={NODES[d.seat][1]} r="7.5" fill={P.edge} />
            <rect x={d.x - w / 2} y={d.y - h / 2} width={w} height={h} rx="4" fill="#f4f4f5" stroke={P.edge} strokeWidth="1.2" />
            <rect x={d.x - 14} y={d.y + d.monitor * (h / 2 - 5) - 2.5} width="28" height="5" rx="1.5" fill={P.wall} />
            <rect className={styles.screen} x={d.x - 12} y={d.y + d.monitor * (h / 2 - 5) - 1} width="24" height="2.4" rx="1" />
            <circle cx={rx} cy={ry} r="7" className={styles.ringTrack} />
            <circle data-ring="" cx={rx} cy={ry} r="7" className={styles.ring} strokeDasharray="0 44" transform={`rotate(-90 ${rx} ${ry})`} />
          </g>
        );
      })}

      {/* 벽과 대지 경계 */}
      <path d={WALLS} stroke={P.wall} strokeWidth="4" fill="none" />
      <g className={styles.execDoors}>
        <rect className={styles.doorA} x="318" y="380" width="4" height="21" fill={P.wall} />
        <rect className={styles.doorB} x="318" y="399" width="4" height="21" fill={P.wall} />
      </g>
      <path d={BOUNDARY} stroke="#d4d4d4" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path className={styles.wallGlow} d={BOUNDARY} pathLength="100" />

      {/* 라벨: 작은 회색 고딕 */}
      <Label x={500} y={300}>문서 보관 · NAS</Label>
      <Label x={186} y={292}>공유 폴더</Label>
      <Label x={816} y={292}>공유 폴더</Label>
      <Label x={225} y={458}>임원실</Label>
      <Label x={225} y={628}>회의실</Label>
      <Label x={775} y={458}>라운지</Label>
      <Label x={775} y={498}>업무 공간</Label>
      <Label x={295} y={832}>업무 공간</Label>
      <Label x={705} y={832}>업무 공간</Label>
      <Label x={500} y={848}>입구</Label>

      {/* 1단계: 흩어진 문서, 막힌 외부 AI와 전용 서버 */}
      <g className={styles.docs}>
        {DOCS.map(([x, y, kind], i) => (
          <g key={i} transform={`translate(${x} ${y}) scale(1.4)`}>
            <g className={styles.doc} style={{ animationDelay: (i % 5) * -0.6 + "s" }}>
              <path d="M-8-10H4L9-5V10H-8Z" fill="#fff" stroke="#a3a3a3" strokeWidth="1.2" />
              <rect x="-8" y="1" width="17" height="6" fill={kind === "HWP" ? P.accent : kind === "XLS" ? "#15803d" : "#b91c1c"} />
              <text x="0.5" y="6.1" textAnchor="middle" className={styles.docKind}>{kind}</text>
            </g>
          </g>
        ))}
      </g>
      <g className={styles.cloud}>
        <path d="M846 372L952 300" stroke="#737373" strokeWidth="2" strokeDasharray="5 6" />
        <path d="M1028 262a24 24 0 0 1 8-46 32 32 0 0 1 60-6 22 22 0 0 1 26 30 18 18 0 0 1-6 22Z" fill="#fff" stroke="#a3a3a3" strokeWidth="2" />
        <text x="1074" y="248" textAnchor="middle" className={styles.outsideText}>외부 AI</text>
        <circle cx="952" cy="300" r="14" fill={P.wall} />
        <path d="M946 294l12 12M958 294l-12 12" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
      </g>
      <g className={styles.server}>
        <rect x="1046" y="540" width="56" height="84" rx="6" fill="#fff" stroke="#a3a3a3" strokeWidth="2" />
        {[560, 580, 600].map((y) => <rect key={y} x="1056" y={y - 5} width="36" height="10" rx="2" fill="#e5e5e5" />)}
        <path d="M1036 640L1112 524" stroke={P.wall} strokeWidth="3" strokeLinecap="round" />
        <text x="1074" y="654" textAnchor="middle" className={styles.outsideText}>전용 AI 서버</text>
      </g>

      {/* 자리로 돌아오면 작업을 다른 유휴 PC로 넘긴다 */}
      {[0, 1, 2].map((k) => (
        <g key={k} data-handoff="" visibility="hidden" className={styles.handoff}>
          <line x1="0" y1="0" x2="0" y2="0" />
          <circle r="4.5" />
        </g>
      ))}

      {/* 3단계: 질문이 유휴 PC에 갔다가 허락된 문서만 들고 돌아온다 */}
      <g className={styles.ask}>
        <path data-el="askPath" d="M285 676Q300 560 400 560" className={styles.askPath} />
        <g className={styles.lock} transform="translate(320 400)">
          <g className={styles.lockIcon}>
            <circle r="15" fill={P.wall} />
            <path d="M-5-2v-3.5a5 5 0 0 1 10 0V-2" stroke="#fff" strokeWidth="2.4" fill="none" />
            <rect x="-7.5" y="-2.5" width="15" height="11" rx="2" fill="#fff" />
          </g>
        </g>
        <g data-el="packet" transform="translate(285 676)">
          <g data-el="packetQ">
            <circle r="11" fill={P.accent} stroke="#fff" strokeWidth="2.5" />
            <text y="4.6" textAnchor="middle" className={styles.packetText}>?</text>
          </g>
          <g data-el="packetA" visibility="hidden">
            <path d="M-9-11H4L10-5V11H-9Z" fill="#fff" stroke={P.accent} strokeWidth="2.2" />
            <path d="M-4 1l3 3 6-7" stroke={P.accent} strokeWidth="2.6" fill="none" strokeLinecap="round" />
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
        <radialGradient id="hk-glow">
          <stop offset="0" stopColor="#7d9bff" stopOpacity=".6" />
          <stop offset=".55" stopColor="#4f78ff" stopOpacity=".18" />
          <stop offset="1" stopColor="#4f78ff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="hk-nasGlow">
          <stop offset="0" stopColor="#2f5bea" stopOpacity=".16" />
          <stop offset="1" stopColor="#2f5bea" stopOpacity="0" />
        </radialGradient>
        <pattern id="hk-lattice" width="5.5" height="10" patternUnits="userSpaceOnUse">
          <rect x="2.2" width="1.2" height="10" fill="#c29a70" />
        </pattern>
        <pattern id="hk-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="2.5" height="10" fill="#27272a" fillOpacity=".14" />
        </pattern>
        <clipPath id="hk-clipFace"><path d={ROOF_FACE} /></clipPath>
        <clipPath id="hk-clipL"><rect x="-200" y="300" width="700.8" height="400" /></clipPath>
        <clipPath id="hk-clipR"><rect x="499.2" y="300" width="700" height="400" /></clipPath>
        <Roof />
      </defs>
      <g data-el="plan" opacity="0" transform={`matrix(1 0 0 0.001 0 ${GROUND * 0.999})`}>
        <Plan />
      </g>
      <g data-el="elev">
        <Elevation />
      </g>
    </>
  );
}
