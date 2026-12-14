"use client";

import { useState, type FormEvent } from "react";
import {
  ChevronDown,
  Mail,
  Copy,
  Check,
  Send,
  ShieldCheck,
  ExternalLink,
} from "lucide-react";
import { CONTACT_EMAIL, FAQ_ITEMS } from "@/data/siteData";

const TEAM_SIZES = ["1~10인", "10~30인", "30~100인", "100인 이상"];
const DOC_VOLUMES = ["10 GB 이하", "10~100 GB", "100~500 GB", "500 GB 이상"];
const FORMAT_OPTIONS = ["HWP / HWPX", "PDF / 스캔본", "Excel / 구형 오피스", "사내 DRM 문서"];

interface PreparedInquiry {
  subject: string;
  summaryText: string;
}

export default function FaqContactSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Form State
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [teamSize, setTeamSize] = useState("10~30인");
  const [docVolume, setDocVolume] = useState("10~100 GB");
  const [formats, setFormats] = useState<string[]>(["HWP / HWPX", "PDF / 스캔본"]);
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [prepared, setPrepared] = useState<PreparedInquiry | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const toggleFormat = (fmt: string) => {
    setFormats((prev) =>
      prev.includes(fmt) ? prev.filter((item) => item !== fmt) : [...prev, fmt]
    );
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          company,
          email,
          teamSize,
          docVolume,
          formats,
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || "입력 내용을 다시 확인해 주세요.");
      } else {
        setPrepared({
          subject: data.subject,
          summaryText: data.summaryText,
        });
      }
    } catch {
      setErrorMsg("네트워크 오류가 발생했습니다. 아래 이메일로 직접 문의해 주세요.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyText = async (text: string, target: "email" | "summary") => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback no-op
    }
    if (target === "email") {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } else {
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 1800);
    }
  };

  const mailtoHref = prepared
    ? `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(prepared.subject)}&body=${encodeURIComponent(
        prepared.summaryText
      )}`
    : `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("[OfficeNode AI] 도입 · 파일럿 문의")}`;

  return (
    <section id="faq" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-12">
          {/* Left Column: FAQ Accordion */}
          <div className="lg:col-span-6">
            <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0F5E56]">
              FREQUENTLY ASKED QUESTIONS
            </p>
            <h2 className="mt-3 text-[28px] font-extrabold leading-[1.22] tracking-[-0.03em] text-[#14171A] sm:text-[34px]">
              현장에서 가장 자주 묻는
              <br />
              보안·운영 질문
            </h2>

            <div className="mt-8 divide-y divide-[#E4E0D5] border-y border-[#E4E0D5]">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left"
                    >
                      <span className="text-[15.5px] font-bold leading-[1.45] text-[#14171A]">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#707985] transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[#0F5E56]" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-5 pr-6 text-[14.5px] leading-[1.7] text-[#4C5560]">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Free Pilot / Demo Inquiry Form */}
          <div id="contact" className="scroll-mt-24 lg:col-span-6">
            <div className="rounded-2xl border border-[#D8D3C5] bg-[#F7F6F2] p-6 shadow-sm sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0F5E56] px-3 py-1 font-mono text-[11px] font-bold text-white">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  FREE PILOT &amp; DEMO
                </span>
                <button
                  type="button"
                  onClick={() => handleCopyText(CONTACT_EMAIL, "email")}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8D3C5] bg-white px-3 py-1.5 font-mono text-[12px] font-medium text-[#14171A] hover:border-[#0F5E56]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#0F5E56]" />
                  {CONTACT_EMAIL}
                  {copiedEmail ? (
                    <Check className="h-3.5 w-3.5 text-[#0F5E56]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-[#707985]" />
                  )}
                </button>
              </div>

              <h3 className="mt-4 text-[24px] font-extrabold tracking-[-0.025em] text-[#14171A]">
                무료 파일럿 · 현장 시연 문의
              </h3>
              <p className="mt-2 text-[14px] leading-[1.65] text-[#4C5560]">
                보유 중인 문서 규모와 사용 환경을 남겨 주시면, 우리 회사에 맞는 구성안과 현장
                시연 일정을{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-mono font-semibold text-[#0F5E56] underline underline-offset-2"
                >
                  {CONTACT_EMAIL}
                </a>
                로 빠르게 회신드립니다.
              </p>

              {prepared ? (
                <div className="mt-6 rounded-xl border border-[#0F5E56]/40 bg-white p-5">
                  <div className="flex items-center gap-2 text-[15px] font-extrabold text-[#0F5E56]">
                    <Check className="h-5 w-5" />
                    문의서가 깔끔하게 정리되었습니다!
                  </div>
                  <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#4C5560]">
                    아래 버튼을 누르면 메일 앱이 자동 작성되어 바로 발송할 수 있으며, 웹메일을
                    쓰시는 경우 원클릭으로 본문을 복사해{" "}
                    <strong className="font-mono text-[#14171A]">{CONTACT_EMAIL}</strong>로 보내실
                    수 있습니다.
                  </p>

                  <pre className="mt-4 max-h-48 overflow-auto rounded-lg border border-[#E4E0D5] bg-[#FAF9F5] p-3.5 font-mono text-[12px] leading-[1.6] text-[#22282F] whitespace-pre-wrap">
                    {prepared.summaryText}
                  </pre>

                  <div className="mt-4 flex flex-wrap gap-2.5">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#0F5E56] px-4 py-2.5 text-[13.5px] font-bold text-white hover:bg-[#0A4640]"
                    >
                      <ExternalLink className="h-4 w-4" />
                      메일 앱으로 바로 발송
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopyText(prepared.summaryText, "summary")}
                      className="inline-flex items-center gap-2 rounded-xl border border-[#CFC9BA] bg-white px-4 py-2.5 text-[13.5px] font-semibold text-[#14171A] hover:border-[#14171A]"
                    >
                      {copiedSummary ? (
                        <>
                          <Check className="h-4 w-4 text-[#0F5E56]" />
                          문의 내용 복사됨
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          문의 내용 복사
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setPrepared(null)}
                      className="ml-auto text-[12.5px] font-semibold text-[#707985] hover:text-[#14171A]"
                    >
                      다시 작성
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-[12.5px] font-bold text-[#14171A]">
                        담당자 성함 *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="홍길동"
                        className="mt-1.5 w-full rounded-xl border border-[#D8D3C5] bg-white px-3.5 py-2.5 text-[14px] text-[#14171A] outline-none focus:border-[#0F5E56]"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-company" className="block text-[12.5px] font-bold text-[#14171A]">
                        회사 / 기관명
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="(주)○○정밀"
                        className="mt-1.5 w-full rounded-xl border border-[#D8D3C5] bg-white px-3.5 py-2.5 text-[14px] text-[#14171A] outline-none focus:border-[#0F5E56]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-[12.5px] font-bold text-[#14171A]">
                      회신 받으실 이메일 *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.co.kr"
                      className="mt-1.5 w-full rounded-xl border border-[#D8D3C5] bg-white px-3.5 py-2.5 text-[14px] text-[#14171A] outline-none focus:border-[#0F5E56]"
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <span className="block text-[12.5px] font-bold text-[#14171A]">예상 사용 인원</span>
                      <div className="mt-1.5 grid grid-cols-2 gap-1.5">
                        {TEAM_SIZES.map((sz) => (
                          <button
                            key={sz}
                            type="button"
                            onClick={() => setTeamSize(sz)}
                            className={`rounded-lg border px-2.5 py-2 text-[12.5px] font-semibold transition-colors ${
                              teamSize === sz
                                ? "border-[#0F5E56] bg-[#0F5E56] text-white"
                                : "border-[#D8D3C5] bg-white text-[#4C5560] hover:border-[#0F5E56]/50"
                            }`}
                          >
                            {sz}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="block text-[12.5px] font-bold text-[#14171A]">보유 문서 규모</span>
                      <div className="mt-1.5 grid grid-cols-2 gap-1.5">
                        {DOC_VOLUMES.map((vol) => (
                          <button
                            key={vol}
                            type="button"
                            onClick={() => setDocVolume(vol)}
                            className={`rounded-lg border px-2.5 py-2 text-[12.5px] font-semibold transition-colors ${
                              docVolume === vol
                                ? "border-[#0F5E56] bg-[#0F5E56] text-white"
                                : "border-[#D8D3C5] bg-white text-[#4C5560] hover:border-[#0F5E56]/50"
                            }`}
                          >
                            {vol}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <span className="block text-[12.5px] font-bold text-[#14171A]">
                      주요 문서 포맷 (복수 선택)
                    </span>
                    <div className="mt-1.5 flex flex-wrap gap-2">
                      {FORMAT_OPTIONS.map((fmt) => {
                        const checked = formats.includes(fmt);
                        return (
                          <button
                            key={fmt}
                            type="button"
                            onClick={() => toggleFormat(fmt)}
                            className={`rounded-lg border px-3 py-1.5 text-[12.5px] font-semibold transition-colors ${
                              checked
                                ? "border-[#14171A] bg-[#14171A] text-white"
                                : "border-[#D8D3C5] bg-white text-[#4C5560] hover:border-[#14171A]/40"
                            }`}
                          >
                            {fmt}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-msg" className="block text-[12.5px] font-bold text-[#14171A]">
                      문의 내용 (선택)
                    </label>
                    <textarea
                      id="contact-msg"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="예: 20명 규모 제조업 사무실입니다. NAS HWPX/PDF 문서 위주로 시연 및 파일럿 가능 여부 문의드립니다."
                      className="mt-1.5 w-full rounded-xl border border-[#D8D3C5] bg-white px-3.5 py-2.5 text-[14px] text-[#14171A] outline-none focus:border-[#0F5E56]"
                    />
                  </div>

                  {errorMsg && (
                    <p className="rounded-lg bg-[#FDECEA] px-3 py-2 text-[13px] font-semibold text-[#B43429]">
                      {errorMsg}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#0F5E56] px-5 py-3.5 text-[14.5px] font-bold text-white shadow-xs transition-all hover:bg-[#0A4640] disabled:opacity-60"
                    >
                      <Send className="h-4 w-4" />
                      {submitting ? "문의서 정리 중..." : "문의서 작성 완료하기"}
                    </button>
                    <a
                      href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("[OfficeNode AI] 도입 · 시연 문의")}`}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#CFC9BA] bg-white px-4 py-3.5 text-[13.5px] font-semibold text-[#14171A] hover:border-[#14171A]"
                    >
                      <Mail className="h-4 w-4 text-[#0F5E56]" />
                      바로 메일 쓰기
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
