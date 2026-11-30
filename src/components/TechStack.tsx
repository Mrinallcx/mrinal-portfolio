import Image from "next/image";

const tools = [
  { src: "/stack/figma.svg", alt: "Figma" },
  { src: "/stack/framer.svg", alt: "Framer" },
  { src: "/stack/photoshop.svg", alt: "Photoshop" },
  { src: "/stack/illustrator.svg", alt: "Illustrator" },
  { src: "/stack/rive.svg", alt: "Rive" },
  { src: "/stack/spline.png", alt: "Spline" },
  { src: "/stack/midjourney.png", alt: "Midjourney" },
  { src: "/stack/huggingface.svg", alt: "Hugging Face" },
  { src: "/stack/runway.svg", alt: "Runway" },
  { src: "/stack/krea-mark.png", alt: "Krea" },
  { src: "/stack/higgsfield.png", alt: "Higgsfield" },
  { src: "/stack/cursor.svg", alt: "Cursor" },
  { src: "/stack/lovable.svg", alt: "Lovable" },
  { src: "/stack/nextjs.svg", alt: "Next.js" },
  { src: "/stack/react.svg", alt: "React" },
  { src: "/stack/typescript.svg", alt: "TypeScript" },
  { src: "/stack/openai.svg", alt: "OpenAI" },
  { src: "/stack/gemini.svg", alt: "Gemini" },
  { src: "/stack/langchain.svg", alt: "LangChain" },
  { src: "/stack/vercel.svg", alt: "Vercel" },
  { src: "/stack/github.svg", alt: "GitHub" },
  { src: "/stack/nodejs.svg", alt: "Node.js" },
];

export default function TechStack() {
  return (
    <section className="flex w-full items-center justify-center px-3 py-12 md:px-0">
      <div className="flex w-full max-w-[600px] flex-col gap-4">
        <h2 className="font-serif text-[28px] font-normal leading-[120%] tracking-[0em] text-[#016DFD]">
          Tech Stack
        </h2>

        <div className="flex flex-row flex-wrap gap-3">
          {tools.map((tool) => (
            <div
              key={tool.src}
              className="flex h-[80px] w-[80px] items-center justify-center rounded-lg border border-[#c5dcff] bg-[#f3f8ff]"
            >
              <div className="relative h-[50px] w-[50px]">
                <Image
                  src={tool.src}
                  alt={tool.alt}
                  fill
                  sizes="50px"
                  unoptimized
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
