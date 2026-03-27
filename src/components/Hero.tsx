import Image from "next/image";

const socialLinks = [
  { label: "Linkedin", href: "https://www.linkedin.com/" },
  { label: "X / Twitter", href: "https://twitter.com/pixsellz" },
  { label: "Dribbble", href: "https://dribbble.com/pixsellz" },
  { label: "Layers", href: "https://layers.to/" },
];

export default function Hero() {
  return (
    <section className="flex flex-col gap-8 w-full max-w-[600px] mx-auto px-3 md:px-0 py-12 md:pt-24 md:pb-12">
      {/* Author */}
      <div className="flex items-center gap-3">
        <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0">
          <Image
            src="https://framerusercontent.com/images/yh0Mr3SSPVjd6MZIAZu5sePMwc.png"
            alt="Shokhnur Ruziev"
            fill
            sizes="48px"
            className="object-cover"
            priority
          />
        </div>
        <div className="flex flex-col">
          <h3
            className="font-serif text-[20px] font-normal leading-[120%] tracking-[0em] text-foreground"
          >
            Shokhnur Ruziev
          </h3>
          <p className="font-sans text-[16px] font-normal leading-[140%] tracking-[-0.01em] text-muted">
            UX/UI &amp; Product Designer
          </p>
        </div>
      </div>

      {/* Headline & Description */}
      <div className="flex flex-col gap-5">
        <h1 className="font-serif text-[36px] md:text-[40px] font-normal leading-[120%] tracking-[0em] bg-gradient-to-b from-[#111112] to-[#727275] bg-clip-text text-transparent">
          Designing software that looks great and works seamlessly together.
        </h1>
        <p className="font-sans text-[18px] font-normal leading-[140%] tracking-[-0.01em] text-muted">
          I&apos;m Shokhnur, a UX/UI and Product Designer with 7 years of
          experience. I&apos;ve created mobile apps and web platforms for
          millions of users and led projects for fast-growing startups. I blend
          innovative design with user insights to craft functional, exceptional
          products.
        </p>
      </div>

      {/* CTA Row */}
      <div className="flex flex-wrap items-center gap-3">
        <a
          href="#cta"
          className="inline-flex items-center justify-center h-11 px-6 rounded-full font-sans text-[16px] font-medium leading-[140%] tracking-[-0.01em] text-white bg-[#1c1c1e] border border-[#1c1c1e] shadow-[0_1px_1px_0.05px_rgba(28,28,30,0.24),inset_0_2px_0_0_rgba(255,255,255,0.1),inset_0_8px_16px_0_rgba(255,255,255,0.16)] transition-opacity hover:opacity-90"
        >
          Start Project
        </a>

        <div className="flex items-center gap-2 px-3 h-11">
          <span className="relative flex h-3 w-3">
            <span className="absolute inset-0 animate-[pulse-ring_2s_ease-in-out_infinite] rounded-full bg-available-bg" />
            <span className="absolute top-1/2 left-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-available" />
          </span>
          <span className="font-sans text-[16px] font-normal leading-[140%] tracking-[-0.01em] text-foreground">
            Available for work
          </span>
        </div>
      </div>

      {/* Social Links */}
      <div className="flex items-center gap-0">
        {socialLinks.map((link, i) => (
          <div key={link.label} className="flex items-center">
            {i > 0 && (
              <span className="w-px h-4 bg-[#e5e5e5] mx-1" />
            )}
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans text-[16px] font-normal leading-[140%] tracking-[-0.01em] text-foreground px-2 py-1 rounded-lg transition-colors hover:bg-[#f5f5f5]"
            >
              {link.label}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
