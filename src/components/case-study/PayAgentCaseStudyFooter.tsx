import Link from "next/link";

export function PayAgentCaseStudyFooter({
  variant,
}: {
  variant: "product" | "merchant";
}) {
  if (variant === "product") {
    return (
      <div className="flex flex-col gap-6">
        <div className="flex flex-wrap gap-3">
          <a
            href="https://payagent.co"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center justify-center rounded-full border border-[#016DFD] bg-[#016DFD] px-6 font-sans text-[16px] font-medium text-white shadow-[0_1px_1px_0.05px_rgba(1,109,253,0.28)] transition-opacity hover:opacity-90"
          >
            Try PayAgent
          </a>
          <Link
            href="/works/payagent-merchant"
            className="inline-flex h-11 items-center justify-center rounded-full border border-[#016DFD] bg-white px-6 font-sans text-[16px] font-medium text-[#016DFD] transition-colors hover:bg-[#e8f2ff]"
          >
            Next case study: Merchant &amp; AI Agent API
          </Link>
          <a
            href="https://calendar.app.google/yo656rcmToXAbMru6"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center justify-center rounded-full border border-[#016DFD] bg-white px-6 font-sans text-[16px] font-medium text-[#016DFD] transition-colors hover:bg-[#e8f2ff]"
          >
            Book a call with me
          </a>
        </div>
        <p className="font-sans text-[15px] text-muted">
          Built for developers too:{" "}
          <a
            href="https://www.payagent.co/docs"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#016DFD] no-underline hover:underline"
          >
            PayAgent developer docs
          </a>
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap gap-3">
        <a
          href="https://payagent.co"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center justify-center rounded-full border border-[#016DFD] bg-[#016DFD] px-6 font-sans text-[16px] font-medium text-white shadow-[0_1px_1px_0.05px_rgba(1,109,253,0.28)] transition-opacity hover:opacity-90"
        >
          Try PayAgent
        </a>
        <Link
          href="/works/payagent"
          className="inline-flex h-11 items-center justify-center rounded-full border border-[#016DFD] bg-white px-6 font-sans text-[16px] font-medium text-[#016DFD] transition-colors hover:bg-[#e8f2ff]"
        >
          Previous case study: PayAgent
        </Link>
        <a
          href="https://calendar.app.google/yo656rcmToXAbMru6"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center justify-center rounded-full border border-[#016DFD] bg-white px-6 font-sans text-[16px] font-medium text-[#016DFD] transition-colors hover:bg-[#e8f2ff]"
        >
          Book a call with me
        </a>
      </div>
      <p className="font-sans text-[15px] text-muted">
        Built for developers too:{" "}
        <a
          href="https://www.payagent.co/docs"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#016DFD] no-underline hover:underline"
        >
          PayAgent developer docs
        </a>
      </p>
    </div>
  );
}