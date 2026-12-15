/* 평면도 안의 사무실: 사람마다 단순한 상태 기계(앉기 → 걷기 → 머물기 → 귀가)와,
   그 사람의 PC를 계산 노드로 보는 유휴 자원 시뮬레이션.
   - 주인이 앉아 있으면 "사용 중"(중립색)
   - 주인이 자리를 비우면 "유휴" → 강조색으로 켜지고 작업 링이 차오르며 NAS에서 문서가 흘러든다
   - 주인이 돌아오면 진행 중이던 작업을 가장 가까운 다른 유휴 PC로 넘긴다(handoff 선)
   좌표는 HanokScene 평면도 좌표(가로 1000 × 세로 900, 아래쪽이 입구)와 같다. */

type Pt = [number, number];

export const NODES: Record<string, Pt> = {
  // 정원을 도는 동선
  cNW: [342, 342], cN: [500, 342], cNE: [658, 342], cE1: [658, 400], cE2: [658, 560],
  cSE: [658, 618], cS: [500, 618], cSW: [342, 618], cW2: [342, 555], cW1: [342, 400],
  mid: [500, 480], b1: [590, 446], b2: [430, 470],
  // 임원실 · 회의실
  xIn: [296, 400], xBack: [296, 360], seatX: [225, 360], xS: [296, 444], xv: [225, 444],
  mIn: [296, 555], mN: [296, 516], mS: [296, 594],
  m1: [250, 516], m2: [215, 516], m3: [180, 516], m4: [250, 594], m5: [215, 594], m6: [180, 594],
  // 라운지 · 동쪽 업무 공간
  aIn: [706, 400], n1: [812, 396], n2: [752, 372],
  eIn: [706, 560], ea1: [735, 560], ea2: [820, 560], e1: [735, 590], e2: [820, 590],
  // 남쪽 업무 공간과 입구 통로
  pN: [500, 652], pMid: [500, 720], pS: [500, 790], gate: [500, 905],
  w3a: [380, 720], w2a: [285, 720], w1a: [190, 720],
  wn1: [190, 690], wn2: [285, 690], wn3: [380, 690], ws1: [190, 750], ws2: [285, 750],
  e1a: [620, 720], e2a: [715, 720], e3a: [810, 720],
  en1: [620, 690], en2: [715, 690], es2: [715, 750], es3: [810, 750],
};

const EDGES =
  "cNW-cN cN-cNE cNE-cE1 cE1-cE2 cE2-cSE cSE-cS cS-cSW cSW-cW2 cW2-cW1 cW1-cNW cN-mid mid-cS mid-b1 mid-b2 " +
  "cW1-xIn xIn-xBack xBack-seatX xIn-xS xS-xv cW2-mIn mIn-mN mIn-mS mN-m1 m1-m2 m2-m3 mS-m4 m4-m5 m5-m6 " +
  "cE1-aIn aIn-n1 aIn-n2 cE2-eIn eIn-ea1 ea1-ea2 ea1-e1 ea2-e2 " +
  "cS-pN pN-pMid pMid-pS pS-gate pMid-w3a w3a-w2a w2a-w1a w1a-wn1 w1a-ws1 w2a-wn2 w2a-ws2 w3a-wn3 " +
  "pMid-e1a e1a-e2a e2a-e3a e1a-en1 e2a-en2 e2a-es2 e3a-es3";

// 자리와 머무는 곳에서 바라보는 방향(도, 0 = 동쪽, 90 = 남쪽)
const FACE: Record<string, number> = {
  seatX: 90, xv: -90, n1: 0, n2: -90, b1: -90, b2: 200, gate: 90,
  m1: 90, m2: 90, m3: 90, m4: -90, m5: -90, m6: -90, e1: 90, e2: 90,
  wn1: -90, wn2: -90, wn3: -90, ws1: 90, ws2: 90, en1: -90, en2: -90, es2: 90, es3: 90,
};

/** 계산 노드가 되는 PC 12대 (사람마다 자기 자리 1대). monitor: 모니터가 놓인 쪽(-1 북, 1 남) */
export const DESKS = [
  ...[190, 285, 380, 620, 715].map((x, i) => ({ seat: ["wn1", "wn2", "wn3", "en1", "en2"][i], x, y: 662, monitor: -1 })),
  ...[190, 285, 715, 810].map((x, i) => ({ seat: ["ws1", "ws2", "es2", "es3"][i], x, y: 778, monitor: 1 })),
  { seat: "e1", x: 735, y: 618, monitor: 1 },
  { seat: "e2", x: 820, y: 618, monitor: 1 },
  { seat: "seatX", x: 225, y: 398, monitor: 1 },
];
export const MEETING_SEATS = ["m1", "m2", "m3", "m4", "m5", "m6"];
/** 문서가 사는 곳: 가장 안쪽 방의 NAS */
export const NAS: Pt = [500, 236];
/** 작업 링 위치 (책상 오른쪽) */
export const ringAt = (d: (typeof DESKS)[number]): Pt => [d.x + (d.seat === "seatX" ? 50 : 38), d.y];

export const PEOPLE = [
  { home: "seatX", shirt: "#3f3f46", hair: "#a3a3a3" },
  { home: "wn1", shirt: "#64748b" },
  { home: "wn2", shirt: "#0f766e", seated: true }, // 3단계에서 질문하는 품질팀 사원: 자리를 지킨다
  { home: "wn3", shirt: "#a16207" },
  { home: "ws1", shirt: "#9f1239" },
  { home: "ws2", shirt: "#57534e" },
  { home: "en1", shirt: "#4d7c0f" },
  { home: "en2", shirt: "#7c3aed" },
  { home: "es2", shirt: "#334155" },
  { home: "es3", shirt: "#c2410c" },
  { home: "e1", shirt: "#0369a1" },
  { home: "e2", shirt: "#78716c" },
].map((p) => ({ hair: "#262626", ...p, x: NODES[p.home][0], y: NODES[p.home][1], a: FACE[p.home] }));

const adj: Record<string, string[]> = {};
for (const edge of EDGES.split(" ")) {
  const [a, b] = edge.split("-");
  (adj[a] ??= []).push(b);
  (adj[b] ??= []).push(a);
}
const dist = (a: string, b: string) => Math.hypot(NODES[a][0] - NODES[b][0], NODES[a][1] - NODES[b][1]);

// ponytail: O(n²) Dijkstra over ~60 nodes, called a few times a second — a heap only matters past ~1k nodes.
export function route(from: string, to: string): string[] {
  const best: Record<string, number> = { [from]: 0 };
  const prev: Record<string, string> = {};
  const open = new Set([from]);
  while (open.size) {
    let u = "";
    for (const n of open) if (!u || best[n] < best[u]) u = n;
    open.delete(u);
    if (u === to) break;
    for (const v of adj[u]) {
      const d = best[u] + dist(u, v);
      if (d < (best[v] ?? Infinity)) {
        best[v] = d;
        prev[v] = u;
        open.add(v);
      }
    }
  }
  const path = [to];
  while (path[0] !== from) path.unshift(prev[path[0]]);
  return path;
}

const rand = (a: number, b: number) => a + Math.random() * (b - a);
const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];

const SPOTS = {
  lounge: ["n1", "n2"],
  rest: ["b1", "b2"],
  report: ["xv"],
  visit: ["w1a", "w2a", "w3a", "e1a", "e2a", "e3a", "ea1"],
  out: ["gate"], // 외근·퇴근: 입구 밖으로 나갔다가 돌아온다 (여러 명 가능)
};
const STAY = { lounge: [3, 6], rest: [4, 7], report: [3, 5], visit: [3, 5], out: [10, 16] } as const;
const RING = 2 * Math.PI * 7;

type State = "sit" | "walk" | "stay";

export function createOffice(svg: SVGSVGElement, onIdle: (idle: number, total: number) => void) {
  const taken = new Set<string>();
  const handoffs = Array.from(svg.querySelectorAll<SVGGElement>("[data-handoff]")).map((g) => ({
    g,
    line: g.querySelector("line")!,
    dot: g.querySelector("circle")!,
    t: 1,
    from: [0, 0] as Pt,
    to: [0, 0] as Pt,
  }));
  let computeOn = false;
  let lastIdle = -1;

  const people = Array.from(svg.querySelectorAll<SVGGElement>("[data-person]")).map((el, i) => {
    const desk = svg.querySelector<SVGGElement>(`[data-desk="${PEOPLE[i].home}"]`)!;
    const spec = DESKS.find((d) => d.seat === PEOPLE[i].home)!;
    return {
      el,
      ...PEOPLE[i],
      node: PEOPLE[i].home,
      goal: PEOPLE[i].home,
      state: "sit" as State,
      timer: rand(1, 12),
      stay: 4,
      path: [] as Pt[],
      i: 0,
      speed: rand(60, 76),
      face: PEOPLE[i].a,
      meeting: false,
      sway: rand(0, 6),
      dirty: true,
      pc: {
        desk,
        feed: svg.querySelector(`[data-feed="${PEOPLE[i].home}"]`),
        ring: desk.querySelector<SVGCircleElement>("[data-ring]")!,
        at: ringAt(spec),
        progress: 0,
        rate: rand(0.09, 0.16),
        shown: -1,
      },
    };
  });
  type Person = (typeof people)[number];
  let meetingIn = rand(4, 7);

  const away = (p: Person) => !(p.state === "sit" && p.node === p.home);

  function paintPc(p: Person) {
    const idle = away(p);
    p.pc.desk.setAttribute("data-on", String(!idle));
    p.pc.desk.setAttribute("data-idle", String(idle && computeOn));
    p.pc.feed?.setAttribute("data-idle", String(idle && computeOn));
  }

  function drawRing(p: Person) {
    const v = Math.round(p.pc.progress * 100);
    if (v === p.pc.shown) return;
    p.pc.shown = v;
    p.pc.ring.setAttribute("stroke-dasharray", `${((v / 100) * RING).toFixed(1)} ${RING.toFixed(1)}`);
  }

  function handOff(from: Person) {
    if (!computeOn || from.pc.progress < 0.08) return;
    let best: Person | null = null;
    let bestD = Infinity;
    for (const q of people) {
      if (q === from || !away(q)) continue;
      const d = Math.hypot(q.pc.at[0] - from.pc.at[0], q.pc.at[1] - from.pc.at[1]);
      if (d < bestD) {
        bestD = d;
        best = q;
      }
    }
    if (!best) return;
    best.pc.progress = Math.max(best.pc.progress, from.pc.progress);
    from.pc.progress = 0;
    drawRing(from);
    const slot = handoffs.find((h) => h.t >= 1) ?? handoffs[0];
    if (!slot) return;
    slot.from = from.pc.at;
    slot.to = best.pc.at;
    slot.t = 0;
    slot.line.setAttribute("x1", String(slot.from[0]));
    slot.line.setAttribute("y1", String(slot.from[1]));
    slot.line.setAttribute("x2", String(slot.to[0]));
    slot.line.setAttribute("y2", String(slot.to[1]));
    slot.g.setAttribute("visibility", "visible");
  }

  function send(p: Person, goal: string, meeting = false) {
    const leavingHome = p.node === p.home && p.state === "sit";
    if (p.node !== p.home) taken.delete(p.node);
    if (p.node === "gate") p.el.setAttribute("visibility", "visible");
    if (goal !== p.home && goal !== "gate") taken.add(goal);
    p.path = route(p.node, goal).slice(1).map((n) => NODES[n]);
    p.i = 0;
    p.goal = goal;
    p.meeting = meeting;
    p.state = "walk";
    if (leavingHome) paintPc(p);
  }

  function decide(p: Person) {
    if (p.node !== p.home) return send(p, p.home);
    if ("seated" in p || Math.random() < 0.62) {
      p.timer = rand(7, 14);
      return;
    }
    const kinds: (keyof typeof SPOTS)[] =
      p.home === "seatX" ? ["lounge", "rest", "visit", "out"] : ["lounge", "lounge", "rest", "rest", "report", "visit", "visit", "out"];
    const kind = pick(kinds);
    const free = SPOTS[kind].filter((s) => s === "gate" || !taken.has(s));
    if (!free.length) {
      p.timer = rand(2, 4);
      return;
    }
    p.stay = rand(STAY[kind][0], STAY[kind][1]);
    send(p, pick(free));
  }

  function callMeeting() {
    const seats = MEETING_SEATS.filter((s) => !taken.has(s)).sort(() => Math.random() - 0.5);
    const idle = people.filter((p) => p.state === "sit" && p.node === p.home && !("seated" in p)).sort(() => Math.random() - 0.5);
    const count = Math.min(seats.length, idle.length, 3);
    for (let k = 0; k < count; k++) {
      idle[k].stay = rand(9, 12);
      send(idle[k], seats[k], true);
    }
  }

  function render(p: Person, time: number) {
    const sway = p.state === "walk" ? Math.sin(time * 9 + p.sway) * 6 : 0;
    p.el.setAttribute("transform", `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${(p.a + sway).toFixed(1)})`);
  }

  function tick(dt: number, time: number) {
    meetingIn -= dt;
    if (meetingIn <= 0) {
      callMeeting();
      meetingIn = rand(20, 28);
    }
    let idleCount = 0;
    for (const p of people) {
      if (p.state === "walk") {
        let step = p.speed * dt;
        while (step > 0 && p.i < p.path.length) {
          const [tx, ty] = p.path[p.i];
          const dx = tx - p.x;
          const dy = ty - p.y;
          const d = Math.hypot(dx, dy);
          if (d > 0.01) p.face = (Math.atan2(dy, dx) * 180) / Math.PI;
          if (d <= step) {
            p.x = tx;
            p.y = ty;
            step -= d;
            p.i++;
          } else {
            p.x += (dx / d) * step;
            p.y += (dy / d) * step;
            step = 0;
          }
        }
        if (p.i >= p.path.length) {
          p.node = p.goal;
          p.face = FACE[p.goal] ?? p.face;
          if (p.goal === p.home) {
            p.state = "sit";
            p.timer = rand(9, 16);
            handOff(p);
            paintPc(p);
          } else {
            p.state = "stay";
            p.timer = p.stay;
            if (p.goal === "gate") p.el.setAttribute("visibility", "hidden");
          }
        }
        p.dirty = true;
      } else {
        p.timer -= dt;
        if (p.timer <= 0) decide(p);
      }

      const turn = ((p.face - p.a + 540) % 360) - 180;
      if (Math.abs(turn) > 0.3) {
        p.a += turn * Math.min(1, dt * 9);
        p.dirty = true;
      }
      if (p.dirty) {
        render(p, time);
        p.dirty = p.state === "walk";
      }

      if (away(p)) {
        idleCount++;
        if (computeOn) {
          p.pc.progress += dt * p.pc.rate;
          if (p.pc.progress >= 1) p.pc.progress = 0; // 한 묶음 처리 완료 → 다음 묶음
          drawRing(p);
        }
      }
    }

    for (const h of handoffs) {
      if (h.t >= 1) continue;
      h.t = Math.min(1, h.t + dt / 1.4);
      const k = Math.min(1, h.t / 0.6);
      const len = Math.hypot(h.to[0] - h.from[0], h.to[1] - h.from[1]);
      h.line.setAttribute("stroke-dasharray", `${(len * k).toFixed(1)} ${len.toFixed(1)}`);
      h.dot.setAttribute("cx", (h.from[0] + (h.to[0] - h.from[0]) * k).toFixed(1));
      h.dot.setAttribute("cy", (h.from[1] + (h.to[1] - h.from[1]) * k).toFixed(1));
      h.g.setAttribute("opacity", String(h.t < 0.75 ? 1 : 1 - (h.t - 0.75) / 0.25));
      if (h.t >= 1) h.g.setAttribute("visibility", "hidden");
    }

    if (idleCount !== lastIdle) {
      lastIdle = idleCount;
      onIdle(idleCount, people.length);
    }
  }

  /** 유휴 자원 시뮬레이션 켜기/끄기 (2단계부터 켠다) */
  function setCompute(on: boolean) {
    if (on === computeOn) return;
    computeOn = on;
    for (const p of people) paintPc(p);
    if (!on) for (const h of handoffs) { h.t = 1; h.g.setAttribute("visibility", "hidden"); }
  }

  /** 질문을 맡길 유휴 PC: 기준점에서 가장 가까운 자리 빈 PC (없으면 NAS) */
  function nearestIdle(from: Pt): Pt {
    let best: Pt = NAS;
    let bestD = Infinity;
    for (const p of people) {
      if (!away(p)) continue;
      const d = Math.hypot(p.pc.at[0] - from[0], p.pc.at[1] - from[1]);
      if (d > 60 && d < bestD) {
        bestD = d;
        best = p.pc.at;
      }
    }
    return best;
  }

  /** 동작 줄이기: 걷지 않는 대신 몇 명을 회의실에 앉혀 두어 유휴 PC가 정지 화면으로도 보이게 한다 */
  function settleStatic() {
    ["ws1", "en1", "es2", "e1"].forEach((home, k) => {
      const p = people.find((q) => q.home === home)!;
      const seat = MEETING_SEATS[k];
      p.node = seat;
      p.goal = seat;
      p.state = "stay";
      p.timer = Infinity;
      [p.x, p.y] = NODES[seat];
      p.a = p.face = FACE[seat];
      p.pc.progress = 0.35 + k * 0.15;
      render(p, 0);
      drawRing(p);
      paintPc(p);
    });
    onIdle(4, people.length);
  }

  return { tick, setCompute, nearestIdle, settleStatic };
}
