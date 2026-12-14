"use client";

import { motion } from "framer-motion";
import { Gauge, CheckCircle2 } from "lucide-react";
import { BENCHMARK_BARS, VERIFIED_KPI_CARDS } from "@/data/siteData";

export default function BenchmarksSection() {
  return (
    <section id="benchmarks" className="border-b border-[#283037] bg-[#0E1113] py-20 text-[#F3F2ED] lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-[#F5C451]">
              VERIFIED ENGINEERING BENCHMARKS
            </p>
            <h2 className="mt-3 text-[28px] font-extrabold leading-[1.22] tracking-[-0.03em] text-white sm:text-[38px]">
              이론이 아니라,
              <br />
              502 GB · 4,422만 벡터 실측으로 증명합니다
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.7] text-[#98A2AD]">
              고가 데이터센터 장비가 아닌{" "}
              <strong className="font-semibold text-white">보급형 GPU PC 3대(RTX 3050 8GB × 3)</strong>와
              유선 1 Gbps 사내 LAN 환경에서 55.8만 개 복합 업무 문서를 직접 완주·계측한 결과입니다.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 self-start rounded-full border border-[#0F5E56] bg-[#0F5E56]/20 px-4 py-2 font-mono text-[12px] font-semibold text-[#5CE1CF] lg:self-end">
            <Gauge className="h-4 w-4" />
            REAL CLUSTER TELEMETRY
          </div>
        </div>

        {/* Before / After Comparison Bars */}
        <div className="mt-11 grid gap-5 lg:grid-cols-2">
          {BENCHMARK_BARS.map((bar, idx) => (
            <motion.div
              key={bar.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="rounded-2xl border border-[#283037] bg-[#161B1E] p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-[16.5px] font-bold text-white">{bar.label}</h3>
                  <p className="mt-1 text-[12.5px] text-[#98A2AD]">{bar.context}</p>
                </div>
                <span className="rounded-lg bg-[#F5C451]/15 px-2.5 py-1 font-mono text-[12px] font-bold text-[#F5C451]">
                  {bar.gainBadge}
                </span>
              </div>

              <div className="mt-5 space-y-3.5">
                <div>
                  <div className="mb-1 flex justify-between font-mono text-[12px] text-[#98A2AD]">
                    <span>BEFORE</span>
                    <span>{bar.beforeLabel}</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#242C33]">
                    <div
                      className="h-full rounded-full bg-[#525E6B]"
                      style={{ width: `${bar.beforePct}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-1 flex justify-between font-mono text-[12px] font-semibold text-[#5CE1CF]">
                    <span>AFTER · OfficeNode AI</span>
                    <span>{bar.afterLabel}</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#242C33]">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${bar.afterPct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7, ease: "easeOut" }}
                      className="h-full rounded-full bg-gradient-to-r from-[#0F5E56] to-[#34B8A6]"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 6 Verified Telemetry KPI Cards */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {VERIFIED_KPI_CARDS.map((kpi) => (
            <div
              key={kpi.label}
              className="flex items-start justify-between gap-4 rounded-xl border border-[#262E35] bg-[#14181B] px-5 py-4"
            >
              <div>
                <div className="font-mono text-[26px] font-extrabold tracking-[-0.03em] text-white tabular-nums">
                  {kpi.value}
                </div>
                <div className="mt-1 text-[13.5px] font-semibold text-[#E2E8F0]">{kpi.label}</div>
                <div className="mt-0.5 text-[12px] text-[#8E99A4]">{kpi.sub}</div>
              </div>
              <CheckCircle2 className="mt-1 h-4.5 w-4.5 shrink-0 text-[#34B8A6]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
