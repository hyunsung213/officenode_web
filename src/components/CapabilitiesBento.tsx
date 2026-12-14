"use client";

import { motion } from "framer-motion";
import {
  FileSpreadsheet,
  ShieldCheck,
  History,
  Highlighter,
  Network,
  Globe,
  Check,
} from "lucide-react";
import { CAPABILITIES } from "@/data/siteData";

const ICON_MAP: Record<string, typeof FileSpreadsheet> = {
  "korean-parsers": FileSpreadsheet,
  "live-rbac": ShieldCheck,
  "version-tombstone": History,
  "grounded-ux": Highlighter,
  "knowledge-graph": Network,
  "zero-client-install": Globe,
};

export default function CapabilitiesBento() {
  return (
    <section id="capabilities" className="border-b border-[#E4E0D5] bg-[#F7F6F2] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0F5E56]">
            CORE ARCHITECTURE
          </p>
          <h2 className="mt-3 text-[28px] font-extrabold leading-[1.22] tracking-[-0.03em] text-[#14171A] sm:text-[38px]">
            한국 중소기업 현장에 맞춰
            <br />
            바닥부터 검증한 6대 엔진
          </h2>
          <p className="mt-4 text-[16px] leading-[1.7] text-[#4C5560]">
            단순 PDF 요약 데모가 아닙니다. 실제 사무실에서 부딪히는 한글 표, 구형 오피스, DRM,
            퇴사자 권한 회수, 동시접속 대기열까지 모두 구현하고 실측했습니다.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          {CAPABILITIES.map((cap, idx) => {
            const Icon = ICON_MAP[cap.id] ?? ShieldCheck;
            const colSpan = cap.span === "wide" ? "lg:col-span-7" : "lg:col-span-5";
            return (
              <motion.article
                key={cap.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: (idx % 3) * 0.06 }}
                className={`${colSpan} group flex flex-col justify-between rounded-2xl border border-[#E4E0D5] bg-white p-6 transition-all hover:border-[#0F5E56]/45 hover:shadow-md sm:p-7`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="inline-flex items-center gap-2">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E6F2F0] text-[#0F5E56] transition-colors group-hover:bg-[#0F5E56] group-hover:text-white">
                        <Icon className="h-4.5 w-4.5" />
                      </span>
                      <span className="font-mono text-[11px] font-bold tracking-[0.12em] text-[#707985]">
                        {cap.eyebrow}
                      </span>
                    </div>
                    <span className="rounded-lg bg-[#FEF08A]/70 px-2.5 py-1 font-mono text-[11.5px] font-bold text-[#14171A]">
                      {cap.metric}
                    </span>
                  </div>

                  <h3 className="mt-5 text-[19px] font-extrabold leading-[1.35] tracking-[-0.02em] text-[#14171A] sm:text-[20px]">
                    {cap.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.7] text-[#4C5560]">
                    {cap.description}
                  </p>
                </div>

                <ul className="mt-5 space-y-2 border-t border-[#EFECE4] pt-4">
                  {cap.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2 text-[13.5px] font-medium text-[#2A3139]"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0F5E56]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
