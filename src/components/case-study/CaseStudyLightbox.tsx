"use client";

import Image from "next/image";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

type LightboxState = { src: string; alt: string } | null;

const LightboxContext = createContext<{
  open: (src: string, alt: string) => void;
}>({ open: () => {} });

export function useCaseStudyLightbox() {
  return useContext(LightboxContext);
}

export function CaseStudyLightboxProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [item, setItem] = useState<LightboxState>(null);

  const open = useCallback((src: string, alt: string) => {
    setItem({ src, alt });
  }, []);

  const close = useCallback(() => setItem(null), []);

  useEffect(() => {
    document.body.style.overflow = item ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [item, close]);

  return (
    <LightboxContext.Provider value={{ open }}>
      {children}
      {item ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Full size screenshot"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[rgba(9,17,28,0.92)] p-4 md:p-8"
          onClick={close}
        >
          <button
            type="button"
            aria-label="Close"
            onClick={close}
            className="absolute right-4 top-4 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-white/10 text-lg text-white md:right-8 md:top-8"
          >
            ✕
          </button>
          <div
            className="relative max-h-[90vh] max-w-[min(100%,1200px)]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={item.src}
              alt={item.alt}
              width={1600}
              height={1200}
              className="h-auto max-h-[90vh] w-full rounded-xl object-contain"
            />
          </div>
        </div>
      ) : null}
    </LightboxContext.Provider>
  );
}