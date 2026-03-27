import Image from "next/image";

const projects = [
  {
    category: "UX/UI design, Framer development",
    title: "ArchEstate - Minimalist Real Estate Template for Framer",
    image:
      "https://framerusercontent.com/images/DsOFZHD8498MK0svUiriOgYEU.png",
    href: "/projects/archestate-minimalist-real-estate-template-for-framer",
  },
  {
    category: "UX/UI design, Framer development",
    title: "Sections - Powerful Landing Page Builder",
    image:
      "https://framerusercontent.com/images/olOKYtim34MmhsLbTMgjAtNWujk.png",
    href: "/projects/sections-powerful-landing-page-builder",
  },
  {
    category: "UI/UX Design, Framer Development, Template",
    title: "The Bureau - Minimalistic Agency Template for Framer",
    image:
      "https://framerusercontent.com/images/hQgpQALfWXtjghPXa411W38UA.png",
    href: "/projects/the-bureau-minimalistic-agency-template-for-framer",
  },
];

const arrowSvg = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    className="w-6 h-6"
  >
    <path
      d="M 16.5 7.5 L 6 18"
      fill="transparent"
      strokeWidth="1.5"
      stroke="rgb(28,28,30)"
      strokeLinecap="round"
      strokeMiterlimit="10"
    />
    <path
      d="M 8 6.188 C 8 6.188 16.048 5.509 17.269 6.731 C 18.491 7.952 17.812 16 17.812 16"
      fill="transparent"
      strokeWidth="1.5"
      stroke="rgb(28,28,30)"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function SelectedWorks() {
  return (
    <section className="flex flex-col gap-6 w-full max-w-[600px] mx-auto px-3 md:px-0 py-12">
      <h2 className="font-serif text-[28px] font-normal leading-[120%] tracking-[0em] text-foreground">
        Selected Works
      </h2>

      <div className="flex flex-col gap-10">
        {projects.map((project) => (
          <a
            key={project.title}
            href={project.href}
            className="group flex flex-col gap-3 cursor-pointer w-full"
          >
            {/* Photo — 2:1 aspect ratio, 8px radius, image scales on hover */}
            <div className="relative w-full aspect-[2/1] overflow-hidden rounded-lg">
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 640px) 100vw, 600px"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>

            {/* Title row — text left, arrow right */}
            <div className="flex items-start justify-between w-full">
              <div className="flex flex-col gap-1 flex-1 min-w-0">
                <p className="font-sans text-[14px] font-normal leading-[140%] tracking-[-0.01em] text-muted">
                  {project.category}
                </p>
                <p className="font-sans text-[16px] font-normal leading-[140%] tracking-[-0.01em] text-foreground">
                  {project.title}
                </p>
              </div>

              {/* Arrow with slide animation */}
              <div className="relative w-6 h-6 overflow-hidden shrink-0 mt-0.5">
                <div className="absolute top-0 left-0 w-6 h-6 transition-transform duration-300 ease-out group-hover:translate-x-6 group-hover:-translate-y-6">
                  {arrowSvg}
                </div>
                <div className="absolute -bottom-6 -left-6 w-6 h-6 transition-transform duration-300 ease-out group-hover:translate-x-6 group-hover:-translate-y-6">
                  {arrowSvg}
                </div>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
