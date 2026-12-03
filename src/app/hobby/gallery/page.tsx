import { notFound } from "next/navigation";

// --- Hobby gallery disabled (re-enable by restoring the block below) ---
/*
import { Suspense } from "react";
import TravelGallery from "@/components/hobby/TravelGallery";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Travel gallery — Mrinal Chakraborty",
  description:
    "Photos from mountain trips across Uttarakhand and side quests — Kedarnath, Auli, Rishikesh, Jaisalmer, and more.",
};

function GalleryFallback() {
  return (
    <main className="mx-auto w-full max-w-[600px] px-3 py-24 text-muted md:px-0">
      Loading gallery…
    </main>
  );
}

export default function GalleryPage() {
  return (
    <Suspense fallback={<GalleryFallback />}>
      <TravelGallery />
    </Suspense>
  );
}
*/

export default function GalleryPage() {
  notFound();
}