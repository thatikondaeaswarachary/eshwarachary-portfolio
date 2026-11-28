"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight } from "@phosphor-icons/react/ssr";

const NAV_LINKS = [
  { href: "#highlights", id: "highlights", label: "Focus" },
  { href: "#process", id: "process", label: "Workflow" },
  { href: "#benefits", id: "benefits", label: "Benefits" },
  { href: "#process", id: "process", label: "How it works" },
  { href: "#experience", id: "experience", label: "Experience" },
  { href: "#projects", id: "projects", label: "Repositories" },
  { href: "#certifications", id: "certifications", label: "Certifications" },
  { href: "#education", id: "education", label: "Education" },
  { href: "#faq", id: "faq", label: "FAQ" },
];

export default function Header(): React.JSX.Element {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("home");

  useEffect(() => {
    const sectionIds = ["home", ...NAV_LINKS.map((item) => item.id), "contact"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0 || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-fit max-w-[calc(100%-32px)]">
        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-3 md:gap-6 px-3 py-2 rounded-2xl bg-[#181818]/80 backdrop-blur-md border border-[#272727]"
        >
          <Link
            href="#home"
            onClick={() => setMobileMenuOpen(false)}
            aria-current={activeId === "home" ? "location" : undefined}
            className="flex items-center gap-2 shrink-0 rounded-lg transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-80 active:scale-[0.98]"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#272727] border border-[#313131] caption-3 text-white font-mono">
              ET
            </span>
            <span className="title-4 text-white whitespace-nowrap">
              Eshwarachary Thatikonda
            </span>
          </Link>

          <ul className="hidden md:flex items-center gap-4 list-none m-0 p-0">
            {NAV_LINKS.map((item) => {
              const isCurrent = activeId === item.id;
              return (
                <li key={item.href} className="m-0 p-0">
                  <Link
                    href={item.href}
                    aria-current={isCurrent ? "location" : undefined}
                    className={`title-4 whitespace-nowrap transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${isCurrent
                      ? "text-white"
                      : "text-[#9B9B9B] hover:text-white"
                      }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <Link
            href="#contact"
            className="hidden lg:inline-flex items-center gap-2 py-2 px-3 rounded-lg bg-[#313131] hover:bg-[#272727] active:scale-[0.98] button-sm text-white whitespace-nowrap transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
          >
            <span>Contact me</span>
            <ArrowRight size={14} weight="bold" aria-hidden="true" />
          </Link>

          <Link
            href="#contact"
            className="hidden md:inline-flex items-center gap-2 py-2 px-3 rounded-lg bg-[#313131] hover:bg-[#272727] active:scale-[0.98] button-sm text-white whitespace-nowrap transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
          >
            <span>Start inquiry</span>
            <ArrowRight size={14} weight="bold" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#272727] hover:bg-[#313131] active:scale-[0.98] text-white cursor-pointer transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            <svg
              className="w-4 h-4"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <line
                x1="2"
                y1="5"
                x2="14"
                y2="5"
                className={`origin-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${mobileMenuOpen ? "translate-y-[3px] rotate-45" : ""
                  }`}
              />
              <line
                x1="2"
                y1="11"
                x2="14"
                y2="11"
                className={`origin-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${mobileMenuOpen ? "-translate-y-[3px] -rotate-45" : ""
                  }`}
              />
            </svg>
          </button>
        </nav>
      </header>

      <div
        id="mobile-navigation"
        aria-hidden={!mobileMenuOpen}
        className={`md:hidden fixed inset-0 h-dvh z-40 bg-[#000000]/95 backdrop-blur-xl px-6 pt-24 pb-8 flex flex-col justify-between transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${mobileMenuOpen
          ? "opacity-100 pointer-events-auto"
          : "opacity-0 pointer-events-none"
          }`}
      >
        <ul className="flex flex-col gap-4 list-none m-0 p-0">
          {NAV_LINKS.map((item, index) => {
            const delayMs = Math.min(index * 60, 360);
            const isCurrent = activeId === item.id;
            return (
              <li
                key={item.href}
                style={{ transitionDelay: mobileMenuOpen ? `${delayMs}ms` : "0ms" }}
                className={`m-0 p-0 transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-opacity motion-reduce:translate-y-0 motion-reduce:delay-0 ${mobileMenuOpen
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
                  }`}
              >
                <Link
                  href={item.href}
                  aria-current={isCurrent ? "location" : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block heading-4 py-2 transition-colors duration-300 ${isCurrent ? "text-white" : "text-[#9B9B9B] hover:text-white"
                    }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div
          style={{ transitionDelay: mobileMenuOpen ? "360ms" : "0ms" }}
          className={`transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-opacity motion-reduce:translate-y-0 motion-reduce:delay-0 ${
            mobileMenuOpen
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-6"
          }`}
        >
          <Link
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full inline-flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-[#313131] hover:bg-[#272727] active:scale-[0.98] button-md text-white transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
          >
            <span>Send a message</span>
            <ArrowRight size={16} weight="bold" aria-hidden="true" />
          </Link>
        </div>

        <div
          style={{ transitionDelay: mobileMenuOpen ? "360ms" : "0ms" }}
          className={`transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-opacity motion-reduce:translate-y-0 motion-reduce:delay-0 ${mobileMenuOpen
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-6"
            }`}
        >
          <Link
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full inline-flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-[#313131] hover:bg-[#272727] active:scale-[0.98] button-md text-white transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
          >
            <span>Start project inquiry</span>
            <ArrowRight size={16} weight="bold" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </>
  );
}
