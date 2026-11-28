import Image from "next/image";
import Link from "next/link";

const TOP_SKILLS = ["SQL", "Founder", "Machine Learning"];

export default function Banner(): React.JSX.Element {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="pt-28 sm:pt-36 pb-16 sm:pb-24 px-4 sm:px-6 border-b border-white/[0.08]"
    >
      <div className="container mx-auto max-w-5xl">
        <div className="flex flex-col-reverse md:flex-row md:items-center md:justify-between gap-8 md:gap-12">
          <div className="flex-1 min-w-0 space-y-5">
            <p className="text-sm text-violet-300 font-medium">
              Tallada, Telangana, India · Founder &amp; CEO at EHBVS Solutions
            </p>

            <h1
              id="hero-heading"
              className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.12]"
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
                className="px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium transition-colors"
              >
                Get in touch
              </Link>
              <a
                href="https://github.com/thatikondaeaswarachary"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-zinc-200 text-sm font-medium transition-colors"
              >
                GitHub ↗
              </a>
              <a
                href="https://www.linkedin.com/in/eshwarachary-thatikonda-66468a375"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-zinc-200 text-sm font-medium transition-colors"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>

          <div className="shrink-0">
            <div className="w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44 rounded-2xl bg-[#110e1c] border border-white/10 p-2 overflow-hidden">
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
