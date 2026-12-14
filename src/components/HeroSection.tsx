"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Lock,
  Cpu,
  HardDrive,
  FileSearch,
  ShieldAlert,
  Play,
  CheckCircle2,
} from "lucide-react";
import { HERO_METRICS } from "@/data/siteData";

export default function HeroSection() {
  return (
    <section className="bg-architectural-grid relative overflow-hidden border-b border-[#E4E0D5]">
      {/* Subtle architectural diagonal light accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[440px] w-[540px] rounded-full bg-[#0F5E56]/[0.05] blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pt-16 lg:px-8 lg:pb-20 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#0F5E56]/25 bg-white/95 px-3.5 py-1.5 text-[12.5px] font-medium text-[#0F5E56] shadow-2xs">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#34B8A6] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#0F5E56]" />
              </span>
              <span>100% 사내 폐쇄망 · 외부 전송 0 Byte · 502GB 실증 완료</span>
            </div>

            <h1 className="mt-6 text-[36px] font-extrabold leading-[1.16] tracking-[-0.035em] text-[#14171A] sm:text-[48px] lg:text-[54px]">
              외부 유출 0%,
              <br />
              <span className="evidence-mark">추가 서버 0원.</span>
              <br />
              우리 회사 파일이
              <br className="sm:hidden" /> 스스로 답하는 사내 AI.
            </h1>

            <p className="mt-6 max-w-2xl text-[16.5px] leading-[1.7] text-[#4C5560] sm:text-[18px]">
              NAS와 공유 폴더에 흩어진 <strong className="font-semibold text-[#14171A]">HWP·PDF·엑셀·DRM 문서</strong>를
              퇴근 후 유휴 PC로 분산 색인합니다. 직원은 사내 브라우저에서 질문하고,{" "}
              <strong className="font-semibold text-[#14171A]">부서·직급 권한 범위</strong> 안에서
              원문 형광펜 근거와 함께 1초 안에 확인합니다.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#simulator"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0F5E56] px-6 py-3.5 text-[15px] font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#0A4640]"
              >
                <Play className="h-4 w-4 fill-current" />
                라이브 UI 직접 체험하기
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-[#CFC9BA] bg-white px-6 py-3.5 text-[15px] font-semibold text-[#14171A] transition-all hover:border-[#14171A] hover:bg-[#EFEDE6]/60"
              >
                무료 파일럿 · 시연 문의
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] font-medium text-[#525A65]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#0F5E56]" />
                직원 PC 검색 앱 설치 0분
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#0F5E56]" />
                오프라인 USB 1시간 현장 구축
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#0F5E56]" />
                기존 NAS 원본 파일 무변경(읽기 전용)
              </span>
            </div>
          </motion.div>

          {/* Right Sovereign Air-Gap Blueprint Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-2xl border border-[#283037] bg-[#0E1113] text-[#F3F2ED] shadow-xl">
              {/* Top Egress Barrier Header */}
              <div className="flex items-center justify-between border-b border-[#283037] bg-[#161B1E] px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <Lock className="h-4 w-4 text-[#34B8A6]" />
                  <span className="font-mono text-[12px] font-semibold tracking-wide text-[#F3F2ED]">
                    SOVEREIGN LAN VAULT
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D9483B]/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#F6887D]">
                  <ShieldAlert className="h-3 w-3" />
                  CLOUD EGRESS: 0 B
                </span>
              </div>

              {/* Architectural Data Flow */}
              <div className="space-y-3 p-5">
                {/* External blocked banner */}
                <div className="flex items-center justify-between rounded-xl border border-dashed border-[#D9483B]/45 bg-[#D9483B]/[0.07] px-3.5 py-2.5 text-[12px]">
                  <span className="font-medium text-[#F6887D]">
                    외부 인터넷 · 클라우드 API 전송 경로
                  </span>
                  <span className="rounded bg-[#D9483B]/25 px-2 py-0.5 font-mono text-[11px] font-bold text-[#FFD5D1]">
                    BLOCKED
                  </span>
                </div>

                {/* Internal Sealed Steps */}
                <div className="relative space-y-2.5 rounded-xl border border-[#283037] bg-[#14191D] p-4">
                  <div className="flex items-center justify-between pb-1">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#34B8A6]">
                      ● 사내 유선 LAN 내부 처리 (192.168.x.x)
                    </span>
                    <span className="font-mono text-[11px] text-[#98A2AD]">Read-Only NAS</span>
                  </div>

                  <div className="flex items-start gap-3 rounded-lg border border-[#263036] bg-[#1B2227] p-3">
                    <HardDrive className="mt-0.5 h-4 w-4 shrink-0 text-[#34B8A6]" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[13px] font-semibold text-white">사내 NAS · 공유폴더</p>
                        <span className="font-mono text-[10.5px] text-[#98A2AD]">HWP·PDF·XLSX·DRM</span>
                      </div>
                      <p className="mt-0.5 text-[11.5px] text-[#98A2AD]">
                        NTFS 폴더 권한 & 과다공유 사전 스캔 연동
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-lg border border-[#263036] bg-[#1B2227] p-3">
                    <Cpu className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C451]" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[13px] font-semibold text-white">유휴 사원 PC 분산 색인</p>
                        <span className="rounded bg-[#F5C451]/15 px-1.5 py-0.5 font-mono text-[10.5px] font-semibold text-[#F5C451]">
                          0.25s 양보
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11.5px] text-[#98A2AD]">
                        퇴근·점심 유휴 자원 활용 · 마우스 감지 시 즉시 반납
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-lg border border-[#0F5E56]/70 bg-[#0F5E56]/18 p-3">
                    <FileSearch className="mt-0.5 h-4 w-4 shrink-0 text-[#5CE1CF]" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[13px] font-semibold text-white">메인 PC 로컬 LLM + 4채널 RBAC</p>
                        <span className="font-mono text-[10.5px] text-[#5CE1CF]">ACL 35.9ms</span>
                      </div>
                      <p className="mt-0.5 text-[11.5px] text-[#CBD5E1]">
                        권한별 사전 필터링 → 최신본 우선 답변 + 원문 형광펜 점프
                      </p>
                    </div>
                  </div>
                </div>

                {/* Live Telemetry Footer */}
                <div className="flex items-center justify-between border-t border-[#283037] pt-3 font-mono text-[11px] text-[#98A2AD]">
                  <span>VERIFIED CLUSTER: 3× RTX 3050 (8GB)</span>
                  <span className="text-[#34B8A6]">pytest 37/37 PASS</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 4-Column Verified Proof Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.22 }}
          className="mt-14 grid grid-cols-2 divide-y divide-[#E4E0D5] overflow-hidden rounded-2xl border border-[#E4E0D5] bg-white shadow-xs sm:divide-y-0 lg:grid-cols-4 lg:divide-x"
        >
          {HERO_METRICS.map((item) => (
            <div key={item.label} className="p-5 sm:p-6">
              <div className="flex items-baseline gap-1 font-mono tabular-nums">
                <span className="text-[30px] font-bold tracking-[-0.04em] text-[#14171A] sm:text-[34px]">
                  {item.value}
                </span>
                <span className="text-[14px] font-semibold text-[#0F5E56]">{item.unit}</span>
              </div>
              <p className="mt-1.5 text-[14px] font-semibold text-[#14171A]">{item.label}</p>
              <p className="mt-0.5 text-[12.5px] text-[#707985]">{item.detail}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
