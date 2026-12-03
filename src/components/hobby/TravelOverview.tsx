/** Hobby UI — inactive while routes in src/app/hobby are disabled. */
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  TRAVEL_CHIP_LINKS,
  UTTARAKHAND_DISTRICTS,
  JAISALMER_SIDE_QUEST_COVER,
  galleryHref,
  visitedDistrictCount,
} from "@/content/travel";

export default function TravelOverview() {
  const total = UTTARAKHAND_DISTRICTS.length;
  const visited = visitedDistrictCount(UTTARAKHAND_DISTRICTS);
  const pct = Math.round((visited / total) * 100);
  const barRef = useRef<HTMLDivElement>(null);
  const [barWidth, setBarWidth] = useState(0);

  useEffect(() => {
    const el = barRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setBarWidth(pct);
          obs.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [pct]);

  return (
    <section
      id="travel"
      className="mx-auto flex w-full max-w-[600px] flex-col gap-6 px-3 py-12 md:px-0"
    >
      <p className="m-0 font-mono text-[13px] font-medium uppercase tracking-[0.08em] text-muted">
        Off the clock
      </p>
      <h2 className="mt-2.5 mb-0 font-serif text-[36px] font-normal leading-[120%] text-[#016DFD] md:text-[40px]">
        Travel{" "}
        <em className="text-foreground not-italic">
          — Uttarakhand, {pct}% shipped
        </em>
      </h2>
      <p className="mt-0 text-[18px] leading-[140%] tracking-[-0.01em] text-muted">
        Most of my trips happen in the mountains a night&apos;s bus away.
        I&apos;ve been working through Uttarakhand district by district — one
        left.
      </p>

      <div className="flex flex-col gap-8">
        <div className="min-w-0 w-full">
          <p className="m-0 mb-3 font-mono text-[12px] font-medium text-muted">
            UTTARAKHAND · 13 DISTRICTS · ROUGH MAP
          </p>
          <div className="grid auto-rows-[70px] grid-cols-5 gap-1.5 sm:auto-rows-[92px] sm:gap-2">
            {UTTARAKHAND_DISTRICTS.map((d) => {
              const base =
                "flex flex-col justify-between rounded-[10px] p-1.5 text-[11px] font-medium leading-tight transition-[transform,box-shadow] sm:rounded-[14px] sm:p-2.5 sm:text-sm";
              const style = {
                gridColumn: d.gridColumn,
                gridRow: d.gridRow,
              } as const;

              if (d.variant === "next") {
                return (
                  <span
                    key={d.name}
                    style={style}
                    className={`${base} border-2 border-dashed border-[#9DBCEB] bg-white text-[#016DFD]`}
                  >
                    <small className="font-mono text-[8px] font-medium opacity-85 sm:text-[10px]">
                      {d.num}
                    </small>
                    {d.name}
                  </span>
                );
              }

              const fav = d.variant === "fav";
              return (
                <Link
                  key={d.name}
                  href={galleryHref(d.trip)}
                  style={style}
                  className={`${base} text-white no-underline hover:-translate-y-0.5 hover:text-white hover:shadow-[0_10px_24px_rgba(1,109,253,0.25)] ${
                    fav ? "bg-[#0B2E66]" : "bg-[#016DFD]"
                  }`}
                >
                  <small className="font-mono text-[8px] font-medium opacity-85 sm:text-[10px]">
                    {d.num}
                  </small>
                  {d.name}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="flex w-full flex-col gap-5">
          <div>
            <p className="m-0 font-serif text-[72px] leading-[0.9]">
              <span className="text-foreground">{visited}</span>
              <span className="text-[#9DBCEB]">/{total}</span>
            </p>
            <div
              ref={barRef}
              className="my-3 h-2.5 overflow-hidden rounded-full bg-[#EEF2F7]"
            >
              <div
                className="h-full rounded-full bg-[#016DFD] transition-[width] duration-[1200ms] ease-[cubic-bezier(0.2,0.8,0.2,1)]"
                style={{ width: `${barWidth}%` }}
              />
            </div>
            <p className="m-0 text-[15px] text-muted">
              districts explored · last commit: Kedarnath trek
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {TRAVEL_CHIP_LINKS.map((chip) => (
              <Link
                key={chip.label}
                href={galleryHref(chip.trip)}
                className="rounded-full bg-[#EEF5FF] px-3 py-1.5 text-sm font-medium text-[#0B4FB8] no-underline transition-colors hover:bg-[#e0edff]"
              >
                {chip.label}
              </Link>
            ))}
            <Link
              href="/hobby/gallery"
              className="rounded-full bg-[#016DFD] px-3.5 py-1.5 text-sm font-medium text-white no-underline transition-opacity hover:opacity-90"
            >
              Open gallery →
            </Link>
          </div>

          <Link
            href={galleryHref("Jaisalmer")}
            className="flex flex-col gap-4 rounded-[18px] border border-[#F3D9BC] bg-[#FFF6EC] p-4 text-inherit no-underline transition-shadow hover:shadow-sm sm:flex-row"
          >
            <div className="relative h-28 w-full shrink-0 overflow-hidden rounded-xl sm:h-[120px] sm:w-[150px]">
              <Image
                src={JAISALMER_SIDE_QUEST_COVER}
                alt="Jaisalmer"
                width={300}
                height={240}
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <p className="m-0 font-mono text-[11px] font-medium tracking-[0.08em] text-[#A4501A]">
                SIDE QUEST UNLOCKED · RAJASTHAN
              </p>
              <p className="my-1.5 font-serif text-[30px] leading-none">
                Jaisalmer
              </p>
              <p className="m-0 text-sm leading-snug text-[#6B4A2E]">
                Swapped the mountains for sand: the golden fort, the dunes at
                Sam, and a night under the stars.
              </p>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}