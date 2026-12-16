"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, Check, FileText, LockKeyhole } from "lucide-react";
import { STORY_INTRO, STORY_STEPS } from "@/data/siteData";
import HanokScene from "./HanokScene";
import { LogoMark, Logotype } from "./Brand";
import { createOffice } from "./officeWalkers";
import styles from "./HanokStory.module.css";

type Rect = [number, number, number, number]; // 세계 좌표 x, y, w, h
type Region = [number, number, number, number]; // 무대 비율 x0, y0, x1, y1

const GROUND = 880;
const NARROW = "(max-width: 760px), (max-width: 1000px) and (orientation: portrait)";
const STEP_AT = [0.25, 0.45, 0.63, 0.81]; // 각 단계가 시작되는 진행률
const STEP_CENTER = [0.34, 0.54, 0.72, 0.92];

const INTRO: Rect = [0, 436, 1000, 484];
const INTRO_NARROW: Rect = [110, 440, 780, 462];
const WHOLE: Rect = [24, 24, 1112, 892];
const OFFICE: Rect = [24, 24, 952, 868];
const ASK: Rect = [60, 110, 700, 690]; // 창(5:4) 안에서 862×690 — 대지 판(892×812) 안에 들어가는 크기
const CAMERA: [number, Rect, "intro" | "plan"][] = [
  [0, INTRO, "intro"], [0.08, INTRO, "intro"],
  [0.27, WHOLE, "plan"], [0.41, WHOLE, "plan"],
  [0.5, OFFICE, "plan"], [0.59, OFFICE, "plan"],
  [0.68, ASK, "plan"], [0.77, ASK, "plan"],
  [0.86, WHOLE, "plan"], [1, WHOLE, "plan"],
];
// 첫 화면에서 한옥 정면이 놓이는 무대 영역(비율). 평면도 영역은 제품 창 본문을 재서 정한다.
const INTRO_REGION: Record<"wide" | "narrow", Region> = {
  wide: [0.02, 0.41, 0.98, 0.95],
  narrow: [-0.06, 0.42, 1.06, 0.89],
};

// 평면도 대지 판(경계선 안쪽). 창 안에 보이는 범위가 이 판의 가장자리를 얇게 걸치지 않도록 카메라를 맞춘다.
const PLATE = [54, 54, 946, 866];
const MARGIN = 40;
// 한 축에서: 판보다 좁게 보이면 판 안에 가두고, 판+여백보다 넓으면 양쪽 여백을 남기고, 그 사이면 가운데 둔다.
function settle(lo: number, size: number, pLo: number, pHi: number) {
  const plate = pHi - pLo;
  if (size <= plate) return Math.min(Math.max(lo, pLo), pHi - size);
  if (size >= plate + 2 * MARGIN) return Math.min(Math.max(lo, pHi + MARGIN - size), pLo - MARGIN);
  return (pLo + pHi - size) / 2;
}

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const mix = <T extends number[]>(a: T, b: T, t: number) => a.map((v, i) => v + (b[i] - v) * t) as T;
const lines = (text: string) => text.split("\n").flatMap((line, i) => (i ? [<br key={i} />, line] : [line]));

function viewBox([fx, fy, fw, fh]: Rect, [x0, y0, x1, y1]: Region, W: number, H: number) {
  const k = Math.min(((x1 - x0) * W) / fw, ((y1 - y0) * H) / fh);
  const vx = fx + fw / 2 - (((x0 + x1) / 2) * W) / k;
  const vy = fy + fh / 2 - (((y0 + y1) / 2) * H) / k;
  return `${vx.toFixed(2)} ${vy.toFixed(2)} ${(W / k).toFixed(2)} ${(H / k).toFixed(2)}`;
}

export default function HanokStory() {
  const root = useRef<HTMLElement>(null);

  function goTo(i: number) {
    const section = root.current;
    if (!section) return;
    const box = section.getBoundingClientRect();
    const span = box.height - (section.firstElementChild as HTMLElement).clientHeight;
    const instant = matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: window.scrollY + box.top + STEP_CENTER[i] * span, behavior: instant ? "instant" : "smooth" });
  }

  useEffect(() => {
    const section = root.current!;
    const stage = section.firstElementChild as HTMLElement;
    const svg = stage.querySelector("svg")!;
    const el = (name: string) => svg.querySelector<SVGGElement>(`[data-el="${name}"]`)!;
    const [plan, elev, far, roofL, roofR, packet, packetQ, packetA] =
      ["plan", "elev", "far", "roofL", "roofR", "packet", "packetQ", "packetA"].map(el);
    const askPath = svg.querySelector<SVGPathElement>('[data-el="askPath"]')!;
    const hudCount = stage.querySelector<HTMLElement>("[data-hud-idle]")!;
    const intro = stage.querySelector<HTMLElement>("[data-intro]")!;
    const articles = Array.from(stage.querySelectorAll<HTMLElement>("article"));
    const body = stage.querySelector<HTMLElement>("[data-window-body]")!;
    const ticks = Array.from(stage.querySelectorAll<HTMLElement>("[data-tick]"));
    const motionQuery = matchMedia("(prefers-reduced-motion: reduce)");
    const narrowQuery = matchMedia(NARROW);
    const office = createOffice(svg, (idle) => {
      hudCount.textContent = String(idle);
    });

    let reduced = motionQuery.matches;
    let layout: "wide" | "narrow" = narrowQuery.matches ? "narrow" : "wide";
    let regions: Record<"intro" | "plan", Region> = { intro: INTRO_REGION[layout], plan: [0.4, 0.1, 0.98, 0.98] };
    let clipTo = [0, 0, 0, 0]; // 제품 창 본문까지 줄어드는 SVG 잘라내기 (top right bottom left)
    let W = stage.clientWidth;
    let H = stage.clientHeight;
    let progress = -1;
    let drawn = -1;
    let step = -1;
    let stepStart = 0;
    let carrying = false;
    let ask: [number, number, number, number, number, number] = [285, 676, 330, 560, 400, 560];
    let askCycle = -1;
    let raf = 0;
    let last = 0;
    let inView = false;

    const target = () => {
      const box = section.getBoundingClientRect();
      const span = box.height - H;
      return span > 0 ? clamp(-box.top / span) : 0;
    };

    function camera(p: number) {
      const intro = layout === "narrow" ? INTRO_NARROW : INTRO;
      if (reduced) return viewBox(p < 0.14 ? intro : WHOLE, regions[p < 0.14 ? "intro" : "plan"], W, H);
      let i = 0;
      while (i < CAMERA.length - 2 && p > CAMERA[i + 1][0]) i++;
      const [p0, f0, r0] = CAMERA[i];
      const [p1, f1, r1] = CAMERA[i + 1];
      const t = smooth(p0, p1, p);
      const frame = mix(f0 === INTRO ? intro : f0, f1, t);
      if (i === 1) {
        // 접히는 정면도와 펼쳐지는 평면도를 함께 감싸도록 카메라 위쪽 경계를 따라 올린다
        const tp = smooth(0.1, 0.25, p);
        const elevTop = tp < 0.7 ? GROUND - (GROUND - INTRO[1]) * Math.cos((tp * Math.PI) / 2) : GROUND;
        const planTop = GROUND - (GROUND - WHOLE[1]) * Math.sin((tp * Math.PI) / 2);
        const bottom = frame[1] + frame[3];
        frame[1] = Math.min(elevTop, planTop);
        frame[3] = bottom - frame[1];
      }
      const region = mix(regions[r0], regions[r1], t);
      if (i >= 2) {
        // 창 본문에 실제로 보이는 세계 범위를 구해 대지 판 기준으로 맞춘다 (왼쪽 회색 띠 같은 잘린 가장자리 방지)
        const rw = (region[2] - region[0]) * W;
        const rh = (region[3] - region[1]) * H;
        const k = Math.min(rw / frame[2], rh / frame[3]);
        const sw = rw / k;
        const sh = rh / k;
        const cx = settle(frame[0] + frame[2] / 2 - sw / 2, sw, PLATE[0], PLATE[2]) + sw / 2;
        const cy = settle(frame[1] + frame[3] / 2 - sh / 2, sh, PLATE[1], PLATE[3]) + sh / 2;
        frame[0] = cx - frame[2] / 2;
        frame[1] = cy - frame[3] / 2;
      }
      return viewBox(frame, region, W, H);
    }

    function draw(p: number) {
      const snap = p > 0.14 ? 1 : 0;
      const introOut = reduced ? snap : smooth(0.015, 0.1, p);
      intro.style.opacity = String(1 - introOut);
      intro.style.transform = `translate3d(0, ${(-introOut * 48).toFixed(1)}px, 0)`;
      intro.style.visibility = introOut > 0.995 ? "hidden" : "";

      // 지붕이 두 쪽으로 들리며 열리고, 지면선을 축으로 정면도가 접히며 평면도가 펼쳐진다
      const rp = reduced ? snap : smooth(0.04, 0.16, p);
      const tp = reduced ? snap : smooth(0.1, 0.25, p);
      const roofOpacity = String(1 - smooth(0.35, 1, rp));
      roofL.setAttribute("transform", `translate(${-240 * rp} ${-180 * rp}) rotate(${-13 * rp} 500 480)`);
      roofR.setAttribute("transform", `translate(${240 * rp} ${-180 * rp}) rotate(${13 * rp} 500 480)`);
      roofL.setAttribute("opacity", roofOpacity);
      roofR.setAttribute("opacity", roofOpacity);
      const fold = Math.max(Math.cos((tp * Math.PI) / 2), 0.001);
      const open = Math.max(Math.sin((tp * Math.PI) / 2), 0.001);
      elev.setAttribute("transform", `matrix(1 0 0 ${fold.toFixed(4)} 0 ${(GROUND * (1 - fold)).toFixed(2)})`);
      elev.setAttribute("opacity", String(1 - smooth(0.2, 0.7, tp)));
      elev.setAttribute("visibility", tp > 0.72 ? "hidden" : "visible");
      far.setAttribute("opacity", String(1 - smooth(0, 0.45, tp)));
      plan.setAttribute("transform", `matrix(1 0 0 ${open.toFixed(4)} 0 ${(GROUND * (1 - open)).toFixed(2)})`);
      plan.setAttribute("opacity", String(smooth(0.05, 0.45, tp)));
      plan.setAttribute("visibility", tp < 0.02 ? "hidden" : "visible");
      svg.setAttribute("viewBox", camera(p));
      // 평면도가 제품 창 본문에 내려앉으면 SVG를 그 본문 밖으로는 그리지 않는다 (정면도 잔상도 함께 차단)
      const c = reduced ? snap : smooth(0.08, 0.27, p);
      svg.style.clipPath = c <= 0 ? "none" : `inset(${clipTo.map((v) => (v * c).toFixed(1) + "px").join(" ")} round 0 0 ${(15 * c).toFixed(1)}px ${(15 * c).toFixed(1)}px)`;

      const next = STEP_AT.filter((at) => p >= at).length;
      if (next !== step) {
        step = next;
        stepStart = performance.now();
        askCycle = -1;
        stage.dataset.step = String(step);
        office.setCompute(step >= 2); // 유휴 자원 활용은 2단계부터 켠다
        articles.forEach((a, i) => a.setAttribute("data-active", String(i + 1 === step)));
        ticks.forEach((t, i) => {
          t.dataset.state = i + 1 === step ? "now" : i + 1 < step ? "past" : "next";
          if (i + 1 === step) t.setAttribute("aria-current", "step");
          else t.removeAttribute("aria-current");
        });
      }
    }

    // 3단계: 질문(?)이 가장 가까운 유휴 PC로 갔다가 허락된 문서만 들고 돌아온다
    function moveQuestion(now: number) {
      const elapsed = (now - stepStart) / 1000;
      const n = Math.floor(elapsed / 4.6);
      if (n !== askCycle) {
        askCycle = n;
        const [tx, ty] = office.nearestIdle([285, 676]);
        ask = [285, 676, (285 + tx) / 2 + (tx > 285 ? 30 : -30), Math.min(676, ty) - 60, tx, ty];
        askPath.setAttribute("d", `M${ask[0]} ${ask[1]}Q${ask[2].toFixed(0)} ${ask[3].toFixed(0)} ${ask[4]} ${ask[5]}`);
      }
      const cycle = elapsed % 4.6;
      const go = smooth(0, 1.7, cycle);
      const back = smooth(2.3, 4, cycle);
      const u = cycle < 2.3 ? go : 1 - back;
      const [x0, y0, cx, cy, x1, y1] = ask;
      const v = 1 - u;
      const px = v * v * x0 + 2 * v * u * cx + u * u * x1;
      const py = v * v * y0 + 2 * v * u * cy + u * u * y1;
      packet.setAttribute("transform", `translate(${px.toFixed(1)} ${py.toFixed(1)})`);
      const nowCarrying = cycle >= 2.2;
      if (nowCarrying !== carrying) {
        carrying = nowCarrying;
        packetQ.setAttribute("visibility", carrying ? "hidden" : "visible");
        packetA.setAttribute("visibility", carrying ? "visible" : "hidden");
      }
    }

    function frame(now: number) {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 1 / 60;
      last = now;
      const goal = target();
      if (progress < 0 || reduced) progress = goal;
      else {
        progress += (goal - progress) * (1 - Math.exp(-dt * 7));
        if (Math.abs(goal - progress) < 0.0004) progress = goal;
      }
      if (progress !== drawn) {
        draw(progress);
        drawn = progress;
      }
      if (!reduced && progress > 0.2) office.tick(dt, now / 1000);
      if (!reduced && step === 3) moveQuestion(now);
      raf = requestAnimationFrame(frame);
    }

    function run() {
      const should = inView && !document.hidden;
      stage.toggleAttribute("data-idle", !should);
      if (should && !raf) {
        last = 0;
        raf = requestAnimationFrame(frame);
      } else if (!should && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    }

    const redraw = () => {
      reduced = motionQuery.matches;
      layout = narrowQuery.matches ? "narrow" : "wide";
      W = stage.clientWidth;
      H = stage.clientHeight;
      // 첫 화면 한옥은 제목·버튼 아래에서 시작한다 (낮은 화면에서 지붕과 글이 겹치지 않게)
      const end = intro.querySelector<HTMLElement>("[data-hero-end]")!;
      const [x0, y0, x1, y1] = INTRO_REGION[layout];
      const s = stage.getBoundingClientRect();
      const b = body.getBoundingClientRect();
      regions = {
        intro: [x0, Math.max(y0, (end.offsetTop + end.offsetHeight + 20) / H), x1, y1],
        plan: [(b.left - s.left) / W, (b.top - s.top) / H, (b.right - s.left) / W, (b.bottom - s.top) / H],
      };
      clipTo = [b.top - s.top, s.right - b.right, s.bottom - b.bottom, b.left - s.left];
      drawn = -1;
      progress = -1;
      if (!raf) draw(target());
    };
    const resize = new ResizeObserver(redraw);
    resize.observe(stage);
    const seen = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      run();
    });
    seen.observe(section);
    document.addEventListener("visibilitychange", run);
    motionQuery.addEventListener("change", redraw);
    narrowQuery.addEventListener("change", redraw);
    redraw();
    if (reduced) office.settleStatic();
    // 첫 측정이 끝나기 전에는 그림을 숨긴다: 서버가 그린 임시 viewBox(무대 전체 맞춤)로 한옥이 크게 보였다가
    // 줄어드는 일을 막는다. 글꼴이 자리 잡은 뒤(늦어도 1초) 한 번 재고 나서 나타나며, 그 뒤 글꼴이 바뀌어도 다시 재지 않는다.
    let disposed = false;
    Promise.race([document.fonts?.ready, new Promise((done) => setTimeout(done, 1000))]).then(() => {
      if (disposed) return;
      redraw();
      draw(target());
      stage.setAttribute("data-ready", "");
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      resize.disconnect();
      seen.disconnect();
      document.removeEventListener("visibilitychange", run);
      motionQuery.removeEventListener("change", redraw);
      narrowQuery.removeEventListener("change", redraw);
    };
  }, []);

  return (
    <section id="home" ref={root} className={styles.story} aria-labelledby="story-title">
      <div className={styles.stage} data-step="0">
        <svg className={styles.scene} viewBox={INTRO.join(" ")} preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">
          <HanokScene />
        </svg>

        <div className={styles.intro} data-intro>
          <Logotype size={26} />
          <h1 id="story-title" className={styles.heroTitle}>
            <span className={styles.display}>{STORY_INTRO.name}</span>
            <span className={styles.slogan}>{STORY_INTRO.slogan}</span>
          </h1>
          <p className={styles.heroLead}>{lines(STORY_INTRO.lead)}</p>
          <div className={styles.heroCtas} data-hero-end>
            <a className="btn btn-primary btn-lg" href="#contact">도입 문의 <ArrowRight size={17} /></a>
            <a className="btn btn-ghost btn-lg" href="#simulator">직접 체험하기</a>
          </div>
          <p className={styles.hint} aria-hidden="true"><span />{STORY_INTRO.hint}</p>
        </div>

        <div className={styles.layout}>
          <div className={"wrap " + styles.grid}>
            <div
              className={styles.text}
              onFocus={(event) => {
                // 키보드로 단계 글에 들어오면 그 단계가 보이는 위치로 스크롤
                const article = (event.target as Element).closest("article");
                const i = article ? Array.from(article.parentElement!.children).indexOf(article) : 0;
                const now = root.current?.firstElementChild?.getAttribute("data-step");
                if (now !== String(i + 1) && (article || now === "0")) goTo(i);
              }}
            >
              <ol className={styles.ticks} aria-label="이야기 단계">
                {STORY_STEPS.map((s, i) => (
                  <li key={s.id}>
                    <button type="button" data-tick="" data-state="next" onClick={() => goTo(i)} aria-label={`${i + 1}단계: ${s.tick}`}>
                      <span><b className="num">{String(i + 1).padStart(2, "0")}</b>{s.tick}</span>
                      <span className={styles.tickBar} />
                    </button>
                  </li>
                ))}
              </ol>
              <div className={styles.steps}>
                {STORY_STEPS.map((s, i) => (
                  <article key={s.id} data-active="false" aria-labelledby={`story-${s.id}`}>
                    <p className={styles.kicker}><span className="num">{String(i + 1).padStart(2, "0")}</span>{s.kicker}</p>
                    <h2 id={`story-${s.id}`} className={styles.stepTitle}>{lines(s.title)}</h2>
                    <p className={styles.body}>{s.body}</p>
                    {s.formats && (
                      <div className={styles.formats}>
                        <p>{s.formatsNote}</p>
                        <ul>{s.formats.map((f) => <li key={f}>{f}</li>)}</ul>
                      </div>
                    )}
                    {s.stats && (
                      <>
                        <dl className={styles.stats}>
                          {s.stats.map((stat) => (
                            <div key={stat.label}><dt>{stat.label}</dt><dd className="num">{stat.value}</dd></div>
                          ))}
                        </dl>
                        <p className={styles.note}>{s.note}</p>
                      </>
                    )}
                    {s.checks && (
                      <div className={styles.checks}>
                        <p>{s.asker}</p>
                        <ul>
                          {s.checks.map((c) => (
                            <li key={c.label} data-allowed={c.allowed}>
                              {c.allowed ? <Check size={16} /> : <LockKeyhole size={14} />}
                              <span>{c.label}</span>
                              <b>{c.allowed ? "근거로 사용" : "제외"}</b>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {s.source && (
                      <>
                        <figure className={styles.source}>
                          <figcaption><FileText size={15} />{s.source.file}<span>{s.source.location}</span></figcaption>
                          <blockquote><mark>{s.source.quote}</mark></blockquote>
                        </figure>
                        <div className={styles.ctas}>
                          <a className="btn btn-primary" href="#simulator">직접 체험하기 <ArrowRight size={17} /></a>
                          <a className="btn btn-ghost" href="#contact">도입 문의</a>
                        </div>
                      </>
                    )}
                  </article>
                ))}
              </div>
            </div>

            <div className={styles.windowCol}>
              <div className={styles.window}>
                <div className={styles.bar}>
                  <span className={styles.barTitle}><LogoMark size={15} />AnchaeAI · 사무실 현황</span>
                  <div className={styles.hud} aria-live="polite">
                    <span className={styles.chip}><i className={styles.dot} /><span>유휴 PC <b className="num" data-hud-idle>0</b>/12 · 작업 중</span></span>
                    <span className={styles.chip}><span>추가 서버 <b className="num">0</b>대</span></span>
                    <span className={styles.legend}><i className={styles.swatchBusy} />사용 중<i className={styles.swatchIdle} />자리 비움 · 작업 중</span>
                  </div>
                </div>
                <div className={styles.windowBody} data-window-body />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
