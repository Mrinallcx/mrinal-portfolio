const skills = [
  "Product Strategy",
  "Product Thinking",
  "Product Ownership",
  "0-to-1 Building",
  "MVP Development",
  "Product Growth",
  "AI Product Development",
  "AI Agents",
  "Agentic Workflows",
  "LLM Integration",
  "Prompt Engineering",
  "Generative AI",
  "Product Design",
  "UX/UI Design",
  "Design Systems",
  "Interaction Design",
  "Rapid Prototyping",
  "Figma",
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "Cursor",
  "Lovable",
];

export default function Skills() {
  return (
    <section className="mx-auto flex w-full max-w-[600px] flex-col gap-6 px-3 py-12 md:px-0">
      <h2 className="font-serif text-[28px] font-normal leading-[120%] tracking-[0em] text-[#016DFD]">
        Skills & Expertise
      </h2>

      <div className="flex flex-wrap gap-2">
        {skills.map((label) => (
          <span
            key={label}
            className="inline-flex items-center rounded-full border border-[#c5dcff] bg-[#f3f8ff] px-3 py-1.5 font-sans text-[14px] font-normal leading-[140%] tracking-[-0.01em] text-[#016DFD]"
          >
            {label}
          </span>
        ))}
      </div>
    </section>
  );
}
