"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FileText,
  ShieldCheck,
  ShieldBan,
  Copy,
  Check,
  Lock,
  Sparkles,
  UserCheck,
  Building2,
  CornerDownRight,
  Clock,
  FolderOpen,
  X,
} from "lucide-react";
import { SIM_ROLES, SIM_SCENARIOS, type SimRole, type SimSourceCard } from "@/data/siteData";

function renderHighlightedPassage(text: string, highlights: string[]) {
  if (!highlights.length) return text;
  const escaped = highlights.map((h) => h.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const regex = new RegExp(`(${escaped.join("|")})`, "g");
  const parts = text.split(regex);
  return parts.map((part, i) =>
    highlights.includes(part) ? (
      <mark key={i} className="source-highlight">
        {part}
      </mark>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

export default function LiveProductSimulator() {
  const [role, setRole] = useState<SimRole>("u_qc_staff");
  const [scenarioId, setScenarioId] = useState<string>(SIM_SCENARIOS[0].id);
  const [selectedSourceId, setSelectedSourceId] = useState<string>(SIM_SCENARIOS[0].sources[0].id);
  const [paneOpen, setPaneOpen] = useState<boolean>(true);
  const [copiedPath, setCopiedPath] = useState<boolean>(false);

  const scenario = SIM_SCENARIOS.find((s) => s.id === scenarioId) ?? SIM_SCENARIOS[0];
  const isBlocked = Boolean(scenario.restrictedForStaff && role === "u_qc_staff");
  const activeSource: SimSourceCard | undefined =
    scenario.sources.find((s) => s.id === selectedSourceId) ?? scenario.sources[0];
  const roleInfo = SIM_ROLES[role];

  const handleSelectScenario = (id: string) => {
    const next = SIM_SCENARIOS.find((s) => s.id === id) ?? SIM_SCENARIOS[0];
    setScenarioId(next.id);
    if (next.sources[0]) {
      setSelectedSourceId(next.sources[0].id);
    }
    setPaneOpen(!(next.restrictedForStaff && role === "u_qc_staff"));
    setCopiedPath(false);
  };

  const handleRoleChange = (nextRole: SimRole) => {
    setRole(nextRole);
    if (scenario.restrictedForStaff) {
      setPaneOpen(nextRole === "u_exec");
    }
  };

  const handleCitationClick = (citationNumber: number) => {
    const found = scenario.sources.find((s) => s.citationIndex === citationNumber) ?? scenario.sources[0];
    if (found) {
      setSelectedSourceId(found.id);
      setPaneOpen(true);
    }
  };

  const handleCopyPath = async (path: string) => {
    try {
      await navigator.clipboard.writeText(path);
      setCopiedPath(true);
      setTimeout(() => setCopiedPath(false), 1800);
    } catch {
      setCopiedPath(true);
      setTimeout(() => setCopiedPath(false), 1800);
    }
  };

  return (
    <section id="simulator" className="border-b border-[#E4E0D5] bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0F5E56]">
              INTERACTIVE LIVE SIMULATOR
            </p>
            <h2 className="mt-3 text-[28px] font-extrabold leading-[1.22] tracking-[-0.03em] text-[#14171A] sm:text-[38px]">
              말보다 직접 눌러보세요.
              <br />
              <span className="evidence-mark">원문 형광펜</span>과 실시간 권한 차단
            </h2>
            <p className="mt-3.5 text-[15.5px] leading-[1.7] text-[#4C5560]">
              실제 배포된 OfficeNode AI의 <strong className="font-semibold text-[#14171A]">단일 대화창 + 우측 슬라이드 원문 뷰어</strong>를
              그대로 체험할 수 있습니다. 아래에서 직급 계정을 바꾸거나 <strong className="font-semibold text-[#14171A]">[1] 출처 카드</strong>를 눌러 보세요.
            </p>
          </div>

          {/* Interactive Role Switcher */}
          <div className="rounded-2xl border border-[#E4E0D5] bg-[#F7F6F2] p-2">
            <div className="px-2 pb-1.5 pt-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#707985]">
              열람 계정(RBAC 권한) 실시간 전환
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {(["u_qc_staff", "u_exec"] as SimRole[]).map((rKey) => {
                const r = SIM_ROLES[rKey];
                const active = role === rKey;
                return (
                  <button
                    key={rKey}
                    type="button"
                    onClick={() => handleRoleChange(rKey)}
                    className={`flex items-center gap-2 rounded-xl px-3.5 py-2 text-left transition-all ${
                      active
                        ? "bg-[#14171A] text-white shadow-xs"
                        : "bg-white text-[#4C5560] hover:bg-[#EFEDE6]"
                    }`}
                  >
                    {rKey === "u_exec" ? (
                      <Building2 className="h-4 w-4 shrink-0 text-[#F5C451]" />
                    ) : (
                      <UserCheck className="h-4 w-4 shrink-0 text-[#34B8A6]" />
                    )}
                    <div>
                      <div className="text-[12.5px] font-bold leading-tight">{r.title}</div>
                      <div
                        className={`font-mono text-[10.5px] ${
                          active ? "text-[#CBD5E1]" : "text-[#707985]"
                        }`}
                      >
                        {r.id}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Scenario Preset Chips */}
        <div className="mt-7 flex flex-wrap gap-2.5">
          {SIM_SCENARIOS.map((item) => {
            const active = item.id === scenario.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectScenario(item.id)}
                className={`group inline-flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-left text-[13.5px] font-semibold transition-all ${
                  active
                    ? "border-[#0F5E56] bg-[#0F5E56] text-white shadow-xs"
                    : "border-[#E4E0D5] bg-[#F7F6F2] text-[#14171A] hover:border-[#0F5E56]/50 hover:bg-white"
                }`}
              >
                <span>{item.chipLabel}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 font-mono text-[10.5px] font-medium ${
                    active
                      ? "bg-white/15 text-[#FEF08A]"
                      : item.restrictedForStaff
                        ? "bg-[#FDECEA] text-[#B43429]"
                        : "bg-white text-[#525A65]"
                  }`}
                >
                  {item.tag}
                </span>
              </button>
            );
          })}
        </div>

        {/* Browser Frame containing actual Perplexity x NotebookLM Hybrid UI */}
        <div className="mt-5 overflow-hidden rounded-2xl border border-[#D8D3C5] bg-[#FAF9F6] shadow-lg">
          {/* Simulated Browser Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E4E0D5] bg-[#EFECE4] px-4 py-2.5">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#D9483B]/75" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#F5C451]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#0F5E56]/75" />
              <div className="ml-2 flex items-center gap-1.5 rounded-lg border border-[#DBD6C9] bg-white px-3 py-1 font-mono text-[11.5px] text-[#4C5560]">
                <Lock className="h-3 w-3 text-[#0F5E56]" />
                <span>http://192.168.0.50:8780</span>
                <span className="hidden text-[#9CA3AF] sm:inline">· 사내 LAN 전용</span>
              </div>
            </div>
            <div className="flex items-center gap-2 font-mono text-[11px]">
              <span className="rounded-md bg-white px-2 py-1 text-[#14171A]">
                로그인: <strong>{roleInfo.name}</strong> ({roleInfo.title})
              </span>
              <span className="hidden rounded-md bg-[#0F5E56]/12 px-2 py-1 font-semibold text-[#0F5E56] md:inline">
                허용: {roleInfo.allowedScope}
              </span>
            </div>
          </div>

          {/* Main Split Workspace */}
          <div className="grid min-h-[470px] lg:grid-cols-12">
            {/* Left Thread Area */}
            <div
              className={`flex flex-col justify-between p-5 sm:p-7 ${
                paneOpen && !isBlocked ? "lg:col-span-7 lg:border-r lg:border-[#E4E0D5]" : "lg:col-span-12"
              }`}
            >
              <div>
                {/* Multi-turn Context Indicator */}
                {scenario.followupParent && (
                  <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#0F5E56]/25 bg-[#E6F2F0] px-3 py-1 text-[12px] font-semibold text-[#0F5E56]">
                    <CornerDownRight className="h-3.5 w-3.5" />
                    {scenario.followupParent}
                  </div>
                )}

                {/* User Question Header */}
                <h3 className="text-[20px] font-extrabold leading-[1.35] tracking-[-0.025em] text-[#14171A] sm:text-[23px]">
                  {scenario.question}
                </h3>

                {/* Status / Latency Meta Strip */}
                <div className="mt-3 flex flex-wrap items-center gap-2 text-[12px]">
                  <span className="inline-flex items-center gap-1 rounded-md bg-[#EFEDE6] px-2.5 py-1 font-mono text-[11px] font-medium text-[#4C5560]">
                    <Clock className="h-3.5 w-3.5 text-[#0F5E56]" />
                    검색 {scenario.searchLatencyMs}
                    {!isBlocked && ` · 로컬 LLM ${scenario.llmLatencySec}`}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md bg-[#0F5E56]/10 px-2.5 py-1 font-medium text-[#0F5E56]">
                    <Sparkles className="h-3.5 w-3.5" />
                    {scenario.modeBadge}
                  </span>
                  <span className="rounded-md border border-[#E4E0D5] bg-white px-2 py-1 font-mono text-[11px] text-[#707985]">
                    외부 전송 0 Byte
                  </span>
                </div>

                {/* Compact Source Cards Row (Perplexity style) */}
                {!isBlocked && (
                  <div className="mt-5">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#707985]">
                        인용된 사내 문서 ({scenario.sources.length}건 · 클릭하여 우측 원문 확인)
                      </span>
                      {!paneOpen && (
                        <button
                          type="button"
                          onClick={() => setPaneOpen(true)}
                          className="text-[12px] font-semibold text-[#0F5E56] underline underline-offset-2"
                        >
                          원문 형광펜 패널 열기
                        </button>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-2.5">
                      {scenario.sources.map((src) => {
                        const isSelected = paneOpen && activeSource?.id === src.id;
                        return (
                          <button
                            key={src.id}
                            type="button"
                            onClick={() => {
                              setSelectedSourceId(src.id);
                              setPaneOpen(true);
                            }}
                            className={`flex max-w-full items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                              isSelected
                                ? "border-[#0F5E56] bg-[#E6F2F0]/75 ring-1 ring-[#0F5E56]/30"
                                : "border-[#E4E0D5] bg-white hover:border-[#0F5E56]/50"
                            }`}
                          >
                            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#FEF08A] font-mono text-[12px] font-bold text-[#14171A]">
                              {src.citationIndex}
                            </span>
                            <div className="min-w-0">
                              <div className="truncate text-[13px] font-bold text-[#14171A]">
                                {src.title}
                              </div>
                              <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#707985]">
                                <span className="font-semibold text-[#0F5E56]">{src.version}</span>
                                <span>·</span>
                                <span>{src.dept}</span>
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Answer Body OR RBAC Block Shield */}
                <AnimatePresence mode="wait">
                  {isBlocked ? (
                    <motion.div
                      key="blocked"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22 }}
                      className="mt-6 rounded-2xl border border-[#D9483B]/35 bg-[#FDECEA]/75 p-5 sm:p-6"
                    >
                      <div className="flex items-start gap-3.5">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D9483B] text-white">
                          <ShieldBan className="h-5 w-5" />
                        </div>
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[16px] font-extrabold text-[#9A2319]">
                              열람 권한 없음 — 사내 기밀 문서 원천 차단됨
                            </span>
                            <span className="rounded bg-[#D9483B]/15 px-2 py-0.5 font-mono text-[11px] font-bold text-[#B43429]">
                              ACL LEAK: 0건
                            </span>
                          </div>
                          <p className="mt-2 text-[14px] leading-[1.65] text-[#5C241F]">
                            {scenario.refusalReason}
                          </p>
                          <div className="mt-4 flex flex-wrap items-center gap-3">
                            <button
                              type="button"
                              onClick={() => handleRoleChange("u_exec")}
                              className="inline-flex items-center gap-2 rounded-xl bg-[#14171A] px-4 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#0F5E56]"
                            >
                              <Building2 className="h-4 w-4 text-[#F5C451]" />
                              대표이사(u_exec) 계정으로 전환해 바로 확인하기
                            </button>
                            <span className="font-mono text-[11.5px] text-[#8A3B34]">
                              감사 로그 기록: blocked_acl_prefilter
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key={`${scenario.id}-${role}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22 }}
                      className="mt-6 space-y-4 text-[14.5px] leading-[1.75] text-[#22282F]"
                    >
                      {scenario.answerBlocks.map((block, bIdx) => {
                        if (block.type === "paragraph") {
                          return (
                            <p key={bIdx}>
                              {block.text}
                              {block.citation && (
                                <button
                                  type="button"
                                  onClick={() => handleCitationClick(block.citation!)}
                                  className="ml-1 inline-flex h-5 items-center rounded bg-[#FEF08A] px-1.5 font-mono text-[11px] font-bold text-[#14171A] transition-transform hover:scale-105"
                                  title="클릭하여 원문 형광펜 위치 확인"
                                >
                                  [{block.citation}]
                                </button>
                              )}
                            </p>
                          );
                        }
                        if (block.type === "bullet" && block.items) {
                          return (
                            <ul
                              key={bIdx}
                              className="space-y-2 rounded-xl border border-[#E4E0D5] bg-white p-4"
                            >
                              {block.items.map((li) => (
                                <li key={li.label} className="flex flex-wrap items-baseline gap-2">
                                  <span className="font-semibold text-[#0F5E56]">• {li.label}:</span>
                                  <span className="font-medium text-[#14171A]">{li.value}</span>
                                  {li.citation && (
                                    <button
                                      type="button"
                                      onClick={() => handleCitationClick(li.citation!)}
                                      className="inline-flex h-5 items-center rounded bg-[#FEF08A] px-1.5 font-mono text-[11px] font-bold text-[#14171A] hover:bg-[#F5C451]"
                                    >
                                      [{li.citation}]
                                    </button>
                                  )}
                                </li>
                              ))}
                            </ul>
                          );
                        }
                        if (block.type === "table" && block.tableHeaders && block.tableRows) {
                          return (
                            <div
                              key={bIdx}
                              className="overflow-x-auto rounded-xl border border-[#E4E0D5] bg-white"
                            >
                              <table className="w-full border-collapse text-left text-[13px]">
                                <thead>
                                  <tr className="border-b border-[#E4E0D5] bg-[#F7F6F2] text-[#4C5560]">
                                    {block.tableHeaders.map((h) => (
                                      <th key={h} className="px-3.5 py-2.5 font-bold">
                                        {h}
                                      </th>
                                    ))}
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-[#EFECE4]">
                                  {block.tableRows.map((row, rIdx) => (
                                    <tr key={rIdx}>
                                      {row.map((cell, cIdx) => (
                                        <td
                                          key={cIdx}
                                          className={`px-3.5 py-2.5 font-mono ${
                                            cIdx === 0
                                              ? "font-sans font-semibold text-[#14171A]"
                                              : cIdx === row.length - 1
                                                ? "bg-[#FEF08A]/35 font-bold text-[#0F5E56]"
                                                : "text-[#4C5560]"
                                          }`}
                                        >
                                          {cell}
                                        </td>
                                      ))}
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          );
                        }
                        return null;
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Bottom Verification Footer */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[#E4E0D5] pt-4 text-[12px] text-[#707985]">
                <span className="inline-flex items-center gap-1.5 text-[#0F5E56]">
                  <ShieldCheck className="h-4 w-4" />
                  CiteFix 출처 검증 통과 · 사내 로컬 LLM (exaone3.5:7.8b)
                </span>
                <span className="font-mono text-[11px]">시뮬레이션 체험 모드</span>
              </div>
            </div>

            {/* Right NotebookLM-style Slide-in Highlighted Source Viewer */}
            {paneOpen && !isBlocked && activeSource && (
              <motion.aside
                key={activeSource.id}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col justify-between border-t border-[#E4E0D5] bg-white p-5 sm:p-6 lg:col-span-5 lg:border-t-0"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 border-b border-[#EFECE4] pb-4">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="rounded bg-[#0F5E56] px-2 py-0.5 font-mono text-[10.5px] font-bold text-white">
                          {activeSource.format}
                        </span>
                        <span className="rounded bg-[#FEF08A] px-2 py-0.5 text-[11px] font-bold text-[#14171A]">
                          ★ 인용 구간 [{activeSource.citationIndex}]
                        </span>
                        <span className="font-mono text-[11px] text-[#707985]">
                          {activeSource.modifiedAt}
                        </span>
                      </div>
                      <h4 className="mt-2 flex items-center gap-1.5 text-[15px] font-extrabold text-[#14171A]">
                        <FileText className="h-4 w-4 shrink-0 text-[#0F5E56]" />
                        <span className="truncate">{activeSource.title}</span>
                      </h4>
                      <p className="mt-1 text-[12px] font-medium text-[#525A65]">
                        {activeSource.location}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setPaneOpen(false)}
                      className="rounded-lg p-1.5 text-[#707985] hover:bg-[#F7F6F2] hover:text-[#14171A]"
                      aria-label="원문 패널 닫기"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Document Passage Window with Yellow Highlight */}
                  <div className="custom-scroll mt-4 max-h-[290px] space-y-3 overflow-y-auto rounded-xl border border-[#E4E0D5] bg-[#FAF9F5] p-4 text-[13.5px] leading-[1.75]">
                    <p className="text-[#707985]">{activeSource.contextBefore}</p>

                    <div className="rounded-lg border-l-4 border-[#F5C451] bg-white p-3.5 text-[#14171A] shadow-2xs">
                      <div className="mb-1.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#92600A]">
                        ★ AI 답변 근거 원문 (자동 스크롤 하이라이트)
                      </div>
                      <p>{renderHighlightedPassage(activeSource.highlightedText, activeSource.highlights)}</p>
                    </div>

                    <p className="text-[#707985]">{activeSource.contextAfter}</p>
                  </div>
                </div>

                {/* NAS Path & One-Click Copy */}
                <div className="mt-4 rounded-xl border border-[#E4E0D5] bg-[#F7F6F2] p-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#4C5560]">
                      <FolderOpen className="h-3.5 w-3.5 text-[#0F5E56]" />
                      원본 NAS 경로 (이중 RBAC 확인)
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopyPath(activeSource.path)}
                      className="inline-flex items-center gap-1 rounded-md border border-[#D8D3C5] bg-white px-2.5 py-1 text-[11.5px] font-semibold text-[#14171A] transition-colors hover:border-[#0F5E56] hover:text-[#0F5E56]"
                    >
                      {copiedPath ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#0F5E56]" />
                          복사됨
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          경로 복사
                        </>
                      )}
                    </button>
                  </div>
                  <p className="mt-1.5 truncate font-mono text-[11.5px] text-[#525A65]" title={activeSource.path}>
                    {activeSource.path}
                  </p>
                </div>
              </motion.aside>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
