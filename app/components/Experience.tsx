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
    role: "Founder and CEO",
    employmentType: "Self employed",
    period: "Sep 2026 to Present",
    location: "Hyderabad, Telangana, India · Remote",
    description:
      "Leading company direction, product engineering, and technology initiatives at EHBVS Solutions.",
    skills: ["Founder"],
  },
  {
    id: 2,
    company: "Google Play",
    role: "Android Developer",
    employmentType: "Self employed",
    period: "Nov 2025 to Present",
    location: "India",
    description: "Building and publishing Android mobile applications.",
  },
  {
    id: 3,
    company: "Next Gen Software Hub Pvt. Ltd.",
    role: "AI and ML Intern",
    employmentType: "Internship",
    period: "Sep 2026 to Present",
    location: "Patna, Bihar · Remote",
    description: "Artificial Intelligence and Machine Learning engineering.",
    skills: ["Artificial Intelligence", "Machine Learning"],
  },
  {
    id: 4,
    company: "EWB Edutech Private Limited",
    role: "Python With AI Intern",
    employmentType: "Internship",
    period: "Sep 2026 to Present",
    location: "Visakhapatnam, Andhra Pradesh · Remote",
    description: "Developing Python and AI powered workflows and solutions.",
    skills: ["Python", "Artificial Intelligence"],
  },
  {
    id: 5,
    company: "SkillCraft Technology",
    role: "AI Engineering Intern",
    employmentType: "Internship",
    period: "Sep 2026 to Present",
    location: "Remote",
    skills: ["Python", "Artificial Intelligence"],
  },
  {
    id: 6,
    company: "Veda Technology",
    role: "Python Developer",
    employmentType: "Internship",
    period: "Aug 2026 to Present",
    location: "Remote",
    credential: "Offer Letter",
    skills: ["Python"],
  },
  {
    id: 7,
    company: "Macky's Tech",
    role: "Campus Ambassador",
    employmentType: "Internship",
    period: "Jul 2026 to Present",
    location: "Remote",
    skills: ["MEAN Stack", "Brand Ambassador Training"],
  },
  {
    id: 8,
    company: "Infosys Springboard",
    role: "Artificial Intelligence Intern",
    employmentType: "Internship",
    period: "Jun 2026 to Oct 2026",
    location: "Khammam, Telangana · Remote",
    description:
      "Completed Infosys Springboard Internship 7.0 (B1), building an AI driven Smart Hiring Platform with a Candidate Matching Copilot for recruitment workflows.",
    credential: "Certificate of Completion",
    skills: ["Data Science", "NLP"],
  },
  {
    id: 9,
    company: "RabTech Academy",
    role: "Full Stack Engineer",
    employmentType: "Internship",
    period: "Aug 2026 to Sep 2026",
    location: "Remote",
    description: "Completed verified remote internship in Full Stack Web Development.",
    credential: "Letter of Recommendation",
    skills: ["Full Stack Development", "Web Engineering"],
  },
  {
    id: 10,
    company: "DevConnect",
    role: "Frontend Intern",
    employmentType: "Internship",
    period: "Aug 2026 to Sep 2026",
    location: "Khammam, Telangana · Remote",
    description:
      "Frontend fundamentals, accessible layouts, state and data management, and project documentation.",
    credential: "Verified Internship · ID DC VIP 2026 000010",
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
    skills: ["Full Stack Development"],
  },
  {
    id: 13,
    company: "Uptricks Services Pvt. Ltd.",
    role: "Frontend Developer",
    employmentType: "Internship",
    period: "Mar 2026 to Apr 2026",
    location: "Remote",
    skills: ["Front End Development"],
  },
  {
    id: 14,
    company: "Navodita Infotech",
    role: "Frontend Developer",
    employmentType: "Internship",
    period: "Feb 2026 to Mar 2026",
    location: "India · Remote",
    credential: "Internship Certificate",
    skills: ["Website Building", "Front End Development"],
  },
  {
    id: 15,
    company: "Bluestock",
    role: "Software Developer Engineer (SDE)",
    employmentType: "Internship",
    period: "Feb 2026 to Mar 2026",
    location: "Pune, Maharashtra · Remote",
    skills: ["Front End Development", "Back End Web Development"],
  },
];

export default function Experience(): React.JSX.Element {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-16 md:py-24 px-4 md:px-6 bg-[#000000]"
    >
      <div className="container mx-auto max-w-5xl">
        <RevealSection>
          <div className="flex flex-col gap-3 mb-10 max-w-[680px]">
            <p className="caption-1 text-[#9B9B9B]">Proof of work</p>
            <h2 id="experience-heading" className="heading-4 md:heading-3 text-white">
              Experience across 15 engineering and leadership roles
            </h2>
          </div>

          <div className="flex flex-col gap-4">
            {EXPERIENCES.map((item) => (
              <article
                key={item.id}
                className="min-w-0 bg-[#181818] border border-[#272727] rounded-2xl p-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6"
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
                      {item.role} at {item.company}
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
                      Verified: {item.credential}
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
