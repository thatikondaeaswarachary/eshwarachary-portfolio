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
  CSS: "bg-purple-400",
};

const REPOSITORIES: Repository[] = [
  {
    id: 1,
    name: "Offline-Story-Ai",
    url: "https://github.com/thatikondaeaswarachary/Offline-Story-Ai",
    description:
      "Mythweaver: A high-performance, fully offline AI storytelling app for Android with native multi-language support and dynamic TTS narration.",
    language: "JavaScript",
    stars: 2,
    updated: "Updated on Jul 13",
    featured: true,
  },
  {
    id: 2,
    name: "AI-Machine-Learning-16-Week-Practical-Internship-Program",
    url: "https://github.com/thatikondaeaswarachary/AI-Machine-Learning-16-Week-Practical-Internship-Program",
    description:
      "Next Gen Software Hub Pvt. Ltd. - 16-Week Practical AI & Machine Learning Internship Program: Complete Curriculum, Codebase, Deep Learning, NLP, Recommendation.",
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
    name: "AI-Recruitment",
    url: "https://github.com/thatikondaeaswarachary/AI-Recruitment",
    description:
      "Python-based AI recruitment repository licensed under the MIT License.",
    language: "Python",
    license: "MIT License",
    stars: 2,
    updated: "Updated on Aug 26",
    featured: true,
  },
  {
    id: 5,
    name: "ehbvs-employee-management",
    url: "https://github.com/thatikondaeaswarachary/ehbvs-employee-management",
    language: "JavaScript",
    stars: 0,
    updated: "Updated on Oct 11",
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
    name: "DevConnect",
    url: "https://github.com/thatikondaeaswarachary/DevConnect",
    language: "CSS",
    stars: 1,
    updated: "Updated on Sep 11",
  },
  {
    id: 8,
    name: "Simple-Blog-Manager",
    url: "https://github.com/thatikondaeaswarachary/Simple-Blog-Manager",
    language: "JavaScript",
    stars: 2,
    updated: "Updated on Jul 26",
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
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-white/70 mt-4 pt-3 border-t border-white/10">
      {repo.language && (
        <span className="inline-flex items-center gap-1.5">
          <span
            className={`w-2.5 h-2.5 rounded-full ${
              LANGUAGE_DOT_CLASS[repo.language] ?? "bg-purple-400"
            }`}
          />
          <span>{repo.language}</span>
        </span>
      )}
      {repo.license && (
        <span className="text-white/65">{repo.license}</span>
      )}
      <span className="inline-flex items-center gap-1">
        <span aria-hidden="true">★</span>
        <span>{repo.stars}</span>
      </span>
      <span className="text-white/55">{repo.updated}</span>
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
      className="py-14 sm:py-20 px-4 sm:px-6"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-10 sm:mb-12">
          <p className="text-purple-400 text-xs sm:text-sm uppercase tracking-widest font-medium mb-2">
            Open Source &amp; GitHub ({REPOSITORIES.length} Repositories)
          </p>
          <h2
            id="projects-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4"
          >
            Featured Projects
          </h2>
          <a
            href="https://github.com/thatikondaeaswarachary"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs sm:text-sm text-purple-300 hover:text-purple-200 transition-colors"
          >
            <span>github.com/thatikondaeaswarachary</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        {/* Featured Repositories */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-10">
          {featuredRepos.map((repo) => (
            <div
              key={repo.id}
              className="min-w-0 bg-gradient-to-br from-slate-950 via-purple-950/70 to-slate-950 backdrop-blur-md rounded-2xl p-4 sm:p-6 border border-purple-500/30 hover:border-purple-400/60 shadow-xl transition-colors flex flex-col justify-between"
            >
              <div className="min-w-0">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-purple-600/20 border border-purple-500/30 text-purple-300 text-xs font-medium">
                    Public Repository
                  </span>
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-purple-300 hover:text-purple-200 shrink-0 transition-colors"
                  >
                    GitHub ↗
                  </a>
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-white [overflow-wrap:anywhere] mt-2">
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-purple-300 transition-colors"
                  >
                    {repo.name}
                  </a>
                </h3>
                {repo.description && (
                  <p className="text-white/80 text-xs sm:text-sm mt-3 leading-relaxed">
                    {repo.description}
                  </p>
                )}
              </div>
              <RepositoryMeta repo={repo} />
            </div>
          ))}
        </div>

        {/* Additional Repositories */}
        <h3 className="text-xl sm:text-2xl font-semibold text-white mb-6 text-center">
          More Repositories
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {otherRepos.map((repo) => (
            <div
              key={repo.id}
              className="min-w-0 bg-white/5 hover:bg-white/[0.08] backdrop-blur-sm rounded-xl p-4 sm:p-5 border border-white/10 hover:border-purple-500/40 transition-colors flex flex-col justify-between"
            >
              <div className="min-w-0">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[11px] uppercase tracking-wider text-white/60">
                    Public
                  </span>
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-purple-300 hover:text-purple-200 transition-colors shrink-0"
                  >
                    Code ↗
                  </a>
                </div>
                <h4 className="text-base font-semibold text-white [overflow-wrap:anywhere]">
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-purple-300 transition-colors"
                  >
                    {repo.name}
                  </a>
                </h4>
              </div>
              <RepositoryMeta repo={repo} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
