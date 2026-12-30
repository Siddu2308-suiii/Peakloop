"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Film, Layers, X } from "lucide-react";
import { PORTFOLIO_SHOWCASES, ShowcaseFormat } from "@/data/peakloop";
import { SectionLabel } from "@/components/SectionLabel";

function ModalEmblemBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-14 right-6 z-0 select-none md:top-16 md:right-12"
    >
      <div className="relative flex items-center justify-center">
        {/* Soft emerald volumetric backlight */}
        <div className="absolute h-60 w-72 rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.24)_0%,rgba(16,65,45,0.2)_45%,rgba(0,0,0,0)_74%)] blur-2xl" />

        {/* Softly blurred 3D-beveled emerald-and-dark PeakLoop emblem (no wordmark text, generous viewBox so edges never clip) */}
        <svg
          viewBox="-48 -48 416 426"
          className="h-56 w-auto opacity-75 blur-[1px] md:h-68"
          shapeRendering="geometricPrecision"
        >
          <defs>
            <linearGradient
              id="modal-emblem-top-face"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#6EE7B7" stopOpacity="0.62" />
              <stop offset="48%" stopColor="#1E5B42" stopOpacity="0.58" />
              <stop offset="100%" stopColor="#091C14" stopOpacity="0.72" />
            </linearGradient>
            <linearGradient
              id="modal-emblem-bottom-face"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#10B981" stopOpacity="0.45" />
              <stop offset="55%" stopColor="#063725" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#020B08" stopOpacity="0.78" />
            </linearGradient>
            <linearGradient
              id="modal-emblem-rim"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#A7F3D0" stopOpacity="0.78" />
              <stop offset="50%" stopColor="#34D399" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#064E3B" stopOpacity="0.22" />
            </linearGradient>
            <filter
              id="modal-emblem-depth"
              x="-35%"
              y="-35%"
              width="170%"
              height="170%"
            >
              <feDropShadow
                dx="0"
                dy="10"
                stdDeviation="14"
                floodColor="#10B981"
                floodOpacity="0.28"
              />
            </filter>
          </defs>

          <g filter="url(#modal-emblem-depth)" transform="translate(0, 0)">
            {/* Extruded dark depth offset */}
            <g transform="translate(8, 10)" opacity="0.55">
              <path
                d="M 0 161 L 77 58 L 96 79 L 160 0 L 224 79 L 243 58 L 320 161 L 296 161 C 266 112, 206 112, 160 158 C 114 112, 54 112, 24 161 Z"
                fill="#04120C"
              />
              <path
                d="M 0 174 L 24 174 C 54 223, 114 223, 160 177 C 206 223, 266 223, 296 174 L 320 174 L 243 276 L 224 256 L 160 330 L 96 256 L 77 276 Z"
                fill="#020B07"
              />
            </g>

            {/* Primary 3D-shaded emerald & dark glass mountain-infinity emblem */}
            <path
              d="M 0 161 L 77 58 L 96 79 L 160 0 L 224 79 L 243 58 L 320 161 L 296 161 C 266 112, 206 112, 160 158 C 114 112, 54 112, 24 161 Z"
              fill="url(#modal-emblem-top-face)"
              stroke="url(#modal-emblem-rim)"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path
              d="M 0 174 L 24 174 C 54 223, 114 223, 160 177 C 206 223, 266 223, 296 174 L 320 174 L 243 276 L 224 256 L 160 330 L 96 256 L 77 276 Z"
              fill="url(#modal-emblem-bottom-face)"
              stroke="url(#modal-emblem-rim)"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}

export function PortfolioSection() {
  const [selected, setSelected] = useState<ShowcaseFormat | null>(null);
  const [activeBeat, setActiveBeat] = useState<number>(0);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const currentBeat =
    selected?.beatBreakdown[activeBeat] ?? selected?.beatBreakdown[0] ?? null;

  return (
    <section
      id="portfolio"
      className="scroll-mt-20 relative border-t border-black/10 bg-[#EAEAE4] py-16 text-[#111113] md:py-22"
    >
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        {/* Clean Editorial Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 md:mb-10 md:flex-row md:items-end">
          <div>
            <SectionLabel
              label="PRODUCTION SHOWCASE"
              tone="light"
              className="mb-3"
            />
            <h2 className="font-display text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-[#111113] md:text-4xl lg:text-[2.85rem]">
              Engineered Content Formats.
            </h2>
          </div>
          <p className="font-sans max-w-md text-sm font-normal leading-[1.65] tracking-[-0.01em] text-[#52525B] md:text-[15px]">
            Four short-form reel architectures tailored to founders, D2C
            brands, local businesses, and educators. Select any format to
            preview its beat flow.
          </p>
        </div>

        {/* Clean 2x2 Asymmetric Editorial Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {PORTFOLIO_SHOWCASES.map((format) => (
            <article
              key={format.id}
              onClick={() => {
                setSelected(format);
                setActiveBeat(0);
              }}
              data-cursor="INSPECT"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelected(format);
                  setActiveBeat(0);
                }
              }}
              className="group relative flex cursor-pointer flex-col justify-between gap-6 overflow-hidden rounded-2xl border border-black/10 bg-[#F7F7F3] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-black/30 hover:shadow-[0_18px_45px_rgba(17,17,19,0.08)] md:p-8"
            >
              {/* Top Meta Strip */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/10 pb-4">
                <div className="space-y-1">
                  <span className="block font-sans text-[11px] font-bold tracking-[0.12em] text-[#4B7F65] uppercase">
                    {format.category}
                  </span>
                  <span className="block font-sans text-[11px] font-medium tracking-[0.06em] text-[#71717A] uppercase">
                    {format.deliverableFormat}
                  </span>
                </div>

                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/15 text-[#111113] transition-all duration-200 group-hover:border-[#111113] group-hover:bg-[#111113] group-hover:text-white">
                  <Film className="h-4 w-4" />
                </span>
              </div>

              {/* Title & Description */}
              <div className="space-y-2.5">
                <h3 className="font-display text-2xl font-bold tracking-[-0.025em] text-[#111113] md:text-[1.65rem]">
                  {format.title}
                </h3>
                <p className="font-sans text-sm font-normal leading-[1.65] tracking-[-0.005em] text-[#52525B] md:text-[15px]">
                  {format.summary}
                </p>
              </div>

              {/* Niches Tag List + Action */}
              <div className="space-y-4 pt-1">
                <div>
                  <span className="mb-2 block font-sans text-[10px] font-bold tracking-[0.12em] text-[#71717A] uppercase">
                    Niches
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {format.niches.map((niche) => (
                      <span
                        key={niche}
                        className="rounded-full border border-black/10 bg-[#EFEFEA] px-3 py-1 font-sans text-xs font-medium tracking-[-0.01em] text-[#27272A]"
                      >
                        {niche}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2 border-t border-black/10 pt-4 font-sans text-xs font-bold tracking-[0.04em] text-[#52525B] uppercase transition-colors group-hover:text-[#111113]">
                  <span>Inspect Reel Blueprint</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Interactive Format Blueprint Modal */}
      <AnimatePresence>
        {selected && currentBeat && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md md:p-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-4xl overflow-x-hidden overflow-y-auto rounded-2xl border border-white/15 bg-[#0C0F0E] p-6 text-zinc-100 shadow-2xl md:p-10"
            >
              {/* Scoped 3D Emerald-and-Dark PeakLoop Emblem Backdrop */}
              <ModalEmblemBackdrop />

              {/* Modal Header */}
              <div className="relative z-10 flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <span className="font-sans text-[11px] font-semibold tracking-[0.18em] text-[#6EE7B7]/85 uppercase">
                    {selected.category}
                  </span>
                  <h3 className="mt-1.5 font-display text-2xl font-bold tracking-[-0.025em] text-white md:text-3xl">
                    {selected.title}
                  </h3>
                  <p className="mt-1 font-sans text-xs font-normal tracking-[0.04em] text-zinc-400">
                    {selected.deliverableFormat}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close format blueprint"
                  className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/40 text-zinc-300 transition-colors hover:border-white hover:text-white focus:outline-none"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Left Beat Stack + Vertically Centered Right Beat Card */}
              <div className="relative z-10 mt-7 grid gap-7 md:grid-cols-12 md:items-center">
                <div className="space-y-3 md:col-span-7">
                  <div className="flex items-center gap-2 font-sans text-[11px] font-semibold tracking-[0.18em] text-zinc-400 uppercase">
                    <Layers className="h-3.5 w-3.5 text-zinc-300" />
                    <span>REEL BEAT FLOW</span>
                  </div>

                  <div className="space-y-2.5">
                    {selected.beatBreakdown.map((beat, i) => {
                      const isActive = activeBeat === i;
                      return (
                        <button
                          key={beat.label}
                          type="button"
                          onClick={() => setActiveBeat(i)}
                          className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left transition-all focus:outline-none ${
                            isActive
                              ? "border-[#34B876]/85 bg-[#0F1F18]/90 text-white shadow-[0_0_24px_rgba(16,185,129,0.14)]"
                              : "border-white/10 bg-[#0D100F]/80 text-zinc-300 hover:border-white/25 hover:text-white"
                          }`}
                        >
                          <span className="font-sans text-sm font-medium">
                            {beat.label}
                          </span>
                          <span
                            className={`shrink-0 font-sans text-[11px] font-semibold tracking-[0.12em] uppercase ${
                              isActive ? "text-[#4ADE80]" : "text-zinc-400"
                            }`}
                          >
                            BEAT 0{i + 1}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Vertically Centered, Content-Fitted Dynamic Beat Card */}
                <div className="flex items-center md:col-span-5">
                  <div className="w-full rounded-2xl border border-white/14 bg-[#121614]/92 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.65)] backdrop-blur-xl">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={`${selected.id}-beat-${activeBeat}`}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.18, ease: "easeOut" }}
                        className="space-y-3.5"
                      >
                        <div className="flex items-center gap-2">
                          <span className="h-2 w-2 shrink-0 rounded-full bg-[#34D399]" />
                          <span className="font-sans text-[11px] font-semibold tracking-[0.14em] text-zinc-200 uppercase">
                            BEAT 0{activeBeat + 1} STRATEGY &amp; BREAKDOWN
                          </span>
                        </div>

                        <p className="font-sans text-[15px] font-semibold leading-snug text-white">
                          {currentBeat.timing} · {currentBeat.focus}
                        </p>

                        <p className="font-sans text-sm font-normal leading-relaxed text-zinc-300">
                          {currentBeat.description}{" "}
                          <span className="text-zinc-400">
                            {currentBeat.strategy}
                          </span>
                        </p>

                        <p className="border-t border-white/10 pt-3 font-sans text-xs leading-relaxed text-zinc-400">
                          <span className="font-semibold text-zinc-100">
                            Visual Pacing:
                          </span>{" "}
                          {currentBeat.visualPacing}
                        </p>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
