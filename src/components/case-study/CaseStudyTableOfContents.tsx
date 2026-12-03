"use client";

export type TocItem = { id: string; label: string };

export type { TocItem as CaseStudyTocItem };

function TocLinks({
  items,
  className = "",
  linkClassName = "",
}: {
  items: TocItem[];
  className?: string;
  linkClassName?: string;
}) {
  return (
    <ul className={className}>
      {items.map(({ id, label }) => (
        <li key={id}>
          <a
            href={`#${id}`}
            className={`font-sans text-[14px] leading-[140%] text-[#016DFD] no-underline hover:underline ${linkClassName}`}
          >
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function CaseStudyTableOfContents({
  items,
  title = "On this page",
}: {
  items: TocItem[];
  title?: string;
}) {
  return (
    <>
      {/* Large screens: fixed in the left gutter beside the 600px column */}
      <nav
        aria-label="Case study sections"
        className="pointer-events-none fixed top-24 z-40 hidden w-40 lg:block"
        style={{ left: "max(1rem, calc(50% - 300px - 11rem - 1.5rem))" }}
      >
        <div className="pointer-events-auto max-h-[calc(100vh-7rem)] overflow-y-auto pr-2">
          <p className="mb-3 font-sans text-[13px] font-medium uppercase tracking-wide text-muted">
            {title}
          </p>
          <TocLinks items={items} className="flex flex-col gap-2" />
        </div>
      </nav>

      {/* Below xl: sticky jump bar while scrolling */}
      <nav
        aria-label="Case study sections"
        className="sticky top-0 z-40 -mx-3 mb-8 border-b border-[#E3EBF6] bg-white/95 px-3 py-3 backdrop-blur-sm lg:hidden"
      >
        <p className="mb-2 font-sans text-[13px] font-medium uppercase tracking-wide text-muted">
          {title}
        </p>
        <p className="sr-only">Jump to a section</p>
        <div className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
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
    </>
  );
}