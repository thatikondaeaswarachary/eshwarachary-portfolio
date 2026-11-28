"use client";

import { useEffect, useRef, useState } from "react";

interface TaglineWord {
  word: string;
  index: number;
}

const RAW_LINES = [
  ["Ship", "AI", "and", "full", "stack", "products"],
  ["backed", "by", "clean", "SQL", "and", "real", "delivery."],
];

const TAGLINE_LINES: TaglineWord[][] = (() => {
  let cursor = 0;
  return RAW_LINES.map((line) =>
    line.map((word) => {
      const entry = { word, index: cursor };
      cursor += 1;
      return entry;
    })
  );
})();

const TOTAL_WORDS = RAW_LINES.reduce((sum, line) => sum + line.length, 0);

export default function TaglineReveal(): React.JSX.Element {
  const sectionRef = useRef<HTMLElement>(null);
  const [revealedCount, setRevealedCount] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      const frame = requestAnimationFrame(() => setRevealedCount(TOTAL_WORDS));
      return () => cancelAnimationFrame(frame);
    }

    let frameId = 0;

    const updateProgress = () => {
      frameId = 0;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 1;
      const start = viewportHeight * 0.85;
      const end = viewportHeight * 0.25;
      const rawProgress = (start - rect.top) / (start - end);
      const clamped = Math.max(0, Math.min(1, rawProgress));
      const nextCount = Math.round(clamped * TOTAL_WORDS);
      setRevealedCount((prev) => (prev === nextCount ? prev : nextCount));
    };

    const scheduleUpdate = () => {
      if (frameId === 0) {
        frameId = requestAnimationFrame(updateProgress);
      }
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (frameId !== 0) cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="tagline-heading"
      className="py-16 md:py-24 px-4 md:px-6 bg-[#131209]"
    >
      <div className="container mx-auto max-w-5xl">
        <div className="max-w-[680px]">
          <p className="caption-1 text-[#9B9B9B] mb-4">Core promise</p>
          <h2 id="tagline-heading" className="heading-3 md:heading-2 text-white">
            {TAGLINE_LINES.map((line, lineIndex) => (
              <span key={lineIndex} className="block">
                {line.map(({ word, index }) => {
                  const isActive = index < revealedCount;

                  return (
                    <span
                      key={index}
                      className={`inline-block mr-2 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isActive ? "opacity-100" : "opacity-30"
                      }`}
                    >
                      {word}
                    </span>
                  );
                })}
              </span>
            ))}
          </h2>
        </div>
      </div>
    </section>
  );
}
