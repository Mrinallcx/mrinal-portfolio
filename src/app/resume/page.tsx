import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Mrinal Chakraborty — Resume",
  description:
    "Resume of Mrinal Chakraborty, Senior Product Engineer. 7 years building AI, UX, and web products.",
};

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
  "Customer Centricity",
  "Prioritization",
  "Resilience",
  "Team Management",
  "Strategic Thinking",
  "Agile Methodology",
  "Motion Design",
  "Cascading Style Sheets (CSS)",
  "Design Thinking",
  "Information Architecture",
  "Invision (Design Software)",
  "Micro-interactions",
  "Motion Prototyping",
  "Prototyping",
  "Typography & Visual Craft",
  "Usability",
  "Usability Testing",
  "User Experience (UX)",
  "User Flows",
  "User Interface (UI)",
  "User Research",
  "User-Centered Design",
  "Visual Design",
  "Wireframing",
  "WCAG",
  "FigJam",
  "Miro",
];

const tools = [
  "Figma",
  "FigJam",
  "Miro",
  "Framer",
  "Photoshop",
  "Illustrator",
  "Rive",
  "Spline",
  "Midjourney",
  "Hugging Face",
  "Runway",
  "Krea",
  "Higgsfield",
  "Cursor",
  "Lovable",
  "Next.js",
  "React",
  "TypeScript",
  "OpenAI",
  "Gemini",
  "LangChain",
  "Vercel",
  "GitHub",
  "Node.js",
  "shadcn/ui",
];

export default function ResumePage() {
  return (
    <main className="min-h-screen bg-white text-[#102033]">
      <style>{`
        @media print {
          @page { margin: 0.6in; }
          nextjs-portal { display: none !important; }
        }
      `}</style>
      <article className="mx-auto w-full max-w-[740px] px-6 py-10 print:max-w-none print:px-0 print:py-0">
        <p className="mb-8 flex flex-wrap gap-x-4 gap-y-2 font-sans text-[14px] print:hidden">
          <Link href="/" className="text-[#016DFD] no-underline hover:underline">
            Back to portfolio
          </Link>
          <a
            href="/Mrinal-Chakraborty-Resume.pdf"
            download
            className="text-[#016DFD] no-underline hover:underline"
          >
            Download PDF resume
          </a>
          <a
            href="/Mrinal-Chakraborty-Resume.docx"
            download
            className="text-[#016DFD] no-underline hover:underline"
          >
            Download Word resume
          </a>
          <a
            href="/Mrinal-Chakraborty-Resume.txt"
            download
            className="text-[#016DFD] no-underline hover:underline"
          >
            Download text resume
          </a>
        </p>

        <header className="border-b border-[#102033] pb-4">
          <h1 className="font-sans text-[28px] font-medium leading-[120%] tracking-normal">
            Mrinal Chakraborty
          </h1>
          <p className="mt-1 font-sans text-[16px] leading-[140%]">
            Senior Product Engineer
          </p>
          <p className="mt-2 font-sans text-[14px] leading-[160%] text-[#102033]">
            Gurugram, Haryana, India
            <br />
            Open to on-site, hybrid, and remote. Available to join immediately.
            <br />
            <a href="tel:+918811837252" className="text-[#102033] underline">
              +91 8811837252
            </a>
            {" · "}
            <a
              href="mailto:aiengineer.mrinal@gmail.com"
              className="text-[#102033] underline"
            >
              aiengineer.mrinal@gmail.com
            </a>
            <br />
            <a
              href="https://www.linkedin.com/in/uxmrinal/"
              className="text-[#102033] underline"
            >
              linkedin.com/in/uxmrinal
            </a>
            {" · "}
            <a href="https://x.com/mrin_ai" className="text-[#102033] underline">
              x.com/mrin_ai
            </a>
          </p>
        </header>

        <section className="mt-6">
          <h2 className="font-sans text-[13px] font-medium uppercase tracking-[0.08em]">
            Professional Summary
          </h2>
          <p className="mt-2 font-sans text-[15px] leading-[160%]">
            Senior Product Engineer with 7 years of experience. Built and
            shipped 30+ production-grade products across UX, AI, and web.
            Builds AI products from 0 to 100, turning ideas into real users and
            revenue. Shipped 5 projects at LCX that brought in more than $100K
            in transaction volume, with 1M+ users across the platforms. Seeking
            a Senior Product Engineer role to take a product from idea to
            launch, combining design and engineering.
          </p>
        </section>

        <section className="mt-6">
          <h2 className="font-sans text-[13px] font-medium uppercase tracking-[0.08em]">
            Professional Experience
          </h2>

          <div className="mt-3">
            <h3 className="font-sans text-[16px] font-medium leading-[140%]">
              Senior Product Engineer
            </h3>
            <p className="font-sans text-[14px] leading-[160%]">
              Toto Finance · March 2026 – Present
            </p>
            <ul className="mt-1 list-disc pl-5 font-sans text-[15px] leading-[160%]">
              <li>
                Led 2 designers for the past year at Toto Finance and LCX.
              </li>
              <li>
                Designed and developed Toto Finance&apos;s new digital
                experience, supporting its transition to RWA and critical
                mineral tokenization.
              </li>
              <li>
                Designed and developed 50+ pages across product platforms,
                websites, and admin dashboards.
              </li>
              <li>
                Built admin panels and internal tools using React, Next.js,
                TypeScript, and shadcn/ui.
              </li>
              <li>
                Integrated frontend interfaces with backend services and APIs.
              </li>
              <li>
                Used AI-assisted development tools, including Cursor and
                Lovable, to build production-ready products.
              </li>
            </ul>
          </div>

          <div className="mt-4">
            <h3 className="font-sans text-[16px] font-medium leading-[140%]">
              Senior User Experience Designer
            </h3>
            <p className="font-sans text-[14px] leading-[160%]">
              Toto Finance · March 2025 – March 2026
            </p>
            <ul className="mt-1 list-disc pl-5 font-sans text-[15px] leading-[160%]">
              <li>
                Led end-to-end product design for tiamonds.com, including the
                marketplace, landing pages, and marketing website.
              </li>
              <li>
                Established visual identities and design systems across evolving
                product brands.
              </li>
              <li>
                Created marketing assets, social media creatives, campaign
                graphics, and promotional videos.
              </li>
              <li>
                Improved digital experiences with a focus on usability,
                aesthetics, and engagement.
              </li>
            </ul>
          </div>

          <div className="mt-4">
            <p className="font-sans text-[15px] font-medium leading-[160%]">
              Key impact
            </p>
            <p className="font-sans text-[14px] leading-[160%]">Toto Finance</p>
            <ul className="mt-1 list-disc pl-5 font-sans text-[15px] leading-[160%]">
              <li>
                Contributed to the evolution of two product brands within the
                LCX ecosystem.
              </li>
              <li>
                Supported a platform reaching approximately 300K monthly
                website visitors.
              </li>
              <li>
                Contributed to product development and brand growth during its
                targeted $2M pre-seed fundraising phase.
              </li>
            </ul>
          </div>

          <div className="mt-4">
            <h3 className="font-sans text-[16px] font-medium leading-[140%]">
              User Experience Designer
            </h3>
            <p className="font-sans text-[14px] leading-[160%]">
              LCX · April 2022 – March 2025
            </p>
            <ul className="mt-1 list-disc pl-5 font-sans text-[15px] leading-[160%]">
              <li>Led 2 designers for the past year at LCX and Toto Finance.</li>
              <li>
                Shipped 5 projects that brought in more than $100K in
                transaction volume, with 1M+ users across the platforms.
              </li>
              <li>
                Shipped PayAgent, noncustodial crypto payments for people,
                merchants, and autonomous software agents.
              </li>
              <li>
                Shipped the PayAgent Merchant and AI Agent API for programmable
                payment verification and spending controls for registered
                autonomous agents.
              </li>
              <li>
                Shipped LCX Chat, bringing live markets, crypto, and DeFi into
                one search with sourced answers, charts, and agent workflows
                for humans and AI.
              </li>
            </ul>
          </div>

          <div className="mt-4">
            <h3 className="font-sans text-[16px] font-medium leading-[140%]">
              User Interface Designer
            </h3>
            <p className="font-sans text-[14px] leading-[160%]">
              Webbicles · June 2019 – December 2022
            </p>
            <ul className="mt-1 list-disc pl-5 font-sans text-[15px] leading-[160%]">
              <li>Designed user interfaces for production digital products.</li>
            </ul>
          </div>
        </section>

        <section className="mt-6">
          <h2 className="font-sans text-[13px] font-medium uppercase tracking-[0.08em]">
            Selected Projects
          </h2>
          <ul className="mt-2 space-y-3 font-sans text-[15px] leading-[160%]">
            <li>
              <span className="font-medium">PayAgent</span> · Live ·{" "}
              <a href="https://www.payagent.co/" className="underline">
                payagent.co
              </a>
              <br />
              Noncustodial crypto payments for people, merchants, and
              autonomous software agents.
            </li>
            <li>
              <span className="font-medium">
                PayAgent Merchant & AI Agent API
              </span>{" "}
              · Live ·{" "}
              <a href="https://www.payagent.co/docs" className="underline">
                payagent.co/docs
              </a>
              <br />
              Programmable payment verification and spending controls for
              registered autonomous agents.
            </li>
            <li>
              <span className="font-medium">LCX Chat</span> · Live ·{" "}
              <a href="https://lcx.ai/chat" className="underline">
                lcx.ai/chat
              </a>
              <br />
              Live markets, crypto, and DeFi in one search. Sourced answers,
              charts, and agent workflows for humans and AI.
            </li>
            <li>
              <span className="font-medium">LCX F</span> · In progress
              <br />
              A finance-tuned language model on Qwen3.8 27B, trained on NASDAQ
              equities and crypto market data for research, analysis, and agent
              reasoning.
            </li>
            <li>
              <span className="font-medium">Agent Harness for DEX</span> · In
              progress
              <br />
              Policy-aware runtime that lets autonomous agents discover
              liquidity, quote routes, and execute on Liberty DEX, with spend
              caps, guardrails, and auditable tool calls.
            </li>
            <li>
              <span className="font-medium">Agentic Marketplace</span> · In
              progress
              <br />
              A unified catalog for agents to call finance, data, and model
              APIs from one balance, metered per request, with discovery, spend
              limits, and usage history.
            </li>
          </ul>
        </section>

        <section className="mt-6">
          <h2 className="font-sans text-[13px] font-medium uppercase tracking-[0.08em]">
            Skills
          </h2>
          <p className="mt-2 font-sans text-[15px] leading-[160%]">
            {skills.join(", ")}
          </p>
        </section>

        <section className="mt-6">
          <h2 className="font-sans text-[13px] font-medium uppercase tracking-[0.08em]">
            Technical Skills
          </h2>
          <p className="mt-2 font-sans text-[15px] leading-[160%]">
            {tools.join(", ")}
          </p>
        </section>
      </article>
    </main>
  );
}
