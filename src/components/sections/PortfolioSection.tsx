"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Play, X, Layers } from "lucide-react";
import {
  PORTFOLIO_SHOWCASES,
  ShowcaseProject,
  PEAKLOOP_CONTACT,
} from "@/data/peakloop";

gsap.registerPlugin(ScrollTrigger);

export function PortfolioSection() {
  const [selected, setSelected] = useState<ShowcaseProject | null>(null);
  const [scrubStep, setScrubStep] = useState<number>(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reduced) return;

      gsap.from(".portfolio-showcase-item", {
        y: 36,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".portfolio-grid-wrap",
          start: "top 82%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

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
      ref={sectionRef}
      className="relative border-t border-black/10 bg-[#EAEAE4] py-20 text-[#111113] md:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        {/* Header */}
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="mb-3 block font-mono text-[11px] tracking-[0.22em] text-[#52525B] uppercase">
              03 // PRODUCTION SHOWCASE
            </span>
            <h2 className="font-display text-3xl font-bold leading-[1.1] tracking-tight text-[#111113] md:text-4xl lg:text-[2.75rem]">
              Engineered Content Formats.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-[1.7] text-[#52525B] md:text-[15px]">
            Interactive blueprints of PeakLoop&apos;s production architectures.
            Select any format to inspect its retention curve and beat
            breakdown.
          </p>
        </div>

        {/* Asymmetric Staggered Showcase Composition */}
        <div className="portfolio-grid-wrap grid gap-7 md:grid-cols-12">
          {PORTFOLIO_SHOWCASES.map((project, idx) => {
            const isWide = idx === 0 || idx === 3;
            return (
              <article
                key={project.id}
                onClick={() => {
                  setSelected(project);
                  setScrubStep(0);
                }}
                data-cursor="INSPECT"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelected(project);
                    setScrubStep(0);
                  }
                }}
                className={`portfolio-showcase-item group relative cursor-pointer overflow-hidden rounded-2xl border border-black/10 bg-[#F7F7F3] p-6 transition-all duration-400 hover:border-black/30 hover:shadow-[0_18px_45px_rgba(17,17,19,0.08)] md:p-8 ${
                  isWide ? "md:col-span-7" : "md:col-span-5"
                }`}
              >
                <div className="relative z-10 flex h-full flex-col justify-between gap-8">
                  {/* Top Bar */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <span className="font-mono text-[11px] tracking-[0.2em] text-[#52525B]">
                        {project.index} {"//"} {project.tag}
                      </span>
                      <p className="font-mono text-[11px] text-[#71717A]">
                        {project.deliverableFormat}
                      </p>
                    </div>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 text-[#111113] transition-all duration-300 group-hover:border-[#111113] group-hover:bg-[#111113] group-hover:text-white">
                      <Play className="h-3.5 w-3.5 fill-current" />
                    </span>
                  </div>

                  {/* Subtle Charcoal Retention Curve Visualizer */}
                  <div className="rounded-xl border border-black/10 bg-[#EFEFEA] p-4">
                    <div className="mb-3 flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-[#71717A] uppercase">
                      <span>RETENTION CURVE</span>
                      <span className="text-[#111113]">HOOK → PAYOFF</span>
                    </div>
                    <div className="flex h-20 items-end gap-2">
                      {project.retentionCurve.map((val, barIdx) => (
                        <div
                          key={barIdx}
                          className="relative flex-1 rounded-t-sm bg-black/10 transition-all duration-400 group-hover:bg-black/15"
                          style={{ height: `${val}%` }}
                        >
                          <div
                            className="absolute inset-x-0 bottom-0 rounded-t-sm bg-[#27272A] transition-all duration-400 group-hover:bg-[#111113]"
                            style={{
                              height: `${Math.max(25, val - 20)}%`,
                              opacity: 0.45 + (barIdx === 0 ? 0.5 : 0.2),
                            }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Title & Summary */}
                  <div className="space-y-2.5">
                    <h3 className="font-display text-xl font-bold tracking-tight text-[#111113] md:text-2xl">
                      {project.title}
                    </h3>
                    <p className="text-sm leading-[1.65] text-[#52525B]">
                      {project.summary}
                    </p>
                    <div className="flex items-center gap-2 pt-1 font-mono text-[11px] tracking-[0.16em] text-[#52525B] uppercase transition-colors group-hover:text-[#111113]">
                      <span>Inspect Architecture</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Interactive Showcase Modal Drawer */}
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
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/15 bg-[#141417] p-6 text-zinc-100 shadow-2xl md:p-10"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <span className="font-mono text-[11px] tracking-[0.2em] text-zinc-400 uppercase">
                    {selected.index} {"//"} {selected.tag}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-bold text-white md:text-3xl">
                    {selected.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close showcase preview"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-zinc-300 transition-colors hover:border-white hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-7 grid gap-7 md:grid-cols-12">
                <div className="space-y-3 md:col-span-7">
                  <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-zinc-400 uppercase">
                    <Layers className="h-3.5 w-3.5 text-zinc-300" />
                    <span>INTERACTIVE BEAT SCRUBBER</span>
                  </div>
                  <div className="space-y-2.5">
                    {selected.architecture.map((beat, i) => (
                      <button
                        key={beat}
                        type="button"
                        onClick={() => setScrubStep(i)}
                        className={`flex w-full items-center justify-between rounded-xl border p-4 text-left transition-all ${
                          scrubStep === i
                            ? "border-zinc-200 bg-white/10 text-white"
                            : "border-white/10 bg-black/30 text-zinc-400 hover:border-white/25"
                        }`}
                      >
                        <span className="text-sm font-medium">{beat}</span>
                        <span className="font-mono text-xs text-zinc-200">
                          {selected.retentionCurve[i * 2] ?? 65}% HOLD
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col justify-between gap-6 rounded-xl border border-white/10 bg-[#1B1B20] p-6 md:col-span-5">
                  <div className="space-y-4">
                    <div>
                      <span className="font-mono text-[10px] tracking-[0.2em] text-zinc-500 uppercase">
                        BUILT FOR
                      </span>
                      <p className="mt-1 text-sm font-semibold text-white">
                        {selected.audience}
                      </p>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] tracking-[0.2em] text-zinc-500 uppercase">
                        CORE THESIS
                      </span>
                      <p className="mt-1 text-sm leading-relaxed text-zinc-300">
                        {selected.hookFormula}
                      </p>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] tracking-[0.2em] text-zinc-500 uppercase">
                        DELIVERABLE FORMAT
                      </span>
                      <p className="mt-1 font-mono text-xs text-zinc-300">
                        {selected.deliverableFormat}
                      </p>
                    </div>
                  </div>

                  <a
                    href={PEAKLOOP_CONTACT.calendlyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-zinc-100 px-5 py-3 font-mono text-[11px] font-semibold tracking-[0.16em] text-zinc-950 uppercase transition-transform hover:bg-white"
                  >
                    Request Sample Reel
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
