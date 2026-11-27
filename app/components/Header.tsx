import Link from "next/link";

const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#about", label: "Skills" },
  { href: "#certifications", label: "Certifications" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export default function Header(): React.JSX.Element {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#110720]/80 backdrop-blur-sm border-b border-white/10">
      <nav className="px-6 py-4">
        <div className="container mx-auto max-w-6xl flex flex-wrap items-center justify-between gap-4 h-full">
          <Link
            href="/"
            className="flex items-center gap-3 text-xl font-bold text-white hover:text-purple-400 transition-colors"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-purple-500 text-sm font-bold tracking-wider text-white shadow-lg shadow-purple-900/50">
              ET
            </span>
            <span className="hidden sm:inline tracking-tight">Eshwarachary</span>
          </Link>
          <ul className="flex flex-wrap items-center gap-5 md:gap-8 list-none m-0 p-0">
            {NAV_LINKS.map((item) => (
              <li key={item.href} className="m-0 p-0">
                <Link
                  href={item.href}
                  className="text-white/90 hover:text-purple-400 transition-colors text-sm md:text-base font-normal"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}
