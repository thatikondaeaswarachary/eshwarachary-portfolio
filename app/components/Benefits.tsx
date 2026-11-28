import {
  Cpu,
  Database,
  DeviceMobile,
  Globe,
} from "@phosphor-icons/react/ssr";
import RevealSection from "./RevealSection";

interface BenefitItem {
  title: string;
  detail: string;
  icon: React.ReactNode;
}

const BENEFITS: BenefitItem[] = [
  {
    title: "Applied AI hiring and matching systems",
    detail:
      "Built an AI driven Smart Hiring Platform with a Candidate Matching Copilot during Infosys Springboard Internship 7.0.",
    icon: <Cpu size={20} weight="regular" aria-hidden="true" />,
  },
  {
    title: "Production full stack web delivery",
    detail:
      "Delivered accessible React, Next.js, and TypeScript interfaces across RabTech Academy, DevConnect, and Codomax Digital Solutions.",
    icon: <Globe size={20} weight="regular" aria-hidden="true" />,
  },
  {
    title: "Offline mobile software for Android",
    detail:
      "Published on Google Play and engineered Mythweaver for multilingual offline storytelling and dynamic speech output.",
    icon: <DeviceMobile size={20} weight="regular" aria-hidden="true" />,
  },
  {
    title: "Reliable SQL and cloud foundations",
    detail:
      "Verified skills across Google Cloud infrastructure, MongoDB schema design, and Automation Anywhere workflows.",
    icon: <Database size={20} weight="regular" aria-hidden="true" />,
  },
];

export default function Benefits(): React.JSX.Element {
  return (
    <section
      id="benefits"
      aria-labelledby="benefits-heading"
      className="py-16 md:py-24 px-4 md:px-6 bg-[#000000]"
    >
      <div className="container mx-auto max-w-5xl">
        <RevealSection>
          <div className="flex flex-col gap-3 mb-10 max-w-[680px]">
            <p className="caption-1 text-[#9B9B9B]">Outcomes delivered</p>
            <h2 id="benefits-heading" className="heading-4 md:heading-3 text-white">
              Engineering capabilities backed by shipped work
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {BENEFITS.map((item) => (
              <article
                key={item.title}
                className="min-w-0 bg-[#181818] hover:bg-[#1F1F1F] hover:-translate-y-1 border border-[#272727] hover:border-[#313131] rounded-2xl p-6 transition-[transform,background-color,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-col gap-4"
              >
                <div className="w-10 h-10 rounded-lg bg-[#272727] flex items-center justify-center text-white shrink-0">
                  {item.icon}
                </div>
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
