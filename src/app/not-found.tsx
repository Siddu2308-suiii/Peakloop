import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PEAKLOOP_CONTACT } from "@/data/peakloop";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-[78vh] flex-col justify-center bg-[#0E0E10] px-5 pt-28 pb-20 text-zinc-100 md:px-10">
        <div className="mx-auto w-full max-w-[1320px] space-y-6">
          <span className="block font-mono text-[11px] tracking-[0.24em] text-zinc-400 uppercase">
            ERROR 404 // ROUTE NOT FOUND
          </span>
          <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-white md:text-5xl">
            This page doesn&apos;t exist.
          </h1>
          <p className="max-w-lg text-sm leading-[1.7] text-zinc-400 md:text-base">
            The URL you requested could not be found. Return to the PeakLoop
            homepage or explore our Growth System and Protocol breakdown.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full bg-zinc-100 px-6 py-3 font-mono text-[11px] font-semibold tracking-[0.16em] text-zinc-950 uppercase transition-colors hover:bg-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Home
            </Link>
            <Link
              href="/system"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 font-mono text-[11px] tracking-[0.14em] text-zinc-200 uppercase transition-colors hover:border-white/40 hover:text-white"
            >
              5-Step System
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/protocol"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 font-mono text-[11px] tracking-[0.14em] text-zinc-200 uppercase transition-colors hover:border-white/40 hover:text-white"
            >
              Protocol Breakdown
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <a
              href={PEAKLOOP_CONTACT.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 font-mono text-[11px] tracking-[0.14em] text-zinc-300 uppercase transition-colors hover:border-white/40 hover:text-white"
            >
              Book a Call
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
