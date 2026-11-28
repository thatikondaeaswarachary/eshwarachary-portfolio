import SkillBadges from "./SkillBadges";

interface ExperienceItem {
  id: number;
  company: string;
  role: string;
  employmentType?: string;
  period: string;
  location?: string;
  description?: string;
  credential?: string;
  skills?: string[];
}

const EXPERIENCES: ExperienceItem[] = [
  {
    id: 1,
    company: "EHBVS Solutions",
    role: "Founder & CEO",
    employmentType: "Self-employed",
    period: "Sep 2026 – Present",
    location: "Hyderabad, Telangana, India · Remote",
    description: "Leading company direction, product engineering, and technology initiatives at EHBVS Solutions.",
    skills: ["Founder"],
  },
  {
    id: 2,
    company: "Google Play",
    role: "Android Developer",
    employmentType: "Self-employed",
    period: "Nov 2025 – Present",
    location: "India",
    description: "Building and publishing Android mobile applications.",
  },
  {
    id: 3,
    company: "Next Gen Software Hub Pvt. Ltd.",
    role: "AI/ML Intern",
    employmentType: "Internship",
    period: "Sep 2026 – Present",
    location: "Patna, Bihar · Remote",
    description: "Artificial Intelligence and Machine Learning engineering.",
    skills: ["Artificial Intelligence", "Machine Learning"],
  },
  {
    id: 4,
    company: "EWB Edutech Private Limited",
    role: "Python With AI Intern",
    employmentType: "Internship",
    period: "Sep 2026 – Present",
    location: "Visakhapatnam, Andhra Pradesh · Remote",
    description: "Developing Python and AI-powered workflows and solutions.",
    skills: ["Python", "Artificial Intelligence"],
  },
  {
    id: 5,
    company: "SkillCraft Technology",
    role: "AI Engineering Intern",
    employmentType: "Internship",
    period: "Sep 2026 – Present",
    location: "Remote",
    skills: ["Python", "Artificial Intelligence"],
  },
  {
    id: 6,
    company: "Veda Technology",
    role: "Python Developer",
    employmentType: "Internship",
    period: "Aug 2026 – Present",
    location: "Remote",
    credential: "Offer Letter",
    skills: ["Python"],
  },
  {
    id: 7,
    company: "Macky's Tech",
    role: "Campus Ambassador",
    employmentType: "Internship",
    period: "Jul 2026 – Present",
    location: "Remote",
    skills: ["MEAN Stack", "Brand Ambassador Training"],
  },
  {
    id: 8,
    company: "Infosys Springboard",
    role: "Artificial Intelligence Intern",
    employmentType: "Internship",
    period: "Jun 2026 – Oct 2026",
    location: "Khammam, Telangana · Remote",
    description:
      "Completed Infosys Springboard Internship 7.0 (B1), building an AI-Driven Smart Hiring Platform with a Candidate Matching Copilot for recruitment workflows.",
    credential: "Certificate of Completion",
    skills: ["Data Science", "NLP"],
  },
  {
    id: 9,
    company: "RabTech Academy",
    role: "Full Stack Engineer",
    employmentType: "Internship",
    period: "Aug 2026 – Sep 2026",
    location: "Remote",
    description: "Completed verified remote internship in Full Stack Web Development.",
    credential: "Letter of Recommendation",
    skills: ["Full-Stack Development", "Web Engineering"],
  },
  {
    id: 10,
    company: "DevConnect",
    role: "Frontend Intern",
    employmentType: "Internship",
    period: "Aug 2026 – Sep 2026",
    location: "Khammam, Telangana · Remote",
    description:
      "Frontend fundamentals, accessible layouts, state and data management, and project documentation.",
    credential: "Verified Internship · DC-VIP-2026-000010",
    skills: ["HTML", "CSS"],
  },
  {
    id: 11,
    company: "Apex Plant Software Pvt. Ltd.",
    role: "Full Stack Web Development Intern",
    employmentType: "Internship",
    period: "Aug 2026",
    location: "India · Remote",
    credential: "Offer Letter",
  },
  {
    id: 12,
    company: "Codomax Digital Solutions",
    role: "Full Stack Engineer",
    employmentType: "Internship",
    period: "Jul 2026",
    location: "India · Remote",
    skills: ["Full-Stack Development"],
  },
  {
    id: 13,
    company: "Uptricks Services Pvt. Ltd.",
    role: "Frontend Developer",
    employmentType: "Internship",
    period: "Mar 2026 – Apr 2026",
    location: "Remote",
    skills: ["Front-End Development"],
  },
  {
    id: 14,
    company: "Navodita Infotech",
    role: "Frontend Developer",
    employmentType: "Internship",
    period: "Feb 2026 – Mar 2026",
    location: "India · Remote",
    credential: "Internship Certificate",
    skills: ["Website Building", "Front-End Development"],
  },
  {
    id: 15,
    company: "Bluestock™",
    role: "Software Developer Engineer (SDE)",
    employmentType: "Internship",
    period: "Feb 2026 – Mar 2026",
    location: "Pune, Maharashtra · Remote",
    skills: ["Front-End Development", "Back-End Web Development"],
  },
];

export default function Experience(): React.JSX.Element {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-16 sm:py-24 px-4 sm:px-6 border-b border-white/[0.08]"
    >
      <div className="container mx-auto max-w-5xl">
        <div className="mb-10 sm:mb-12">
          <h2
            id="experience-heading"
            className="text-2xl sm:text-3xl font-semibold tracking-tight text-white"
          >
            Experience
          </h2>
          <p className="text-sm text-zinc-400 mt-1.5">
            Leadership, Android publishing, AI/ML engineering, and full-stack internships.
          </p>
        </div>

        <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {EXPERIENCES.map((item) => (
            <article
              key={item.id}
              className="py-6 grid grid-cols-1 md:grid-cols-[210px_1fr] gap-2 md:gap-8"
            >
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-medium text-zinc-400">
                  {item.period}
                </p>
                {item.employmentType && (
                  <p className="text-xs text-zinc-500 mt-0.5">
                    {item.employmentType}
                  </p>
                )}
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-base sm:text-lg font-semibold text-white">
                    {item.role} ·{" "}
                    <span className="text-violet-300 font-medium">
                      {item.company}
                    </span>
                  </h3>
                  {item.location && (
                    <span className="text-xs text-zinc-500">
                      {item.location}
                    </span>
                  )}
                </div>

                {item.description && (
                  <p className="text-sm text-zinc-400 mt-2 leading-relaxed">
                    {item.description}
                  </p>
                )}

                {item.credential && (
                  <p className="text-xs text-emerald-400/90 mt-2 font-medium">
                    Verified: {item.credential}
                  </p>
                )}

                <SkillBadges skills={item.skills} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
