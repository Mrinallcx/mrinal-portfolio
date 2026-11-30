import Image from "next/image";

function TotoLogo() {
  return (
    <Image
      src="/logos/toto-mark.png"
      alt=""
      width={20}
      height={20}
      className="h-5 w-5 shrink-0 rounded-[3px] object-contain"
    />
  );
}

function LcxLogo() {
  return (
    <Image
      src="/logos/lcx-tile.png"
      alt=""
      width={20}
      height={20}
      className="h-5 w-5 shrink-0 rounded-[3px] object-contain"
    />
  );
}

function WebbiclesLogo() {
  return (
    <Image
      src="/logos/webbicles.png"
      alt=""
      width={20}
      height={20}
      className="h-5 w-5 shrink-0 rounded-[3px] object-contain"
    />
  );
}

const groups = [
  {
    id: "toto-lcx",
    total: "4 yrs 9 mos",
    brands: [
      {
        id: "toto",
        name: "Toto Finance",
        href: "#",
        icon: <TotoLogo />,
        roles: [
          {
            id: "toto-senior-pe",
            title: "Senior Product Engineer",
            period: "Mar 2026 – Present · 10 mos",
          },
          {
            id: "toto-senior-ux",
            title: "Senior User Experience Designer",
            period: "Mar 2025 – Mar 2026 · 1 yr 1 mo",
          },
        ],
      },
      {
        id: "lcx",
        name: "LCX",
        href: "#",
        icon: <LcxLogo />,
        roles: [
          {
            id: "lcx-ux",
            title: "User Experience Designer",
            period: "Apr 2022 – Mar 2025 · 3 yrs",
          },
        ],
      },
    ],
  },
  {
    id: "webbicles",
    total: "3 yrs 7 mos",
    brands: [
      {
        id: "webbicles",
        name: "Webbicles",
        href: "#",
        icon: <WebbiclesLogo />,
        roles: [
          {
            id: "webbicles-ui",
            title: "User Interface Designer",
            period: "Jun 2019 – Dec 2022 · 3 yrs 7 mos",
          },
        ],
      },
    ],
  },
];

export default function WorkExperience() {
  return (
    <section className="mx-auto flex w-full max-w-[600px] flex-col gap-6 px-3 py-12 md:px-0">
      <h2 className="font-serif text-[28px] font-normal leading-[120%] tracking-[0em] text-[#016DFD]">
        Work Experience
      </h2>

      <div className="flex w-full flex-col gap-6">
        {groups.map((group) => (
          <div key={group.id} className="relative">
            <span
              aria-hidden
              className="absolute top-[10px] bottom-7 left-[9.5px] w-px bg-[#c5dcff]"
            />
            {group.brands.map((brand, index) => {
              const name = (
                <>
                  {brand.icon}
                  <span className="font-sans text-[16px] font-normal leading-[140%] tracking-[-0.01em] whitespace-pre text-foreground">
                    {brand.name}
                  </span>
                </>
              );

              return (
                <div key={brand.id}>
                  <div className="flex items-center justify-between gap-3">
                    {brand.href === "#" ? (
                      <span className="relative z-10 inline-flex items-center gap-2 bg-white pr-1">
                        {name}
                      </span>
                    ) : (
                      <a
                        href={brand.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative z-10 inline-flex items-center gap-2 bg-white pr-1 no-underline"
                      >
                        {name}
                      </a>
                    )}
                    {index === 0 ? (
                      <p className="font-sans text-[16px] font-normal leading-[140%] tracking-[-0.01em] text-muted">
                        {group.total}
                      </p>
                    ) : null}
                  </div>

                  {brand.roles.map((role) => (
                    <div key={role.id} className="relative flex flex-col gap-0.5 py-2 pl-7">
                      <span className="absolute top-[18px] left-[9.5px] h-px w-[18px] bg-[#c5dcff]" />
                      <p className="font-sans text-[16px] font-normal leading-[140%] tracking-[-0.01em] text-foreground">
                        {role.title}
                      </p>
                      <p className="font-sans text-[16px] font-normal leading-[140%] tracking-[-0.01em] text-muted">
                        {role.period}
                      </p>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}
