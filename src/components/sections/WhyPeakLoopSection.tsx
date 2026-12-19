"use client";

import { Check, Minus } from "lucide-react";
import { WHY_PEAKLOOP_COMPARISONS } from "@/data/peakloop";

export function WhyPeakLoopSection() {
  return (
    <section
      id="why-peakloop"
      className="scroll-mt-20 relative border-t border-black/10 bg-[#F4F4F0] py-16 text-[#111113] md:py-22"
    >
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <div className="mb-10 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="mb-2.5 block font-mono text-[11px] tracking-[0.22em] text-[#52525B] uppercase">
              05 // Why PeakLoop
            </span>
            <h2 className="font-display text-3xl font-bold leading-[1.1] tracking-tight text-[#111113] md:text-4xl lg:text-[2.6rem]">
              Built for Outcomes,{" "}
              <span className="text-[#52525B]">Not Vanity.</span>
            </h2>
          </div>
          <p className="text-sm leading-[1.7] text-[#52525B] lg:col-span-5 md:text-[15px]">
            How PeakLoop compares against traditional disconnected freelancer
            workflows across team alignment, direction, and iteration.
          </p>
        </div>

        <div className="divide-y divide-black/12 border-y border-black/12">
          {WHY_PEAKLOOP_COMPARISONS.map((row) => (
            <div
              key={row.aspect}
              className="grid gap-6 py-7 md:grid-cols-12 md:items-center"
            >
              <div className="md:col-span-3">
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#71717A] uppercase">
                  Dimension
                </span>
                <h3 className="mt-1 font-display text-lg font-bold text-[#111113] md:text-xl">
                  {row.aspect}
                </h3>
              </div>

              <div className="flex items-start gap-3 md:col-span-4 md:border-l md:border-black/10 md:pl-6">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-black/15 text-[#71717A]">
                  <Minus className="h-3 w-3" />
                </span>
                <div>
                  <span className="mb-1 block font-mono text-[10px] tracking-[0.16em] text-[#71717A] uppercase">
                    Fragmented Model
                  </span>
                  <p className="text-sm leading-[1.65] text-[#52525B]">
                    {row.traditional}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 md:col-span-5 md:border-l md:border-black/10 md:pl-6">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#111113] text-white">
                  <Check className="h-3 w-3" />
                </span>
                <div>
                  <span className="mb-1 block font-mono text-[10px] tracking-[0.16em] text-[#4B7F65] uppercase">
                    PeakLoop Engine
                  </span>
                  <p className="text-sm leading-[1.65] text-[#111113]">
                    {row.peakloop}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
