/* 평면도 안의 사무실 사람들: 길 그래프 + 사람마다 단순한 상태 기계(앉기 → 걷기 → 머물기 → 귀가).
   좌표는 HanokScene의 평면도 좌표(가로 1000 × 세로 900, 아래쪽이 대문)와 같다. */

type Pt = [number, number];

export const NODES: Record<string, Pt> = {
  // 마당을 도는 툇마루 동선
  cNW: [342, 342], cN: [500, 342], cNE: [658, 342], cE1: [658, 400], cE2: [658, 560],
  cSE: [658, 618], cS: [500, 618], cSW: [342, 618], cW2: [342, 555], cW1: [342, 400],
  mid: [500, 480], b1: [590, 446], b2: [446, 470],
  // 사랑채: 임원실 · 회의실
  xIn: [296, 400], xBack: [296, 360], seatX: [225, 360], xS: [296, 444], xv: [225, 444],
  mIn: [296, 555], mN: [296, 516], mS: [296, 594],
  m1: [250, 516], m2: [215, 516], m3: [180, 516], m4: [250, 594], m5: [215, 594], m6: [180, 594],
  // 곳간: 문서고(NAS) · 업무실
  aIn: [706, 400], n1: [812, 396], n2: [752, 372],
  eIn: [706, 560], ea1: [735, 560], ea2: [820, 560], e1: [735, 590], e2: [820, 590],
  // 행랑채: 중문 통로와 양쪽 사무 공간
  pN: [500, 652], pMid: [500, 720],
  w3a: [380, 720], w2a: [285, 720], w1a: [190, 720],
  wn1: [190, 690], wn2: [285, 690], wn3: [380, 690], ws1: [190, 750], ws2: [285, 750], ws3: [380, 750],
  e1a: [620, 720], e2a: [715, 720], e3a: [810, 720],
  en1: [620, 690], en2: [715, 690], en3: [810, 690], es1: [620, 750], es2: [715, 750], es3: [810, 750],
};

const EDGES =
  "cNW-cN cN-cNE cNE-cE1 cE1-cE2 cE2-cSE cSE-cS cS-cSW cSW-cW2 cW2-cW1 cW1-cNW cN-mid mid-cS mid-b1 mid-b2 " +
  "cW1-xIn xIn-xBack xBack-seatX xIn-xS xS-xv cW2-mIn mIn-mN mIn-mS mN-m1 m1-m2 m2-m3 mS-m4 m4-m5 m5-m6 " +
  "cE1-aIn aIn-n1 aIn-n2 cE2-eIn eIn-ea1 ea1-ea2 ea1-e1 ea2-e2 " +
  "cS-pN pN-pMid pMid-w3a w3a-w2a w2a-w1a w1a-wn1 w1a-ws1 w2a-wn2 w2a-ws2 w3a-wn3 w3a-ws3 " +
  "pMid-e1a e1a-e2a e2a-e3a e1a-en1 e1a-es1 e2a-en2 e2a-es2 e3a-en3 e3a-es3";

// 자리와 머무는 곳에서 바라보는 방향(도, 0 = 동쪽, 90 = 남쪽)
const FACE: Record<string, number> = {
  seatX: 90, xv: -90, n1: 0, n2: -90, b1: -90, b2: 200,
  m1: 90, m2: 90, m3: 90, m4: -90, m5: -90, m6: -90, e1: 90, e2: 90,
  wn1: -90, wn2: -90, wn3: -90, ws1: 90, ws2: 90, ws3: 90,
  en1: -90, en2: -90, en3: -90, es1: 90, es2: 90, es3: 90,
};

export const DESKS = [
  ...[190, 285, 380, 620, 715, 810].map((x, i) => ({ seat: (i < 3 ? "wn" : "en") + ((i % 3) + 1), x, y: 662, monitor: -1 })),
  ...[190, 285, 380, 620, 715, 810].map((x, i) => ({ seat: (i < 3 ? "ws" : "es") + ((i % 3) + 1), x, y: 778, monitor: 1 })),
  { seat: "e1", x: 735, y: 618, monitor: 1 },
  { seat: "e2", x: 820, y: 618, monitor: 1 },
];
export const MEETING_SEATS = ["m1", "m2", "m3", "m4", "m5", "m6"];

export const PEOPLE = [
  { home: "seatX", shirt: "#2b2d31", hair: "#a29d93" },
  { home: "wn1", shirt: "#2f4a8a" },
  { home: "wn2", shirt: "#b8432c", seated: true }, // 3단계에서 질문하는 품질팀 사원: 자리를 지킨다
  { home: "wn3", shirt: "#3d6b4f" },
  { home: "ws1", shirt: "#c08a2e" },
  { home: "ws2", shirt: "#6b4a6e" },
  { home: "en1", shirt: "#2f6f6a" },
  { home: "en2", shirt: "#8a5a36" },
  { home: "es2", shirt: "#4f6470" },
  { home: "es3", shirt: "#b0644f" },
  { home: "e1", shirt: "#3b4f86" },
  { home: "e2", shirt: "#a3843a" },
].map((p) => ({ hair: "#2a2622", ...p, x: NODES[p.home][0], y: NODES[p.home][1], a: FACE[p.home] }));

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
  nas: ["n1", "n2"],
  rest: ["b1", "b2"],
  report: ["xv"],
  visit: ["w1a", "w2a", "w3a", "e1a", "e2a", "e3a", "ea1"],
};

type State = "sit" | "walk" | "stay";

export function createOffice(svg: SVGSVGElement) {
  const desks = new Map<string, Element>();
  svg.querySelectorAll("[data-desk]").forEach((el) => desks.set(el.getAttribute("data-desk")!, el));
  const taken = new Set<string>();
  const people = Array.from(svg.querySelectorAll<SVGGElement>("[data-person]")).map((el, i) => ({
    el,
    ...PEOPLE[i],
    node: PEOPLE[i].home,
    goal: PEOPLE[i].home,
    state: "sit" as State,
    timer: rand(1, 7),
    path: [] as Pt[],
    i: 0,
    speed: rand(46, 62),
    face: PEOPLE[i].a,
    meeting: false,
    sway: rand(0, 6),
    dirty: true,
  }));
  type Person = (typeof people)[number];
  let meetingIn = rand(5, 8);

  function send(p: Person, goal: string, meeting = false) {
    if (p.node !== p.home) taken.delete(p.node);
    if (p.node === p.home) desks.get(p.home)?.setAttribute("data-on", "false");
    if (goal !== p.home) taken.add(goal);
    p.path = route(p.node, goal).slice(1).map((n) => NODES[n]);
    p.i = 0;
    p.goal = goal;
    p.meeting = meeting;
    p.state = "walk";
  }

  function decide(p: Person) {
    if (p.node !== p.home) return send(p, p.home);
    if ("seated" in p || Math.random() < 0.4) {
      p.timer = rand(5, 12);
      return;
    }
    const kinds = p.home === "seatX" ? ["nas", "rest", "visit"] : ["nas", "nas", "rest", "rest", "report", "visit", "visit"];
    const free = SPOTS[pick(kinds) as keyof typeof SPOTS].filter((s) => !taken.has(s));
    if (!free.length) {
      p.timer = rand(2, 5);
      return;
    }
    send(p, pick(free));
  }

  function callMeeting() {
    const seats = MEETING_SEATS.filter((s) => !taken.has(s)).sort(() => Math.random() - 0.5);
    const idle = people.filter((p) => p.state === "sit" && p.node === p.home && !("seated" in p)).sort(() => Math.random() - 0.5);
    const count = Math.min(seats.length, idle.length, 3 + Math.round(Math.random()));
    for (let k = 0; k < count; k++) send(idle[k], seats[k], true);
  }

  function tick(dt: number, time: number) {
    meetingIn -= dt;
    if (meetingIn <= 0) {
      callMeeting();
      meetingIn = rand(17, 25);
    }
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
            p.timer = rand(6, 14);
            desks.get(p.home)?.setAttribute("data-on", "true");
          } else {
            p.state = "stay";
            p.timer = p.meeting ? rand(8, 11) : rand(2.5, 5.5);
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
        const sway = p.state === "walk" ? Math.sin(time * 9 + p.sway) * 6 : 0;
        p.el.setAttribute("transform", `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${(p.a + sway).toFixed(1)})`);
        p.dirty = p.state === "walk";
      }
    }
  }

  return { tick };
}
