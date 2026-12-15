"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

const SLIDE_MS = 5000;

const slides = [
  {
    heading: "추가 서버 없이,",
    lead: "우리 회사 ",
    accent: "로컬 AI.",
    description: <>지금 쓰는 사무실 PC로 시작하세요.<br />문서 검색부터 AI 답변까지 모두 사내에서.</>,
    image: "/office-pc.webp",
    alt: "파란 화면으로 활짝 웃는 사무실 PC와 노란 문서 폴더",
    cta: "직접 체험하기",
    href: "#simulator",
  },
  {
    heading: "우리 회사 문서는",
    lead: "",
    accent: "회사 안에서만.",
    description: <>문서 검색부터 답변 생성까지 사내망에서.<br />내게 열람 권한이 있는 문서만 참고합니다.</>,
    image: "/private-folder.webp",
    alt: "파란 자물쇠가 달린 사내 문서 폴더",
    cta: "작동 원리 보기",
    href: "#fluid-compute",
  },
  {
    heading: "답을 찾았다면,",
    lead: "원문도 ",
    accent: "한눈에.",
    description: <>어떤 문서의 몇 페이지에서 찾았을까요?<br />답변의 출처를 눌러 근거까지 확인하세요.</>,
    image: "/document-search.webp",
    alt: "원문에서 답변의 근거를 찾아 강조하는 돋보기",
    cta: "원문 확인해 보기",
    href: "#simulator",
  },
];

export default function HeroSection() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [linkActive, setLinkActive] = useState(false);
  const hero = useRef<HTMLElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const slide = slides[index];
  const playing = visible && !paused && !linkActive;

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setPaused(motion.matches);
    updateMotion();
    motion.addEventListener("change", updateMotion);

    let inView = false;
    const updateVisibility = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= 0.25;
      updateVisibility();
    }, { threshold: 0.25 });
    observer.observe(hero.current!);
    document.addEventListener("visibilitychange", updateVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", updateVisibility);
      motion.removeEventListener("change", updateMotion);
    };
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => setIndex((index + 1) % slides.length), SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [index, playing]);

  function step(direction: number) {
    setIndex((current) => (current + direction + slides.length) % slides.length);
  }

  return (
    <section
      ref={hero}
      id="home"
      className="hero"
      aria-label="OfficeNode AI 제품 소개"
      aria-roledescription="슬라이드"
      data-index={index}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === "ArrowRight") step(1);
      }}
      onTouchStart={(e) => {
        const { clientX: x, clientY: y } = e.touches[0];
        touch.current = e.touches.length === 1 ? { x, y } : null;
      }}
      onTouchEnd={(e) => {
        if (!touch.current) return;
        const dx = e.changedTouches[0].clientX - touch.current.x;
        const dy = e.changedTouches[0].clientY - touch.current.y;
        if (Math.abs(dx) > 50 && Math.abs(dx) > 2 * Math.abs(dy)) step(dx < 0 ? 1 : -1);
        touch.current = null;
      }}
    >
      <div className="hero-main wrap">
        <div className="hero-copy" aria-live={playing ? "off" : "polite"} aria-atomic="true">
          <div key={index} className="hero-message">
            <h1>{slide.heading}<br />{slide.lead}<em>{slide.accent}</em></h1>
            <p>{slide.description}</p>
          </div>
          <a
            className="pill primary"
            href={slide.href}
            onFocus={(e) => setLinkActive(e.currentTarget.matches(":focus-visible"))}
            onBlur={() => setLinkActive(false)}
            onPointerEnter={(e) => { if (e.pointerType === "mouse") setLinkActive(true); }}
            onPointerLeave={(e) => setLinkActive(e.currentTarget.matches(":focus-visible"))}
          >
            {slide.cta}<ArrowRight size={21} />
          </a>
        </div>
        <div className="hero-art">
          {slides.map(({ image, alt }, i) => (
            <Image
              key={image} src={image} alt={alt} width={1402} height={1122}
              priority={i === 0} draggable={false} aria-hidden={i !== index}
            />
          ))}
        </div>
      </div>
      <div className="hero-foot wrap">
        <div className="pager">
          <button className="circle" onClick={() => step(-1)} aria-label="이전 장면"><ChevronLeft size={20} /></button>
          <button className="circle" onClick={() => step(1)} aria-label="다음 장면"><ChevronRight size={20} /></button>
          <span className="page-count" aria-hidden="true">
            0{index + 1}
            <span className="track">
              <span key={index} className={playing ? "countdown" : ""} style={{ animationDuration: SLIDE_MS + "ms" }} />
            </span>
            <span>0{slides.length}</span>
          </span>
          <button
            className="circle playback"
            onClick={() => setPaused(!paused)}
            aria-label={paused ? "자동 재생 시작" : "자동 재생 일시정지"}
          >
            {paused ? <Play size={15} fill="currentColor" /> : <Pause size={15} fill="currentColor" />}
          </button>
        </div>
        <a className="scroll-link" href="#fluid-compute" aria-label="아래로 스크롤해 작동 원리 보기">
          Scroll down <ChevronDown size={19} />
        </a>
      </div>
    </section>
  );
}
