"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Clock,
  Cpu,
  MousePointerClick,
  RotateCcw,
  Shield,
  ArrowRightLeft,
  CheckCircle2,
  PauseCircle,
  Zap,
} from "lucide-react";
import { FIVE_LAYER_GUARDS, TIME_WINDOWS, type TimeWindowKey } from "@/data/siteData";

type HandoverPhase = "idle" | "detected" | "vacated" | "completed";

export default function FluidSchedulerDemo() {
  const [windowKey, setWindowKey] = useState<TimeWindowKey>("off_hours");
  const [handoverPhase, setHandoverPhase] = useState<HandoverPhase>("idle");
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const handleSelectWindow = (key: TimeWindowKey) => {
    clearTimers();
    setWindowKey(key);
    setHandoverPhase("idle");
  };

  const triggerMousePreempt = () => {
    clearTimers();
    if (windowKey === "work") {
      setWindowKey("lunch");
    }
    setHandoverPhase("detected");
    const t1 = window.setTimeout(() => setHandoverPhase("vacated"), 320);
    const t2 = window.setTimeout(() => setHandoverPhase("completed"), 1220);
    timersRef.current = [t1, t2];
  };

  const resetHandover = () => {
    clearTimers();
    setHandoverPhase("idle");
  };

  const policy = TIME_WINDOWS[windowKey];

  const getWorkerView = (idx: number) => {
    const base = policy.workerStates[idx];
    if (idx === 0 && handoverPhase !== "idle") {
      if (handoverPhase === "detected") {
        return {
          ...base,
          statusLabel: "입력 감지! 중단 중",
          tone: "amber" as const,
          load: 12,
          note: "Win32 마우스 움직임 감지 → 현재 페이지 체크포인트 저장",
        };
      }
      return {
        ...base,
        statusLabel: "업무 보호 (0.25초 반납)",
        tone: "protected" as const,
        load: 0,
        note: "진행 중 배치 6건 즉시 반납 완료 · 업무 방해도 0%",
      };
    }

    if (idx === 1 && (handoverPhase === "vacated" || handoverPhase === "completed")) {
      if (handoverPhase === "vacated") {
        return {
          ...base,
          statusLabel: "이관 배치 수신 중",
          tone: "teal" as const,
          load: 74,
          note: "PC-01 반납분 6건 자동 인수 → 체크포인트 이어받기 중",
        };
      }
      return {
        ...base,
        statusLabel: "6/6 무손실 완주 (1.14초)",
        tone: "teal" as const,
        load: 64,
        note: "PC-01 이관 배치 6/6 완료 · 중복/유실 0건 기록",
      };
    }

    if (base.baseStatus === "protecting") {
      return {
        ...base,
        statusLabel: "업무 보호 (제외)",
        tone: "protected" as const,
        load: base.baseLoad,
        note: base.baseNote,
      };
    }
    if (base.baseStatus === "light") {
      return {
        ...base,
        statusLabel: "경량 유휴 처리",
        tone: "amber" as const,
        load: base.baseLoad,
        note: base.baseNote,
      };
    }
    return {
      ...base,
      statusLabel: "유휴 분산 색인 중",
      tone: "teal" as const,
      load: base.baseLoad,
      note: base.baseNote,
    };
  };

  return (
    <section id="fluid-compute" className="bg-carbon-grid border-b border-[#283037] py-20 text-[#F3F2ED] lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-[#34B8A6]">
              FLUID IDLE-RESOURCE SCHEDULER
            </p>
            <h2 className="mt-3 text-[28px] font-extrabold leading-[1.22] tracking-[-0.03em] text-white sm:text-[38px]">
              전용 GPU 서버 대신,
              <br />
              <span className="text-[#F5C451]">잠자는 사무용 PC</span>를 안전하게 깨웁니다
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.7] text-[#98A2AD]">
              퇴근 후·점심시간의 유휴 PC들이 수십~수백 GB 문서를 나눠 색인합니다. 사원이
              출근해 마우스만 건드려도 <strong className="font-semibold text-white">0.25초 만에 작업을 즉시 비켜주고</strong>,
              1.14초 안에 다른 유휴 PC로 무손실 이관합니다.
            </p>
          </div>

          {/* Time-Window Switcher */}
          <div className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-[#283037] bg-[#161B1E] p-1.5">
            {(["work", "lunch", "off_hours"] as TimeWindowKey[]).map((key) => {
              const item = TIME_WINDOWS[key];
              const active = windowKey === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleSelectWindow(key)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-[13px] font-semibold transition-all ${
                    active
                      ? "bg-[#0F5E56] text-white shadow-sm"
                      : "text-[#98A2AD] hover:bg-[#1F262B] hover:text-white"
                  }`}
                >
                  <Clock className="h-3.5 w-3.5" />
                  {item.timeLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Cluster Board */}
        <div className="mt-9 overflow-hidden rounded-2xl border border-[#283037] bg-[#14181B]">
          {/* Policy Top Banner + Trigger Button */}
          <div className="flex flex-col justify-between gap-4 border-b border-[#283037] bg-[#181E22] px-5 py-4 sm:flex-row sm:items-center sm:px-6">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[16px] font-bold text-white">{policy.title}</span>
                <span className="rounded-md bg-[#0F5E56]/30 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#5CE1CF]">
                  {policy.badge}
                </span>
              </div>
              <p className="mt-1 text-[13px] text-[#98A2AD]">{policy.policySummary}</p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={triggerMousePreempt}
                className="inline-flex items-center gap-2 rounded-xl bg-[#F5C451] px-4 py-2.5 text-[13px] font-extrabold text-[#14171A] shadow-sm transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                <MousePointerClick className="h-4 w-4" />
                1번 PC 사원 마우스 움직임 시뮬레이션
              </button>
              {handoverPhase !== "idle" && (
                <button
                  type="button"
                  onClick={resetHandover}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#323C45] bg-[#1D2328] px-3 py-2.5 text-[12.5px] font-semibold text-[#CBD5E1] hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  초기화
                </button>
              )}
            </div>
          </div>

          {/* 3 Worker PC Nodes */}
          <div className="grid gap-4 p-5 sm:p-6 lg:grid-cols-3">
            {policy.workerStates.map((w, idx) => {
              const view = getWorkerView(idx);
              const borderClass =
                view.tone === "teal"
                  ? "border-[#0F5E56]"
                  : view.tone === "amber"
                    ? "border-[#F5C451]/70"
                    : "border-[#2D353C]";
              const badgeClass =
                view.tone === "teal"
                  ? "bg-[#0F5E56]/25 text-[#5CE1CF]"
                  : view.tone === "amber"
                    ? "bg-[#F5C451]/20 text-[#F5C451]"
                    : "bg-[#252C32] text-[#CBD5E1]";

              return (
                <motion.div
                  key={w.nodeId}
                  layout
                  className={`flex flex-col justify-between rounded-xl border ${borderClass} bg-[#1A2024] p-5 transition-colors`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[11px] font-bold text-[#98A2AD]">
                            {w.nodeId}
                          </span>
                          <span className="text-[15px] font-bold text-white">{w.owner}</span>
                        </div>
                        <p className="mt-0.5 text-[12px] text-[#8E99A4]">{w.dept}</p>
                      </div>
                      <span className={`rounded-md px-2 py-1 font-mono text-[11px] font-semibold ${badgeClass}`}>
                        {view.statusLabel}
                      </span>
                    </div>

                    {/* Load Bar */}
                    <div className="mt-5">
                      <div className="mb-1.5 flex items-center justify-between font-mono text-[11.5px]">
                        <span className="text-[#98A2AD]">색인 자원 점유율</span>
                        <span className="font-bold text-white tabular-nums">{view.load}%</span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-[#262E35]">
                        <motion.div
                          initial={false}
                          animate={{ width: `${view.load}%` }}
                          transition={{ duration: 0.35, ease: "easeOut" }}
                          className={`h-full rounded-full ${
                            view.tone === "teal"
                              ? "bg-[#34B8A6]"
                              : view.tone === "amber"
                                ? "bg-[#F5C451]"
                                : "bg-[#64748B]"
                          }`}
                        />
                      </div>
                    </div>
                  </div>

                  <p className="mt-4 flex items-start gap-2 rounded-lg bg-[#13171A] px-3 py-2.5 text-[12.5px] leading-[1.5] text-[#CBD5E1]">
                    {view.load === 0 ? (
                      <PauseCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#98A2AD]" />
                    ) : (
                      <Cpu className="mt-0.5 h-4 w-4 shrink-0 text-[#34B8A6]" />
                    )}
                    <span>{view.note}</span>
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* Live Handover Event Timeline Log */}
          <div className="border-t border-[#283037] bg-[#101417] px-5 py-4 sm:px-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11.5px] font-semibold text-[#34B8A6]">
                <ArrowRightLeft className="h-3.5 w-3.5" />
                LIVE HANDOVER TELEMETRY (실측 기준)
              </span>
              <span className="font-mono text-[11.5px] text-[#98A2AD]">{policy.throughputLabel}</span>
            </div>

            {handoverPhase === "idle" ? (
              <div className="flex items-center gap-2 font-mono text-[12px] text-[#8E99A4]">
                <Zap className="h-3.5 w-3.5 text-[#F5C451]" />
                <span>
                  위 노란 버튼(「1번 PC 사원 마우스 움직임 시뮬레이션」)을 눌러 0.25초 즉시 반납 →
                  1.14초 타 PC 무손실 이관 과정을 확인해 보세요.
                </span>
              </div>
            ) : (
              <div className="grid gap-2 font-mono text-[12px] sm:grid-cols-3">
                <div className="flex items-center gap-2 rounded-lg border border-[#F5C451]/40 bg-[#F5C451]/10 px-3 py-2 text-[#FEF08A]">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>0.00s · PC-01 Win32 입력 감지</span>
                </div>
                <div
                  className={`flex items-center gap-2 rounded-lg border px-3 py-2 transition-opacity ${
                    handoverPhase === "vacated" || handoverPhase === "completed"
                      ? "border-[#34B8A6]/50 bg-[#0F5E56]/25 text-[#5CE1CF] opacity-100"
                      : "border-[#283037] bg-[#161B1E] text-[#64748B] opacity-50"
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>0.25s · PC-01 6건 반납 (방해 0%)</span>
                </div>
                <div
                  className={`flex items-center gap-2 rounded-lg border px-3 py-2 transition-opacity ${
                    handoverPhase === "completed"
                      ? "border-[#34B8A6] bg-[#0F5E56]/40 text-white opacity-100"
                      : "border-[#283037] bg-[#161B1E] text-[#64748B] opacity-50"
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#5CE1CF]" />
                  <span>1.14s · PC-02 6/6 무손실 완주</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 5-Layer Guard Strip */}
        <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {FIVE_LAYER_GUARDS.map((guard) => (
            <div
              key={guard.name}
              className="rounded-xl border border-[#283037] bg-[#161B1E]/90 px-4 py-3.5"
            >
              <div className="flex items-center gap-2 text-[13px] font-bold text-white">
                <Shield className="h-3.5 w-3.5 shrink-0 text-[#34B8A6]" />
                {guard.name}
              </div>
              <p className="mt-1 text-[12px] leading-[1.5] text-[#98A2AD]">{guard.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
