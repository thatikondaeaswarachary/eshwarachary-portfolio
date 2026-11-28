"use client";

import { useState } from "react";
import { CaretDown } from "@phosphor-icons/react/ssr";
import RevealSection from "./RevealSection";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What engineering work does Eshwarachary Thatikonda take on?",
    answer:
      "Eshwarachary leads EHBVS Solutions and works on AI and machine learning prototypes, full stack web applications using React, Next.js, and TypeScript, SQL data modeling, and Android applications.",
  },
  {
    question: "What AI and machine learning experience backs this work?",
    answer:
      "Experience includes completing the Infosys Springboard Internship 7.0 on an AI driven Smart Hiring Platform with a Candidate Matching Copilot, AI and ML roles at Next Gen Software Hub and EWB Edutech, and multiple Google Cloud Vertex AI and Gemini skill badges.",
  },
  {
    question: "What full stack and front end production experience do you have?",
    answer:
      "Completed verified internships across RabTech Academy, DevConnect, Apex Plant Software, Codomax Digital Solutions, Uptricks Services, Navodita Infotech, and Bluestock, covering accessible layouts, state and data management, and documentation.",
  },
  {
    question: "How does remote collaboration work across time zones?",
    answer:
      "Based in Tallada, Khammam, Telangana, India, with proven remote engineering experience supporting teams located in Hyderabad, Pune, Patna, and Visakhapatnam.",
  },
  {
    question: "Can I verify your technical credentials and code samples?",
    answer:
      "Yes. All 9 public repositories on GitHub and verified credential URLs from Google Cloud, Credly, MongoDB, Automation Anywhere, Forage, Coursera, and Unstop are linked directly in the Projects and Certifications sections.",
  },
  {
    question: "What happens after I submit a project inquiry?",
    answer:
      "You receive a direct response by email or mobile to review scope, technical requirements, and delivery milestones before any commitment is required.",
  },
];

export default function FAQ(): React.JSX.Element {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-16 md:py-24 px-4 md:px-6 bg-[#000000]"
    >
      <div className="container mx-auto max-w-5xl">
        <RevealSection>
          <div className="flex flex-col gap-3 mb-10 max-w-[680px]">
            <p className="caption-1 text-[#9B9B9B]">Questions and answers</p>
            <h2 id="faq-heading" className="heading-4 md:heading-3 text-white">
              Common questions before we work together
            </h2>
          </div>

          <div className="flex flex-col gap-3">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={item.question}
                  className="bg-[#181818] border border-[#272727] rounded-2xl overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#1F1F1F] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  >
                    <span className="title-3 text-white">{item.question}</span>
                    <CaretDown
                      size={18}
                      weight="bold"
                      aria-hidden="true"
                      className={`text-[#9B9B9B] shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen ? "rotate-180" : "rotate-0"
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6">
                      <p className="body-6 text-[#9B9B9B]">{item.answer}</p>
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
