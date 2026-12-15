"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Brand from "./Brand";

const menu = [
  ["#home", "소개"],
  ["#fluid-compute", "작동 원리"],
  ["#simulator", "AI 체험"],
  ["#specs", "도입 사양"],
  ["#faq", "FAQ"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header
      className="navbar"
      data-solid={scrolled || open}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <div className="nav-inner wrap" onClick={(e) => {
        if ((e.target as Element).closest("a")) setOpen(false);
      }}>
        <Brand />
        <a className="btn btn-primary btn-sm contact-link" href="#contact">
          도입 문의 <ArrowUpRight size={16} />
        </a>
        <button
          className="menu-toggle icon-btn"
          aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
          aria-controls="main-menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          ref={toggle}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="main-menu" aria-label="주요 메뉴" data-open={open}>
          {menu.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
        </nav>
      </div>
    </header>
  );
}
