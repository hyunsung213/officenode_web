"use client";

import { useEffect, useState } from "react";
import { Coffee, Cpu, Moon, MousePointerClick, RotateCcw, Sun, UserRound } from "lucide-react";
import styles from "./Scheduler.module.css";

const times = [
  { label: "업무 중", icon: Sun, load: [0, 18, 0], note: "사용 중인 PC는 쉬고, 빈자리의 PC만 새 문서를 읽어요." },
  { label: "점심시간", icon: Coffee, load: [48, 52, 30], note: "직원들이 자리를 비운 동안, 오전에 쌓인 문서를 나눠 읽어요." },
  { label: "퇴근 후", icon: Moon, load: [84, 88, 79], note: "켜져 있는 PC들이 큰 파일과 스캔 문서를 함께 처리해요." },
];

const devices = ["설계팀", "품질팀", "영업팀"];

export default function FluidSchedulerDemo() {
  const [time, setTime] = useState(1);
  const [phase, setPhase] = useState<"idle" | "moving" | "done">("idle");
  const current = times[time];
  const moved = phase !== "idle";
  const active = current.load.findIndex((value) => value > 0);

  useEffect(() => {
    if (phase !== "moving") return;
    const timer = window.setTimeout(() => setPhase("done"), 1200);
    return () => window.clearTimeout(timer);
  }, [phase]);

  return (
    <section id="fluid-compute" className="section section-alt">
      <div className={"wrap " + styles.layout}>
        <header className={"section-head " + styles.copy}>
          <p className="eyebrow">작동 원리</p>
          <h2>자리를 비우면,<br /><em>그 PC가 일합니다.</em></h2>
          <p className="lead">
            AnchaeAI는 사무실 PC 여러 대의 유휴 자원을 모아 씁니다. 회의나 점심, 퇴근으로 빈 PC가 문서를 나눠 읽고 AI 작업을 맡습니다.
          </p>
          <p className="lead">
            직원이 돌아오면 하던 작업을 멈추고 다른 유휴 PC로 넘깁니다. 시간대를 바꿔 보세요.
          </p>
        </header>
        <div className={styles.scene + " card"} data-night={time === 2}>
          <div className={styles.head}>
            <span className={styles.title}>사무실 PC 3대</span>
            <div className={styles.times} role="group" aria-label="시간대 선택">
              {times.map(({ label, icon: Icon }, i) => (
                <button key={label} aria-pressed={time === i} onClick={() => { setTime(i); setPhase("idle"); }}>
                  <Icon size={14} />{label}
                </button>
              ))}
            </div>
          </div>
          <div className={styles.devices}>
            {devices.map((label, i) => {
              const busy = current.load[i] === 0 || (moved && active === i);
              const takeover = moved && time !== 0 && i === 1;
              const load = busy ? 0 : takeover ? 98 : current.load[i];
              return (
                <div key={label} className={styles.pc} data-busy={busy}>
                  <div className={styles.pcTop}>
                    <b>{label} PC</b>
                    <span className={styles.pill}>{busy ? "사용 중" : takeover ? "이어서 처리" : "문서 처리"}</span>
                  </div>
                  <div className={styles.screen} aria-hidden="true">
                    {busy ? <UserRound size={20} /> : <Cpu size={20} />}
                    <span className={styles.screenLines}><i /><i /><i /></span>
                  </div>
                  <div className={styles.metric}>
                    <span>유휴 자원 활용</span>
                    <b className="num">{load}%</b>
                  </div>
                  <div className={styles.meter} aria-hidden="true">
                    <div style={{ width: load + "%" }} />
                  </div>
                </div>
              );
            })}
          </div>
          <div className={styles.foot}>
            <p aria-live="polite" className={styles.message}>
              {phase === "idle" ? current.note : time === 0
                ? "모두 업무 중이라 다음 빈자리가 생길 때까지 기다려요."
                : phase === "moving" ? "설계팀 직원이 돌아왔어요. 품질팀 PC로 작업을 넘겨요."
                : "품질팀 PC가 이어받았어요. 설계팀 PC는 업무에만 집중해요."}
            </p>
            <button className="btn btn-ghost" onClick={() => setPhase(moved ? "idle" : "moving")}>
              {moved ? <RotateCcw size={16} /> : <MousePointerClick size={16} />}
              {moved ? "다시 체험하기" : devices[active] + " 업무 재개해 보기"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
