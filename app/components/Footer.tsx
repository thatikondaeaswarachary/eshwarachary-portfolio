interface SocialLink {
  name: string;
  handle: string;
  href: string;
}

const SOCIAL_LINKS: SocialLink[] = [
  {
    name: "LinkedIn",
    handle: "in/eshwarachary-thatikonda",
    href: "https://www.linkedin.com/in/eshwarachary-thatikonda-66468a375",
  },
  {
    name: "GitHub",
    handle: "@thatikondaeaswarachary",
    href: "https://github.com/thatikondaeaswarachary",
  },
  {
    name: "X",
    handle: "@EThatikond94248",
    href: "https://x.com/EThatikond94248",
  },
  {
    name: "Instagram",
    handle: "@eshwarachary.official",
    href: "https://www.instagram.com/eshwarachary.official/",
  },
  {
    name: "Facebook",
    handle: "Profile",
    href: "https://www.facebook.com/share/1CyWoiNGZ5/",
  },
];

export default function Footer(): React.JSX.Element {
  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="py-16 sm:py-20 px-4 sm:px-6"
    >
      <div className="container mx-auto max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pb-12 border-b border-white/[0.08]">
          <div className="space-y-4">
            <h2
              id="contact-heading"
              className="text-2xl sm:text-3xl font-semibold tracking-tight text-white"
            >
              Contact
            </h2>
            <p className="text-sm text-zinc-400 max-w-md leading-relaxed">
              Reach out for software engineering, AI/ML collaborations, or
              inquiries regarding EHBVS Solutions.
            </p>
            <div className="space-y-2 text-sm pt-2">
              <p className="text-zinc-300">
                <span className="text-zinc-500 mr-2">Email:</span>
                <a
                  href="mailto:thatikondaeshwarachary@gmail.com"
                  className="text-violet-300 hover:text-violet-200 [overflow-wrap:anywhere] transition-colors"
                >
                  thatikondaeshwarachary@gmail.com
                </a>
              </p>
              <p className="text-zinc-300">
                <span className="text-zinc-500 mr-2">Mobile:</span>
                <a
                  href="tel:9494067204"
                  className="text-violet-300 hover:text-violet-200 transition-colors"
                >
                  +91 94940 67204
                </a>
              </p>
              <p className="text-zinc-400">
                <span className="text-zinc-500 mr-2">Address:</span>
                1-22/1, Kalakodima, Tallada, Khammam, Telangana, India
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-medium text-zinc-400 mb-4">
              Profiles &amp; Links
            </h3>
            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group py-3 flex items-center justify-between gap-4 text-sm hover:text-violet-300 transition-colors"
                >
                  <span className="font-medium text-white group-hover:text-violet-300 transition-colors">
                    {item.name}
                  </span>
                  <span className="text-zinc-400 group-hover:text-violet-300 transition-colors truncate">
                    {item.handle} ↗
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
          <p>
            © {new Date().getFullYear()} Eshwarachary Thatikonda. All rights
            reserved.
          </p>
          <p>Tallada, Telangana, India</p>
        </div>
      </div>
    </footer>
  );
}
