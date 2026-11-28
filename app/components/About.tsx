interface SkillGroup {
  title: string;
  items: string[];
}

const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Leadership & Core",
    items: ["Founder (EHBVS Solutions)", "SQL", "Machine Learning", "Artificial Intelligence"],
  },
  {
    title: "AI, ML & Data",
    items: ["Python", "Deep Learning", "Natural Language Processing (NLP)", "Data Science", "Vertex AI & Gemini"],
  },
  {
    title: "Full Stack Web",
    items: ["React.js", "Next.js", "TypeScript", "JavaScript", "HTML5 & CSS3", "MEAN Stack"],
  },
  {
    title: "Mobile, Cloud & Tools",
    items: ["Android (Google Play)", "Google Cloud", "MongoDB", "Automation Anywhere", "Git & GitHub"],
  },
];

export default function About(): React.JSX.Element {
  return (
    <section
      id="about"
      aria-labelledby="skills-heading"
      className="py-16 sm:py-24 px-4 sm:px-6 border-b border-white/[0.08]"
    >
      <div className="container mx-auto max-w-5xl">
        <div className="mb-10 sm:mb-12">
          <h2
            id="skills-heading"
            className="text-2xl sm:text-3xl font-semibold tracking-tight text-white"
          >
            Skills &amp; Technical Focus
          </h2>
          <p className="text-sm text-zinc-400 mt-1.5 max-w-2xl">
            Combining full-stack 4.0 engineering with applied machine learning, SQL, and mobile development.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.title}
              className="min-w-0 bg-[#110e1c] rounded-xl p-5 sm:p-6 border border-white/[0.08]"
            >
              <h3 className="text-sm font-semibold text-violet-300 mb-3">
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-zinc-200 text-xs sm:text-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
