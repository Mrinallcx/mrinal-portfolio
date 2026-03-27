export default function Footer() {
  return (
    <footer className="flex w-full items-center justify-center px-3 py-12 md:px-0">
      <div className="flex w-full max-w-[600px] flex-row items-center justify-between">
        <p className="font-sans text-[16px] font-normal leading-[140%] tracking-[-0.01em] text-muted">
          © 2024 — All rights reserved
        </p>
        <a
          href="https://pixsellz.io"
          target="_blank"
          rel="noopener noreferrer"
          className="font-sans text-[16px] font-normal leading-[140%] tracking-[-0.01em] text-foreground no-underline transition-opacity hover:opacity-70"
        >
          Made by Pixsellz
        </a>
      </div>
    </footer>
  );
}
