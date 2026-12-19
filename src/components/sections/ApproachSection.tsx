"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { APPROACH_STAGES } from "@/data/peakloop";

gsap.registerPlugin(ScrollTrigger);

export function ApproachSection() {
  const [activeStage, setActiveStage] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const path = pathRef.current;
      if (path && !reduced) {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(path, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: ".protocol-journey-wrap",
            start: "top 80%",
            end: "bottom 55%",
            scrub: true,
          },
        });
      }

      if (reduced) return;

      gsap.from(".protocol-stage-band", {
        y: 30,
        opacity: 0,
        duration: 0.85,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".protocol-journey-wrap",
          start: "top 78%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="approach"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/10 bg-[#101012] py-22 text-zinc-100 md:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        {/* Editorial Split Header */}
        <div className="mb-16 grid gap-8 border-b border-white/10 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="mb-3 block font-mono text-[11px] tracking-[0.22em] text-zinc-400 uppercase">
              04 // THE PROTOCOL &amp; APPROACH
            </span>
            <h2 className="font-display text-3xl font-bold leading-[1.12] tracking-tight text-zinc-100 md:text-4xl lg:text-[2.75rem]">
              Strategy <span className="text-zinc-500">→</span> Creation{" "}
              <span className="text-zinc-500">→</span> Distribution{" "}
              <span className="text-zinc-500">→</span> Optimization
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pl-8">
            <p className="text-sm leading-[1.7] text-zinc-400 md:text-[15px]">
              Not a collection of isolated deliverables—a single connected
              trajectory where every published asset feeds real retention
              intelligence back into the next creative cycle.
            </p>
          </div>
        </div>

        {/* Connected Editorial Journey (No Boxes / No Cards) */}
        <div className="protocol-journey-wrap relative">
          {/* Desktop Continuous Connecting SVG Wave */}
          <div
            aria-hidden="true"
            className="pointer-events-none mb-2 hidden lg:block"
          >
            <svg
              viewBox="0 0 1200 110"
              className="h-24 w-full overflow-visible"
              fill="none"
            >
              {/* Faint guide track */}
              <path
                d="M 40 30 C 190 30, 220 82, 370 82 C 520 82, 550 30, 700 30 C 850 30, 880 82, 1030 82 L 1160 82"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="1.5"
              />
              {/* Scroll-drawn progressive thread */}
              <path
                ref={pathRef}
                d="M 40 30 C 190 30, 220 82, 370 82 C 520 82, 550 30, 700 30 C 850 30, 880 82, 1030 82 L 1160 82"
                stroke="rgba(244,244,245,0.65)"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
              {/* Interactive Stage Nodes */}
              {[
                { cx: 40, cy: 30 },
                { cx: 370, cy: 82 },
                { cx: 700, cy: 30 },
                { cx: 1030, cy: 82 },
              ].map((pt, i) => (
                <g key={i}>
                  <circle
                    cx={pt.cx}
                    cy={pt.cy}
                    r={activeStage === i ? 9 : 5}
                    fill={activeStage === i ? "#F4F4F0" : "#18181B"}
                    stroke={
                      activeStage === i ? "#4B7F65" : "rgba(255,255,255,0.35)"
                    }
                    strokeWidth="2"
                  />
                </g>
              ))}
            </svg>
          </div>

          {/* Stepped Asymmetric Stage Bands */}
          <div className="grid gap-12 lg:grid-cols-4 lg:gap-8">
            {APPROACH_STAGES.map((stage, idx) => {
              const isActive = activeStage === idx;
              const isSteppedDown = idx % 2 === 1;

              return (
                <article
                  key={stage.step}
                  onMouseEnter={() => setActiveStage(idx)}
                  onClick={() => setActiveStage(idx)}
                  data-cursor="STAGE"
                  className={`protocol-stage-band group relative cursor-pointer border-l border-white/12 pl-6 transition-all duration-500 lg:border-l-0 lg:pl-0 ${
                    isSteppedDown ? "lg:mt-14" : "lg:mt-0"
                  }`}
                >
                  {/* Vertical connecting hairline to the SVG track on desktop */}
                  <div
                    aria-hidden="true"
                    className={`mb-5 hidden h-8 w-[1px] transition-colors duration-300 lg:block ${
                      isActive ? "bg-zinc-200" : "bg-white/15"
                    }`}
                  />

                  {/* Oversized Translucent Stage Index */}
                  <div className="mb-3 flex items-baseline justify-between border-b border-white/10 pb-3">
                    <span
                      className={`font-display text-5xl font-bold leading-none tracking-tighter transition-colors duration-300 ${
                        isActive ? "text-white" : "text-white/20 group-hover:text-white/45"
                      }`}
                    >
                      {stage.step}
                    </span>
                    <span
                      className={`font-mono text-[10px] tracking-[0.22em] uppercase transition-colors ${
                        isActive ? "text-[#7AB095]" : "text-zinc-500"
                      }`}
                    >
                      {stage.phase}
                    </span>
                  </div>

                  {/* Open Typographic Narrative */}
                  <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-zinc-100">
                    {stage.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.65] text-zinc-400">
                    {stage.summary}
                  </p>

                  {/* Minimal Editorial Dash List */}
                  <ul className="mt-5 space-y-2 border-t border-white/10 pt-4">
                    {stage.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-400 transition-colors group-hover:text-zinc-300"
                      >
                        <span className="font-mono text-zinc-500">—</span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>

        {/* Clean Editorial Footer Strip */}
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-7">
          <span className="font-mono text-[11px] tracking-[0.18em] text-zinc-500 uppercase">
            EXPLORE THE COMPLETE OPERATIONAL DOCUMENTATION
          </span>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/protocol"
              className="inline-flex items-center gap-2 rounded-full bg-zinc-100 px-5 py-2.5 font-mono text-[11px] font-semibold tracking-[0.14em] text-zinc-950 uppercase transition-colors hover:bg-white"
            >
              Protocol Breakdown
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/system"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 font-mono text-[11px] tracking-[0.14em] text-zinc-200 uppercase transition-colors hover:border-white/40 hover:text-white"
            >
              5-Step Growth System
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
