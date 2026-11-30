"use client";

import { useState } from "react";
import Image from "next/image";
import heroAvatar from "@/assets/profile.jpg";
import Footer from "@/components/Footer";
import { ModeSwitch } from "@/components/SiteMode";
import { agentMarkdown } from "@/content/profile";

export default function AgentProfile() {
  const [copied, setCopied] = useState(false);

  const copyFile = async () => {
    try {
      await navigator.clipboard.writeText(agentMarkdown);
    } catch {
      const area = document.createElement("textarea");
      area.value = agentMarkdown;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.left = "-9999px";
      document.body.appendChild(area);
      area.select();
      const copiedWithFallback = document.execCommand("copy");
      area.remove();
      if (!copiedWithFallback) return;
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <section
        id="hero"
        className="mx-auto flex w-full max-w-[600px] flex-col gap-8 px-3 py-12 md:px-0 md:pt-24 md:pb-12"
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <Image
              src={heroAvatar}
              alt="Mrinal Chakraborty"
              width={48}
              height={48}
              priority
              className="h-12 w-12 shrink-0 rounded-full object-cover [image-rendering:pixelated]"
            />
            <div className="flex min-w-0 flex-col">
              <h3 className="font-serif text-[20px] font-normal leading-[120%] tracking-[0em] text-[#016DFD]">
                Mrinal Chakraborty
              </h3>
              <p className="font-sans text-[16px] font-normal leading-[140%] tracking-[-0.01em] text-muted">
                Agent profile
              </p>
            </div>
          </div>
          <ModeSwitch />
        </div>

        <div id="works" className="overflow-hidden rounded-lg border border-[#c5dcff] bg-[#f3f8ff]">
          <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-[#c5dcff] bg-white px-4 py-2">
            <span className="font-mono text-[13px] leading-[140%] text-muted">
              mrinal.md
            </span>
            <button
              type="button"
              onClick={copyFile}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md px-2 py-1 font-sans text-[13px] font-medium leading-[140%] text-[#016DFD] transition-colors hover:bg-[#e8f2ff]"
            >
              {copied ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  aria-hidden
                  className="h-3.5 w-3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  aria-hidden
                  className="h-3.5 w-3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="9" y="9" width="13" height="13" rx="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
              )}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
          <pre
            id="faq"
            className="overflow-x-auto px-4 py-4 font-mono text-[13px] leading-[170%] whitespace-pre-wrap text-foreground"
          >
            {agentMarkdown}
          </pre>
        </div>
      </section>

      <Footer />
    </>
  );
}
