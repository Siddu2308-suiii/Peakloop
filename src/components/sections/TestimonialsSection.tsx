"use client";

import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { PEAKLOOP_CONTACT } from "@/data/peakloop";

const VERIFIED_STANDARDS = [
  {
    value: ">70%",
    label: "3-Second Hook Hold Target",
    detail:
      "Opening visuals and lines are structured to stop the scroll and retain viewers past second three.",
  },
  {
    value: "30+",
    label: "Validated Concepts Per Sprint",
    detail:
      "Derived from niche outlier research so creators and founders never step onto set without a script.",
  },
  {
    value: "4-in-1",
    label: "Integrated Growth Pod",
    detail:
      "Strategy, scripting, editing, and analytics run inside one synchronized workflow.",
  },
  {
    value: "7-Day",
    label: "Weekly Optimization Cadence",
    detail:
      "Retention graphs are reviewed every week to cut weak angles and scale proven formats.",
  },
];

export function TestimonialsSection() {
  return (
    <section
      id="proof"
      className="scroll-mt-20 relative border-t border-white/10 bg-[#18181B] py-16 text-zinc-100 md:py-22"
    >
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <div className="mb-10 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="mb-2.5 block font-mono text-[11px] tracking-[0.22em] text-zinc-400 uppercase">
              06 // Verified Benchmarks &amp; Client Proof
            </span>
            <h2 className="font-display text-3xl font-bold leading-[1.1] tracking-tight text-white md:text-4xl lg:text-[2.6rem]">
              Zero Fabricated Claims.{" "}
              <span className="text-zinc-400">Clear Standards.</span>
            </h2>
          </div>
          <p className="text-sm leading-[1.7] text-zinc-400 lg:col-span-5 md:text-[15px]">
            PeakLoop protects client confidentiality—we never publish invented
            quotes. Every engagement is measured against documented benchmarks
            and private live walkthroughs.
          </p>
        </div>

        <div className="grid border-y border-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {VERIFIED_STANDARDS.map((item, idx) => (
            <div
              key={item.label}
              className={`flex flex-col justify-between py-7 sm:px-6 ${
                idx > 0
                  ? "border-t border-white/10 sm:border-t-0 lg:border-l"
                  : "lg:pl-0"
              } ${idx === 2 ? "sm:border-t lg:border-t-0" : ""} ${
                idx === 1 || idx === 3 ? "sm:border-l" : ""
              }`}
            >
              <div>
                <span className="font-display text-4xl font-bold tracking-tight text-zinc-100">
                  {item.value}
                </span>
                <h3 className="mt-3 font-display text-base font-semibold text-zinc-200">
                  {item.label}
                </h3>
              </div>
              <p className="mt-3 text-sm leading-[1.65] text-zinc-400">
                {item.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-[#202025] p-6 md:flex-row md:items-center md:p-8">
          <div className="flex max-w-2xl items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-zinc-200">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <span className="font-mono text-[10px] tracking-[0.2em] text-zinc-400 uppercase">
                Private Partner Proof &amp; References
              </span>
              <h3 className="mt-1 font-display text-lg font-semibold text-white md:text-xl">
                Review live client retention audits &amp; references on your discovery call.
              </h3>
              <p className="mt-1.5 text-sm leading-[1.65] text-zinc-400">
                To honor partner privacy agreements, raw channel dashboards and
                client testimonials are walked through live with Bhargav during
                a 30-minute consultation.
              </p>
            </div>
          </div>

          <a
            href={PEAKLOOP_CONTACT.calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="BOOK"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-zinc-100 px-6 py-3.5 font-mono text-[11px] font-semibold tracking-[0.16em] text-zinc-950 uppercase transition-colors hover:bg-white"
          >
            See Live Proof on Call
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
