"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#about", label: "Skills" },
  { href: "#certifications", label: "Certifications" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export default function Header(): React.JSX.Element {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#090710]/80 backdrop-blur-md border-b border-white/[0.08]">
      <nav aria-label="Primary navigation" className="px-4 sm:px-6 py-3.5">
        <div className="container mx-auto max-w-5xl flex items-center justify-between gap-3">
          <Link
            href="#home"
            onClick={() => setMobileMenuOpen(false)}
            className="group flex items-center gap-2.5 min-w-0"
          >
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500/25 to-indigo-500/20 border border-violet-400/40 font-display text-xs font-extrabold tracking-wider text-violet-200 group-hover:border-violet-300/70 transition-colors">
              ET
            </span>
            <span className="font-display text-[13px] sm:text-base lg:text-lg font-bold tracking-tight bg-gradient-to-r from-white via-violet-100 to-violet-300 bg-clip-text text-transparent group-hover:to-white transition-all truncate">
              Eshwarachary Thatikonda
            </span>
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-5 lg:gap-6 list-none m-0 p-0 shrink-0">
            {NAV_LINKS.map((item) => (
              <li key={item.href} className="m-0 p-0">
                <Link
                  href={item.href}
                  className="text-zinc-400 hover:text-white transition-colors text-sm font-medium whitespace-nowrap"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-zinc-200 transition-colors cursor-pointer shrink-0"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {mobileMenuOpen ? (
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <ul
            id="mobile-navigation"
            className="md:hidden mt-3 pt-3 pb-1 border-t border-white/[0.08] grid grid-cols-2 gap-2 list-none m-0 px-0"
          >
            {NAV_LINKS.map((item) => (
              <li key={item.href} className="m-0 p-0">
                <Link
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.06] text-zinc-200 hover:text-white text-sm font-medium transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  );
}
