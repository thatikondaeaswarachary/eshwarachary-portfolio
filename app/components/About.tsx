import Image from "next/image";

const TOP_SKILLS = ["SQL", "Founder", "Machine Learning"];

const CORE_AREAS = [
  "Full Stack Development (IRC 4.0)",
  "Python & AI Engineering",
  "Android Development",
  "Frontend Architecture & Accessible Layouts",
];

export default function About(): React.JSX.Element {
  return (
    <section
      id="about"
      aria-labelledby="skills-heading"
      className="py-14 sm:py-20 px-4 sm:px-6"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-10 sm:mb-12">
          <h2
            id="skills-heading"
            className="text-2xl sm:text-3xl lg:text-4xl font-semibold max-w-4xl mx-auto text-white leading-snug"
          >
            Focused on building impactful solutions with{" "}
            <span className="text-purple-400">AI/ML &amp; Full Stack 4.0</span>
          </h2>
          <p className="text-xs sm:text-sm text-white/75 mt-2 max-w-2xl mx-auto">
            Driven by coding challenges, hands-on IRC 4.0 projects, and
            continuous innovation
          </p>

          <div className="mt-6 sm:mt-8 flex flex-wrap justify-center gap-2 sm:gap-3">
            {TOP_SKILLS.map((skill) => (
              <span
                key={skill}
                className="px-4 py-1.5 sm:px-5 sm:py-2 rounded-full bg-gradient-to-r from-violet-900/70 to-purple-900/70 border border-purple-500/40 text-white text-xs sm:text-sm font-semibold shadow-md shadow-purple-950/50"
              >
                {skill}
              </span>
            ))}
            {CORE_AREAS.map((area) => (
              <span
                key={area}
                className="px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-white/5 border border-white/10 text-white/85 text-xs sm:text-sm"
              >
                {area}
              </span>
            ))}
          </div>
        </div>

        <Image
          src="/assets/illustration.png"
          alt="Full Stack and Technology Stack Illustration"
          width={800}
          height={800}
          className="w-full max-w-2xl h-auto object-contain mx-auto"
        />
      </div>
    </section>
  );
}
