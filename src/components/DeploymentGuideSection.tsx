"use client";

import { useState } from "react";
import {
  Cpu,
  HardDrive,
  MonitorSmartphone,
  Sparkles,
  CheckCircle2,
  MessageSquareQuote,
  ArrowRight,
} from "lucide-react";
import { INSTALL_STEPS, ROLE_USE_CASES, SPEC_TIERS } from "@/data/siteData";

export default function DeploymentGuideSection() {
  const [activeRoleTab, setActiveRoleTab] = useState<string>(ROLE_USE_CASES[0].id);
  const currentRole = ROLE_USE_CASES.find((r) => r.id === activeRoleTab) ?? ROLE_USE_CASES[0];

  return (
    <section id="deployment" className="border-b border-[#E4E0D5] bg-[#F7F6F2] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Part 1: Hardware Spec Guide (No Pricing) */}
        <div className="max-w-3xl">
          <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0F5E56]">
            DEPLOYMENT &amp; HARDWARE GUIDE
          </p>
          <h2 className="mt-3 text-[28px] font-extrabold leading-[1.22] tracking-[-0.03em] text-[#14171A] sm:text-[38px]">
            우리 회사 규모에 맞는 사양과
            <br />
            1시간 오프라인 현장 구축 흐름
          </h2>
          <p className="mt-4 text-[16px] leading-[1.7] text-[#4C5560]">
            비싼 서버실 장비가 필요하지 않습니다. 이미 사무실에 있는 PC 사양에 맞춰 시작하고,
            문서가 늘어날 때 유휴 PC만 유연하게 연결하면 됩니다.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {SPEC_TIERS.map((tier) => (
            <div
              key={tier.scale}
              className={`flex flex-col justify-between rounded-2xl border p-6 transition-shadow hover:shadow-md ${
                tier.recommended
                  ? "border-[#0F5E56] bg-white ring-1 ring-[#0F5E56]/25"
                  : "border-[#E4E0D5] bg-white"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[19px] font-extrabold tracking-[-0.02em] text-[#14171A]">
                    {tier.scale}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
                      tier.recommended
                        ? "bg-[#0F5E56] text-white"
                        : "bg-[#EFEDE6] text-[#4C5560]"
                    }`}
                  >
                    {tier.badge}
                  </span>
                </div>
                <p className="mt-2 text-[14px] font-semibold text-[#0F5E56]">{tier.headline}</p>

                <dl className="mt-5 space-y-3.5 border-t border-[#EFECE4] pt-5 text-[13.5px]">
                  <div className="flex items-start gap-2.5">
                    <Cpu className="mt-0.5 h-4 w-4 shrink-0 text-[#0F5E56]" />
                    <div>
                      <dt className="font-mono text-[11px] font-bold text-[#707985]">메인 PC 1대</dt>
                      <dd className="mt-0.5 font-medium text-[#14171A]">{tier.mainPc}</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <MonitorSmartphone className="mt-0.5 h-4 w-4 shrink-0 text-[#0F5E56]" />
                    <div>
                      <dt className="font-mono text-[11px] font-bold text-[#707985]">
                        유휴 분산 워커
                      </dt>
                      <dd className="mt-0.5 font-medium text-[#14171A]">{tier.workers}</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <HardDrive className="mt-0.5 h-4 w-4 shrink-0 text-[#0F5E56]" />
                    <div>
                      <dt className="font-mono text-[11px] font-bold text-[#707985]">
                        인덱스 저장공간
                      </dt>
                      <dd className="mt-0.5 font-medium text-[#14171A]">{tier.storage}</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#0F5E56]" />
                    <div>
                      <dt className="font-mono text-[11px] font-bold text-[#707985]">로컬 AI 구성</dt>
                      <dd className="mt-0.5 font-medium text-[#14171A]">{tier.llmProfile}</dd>
                    </div>
                  </div>
                </dl>
              </div>

              <div className="mt-6 rounded-xl bg-[#F7F6F2] px-4 py-3 text-[12.5px] leading-[1.55] text-[#4C5560]">
                {tier.highlightNote}
              </div>
            </div>
          ))}
        </div>

        {/* Part 2: 4-Step 1-Hour Offline Install Timeline */}
        <div className="mt-14 rounded-2xl border border-[#E4E0D5] bg-white p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#EFECE4] pb-6 sm:flex-row sm:items-center">
            <div>
              <span className="font-mono text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#0F5E56]">
                FIELD DEPLOYMENT PLAYBOOK
              </span>
              <h3 className="mt-1.5 text-[22px] font-extrabold tracking-[-0.025em] text-[#14171A]">
                처음 가는 사무실, 1시간 안에 끝나는 오프라인 설치 4단계
              </h3>
            </div>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 self-start text-[13.5px] font-bold text-[#0F5E56] hover:underline sm:self-center"
            >
              현장 시연·파일럿 신청하기
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {INSTALL_STEPS.map((item) => (
              <div key={item.step} className="relative rounded-xl border border-[#EFECE4] bg-[#FAF9F5] p-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[22px] font-extrabold text-[#0F5E56]">
                    {item.step}
                  </span>
                  <span className="rounded-md bg-[#FEF08A]/75 px-2 py-0.5 font-mono text-[11px] font-bold text-[#14171A]">
                    {item.duration}
                  </span>
                </div>
                <h4 className="mt-3 text-[15.5px] font-bold text-[#14171A]">{item.title}</h4>
                <p className="mt-2 text-[13.5px] leading-[1.65] text-[#4C5560]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Part 3: Role-Based Real Workplace Scenarios */}
        <div className="mt-14">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#0F5E56]">
                REAL WORKPLACE SCENARIOS
              </span>
              <h3 className="mt-1.5 text-[24px] font-extrabold tracking-[-0.025em] text-[#14171A]">
                직급·부서별로 바로 쓰는 실무 질문 예시
              </h3>
            </div>

            <div className="flex flex-wrap gap-1.5 rounded-xl border border-[#E4E0D5] bg-white p-1.5">
              {ROLE_USE_CASES.map((tab) => {
                const active = tab.id === activeRoleTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveRoleTab(tab.id)}
                    className={`rounded-lg px-3.5 py-2 text-[13px] font-semibold transition-all ${
                      active
                        ? "bg-[#14171A] text-white"
                        : "text-[#4C5560] hover:bg-[#F7F6F2] hover:text-[#14171A]"
                    }`}
                  >
                    {tab.roleTitle}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 rounded-2xl border border-[#E4E0D5] bg-white p-5 sm:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#EFECE4] pb-3.5">
              <span className="text-[14.5px] font-bold text-[#14171A]">{currentRole.roleTitle}</span>
              <span className="rounded-md bg-[#E6F2F0] px-2.5 py-1 font-mono text-[11.5px] font-semibold text-[#0F5E56]">
                접근 범위: {currentRole.scope}
              </span>
            </div>

            <div className="grid gap-4 lg:grid-cols-3">
              {currentRole.scenarios.map((sc) => (
                <div
                  key={sc.query}
                  className="flex flex-col justify-between rounded-xl border border-[#EFECE4] bg-[#FAF9F5] p-4.5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[12px] font-semibold text-[#707985]">
                        {sc.situation}
                      </span>
                      <span className="rounded bg-white px-2 py-0.5 font-mono text-[10.5px] font-semibold text-[#0F5E56]">
                        {sc.highlightFeature}
                      </span>
                    </div>
                    <p className="mt-2.5 flex items-start gap-2 text-[14.5px] font-bold leading-[1.45] text-[#14171A]">
                      <MessageSquareQuote className="mt-0.5 h-4 w-4 shrink-0 text-[#0F5E56]" />
                      <span>“{sc.query}”</span>
                    </p>
                  </div>
                  <p className="mt-4 flex items-start gap-1.5 border-t border-[#E8E4D8] pt-3 text-[13px] leading-[1.55] text-[#4C5560]">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0F5E56]" />
                    <span>{sc.outcome}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
