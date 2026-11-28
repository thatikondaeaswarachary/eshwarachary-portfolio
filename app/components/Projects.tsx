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
    name: "Offline-Story-Ai",
    url: "https://github.com/thatikondaeaswarachary/Offline-Story-Ai",
    description:
      "Mythweaver: Offline AI storytelling Android app with native multi language support and dynamic text to speech narration.",
    language: "JavaScript",
    stars: 2,
    updated: "Updated Jul 13",
    featured: true,
  },
  {
    id: 2,
    name: "AI-Machine-Learning-16-Week-Practical-Internship-Program",
    url: "https://github.com/thatikondaeaswarachary/AI-Machine-Learning-16-Week-Practical-Internship-Program",
    description:
      "16 week practical AI and Machine Learning curriculum and codebase covering deep learning, NLP, and recommendation systems.",
    language: "Python",
    stars: 1,
    updated: "Updated recently",
    featured: true,
  },
  {
    id: 3,
    name: "AI-Circular-E-Waste-Local-Livelihood-Platform",
    url: "https://github.com/thatikondaeaswarachary/AI-Circular-E-Waste-Local-Livelihood-Platform",
    description:
      "Platform connecting local repair technicians and electronics owners with transparent diagnostics and pricing to reduce electronic waste.",
    language: "TypeScript",
    stars: 1,
    updated: "Updated Jul 22",
    featured: true,
  },
  {
    id: 4,
    name: "AI-Recruitment",
    url: "https://github.com/thatikondaeaswarachary/AI-Recruitment",
    description:
      "Python based AI recruitment pipeline licensed under the MIT License.",
    language: "Python",
    license: "MIT License",
    stars: 2,
    updated: "Updated Aug 26",
    featured: true,
  },
  {
    id: 5,
    name: "ehbvs-employee-management",
    url: "https://github.com/thatikondaeaswarachary/ehbvs-employee-management",
    language: "JavaScript",
    stars: 0,
    updated: "Updated Oct 11",
  },
  {
    id: 6,
    name: "civic-services-portal",
    url: "https://github.com/thatikondaeaswarachary/civic-services-portal",
    language: "TypeScript",
    stars: 0,
    updated: "Updated Sep 22",
  },
  {
    id: 7,
    name: "DevConnect",
    url: "https://github.com/thatikondaeaswarachary/DevConnect",
    language: "CSS",
    stars: 1,
    updated: "Updated Sep 11",
  },
  {
    id: 8,
    name: "Simple-Blog-Manager",
    url: "https://github.com/thatikondaeaswarachary/Simple-Blog-Manager",
    language: "JavaScript",
    stars: 2,
    updated: "Updated Jul 26",
  },
  {
    id: 9,
    name: "Finance-Dashboard-UI",
    url: "https://github.com/thatikondaeaswarachary/Finance-Dashboard-UI",
    language: "JavaScript",
    stars: 2,
    updated: "Updated Apr 3",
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
      className="py-16 md:py-24 px-4 md:px-6 bg-[#000000]"
    >
      <div className="container mx-auto max-w-5xl">
        <RevealSection>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="flex flex-col gap-3 max-w-[680px]">
              <p className="caption-1 text-[#9B9B9B]">Open source repositories</p>
              <h2 id="projects-heading" className="heading-4 md:heading-3 text-white">
                Shipped GitHub projects and codebases
              </h2>
            </div>
            <a
              href="https://github.com/thatikondaeaswarachary"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 py-2 px-3 rounded-lg bg-[#181818] hover:bg-[#272727] active:scale-[0.98] border border-[#272727] button-sm text-white shrink-0 transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] w-fit"
            >
              <span>View GitHub profile</span>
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
                className="group min-w-0 bg-[#181818] hover:bg-[#1F1F1F] active:scale-[0.98] border border-[#272727] rounded-2xl p-6 transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-col justify-between gap-4"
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
                className="group min-w-0 bg-[#181818] hover:bg-[#1F1F1F] active:scale-[0.98] border border-[#272727] rounded-2xl p-4 transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-col gap-3"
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
