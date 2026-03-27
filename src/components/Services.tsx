const services = [
  {
    title: "UX/UI Design",
    description:
      "Designing intuitive and visually appealing interfaces for both mobile and web platforms, with a focus on user-centered design to create seamless experiences.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-6 h-6 shrink-0">
        <path d="M 15 15 C 16.657 15 18 13.657 18 12 C 18 10.343 16.657 9 15 9 C 13.343 9 12 10.343 12 12 C 12 13.657 13.343 15 15 15 Z" fill="transparent" strokeWidth="1.5" stroke="rgb(28,28,30)" strokeLinejoin="round" />
        <path d="M 9 21 C 10.657 21 12 19.657 12 18 L 12 15 L 9 15 C 7.343 15 6 16.343 6 18 C 6 19.657 7.343 21 9 21 Z" fill="transparent" strokeWidth="1.5" stroke="rgb(28,28,30)" strokeLinejoin="round" />
        <path d="M 12 9 L 12 15 L 9 15 C 7.343 15 6 13.657 6 12 C 6 10.343 7.343 9 9 9 Z" fill="transparent" strokeWidth="1.5" stroke="rgb(28,28,30)" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 12 3 L 12 9 L 9 9 C 7.343 9 6 7.657 6 6 C 6 4.343 7.343 3 9 3 Z" fill="transparent" strokeWidth="1.5" stroke="rgb(28,28,30)" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 12 3 L 12 9 L 15 9 C 16.657 9 18 7.657 18 6 C 18 4.343 16.657 3 15 3 Z" fill="transparent" strokeWidth="1.5" stroke="rgb(28,28,30)" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Product Design",
    description:
      "From concept to final product, I design with strategy in mind, ensuring every element enhances the overall user journey and meets business goals.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" className="w-6 h-6 shrink-0">
        <path d="M9 7H15C18.2998 7 19.9497 7 20.9749 8.02513C22 9.05025 22 10.7002 22 14V15C22 18.2998 22 19.9497 20.9749 20.9749C19.9497 22 18.2998 22 15 22H14C10.7002 22 9.05025 22 8.02513 20.9749C7 19.9497 7 18.2998 7 15V9" stroke="#1C1C1E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M2 7H5" stroke="#1C1C1E" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M7 5V2" stroke="#1C1C1E" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Prototyping & User Testing",
    description:
      "Bringing ideas to life with detailed prototypes and conducting user testing to validate designs, ensuring the final product meets user needs.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" className="w-6 h-6 shrink-0">
        <path d="M2.5 12C2.5 7.52166 2.5 5.28249 3.89124 3.89124C5.28249 2.5 7.52166 2.5 12 2.5C16.4783 2.5 18.7175 2.5 20.1088 3.89124C21.5 5.28249 21.5 7.52166 21.5 12C21.5 16.4783 21.5 18.7175 20.1088 20.1088C18.7175 21.5 16.4783 21.5 12 21.5C7.52166 21.5 5.28249 21.5 3.89124 20.1088C2.5 18.7175 2.5 16.4783 2.5 12Z" stroke="#1C1C1E" strokeWidth="1.5" />
        <path d="M11 7H17" stroke="#1C1C1E" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M7 7H8" stroke="#1C1C1E" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M7 12H8" stroke="#1C1C1E" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M7 17H8" stroke="#1C1C1E" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M11 12H17" stroke="#1C1C1E" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M11 17H17" stroke="#1C1C1E" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Framer Development",
    description:
      "Developing interactive and high-performance websites using Framer, combining design and development for a smooth, responsive user experience.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" className="w-6 h-6 shrink-0">
        <path d="M12 9L18 15H6V10C6 9.17267 6.17267 9 7 9H12ZM12 9L6 3H17C17.8273 3 18 3.17267 18 4V8C18 8.82733 17.8273 9 17 9H12Z" stroke="#1C1C1E" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M12 21L6 15H12V21Z" stroke="#1C1C1E" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section className="flex flex-col gap-6 w-full max-w-[600px] mx-auto px-3 md:px-0 py-12">
      <h2 className="font-serif text-[28px] font-normal leading-[120%] tracking-[0em] text-foreground">
        Services
      </h2>

      <div className="flex flex-col gap-4 w-full">
        {services.map((service) => (
          <div
            key={service.title}
            className="flex flex-col gap-2 w-full rounded-lg border border-[#dedee7] bg-[#f2f2f7] p-4"
          >
            {service.icon}
            <h3 className="font-serif text-[20px] font-normal leading-[120%] tracking-[0em] text-foreground">
              {service.title}
            </h3>
            <p className="font-sans text-[16px] font-normal leading-[140%] tracking-[-0.01em] text-muted">
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
