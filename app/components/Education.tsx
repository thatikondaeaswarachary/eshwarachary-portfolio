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
    skills: ["Front-End Development", "Python (Programming Language)", "+3 skills"],
  },
  {
    id: 2,
    institution: "Mother Teresa Institute of Science and Technology",
    degree: "Bachelor's Degree, Artificial Intelligence and Machine Learning",
    period: "Aug 2025 – Aug 2029",
    description: "Artificial Intelligence and Machine Learning · Full Stack Developer",
    skills: ["HTML", "Cascading Style Sheets (CSS)", "+4 skills"],
  },
  {
    id: 3,
    institution: "NxtWave of Innovation in Advanced Technologies",
    degree: "Mother Theresa Institute of Technology Sathupally, Computer Science",
    period: "Jan 2025 – Aug 2029",
    description: "Learning 4.0 technologies — AI/ML & Full Stack Development",
    skills: ["Front-End Development", "React.js", "+4 skills"],
  },
  {
    id: 4,
    institution: "NxtWave",
    degree: "Master's degree, Computer Science",
    period: "Oct 2025 – Jun 2029",
    skills: ["HTML", "HTML5", "+9 skills"],
  },
  {
    id: 5,
    institution: "CV Raman Junior College",
    degree: "M.PC",
    period: "Aug 2023 – Aug 2025",
  },
];

export default function Education(): React.JSX.Element {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="py-14 sm:py-20 px-4 sm:px-6"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-10 sm:mb-12">
          <p className="text-purple-400 text-xs sm:text-sm uppercase tracking-widest font-medium mb-2">
            Academic Background
          </p>
          <h2
            id="education-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white"
          >
            Education
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {EDUCATION_LIST.map((edu, index) => {
            const isOddLastCard =
              index === EDUCATION_LIST.length - 1 &&
              EDUCATION_LIST.length % 2 === 1;

            return (
              <div
                key={edu.id}
                className={`min-w-0 bg-gradient-to-r from-slate-950 via-purple-950/80 to-slate-950 backdrop-blur-sm rounded-xl p-5 sm:p-6 border-t-2 border-purple-700/80 hover:border-purple-500 transition-colors flex flex-col justify-between ${
                  isOddLastCard ? "md:col-span-2" : ""
                }`}
              >
                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-wider text-purple-300 font-medium mb-1">
                    {edu.period}
                  </p>
                  <h3 className="text-lg sm:text-xl font-semibold text-white break-words">
                    {edu.institution}
                  </h3>
                  {edu.degree && (
                    <p className="text-purple-300/95 text-xs sm:text-sm font-medium mt-1.5 break-words">
                      {edu.degree}
                    </p>
                  )}
                  {edu.description && (
                    <p className="text-white/75 text-xs sm:text-sm mt-2 leading-relaxed">
                      {edu.description}
                    </p>
                  )}
                </div>

                <SkillBadges
                  skills={edu.skills}
                  className="mt-4 pt-3 border-t border-white/10"
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
