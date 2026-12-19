"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { PEAKLOOP_CONTACT } from "@/data/peakloop";
import { HeroCanvas } from "@/components/HeroCanvas";
import { InfinityMark } from "@/components/InfinityMark";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reduced) return;

      gsap.from(".hero-reveal-line", {
        yPercent: 105,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: "power3.out",
        delay: 0.2,
      });

      gsap.from(".hero-fade-in", {
        y: 20,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: "power3.out",
        delay: 0.45,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[92vh] flex-col justify-between overflow-hidden bg-[#0E0E10] pt-28 pb-12 md:pt-32 md:pb-14"
    >
      {/* Interactive Monochrome 3D Mountain + Infinity Sculpture */}
      <HeroCanvas />

      {/* Subtle Soft Charcoal Radial Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-8%] h-[480px] w-[480px] rounded-full bg-zinc-400/10 blur-[150px]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-1 flex-col justify-between px-5 md:px-10">
        {/* Top Editorial Meta Strip */}
        <div className="hero-fade-in flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#4B7F65]" />
            <span className="font-mono text-[11px] tracking-[0.22em] text-zinc-400 uppercase">
              PEAKLOOP AGENCY // GROWTH THROUGH CONTENT
            </span>
          </div>
          <div className="flex items-center gap-4">
            <InfinityMark className="h-4 w-10" tone="light" />
            <span className="font-mono text-[11px] tracking-[0.18em] text-zinc-500 uppercase">
              SHORT-FORM &amp; ORGANIC SYSTEMS
            </span>
          </div>
        </div>

        {/* Refined Editorial Display Headline (Controlled Scale) */}
        <div className="my-auto max-w-4xl py-14 md:py-20">
          <p className="hero-fade-in mb-5 font-mono text-[11px] tracking-[0.24em] text-zinc-400 uppercase">
            CONTENT ARCHITECTURE &amp; CREATIVE PRODUCTION
          </p>

          <h1 className="font-display text-[clamp(2.25rem,4.5vw,4.35rem)] font-bold leading-[1.06] tracking-[-0.028em] text-zinc-100">
            <span className="block overflow-hidden">
              <span className="hero-reveal-line block">
                We turn fleeting attention
              </span>
            </span>
            <span className="block overflow-hidden">
              <span className="hero-reveal-line block text-zinc-400">
                into{" "}
                <span className="italic font-semibold text-white">
                  compounding
                </span>{" "}
                brand growth.
              </span>
            </span>
          </h1>

          <p className="hero-fade-in mt-6 max-w-xl text-base leading-[1.7] text-zinc-400 md:text-[17px]">
            Strategy, scripting, production guidance, and cinema-grade
            editing—unified under one roof so creators and brands scale with
            precision instead of guesswork.
          </p>
        </div>

        {/* Balanced Bottom Action Bar */}
        <div className="hero-fade-in flex flex-wrap items-center justify-between gap-6 border-t border-white/10 pt-6">
          <div className="flex flex-wrap items-center gap-3.5">
            <a
              href={PEAKLOOP_CONTACT.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="BOOK"
              className="group inline-flex items-center gap-2.5 rounded-full bg-zinc-100 px-6 py-3.5 font-mono text-[11px] font-semibold tracking-[0.16em] text-zinc-950 uppercase transition-all duration-300 hover:bg-white hover:scale-[1.02]"
            >
              Book a Strategy Call
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={() => scrollTo("#about")}
              data-cursor="EXPLORE"
              className="group inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.03] px-5 py-3.5 font-mono text-[11px] tracking-[0.16em] text-zinc-200 uppercase transition-colors hover:border-white/40 hover:text-white"
            >
              Explore Agency
              <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
            </button>
          </div>

          <span className="font-mono text-[11px] tracking-[0.18em] text-zinc-500 uppercase">
            01 — SCROLL TO DISCOVER
          </span>
        </div>
      </div>
    </section>
  );
}
