import { ArrowUpRight, Star } from "@phosphor-icons/react/ssr";
import RevealSection from "./RevealSection";

interface Repository {
  id: number;
  name: string;
  url: string;
  description?: string;
  language?: string;
  license?: string;
  stars: number;
  updated: string;
  featured?: boolean;
}

const REPOSITORIES: Repository[] = [
  {
    id: 1,
    name: "AI-Recruitment",
    url: "https://github.com/thatikondaeaswarachary/AI-Recruitment",
    language: "Python",
    license: "MIT License",
    stars: 2,
    updated: "Updated on Aug 26",
    featured: true,
  },
  {
    id: 2,
    name: "AI-Machine-Learning-16-Week-Practical-Internship-Program",
    url: "https://github.com/thatikondaeaswarachary/AI-Machine-Learning-16-Week-Practical-Internship-Program",
    description:
      "Next Gen Software Hub Pvt. Ltd. · 16 Week Practical AI & Machine Learning Internship Program: Complete Curriculum, Codebase, Deep Learning, NLP, Recommendation",
    language: "Python",
    stars: 1,
    updated: "Updated 2 weeks ago",
    featured: true,
  },
  {
    id: 3,
    name: "AI-Circular-E-Waste-Local-Livelihood-Platform",
    url: "https://github.com/thatikondaeaswarachary/AI-Circular-E-Waste-Local-Livelihood-Platform",
    description:
      "Millions of tons of electronics and appliances are discarded prematurely due to high repair costs, lack of trustworthy local technicians, and absence of upfront clarity.",
    language: "TypeScript",
    stars: 1,
    updated: "Updated on Jul 22",
    featured: true,
  },
  {
    id: 4,
    name: "Offline-Story-Ai",
    url: "https://github.com/thatikondaeaswarachary/Offline-Story-Ai",
    description:
      "Mythweaver: A high performance, fully offline AI storytelling app for Android with native multi language support and dynamic TTS narration.",
    language: "JavaScript",
    stars: 2,
    updated: "Updated on Jul 13",
    featured: true,
  },
  {
    id: 5,
    name: "Simple-Blog-Manager",
    url: "https://github.com/thatikondaeaswarachary/Simple-Blog-Manager",
    language: "JavaScript",
    stars: 2,
    updated: "Updated on Jul 26",
  },
  {
    id: 6,
    name: "civic-services-portal",
    url: "https://github.com/thatikondaeaswarachary/civic-services-portal",
    language: "TypeScript",
    stars: 0,
    updated: "Updated on Sep 22",
  },
  {
    id: 7,
    name: "ehbvs-employee-management",
    url: "https://github.com/thatikondaeaswarachary/ehbvs-employee-management",
    language: "JavaScript",
    stars: 0,
    updated: "Updated on Oct 11",
  },
  {
    id: 8,
    name: "DevConnect",
    url: "https://github.com/thatikondaeaswarachary/DevConnect",
    language: "CSS",
    stars: 1,
    updated: "Updated on Sep 11",
  },
  {
    id: 9,
    name: "Finance-Dashboard-UI",
    url: "https://github.com/thatikondaeaswarachary/Finance-Dashboard-UI",
    language: "JavaScript",
    stars: 2,
    updated: "Updated on Apr 3",
  },
  {
    id: 10,
    name: "-Simple-Blog-Manager",
    url: "https://github.com/thatikondaeaswarachary/-Simple-Blog-Manager",
    stars: 1,
    updated: "Updated on Jul 18",
  },
];

function RepositoryMeta({ repo }: { repo: Repository }): React.JSX.Element {
  return (
    <div className="flex flex-wrap items-center gap-4 caption-4 text-[#9B9B9B] font-mono">
      {repo.language && <span>{repo.language}</span>}
      {repo.license && <span>{repo.license}</span>}
      <span className="inline-flex items-center gap-1">
        <Star size={12} weight="fill" aria-hidden="true" />
        <span>{repo.stars}</span>
      </span>
      <span>{repo.updated}</span>
    </div>
  );
}

export default function Projects(): React.JSX.Element {
  const featuredRepos = REPOSITORIES.filter((r) => r.featured);
  const otherRepos = REPOSITORIES.filter((r) => !r.featured);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-16 md:py-24 px-4 md:px-6 bg-transparent"
    >
      <div className="container mx-auto max-w-5xl">
        <RevealSection>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="flex flex-col gap-3 max-w-[680px]">
              <p className="caption-1 text-[#9B9B9B]">GitHub · 10 repositories</p>
              <h2 id="projects-heading" className="heading-4 md:heading-3 text-white">
                Repositories
              </h2>
            </div>
            <a
              href="https://github.com/thatikondaeaswarachary"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 py-2 px-3 rounded-lg bg-[#181818]/90 backdrop-blur-sm hover:bg-[#272727] active:scale-[0.98] border border-[#272727] button-sm text-white shrink-0 transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] w-fit"
            >
              <span>github.com/thatikondaeaswarachary</span>
              <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-6">
            {featuredRepos.map((repo) => (
              <a
                key={repo.id}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group min-w-0 bg-[#181818]/90 backdrop-blur-sm hover:bg-[#1F1F1F] active:scale-[0.98] border border-[#272727] rounded-2xl p-6 transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-col justify-between gap-4"
              >
                <div className="min-w-0 flex flex-col gap-3">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="title-2 text-white [overflow-wrap:anywhere]">
                      {repo.name}
                    </h3>
                    <ArrowUpRight
                      size={18}
                      weight="bold"
                      aria-hidden="true"
                      className="text-[#9B9B9B] group-hover:text-white transition-colors duration-300 shrink-0"
                    />
                  </div>
                  {repo.description && (
                    <p className="body-6 text-[#9B9B9B]">{repo.description}</p>
                  )}
                </div>
                <RepositoryMeta repo={repo} />
              </a>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {otherRepos.map((repo) => (
              <a
                key={repo.id}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group min-w-0 bg-[#181818]/90 backdrop-blur-sm hover:bg-[#1F1F1F] active:scale-[0.98] border border-[#272727] rounded-2xl p-4 transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-col gap-3"
              >
                <div className="flex items-center justify-between gap-3 min-w-0">
                  <span className="title-3 text-white truncate">{repo.name}</span>
                  <ArrowUpRight
                    size={16}
                    weight="bold"
                    aria-hidden="true"
                    className="text-[#9B9B9B] group-hover:text-white transition-colors duration-300 shrink-0"
                  />
                </div>
                <RepositoryMeta repo={repo} />
              </a>
            ))}
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
