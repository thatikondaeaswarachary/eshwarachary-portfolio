import RevealSection from "./RevealSection";

interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

const STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Share scope and requirements",
    description:
      "Send your product goals, timeline, and stack details through the inquiry form so expectations align upfront.",
  },
  {
    number: "02",
    title: "Architect and build in milestones",
    description:
      "Receive iterative deliverables across AI pipelines, full stack web interfaces, SQL queries, or Android features.",
  },
  {
    number: "03",
    title: "Verify and ship with documentation",
    description:
      "Every deliverable ships with accessible layouts, static checks, clean GitHub repositories, and clear handoff notes.",
  },
];

export default function Process(): React.JSX.Element {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="py-16 md:py-24 px-4 md:px-6 bg-[#000000]"
    >
      <div className="container mx-auto max-w-5xl">
        <RevealSection>
          <div className="flex flex-col gap-3 mb-10 max-w-[680px]">
            <p className="caption-1 text-[#9B9B9B]">How it works</p>
            <h2 id="process-heading" className="heading-4 md:heading-3 text-white">
              Three steps from brief to shipped software
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {STEPS.map((step) => (
              <article
                key={step.number}
                className="min-w-0 bg-[#181818] hover:bg-[#1F1F1F] hover:-translate-y-1 border border-[#272727] hover:border-[#313131] rounded-2xl p-6 transition-[transform,background-color,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-col gap-4"
              >
                <span className="caption-3 text-[#9B9B9B] font-mono">
                  Step {step.number}
                </span>
                <h3 className="title-2 text-white">{step.title}</h3>
                <p className="body-6 text-[#9B9B9B]">{step.description}</p>
              </article>
            ))}
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
