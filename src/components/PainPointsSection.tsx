"use client";

import { motion } from "framer-motion";
import { AlertTriangle, Check, Minus, X } from "lucide-react";
import { COMPARISON_ROWS, PAIN_STATS } from "@/data/siteData";

function ToneBadge({ tone, label }: { tone: "bad" | "warn" | "good"; label: string }) {
  if (tone === "good") {
    return (
      <span className="inline-flex items-start gap-1.5 text-[13.5px] font-semibold text-[#0F5E56]">
        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0F5E56]" />
        <span>{label}</span>
      </span>
    );
  }
  if (tone === "warn") {
    return (
      <span className="inline-flex items-start gap-1.5 text-[13.5px] text-[#6B5B35]">
        <Minus className="mt-0.5 h-4 w-4 shrink-0 text-[#A8842C]" />
        <span>{label}</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-start gap-1.5 text-[13.5px] text-[#7A3530]">
      <X className="mt-0.5 h-4 w-4 shrink-0 text-[#D9483B]" />
      <span>{label}</span>
    </span>
  );
}

export default function PainPointsSection() {
  return (
    <section id="problem" className="border-b border-[#E4E0D5] bg-[#F7F6F2] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0F5E56]">
            THE REALITY OF SMB KNOWLEDGE WORK
          </p>
          <h2 className="mt-3 text-[28px] font-extrabold leading-[1.22] tracking-[-0.03em] text-[#14171A] sm:text-[38px]">
            중소·중견기업이 사내 AI를
            <br />
            도입하지 못하는 단 두 가지 벽
          </h2>
          <p className="mt-4 text-[16px] leading-[1.7] text-[#4C5560]">
            도면·검사기준서·거래처 단가표는 회사에 쌓여 있는데, 클라우드에 올리자니{" "}
            <strong className="font-semibold text-[#14171A]">기밀 유출</strong>이 막고, 사내 서버를
            세우자니 <strong className="font-semibold text-[#14171A]">고가 장비·인력 부담</strong>이
            가로막습니다.
          </p>
        </div>

        {/* 2 Primary Stat Cards */}
        <div className="mt-11 grid gap-6 lg:grid-cols-2">
          {PAIN_STATS.map((stat, idx) => (
            <motion.div
              key={stat.metric}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="flex flex-col justify-between rounded-2xl border border-[#E4E0D5] bg-white p-7 shadow-2xs"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-[44px] font-extrabold leading-none tracking-[-0.04em] text-[#14171A] tabular-nums sm:text-[52px]">
                    {stat.metric}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDECEA] px-3 py-1 text-[12px] font-semibold text-[#B43429]">
                    <AlertTriangle className="h-3.5 w-3.5" />
                    도입 핵심 장벽 #{idx + 1}
                  </span>
                </div>
                <h3 className="mt-4 text-[19px] font-bold leading-[1.4] tracking-[-0.02em] text-[#14171A]">
                  {stat.headline}
                </h3>
                <p className="mt-3 text-[14.5px] leading-[1.7] text-[#4C5560]">{stat.description}</p>
              </div>
              <p className="mt-6 border-t border-[#EFECE4] pt-4 font-mono text-[11.5px] text-[#707985]">
                출처: {stat.source}
              </p>
            </motion.div>
          ))}
        </div>

        {/* 3-Column Capability Comparison Matrix (No pricing!) */}
        <div className="mt-12 overflow-hidden rounded-2xl border border-[#E4E0D5] bg-white shadow-xs">
          <div className="border-b border-[#E4E0D5] bg-[#EFEDE6]/65 px-6 py-4">
            <h3 className="text-[16px] font-bold text-[#14171A]">
              왜 기존 방식이 아니라 OfficeNode AI인가요?
            </h3>
            <p className="mt-0.5 text-[13px] text-[#525A65]">
              보안 · 인프라 · 한국 실무 포맷 · 권한 통제 기준 3자 구조 비교
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#E4E0D5] text-[13px] font-bold text-[#525A65]">
                  <th className="w-[22%] px-6 py-4">비교 항목</th>
                  <th className="w-[24%] px-5 py-4">외부 클라우드 AI</th>
                  <th className="w-[24%] px-5 py-4">고가 전용 AI 서버</th>
                  <th className="w-[30%] bg-[#0F5E56]/[0.07] px-6 py-4 text-[#0F5E56]">
                    OfficeNode AI (폐쇄망 · 유휴 분산)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFECE4]">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.criterion} className="align-top transition-colors hover:bg-[#FAF9F5]">
                    <td className="px-6 py-4 text-[14px] font-semibold text-[#14171A]">
                      {row.criterion}
                    </td>
                    <td className="px-5 py-4">
                      <ToneBadge tone={row.cloudAi.tone} label={row.cloudAi.label} />
                    </td>
                    <td className="px-5 py-4">
                      <ToneBadge tone={row.dedicatedServer.tone} label={row.dedicatedServer.label} />
                    </td>
                    <td className="bg-[#0F5E56]/[0.04] px-6 py-4">
                      <ToneBadge tone={row.officeNode.tone} label={row.officeNode.label} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
