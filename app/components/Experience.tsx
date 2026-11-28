import RevealSection from "./RevealSection";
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
    employmentType: "Self employed",
    period: "Sep 2026 to Present · 3 mos",
    location: "Hyderabad, Telangana, India · Remote",
    description: "Founder at EHBVS Solutions",
    skills: ["founder"],
  },
  {
    id: 2,
    company: "Google Play",
    role: "Android Developer",
    employmentType: "Self employed",
    period: "Nov 2025 to Present · 1 yr 1 mo",
    location: "India",
  },
  {
    id: 3,
    company: "Next Gen Software Hub Pvt. Ltd.",
    role: "AI/ML",
    employmentType: "Internship",
    period: "Sep 2026 to Present · 3 mos",
    location: "Musslapur Haat, Patna, Bihar · Remote",
    skills: ["Artificial Intelligence (AI)", "Machine Learning"],
  },
  {
    id: 4,
    company: "EWB Edutech Private Limited",
    role: "Python With AI",
    employmentType: "Internship",
    period: "Sep 2026 to Present · 3 mos",
    location: "Vishakhapatnam, Andhra Pradesh, India · Remote",
    skills: ["Python (Programming Language)", "Artificial Intelligence (AI)"],
  },
  {
    id: 5,
    company: "SkillCraft Technology",
    role: "AI Engineering Intern",
    employmentType: "Internship",
    period: "Sep 2026 to Present · 3 mos",
    location: "Remote",
    skills: ["Python (Programming Language)", "Artificial Intelligence (AI)"],
  },
  {
    id: 6,
    company: "Macky's Tech | Software Development Company",
    role: "Campus Ambassador",
    employmentType: "Internship",
    period: "Jul 2026 to Present · 5 mos",
    location: "Remote",
    description: "Campus Ambassador Intern at Macky's Tech",
    skills: ["Brand Ambassador Training", "Mean Stack"],
  },
  {
    id: 7,
    company: "Veda Technology",
    role: "Python Developer",
    employmentType: "Internship",
    period: "Aug 2026 to Present · 4 mos",
    location: "Remote",
    credential: "Offer letter",
    skills: ["Python (Programming Language)"],
  },
  {
    id: 8,
    company: "Infosys Springboard",
    role: "Artificial Intelligence Intern",
    employmentType: "Internship",
    period: "Jun 2026 to Oct 2026 · 5 mos",
    location: "Khammam, Telangana, India · Remote",
    description:
      "AI Recruitment — Completed Infosys Springboard Internship 7.0 (B1), working on an AI driven Smart Hiring Platform with a Candidate Matching Copilot.",
    credential: "Certificate of Completion",
    skills: ["Data Science", "Natural Language Processing (NLP)"],
  },
  {
    id: 9,
    company: "RabTech Academy",
    role: "Full Stack Engineer",
    employmentType: "Internship",
    period: "Aug 2026 to Sep 2026 · 2 mos",
    location: "Remote",
    description: "Verified remote internship in Full Stack Web Development",
    credential: "Letter of Recommendation & Offer letter",
    skills: ["Full Stack Development", "Web Engineering"],
  },
  {
    id: 10,
    company: "DevConnect",
    role: "Frontend Internship",
    period: "Aug 2026 to Sep 2026 · 2 mos",
    location: "Khammam, Telangana, India · Remote",
    description:
      "Frontend fundamentals · Task: accessible layout · Task: state and data · Final project Documentation",
    credential: "Verified Frontend Internship (DC VIP 2026 000010)",
    skills: ["HTML", "Cascading Style Sheets (CSS)"],
  },
  {
    id: 11,
    company: "Apex Plant Software Pvt.Ltd",
    role: "Full Stack Web Development",
    employmentType: "Internship",
    period: "Aug 2026 · 1 mo",
    location: "India · Remote",
    credential: "Offer letter",
  },
  {
    id: 12,
    company: "Codomax Digital Solutions",
    role: "Full Stack Engineer",
    employmentType: "Internship",
    period: "Jul 2026 · 1 mo",
    location: "India · Remote",
    description: "Full Stack Developer",
    skills: ["Full Stack Development"],
  },
  {
    id: 13,
    company: "Uptricks Services Pvt. Ltd.",
    role: "Frontend Developer",
    employmentType: "Internship",
    period: "Mar 2026 to Apr 2026 · 2 mos",
    location: "Remote",
    description: "Uptricks Internship · front end developer",
    skills: ["Front end developer"],
  },
  {
    id: 14,
    company: "Navodita Infotech",
    role: "Frontend Developer",
    employmentType: "Internship",
    period: "Feb 2026 to Mar 2026 · 2 mos",
    location: "India · Remote",
    credential: "Certificate for completing front end development internship",
    skills: ["Website Building", "Front End Development"],
  },
  {
    id: 15,
    company: "Bluestock",
    role: "Software Developer Engineer(SDE)",
    employmentType: "Internship",
    period: "Feb 2026 to Mar 2026 · 2 mos",
    location: "Pune City, Maharashtra, India · Remote",
    skills: ["Front End Development", "Back End Web Development"],
  },
];

export default function Experience(): React.JSX.Element {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-16 md:py-24 px-4 md:px-6 bg-transparent"
    >
      <div className="container mx-auto max-w-5xl">
        <RevealSection>
          <div className="flex flex-col gap-3 mb-10 max-w-[680px]">
            <p className="caption-1 text-[#9B9B9B]">Experience</p>
            <h2 id="experience-heading" className="heading-4 md:heading-3 text-white">
              Work experience
            </h2>
          </div>

          <div className="flex flex-col gap-4">
            {EXPERIENCES.map((item) => (
              <article
                key={item.id}
                className="min-w-0 bg-[#181818]/90 backdrop-blur-sm border border-[#272727] rounded-2xl p-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6"
              >
                <div className="md:col-span-3 flex flex-col gap-1">
                  <p className="caption-1 text-white font-mono">{item.period}</p>
                  {item.employmentType && (
                    <p className="caption-4 text-[#9B9B9B]">{item.employmentType}</p>
                  )}
                </div>

                <div className="md:col-span-9 min-w-0 flex flex-col gap-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="title-2 text-white">
                      {item.role} · {item.company}
                    </h3>
                    {item.location && (
                      <span className="caption-5 text-[#9B9B9B]">
                        {item.location}
                      </span>
                    )}
                  </div>

                  {item.description && (
                    <p className="body-6 text-[#9B9B9B]">{item.description}</p>
                  )}

                  {item.credential && (
                    <p className="caption-3 text-white font-mono">
                      {item.credential}
                    </p>
                  )}

                  <SkillBadges skills={item.skills} className="mt-2" />
                </div>
              </article>
            ))}
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
