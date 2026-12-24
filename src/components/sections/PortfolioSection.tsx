"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Film, Layers, X } from "lucide-react";
import {
  PORTFOLIO_SHOWCASES,
  ShowcaseFormat,
  PEAKLOOP_CONTACT,
} from "@/data/peakloop";
import { SectionLabel } from "@/components/SectionLabel";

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
        {selected && (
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
              className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/15 bg-[#141417] p-6 text-zinc-100 shadow-2xl md:p-10"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <span className="font-mono text-[11px] tracking-[0.2em] text-[#8CC5A8] uppercase">
                    {selected.category}
                  </span>
                  <h3 className="mt-1.5 font-display text-2xl font-bold text-white md:text-3xl">
                    {selected.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-zinc-400">
                    {selected.deliverableFormat}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close format blueprint"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-zinc-300 transition-colors hover:border-white hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-7 grid gap-7 md:grid-cols-12">
                <div className="space-y-3 md:col-span-7">
                  <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-zinc-400 uppercase">
                    <Layers className="h-3.5 w-3.5 text-zinc-300" />
                    <span>Reel Beat Flow</span>
                  </div>
                  <div className="space-y-2.5">
                    {selected.beatBreakdown.map((beat, i) => (
                      <button
                        key={beat}
                        type="button"
                        onClick={() => setActiveBeat(i)}
                        className={`flex w-full items-center justify-between rounded-xl border p-4 text-left transition-all ${
                          activeBeat === i
                            ? "border-[#4B7F65] bg-[#1A201D] text-white"
                            : "border-white/10 bg-black/30 text-zinc-400 hover:border-white/25"
                        }`}
                      >
                        <span className="text-sm font-medium">{beat}</span>
                        <span className="font-mono text-[10px] tracking-[0.16em] text-[#8CC5A8] uppercase">
                          Beat 0{i + 1}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col justify-between gap-6 rounded-xl border border-white/10 bg-[#1B1B20] p-6 md:col-span-5">
                  <div className="space-y-4">
                    <div>
                      <span className="font-mono text-[10px] tracking-[0.2em] text-zinc-500 uppercase">
                        Hook Strategy
                      </span>
                      <p className="mt-1 text-sm leading-relaxed text-zinc-200">
                        {selected.hookFormula}
                      </p>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] tracking-[0.2em] text-zinc-500 uppercase">
                        Ideal Niches
                      </span>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {selected.niches.map((n) => (
                          <span
                            key={n}
                            className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-zinc-300"
                          >
                            {n}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <a
                    href={PEAKLOOP_CONTACT.calendlyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setSelected(null)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-zinc-100 px-5 py-3 font-sans text-xs font-bold tracking-[-0.01em] text-zinc-950 transition-colors hover:bg-white"
                  >
                    Book a Call for This Format
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
