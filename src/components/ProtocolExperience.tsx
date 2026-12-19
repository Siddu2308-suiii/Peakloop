"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { PEAKLOOP_CONTACT, PROTOCOL_PILLARS } from "@/data/peakloop";

gsap.registerPlugin(ScrollTrigger);

export function ProtocolExperience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const spineRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const spine = spineRef.current;
      if (spine && !reduced) {
        const length = spine.getTotalLength();
        gsap.set(spine, { strokeDasharray: length, strokeDashoffset: length });
        gsap.to(spine, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: ".protocol-chapters",
            start: "top 75%",
            end: "bottom 70%",
            scrub: true,
          },
        });
      }

      if (reduced) return;

      gsap.utils.toArray<HTMLElement>(".protocol-chapter-row").forEach((row) => {
        gsap.from(row, {
          y: 34,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: row,
            start: "top 82%",
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="min-h-screen bg-[#0E0E10] text-zinc-100">
      {/* Dark Charcoal Editorial Header */}
      <section className="border-b border-white/10 pt-28 pb-16 md:pt-36 md:pb-20">
        <div className="mx-auto max-w-[1320px] px-5 md:px-10">
          <Link
            href="/"
            className="mb-10 inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-zinc-400 uppercase transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Home
          </Link>

          <div className="grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <span className="mb-3 block font-mono text-[11px] tracking-[0.22em] text-zinc-400 uppercase">
                OPERATIONAL MECHANICS // 04 STAGES
              </span>
              <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-zinc-100 md:text-5xl lg:text-6xl">
                Protocol Breakdown.
              </h1>
            </div>
            <p className="text-sm leading-[1.7] text-zinc-400 md:col-span-5 md:text-base">
              A connected four-stage editorial journey detailing how PeakLoop
              turns raw niche insights into compounding authority and pipeline.
            </p>
          </div>
        </div>
      </section>

      {/* Light Editorial Connected Journey */}
      <section className="protocol-chapters relative bg-[#F4F4F0] py-20 text-[#111113] md:py-28">
        <div className="relative mx-auto max-w-[1320px] px-5 md:px-10">
          {/* Continuous Vertical-Weaving SVG Thread (Desktop Center Spine) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-1/2 hidden -translate-x-1/2 lg:block"
          >
            <svg
              viewBox="0 0 120 1000"
              preserveAspectRatio="none"
              className="h-full w-24 overflow-visible"
              fill="none"
            >
              <path
                d="M 60 0 C 110 140, 10 280, 60 420 C 110 560, 10 720, 60 880 L 60 1000"
                stroke="rgba(17,17,19,0.1)"
                strokeWidth="1.5"
              />
              <path
                ref={spineRef}
                d="M 60 0 C 110 140, 10 280, 60 420 C 110 560, 10 720, 60 880 L 60 1000"
                stroke="#111113"
                strokeWidth="1.75"
              />
            </svg>
          </div>

          <div className="space-y-20 md:space-y-28">
            {PROTOCOL_PILLARS.map((pillar, idx) => {
              const isEven = idx % 2 === 1;
              return (
                <article
                  key={pillar.id}
                  id={pillar.id}
                  className="protocol-chapter-row grid gap-8 border-t border-black/12 pt-10 lg:grid-cols-12 lg:items-start lg:border-t-0 lg:pt-0"
                >
                  {/* Asymmetric Numeral + Stage Anchor */}
                  <div
                    className={`lg:col-span-5 ${
                      isEven ? "lg:order-2 lg:pl-14" : "lg:pr-14"
                    }`}
                  >
                    <div className="flex items-baseline gap-4 border-b border-black/12 pb-4">
                      <span className="font-display text-5xl font-bold tracking-tighter text-[#111113]/20 md:text-6xl">
                        {pillar.num}
                      </span>
                      <span className="font-mono text-[11px] tracking-[0.2em] text-[#52525B] uppercase">
                        STAGE {pillar.num} / 04
                      </span>
                    </div>
                    <h2 className="mt-5 font-display text-2xl font-bold tracking-tight text-[#111113] md:text-3xl">
                      {pillar.title}
                    </h2>
                  </div>

                  {/* Spacer for center spline */}
                  <div className="hidden lg:col-span-2 lg:block lg:order-1" />

                  {/* Open Narrative Column */}
                  <div
                    className={`space-y-4 lg:col-span-5 ${
                      isEven ? "lg:order-1 lg:pr-14" : "lg:order-2 lg:pl-14"
                    }`}
                  >
                    <p className="font-display text-lg font-medium leading-[1.45] text-[#111113] md:text-xl">
                      {pillar.lead}
                    </p>
                    <p className="text-sm leading-[1.75] text-[#52525B] md:text-[15px]">
                      {pillar.body}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dark Charcoal Closing Strip */}
      <section className="border-t border-white/10 bg-[#141417] py-16 md:py-20">
        <div className="mx-auto flex max-w-[1320px] flex-col items-start justify-between gap-6 px-5 md:flex-row md:items-center md:px-10">
          <div>
            <span className="font-mono text-[11px] tracking-[0.2em] text-zinc-400 uppercase">
              PUT THE PROTOCOL TO WORK
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-white md:text-3xl">
              Book a strategy breakdown for your channel.
            </h2>
          </div>
          <a
            href={PEAKLOOP_CONTACT.calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-zinc-100 px-6 py-3.5 font-mono text-[11px] font-semibold tracking-[0.16em] text-zinc-950 uppercase transition-colors hover:bg-white"
          >
            Book a Call
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </section>
    </div>
  );
}
