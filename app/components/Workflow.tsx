import RevealSection from "./RevealSection";

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Study and foundations",
    detail:
      "Building core computer science and AI knowledge through NxtWave CCBP 4.0, Woolf, and Mother Teresa Institute of Science and Technology.",
  },
  {
    step: "02",
    title: "Build and iterate",
    detail:
      "Writing production code across Python, SQL, React, TypeScript, and Android in public GitHub repositories and remote software internships.",
  },
  {
    step: "03",
    title: "Verify and ship",
    detail:
      "Validating skills through practical assessments across 64 verified credentials and shipping working releases across web and mobile.",
  },
];

export default function Workflow(): React.JSX.Element {
  return (
    <section
      id="process"
      aria-labelledby="workflow-heading"
      className="py-16 md:py-24 px-4 md:px-6 bg-transparent"
    >
      <div className="container mx-auto max-w-5xl">
        <RevealSection>
          <div className="flex flex-col gap-3 mb-10 max-w-[680px]">
            <p className="caption-1 text-[#9B9B9B]">How I work</p>
            <h2
              id="workflow-heading"
              className="heading-4 md:heading-3 text-white"
            >
              Three stages from research to shipped code
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {WORKFLOW_STEPS.map((item) => (
              <article
                key={item.step}
                className="min-w-0 bg-[#181818]/90 backdrop-blur-sm border border-[#272727] rounded-2xl p-6 flex flex-col gap-4"
              >
                <span className="w-fit px-2 py-1 rounded bg-[#272727] border border-[#313131] caption-3 text-white font-mono">
                  Step {item.step}
                </span>
                <div className="flex flex-col gap-2">
                  <h3 className="title-2 text-white">{item.title}</h3>
                  <p className="body-6 text-[#9B9B9B]">{item.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
