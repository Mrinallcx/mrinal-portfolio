export function CaseStudyH3({
  id,
  children,
}: {
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <h3
      id={id}
      className="mt-6 font-sans text-[18px] font-medium leading-[150%] text-foreground first:mt-0"
    >
      {children}
    </h3>
  );
}

export function CaseStudyH2({
  id,
  children,
}: {
  id: string;
  children: React.ReactNode;
}) {
  return (
    <h2
      id={id}
      className="scroll-mt-24 font-serif text-[28px] font-normal leading-[120%] text-[#016DFD] md:scroll-mt-28"
    >
      {children}
    </h2>
  );
}

export function CaseStudyLead({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[18px] font-medium leading-[150%] tracking-[-0.01em] text-foreground">
      {children}
    </p>
  );
}

export function CaseStudyBody({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-sans text-[16px] font-normal leading-[160%] tracking-[-0.01em] text-foreground">
      {children}
    </p>
  );
}

export function CaseStudyList({ children }: { children: React.ReactNode }) {
  return (
    <ul className="list-disc space-y-2 pl-5 font-sans text-[16px] leading-[160%] text-foreground">
      {children}
    </ul>
  );
}

export function CaseStudyOrderedList({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ol className="list-decimal space-y-2 pl-5 font-sans text-[16px] leading-[160%] text-foreground">
      {children}
    </ol>
  );
}

export function CaseStudyTable({
  headers,
  rows,
}: {
  headers: string[];
  rows: string[][];
}) {
  return (
    <div className="-mx-3 overflow-x-auto px-3 md:mx-0 md:px-0">
      <table className="w-full min-w-[480px] border-collapse font-sans text-[15px] leading-[150%] text-foreground">
        <thead>
          <tr className="border-b border-[#E3EBF6]">
            {headers.map((h) => (
              <th
                key={h}
                scope="col"
                className="pb-3 pr-4 text-left font-medium text-foreground"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-[#E3EBF6]">
              {row.map((cell, j) => (
                <td key={j} className="py-3 pr-4 align-top text-foreground">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function CaseStudyTldrCard({
  rows,
}: {
  rows: { label: string; value: string }[];
}) {
  return (
    <dl className="grid gap-4 rounded-2xl border border-[#c5dcff] bg-[#f3f8ff] p-5 sm:grid-cols-2 lg:grid-cols-3">
      {rows.map(({ label, value }) => (
        <div key={label} className="flex flex-col gap-1">
          <dt className="font-sans text-[13px] font-medium uppercase tracking-wide text-muted">
            {label}
          </dt>
          <dd className="font-sans text-[15px] leading-[150%] text-foreground">
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function CaseStudySection({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`flex flex-col gap-4 pt-16 first:pt-0 ${className}`}
    >
      {children}
    </section>
  );
}

export function CaseStudyHr() {
  return <hr className="my-16 border-0 border-t border-[#E3EBF6]" />;
}