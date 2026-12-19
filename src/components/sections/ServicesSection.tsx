"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Check } from "lucide-react";
import { PEAKLOOP_SERVICES, PEAKLOOP_CONTACT } from "@/data/peakloop";

gsap.registerPlugin(ScrollTrigger);

export function ServicesSection() {
  const [activeId, setActiveId] = useState<string>(PEAKLOOP_SERVICES[0].id);
  const sectionRef = useRef<HTMLElement>(null);

  const activeService =
    PEAKLOOP_SERVICES.find((s) => s.id === activeId) ?? PEAKLOOP_SERVICES[0];

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reduced) return;

      gsap.from(".service-row-anim", {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.07,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative border-t border-white/10 bg-[#141417] py-20 text-zinc-100 md:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        {/* Section Header */}
        <div className="mb-12 grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <span className="mb-3 block font-mono text-[11px] tracking-[0.22em] text-zinc-400 uppercase">
              02 // CAPABILITIES &amp; SERVICES
            </span>
            <h2 className="font-display text-3xl font-bold leading-[1.1] tracking-tight text-zinc-100 md:text-4xl lg:text-[2.75rem]">
              One Roof. <span className="text-zinc-400">Synchronized Execution.</span>
            </h2>
          </div>
          <p className="text-sm leading-[1.7] text-zinc-400 md:col-span-5 md:text-[15px]">
            From initial niche strategy to final cut and weekly retention
            audits—strategist, scriptwriter, director, editor, and analyst work
            as a unified unit.
          </p>
        </div>

        {/* Interactive Split: Editorial Index + Sticky Detail Console */}
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="divide-y divide-white/10 border-y border-white/10 lg:col-span-7">
            {PEAKLOOP_SERVICES.map((service) => {
              const isActive = service.id === activeId;
              return (
                <div key={service.id} className="service-row-anim">
                  <button
                    type="button"
                    onClick={() => setActiveId(service.id)}
                    onMouseEnter={() => setActiveId(service.id)}
                    data-cursor="VIEW"
                    aria-expanded={isActive}
                    className="group flex w-full items-center justify-between gap-4 py-5 text-left transition-colors focus:outline-none md:py-6"
                  >
                    <div className="flex items-baseline gap-4 md:gap-6">
                      <span
                        className={`font-mono text-xs transition-colors ${
                          isActive ? "text-zinc-100" : "text-zinc-500"
                        }`}
                      >
                        {service.index}
                      </span>
                      <div>
                        <span className="mb-1 block font-mono text-[10px] tracking-[0.2em] text-zinc-500 uppercase">
                          {service.category}
                        </span>
                        <h3
                          className={`font-display text-lg font-semibold tracking-tight transition-all duration-300 md:text-2xl ${
                            isActive
                              ? "translate-x-1.5 text-white"
                              : "text-zinc-300 group-hover:translate-x-1 group-hover:text-white"
                          }`}
                        >
                          {service.title}
                        </h3>
                      </div>
                    </div>

                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isActive
                          ? "border-zinc-100 bg-zinc-100 text-zinc-950 rotate-45"
                          : "border-white/15 text-zinc-400 group-hover:border-white/40"
                      }`}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </div>
                  </button>

                  {/* Mobile inline detail expansion */}
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className="overflow-hidden lg:hidden"
                      >
                        <div className="space-y-3 pb-5 pl-8">
                          <p className="text-sm font-medium text-zinc-100">
                            {service.headline}
                          </p>
                          <p className="text-sm leading-relaxed text-zinc-400">
                            {service.description}
                          </p>
                          <ul className="grid gap-2 pt-1">
                            {service.deliverables.map((d) => (
                              <li
                                key={d}
                                className="flex items-center gap-2.5 text-xs text-zinc-300"
                              >
                                <Check className="h-3.5 w-3.5 text-[#4B7F65]" />
                                {d}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Sticky Preview Panel (Desktop) */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28 rounded-2xl border border-white/10 bg-[#1B1B20] p-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="space-y-5"
                >
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <div>
                      <span className="font-mono text-[10px] tracking-[0.2em] text-zinc-400 uppercase">
                        {activeService.metricLabel}
                      </span>
                      <div className="mt-1 font-display text-xl font-bold text-white">
                        {activeService.metricValue}
                      </div>
                    </div>
                    <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-zinc-300">
                      MODULE {activeService.index}
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    <h4 className="font-display text-xl font-semibold leading-snug text-zinc-100">
                      {activeService.headline}
                    </h4>
                    <p className="text-sm leading-[1.7] text-zinc-400">
                      {activeService.description}
                    </p>
                  </div>

                  <div className="space-y-2.5 border-t border-white/10 pt-4">
                    <span className="block font-mono text-[10px] tracking-[0.2em] text-zinc-500 uppercase">
                      INCLUDED DELIVERABLES
                    </span>
                    <ul className="space-y-2">
                      {activeService.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-3 text-sm text-zinc-300"
                        >
                          <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-white/10 text-zinc-200">
                            <Check className="h-2.5 w-2.5" />
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2">
                    <a
                      href={PEAKLOOP_CONTACT.calendlyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-zinc-100 px-5 py-3 font-mono text-[11px] font-semibold tracking-[0.16em] text-zinc-950 uppercase transition-all hover:bg-white"
                    >
                      Deploy This Module
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
