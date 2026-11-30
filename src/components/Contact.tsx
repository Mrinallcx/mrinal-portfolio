"use client";

import { useState } from "react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const filled = name.trim() && email.trim() && message.trim();

  return (
    <section className="flex w-full items-center justify-center px-3 py-12 md:px-0">
      <div className="flex w-full max-w-[600px] flex-col gap-6">
        <div className="flex w-full flex-col gap-2">
          <h2 className="font-serif text-[28px] font-normal leading-[120%] tracking-[0em] text-[#016DFD]">
            Let&apos;s Connect
          </h2>
          <p className="font-sans text-[16px] font-normal leading-[140%] tracking-[-0.01em] text-muted">
            I&apos;d love to hear from you! Whether you have a project in mind
            or just want to say hello, feel free to reach out.
          </p>
        </div>

        <form
          className="flex w-full flex-col gap-4"
          onSubmit={(e) => e.preventDefault()}
        >
          <label className="flex w-full flex-col">
            <input
              type="text"
              required
              name="Name"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-[#c5dcff] bg-[#f3f8ff] px-4 py-3 font-sans text-[16px] font-normal leading-[140%] tracking-[-0.01em] text-foreground outline-none placeholder:text-muted"
            />
          </label>

          <label className="flex w-full flex-col">
            <input
              type="email"
              required
              name="Email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-[#c5dcff] bg-[#f3f8ff] px-4 py-3 font-sans text-[16px] font-normal leading-[140%] tracking-[-0.01em] text-foreground outline-none placeholder:text-muted"
            />
          </label>

          <label className="flex w-full flex-col">
            <textarea
              required
              name="Text Area"
              placeholder="Write your message here"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={5}
              className="w-full resize-none rounded-lg border border-[#c5dcff] bg-[#f3f8ff] px-4 py-3 font-sans text-[16px] font-normal leading-[140%] tracking-[-0.01em] text-foreground outline-none placeholder:text-muted"
            />
          </label>

          <button
            type="submit"
            disabled={!filled}
            className="inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-full border border-[#9ec4ff] bg-[#9ec4ff] px-6 font-sans text-[16px] font-medium leading-[140%] tracking-[-0.01em] text-white shadow-[0_1px_1px_0.05px_rgba(1,109,253,0.28),inset_0_2px_0_0_rgba(255,255,255,0.16),inset_0_8px_16px_0_rgba(255,255,255,0.18)] transition-all enabled:border-[#016DFD] enabled:bg-[#016DFD] enabled:hover:opacity-90 disabled:opacity-70"
          >
            Start project
          </button>
        </form>
      </div>
    </section>
  );
}
