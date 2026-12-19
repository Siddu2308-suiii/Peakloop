"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PEAKLOOP_CONTACT } from "@/data/peakloop";
import { InfinityMark } from "@/components/InfinityMark";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0A0A0C] py-14 text-zinc-300 md:py-16">
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <div className="grid gap-10 pb-10 md:grid-cols-12">
          {/* Official PeakLoop Logo (Unchanged inside pure black badge) */}
          <div className="space-y-4 md:col-span-5">
            <Link
              href="/"
              className="inline-block rounded-lg bg-black px-2.5 py-1.5"
            >
              <img
                src={PEAKLOOP_CONTACT.logoPath}
                alt="PeakLoop Official Logo"
                className="h-8 w-auto object-contain md:h-9"
              />
            </Link>
            <p className="max-w-sm text-sm leading-[1.65] text-zinc-400">
              Performance-driven content and organic growth agency. Turning
              attention into predictable revenue through strategy, production
              guidance, and cinema-grade editing.
            </p>
            <InfinityMark className="h-5 w-12" tone="light" />
          </div>

          {/* Navigation Links */}
          <div className="space-y-3 md:col-span-3">
            <span className="block font-mono text-[10px] tracking-[0.2em] text-zinc-500 uppercase">
              NAVIGATION
            </span>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li>
                <Link href="/#about" className="hover:text-white">
                  About PeakLoop
                </Link>
              </li>
              <li>
                <Link href="/#services" className="hover:text-white">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/#portfolio" className="hover:text-white">
                  Production Showcase
                </Link>
              </li>
              <li>
                <Link href="/#approach" className="hover:text-white">
                  Protocol &amp; Approach
                </Link>
              </li>
              <li>
                <Link href="/system" className="hover:text-white">
                  5-Step System
                </Link>
              </li>
              <li>
                <Link href="/protocol" className="hover:text-white">
                  Protocol Breakdown
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3 md:col-span-4">
            <span className="block font-mono text-[10px] tracking-[0.2em] text-zinc-500 uppercase">
              CONTACT
            </span>
            <div className="space-y-2 text-sm text-zinc-300">
              <a
                href={`mailto:${PEAKLOOP_CONTACT.email}`}
                className="block transition-colors hover:text-white"
              >
                {PEAKLOOP_CONTACT.email}
              </a>
              <a
                href={PEAKLOOP_CONTACT.phoneHref}
                className="block transition-colors hover:text-white"
              >
                {PEAKLOOP_CONTACT.phone}
              </a>
            </div>
            <div className="pt-2">
              <a
                href={PEAKLOOP_CONTACT.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 font-mono text-[11px] tracking-[0.14em] text-zinc-100 uppercase transition-colors hover:bg-zinc-100 hover:text-zinc-950"
              >
                Book Strategy Call
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 border-t border-white/10 pt-7 font-mono text-[11px] text-zinc-500 sm:flex-row sm:items-center">
          <p>&copy; 2026 PeakLoop Agency. All rights reserved.</p>
          <p className="tracking-[0.14em] uppercase">
            GROWTH THROUGH CONTENT // PEAKLOOPAGENCY.COM
          </p>
        </div>
      </div>
    </footer>
  );
}
