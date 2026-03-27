import Image from "next/image";

const tools = [
  {
    src: "https://framerusercontent.com/images/QolPNt2hqZLNmAeFZZCk9LeZ4.png",
    alt: "Figma",
  },
  {
    src: "https://framerusercontent.com/images/0SOElqTkjlh1C6MWjPOnhQWv0Q.png",
    alt: "Framer",
  },
  {
    src: "https://framerusercontent.com/images/h6tVtjBZ1BJcLWHilz1VZj4axc.png",
    alt: "Webflow",
  },
  {
    src: "https://framerusercontent.com/images/HII7G48lo9xcnLvOcbEdzJsRYc.png",
    alt: "Notion",
  },
  {
    src: "https://framerusercontent.com/images/0PDsCQU24u0jpcgDSSickMGnXg.png",
    alt: "Spline",
  },
  {
    src: "https://framerusercontent.com/images/t87oXWIpjJx9QEyXcNjCdACPKVs.png",
    alt: "Midjourney",
  },
];

export default function TechStack() {
  return (
    <section className="flex w-full items-center justify-center px-3 py-12 md:px-0">
      <div className="flex w-full max-w-[600px] flex-col gap-4">
        <h2 className="font-serif text-[28px] font-normal leading-[120%] tracking-[0em] text-foreground">
          Tech Stack
        </h2>

        <div className="flex flex-row flex-wrap gap-3">
          {tools.map((tool) => (
            <div
              key={tool.src}
              className="flex h-[80px] w-[80px] items-center justify-center rounded-lg border border-[#dedee7] bg-[#f2f2f7]"
            >
              <div className="relative h-[50px] w-[50px]">
                <Image
                  src={tool.src}
                  alt={tool.alt}
                  fill
                  sizes="50px"
                  className="object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
