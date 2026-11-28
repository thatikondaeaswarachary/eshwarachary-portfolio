import {
  Brain,
  Code,
  Database,
  DeviceMobile,
} from "@phosphor-icons/react/ssr";
import RevealSection from "./RevealSection";

const PORTFOLIO_HIGHLIGHTS = [
  {
    title: "AI and machine learning systems",
    detail:
      "Built candidate matching workflows and smart hiring software during Infosys Springboard Internship 7.0 alongside practical ML and NLP repositories.",
    icon: Brain,
  },
  {
    title: "Full stack web engineering",
    detail:
      "Developed civic, employee management, blog manager, and finance interfaces using TypeScript, React, Python, JavaScript, and responsive CSS.",
    icon: Code,
  },
  {
    title: "SQL and database architecture",
    detail:
      "Applied relational queries, MongoDB modeling, and cloud database fundamentals verified across NxtWave, Oracle, AWS, and HackerRank.",
    icon: Database,
  },
  {
    title: "Android application delivery",
    detail:
      "Published as an Android developer on Google Play and authored offline storytelling software with multi language text to speech support.",
    icon: DeviceMobile,
  },
];

export default function Highlights(): React.JSX.Element {
  return (
    <section
      id="highlights"
      aria-labelledby="highlights-heading"
      className="py-16 md:py-24 px-4 md:px-6 bg-transparent"
    >
      <div className="container mx-auto max-w-5xl">
        <RevealSection>
          <div className="flex flex-col gap-3 mb-10 max-w-[680px]">
            <p className="caption-1 text-[#9B9B9B]">Portfolio overview</p>
            <h2
              id="highlights-heading"
              className="heading-4 md:heading-3 text-white"
            >
              Core engineering focus backed by real work
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {PORTFOLIO_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="min-w-0 bg-[#181818]/90 backdrop-blur-sm hover:bg-[#1F1F1F] border border-[#272727] rounded-2xl p-6 flex flex-col gap-4 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#272727] border border-[#313131] flex items-center justify-center shrink-0">
                    <Icon
                      size={20}
                      weight="regular"
                      className="text-white"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="title-2 text-white">{item.title}</h3>
                    <p className="body-6 text-[#9B9B9B]">{item.detail}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
