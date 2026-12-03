// --- Hobby layout disabled (re-enable ModeProvider when hobby routes are live) ---
/*
import { ModeProvider } from "@/components/SiteMode";

export default function HobbyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ModeProvider>{children}</ModeProvider>;
}
*/

export default function HobbyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}