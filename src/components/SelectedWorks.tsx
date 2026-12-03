import Image from "next/image";

const projects = [
  {
    category: "AI payments",
    title: "PayAgent",
    description:
      "Noncustodial crypto payments for people, merchants, and autonomous software agents.",
    image: "/works/payagent.jpg",
    href: "/works/payagent",
    caseStudy: true,
    liveHref: "https://www.payagent.co/",
  },
  {
    category: "Agent commerce",
    title: "PayAgent Merchant & AI Agent API",
    description:
      "Programmable payment verification and spending controls for registered autonomous agents.",
    image: "/works/payagent-merchant-api.jpg",
    href: "/works/payagent-merchant",
    caseStudy: true,
    liveHref: "https://www.payagent.co/docs",
  },
  {
    category: "Conversational AI",
    title: "LCX Chat",
    description:
      "Live markets, crypto, and DeFi in one search. Sourced answers, charts, and agent workflows for humans and AI.",
    image: "/works/lcx-chat.jpg",
    href: "https://lcx.ai/chat",
  },
  {
    category: "Foundation models",
    title: "LCX F",
    description:
      "A finance-tuned language model on Qwen3.8 27B—trained on NASDAQ equities and crypto market data for research, analysis, and agent reasoning.",
    image: "/works/future-lcx-f.jpg",
    href: "https://ailab-delta.vercel.app/#future-products",
  },
  {
    category: "Agent infrastructure",
    title: "Agent Harness for DEX",
    description:
      "Policy-aware runtime that lets autonomous agents discover liquidity, quote routes, and execute on Liberty DEX—with spend caps, guardrails, and auditable tool calls.",
    image: "/works/future-agent-harness-dex.jpg",
    href: "https://ailab-delta.vercel.app/#future-products",
  },
  {
    category: "Agent commerce",
    title: "Agentic Marketplace",
    description:
      "A unified catalog for agents to call finance, data, and model APIs from one balance—metered per request, with discovery, spend limits, and usage history built in.",
    image: "/works/future-agentic-marketplace.jpg",
    href: "https://ailab-delta.vercel.app/#future-products",
  },
];

const arrowSvg = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    className="w-6 h-6"
  >
    <path
      d="M 16.5 7.5 L 6 18"
      fill="transparent"
      strokeWidth="1.5"
      stroke="#016DFD"
      strokeLinecap="round"
      strokeMiterlimit="10"
    />
    <path
      d="M 8 6.188 C 8 6.188 16.048 5.509 17.269 6.731 C 18.491 7.952 17.812 16 17.812 16"
      fill="transparent"
      strokeWidth="1.5"
      stroke="#016DFD"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function SelectedWorks() {
  return (
    <section id="works" className="flex flex-col gap-6 w-full max-w-[600px] mx-auto px-3 md:px-0 py-12">
      <h2 className="font-serif text-[28px] font-normal leading-[120%] tracking-[0em] text-[#016DFD]">
        Best Work
      </h2>

      <div className="flex flex-col gap-8">
        {projects.map((project) => {
          const internal = !project.href.startsWith("http");
          return (
          <a
            key={project.title}
            href={project.href}
            {...(internal
              ? {}
              : { target: "_blank", rel: "noopener noreferrer" })}
            className="group flex flex-col gap-3 cursor-pointer w-full"
          >
            <div className="relative w-full aspect-[2/1] overflow-hidden rounded-lg bg-[#e8f2ff]">
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 640px) 100vw, 600px"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>

            <div className="flex items-start justify-between w-full">
              <div className="flex flex-col gap-1 flex-1 min-w-0">
                <p className="font-sans text-[14px] font-normal leading-[140%] tracking-[-0.01em] text-muted">
                  {project.category}
                </p>
                <p className="font-sans text-[16px] font-normal leading-[140%] tracking-[-0.01em] text-foreground">
                  {project.title}
                </p>
                <p className="font-sans text-[16px] font-normal leading-[140%] tracking-[-0.01em] text-muted">
                  {project.description}
                </p>
                {"caseStudy" in project && project.caseStudy ? (
                  <p className="font-sans text-[14px] font-normal leading-[140%] tracking-[-0.01em] text-[#016DFD]">
                    Read case study
                  </p>
                ) : (
                  <p className="font-sans text-[14px] font-normal leading-[140%] tracking-[-0.01em] text-muted">
                    Coming soon
                  </p>
                )}
              </div>

              {/* Arrow with slide animation */}
              <div className="relative w-6 h-6 overflow-hidden shrink-0 mt-0.5">
                <div className="absolute top-0 left-0 w-6 h-6 transition-transform duration-300 ease-out group-hover:translate-x-6 group-hover:-translate-y-6">
                  {arrowSvg}
                </div>
                <div className="absolute -bottom-6 -left-6 w-6 h-6 transition-transform duration-300 ease-out group-hover:translate-x-6 group-hover:-translate-y-6">
                  {arrowSvg}
                </div>
              </div>
            </div>
          </a>
        );
        })}
      </div>
    </section>
  );
}
