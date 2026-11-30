import Image from "next/image";
import heroAvatar from "@/assets/profile.jpg";
import { ModeSwitch } from "@/components/SiteMode";

const socialLinks = [
  { label: "Linkedin", href: "https://www.linkedin.com/in/uxmrinal/", external: true },
  { label: "X / Twitter", href: "https://x.com/mrin_ai", external: true },
  { label: "aiengineer.mrinal@gmail.com", href: "mailto:aiengineer.mrinal@gmail.com" },
  { label: "+91 8811837252", href: "tel:+918811837252" },
];

export default function Hero() {
  return (
    <section id="hero" className="flex flex-col gap-8 w-full max-w-[600px] mx-auto px-3 md:px-0 py-12 md:pt-24 md:pb-12">
      {/* Author */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
        <Image
          src={heroAvatar}
          alt="Mrinal Chakraborty"
          width={48}
          height={48}
          priority
          className="h-12 w-12 shrink-0 rounded-full object-cover [image-rendering:pixelated]"
        />
        <div className="flex min-w-0 flex-col">
          <h3
            className="font-serif text-[20px] font-normal leading-[120%] tracking-[0em] text-[#016DFD]"
          >
            Mrinal Chakraborty
          </h3>
          <p className="font-sans text-[16px] font-normal leading-[140%] tracking-[-0.01em] text-muted">
            Sr. Product Engineer
          </p>
        </div>
        </div>
        <ModeSwitch />
      </div>

      {/* Headline & Description */}
      <div className="flex flex-col gap-5">
        <h1 className="font-serif text-[36px] md:text-[40px] font-normal leading-[120%] tracking-[0em] bg-gradient-to-b from-[#014fbe] to-[#016DFD] bg-clip-text text-transparent">
          I build AI products from 0 to 100, turning ideas into real users and revenue.
        </h1>
        <p className="font-sans text-[18px] font-normal leading-[140%] tracking-[-0.01em] text-muted">
          Sr. Product Engineer with 7 years of experience. I&apos;ve built
          and shipped 30+ production-grade products, along with that I shipped
          5 projects at LCX which bring the volume of txn more than $100K with
          1M+ users across the platforms.
        </p>
      </div>

      {/* CTA Row */}
      <div className="flex flex-wrap items-center gap-3">
        <a
          href="/resume"
          className="inline-flex items-center justify-center h-11 px-6 rounded-full font-sans text-[16px] font-medium leading-[140%] tracking-[-0.01em] text-white bg-[#016DFD] border border-[#016DFD] shadow-[0_1px_1px_0.05px_rgba(1,109,253,0.28),inset_0_2px_0_0_rgba(255,255,255,0.16),inset_0_8px_16px_0_rgba(255,255,255,0.18)] transition-opacity hover:opacity-90"
        >
          Resume/CV
        </a>

        <div className="flex items-center gap-2 px-3 h-11">
          <span className="relative flex h-3 w-3">
            <span className="absolute inset-0 animate-[pulse-ring_2s_ease-in-out_infinite] rounded-full bg-available-bg" />
            <span className="absolute top-1/2 left-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-available" />
          </span>
          <span className="font-sans text-[16px] font-normal leading-[140%] tracking-[-0.01em] text-foreground">
            Open to work
          </span>
        </div>
      </div>

      {/* Social Links */}
      <div className="flex flex-wrap items-center gap-0">
        {socialLinks.map((link, i) => (
          <div key={link.label} className="flex items-center">
            {i > 0 && (
              <span className="w-px h-4 bg-[#c5dcff] mx-1" />
            )}
            <a
              href={link.href}
              {...(link.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="font-sans text-[16px] font-normal leading-[140%] tracking-[-0.01em] text-[#016DFD] px-2 py-1 rounded-lg transition-colors hover:bg-[#e8f2ff]"
            >
              {link.label}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
