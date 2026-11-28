import RevealSection from "./RevealSection";

interface SkillGroup {
  title: string;
  items: string[];
}

const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Leadership and core",
    items: [
      "Founder (EHBVS Solutions)",
      "SQL",
      "Machine Learning",
      "Artificial Intelligence",
    ],
  },
  {
    title: "AI, ML and data",
    items: [
      "Python",
      "Deep Learning",
      "Natural Language Processing",
      "Data Science",
      "Vertex AI and Gemini",
    ],
  },
  {
    title: "Full stack web",
    items: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML5 and CSS3",
      "MEAN Stack",
    ],
  },
  {
    title: "Mobile, cloud and tools",
    items: [
      "Android (Google Play)",
      "Google Cloud",
      "MongoDB",
      "Automation Anywhere",
      "Git and GitHub",
    ],
  },
];

export default function About(): React.JSX.Element {
  return (
    <section
      id="about"
      aria-labelledby="skills-heading"
      className="py-16 md:py-24 px-4 md:px-6 bg-[#000000]"
    >
      <div className="container mx-auto max-w-5xl">
        <RevealSection>
          <div className="flex flex-col gap-3 mb-10 max-w-[680px]">
            <p className="caption-1 text-[#9B9B9B]">Technical stack</p>
            <h2 id="skills-heading" className="heading-4 md:heading-3 text-white">
              Core skills across AI, data, web, and Android
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {SKILL_GROUPS.map((group) => (
              <article
                key={group.title}
                className="min-w-0 bg-[#181818] border border-[#272727] rounded-2xl p-6 flex flex-col gap-4"
              >
                <h3 className="title-2 text-white">{group.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="px-2 py-1 rounded bg-[#272727] border border-[#313131] caption-4 text-white"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
