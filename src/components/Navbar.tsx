"use client";

import { useState } from "react";
import { Menu, X, ArrowUpRight, ShieldCheck } from "lucide-react";

const NAV_LINKS = [
  { href: "#problem", label: "현장 문제" },
  { href: "#simulator", label: "라이브 체험" },
  { href: "#capabilities", label: "핵심 기능" },
  { href: "#fluid-compute", label: "유휴 분산" },
  { href: "#benchmarks", label: "실측 성능" },
  { href: "#deployment", label: "도입 가이드" },
];

export function OfficeNodeLogo({ dark = false }: { dark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="30"
          height="30"
          rx="8"
          fill={dark ? "#161B1E" : "#0F5E56"}
          stroke={dark ? "#2B363C" : "#0A4640"}
          strokeWidth="1.5"
        />
        <rect x="7" y="7" width="11" height="14" rx="2.5" stroke="#F7F6F2" strokeWidth="1.8" />
        <path d="M10 11.5H15" stroke="#F5C451" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M10 15.5H14" stroke="#F7F6F2" strokeOpacity="0.7" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="22" cy="21" r="4" fill="#F5C451" />
        <path d="M18 16L20 18.2" stroke="#34B8A6" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
      <span
        className={`font-display text-[17px] font-extrabold tracking-[-0.03em] ${
          dark ? "text-[#F7F6F2]" : "text-[#14171A]"
        }`}
      >
        OfficeNode{" "}
        <span className={dark ? "text-[#34B8A6]" : "text-[#0F5E56]"}>AI</span>
      </span>
    </span>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E4E0D5]/90 bg-[#F7F6F2]/88 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#" className="focus:outline-none" aria-label="OfficeNode AI 홈으로 이동">
          <OfficeNodeLogo />
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="주요 메뉴">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[14px] font-medium text-[#4C5560] transition-colors hover:text-[#14171A]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E0D5] bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-[#0F5E56]">
            <ShieldCheck className="h-3.5 w-3.5" />
            AIR-GAPPED
          </span>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0F5E56] px-4 py-2 text-[13.5px] font-semibold text-white shadow-xs transition-all hover:bg-[#0A4640]"
          >
            무료 파일럿 문의
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E4E0D5] bg-white text-[#14171A] md:hidden"
          aria-label="메뉴 열기"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#E4E0D5] bg-[#F7F6F2] px-4 pb-5 pt-3 md:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-[15px] font-medium text-[#14171A] hover:bg-[#EFEDE6]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0F5E56] px-4 py-3 text-[14px] font-semibold text-white"
            >
              무료 파일럿 · 시연 문의
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
