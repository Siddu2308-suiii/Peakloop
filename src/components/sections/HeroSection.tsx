"use client";

import { ArrowUpRight } from "lucide-react";
import { PEAKLOOP_CONTACT } from "@/data/peakloop";
import { HeroCanvas } from "@/components/HeroCanvas";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[78vh] flex-col justify-center overflow-hidden bg-[#0E0E10] pt-24 pb-16 md:min-h-[82vh] md:pt-28 md:pb-20"
    >
      {/* Interactive Monochrome 3D Mountain + Infinity Sculpture */}
      <HeroCanvas />

      {/* Subtle Soft Charcoal Radial Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-8%] h-[440px] w-[440px] rounded-full bg-zinc-400/10 blur-[140px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-5 md:px-10">
        <div className="max-w-3xl space-y-6">
          <p className="font-mono text-[11px] tracking-[0.22em] text-zinc-400 uppercase">
            PeakLoop · Growth Through Content
          </p>

          <h1 className="font-display text-[clamp(2.2rem,4.3vw,4.15rem)] font-bold leading-[1.08] tracking-[-0.025em] text-zinc-100">
            We turn attention into{" "}
            <span className="italic font-semibold text-white">
              compounding
            </span>{" "}
            brand growth.
          </h1>

          <p className="max-w-xl text-base leading-[1.7] text-zinc-400 md:text-[17px]">
            Strategy, scripting, production guidance, and retention-first
            editing built to help creators and brands scale with clarity.
          </p>

          <div className="pt-2">
            <a
              href={PEAKLOOP_CONTACT.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="BOOK"
              className="group inline-flex items-center gap-2.5 rounded-full bg-zinc-100 px-7 py-3.5 font-mono text-[11px] font-semibold tracking-[0.16em] text-zinc-950 uppercase transition-all duration-200 hover:scale-[1.02] hover:bg-white"
            >
              Book a Call
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
