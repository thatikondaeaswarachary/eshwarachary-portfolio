"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import {
  ArrowRight,
  CheckCircle,
  Cpu,
  Database,
  DeviceMobile,
  Globe,
} from "@phosphor-icons/react/ssr";

const AMBIENT_NODES = [
  { top: "16%", left: "12%", delay: "0s" },
  { top: "24%", left: "78%", delay: "1.1s" },
  { top: "48%", left: "90%", delay: "2.2s" },
  { top: "68%", left: "14%", delay: "0.7s" },
  { top: "76%", left: "66%", delay: "1.8s" },
  { top: "32%", left: "50%", delay: "2.9s" },
];

const HERO_CAPABILITIES = [
  { label: "AI and ML", icon: Cpu },
  { label: "Full Stack", icon: Globe },
  { label: "SQL Systems", icon: Database },
  { label: "Android", icon: DeviceMobile },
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
      className="relative overflow-hidden pt-24 pb-16 md:pb-24 px-4 md:px-6 bg-[#000000]"
    >
      {/* Layered Animated Atmospheric Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-hero-grid" />

        {/* Pointer interactive spotlight */}
        <div
          ref={spotlightRef}
          className="hidden md:block absolute inset-0 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            background:
              "radial-gradient(560px circle at var(--spot-x, 60%) var(--spot-y, 35%), rgba(139, 92, 246, 0.16), transparent 70%)",
          }}
        />

        {/* Ambient aurora light blobs */}
        <div className="animate-aurora-one absolute -top-24 -left-20 w-80 md:w-[440px] h-80 md:h-[440px] rounded-full bg-violet-600/20 blur-3xl" />
        <div className="animate-aurora-two absolute top-1/4 -right-24 w-80 md:w-[460px] h-80 md:h-[460px] rounded-full bg-indigo-500/15 blur-3xl" />
        <div className="animate-aurora-one absolute -bottom-24 left-1/3 w-72 h-72 rounded-full bg-amber-300/[0.06] blur-3xl" />

        {/* Concentric orbital geometry */}
        <svg
          viewBox="0 0 800 800"
          fill="none"
          className="animate-orbit-slow absolute right-[-220px] top-[-120px] w-[640px] h-[640px] opacity-40"
        >
          <circle
            cx="400"
            cy="400"
            r="260"
            stroke="rgba(255,255,255,0.08)"
            strokeDasharray="6 10"
          />
          <circle
            cx="400"
            cy="400"
            r="350"
            stroke="rgba(167,139,250,0.12)"
            strokeDasharray="2 12"
          />
        </svg>

        {/* Twinkling star nodes */}
        {AMBIENT_NODES.map((node, index) => (
          <span
            key={index}
            className="animate-twinkle absolute w-1 h-1 rounded-full bg-white/70"
            style={{
              top: node.top,
              left: node.left,
              animationDelay: node.delay,
            }}
          />
        ))}

        {/* Bottom horizon shimmer */}
        <div className="absolute inset-x-0 bottom-0 h-px overflow-hidden">
          <div className="animate-beam-sweep w-1/3 h-full bg-gradient-to-r from-transparent via-violet-400/60 to-transparent" />
        </div>
      </div>

      {/* Foreground Content */}
      <div className="container mx-auto max-w-5xl pt-8 md:pt-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div
              className="animate-hero-enter w-fit inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#181818]/90 border border-[#272727]"
              style={{ animationDelay: "0ms" }}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <p className="caption-1 text-white">
                Eshwarachary Thatikonda · Founder of EHBVS Solutions
              </p>
            </div>

            <h1
              id="hero-heading"
              className="animate-hero-enter heading-3 md:heading-1 max-w-[680px] bg-gradient-to-r from-[#FFFFFF] to-[#9B9B9B] bg-clip-text text-transparent"
              style={{ animationDelay: "80ms" }}
            >
              Ship AI and web products
              <br />
              built for real delivery
            </h1>

            <p
              className="animate-hero-enter body-3 md:title-2 text-[#9B9B9B] max-w-[680px]"
              style={{ animationDelay: "160ms" }}
            >
              Partner with Eshwarachary Thatikonda in Tallada, Telangana to
              build Python machine learning systems, full stack web software,
              SQL pipelines, and Android applications.
            </p>

            <div
              className="animate-hero-enter pt-2"
              style={{ animationDelay: "240ms" }}
            >
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 py-2 px-3 rounded-lg bg-[#313131] hover:bg-[#272727] active:scale-[0.98] border border-[#313131] button-md text-white transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              >
                <span>Start project inquiry</span>
                <ArrowRight size={16} weight="bold" aria-hidden="true" />
              </Link>
            </div>

            <div
              className="animate-hero-enter flex items-start gap-2 pt-2"
              style={{ animationDelay: "320ms" }}
            >
              <CheckCircle
                size={18}
                weight="fill"
                className="text-white shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p className="caption-2 text-[#9B9B9B]">
                15 engineering roles, 9 public GitHub repositories, and 64 verified
                credentials across Google Cloud, MongoDB, and Infosys Springboard.
              </p>
            </div>
          </div>

          {/* Interactive Hero Visual Showcase Card */}
          <div className="lg:col-span-5">
            <div className="animate-float-card relative rounded-2xl p-[1.5px] overflow-hidden bg-[#272727]">
              {/* Rotating conic highlight border */}
              <div
                aria-hidden="true"
                className="animate-orbit-slow absolute -inset-[50%] bg-[conic-gradient(from_0deg,transparent_0deg,rgba(255,255,255,0.38)_75deg,transparent_150deg,rgba(167,139,250,0.45)_250deg,transparent_360deg)]"
              />
              <div className="relative bg-[#181818] rounded-2xl p-3 flex flex-col gap-3">
                <div className="bg-[#1F1F1F] border border-[#272727] rounded-xl p-4 flex flex-col items-center gap-4">
                  <div className="relative w-32 h-32 md:w-36 md:h-36 rounded-xl bg-[#181818] border border-[#272727] p-2">
                    <Image
                      src="/assets/me.png"
                      alt="Eshwarachary Thatikonda portrait"
                      width={160}
                      height={160}
                      className="w-full h-full object-contain"
                      priority
                    />
                  </div>
                  <div className="w-full flex flex-col gap-1 text-center">
                    <p className="title-3 text-white">Eshwarachary Thatikonda</p>
                    <p className="caption-2 text-[#9B9B9B]">
                      Founder and CEO, EHBVS Solutions
                    </p>
                  </div>
                </div>

                {/* Live domain capability grid */}
                <div className="grid grid-cols-2 gap-2">
                  {HERO_CAPABILITIES.map((cap) => {
                    const Icon = cap.icon;
                    return (
                      <div
                        key={cap.label}
                        className="bg-[#1F1F1F] border border-[#272727] rounded-lg p-3 flex items-center gap-2"
                      >
                        <Icon
                          size={16}
                          weight="regular"
                          className="text-white shrink-0"
                          aria-hidden="true"
                        />
                        <span className="caption-4 text-white truncate">
                          {cap.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
