"use client";

import Image from "next/image";
import { useState, useEffect, useCallback } from "react";

const testimonials = [
  {
    quote:
      "\u201CWorking with Shokhnur was a game-changer. His attention to detail and innovative approach transformed our project beyond our expectations.\u201D",
    name: "Anna M.",
    role: "Project Manager at Axiom",
    photo:
      "https://framerusercontent.com/images/5pLKV8wl3BigFhwWhYICAD2oEY.png",
  },
  {
    quote:
      "\u201CShokhnur\u2019s ability to blend aesthetics with functionality is unparalleled. He truly understands the essence of modern design.\u201D",
    name: "Michael R.",
    role: "CEO of Canvas",
    photo:
      "https://framerusercontent.com/images/MCHnE0O5gteQR1IfLzxSG72SKRM.png",
  },
  {
    quote:
      "\u201CThe entire experience was seamless from start to finish. Shokhnur is a top-notch professional who delivers exceptional results.\u201D",
    name: "Sarah L.",
    role: "Product Lead at Voiceflow",
    photo:
      "https://framerusercontent.com/images/hOMzecXvbpOOVCOPEzkZtQ.png",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  const next = useCallback(() => {
    setActive((prev) => (prev + 1) % testimonials.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 4000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section
      id="testimonials"
      className="flex w-full items-center justify-center px-3 py-12 md:px-0"
    >
      <div className="flex w-full max-w-[600px] flex-col gap-6">
        <h2 className="font-serif text-[28px] font-normal leading-[120%] tracking-[0em] text-foreground">
          What Clients Say
        </h2>

        <div className="relative w-full overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${active * 100}%)` }}
          >
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="flex w-full shrink-0 flex-col gap-4"
              >
                <p className="font-sans text-[16px] font-normal leading-[140%] tracking-[-0.01em] text-foreground">
                  {t.quote}
                </p>

                <div className="flex flex-row items-center gap-3">
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full">
                    <Image
                      src={t.photo}
                      alt={t.name}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-col">
                    <p className="font-sans text-[16px] font-normal leading-[140%] tracking-[-0.01em] text-foreground">
                      {t.name}
                    </p>
                    <p className="font-sans text-[14px] font-normal leading-[140%] tracking-[-0.01em] text-muted">
                      {t.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-center">
            <div className="flex flex-row items-center rounded-full bg-[#c7c6db] px-1">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  aria-label={`Scroll to page ${i + 1}`}
                  onClick={() => setActive(i)}
                  className="cursor-pointer border-none bg-transparent p-2"
                >
                  <div
                    className="h-2 w-2 rounded-full bg-white transition-opacity duration-300"
                    style={{ opacity: i === active ? 1 : 0.5 }}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
