"use client";

import { useState } from "react";
import { Plus } from "@phosphor-icons/react/ssr";
import RevealSection from "./RevealSection";

const PORTFOLIO_FAQ = [
  {
    id: 1,
    question: "What organization and role do you currently lead?",
    answer:
      "I am Founder and CEO at EHBVS Solutions, alongside software engineering, AI, and Python internships plus independent Android development on Google Play.",
  },
  {
    id: 2,
    question: "What are your primary technical skills?",
    answer:
      "My featured LinkedIn skills are SQL, Founder, and Machine Learning, supported by Python, Artificial Intelligence, NLP, React.js, TypeScript, HTML5, CSS, MongoDB, and Android development.",
  },
  {
    id: 3,
    question: "Where can I review your source code and projects?",
    answer:
      "All ten public repositories under thatikondaeaswarachary on GitHub are linked directly in the Repositories section, including AI-Recruitment, Offline-Story-Ai, and ehbvs-employee-management.",
  },
  {
    id: 4,
    question: "What academic degrees and programs are you studying?",
    answer:
      "I am pursuing Computer Science and Artificial Intelligence and Machine Learning across Woolf, Mother Teresa Institute of Science and Technology, NxtWave of Innovation in Advanced Technologies, and NxtWave after completing MPC at CV Raman junior College.",
  },
  {
    id: 5,
    question: "How can certifications and internships be verified?",
    answer:
      "Every certification in the Certifications section includes its issuing organization, issue date, credential ID when issued, and direct verification link across AWS, Oracle, Google Cloud, MongoDB, Cisco, Microsoft, Infosys Springboard, NxtWave, and HackerRank.",
  },
  {
    id: 6,
    question: "Where are you located and how can someone reach you?",
    answer:
      "I am based in Tallada, Khammam, Telangana, India. Use the message composer below, email thatikondaeshwarachary@gmail.com, or call 9494067204.",
  },
];

export default function FAQ(): React.JSX.Element {
  const [openId, setOpenId] = useState<number | null>(1);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-16 md:py-24 px-4 md:px-6 bg-transparent"
    >
      <div className="container mx-auto max-w-5xl">
        <RevealSection>
          <div className="flex flex-col gap-3 mb-10 max-w-[680px]">
            <p className="caption-1 text-[#9B9B9B]">Portfolio questions</p>
            <h2 id="faq-heading" className="heading-4 md:heading-3 text-white">
              Frequently asked questions
            </h2>
          </div>

          <div className="flex flex-col gap-3">
            {PORTFOLIO_FAQ.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              return (
                <div
                  key={item.id}
                  className="bg-[#181818]/90 backdrop-blur-sm border border-[#272727] rounded-2xl overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="w-full p-6 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#1F1F1F] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  >
                    <span className="title-2 text-white">{item.question}</span>
                    <Plus
                      size={18}
                      weight="bold"
                      aria-hidden="true"
                      className={`text-white shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen ? "rotate-45" : "rotate-0"
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div id={panelId} className="px-6 pb-6">
                      <p className="body-6 text-[#9B9B9B] max-w-[680px]">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
