import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { CustomCursor } from "@/components/CustomCursor";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { InfinityMark } from "@/components/InfinityMark";
import { PEAKLOOP_CONTACT, SYSTEM_WORKFLOW_STEPS } from "@/data/peakloop";

export const metadata: Metadata = {
  title: "5-Step Growth System",
  description:
    "How PeakLoop executes its 4-stage Strategy, Creation, Distribution, and Optimization framework across five structured workflow steps.",
  alternates: { canonical: "/system" },
};

export default function SystemPage() {
  return (
    <SmoothScrollProvider>
      <CustomCursor />
      <Navbar />
      <main className="min-h-screen bg-[#0E0E10] text-zinc-100">
        <section className="border-b border-white/10 pt-28 pb-14 md:pt-32 md:pb-16">
          <div className="mx-auto max-w-[1320px] px-5 md:px-10">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/"
                className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-zinc-400 uppercase transition-colors hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to Home
              </Link>
              <InfinityMark className="h-5 w-12" tone="light" />
            </div>

            <div className="max-w-3xl space-y-4">
              <span className="block font-mono text-[11px] tracking-[0.22em] text-zinc-400 uppercase">
                PeakLoop Growth Loop · Strategy → Creation → Distribution → Optimization
              </span>
              <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-white md:text-5xl">
                The 5-Step Growth System.
              </h1>
              <p className="max-w-2xl text-sm leading-[1.7] text-zinc-400 md:text-base">
                The operational workflow behind PeakLoop&apos;s four-stage growth
                framework—turning audience research into predictable pipeline.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-[#F4F4F0] py-16 text-[#111113] md:py-22">
          <div className="mx-auto max-w-[1320px] px-5 md:px-10">
            <div className="divide-y divide-black/12 border-y border-black/12">
              {SYSTEM_WORKFLOW_STEPS.map((item, idx) => (
                <div
                  key={item.step}
                  className="grid gap-6 py-8 md:grid-cols-12 md:items-start md:py-10"
                >
                  <div className="md:col-span-4">
                    <span className="font-mono text-[11px] tracking-[0.2em] text-[#52525B] uppercase">
                      {item.step} · 0{idx + 1} · {item.stage}
                    </span>
                    <h2 className="mt-2 font-display text-2xl font-bold text-[#111113] md:text-3xl">
                      {item.title}
                    </h2>
                  </div>
                  <p className="text-sm leading-[1.75] text-[#52525B] md:col-span-8 md:text-[15px]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-white/10 bg-[#141417] py-14 md:py-18">
          <div className="mx-auto flex max-w-[1320px] flex-col items-start justify-between gap-6 px-5 md:flex-row md:items-center md:px-10">
            <div>
              <span className="font-mono text-[11px] tracking-[0.2em] text-zinc-400 uppercase">
                Ready to Initiate?
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-white md:text-3xl">
                Deploy the 5-Step System for your brand.
              </h2>
            </div>
            <a
              href={PEAKLOOP_CONTACT.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-zinc-100 px-6 py-3.5 font-mono text-[11px] font-semibold tracking-[0.16em] text-zinc-950 uppercase transition-colors hover:bg-white"
            >
              Book a Call
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </SmoothScrollProvider>
  );
}
