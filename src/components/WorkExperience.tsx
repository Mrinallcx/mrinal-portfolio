const experiences = [
  {
    period: "2024 – Present",
    title: "Senior UX/UI and product designer",
    company: "Apple",
    href: "https://apple.com/",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-5 h-5 shrink-0" style={{ fill: "rgb(114, 114, 117)" }}>
        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
      </svg>
    ),
  },
  {
    period: "2022 – 2024",
    title: "Lead UX/UI and Product Designer",
    company: "Twitter",
    href: "https://twitter.com/",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-5 h-5 shrink-0" style={{ fill: "rgb(114, 114, 117)" }}>
        <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z" />
      </svg>
    ),
  },
  {
    period: "2020 – 2022",
    title: "Senior UX/UI Designer and Researcher",
    company: "Linkedin",
    href: "https://www.linkedin.com/",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-5 h-5 shrink-0" style={{ fill: "rgb(114, 114, 117)" }}>
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
  {
    period: "2018 – 2020",
    title: "Mid-Level UX/UI Designer",
    company: "Google",
    href: "https://www.google.com/",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-5 h-5 shrink-0" style={{ fill: "rgb(114, 114, 117)" }}>
        <path d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.748L12.545,10.239z" />
      </svg>
    ),
  },
  {
    period: "2016 – 2018",
    title: "Junior UX/UI Designer",
    company: "Facebook",
    href: "https://www.facebook.com/",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-5 h-5 shrink-0" style={{ fill: "rgb(114, 114, 117)" }}>
        <path d="M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2m13 2h-2.5A3.5 3.5 0 0 0 12 8.5V11h-2v3h2v7h3v-7h3v-3h-3V9a1 1 0 0 1 1-1h2V5z" />
      </svg>
    ),
  },
];

export default function WorkExperience() {
  return (
    <section className="flex flex-col gap-6 w-full max-w-[600px] mx-auto px-3 md:px-0 py-12">
      <h2 className="font-serif text-[28px] font-normal leading-[120%] tracking-[0em] text-foreground">
        Work Experience
      </h2>

      {/* gap-4 = 16px matches framer-cuwkro */}
      <div className="flex flex-col gap-4 w-full">
        {experiences.map((exp) => (
          /* gap-1 = 4px matches framer-1s79l3 */
          <div key={exp.period} className="flex flex-col gap-1 w-full">
            <p className="font-sans text-[16px] font-normal leading-[140%] tracking-[-0.01em] text-muted">
              {exp.period}
            </p>
            {/* gap-2 = 8px matches framer-1e7jael, flex-row, center aligned */}
            <div className="flex flex-row items-center gap-2 overflow-hidden w-full">
              <p className="font-sans text-[16px] font-normal leading-[140%] tracking-[-0.01em] text-foreground whitespace-pre-wrap break-words">
                {exp.title}
              </p>
              {/* gap-1 = 4px matches framer-1xwpcid */}
              <a
                href={exp.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 shrink-0 no-underline cursor-pointer"
              >
                {exp.icon}
                <span className="font-sans text-[16px] font-normal leading-[140%] tracking-[-0.01em] text-muted whitespace-pre">
                  {exp.company}
                </span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
