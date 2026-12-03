"use client";

import Image from "next/image";
import { useCaseStudyLightbox } from "@/components/case-study/CaseStudyLightbox";

export type FigureVariant = "default" | "diagram" | "small" | "wide";

export function CaseStudyFigure({
  file,
  alt,
  caption,
  variant = "default",
  wide = false,
  clickable = true,
  imageBase = "/case-studies/payagent",
}: {
  file: string;
  alt: string;
  caption?: string;
  variant?: FigureVariant;
  wide?: boolean;
  clickable?: boolean;
  imageBase?: string;
}) {
  const { open } = useCaseStudyLightbox();
  const src = `${imageBase}/${file}`;

  const isDiagram = variant === "diagram";
  const isSmall = variant === "small";

  const frame = (() => {
    if (isDiagram) {
      return (
        <div className="mx-auto w-full max-w-[600px]">
          <Image
            src={src}
            alt={alt}
            width={1200}
            height={800}
            className="h-auto w-full"
            loading="lazy"
          />
        </div>
      );
    }

    const img = (
      <Image
        src={src}
        alt={alt}
        width={isSmall ? 480 : 1000}
        height={isSmall ? 400 : 600}
        className={`h-auto w-full ${isSmall ? "max-w-[480px]" : ""}`}
        loading="lazy"
      />
    );

    const shellClass = isSmall
      ? "mx-auto w-fit max-w-[min(480px,100%)]"
      : "mx-auto w-full max-w-[600px]";

    if (!clickable) {
      return (
        <div className={shellClass}>
          <div className="overflow-hidden rounded-xl border border-[#E3EBF6] bg-white shadow-[0_4px_24px_rgba(1,109,253,0.08)]">
            {img}
          </div>
        </div>
      );
    }

    return (
      <div className={shellClass}>
        <button
          type="button"
          onClick={() => open(src, alt)}
          className="block w-full cursor-zoom-in overflow-hidden rounded-xl border border-[#E3EBF6] bg-white p-0 text-left shadow-[0_4px_24px_rgba(1,109,253,0.08)] transition-shadow hover:shadow-[0_8px_32px_rgba(1,109,253,0.12)]"
        >
          {img}
        </button>
      </div>
    );
  })();

  return (
    <figure className="my-8 flex flex-col gap-2">
      {frame}
      {caption ? (
        <figcaption className="w-full font-sans text-[14px] leading-[140%] text-muted">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

export function CaseStudyFigurePair({
  files,
  alt,
  caption,
  imageBase = "/case-studies/payagent",
}: {
  files: [string, string];
  alt: [string, string];
  caption: string;
  imageBase?: string;
}) {
  const { open } = useCaseStudyLightbox();

  return (
    <figure className="my-8 flex flex-col gap-2">
      <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
        {files.map((file, i) => {
          const src = `${imageBase}/${file}`;
          return (
            <button
              key={file}
              type="button"
              onClick={() => open(src, alt[i])}
              className="block w-full cursor-zoom-in overflow-hidden rounded-xl border border-[#E3EBF6] bg-white p-0 shadow-[0_4px_24px_rgba(1,109,253,0.08)]"
            >
              <Image
                src={src}
                alt={alt[i]}
                width={600}
                height={400}
                className="h-auto w-full"
                loading="lazy"
              />
            </button>
          );
        })}
      </div>
      <figcaption className="w-full font-sans text-[14px] leading-[140%] text-muted">
        {caption}
      </figcaption>
    </figure>
  );
}