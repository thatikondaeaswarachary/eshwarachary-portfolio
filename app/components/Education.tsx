import RevealSection from "./RevealSection";
import SkillBadges from "./SkillBadges";

interface EducationEntry {
  id: number;
  institution: string;
  degree: string;
  period: string;
  description?: string;
  skills?: string[];
}

const EDUCATION_LIST: EducationEntry[] = [
  {
    id: 1,
    institution: "Woolf",
    degree: "Master of Science, Computer Science",
    period: "Aug 2025 to 2029",
    skills: ["Front End Development", "Python (Programming Language)"],
  },
  {
    id: 2,
    institution: "Mother Teresa Institute of Science and Technology",
    degree: "Bachelor's Degree, Artificial intelligence and Machine Learning",
    period: "Aug 2025 to Aug 2029",
    description:
      "Artificial intelligence and machine learning · Full stack developer",
    skills: ["HTML", "Cascading Style Sheets (CSS)"],
  },
  {
    id: 3,
    institution: "NxtWave of Innovation in Advanced Technologies",
    degree:
      "Mother Theresa institute of technology sathupally · Computer Science",
    period: "Jan 2025 to Aug 2029",
    description: "learning 4.0 technologies · AIML FULL stack development",
    skills: ["Front End Development", "React.js"],
  },
  {
    id: 4,
    institution: "NxtWave",
    degree: "Master's degree, Computer Science",
    period: "Oct 2025 to Jun 2029",
    skills: ["HTML", "HTML5"],
  },
  {
    id: 5,
    institution: "CV Raman junior College",
    degree: "MPC",
    period: "Aug 2023 to Aug 2025",
  },
];

export default function Education(): React.JSX.Element {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="py-16 md:py-24 px-4 md:px-6 bg-transparent"
    >
      <div className="container mx-auto max-w-5xl">
        <RevealSection>
          <div className="flex flex-col gap-3 mb-10 max-w-[680px]">
            <p className="caption-1 text-[#9B9B9B]">Academic background</p>
            <h2 id="education-heading" className="heading-4 md:heading-3 text-white">
              Education
            </h2>
          </div>

          <div className="flex flex-col gap-4">
            {EDUCATION_LIST.map((edu) => (
              <article
                key={edu.id}
                className="min-w-0 bg-[#181818]/90 backdrop-blur-sm border border-[#272727] rounded-2xl p-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6"
              >
                <p className="md:col-span-3 caption-1 text-white font-mono">
                  {edu.period}
                </p>

                <div className="md:col-span-9 min-w-0 flex flex-col gap-2">
                  <h3 className="title-2 text-white">{edu.institution}</h3>
                  <p className="body-5 text-[#9B9B9B]">{edu.degree}</p>
                  {edu.description && (
                    <p className="body-6 text-[#9B9B9B]">{edu.description}</p>
                  )}
                  <SkillBadges skills={edu.skills} className="mt-2" />
                </div>
              </article>
            ))}
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
