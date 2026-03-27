const links = [
  { label: "About", href: "#hero" },
  { label: "Works", href: "#works" },
  { label: "Services", href: "#services" },
];

export default function Navbar() {
  return (
    <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2">
      <nav className="flex flex-row items-center gap-1 rounded-full border border-[#dedee7] bg-white px-2 py-1.5 shadow-sm">
        <div className="flex flex-row items-center">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="rounded-lg px-4 py-2 font-sans text-[16px] font-normal leading-[140%] tracking-[-0.01em] text-foreground no-underline transition-colors hover:bg-[#f2f2f7]"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="https://pixsellz.lemonsqueezy.com/buy/078f8bec-aa17-4900-8de3-7831f2cfb5b2"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-9 items-center justify-center rounded-full border border-[#1c1c1e] bg-[#1c1c1e] px-4 font-sans text-[14px] font-medium leading-[140%] tracking-[-0.01em] text-white shadow-[0_1px_1px_0.05px_rgba(28,28,30,0.24),inset_0_2px_0_0_rgba(255,255,255,0.1),inset_0_8px_16px_0_rgba(255,255,255,0.16)] no-underline transition-opacity hover:opacity-90"
        >
          Get Template
        </a>
      </nav>
    </div>
  );
}
