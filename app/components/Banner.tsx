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
  const [displayedText, setDisplayedText] = useState("");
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
      className="min-h-screen flex items-center justify-center pt-24 pb-12 px-6"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col lg:flex-row items-center">
          {/* Avatar image */}
          <div className="flex justify-center lg:justify-end relative w-full lg:w-auto">
            <div className="relative top-10">
              {/* Mobile greeting */}
              <div className="lg:hidden z-10 mb-4 text-center">
                <div className="relative inline-block">
                  <Image
                    src="/assets/arrow.png"
                    alt="Arrow pointer"
                    width={80}
                    height={80}
                    className="absolute top-5 rotate-z-280"
                    style={{ width: "auto", height: "auto" }}
                  />
                  <div className="relative">
                    <p className="text-white text-lg whitespace-nowrap">
                      Hello! I Am{" "}
                      <span className="text-purple-400">Eshwarachary Thatikonda</span>
                    </p>
                  </div>
                </div>
              </div>
              <Image
                src="/assets/me.png"
                alt="Eshwarachary Thatikonda - Founder of EHBVS Solutions"
                width={300}
                height={300}
                className="max-w-md absolute"
                style={{ width: "auto", height: "auto" }}
                priority
              />
              <Image
                src="/assets/me-glow.png"
                alt="Eshwarachary Thatikonda glow backdrop"
                width={300}
                height={300}
                className="max-w-md"
                style={{ width: "auto", height: "auto" }}
                priority
              />
            </div>
          </div>

          {/* Hero copy */}
          <div className="flex-1 space-y-6 text-center lg:text-left mt-12 lg:mt-0">
            {/* Desktop greeting */}
            <div className="hidden lg:inline-block relative">
              <Image
                src="/assets/arrow.png"
                alt="Arrow pointer"
                width={100}
                height={100}
                className="absolute"
                style={{ left: "-100px", top: "-50px", width: "auto", height: "auto" }}
              />
              <div style={{ bottom: 40, position: "relative" }}>
                <p className="text-white text-lg">
                  Hello! I Am{" "}
                  <span className="text-purple-400 font-medium">Eshwarachary Thatikonda</span>
                </p>
              </div>
            </div>

            <div>
              <p className="text-xl lg:text-2xl text-purple-300 font-medium mb-2">
                Founder of EHBVS SOLUTIONS
              </p>
              <h1 className="text-4xl sm:text-5xl tracking-tight lg:text-7xl font-semibold text-white leading-tight">
                Building with
                <br /> 4.0{" "}
                <span className="relative inline-block">
                  <Image
                    src="/assets/circle.png"
                    alt="Circle accent"
                    width={220}
                    height={220}
                    className="absolute mt-2"
                  />
                  <span className="bg-gradient-to-r from-violet-600 via-violet-400 to-violet-600 bg-clip-text text-transparent">
                    technology
                  </span>
                </span>
                ...
              </h1>
              <p className="text-md text-white/80 mt-4">
                Tallada, Telangana, India · Driven by coding challenges &amp; hands-on IRC 4.0 projects
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-4 pt-16 text-center lg:text-left">
          <p className="text-3xl sm:text-4xl lg:text-5xl text-white font-bold">
            I&apos;m a {displayedText}
            <span className="animate-pulse">|</span>
          </p>
          <p className="text-lg lg:text-xl text-white/90 tracking-wide flex flex-wrap items-center justify-center lg:justify-start gap-2">
            <span>Currently, I&apos;m Founder &amp; CEO at</span>
            <span className="inline-flex items-center gap-2">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-purple-400" />
              <span className="text-purple-400 font-semibold">EHBVS Solutions,</span>
            </span>
            <span className="text-white/70">Hyderabad, Telangana, India</span>
          </p>
          <p className="text-base lg:text-lg text-white/80 max-w-3xl mt-4 mx-auto lg:mx-0 leading-relaxed">
            At NxtWave&apos;s CCBP 4.0, I am learning full stack development with a focus on
            4.0 technology. Passionate about coding challenges and hands-on projects with
            industry-first IRC 4.0, I am ready to take on new challenges in technology.
          </p>

          {/* Top Skills */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-4">
            <span className="text-sm uppercase tracking-wider text-white/60 mr-1">
              Top Skills:
            </span>
            {TOP_SKILLS.map((skill) => (
              <span
                key={skill}
                className="px-4 py-1.5 rounded-full bg-purple-950/80 border border-purple-500/40 text-purple-200 text-sm font-medium"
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
