"use client";

import { useState } from "react";

const faqs = [
  {
    question: "When can I join?",
    answer: "Immediately.",
  },
  {
    question: "What is my current salary and expected salary?",
    answer: "24 LPA for both.",
  },
  {
    question: "How much experience do I have?",
    answer:
      "7 years. I\u2019ve built and shipped 30+ production-grade products across UX, AI, and web.",
  },
  {
    question: "What did I ship at LCX?",
    answer:
      "5 projects that brought in more than $100K in transaction volume, with 1M+ users across the platforms.",
  },
  {
    question: "Where am I based?",
    answer: "Gurugram, Haryana, India.",
  },
  {
    question: "What kind of role am I looking for?",
    answer:
      "A Senior Product Engineer role where I can take a product from idea to launch, combining design and engineering.",
  },
  {
    question: "Am I open to on-site, hybrid, or remote work?",
    answer:
      "Yes. I\u2019m open to on-site, hybrid, and remote. My recent roles have been on-site in Gurugram.",
  },
  {
    question: "Where is my work and recommendations?",
    answer:
      "Selected projects are in the Best Work section. Recommendations are on my LinkedIn profile.",
  },
];

function PlusIcon({ open }: { open: boolean }) {
  return (
    <div className="relative flex h-4 w-4 shrink-0 items-center justify-center">
      <span className="absolute h-[2px] w-4 rounded-full bg-[#016DFD]" />
      <span
        className="absolute h-4 w-[2px] rounded-full bg-[#016DFD] transition-transform duration-300"
        style={{ transform: open ? "rotate(90deg)" : "rotate(0deg)" }}
      />
    </div>
  );
}

export default function FAQs() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <section id="faq" className="flex w-full items-center justify-center px-3 py-12 md:px-0">
      <div className="flex w-full max-w-[600px] flex-col gap-4">
        <h2 className="font-serif text-[28px] font-normal leading-[120%] tracking-[0em] text-[#016DFD]">
          FAQs
        </h2>

        <div className="flex w-full flex-col gap-3">
          {faqs.map((faq, i) => (
            <div
              key={faq.question}
              className="rounded-lg border border-[#c5dcff] bg-white"
            >
              <button
                onClick={() => toggle(i)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 border-none bg-transparent p-4 text-left"
              >
                <p className="font-sans text-[16px] font-normal leading-[140%] tracking-[-0.01em] text-foreground">
                  {faq.question}
                </p>
                <PlusIcon open={openIndex === i} />
              </button>

              <div
                className="grid transition-[grid-template-rows] duration-300 ease-in-out"
                style={{
                  gridTemplateRows: openIndex === i ? "1fr" : "0fr",
                }}
              >
                <div className="overflow-hidden">
                  <div className="px-4 pb-4">
                    <p className="font-sans text-[16px] font-normal leading-[140%] tracking-[-0.01em] text-muted">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
