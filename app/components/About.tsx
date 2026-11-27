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
    <section id="about" className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <p className="text-2xl max-w-4xl mx-auto text-white">
            Focused on building impactful solutions with{" "}
            <span className="text-purple-400">AI/ML &amp; Full Stack 4.0</span>
            <br />
            <span className="text-sm text-white/75">
              Driven by coding challenges, hands-on IRC 4.0 projects, and continuous innovation
            </span>
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {TOP_SKILLS.map((skill) => (
              <span
                key={skill}
                className="px-5 py-2 rounded-full bg-gradient-to-r from-violet-900/70 to-purple-900/70 border border-purple-500/40 text-white text-sm font-semibold shadow-md shadow-purple-950/50"
              >
                {skill}
              </span>
            ))}
            {CORE_AREAS.map((area) => (
              <span
                key={area}
                className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/85 text-sm"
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
          className="object-cover mx-auto"
          style={{ width: "auto", height: "auto" }}
        />
      </div>
    </section>
  );
}
