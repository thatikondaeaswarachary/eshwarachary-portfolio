"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

const ROLES = [
  "Founder & CEO",
  "AI/ML Developer",
  "Full Stack Developer",
  "Python Developer",
  "Android Developer",
];

const TOP_SKILLS = ["SQL", "Founder", "Machine Learning"];

export default function Banner(): React.JSX.Element {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState(ROLES[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentText = ROLES[currentTextIndex];

    if (!isDeleting) {
      if (displayedText.length < currentText.length) {
        const timeout = setTimeout(() => {
          setDisplayedText(currentText.slice(0, displayedText.length + 1));
        }, 100);
        return () => clearTimeout(timeout);
      }
      const timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 2000);
      return () => clearTimeout(timeout);
    }

    if (displayedText.length > 0) {
      const timeout = setTimeout(() => {
        setDisplayedText(currentText.slice(0, displayedText.length - 1));
      }, 50);
      return () => clearTimeout(timeout);
    }

    const timeout = setTimeout(() => {
      setIsDeleting(false);
      setCurrentTextIndex((prev) => (prev + 1) % ROLES.length);
    }, 250);
    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, currentTextIndex]);

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="min-h-[calc(100vh-2rem)] flex items-center justify-center pt-24 sm:pt-28 pb-12 sm:pb-16 px-4 sm:px-6"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
          {/* Mobile Greeting */}
          <div className="lg:hidden text-center">
            <p className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-purple-500/30 text-white text-sm sm:text-base">
              Hello! I Am{" "}
              <span className="text-purple-400 font-medium">
                Eshwarachary Thatikonda
              </span>
            </p>
          </div>

          {/* Avatar Image */}
          <div className="flex justify-center lg:justify-end relative shrink-0">
            <div className="relative w-48 sm:w-60 md:w-64 lg:w-[290px]">
              <Image
                src="/assets/me-glow.png"
                alt=""
                aria-hidden="true"
                width={300}
                height={300}
                className="relative z-0 w-full h-auto pointer-events-none select-none"
                priority
              />
              <Image
                src="/assets/me.png"
                alt="Eshwarachary Thatikonda - Founder of EHBVS Solutions"
                width={300}
                height={300}
                className="w-full h-auto absolute inset-0 z-10"
                priority
              />
            </div>
          </div>

          {/* Hero Copy */}
          <div className="flex-1 min-w-0 space-y-4 sm:space-y-6 text-center lg:text-left">
            {/* Desktop Greeting */}
            <div className="hidden lg:inline-block relative">
              <Image
                src="/assets/arrow.png"
                alt=""
                aria-hidden="true"
                width={90}
                height={90}
                className="absolute z-0 pointer-events-none select-none"
                style={{ left: "-95px", top: "-45px", width: "auto", height: "auto" }}
              />
              <div className="relative z-10 bottom-6">
                <p className="text-white text-lg">
                  Hello! I Am{" "}
                  <span className="text-purple-400 font-medium">
                    Eshwarachary Thatikonda
                  </span>
                </p>
              </div>
            </div>

            <div>
              <p className="text-base sm:text-xl lg:text-2xl text-purple-300 font-medium mb-2">
                Founder of EHBVS SOLUTIONS
              </p>
              <h1
                id="hero-heading"
                className="text-3xl sm:text-5xl lg:text-7xl tracking-tight font-semibold text-white leading-tight"
              >
                Building with
                <br /> 4.0{" "}
                <span className="relative inline-block">
                  <Image
                    src="/assets/circle.png"
                    alt=""
                    aria-hidden="true"
                    width={220}
                    height={220}
                    className="absolute z-0 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[108%] h-auto pointer-events-none select-none"
                  />
                  <span className="relative z-10 bg-gradient-to-r from-violet-500 via-purple-300 to-violet-500 bg-clip-text text-transparent">
                    technology
                  </span>
                </span>
                ...
              </h1>
              <p className="text-sm sm:text-base text-white/80 mt-4">
                Tallada, Telangana, India · Driven by coding challenges &amp;
                hands-on IRC 4.0 projects
              </p>
            </div>
          </div>
        </div>

        {/* Intro & Summary */}
        <div className="space-y-4 pt-10 sm:pt-14 text-center lg:text-left">
          <p className="text-2xl sm:text-4xl lg:text-5xl text-white font-bold min-h-[4rem] sm:min-h-[3.25rem] lg:min-h-[3.75rem]">
            I&apos;m a {displayedText}
            <span className="animate-pulse">|</span>
          </p>
          <p className="text-base sm:text-lg lg:text-xl text-white/90 tracking-wide flex flex-wrap items-center justify-center lg:justify-start gap-x-2 gap-y-1">
            <span>Currently, I&apos;m Founder &amp; CEO at</span>
            <span className="inline-flex items-center gap-2">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-purple-400 shrink-0" />
              <span className="text-purple-400 font-semibold">
                EHBVS Solutions,
              </span>
            </span>
            <span className="text-white/70">Hyderabad, Telangana, India</span>
          </p>
          <p className="text-sm sm:text-base lg:text-lg text-white/80 max-w-3xl mt-3 mx-auto lg:mx-0 leading-relaxed">
            At NxtWave&apos;s CCBP 4.0, I am learning full stack development with
            a focus on 4.0 technology. Passionate about coding challenges and
            hands-on projects with industry-first IRC 4.0, I am ready to take on
            new challenges in technology.
          </p>

          {/* Top Skills */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 sm:gap-3 pt-3">
            <span className="text-xs sm:text-sm uppercase tracking-wider text-white/60 mr-1">
              Top Skills:
            </span>
            {TOP_SKILLS.map((skill) => (
              <span
                key={skill}
                className="px-3.5 py-1 sm:px-4 sm:py-1.5 rounded-full bg-purple-950/80 border border-purple-500/40 text-purple-200 text-xs sm:text-sm font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
