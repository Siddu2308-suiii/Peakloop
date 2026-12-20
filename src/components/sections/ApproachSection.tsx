"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  Bookmark,
  Film,
  Flame,
  Lightbulb,
  MessageSquare,
  Send,
  Sparkles,
  Volume2,
  Zap,
} from "lucide-react";
import { PROTOCOL_REEL_STEPS, ReelProtocolStep } from "@/data/peakloop";

gsap.registerPlugin(ScrollTrigger);

const LEFT_NODES = PROTOCOL_REEL_STEPS.filter((s) => s.side === "left");
const RIGHT_NODES = PROTOCOL_REEL_STEPS.filter((s) => s.side === "right");

// Smooth floating cubic Bezier connection tracks from each card edge toward the 3D device
const CURVED_TRACKS: Record<
  string,
  { d: string; x1: number; y1: number; x2: number; y2: number }
> = {
  idea: {
    d: "M 366 96 C 425 96, 420 198, 466 198",
    x1: 366,
    y1: 96,
    x2: 466,
    y2: 198,
  },
  hook: {
    d: "M 366 290 C 408 290, 424 290, 466 290",
    x1: 366,
    y1: 290,
    x2: 466,
    y2: 290,
  },
  storytelling: {
    d: "M 366 484 C 425 484, 420 382, 466 382",
    x1: 366,
    y1: 484,
    x2: 466,
    y2: 382,
  },
  "visual-layout": {
    d: "M 834 96 C 775 96, 780 198, 734 198",
    x1: 834,
    y1: 96,
    x2: 734,
    y2: 198,
  },
  "motion-sound": {
    d: "M 834 290 C 792 290, 776 290, 734 290",
    x1: 834,
    y1: 290,
    x2: 734,
    y2: 290,
  },
  "cta-publish": {
    d: "M 834 484 C 775 484, 780 382, 734 382",
    x1: 834,
    y1: 484,
    x2: 734,
    y2: 382,
  },
};

function PhoneScreenPreview({ step }: { step: ReelProtocolStep }) {
  switch (step.id) {
    case "idea":
      return (
        <div className="flex h-full flex-col justify-between gap-3">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#4B7F65]/40 bg-[#4B7F65]/15 px-2.5 py-0.5 font-mono text-[9px] tracking-[0.16em] text-[#8CC5A8] uppercase">
                <Lightbulb className="h-2.5 w-2.5" /> Niche Outlier Scan
              </span>
              <span className="font-mono text-[9px] text-zinc-500">TOP 1%</span>
            </div>
            <p className="font-display text-sm font-semibold text-white">
              Proven Topic + Your Angle + Proof
            </p>
          </div>

          <div className="space-y-2">
            {[
              { title: "Why 90% fail retention at 0:04", score: 94 },
              { title: "My 2-hour batch filming setup", score: 89 },
              { title: "Exact hook breakdown that converted", score: 86 },
            ].map((item, i) => (
              <div
                key={item.title}
                className={`rounded-xl border p-2.5 ${
                  i === 0
                    ? "border-[#4B7F65]/50 bg-[#1B221E]"
                    : "border-white/10 bg-white/[0.03]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-[11px] font-medium text-zinc-100">
                    {item.title}
                  </span>
                  <span className="font-mono text-[10px] text-[#8CC5A8]">
                    {item.score}%
                  </span>
                </div>
                <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-[#4B7F65]"
                    style={{ width: `${item.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-[10px] text-zinc-300">
            Filter: <span className="font-medium text-white">Ideal Viewer Problem Solved</span>
          </div>
        </div>
      );

    case "hook":
      return (
        <div className="flex h-full flex-col justify-between gap-3">
          <div className="relative overflow-hidden rounded-xl border border-white/15 bg-gradient-to-b from-zinc-800/80 to-zinc-950 p-3.5">
            <div className="mb-3 flex items-center justify-between">
              <span className="rounded bg-[#4B7F65] px-1.5 py-0.5 font-mono text-[9px] font-semibold text-black">
                00:00 – 00:03
              </span>
              <Flame className="h-3.5 w-3.5 text-[#8CC5A8]" />
            </div>
            <p className="font-display text-base font-bold leading-snug text-white">
              &ldquo;Stop editing videos that lose half your viewers in 3 seconds.&rdquo;
            </p>
            <div className="mt-3 flex gap-1.5">
              {["Context", "Interrupt", "Twist"].map((pill) => (
                <span
                  key={pill}
                  className="rounded-full border border-white/15 bg-black/50 px-2 py-0.5 font-mono text-[9px] text-zinc-300"
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <span className="block font-mono text-[9px] tracking-[0.16em] text-zinc-500 uppercase">
              Tri-Channel Hook Sync
            </span>
            {[
              { ch: "Spoken", txt: "Direct challenge opening line" },
              { ch: "On-Screen Text", txt: "3-word contrast headline" },
              { ch: "Visual Frame", txt: "Strongest pattern-break shot" },
            ].map((row) => (
              <div
                key={row.ch}
                className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-[10px]"
              >
                <span className="font-mono text-[#8CC5A8]">{row.ch}</span>
                <span className="text-zinc-300">{row.txt}</span>
              </div>
            ))}
          </div>
        </div>
      );

    case "storytelling":
      return (
        <div className="flex h-full flex-col justify-between gap-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[9px] tracking-[0.16em] text-[#8CC5A8] uppercase">
              First + Last Line Locked
            </span>
            <span className="font-mono text-[9px] text-zinc-500">REHOOK 22s</span>
          </div>

          <div className="relative space-y-2 border-l border-white/15 pl-3">
            {[
              { tag: "OPEN", text: "First line: state the core tension", active: true },
              { tag: "BUT", text: "Why typical advice breaks down", active: false },
              { tag: "THEREFORE", text: "Introduce your repeatable mechanism", active: false },
              { tag: "22s REHOOK", text: "Reset curiosity before drop-off", active: true },
              { tag: "END", text: "Last line: sharp payoff + transition", active: true },
            ].map((beat) => (
              <div key={beat.tag} className="relative">
                <span
                  className={`absolute -left-[16px] top-2 h-2 w-2 rounded-full ${
                    beat.active ? "bg-[#4B7F65]" : "bg-zinc-600"
                  }`}
                />
                <div className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5">
                  <span className="block font-mono text-[8px] tracking-[0.15em] text-zinc-400">
                    {beat.tag}
                  </span>
                  <span className="text-[11px] text-zinc-100">{beat.text}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case "visual-layout":
      return (
        <div className="flex h-full flex-col justify-between gap-2.5">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1 font-mono text-[9px] tracking-[0.16em] text-[#8CC5A8] uppercase">
              <Film className="h-3 w-3" /> 9:16 Brand Grid
            </span>
            <span className="font-mono text-[9px] text-zinc-400">CUT EVERY 1–3s</span>
          </div>

          <div className="grid flex-1 grid-rows-2 gap-2">
            <div className="flex flex-col justify-between rounded-xl border border-white/15 bg-zinc-900 p-2.5">
              <span className="font-mono text-[8px] text-zinc-400 uppercase">
                Top Frame · Brand Anchor
              </span>
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium text-white">
                  Clean Talking-Head Framing
                </span>
                <span className="h-2 w-2 rounded-full bg-[#4B7F65]" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="flex flex-col justify-between rounded-xl border border-[#4B7F65]/40 bg-[#18201C] p-2.5">
                <span className="font-mono text-[8px] text-[#8CC5A8]">00:01–00:03</span>
                <span className="text-[10px] font-medium text-zinc-100">
                  Matched B-Roll
                </span>
              </div>
              <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.04] p-2.5">
                <span className="font-mono text-[8px] text-zinc-400">00:03–00:05</span>
                <span className="text-[10px] font-medium text-zinc-100">
                  Screen Capture
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 font-mono text-[9px] text-zinc-400">
            <span>01s</span>
            <span>03s</span>
            <span className="text-white">05s</span>
            <span>07s</span>
            <span>09s</span>
          </div>
        </div>
      );

    case "motion-sound":
      return (
        <div className="flex h-full flex-col justify-between gap-3">
          <div className="relative rounded-xl border border-[#4B7F65]/45 bg-zinc-900/90 p-3">
            <div className="flex items-center justify-between font-mono text-[9px] text-[#8CC5A8]">
              <span className="inline-flex items-center gap-1">
                <Zap className="h-3 w-3" /> KEYFRAME ZOOM 1.12x
              </span>
              <span>TRACKING ON</span>
            </div>
            <div className="my-4 flex items-center justify-center">
              <div className="rounded-lg border border-dashed border-white/30 px-4 py-2 text-center">
                <span className="font-display text-sm font-bold tracking-tight text-white">
                  CLEAN SINGLE-FONT CAPTION
                </span>
              </div>
            </div>
            <span className="block text-center font-mono text-[8px] tracking-[0.16em] text-zinc-400 uppercase">
              Uniform Font · Uniform Colour
            </span>
          </div>

          <div className="space-y-2 rounded-xl border border-white/10 bg-white/[0.03] p-3">
            <div className="flex items-center justify-between font-mono text-[9px] text-zinc-400">
              <span className="inline-flex items-center gap-1 text-zinc-200">
                <Volume2 className="h-3 w-3 text-[#8CC5A8]" /> SFX + WHOOSH LAYER
              </span>
              <span>-14 LUFS</span>
            </div>
            <div className="flex h-10 items-end gap-1">
              {[35, 70, 42, 95, 55, 30, 88, 60, 40, 92, 50, 38, 82, 48].map(
                (h, i) => (
                  <div
                    key={i}
                    className={`flex-1 rounded-t-sm ${
                      h > 80 ? "bg-[#4B7F65]" : "bg-zinc-600"
                    }`}
                    style={{ height: `${h}%` }}
                  />
                )
              )}
            </div>
          </div>
        </div>
      );

    case "cta-publish":
    default:
      return (
        <div className="flex h-full flex-col justify-between gap-2.5">
          <div className="rounded-xl border border-[#4B7F65]/45 bg-[#161D19] p-3">
            <span className="inline-flex items-center gap-1 font-mono text-[9px] tracking-[0.16em] text-[#8CC5A8] uppercase">
              <Sparkles className="h-2.5 w-2.5" /> Free Resource Offer
            </span>
            <p className="mt-1 font-display text-sm font-semibold text-white">
              &ldquo;Comment &lsquo;LOOP&rsquo; for the exact Notion checklist.&rdquo;
            </p>
          </div>

          <div className="space-y-1.5 rounded-xl border border-white/10 bg-white/[0.03] p-3">
            <span className="block font-mono text-[9px] tracking-[0.16em] text-zinc-500 uppercase">
              SEO Caption + Keyword CTA
            </span>
            <p className="text-[11px] leading-relaxed text-zinc-300">
              How to structure 60s retention videos that turn viewers into
              qualified inbound leads. Comment{" "}
              <span className="font-semibold text-white">LOOP</span> below.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-1.5">
            {[
              { icon: Bookmark, label: "Saves" },
              { icon: Send, label: "Shares" },
              { icon: MessageSquare, label: "Leads" },
            ].map((m) => (
              <div
                key={m.label}
                className="flex flex-col items-center justify-center gap-1 rounded-lg border border-white/10 bg-white/[0.03] py-2"
              >
                <m.icon className="h-3.5 w-3.5 text-[#8CC5A8]" />
                <span className="font-mono text-[9px] text-zinc-300">
                  {m.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
  }
}

export function ApproachSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isUserPaused, setIsUserPaused] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const activeStep = PROTOCOL_REEL_STEPS[activeIndex] ?? PROTOCOL_REEL_STEPS[0];

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reduced) return;

      ScrollTrigger.create({
        trigger: ".reel-hub-stage",
        start: "top 60%",
        end: "bottom 40%",
        onUpdate: (self) => {
          if (isUserPaused) return;
          const idx = Math.min(
            PROTOCOL_REEL_STEPS.length - 1,
            Math.max(
              0,
              Math.floor(self.progress * PROTOCOL_REEL_STEPS.length)
            )
          );
          setActiveIndex(idx);
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [isUserPaused]);

  const handleSelect = (idx: number, pause = true) => {
    setActiveIndex(idx);
    if (pause) setIsUserPaused(true);
  };

  // Subtle responsive 3D perspective tilt matching the active left/right step
  const rotateY = activeStep.side === "left" ? -10 : 10;
  const rotateX = activeStep.row === 0 ? 5.5 : activeStep.row === 2 ? -5.5 : 0;

  return (
    <section
      id="approach"
      ref={sectionRef}
      onMouseLeave={() => setIsUserPaused(false)}
      className="scroll-mt-20 relative overflow-hidden border-t border-white/10 bg-[#101012] py-16 text-zinc-100 md:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        {/* Editorial Header */}
        <div className="mb-12 grid gap-6 border-b border-white/10 pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="mb-2.5 block font-mono text-[11px] tracking-[0.22em] text-zinc-400 uppercase">
              03 // The Protocol &amp; Approach
            </span>
            <h2 className="font-display text-3xl font-bold leading-[1.12] tracking-tight text-zinc-100 md:text-4xl lg:text-[2.6rem]">
              The 6-Stage Reel{" "}
              <span className="text-zinc-400">Architecture.</span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pl-8">
            <p className="text-sm leading-[1.7] text-zinc-400 md:text-[15px]">
              Hover, click, or scroll through each node to inspect how every
              PeakLoop short-form asset is engineered—from validated niche idea
              to lead-capturing publish.
            </p>
          </div>
        </div>

        {/* Interactive 3D Mobile Reel Showcase */}
        <div className="reel-hub-stage relative">
          {/* Smooth Curved Floating Connection Tracks (Desktop) */}
          <svg
            viewBox="0 0 1200 580"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full lg:block"
            fill="none"
          >
            <defs>
              {PROTOCOL_REEL_STEPS.map((step, idx) => {
                const geom = CURVED_TRACKS[step.id];
                const isActive = idx === activeIndex;
                return (
                  <linearGradient
                    key={`grad-${step.id}`}
                    id={`track-grad-${step.id}`}
                    gradientUnits="userSpaceOnUse"
                    x1={geom.x1}
                    y1={geom.y1}
                    x2={geom.x2}
                    y2={geom.y2}
                  >
                    <stop
                      offset="0%"
                      stopColor={isActive ? "#8CC5A8" : "#FFFFFF"}
                      stopOpacity={isActive ? 0.85 : 0.18}
                    />
                    <stop
                      offset="55%"
                      stopColor={isActive ? "#4B7F65" : "#A1A1AA"}
                      stopOpacity={isActive ? 0.65 : 0.12}
                    />
                    <stop
                      offset="100%"
                      stopColor={isActive ? "#4B7F65" : "#A1A1AA"}
                      stopOpacity={isActive ? 0.15 : 0.03}
                    />
                  </linearGradient>
                );
              })}
            </defs>

            {PROTOCOL_REEL_STEPS.map((step, idx) => {
              const geom = CURVED_TRACKS[step.id];
              const isActive = idx === activeIndex;
              return (
                <g key={step.id}>
                  {/* Soft ambient glow trace when active */}
                  {isActive && (
                    <path
                      d={geom.d}
                      stroke="#4B7F65"
                      strokeOpacity="0.28"
                      strokeWidth="6"
                      strokeLinecap="round"
                    />
                  )}
                  <path
                    d={geom.d}
                    stroke={`url(#track-grad-${step.id})`}
                    strokeWidth={isActive ? 1.75 : 1.1}
                    strokeDasharray={isActive ? "none" : "4 5"}
                    strokeLinecap="round"
                  />
                  {/* Subtle node anchor pinpoint */}
                  <circle
                    cx={geom.x1}
                    cy={geom.y1}
                    r={isActive ? 3.5 : 2}
                    fill={isActive ? "#8CC5A8" : "rgba(255,255,255,0.28)"}
                  />
                </g>
              );
            })}
          </svg>

          {/* 3-Column Hub on Desktop; Clean Phone + Stacked Nodes on Mobile */}
          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-6">
            {/* Left Side: Nodes 1–3 */}
            <div className="order-2 grid gap-4 sm:grid-cols-3 lg:order-1 lg:col-span-4 lg:grid-cols-1 lg:gap-6">
              {LEFT_NODES.map((step) => {
                const idx = PROTOCOL_REEL_STEPS.findIndex(
                  (s) => s.id === step.id
                );
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onMouseEnter={() => handleSelect(idx)}
                    onFocus={() => handleSelect(idx)}
                    onClick={() => handleSelect(idx)}
                    data-cursor="PREVIEW"
                    className={`group w-full rounded-2xl border p-5 text-left transition-all duration-300 focus:outline-none ${
                      isActive
                        ? "border-[#4B7F65]/80 bg-[#171C19] shadow-[0_16px_42px_rgba(0,0,0,0.45)]"
                        : "border-white/10 bg-[#141417]/90 hover:border-white/25"
                    }`}
                  >
                    <div className="mb-2 flex items-center justify-between">
                      <span
                        className={`font-mono text-[11px] tracking-[0.18em] uppercase ${
                          isActive ? "text-[#8CC5A8]" : "text-zinc-500"
                        }`}
                      >
                        {step.num} · {step.tag}
                      </span>
                      <span
                        className={`h-2 w-2 rounded-full transition-colors ${
                          isActive ? "bg-[#4B7F65]" : "bg-white/15"
                        }`}
                      />
                    </div>
                    <h3 className="font-display text-lg font-bold text-white md:text-xl">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-[1.65] text-zinc-400 group-hover:text-zinc-300 md:text-[13px]">
                      {step.description}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Center: Refined 3D Metallic/Glass Mobile Device */}
            <div
              className="order-1 flex flex-col items-center justify-center lg:order-2 lg:col-span-4"
              style={{ perspective: "1600px" }}
            >
              <motion.div
                animate={{
                  rotateY,
                  rotateX,
                  y: activeStep.row === 0 ? -4 : activeStep.row === 2 ? 4 : 0,
                }}
                transition={{
                  type: "spring",
                  stiffness: 150,
                  damping: 22,
                  mass: 0.95,
                }}
                style={{ transformStyle: "preserve-3d" }}
                className="relative w-[258px] sm:w-[278px]"
              >
                {/* Soft Ambient Studio Lighting Behind Device */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-8 rounded-[54px] bg-[radial-gradient(circle,rgba(140,197,168,0.16)_0%,rgba(255,255,255,0.05)_38%,rgba(0,0,0,0)_72%)] blur-2xl"
                />

                {/* 3D Extruded Side-Edge Depth Plate */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[44px] bg-gradient-to-b from-zinc-600/45 via-zinc-800/70 to-zinc-950/90"
                  style={{
                    transform: `translateZ(-10px) translateX(${
                      activeStep.side === "left" ? "5px" : "-5px"
                    })`,
                  }}
                />

                {/* Machined Metallic Outer Bezel */}
                <div className="relative rounded-[44px] bg-gradient-to-br from-zinc-300/40 via-zinc-600/30 to-zinc-800/80 p-[1.5px] shadow-[0_36px_90px_rgba(0,0,0,0.88)]">
                  {/* Side Hardware Rails */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[2.5px] top-20 h-7 w-[2.5px] rounded-l-sm bg-gradient-to-b from-zinc-300/60 to-zinc-600/40"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -left-[2.5px] top-31 h-11 w-[2.5px] rounded-l-sm bg-gradient-to-b from-zinc-300/60 to-zinc-600/40"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -left-[2.5px] top-45 h-11 w-[2.5px] rounded-l-sm bg-gradient-to-b from-zinc-300/60 to-zinc-600/40"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -right-[2.5px] top-28 h-14 w-[2.5px] rounded-r-sm bg-gradient-to-b from-zinc-300/60 to-zinc-600/40"
                  />

                  {/* Inner Glass Frame */}
                  <div className="relative rounded-[42px] bg-[#08080A] p-2.5 ring-1 ring-inset ring-white/10">
                    {/* Inner 9:16 OLED Display */}
                    <div className="relative flex aspect-[9/16] flex-col justify-between overflow-hidden rounded-[33px] border border-white/10 bg-gradient-to-b from-[#131417] to-[#0C0D0F] p-4 shadow-[inset_0_0_24px_rgba(0,0,0,0.65)]">
                      {/* Diagonal Glass Specular Glare Overlay */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 z-20 bg-[linear-gradient(125deg,rgba(255,255,255,0.08)_0%,rgba(255,255,255,0.02)_26%,rgba(255,255,255,0)_48%)]"
                      />

                      {/* Dynamic Island + Top Status */}
                      <div className="relative z-10 flex flex-col items-center gap-2.5">
                        <div className="flex h-4 w-22 items-center justify-end rounded-full border border-white/10 bg-black px-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-zinc-700 ring-1 ring-emerald-500/30" />
                        </div>
                        <div className="flex w-full items-center justify-between border-b border-white/10 pb-2">
                          <span className="font-mono text-[9px] tracking-[0.18em] text-zinc-400 uppercase">
                            {activeStep.num} · {activeStep.title}
                          </span>
                          <span className="font-mono text-[9px] text-[#8CC5A8]">
                            9:16 REEL
                          </span>
                        </div>
                      </div>

                      {/* Dynamic Step Screen Content */}
                      <div className="relative z-10 my-3 flex-1 overflow-hidden">
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={activeStep.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.22, ease: "easeOut" }}
                            className="h-full"
                          >
                            <PhoneScreenPreview step={activeStep} />
                          </motion.div>
                        </AnimatePresence>
                      </div>

                      {/* Interactive Step Progress Bar Inside Phone */}
                      <div className="relative z-10 flex items-center justify-between gap-1.5 border-t border-white/10 pt-2.5">
                        {PROTOCOL_REEL_STEPS.map((s, i) => (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => handleSelect(i)}
                            aria-label={`Preview step ${s.num}: ${s.title}`}
                            className={`h-1.5 flex-1 rounded-full transition-all ${
                              i === activeIndex
                                ? "bg-[#4B7F65]"
                                : "bg-white/15 hover:bg-white/30"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Soft Floating Ground Reflection Shadow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none mx-auto mt-4 h-3 w-40 rounded-full bg-black/80 blur-md"
                />
              </motion.div>

              {/* Mobile Quick Step Pills */}
              <div className="mt-4 flex flex-wrap justify-center gap-2 lg:hidden">
                {PROTOCOL_REEL_STEPS.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => handleSelect(i)}
                    className={`rounded-full border px-3 py-1 font-mono text-[10px] tracking-[0.14em] uppercase transition-colors ${
                      i === activeIndex
                        ? "border-[#4B7F65] bg-[#4B7F65]/20 text-white"
                        : "border-white/15 text-zinc-400"
                    }`}
                  >
                    {s.num} {s.title}
                  </button>
                ))}
              </div>
            </div>

            {/* Right Side: Nodes 4–6 */}
            <div className="order-3 grid gap-4 sm:grid-cols-3 lg:order-3 lg:col-span-4 lg:grid-cols-1 lg:gap-6">
              {RIGHT_NODES.map((step) => {
                const idx = PROTOCOL_REEL_STEPS.findIndex(
                  (s) => s.id === step.id
                );
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onMouseEnter={() => handleSelect(idx)}
                    onFocus={() => handleSelect(idx)}
                    onClick={() => handleSelect(idx)}
                    data-cursor="PREVIEW"
                    className={`group w-full rounded-2xl border p-5 text-left transition-all duration-300 focus:outline-none ${
                      isActive
                        ? "border-[#4B7F65]/80 bg-[#171C19] shadow-[0_16px_42px_rgba(0,0,0,0.45)]"
                        : "border-white/10 bg-[#141417]/90 hover:border-white/25"
                    }`}
                  >
                    <div className="mb-2 flex items-center justify-between">
                      <span
                        className={`font-mono text-[11px] tracking-[0.18em] uppercase ${
                          isActive ? "text-[#8CC5A8]" : "text-zinc-500"
                        }`}
                      >
                        {step.num} · {step.tag}
                      </span>
                      <span
                        className={`h-2 w-2 rounded-full transition-colors ${
                          isActive ? "bg-[#4B7F65]" : "bg-white/15"
                        }`}
                      />
                    </div>
                    <h3 className="font-display text-lg font-bold text-white md:text-xl">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-[1.65] text-zinc-400 group-hover:text-zinc-300 md:text-[13px]">
                      {step.description}
                    </p>
                  </button>
                );
              })}
            </div>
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
