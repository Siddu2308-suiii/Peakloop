"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { PEAKLOOP_CONTACT } from "@/data/peakloop";

gsap.registerPlugin(ScrollTrigger);

const VERIFIED_STANDARDS = [
  {
    value: ">70%",
    label: "First-3-Second Hook Hold Target",
    detail:
      "Every opening visual and line is engineered to stop the scroll and retain viewers past second three.",
  },
  {
    value: "30+",
    label: "Validated Concepts Per Batch",
    detail:
      "Built from reverse-engineered niche outliers so founders and creators never face a blank camera.",
  },
  {
    value: "4-in-1",
    label: "Synchronized Creative Pod",
    detail:
      "Strategist, scriptwriter, cinematic editor, and retention analyst operating under one roof.",
  },
  {
    value: "7-Day",
    label: "Weekly Optimization Cadence",
    detail:
      "Retention graphs are reviewed weekly—cutting weak angles and doubling down on winning formats.",
  },
];

export function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reduced) return;

      gsap.from(".proof-card-anim", {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".proof-grid",
          start: "top 82%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="proof"
      ref={sectionRef}
      className="relative border-t border-white/10 bg-[#18181B] py-20 text-zinc-100 md:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <div className="mb-14 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="mb-3 block font-mono text-[11px] tracking-[0.22em] text-zinc-400 uppercase">
              06 // VERIFIED BENCHMARKS &amp; CLIENT PROOF
            </span>
            <h2 className="font-display text-3xl font-bold leading-[1.1] tracking-tight text-white md:text-4xl lg:text-[2.75rem]">
              Zero Fabricated Claims.{" "}
              <span className="text-zinc-400">Clear Standards.</span>
            </h2>
          </div>
          <p className="text-sm leading-[1.7] text-zinc-400 lg:col-span-5 md:text-[15px]">
            We protect partner confidentiality—so we never publish invented
            quotes. Every engagement runs against documented operational
            benchmarks and live private walkthroughs.
          </p>
        </div>

        {/* Clean Hairline Grid (Zero Rounded Boxes) */}
        <div className="proof-grid grid border-y border-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {VERIFIED_STANDARDS.map((item, idx) => (
            <div
              key={item.label}
              className={`proof-card-anim flex flex-col justify-between py-7 sm:px-6 ${
                idx > 0 ? "border-t border-white/10 sm:border-t-0 lg:border-l" : "lg:pl-0"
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

        {/* Private Client Vault Notice */}
        <div className="mt-10 flex flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-[#202025] p-6 md:flex-row md:items-center md:p-8">
          <div className="flex max-w-2xl items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-zinc-200">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <span className="font-mono text-[10px] tracking-[0.2em] text-zinc-400 uppercase">
                PRIVATE PARTNER PROOF &amp; REFERENCES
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
