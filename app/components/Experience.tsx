import Image from "next/image";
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
  icon?: string;
}

const featuredExperience: ExperienceItem[] = [
  {
    id: 1,
    company: "EHBVS Solutions",
    role: "Founder & CEO",
    employmentType: "Self-employed",
    period: "Sep 2026 - Present · 3 mos",
    location: "Hyderabad, Telangana, India · Remote",
    description: "Founder at EHBVS Solutions.",
    skills: ["Founder"],
    icon: "/cards/card-1.png",
  },
  {
    id: 2,
    company: "Google Play",
    role: "Android Developer",
    employmentType: "Self-employed",
    period: "Nov 2025 - Present · 1 yr 1 mo",
    location: "India",
    description: "Building and shipping Android mobile applications.",
    icon: "/cards/card-4.png",
  },
  {
    id: 3,
    company: "Next Gen Software Hub Pvt. Ltd.",
    role: "AI/ML",
    employmentType: "Internship",
    period: "Sep 2026 - Present · 3 mos",
    location: "Musslapur Haat, Patna, Bihar · Remote",
    description: "Artificial Intelligence and Machine Learning engineering.",
    skills: ["Artificial Intelligence (AI)", "Machine Learning", "+2 skills"],
    icon: "/cards/card-2.png",
  },
  {
    id: 4,
    company: "EWB Edutech Private Limited",
    role: "Python With AI",
    employmentType: "Internship",
    period: "Sep 2026 - Present · 3 mos",
    location: "Vishakhapatnam, Andhra Pradesh, India · Remote",
    description: "Developing Python and AI-powered solutions.",
    skills: ["Python", "Artificial Intelligence (AI)"],
    icon: "/cards/card-3.png",
  },
];

const additionalExperience: ExperienceItem[] = [
  {
    id: 5,
    company: "SkillCraft Technology",
    role: "AI Engineering Intern",
    employmentType: "Internship",
    period: "Sep 2026 - Present · 3 mos",
    location: "Remote",
    skills: ["Python", "Artificial Intelligence (AI)"],
  },
  {
    id: 6,
    company: "Macky's Tech | Software Development Company",
    role: "Campus Ambassador",
    employmentType: "Internship",
    period: "Jul 2026 - Present · 5 mos",
    location: "Remote",
    description: "Campus Ambassador Intern at Macky's Tech.",
    skills: ["Brand Ambassador Training", "MEAN Stack", "+3 skills"],
  },
  {
    id: 7,
    company: "Veda Technology",
    role: "Python Developer",
    employmentType: "Internship",
    period: "Aug 2026 - Present · 4 mos",
    location: "Remote",
    credential: "Offer Letter",
    skills: ["Python"],
  },
  {
    id: 8,
    company: "Infosys Springboard",
    role: "Artificial Intelligence Intern",
    employmentType: "Internship",
    period: "Jun 2026 - Oct 2026 · 5 mos",
    location: "Khammam, Telangana, India · Remote",
    description:
      "AI Recruitment — Completed Infosys Springboard Internship 7.0 (B1), working on an AI-Driven Smart Hiring Platform with a Candidate Matching Copilot for real-world recruitment bottlenecks.",
    credential: "Certificate of Completion",
    skills: ["Data Science", "NLP", "+13 skills"],
  },
  {
    id: 9,
    company: "RabTech Academy",
    role: "Full Stack Engineer",
    employmentType: "Internship",
    period: "Aug 2026 - Sep 2026 · 2 mos",
    location: "Remote",
    description:
      "Completed verified remote internship in Full Stack Web Development.",
    credential: "Letter of Recommendation & Offer Letter",
    skills: ["Full-Stack Development", "Web Engineering", "+3 skills"],
  },
  {
    id: 10,
    company: "DevConnect",
    role: "Frontend Internship",
    period: "Aug 2026 - Sep 2026 · 2 mos",
    location: "Khammam, Telangana, India · Remote",
    description:
      "Frontend fundamentals, accessible layout, state and data, and final project documentation.",
    credential: "Verified Internship · DC-VIP-2026-000010",
    skills: ["HTML", "CSS", "+4 skills"],
  },
  {
    id: 11,
    company: "Apex Plant Software Pvt.Ltd",
    role: "Full Stack Web Development",
    employmentType: "Internship",
    period: "Aug 2026 · 1 mo",
    location: "India · Remote",
    credential: "Offer Letter",
  },
  {
    id: 12,
    company: "Codomax Digital Solutions",
    role: "Full Stack Engineer",
    employmentType: "Internship",
    period: "Jul 2026 · 1 mo",
    location: "India · Remote",
    description: "Full Stack Developer.",
    skills: ["Full-Stack Development"],
  },
  {
    id: 13,
    company: "Uptricks Services Pvt. Ltd.",
    role: "Frontend Developer",
    employmentType: "Internship",
    period: "Mar 2026 - Apr 2026 · 2 mos",
    location: "Remote",
    description: "Uptricks Internship — Front End Developer.",
    skills: ["Front-End Development"],
  },
  {
    id: 14,
    company: "Navodita Infotech",
    role: "Frontend Developer",
    employmentType: "Internship",
    period: "Feb 2026 - Mar 2026 · 2 mos",
    location: "India · Remote",
    credential: "Front End Development Internship Certificate",
    skills: ["Website Building", "Front-End Development"],
  },
  {
    id: 15,
    company: "Bluestock™",
    role: "Software Developer Engineer (SDE)",
    employmentType: "Internship",
    period: "Feb 2026 - Mar 2026 · 2 mos",
    location: "Pune City, Maharashtra, India · Remote",
    skills: ["Front-End Development", "Back-End Web Development", "+10 skills"],
  },
];

export default function Experience(): React.JSX.Element {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-14 sm:py-20 px-4 sm:px-6"
    >
      <div className="container mx-auto max-w-6xl">
        <h2
          id="experience-heading"
          className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-8 sm:mb-12 text-center"
        >
          Work Experience
        </h2>

        {/* Featured Roles */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-10 sm:mb-12">
          {featuredExperience.map((item) => (
            <div
              key={item.id}
              className="min-w-0 bg-gradient-to-r from-slate-950 via-purple-950 to-slate-950 backdrop-blur-sm rounded-xl p-4 sm:p-6 border-t-3 border-purple-700 hover:shadow-2xl hover:shadow-purple-900 flex flex-row items-start sm:items-center gap-4 sm:gap-5 transition-shadow"
            >
              {item.icon && (
                <div className="shrink-0 w-16 h-16 sm:w-24 sm:h-24 lg:w-28 lg:h-28 flex items-center justify-center">
                  <Image
                    src={item.icon}
                    alt={item.company}
                    width={120}
                    height={120}
                    className="w-full h-full object-contain"
                  />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <p className="text-[11px] sm:text-xs uppercase tracking-wider text-purple-300 font-medium">
                    {item.period}
                  </p>
                  {item.employmentType && (
                    <span className="px-2 py-0.5 rounded bg-white/10 text-white/80 text-[11px] font-medium">
                      {item.employmentType}
                    </span>
                  )}
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-white break-words">
                  {item.role}
                </h3>
                <p className="text-purple-400 font-medium text-xs sm:text-sm mb-2 break-words">
                  {item.company}
                  {item.location ? ` · ${item.location}` : ""}
                </p>
                {item.description && (
                  <p className="text-white/75 text-xs sm:text-sm leading-relaxed">
                    {item.description}
                  </p>
                )}
                <SkillBadges skills={item.skills} />
              </div>
            </div>
          ))}
        </div>

        {/* Additional Experience & Internships */}
        <h3 className="text-xl sm:text-2xl font-semibold text-white mb-6 text-center">
          Additional Roles &amp; Internships
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {additionalExperience.map((item) => (
            <div
              key={item.id}
              className="min-w-0 bg-white/5 hover:bg-white/[0.08] backdrop-blur-sm rounded-xl p-4 sm:p-5 border border-white/10 hover:border-purple-500/40 transition-colors flex flex-col justify-between"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <p className="text-xs text-purple-300 font-medium">
                    {item.period}
                  </p>
                  {item.employmentType && (
                    <span className="px-2 py-0.5 rounded bg-white/10 text-white/75 text-[11px]">
                      {item.employmentType}
                    </span>
                  )}
                </div>
                <h4 className="text-base sm:text-lg font-semibold text-white break-words">
                  {item.role}
                </h4>
                <p className="text-purple-400 text-sm font-medium mt-0.5 break-words">
                  {item.company}
                </p>
                {item.description && (
                  <p className="text-white/75 text-xs sm:text-sm mt-2 leading-relaxed">
                    {item.description}
                  </p>
                )}
                {item.credential && (
                  <p className="text-xs text-emerald-300/90 mt-2 font-medium break-words">
                    ✓ {item.credential}
                  </p>
                )}
                <SkillBadges skills={item.skills} />
              </div>
              {item.location && (
                <p className="text-white/55 text-xs mt-3 pt-3 border-t border-white/10">
                  {item.location}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
