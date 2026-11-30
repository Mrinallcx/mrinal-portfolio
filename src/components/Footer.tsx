export default function Footer() {
  return (
    <footer className="flex w-full items-center justify-center px-3 py-12 md:px-0">
      <div className="flex w-full max-w-[600px] flex-row items-center justify-between">
        <p className="font-sans text-[16px] font-normal leading-[140%] tracking-[-0.01em] text-muted">
          © 2026 — All rights reserved
        </p>
        <p className="inline-flex items-center gap-1 font-sans text-[16px] font-normal leading-[140%] tracking-[-0.01em] text-muted">
          built with love
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            aria-hidden
            className="h-4 w-4 shrink-0"
            fill="#016DFD"
          >
            <path d="M12 21s-6.7-4.35-9.33-8.22C.74 10.07 1.4 6.6 4.2 5.16c2.02-1.04 4.36-.5 5.8 1.24L12 8.7l1.99-2.3c1.45-1.74 3.79-2.28 5.8-1.24 2.8 1.44 3.47 4.91 1.54 7.62C18.7 16.65 12 21 12 21z" />
          </svg>
        </p>
      </div>
    </footer>
  );
}
