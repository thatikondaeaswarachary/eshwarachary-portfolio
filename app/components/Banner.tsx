"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

const TOP_SKILLS = ["SQL", "Founder", "Machine Learning"];

const AMBIENT_STARS = [
  { top: "18%", left: "14%", delay: "0s" },
  { top: "24%", left: "78%", delay: "1.2s" },
  { top: "42%", left: "88%", delay: "2.4s" },
  { top: "64%", left: "10%", delay: "0.8s" },
  { top: "74%", left: "68%", delay: "1.9s" },
  { top: "30%", left: "48%", delay: "3.1s" },
];

export default function Banner(): React.JSX.Element {
  const spotlightRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    const el = spotlightRef.current;
    if (!el) return;
    const rect = event.currentTarget.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    el.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      onPointerMove={handlePointerMove}
      className="relative overflow-hidden pt-28 sm:pt-36 pb-16 sm:pb-24 px-4 sm:px-6 border-b border-white/[0.08]"
    >
      {/* Stylish Animated Background Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 z-0"
      >
        {/* Subtle masked grid */}
        <div className="absolute inset-0 bg-hero-grid" />

        {/* Interactive pointer spotlight */}
        <div
          ref={spotlightRef}
          className="hidden md:block absolute inset-0 opacity-60 transition-opacity duration-500"
          style={{
            background:
              "radial-gradient(520px circle at var(--spot-x, 55%) var(--spot-y, 35%), rgba(139, 92, 246, 0.14), transparent 70%)",
          }}
        />

        {/* Animated aurora orbs */}
        <div className="animate-aurora-one absolute -top-24 -left-16 w-72 sm:w-96 h-72 sm:h-96 rounded-full bg-violet-600/20 blur-3xl" />
        <div className="animate-aurora-two absolute top-1/4 -right-20 w-72 sm:w-[28rem] h-72 sm:h-[28rem] rounded-full bg-indigo-500/15 blur-3xl" />

        {/* Subtle horizon light sweep */}
        <div className="absolute inset-x-0 bottom-0 h-px overflow-hidden">
          <div className="animate-beam-sweep w-1/3 h-full bg-gradient-to-r from-transparent via-violet-400/70 to-transparent" />
        </div>

        {/* Twinkling micro-nodes */}
        {AMBIENT_STARS.map((star, index) => (
          <span
            key={index}
            className="animate-twinkle absolute w-1 h-1 rounded-full bg-violet-300/70"
            style={{
              top: star.top,
              left: star.left,
              animationDelay: star.delay,
            }}
          />
        ))}
      </div>

      {/* Foreground Content */}
      <div className="container mx-auto max-w-5xl relative z-10">
        <div className="flex flex-col-reverse md:flex-row md:items-center md:justify-between gap-8 md:gap-12">
          <div className="flex-1 min-w-0 space-y-5 animate-fade-up">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-400/25 text-xs sm:text-sm text-violet-200 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Tallada, Telangana, India · Founder &amp; CEO at EHBVS Solutions</span>
            </div>

            <h1
              id="hero-heading"
              className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] bg-gradient-to-br from-white via-zinc-100 to-violet-300 bg-clip-text text-transparent"
            >
              Eshwarachary Thatikonda
            </h1>

            <p className="text-lg sm:text-xl text-zinc-200 font-medium">
              AI/ML Engineer, Full Stack &amp; Android Developer
            </p>

            <p className="text-sm sm:text-base text-zinc-400 max-w-2xl leading-relaxed">
              Founder of EHBVS Solutions. Training in full stack development at
              NxtWave&apos;s CCBP 4.0 (IRC 4.0), building practical AI/ML,
              Python, SQL, and mobile applications while taking on real-world
              engineering challenges.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="#contact"
                className="px-4 py-2.5 rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white text-sm font-medium shadow-lg shadow-violet-950/50 transition-all"
              >
                Get in touch
              </Link>
              <a
                href="https://github.com/thatikondaeaswarachary"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-zinc-200 text-sm font-medium transition-colors"
              >
                GitHub ↗
              </a>
              <a
                href="https://www.linkedin.com/in/eshwarachary-thatikonda-66468a375"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-zinc-200 text-sm font-medium transition-colors"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>

          {/* Portrait with subtle animated halo ring */}
          <div className="shrink-0 self-start md:self-center">
            <div className="relative w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44 rounded-2xl p-[1.5px] overflow-hidden shadow-2xl shadow-violet-950/40">
              <div
                aria-hidden="true"
                className="animate-orbit-slow absolute -inset-[50%] bg-[conic-gradient(from_0deg,transparent_0deg,rgba(167,139,250,0.65)_90deg,transparent_180deg,rgba(99,102,241,0.5)_270deg,transparent_360deg)]"
              />
              <div className="relative w-full h-full rounded-[14px] bg-[#110e1c] p-2 overflow-hidden">
                <Image
                  src="/assets/me.png"
                  alt="Eshwarachary Thatikonda - Founder of EHBVS Solutions"
                  width={200}
                  height={200}
                  className="w-full h-full object-contain"
                  priority
                />
              </div>
            </div>
          </div>
        </div>

        {/* Top Skills Bar */}
        <div className="mt-10 pt-6 border-t border-white/[0.08] flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          <span className="text-zinc-500 font-medium">Top Skills</span>
          {TOP_SKILLS.map((skill) => (
            <span key={skill} className="text-zinc-200 font-medium">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
