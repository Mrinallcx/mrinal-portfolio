import Image from "next/image";

const articles = [
  {
    title: "The Art of Minimalism in Web Design",
    description:
      "How reducing clutter enhances user experience and boosts engagement.",
    date: "Aug 20, 2024",
    readTime: 3,
    image:
      "https://framerusercontent.com/images/t5aoTLoaLMV5PTFMF8EzpAdmkM.png",
    href: "./articles/the-art-of-minimalism-in-web-design",
  },
  {
    title: "Balancing Aesthetics and Functionality",
    description:
      "Striking the perfect balance between beauty and usability in modern UI/UX design",
    date: "Aug 12, 2024",
    readTime: 4,
    image:
      "https://framerusercontent.com/images/rfzjSI7Cfiy77rbFmEqAEZfULg.png",
    href: "./articles/balancing-aesthetics-and-functionality",
  },
  {
    title: "Designing for Accessibility: Beyond Compliance",
    description:
      "Why inclusive design is essential and how it benefits everyone",
    date: "Jul 30, 2024",
    readTime: 5,
    image:
      "https://framerusercontent.com/images/vurnr2Rf62wbivJNzXkAEmneDY.png",
    href: "./articles/designing-for-accessibility-beyond-compliance",
  },
  {
    title: "Framer: The Future of No-Code Design",
    description:
      "Leveraging Framer to create dynamic, responsive websites without writing a single line of code",
    date: "Jul 14, 2024",
    readTime: 2,
    image:
      "https://framerusercontent.com/images/252B2R2weu3NddTqL195B1DhA.png",
    href: "./articles/framer-the-future-of-no-code-design",
  },
];

function ArrowIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M3.33337 8H12.6667M12.6667 8L8.66671 4M12.6667 8L8.66671 12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function LatestInsights() {
  return (
    <section className="flex w-full items-center justify-center px-3 py-12 md:px-0">
      <div className="flex w-full max-w-[600px] flex-col gap-6">
        <div className="flex w-full flex-col gap-2">
          <h2 className="font-serif text-[28px] font-normal leading-[120%] tracking-[0em] text-foreground">
            Latest Insights
          </h2>
          <p className="font-sans text-[16px] font-normal leading-[140%] tracking-[-0.01em] text-muted">
            Explore my thoughts on design, innovation, and creativity.
          </p>
        </div>

        <div className="flex w-full flex-col gap-4">
          {articles.map((article) => (
            <a
              key={article.title}
              href={article.href}
              className="flex flex-row gap-4 no-underline"
            >
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between">
                <div className="flex flex-col gap-1">
                  <h3 className="font-sans text-[16px] font-medium leading-[140%] tracking-[-0.01em] text-foreground">
                    {article.title}
                  </h3>
                  <p className="font-sans text-[16px] font-normal leading-[140%] tracking-[-0.01em] text-muted">
                    {article.description}
                  </p>
                </div>

                <div className="flex flex-row items-center gap-2">
                  <span className="font-sans text-[14px] font-normal leading-[140%] tracking-[-0.01em] text-muted">
                    {article.date}
                  </span>
                  <span className="h-1 w-1 rounded-full bg-[#b2b2b6]" />
                  <span className="font-sans text-[14px] font-normal leading-[140%] tracking-[-0.01em] text-muted">
                    {article.readTime} min
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>

        <a
          href="https://pixsellz.medium.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-sans text-[16px] font-normal leading-[140%] tracking-[-0.01em] text-foreground no-underline transition-opacity hover:opacity-70"
        >
          <span>Read on Medium</span>
          <ArrowIcon />
        </a>
      </div>
    </section>
  );
}
