const flatFee = {
  title: "Flat Fee",
  description:
    "A one-time fee for a fixed scope of work, including major and minor requests.",
  priceLabel: "From",
  price: "$3,490/project",
  features: [
    "Includes up to 5 major design revisions",
    "1 month of post-project support",
    "Priority email support",
  ],
  cta: "Get Started",
  href: "https://pixsellz.lemonsqueezy.com/buy/078f8bec-aa17-4900-8de3-7831f2cfb5b2",
};

const monthly = {
  title: "Monthly",
  description:
    "Ideal for ongoing projects with unlimited requests and continuous development.",
  price: "$4,490/month",
  features: [
    "Unlimited design requests each month",
    "Dedicated project manager",
    "Monthly strategy call to align on goals and progress",
  ],
  cta: "Subscribe",
  href: "https://pixsellz.lemonsqueezy.com/buy/078f8bec-aa17-4900-8de3-7831f2cfb5b2",
};

function CtaButton({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex h-11 w-full items-center justify-center rounded-full border border-[#1c1c1e] bg-[#1c1c1e] px-6 font-sans text-[16px] font-medium leading-[140%] tracking-[-0.01em] text-white shadow-[0_1px_1px_0.05px_rgba(28,28,30,0.24),inset_0_2px_0_0_rgba(255,255,255,0.1),inset_0_8px_16px_0_rgba(255,255,255,0.16)] transition-opacity hover:opacity-90"
    >
      {label}
    </a>
  );
}

function FeatureItem({ text }: { text: string }) {
  return (
    <li className="flex flex-row items-start gap-2 font-sans text-[16px] font-normal leading-[140%] tracking-[-0.01em] text-foreground">
      <span className="shrink-0">✦</span>
      <span>{text}</span>
    </li>
  );
}

export default function SimplePricing() {
  return (
    <section className="flex w-full items-center justify-center px-3 py-12 md:px-0">
      <div className="flex w-full max-w-[600px] flex-col gap-6">
        <div className="flex w-full flex-col items-center gap-2">
          <h2 className="text-center font-serif text-[28px] font-normal leading-[120%] tracking-[0em] text-foreground">
            Simple Pricing
          </h2>
          <p className="text-center font-sans text-[16px] font-normal leading-[140%] tracking-[-0.01em] text-muted">
            Straightforward, transparent pricing that scales with your needs.
          </p>
        </div>

        <div className="flex w-full flex-col gap-4 md:flex-row">
          {/* Flat Fee card */}
          <div className="flex flex-1 flex-col gap-6 rounded-lg border border-[#dedee7] bg-[#f2f2f7] p-4">
            <div className="flex w-full flex-col gap-2">
              <h2 className="font-serif text-[28px] font-normal leading-[120%] tracking-[0em] text-foreground">
                {flatFee.title}
              </h2>
              <p className="font-sans text-[16px] font-normal leading-[140%] tracking-[-0.01em] text-muted">
                {flatFee.description}
              </p>
            </div>

            <div className="flex w-full flex-col gap-3">
              <div className="flex flex-col gap-1">
                <p className="font-sans text-[14px] font-normal leading-[140%] tracking-[-0.01em] text-muted">
                  {flatFee.priceLabel}
                </p>
                <h2 className="font-serif text-[28px] font-normal leading-[120%] tracking-[0em] text-foreground">
                  {flatFee.price}
                </h2>
              </div>

              <ul className="flex w-full flex-col gap-2">
                {flatFee.features.map((line) => (
                  <FeatureItem key={line} text={line} />
                ))}
              </ul>
            </div>

            <CtaButton href={flatFee.href} label={flatFee.cta} />
          </div>

          {/* Monthly card */}
          <div className="flex flex-1 flex-col gap-6 rounded-lg border border-[#dedee7] bg-[#e8e8f1] p-4">
            <div className="flex w-full flex-col gap-2">
              <h2 className="font-serif text-[28px] font-normal leading-[120%] tracking-[0em] text-foreground">
                {monthly.title}
              </h2>
              <p className="font-sans text-[16px] font-normal leading-[140%] tracking-[-0.01em] text-muted">
                {monthly.description}
              </p>
            </div>

            <div className="flex w-full flex-col gap-3">
              <div className="flex flex-col gap-1">
                <h2 className="font-serif text-[28px] font-normal leading-[120%] tracking-[0em] text-foreground">
                  {monthly.price}
                </h2>
              </div>

              <ul className="flex w-full flex-col gap-2">
                {monthly.features.map((line) => (
                  <FeatureItem key={line} text={line} />
                ))}
              </ul>
            </div>

            <CtaButton href={monthly.href} label={monthly.cta} />
          </div>
        </div>
      </div>
    </section>
  );
}
