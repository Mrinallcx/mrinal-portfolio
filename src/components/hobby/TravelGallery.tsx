/** Hobby UI — inactive while routes in src/app/hobby are disabled. */
"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  TRAVEL_PHOTOS,
  TRIP_PLACEHOLDER_COLORS,
  TRIPS,
  type TravelPhoto,
  type TripId,
} from "@/content/travel";
import { ModeSwitch } from "@/components/SiteMode";

type ListedPhoto = TravelPhoto & { index: number };

function placeholderColor(photo: TravelPhoto, index: number) {
  const palette = TRIP_PLACEHOLDER_COLORS[photo.trip];
  return palette[index % palette.length];
}

export default function TravelGallery() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const tripFromUrl = searchParams.get("trip");
  const initialFilter: TripId | "All" =
    tripFromUrl && TRIPS.includes(tripFromUrl as TripId)
      ? (tripFromUrl as TripId)
      : "All";

  const [filter, setFilter] = useState<TripId | "All">(initialFilter);
  const [lightboxIndex, setLightboxIndex] = useState(-1);

  useEffect(() => {
    const t = searchParams.get("trip");
    if (t && TRIPS.includes(t as TripId)) setFilter(t as TripId);
    else if (!t) setFilter("All");
  }, [searchParams]);

  const list = useMemo((): ListedPhoto[] => {
    return TRAVEL_PHOTOS.map((p, index) => ({ ...p, index })).filter(
      (p) => filter === "All" || p.trip === filter,
    );
  }, [filter]);

  const setFilterAndUrl = useCallback(
    (next: TripId | "All") => {
      setFilter(next);
      const path = "/hobby/gallery";
      router.replace(
        next === "All" ? path : `${path}?trip=${encodeURIComponent(next)}`,
        { scroll: false },
      );
    },
    [router],
  );

  const openAt = useCallback(
    (k: number) => {
      if (list.length === 0) return;
      setLightboxIndex((k + list.length) % list.length);
    },
    [list.length],
  );

  const closeLightbox = useCallback(() => setLightboxIndex(-1), []);

  useEffect(() => {
    document.body.style.overflow = lightboxIndex >= 0 ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightboxIndex]);

  useEffect(() => {
    if (lightboxIndex < 0) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") openAt(lightboxIndex - 1);
      if (e.key === "ArrowRight") openAt(lightboxIndex + 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIndex, closeLightbox, openAt]);

  const current = lightboxIndex >= 0 ? list[lightboxIndex] : null;

  let touchStartX: number | null = null;

  return (
  <>
    <header className="mx-auto flex w-full max-w-[600px] flex-wrap items-center justify-between gap-3 px-3 pt-12 pb-4 md:px-0 md:pt-24">
      <Link
        href="/hobby"
        className="font-mono text-[13px] font-medium text-[#016DFD] no-underline"
      >
        ← BACK TO TRAVEL
      </Link>
      <ModeSwitch />
    </header>

    <main className="mx-auto flex w-full max-w-[600px] flex-col gap-6 px-3 pb-28 md:px-0 md:pb-32">
      <div className="flex flex-col gap-4">
        <h1 className="mt-0 font-serif text-[36px] font-normal leading-[120%] text-[#016DFD] md:text-[40px]">
          The gallery{" "}
          <em className="text-foreground not-italic">— {list.length} photos</em>
        </h1>
        <p className="m-0 text-[18px] leading-[140%] tracking-[-0.01em] text-muted">
          Click any photo to open it full screen. Filter by trip. Use ← → and
          Esc on a keyboard.
        </p>
      </div>

      <div
        className="my-7 flex flex-wrap gap-2"
        role="group"
        aria-label="Filter by trip"
      >
        {(["All", ...TRIPS] as const).map((t) => {
          const pressed = t === filter;
          return (
            <button
              key={t}
              type="button"
              aria-pressed={pressed}
              onClick={() => setFilterAndUrl(t)}
              className={`h-10 cursor-pointer rounded-full border px-4 text-sm font-medium transition-colors ${
                pressed
                  ? "border-[#016DFD] bg-[#016DFD] text-white"
                  : "border-[#CFDCF0] bg-white text-foreground hover:bg-[#f3f8ff]"
              }`}
            >
              {t}
            </button>
          );
        })}
      </div>

      <div className="columns-2 gap-3">
        {list.map((photo, k) => (
          <button
            key={`${photo.index}-${photo.caption}`}
            type="button"
            aria-label={`Open photo: ${photo.caption}`}
            onClick={() => openAt(k)}
            className="group relative mb-3 w-full cursor-zoom-in break-inside-avoid overflow-hidden rounded-xl border-0 bg-[#EEF2F7] p-0 text-left"
            style={
              photo.src
                ? undefined
                : { minHeight: Math.round(260 * photo.ratio) }
            }
          >
            {photo.src ? (
              <Image
                src={photo.src}
                alt={photo.caption}
                width={800}
                height={Math.round(800 * photo.ratio)}
                className="block h-auto w-full transition-transform duration-400 group-hover:scale-[1.04]"
                loading="lazy"
              />
            ) : (
              <div
                className="flex h-full min-h-[120px] w-full items-end p-2.5 font-mono text-[11px] font-medium text-white/90"
                style={{ background: placeholderColor(photo, photo.index) }}
              >
                {photo.trip.toUpperCase()}
              </div>
            )}
            <span className="absolute bottom-2.5 left-2.5 rounded-full bg-[rgba(16,32,51,0.6)] px-2 py-0.5 font-mono text-[11px] font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
              {photo.trip}
            </span>
          </button>
        ))}
      </div>
    </main>

    <div
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      className={`fixed inset-0 z-50 flex flex-col gap-4 bg-[rgba(9,17,28,0.95)] p-4 text-white sm:p-6 md:p-8 ${
        current ? "flex" : "hidden"
      }`}
      onClick={(e) => {
        if (e.target === e.currentTarget) closeLightbox();
      }}
      onTouchStart={(e) => {
        touchStartX = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX === null) return;
        const end = e.changedTouches[0]?.clientX ?? touchStartX;
        const delta = end - touchStartX;
        if (Math.abs(delta) > 50) openAt(lightboxIndex + (delta < 0 ? 1 : -1));
        touchStartX = null;
      }}
    >
      <div className="flex items-center justify-between">
        <p className="m-0 font-mono text-[13px] font-medium text-[#B8C7DC]">
          {current &&
            `${current.trip.toUpperCase()} · ${lightboxIndex + 1} / ${list.length}`}
        </p>
        <button
          type="button"
          aria-label="Close"
          onClick={closeLightbox}
          className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-white/10 text-lg text-white"
        >
          ✕
        </button>
      </div>

      <div className="flex min-h-0 flex-1 items-center gap-5">
        <button
          type="button"
          aria-label="Previous photo"
          onClick={() => openAt(lightboxIndex - 1)}
          className="hidden h-[52px] w-[52px] shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-white/10 text-2xl text-white sm:flex"
        >
          ‹
        </button>
        <div className="flex h-full min-h-[200px] flex-1 items-center justify-center">
          {current &&
            (current.src ? (
              <Image
                src={current.src}
                alt={current.caption}
                width={1200}
                height={900}
                className="max-h-[70vh] w-auto max-w-full rounded-lg object-contain"
              />
            ) : (
              <div
                className="flex h-full max-h-[70vh] w-full items-end rounded-lg p-5 font-mono text-sm font-medium"
                style={{
                  background: placeholderColor(current, current.index),
                  minHeight: 280,
                }}
              >
                {current.trip.toUpperCase()} — your photo here
              </div>
            ))}
        </div>
        <button
          type="button"
          aria-label="Next photo"
          onClick={() => openAt(lightboxIndex + 1)}
          className="hidden h-[52px] w-[52px] shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-white/10 text-2xl text-white sm:flex"
        >
          ›
        </button>
      </div>

      <div className="flex flex-wrap items-end justify-between gap-6">
        <p className="m-0 max-w-[640px] font-serif text-[22px] italic leading-snug sm:text-[28px]">
          {current?.caption}
        </p>
        <div className="flex max-w-full gap-1.5 overflow-x-auto">
          {list.map((p, j) => (
            <button
              key={p.index}
              type="button"
              aria-label={`Photo ${j + 1}`}
              aria-current={j === lightboxIndex}
              onClick={() => openAt(j)}
              className={`h-10 w-14 shrink-0 cursor-pointer overflow-hidden rounded-md border-2 p-0 ${
                j === lightboxIndex ? "border-white" : "border-transparent"
              }`}
              style={{ background: placeholderColor(p, p.index) }}
            >
              {p.src ? (
                <Image
                  src={p.src}
                  alt=""
                  width={56}
                  height={40}
                  className="h-full w-full object-cover"
                />
              ) : null}
            </button>
          ))}
        </div>
      </div>
    </div>
  </>
  );
}