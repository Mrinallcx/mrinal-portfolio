const links = [
  { label: "About", href: "/#hero", external: false },
  { label: "Works", href: "/#works", external: false },
  {
    label: "Review",
    href: "https://www.linkedin.com/in/uxmrinal/details/recommendations/?detailScreenTabIndex=0",
    external: true,
  },
  { label: "FAQ", href: "/#faq", external: false },
  // { label: "Hobby", href: "/hobby", external: false },
];

export default function Navbar() {
  return (
    <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 print:hidden">
      <nav className="flex flex-row items-center gap-1 rounded-full border border-[#c5dcff] bg-white px-2 py-1.5 shadow-sm">
        <div className="flex flex-row items-center">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              className="shrink-0 whitespace-nowrap rounded-lg px-3 py-2 font-sans text-[16px] font-normal leading-[140%] tracking-[-0.01em] text-[#016DFD] no-underline transition-colors hover:bg-[#e8f2ff]"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="https://calendar.app.google/yo656rcmToXAbMru6"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-9 shrink-0 items-center justify-center whitespace-nowrap rounded-full border border-[#016DFD] bg-[#016DFD] px-4 font-sans text-[14px] font-medium leading-[140%] tracking-[-0.01em] text-white shadow-[0_1px_1px_0.05px_rgba(1,109,253,0.28),inset_0_2px_0_0_rgba(255,255,255,0.16),inset_0_8px_16px_0_rgba(255,255,255,0.18)] no-underline transition-opacity hover:opacity-90"
        >
          Book call
        </a>
      </nav>
    </div>
  );
}
