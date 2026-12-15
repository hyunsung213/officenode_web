"use client";

import { useEffect } from "react";

export default function SectionScroll() {
  useEffect(() => {
    const header = document.querySelector("header");
    const sections = Array.from(document.querySelectorAll("main > section, footer"));
    if (!header) return;

    let distance = 0;
    let lastWheel = 0;
    let lastStep = 0;
    let settling = false;
    let unlock: number;

    function finishScroll() {
      window.clearTimeout(unlock);
      settling = false;
      distance = 0;
    }

    const onWheel = (event: WheelEvent) => {
      if (
        event.defaultPrevented || !event.cancelable || event.ctrlKey || event.shiftKey ||
        Math.abs(event.deltaY) <= Math.abs(event.deltaX) ||
        document.querySelector("dialog[open]") ||
        (event.target instanceof Element && event.target.closest("textarea, select, pre"))
      ) return;

      const now = performance.now();
      const gap = now - lastWheel;
      lastWheel = now;
      // Ignore the fading tail of a trackpad swipe after the snap finishes.
      if (gap > 120) lastStep = 0;
      if (settling || (lastStep === Math.sign(event.deltaY) && Math.abs(event.deltaY) < 36)) {
        event.preventDefault();
        return;
      }

      // Only take a step at the edge of a section. Long sections scroll freely inside.
      const down = event.deltaY > 0;
      const top = header.getBoundingClientRect().bottom;
      const edge = sections.findIndex((section) => {
        const rect = section.getBoundingClientRect();
        return Math.abs(down ? rect.bottom - window.innerHeight : rect.top - top) < 2;
      });
      if (edge === -1) return;
      const target = sections[edge + (down ? 1 : -1)];
      if (!target) return;

      event.preventDefault();
      if (gap > 160 || Math.sign(distance) !== Math.sign(event.deltaY)) distance = 0;
      distance += event.deltaY;
      if (event.deltaMode === WheelEvent.DOM_DELTA_PIXEL && Math.abs(distance) < 36) return;

      settling = true;
      lastStep = Math.sign(event.deltaY);
      target.scrollIntoView({ block: down ? "start" : "end" });
      // Fallback for browsers without scrollend.
      window.clearTimeout(unlock);
      unlock = window.setTimeout(finishScroll, 850);
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    document.addEventListener("scrollend", finishScroll);
    return () => {
      window.removeEventListener("wheel", onWheel);
      document.removeEventListener("scrollend", finishScroll);
      window.clearTimeout(unlock);
    };
  }, []);

  return null;
}
