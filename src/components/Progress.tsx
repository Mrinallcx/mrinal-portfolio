const steps = [
  {
    number: 1,
    title: "Research & Discovery",
    description:
      "Figure out exactly what the project is all about and collect a bunch of information from different people to make sure the design is right on target.",
  },
  {
    number: 2,
    title: "Wireframing & Prototyping",
    description:
      "Figure out exactly what the project is all about and collect a bunch of information from different people to make sure the design is right on target.",
  },
  {
    number: 3,
    title: "Design & Development",
    description:
      "Transform initial prototypes into high-quality designs and develop them into fully operational products.",
  },
  {
    number: 4,
    title: "Testing & Iteration",
    description:
      "Conducting thorough testing, gathering feedback, and making necessary refinements to ensure the final product meets expectations.",
  },
  {
    number: 5,
    title: "Launch & Support",
    description:
      "Introduce the finished product to the market and offer continuous assistance to guarantee its success after launch.",
  },
];

export default function Progress() {
  return (
    <section className="flex w-full items-center justify-center px-3 py-12 md:px-0">
      <div className="flex w-full max-w-[600px] flex-col gap-6">
        <div className="flex w-full flex-col gap-2">
          <h2 className="font-serif text-[28px] font-normal leading-[120%] tracking-[0em] text-foreground">
            Progress
          </h2>
          <p className="font-sans text-[16px] font-normal leading-[140%] tracking-[-0.01em] text-muted">
            A step-by-step approach to delivering successful projects from
            concept to completion.
          </p>
        </div>

        <div className="flex w-full flex-col">
          {steps.map((step, i) => (
            <div key={step.number} className="flex flex-row gap-4">
              <div className="flex flex-col items-center">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#dedee7]">
                  <span className="font-serif text-[20px] font-normal leading-[120%] text-foreground">
                    {step.number}
                  </span>
                </div>
                {i < steps.length - 1 && (
                  <div className="w-px flex-1 bg-[#dedee7]" />
                )}
              </div>

              <div className="flex flex-col gap-2 pb-6">
                <h3 className="font-sans text-[16px] font-medium leading-[140%] tracking-[-0.01em] text-foreground">
                  {step.title}
                </h3>
                <p className="font-sans text-[16px] font-normal leading-[140%] tracking-[-0.01em] text-muted">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
