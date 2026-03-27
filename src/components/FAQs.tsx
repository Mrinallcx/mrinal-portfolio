"use client";

import { useState } from "react";

const faqs = [
  {
    question: "What services do you offer?",
    answer:
      "We specialize in UI/UX design, Framer development, building design systems, and crafting strong brand identities.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "Project timelines depend on scope and complexity. Most projects are completed in 4-8 weeks.",
  },
  {
    question: "Can I see examples of your previous work?",
    answer:
      "Absolutely! Visit our projects section to view our portfolio.",
  },
  {
    question: "Do you offer post-project support?",
    answer:
      "Yes, we provide ongoing support to ensure your project\u2019s success.",
  },
  {
    question: "How do you handle revisions?",
    answer:
      "Our packages include revisions. Additional changes may incur extra fees.",
  },
];

function PlusIcon({ open }: { open: boolean }) {
  return (
    <div className="relative flex h-4 w-4 shrink-0 items-center justify-center">
      <span className="absolute h-[2px] w-4 rounded-full bg-foreground" />
      <span
        className="absolute h-4 w-[2px] rounded-full bg-foreground transition-transform duration-300"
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
    <section className="flex w-full items-center justify-center px-3 py-12 md:px-0">
      <div className="flex w-full max-w-[600px] flex-col gap-4">
        <h2 className="font-serif text-[28px] font-normal leading-[120%] tracking-[0em] text-foreground">
          FAQs
        </h2>

        <div className="flex w-full flex-col gap-3">
          {faqs.map((faq, i) => (
            <div
              key={faq.question}
              className="rounded-lg border border-[#dedee7] bg-[#f2f2f7]"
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
