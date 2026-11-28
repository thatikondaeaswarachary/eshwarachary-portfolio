"use client";

import { useEffect, useRef, useState } from "react";

const TAGLINE_LINES = [
  "Combining computer science study,",
  "hands on project engineering,",
  "and verified software delivery.",
];

const INDEXED_LINES = TAGLINE_LINES.reduce<
  Array<Array<{ word: string; globalIndex: number }>>
>((acc, line) => {
  const offset = acc.reduce((sum, items) => sum + items.length, 0);
  const words = line.split(" ").map((word, index) => ({
    word,
    globalIndex: offset + index,
  }));
  acc.push(words);
  return acc;
}, []);

const TOTAL_WORDS = INDEXED_LINES.reduce((sum, items) => sum + items.length, 0);

export default function TaglineReveal(): React.JSX.Element {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCount, setActiveCount] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      const frame = requestAnimationFrame(() =>
        setActiveCount(TOTAL_WORDS)
      );
      return () => cancelAnimationFrame(frame);
    }

    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 800;
      const start = viewportHeight * 0.85;
      const end = viewportHeight * 0.25;
      const progress = Math.min(
        1,
        Math.max(0, (start - rect.top) / Math.max(1, start - end))
      );
      const nextCount = Math.round(progress * TOTAL_WORDS);
      setActiveCount((prev) => Math.max(prev, nextCount));
    };

    const scheduleUpdate = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          scheduleUpdate();
        }
      },
      { threshold: 0 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Engineering focus statement"
      className="py-16 md:py-24 px-4 md:px-6 bg-[#131209]/80 backdrop-blur-sm"
    >
      <div className="container mx-auto max-w-5xl">
        <p className="caption-1 text-[#9B9B9B] mb-6">Engineering direction</p>
        <h2 className="heading-4 md:heading-2 max-w-[680px]">
          {INDEXED_LINES.map((words, lineIdx) => (
            <span key={lineIdx} className="block">
              {words.map((item, wordIdx) => {
                const isActive = item.globalIndex < activeCount;
                return (
                  <span
                    key={item.globalIndex}
                    className={`inline-block transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:opacity-100 ${
                      isActive ? "opacity-100 text-white" : "opacity-30 text-white"
                    }`}
                  >
                    {item.word}
                    {wordIdx < words.length - 1 ? "\u00A0" : ""}
                  </span>
                );
              })}
            </span>
          ))}
        </h2>
      </div>
    </section>
  );
}
