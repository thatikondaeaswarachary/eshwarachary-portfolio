"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import {
  ArrowRight,
  Cpu,
  Database,
  DeviceMobile,
  Globe,
  MapPin,
} from "@phosphor-icons/react/ssr";

const TOP_SKILLS = ["SQL", "Founder", "Machine Learning"];

const CAPABILITY_TILES = [
  { label: "AI and ML", detail: "NLP and vision", icon: Cpu },
  { label: "Full stack web", detail: "React and Python", icon: Globe },
  { label: "SQL and data", detail: "SQL and MongoDB", icon: Database },
  { label: "Android", detail: "Google Play apps", icon: DeviceMobile },
];

const ORBITAL_NODES = [
  { top: "16%", left: "14%", delay: "0s" },
  { top: "24%", left: "78%", delay: "1.2s" },
  { top: "54%", left: "90%", delay: "2.1s" },
  { top: "70%", left: "12%", delay: "0.8s" },
  { top: "78%", left: "64%", delay: "1.7s" },
  { top: "34%", left: "48%", delay: "2.8s" },
];

export default function Banner(): React.JSX.Element {
  const reticleRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    const node = reticleRef.current;
    if (!node) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    node.style.transform = `translate3d(${x - 160}px, ${y - 160}px, 0)`;
    node.style.opacity = "1";
  };

  const handlePointerLeave = () => {
    const node = reticleRef.current;
    if (!node) return;
    node.style.opacity = "0";
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative overflow-hidden pt-24 pb-16 md:pb-24 px-4 md:px-6 bg-[#000000]"
    >
      {/* Animated Architectural Vector Backdrop (Flat surfaces, transform & opacity only) */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 z-0 overflow-hidden"
      >
        <svg
          className="absolute inset-0 w-full h-full opacity-35"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="portfolio-grid"
              width="64"
              height="64"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 64 0 L 0 0 0 64"
                fill="none"
                stroke="#1F1F1F"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#portfolio-grid)" />
        </svg>

        <svg
          viewBox="0 0 800 800"
          fill="none"
          className="animate-orbit-slow absolute right-[-220px] top-[-140px] w-[640px] h-[640px] opacity-60"
        >
          <circle
            cx="400"
            cy="400"
            r="220"
            stroke="#272727"
            strokeWidth="1"
            strokeDasharray="6 10"
          />
          <circle
            cx="400"
            cy="400"
            r="320"
            stroke="#313131"
            strokeWidth="1"
            strokeDasharray="2 12"
          />
          <circle cx="620" cy="400" r="3" fill="#9B9B9B" />
        </svg>

        <svg
          viewBox="0 0 640 640"
          fill="none"
          className="animate-orbit-reverse absolute left-[-240px] bottom-[-200px] w-[520px] h-[520px] opacity-45"
        >
          <circle
            cx="320"
            cy="320"
            r="210"
            stroke="#272727"
            strokeWidth="1"
            strokeDasharray="4 12"
          />
          <circle cx="530" cy="320" r="3" fill="#FFFFFF" />
        </svg>

        <div
          ref={reticleRef}
          style={{ opacity: 0 }}
          className="hidden md:block absolute top-0 left-0 w-80 h-80 rounded-full border border-[#272727] transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:hidden"
        />

        {ORBITAL_NODES.map((node, index) => (
          <span
            key={index}
            className="animate-twinkle absolute w-1 h-1 rounded-full bg-white"
            style={{
              top: node.top,
              left: node.left,
              animationDelay: node.delay,
            }}
          />
        ))}

        <div className="absolute inset-x-0 bottom-0 h-px bg-[#181818] overflow-hidden">
          <div className="animate-beam-sweep w-48 h-full bg-[#313131]" />
        </div>
      </div>

      {/* Foreground Content */}
      <div className="container mx-auto max-w-5xl pt-8 md:pt-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div
              className="animate-hero-enter w-fit inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#181818] border border-[#272727]"
              style={{ animationDelay: "0ms" }}
            >
              <MapPin
                size={14}
                weight="regular"
                className="text-white shrink-0"
                aria-hidden="true"
              />
              <p className="caption-1 text-white">
                Tallada, Khammam, Telangana, India
              </p>
            </div>

            <h1
              id="hero-heading"
              className="animate-hero-enter heading-3 md:heading-1 max-w-[680px] bg-gradient-to-r from-[#FFFFFF] to-[#9B9B9B] bg-clip-text text-transparent"
              style={{ animationDelay: "80ms" }}
            >
              Eshwarachary
              <br />
              Thatikonda
            </h1>

            <p
              className="animate-hero-enter title-1 text-white max-w-[680px]"
              style={{ animationDelay: "140ms" }}
            >
              Founder of EHBVS Solutions
            </p>

            <p
              className="animate-hero-enter body-3 text-[#9B9B9B] max-w-[680px]"
              style={{ animationDelay: "200ms" }}
            >
              At NxtWave CCBP 4.0 and IRC 4.0, I learn full stack development
              while building machine learning tools, SQL databases, web software,
              and Android applications.
            </p>

            <div
              className="animate-hero-enter pt-2"
              style={{ animationDelay: "260ms" }}
            >
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 py-2 px-3 rounded-lg bg-[#313131] hover:bg-[#272727] active:scale-[0.98] border border-[#313131] button-md text-white transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              >
                <span>Send a message</span>
                <ArrowRight size={16} weight="bold" aria-hidden="true" />
              </Link>
            </div>

            <div
              className="animate-hero-enter flex flex-wrap items-center gap-4 pt-2 caption-2 text-[#9B9B9B]"
              style={{ animationDelay: "320ms" }}
            >
              <span className="font-mono text-white">15 LinkedIn roles</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-white">10 GitHub repositories</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-white">64 verified credentials</span>
            </div>
          </div>

          {/* Interactive Portfolio Visual Card */}
          <div className="lg:col-span-5">
            <div className="animate-float-card bg-[#181818] border border-[#272727] rounded-3xl p-2 flex flex-col gap-2">
              <div className="bg-[#1F1F1F] border border-[#272727] rounded-2xl p-4 flex flex-col items-center gap-4">
                <div className="w-32 h-32 md:w-36 md:h-36 rounded-lg bg-[#181818] border border-[#272727] p-2 flex items-center justify-center">
                  <Image
                    src="/assets/me.png"
                    alt="Eshwarachary Thatikonda"
                    width={160}
                    height={160}
                    className="w-full h-full object-contain"
                    priority
                  />
                </div>
                <div className="w-full flex flex-col gap-1 text-center">
                  <p className="title-3 text-white">Eshwarachary Thatikonda</p>
                  <p className="caption-2 text-[#9B9B9B]">
                    Founder and CEO at EHBVS Solutions
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {CAPABILITY_TILES.map((tile) => {
                  const Icon = tile.icon;
                  return (
                    <div
                      key={tile.label}
                      className="bg-[#1F1F1F] border border-[#272727] rounded-2xl p-3 flex flex-col gap-1"
                    >
                      <div className="flex items-center gap-2">
                        <Icon
                          size={16}
                          weight="regular"
                          className="text-white shrink-0"
                          aria-hidden="true"
                        />
                        <span className="caption-3 text-white truncate">
                          {tile.label}
                        </span>
                      </div>
                      <span className="caption-5 text-[#9B9B9B] truncate">
                        {tile.detail}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="bg-[#1F1F1F] border border-[#272727] rounded-2xl p-2 flex flex-wrap items-center justify-between gap-2">
                <span className="caption-4 text-[#9B9B9B] pl-2">Top skills</span>
                <div className="flex flex-wrap gap-1">
                  {TOP_SKILLS.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-1 rounded-lg bg-[#272727] border border-[#313131] caption-4 text-white"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
