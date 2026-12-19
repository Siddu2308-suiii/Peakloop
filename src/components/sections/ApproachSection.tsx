"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { APPROACH_STAGES } from "@/data/peakloop";

gsap.registerPlugin(ScrollTrigger);

const CURVE_POINTS = [
  { cx: 150, cy: 28 },
  { cx: 450, cy: 76 },
  { cx: 750, cy: 28 },
  { cx: 1050, cy: 76 },
];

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
        gsap.set(path, {
          strokeDasharray: len,
          strokeDashoffset: len * 0.45,
        });
        gsap.to(path, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: ".protocol-journey-wrap",
            start: "top 85%",
            end: "bottom 60%",
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="approach"
      ref={sectionRef}
      className="scroll-mt-20 relative overflow-hidden border-t border-white/10 bg-[#101012] py-16 text-zinc-100 md:py-22"
    >
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        {/* Editorial Split Header */}
        <div className="mb-12 grid gap-6 border-b border-white/10 pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="mb-2.5 block font-mono text-[11px] tracking-[0.22em] text-zinc-400 uppercase">
              04 // The Protocol &amp; Approach
            </span>
            <h2 className="font-display text-3xl font-bold leading-[1.12] tracking-tight text-zinc-100 md:text-4xl lg:text-[2.6rem]">
              Strategy <span className="text-zinc-500">→</span> Creation{" "}
              <span className="text-zinc-500">→</span> Distribution{" "}
              <span className="text-zinc-500">→</span> Optimization
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pl-8">
            <p className="text-sm leading-[1.7] text-zinc-300 md:text-[15px]">
              One continuous four-stage growth loop where each published video
              feeds real retention data back into the next creative cycle.
            </p>
          </div>
        </div>

        {/* Connected Curved Journey — every dot explicitly labeled & aligned */}
        <div className="protocol-journey-wrap relative">
          {/* Desktop Curved Trajectory SVG aligned directly over the 4 columns */}
          <div aria-hidden="true" className="hidden lg:block">
            <svg
              viewBox="0 0 1200 104"
              className="h-24 w-full overflow-visible"
              fill="none"
            >
              {/* Faint guide track */}
              <path
                d="M 40 28 L 150 28 C 280 28, 320 76, 450 76 C 580 76, 620 28, 750 28 C 880 28, 920 76, 1050 76 L 1160 76"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="1.5"
              />
              {/* Scroll-drawn progressive thread */}
              <path
                ref={pathRef}
                d="M 40 28 L 150 28 C 280 28, 320 76, 450 76 C 580 76, 620 28, 750 28 C 880 28, 920 76, 1050 76 L 1160 76"
                stroke="rgba(244,244,245,0.75)"
                strokeWidth="1.75"
                strokeLinecap="round"
              />

              {/* Labeled Dots directly on the curve */}
              {CURVE_POINTS.map((pt, i) => {
                const stage = APPROACH_STAGES[i];
                const isActive = activeStage === i;
                return (
                  <g key={stage.step}>
                    <line
                      x1={pt.cx}
                      y1={pt.cy}
                      x2={pt.cx}
                      y2={104}
                      stroke={
                        isActive
                          ? "rgba(255,255,255,0.55)"
                          : "rgba(255,255,255,0.16)"
                      }
                      strokeWidth="1.25"
                      strokeDasharray="3 3"
                    />
                    <circle
                      cx={pt.cx}
                      cy={pt.cy}
                      r={isActive ? 9 : 6}
                      fill={isActive ? "#F4F4F0" : "#18181B"}
                      stroke={isActive ? "#4B7F65" : "rgba(255,255,255,0.65)"}
                      strokeWidth="2"
                    />
                    <text
                      x={pt.cx}
                      y={pt.cy - 14}
                      textAnchor="middle"
                      fill={isActive ? "#FFFFFF" : "#A1A1AA"}
                      fontSize="11"
                      fontWeight="600"
                      letterSpacing="2"
                    >
                      {stage.step} · {stage.phase}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* 4 Visible Stage Columns directly connected below each dot */}
          <div className="grid gap-8 lg:grid-cols-4 lg:gap-7">
            {APPROACH_STAGES.map((stage, idx) => {
              const isActive = activeStage === idx;
              return (
                <article
                  key={stage.step}
                  onMouseEnter={() => setActiveStage(idx)}
                  onClick={() => setActiveStage(idx)}
                  data-cursor="STAGE"
                  className={`group relative cursor-pointer border-l pl-5 transition-colors duration-300 lg:border-l-0 lg:border-t lg:pl-0 lg:pt-5 ${
                    isActive
                      ? "border-white/70"
                      : "border-white/15 hover:border-white/40"
                  }`}
                >
                  {/* Mobile / Tablet Dot + Stage Label */}
                  <div className="mb-3 flex items-center gap-3 lg:hidden">
                    <span
                      aria-hidden="true"
                      className={`-ml-[26px] h-3 w-3 shrink-0 rounded-full border-2 ${
                        isActive
                          ? "border-[#4B7F65] bg-zinc-100"
                          : "border-white/50 bg-[#18181B]"
                      }`}
                    />
                    <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#7AB095] uppercase">
                      {stage.step} · {stage.phase}
                    </span>
                  </div>

                  {/* Desktop Stage Badge + Clear Heading */}
                  <div className="mb-2 flex items-baseline justify-between">
                    <span
                      className={`font-display text-3xl font-bold leading-none tracking-tight transition-colors ${
                        isActive ? "text-white" : "text-zinc-400 group-hover:text-zinc-200"
                      }`}
                    >
                      {stage.step}
                    </span>
                    <span className="hidden font-mono text-[10px] tracking-[0.2em] text-[#7AB095] uppercase lg:inline">
                      {stage.phase}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold tracking-tight text-white md:text-2xl">
                    {stage.title}
                  </h3>

                  <p className="mt-2 text-sm leading-[1.65] text-zinc-300">
                    {stage.summary}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-white/10 pt-3.5">
                    {stage.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-start gap-2 text-xs leading-relaxed text-zinc-400 group-hover:text-zinc-200"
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

        {/* Operational Deep-Dive Links */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
          <span className="font-mono text-[11px] tracking-[0.18em] text-zinc-400 uppercase">
            Explore the full PeakLoop operational documentation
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
