"use client";

import { createContext, useContext, useEffect, useState } from "react";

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

  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("mode");
    const stored = window.localStorage.getItem("site-mode");
    const next: SiteMode =
      fromUrl === "agent" || fromUrl === "human"
        ? fromUrl
        : stored === "agent"
          ? "agent"
          : "human";
    setModeState(next);
  }, []);

  const setMode = (next: SiteMode) => {
    setModeState(next);
    window.localStorage.setItem("site-mode", next);
    const url = new URL(window.location.href);
    if (next === "agent") url.searchParams.set("mode", "agent");
    else url.searchParams.delete("mode");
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
        const active = mode === value;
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
