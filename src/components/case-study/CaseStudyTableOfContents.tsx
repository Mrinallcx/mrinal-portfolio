"use client";

export type TocItem = { id: string; label: string };

export default function CaseStudyTableOfContents({
  items,
  title = "On this page",
}: {
  items: TocItem[];
  title?: string;
}) {
  return (
    <nav
      aria-label="Case study sections"
      className="sticky top-0 z-40 -mx-3 mb-8 border-b border-[#E3EBF6] bg-white/95 px-3 py-3 backdrop-blur-sm md:mx-0 md:px-0"
    >
      <p className="mb-2 font-sans text-[13px] font-medium uppercase tracking-wide text-muted">
        {title}
      </p>
      <div className="hidden flex-col gap-2 md:flex">
        {items.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            className="font-sans text-[14px] leading-[140%] text-[#016DFD] no-underline hover:underline"
          >
            {label}
          </a>
        ))}
      </div>
      <div className="flex gap-2 overflow-x-auto pb-1 md:hidden [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {items.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            className="shrink-0 rounded-full border border-[#c5dcff] bg-[#f3f8ff] px-3 py-1.5 font-sans text-[13px] font-medium text-[#016DFD] no-underline transition-colors hover:bg-[#e8f2ff]"
          >
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}