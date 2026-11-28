import RevealSection from "./RevealSection";

interface SkillGroup {
  title: string;
  items: string[];
}

const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Top Skills",
    items: ["SQL", "Founder", "Machine Learning"],
  },
  {
    title: "AI, Data and Automation",
    items: [
      "Artificial Intelligence (AI)",
      "Python (Programming Language)",
      "Natural Language Processing (NLP)",
      "Data Science",
      "Deep Learning",
      "Computer Vision",
      "Prompt Engineering",
      "Robotic Process Automation",
    ],
  },
  {
    title: "Web and Mobile Development",
    items: [
      "Full Stack Development",
      "Web Engineering",
      "Front End Development",
      "Back End Web Development",
      "React.js",
      "MEAN Stack",
      "JavaScript",
      "TypeScript",
      "HTML5",
      "Cascading Style Sheets (CSS)",
      "Android Development",
    ],
  },
  {
    title: "Platforms and Databases",
    items: [
      "Google Cloud",
      "MongoDB",
      "Google Play",
      "Automation Anywhere",
      "Celonis",
      "WordPress",
      "Microsoft Excel",
    ],
  },
];

export default function About(): React.JSX.Element {
  return (
    <section
      id="about"
      aria-labelledby="skills-heading"
      className="py-16 md:py-24 px-4 md:px-6 bg-transparent"
    >
      <div className="container mx-auto max-w-5xl">
        <RevealSection>
          <div className="flex flex-col gap-3 mb-10 max-w-[680px]">
            <p className="caption-1 text-[#9B9B9B]">Skills</p>
            <h2 id="skills-heading" className="heading-4 md:heading-3 text-white">
              Top skills and technical capabilities
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {SKILL_GROUPS.map((group) => (
              <article
                key={group.title}
                className="min-w-0 bg-[#181818]/90 backdrop-blur-sm border border-[#272727] rounded-2xl p-6 flex flex-col gap-4"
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
