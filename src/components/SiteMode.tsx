"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

export type SiteMode = "human" | "agent";

const ModeContext = createContext<{
  mode: SiteMode;
  setMode: (mode: SiteMode) => void;
}>({
  mode: "human",
  setMode: () => {},
});

export function useSiteMode() {
  return useContext(ModeContext);
}

export function ModeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = useState<SiteMode>("human");
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = params.get("mode");

    // Hobby section disabled
    // if (fromUrl === "hobby" && pathname === "/") {
    //   router.replace("/hobby");
    //   return;
    // }
    // const stored = window.localStorage.getItem("site-mode");
    // if (stored === "hobby") {
    //   window.localStorage.setItem("site-mode", "human");
    // }

    const stored = window.localStorage.getItem("site-mode");

    const valid = (v: string | null): v is SiteMode =>
      v === "agent" || v === "human";
    const next: SiteMode = valid(fromUrl)
      ? fromUrl
      : stored === "agent"
        ? "agent"
        : "human";
    setModeState(next);
  }, [pathname, router]);

  const setMode = (next: SiteMode) => {
    setModeState(next);
    window.localStorage.setItem("site-mode", next);
    if (pathname !== "/") {
      router.push(next === "human" ? "/" : `/?mode=${next}`);
      window.scrollTo({ top: 0 });
      return;
    }
    const url = new URL(window.location.href);
    if (next === "human") url.searchParams.delete("mode");
    else url.searchParams.set("mode", next);
    window.history.replaceState(null, "", url.pathname + url.search + url.hash);
    window.scrollTo({ top: 0 });
  };

  return (
    <ModeContext.Provider value={{ mode, setMode }}>
      {children}
    </ModeContext.Provider>
  );
}

export function SiteView({
  human,
  agent,
}: {
  human: React.ReactNode;
  agent: React.ReactNode;
}) {
  const { mode } = useSiteMode();
  return <>{mode === "agent" ? agent : human}</>;
}

export function ModeSwitch() {
  const { mode, setMode } = useSiteMode();
  const pathname = usePathname();
  const onHome = pathname === "/";

  return (
    <div
      role="group"
      aria-label="Reading mode"
      className="flex shrink-0 rounded-full border border-[#c5dcff] bg-white p-1 shadow-sm"
    >
      {(
        [
          ["human", "Human"],
          ["agent", "Agent"],
        ] as const
      ).map(([value, label]) => {
        const active = onHome && mode === value;
        return (
          <button
            key={value}
            type="button"
            aria-pressed={active}
            onClick={() => setMode(value)}
            className={`shrink-0 cursor-pointer rounded-full px-3 py-1 font-sans text-[14px] font-medium leading-[140%] tracking-[-0.01em] transition-colors ${
              active
                ? "bg-[#016DFD] text-white"
                : "bg-transparent text-[#016DFD] hover:bg-[#e8f2ff]"
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
