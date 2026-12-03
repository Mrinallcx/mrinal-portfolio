import { notFound } from "next/navigation";

// --- Hobby section disabled (re-enable by restoring the block below) ---
/*
import type { Metadata } from "next";
import HobbyProfile from "@/components/hobby/HobbyProfile";

export const metadata: Metadata = {
  title: "Travel — Mrinal Chakraborty",
  description:
    "Off the clock: Uttarakhand district by district, travel photos, and side quests.",
};

export default function HobbyPage() {
  return (
    <main className="flex min-h-screen flex-col items-center">
      <HobbyProfile />
    </main>
  );
}
*/

export default function HobbyPage() {
  notFound();
}