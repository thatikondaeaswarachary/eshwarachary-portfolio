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

const LANGUAGE_DOT_CLASS: Record<string, string> = {
  Python: "bg-sky-400",
  TypeScript: "bg-blue-400",
  JavaScript: "bg-yellow-400",
  CSS: "bg-violet-400",
};

const REPOSITORIES: Repository[] = [
  {
    id: 1,
    name: "Offline-Story-Ai",
    url: "https://github.com/thatikondaeaswarachary/Offline-Story-Ai",
    description:
      "Mythweaver: Offline AI storytelling Android app with native multi-language support and dynamic TTS narration.",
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
      "16-week practical AI & Machine Learning curriculum and codebase covering deep learning, NLP, and recommendation systems.",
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
      "Platform connecting local repair technicians and electronics owners with transparent diagnostics and pricing to reduce e-waste.",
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
      "Python-based AI recruitment pipeline licensed under the MIT License.",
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
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-400">
      {repo.language && (
        <span className="inline-flex items-center gap-1.5">
          <span
            className={`w-2 h-2 rounded-full ${
              LANGUAGE_DOT_CLASS[repo.language] ?? "bg-violet-400"
            }`}
          />
          <span>{repo.language}</span>
        </span>
      )}
      {repo.license && <span>{repo.license}</span>}
      <span className="inline-flex items-center gap-1">
        <span aria-hidden="true">★</span>
        <span>{repo.stars}</span>
      </span>
      <span className="text-zinc-500">{repo.updated}</span>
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
      className="py-16 sm:py-24 px-4 sm:px-6 border-b border-white/[0.08]"
    >
      <div className="container mx-auto max-w-5xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <h2
              id="projects-heading"
              className="text-2xl sm:text-3xl font-semibold tracking-tight text-white"
            >
              Projects
            </h2>
            <p className="text-sm text-zinc-400 mt-1.5">
              Open-source builds and practical engineering repositories.
            </p>
          </div>
          <a
            href="https://github.com/thatikondaeaswarachary"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-violet-300 hover:text-violet-200 transition-colors shrink-0"
          >
            All repositories on GitHub ↗
          </a>
        </div>

        {/* Featured Repositories */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 mb-8">
          {featuredRepos.map((repo) => (
            <a
              key={repo.id}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group min-w-0 bg-[#110e1c] hover:bg-[#161224] rounded-xl p-5 sm:p-6 border border-white/[0.08] hover:border-violet-400/40 transition-colors flex flex-col justify-between gap-4"
            >
              <div className="min-w-0">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-base sm:text-lg font-semibold text-white group-hover:text-violet-300 transition-colors [overflow-wrap:anywhere]">
                    {repo.name}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="text-zinc-500 group-hover:text-violet-300 transition-colors shrink-0 text-sm"
                  >
                    ↗
                  </span>
                </div>
                {repo.description && (
                  <p className="text-sm text-zinc-400 mt-2.5 leading-relaxed">
                    {repo.description}
                  </p>
                )}
              </div>
              <RepositoryMeta repo={repo} />
            </a>
          ))}
        </div>

        {/* Additional Repositories */}
        <div className="bg-[#110e1c] border border-white/[0.08] rounded-xl divide-y divide-white/[0.08]">
          {otherRepos.map((repo) => (
            <a
              key={repo.id}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group px-4 sm:px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-white/[0.03] transition-colors"
            >
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-sm font-medium text-white group-hover:text-violet-300 transition-colors truncate">
                  {repo.name}
                </span>
                <span
                  aria-hidden="true"
                  className="text-zinc-500 group-hover:text-violet-300 text-xs shrink-0"
                >
                  ↗
                </span>
              </div>
              <RepositoryMeta repo={repo} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
