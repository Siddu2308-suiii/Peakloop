"use client";

import { Check, Minus } from "lucide-react";
import { WHY_PEAKLOOP_COMPARISONS } from "@/data/peakloop";
import { SectionLabel } from "@/components/SectionLabel";

export function WhyPeakLoopSection() {
  return (
    <section
      id="why-peakloop"
      className="scroll-mt-20 relative border-t border-black/10 bg-[#F4F4F0] py-16 text-[#111113] md:py-22"
    >
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <div className="mb-10 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionLabel label="WHY PEAKLOOP" tone="light" className="mb-3" />
            <h2 className="font-display text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-[#111113] md:text-4xl lg:text-[2.85rem]">
              Built for Outcomes,{" "}
              <span className="text-[#52525B]">Not Vanity.</span>
            </h2>
          </div>
          <p className="font-sans text-sm font-normal leading-[1.65] tracking-[-0.01em] text-[#52525B] lg:col-span-5 md:text-[15px]">
            How PeakLoop compares with a typical freelancer setup.
          </p>
        </div>

        {/* Desktop Column Headers */}
        <div className="hidden border-t border-black/12 py-3.5 md:grid md:grid-cols-12">
          <div className="md:col-span-3">
            <span className="font-sans text-[11px] font-bold tracking-[0.12em] text-[#71717A] uppercase">
              Dimension
            </span>
          </div>
          <div className="md:col-span-4 md:pl-6">
            <span className="font-sans text-[11px] font-bold tracking-[0.12em] text-[#71717A] uppercase">
              Typical Freelancer Setup
            </span>
          </div>
          <div className="md:col-span-5 md:pl-6">
            <span className="font-sans text-[11px] font-bold tracking-[0.12em] text-[#4B7F65] uppercase">
              With PeakLoop
            </span>
          </div>
        </div>

        <div className="divide-y divide-black/12 border-y border-black/12">
          {WHY_PEAKLOOP_COMPARISONS.map((row) => (
            <div
              key={row.aspect}
              className="grid gap-6 py-7 md:grid-cols-12 md:items-center"
            >
              <div className="md:col-span-3">
                <span className="mb-1 block font-sans text-[10px] font-bold tracking-[0.12em] text-[#71717A] uppercase md:hidden">
                  Dimension
                </span>
                <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-[#111113] md:text-xl">
                  {row.aspect}
                </h3>
              </div>

              <div className="flex items-start gap-3 md:col-span-4 md:border-l md:border-black/10 md:pl-6">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-black/15 text-[#71717A]">
                  <Minus className="h-3 w-3" />
                </span>
                <div>
                  <span className="mb-1 block font-sans text-[10px] font-bold tracking-[0.12em] text-[#71717A] uppercase md:hidden">
                    Typical Freelancer Setup
                  </span>
                  <p className="font-sans text-sm font-normal leading-[1.65] tracking-[-0.005em] text-[#52525B]">
                    {row.traditional}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 md:col-span-5 md:border-l md:border-black/10 md:pl-6">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#111113] text-white">
                  <Check className="h-3 w-3" />
                </span>
                <div>
                  <span className="mb-1 block font-sans text-[10px] font-bold tracking-[0.12em] text-[#4B7F65] uppercase md:hidden">
                    With PeakLoop
                  </span>
                  <p className="font-sans text-sm font-normal leading-[1.65] tracking-[-0.005em] text-[#111113]">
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
