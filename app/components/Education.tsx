import SkillBadges from "./SkillBadges";

interface EducationEntry {
  id: number;
  institution: string;
  degree?: string;
  period: string;
  description?: string;
  skills?: string[];
}

const EDUCATION_LIST: EducationEntry[] = [
  {
    id: 1,
    institution: "Woolf",
    degree: "Master of Science, Computer Science",
    period: "Aug 2025 – 2029",
    skills: ["Front-End Development", "Python"],
  },
  {
    id: 2,
    institution: "NxtWave",
    degree: "Master's degree, Computer Science",
    period: "Oct 2025 – Jun 2029",
    skills: ["HTML5", "Full Stack Development"],
  },
  {
    id: 3,
    institution: "Mother Teresa Institute of Science and Technology",
    degree: "Bachelor's Degree, Artificial Intelligence and Machine Learning",
    period: "Aug 2025 – Aug 2029",
    description: "Artificial Intelligence and Machine Learning · Full Stack Developer",
    skills: ["HTML", "CSS", "AI/ML"],
  },
  {
    id: 4,
    institution: "NxtWave of Innovation in Advanced Technologies",
    degree: "Mother Theresa Institute of Technology, Sathupally · Computer Science",
    period: "Jan 2025 – Aug 2029",
    description: "Learning 4.0 technologies — AI/ML & Full Stack Development",
    skills: ["Front-End Development", "React.js"],
  },
  {
    id: 5,
    institution: "CV Raman Junior College",
    degree: "MPC (Mathematics, Physics, Chemistry)",
    period: "Aug 2023 – Aug 2025",
  },
];

export default function Education(): React.JSX.Element {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="py-16 sm:py-24 px-4 sm:px-6 border-b border-white/[0.08]"
    >
      <div className="container mx-auto max-w-5xl">
        <div className="mb-10 sm:mb-12">
          <h2
            id="education-heading"
            className="text-2xl sm:text-3xl font-semibold tracking-tight text-white"
          >
            Education
          </h2>
          <p className="text-sm text-zinc-400 mt-1.5">
            Academic programs in Computer Science and Artificial Intelligence.
          </p>
        </div>

        <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {EDUCATION_LIST.map((edu) => (
            <article
              key={edu.id}
              className="py-6 grid grid-cols-1 md:grid-cols-[210px_1fr] gap-2 md:gap-8"
            >
              <p className="text-xs sm:text-sm font-medium text-zinc-400">
                {edu.period}
              </p>

              <div className="min-w-0">
                <h3 className="text-base sm:text-lg font-semibold text-white">
                  {edu.institution}
                </h3>
                {edu.degree && (
                  <p className="text-sm text-violet-300 mt-0.5">
                    {edu.degree}
                  </p>
                )}
                {edu.description && (
                  <p className="text-sm text-zinc-400 mt-2 leading-relaxed">
                    {edu.description}
                  </p>
                )}
                <SkillBadges skills={edu.skills} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
