"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PEAKLOOP_CONTACT } from "@/data/peakloop";
import { SectionLabel } from "@/components/SectionLabel";

const HEADLINE_FULL = "We turn attention into compounding brand growth.";
const EMPHASIS_START = HEADLINE_FULL.indexOf("compounding");
const EMPHASIS_END = EMPHASIS_START + "compounding".length;

export function HeroSection() {
  const [charCount, setCharCount] = useState<number>(HEADLINE_FULL.length);
  const [cursorVisible, setCursorVisible] = useState<boolean>(false);
  const [typingDone, setTypingDone] = useState<boolean>(true);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduced || window.location.hash) {
      setCharCount(HEADLINE_FULL.length);
      setCursorVisible(false);
      setTypingDone(true);
      return;
    }

    let typeTimer: number | undefined;
    let fadeTimer: number | undefined;
    let started = false;

    const startTyping = () => {
      if (started) return;
      started = true;
      setCharCount(0);
      setTypingDone(false);
      setCursorVisible(true);

      let idx = 0;
      typeTimer = window.setInterval(() => {
        idx += 1;
        setCharCount(idx);
        if (idx >= HEADLINE_FULL.length) {
          if (typeTimer) window.clearInterval(typeTimer);
          setTypingDone(true);
          fadeTimer = window.setTimeout(() => {
            setCursorVisible(false);
          }, 950);
        }
      }, 30);
    };

    const onIntroDone = () => startTyping();
    window.addEventListener("peakloop:intro-done", onIntroDone, { once: true });

    // Safety fallback if intro-done already fired before listener attached
    const fallbackTimer = window.setTimeout(() => startTyping(), 2400);

    return () => {
      window.removeEventListener("peakloop:intro-done", onIntroDone);
      if (typeTimer) window.clearInterval(typeTimer);
      if (fadeTimer) window.clearTimeout(fadeTimer);
      if (fallbackTimer) window.clearTimeout(fallbackTimer);
    };
  }, []);

  const beforeEmphasis = HEADLINE_FULL.slice(
    0,
    Math.min(charCount, EMPHASIS_START)
  );
  const emphasisText =
    charCount > EMPHASIS_START
      ? HEADLINE_FULL.slice(
        EMPHASIS_START,
        Math.min(charCount, EMPHASIS_END)
      )
      : "";
  const afterEmphasis =
    charCount > EMPHASIS_END ? HEADLINE_FULL.slice(EMPHASIS_END, charCount) : "";

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-black pt-24 pb-16 md:pt-28 md:pb-20"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-5 md:px-10">
        <div className="max-w-3xl space-y-6">
          <SectionLabel
            label="PEAKLOOP · GROWTH THROUGH CONTENT"
            tone="dark"
          />

          {/* Zero-layout-shift typing headline: invisible full-text anchor + typed overlay */}
          <h1
            aria-label={HEADLINE_FULL}
            className="relative font-display text-[clamp(2.45rem,5.2vw,4.9rem)] font-semibold leading-[1.03] tracking-[-0.035em] text-zinc-100"
          >
            <span
              aria-hidden="true"
              className="invisible block select-none pointer-events-none"
            >
              We turn attention into{" "}
              <span className="italic font-medium">compounding</span> brand
              growth.
            </span>

            <span aria-hidden="true" className="absolute inset-0 block">
              <span>{beforeEmphasis}</span>
              {emphasisText && (
                <span className="italic font-medium text-white">
                  {emphasisText}
                </span>
              )}
              <span>{afterEmphasis}</span>
              {cursorVisible && (
                <span
                  className={`ml-1 inline-block h-[0.84em] w-[2px] align-[-0.06em] bg-[#8CC5A8] transition-opacity duration-500 ${typingDone ? "animate-pulse opacity-60" : "opacity-100"
                    }`}
                />
              )}
            </span>
          </h1>

          <p className="font-sans max-w-xl text-base font-normal leading-[1.65] tracking-[-0.01em] text-zinc-400 md:text-[18px]">
            We script, shoot and edit short-form content for local businesses,
            D2C brands and founders, built around retention so views turn into
            enquiries.
          </p>

          <div className="pt-2">
            <a
              href={PEAKLOOP_CONTACT.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="BOOK"
              className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-zinc-100 px-7 py-3.5 font-sans text-xs font-bold tracking-[-0.01em] text-zinc-950 transition-all duration-200 hover:scale-[1.02] hover:bg-white md:text-[13px]"
            >
              Book a call
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
