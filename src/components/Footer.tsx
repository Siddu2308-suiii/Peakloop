"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PEAKLOOP_CONTACT } from "@/data/peakloop";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";

export function Footer() {
  const { scrollTo } = useSmoothScroll();

  return (
    <footer className="border-t border-white/10 bg-[#0A0A0C] py-14 text-zinc-300 md:py-16">
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <div className="grid gap-10 pb-10 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            <Link
              href="/#hero"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#hero");
              }}
              className="inline-flex items-center overflow-hidden rounded-lg border border-white/10 bg-black px-3 py-1.5"
            >
              <img
                src={PEAKLOOP_CONTACT.logoPath}
                alt="PeakLoop Official Logo"
                className="h-9 w-auto object-contain md:h-10"
              />
            </Link>
            <p className="font-sans max-w-sm text-sm font-normal leading-[1.65] text-zinc-400">
              PeakLoop is a short-form content agency for local businesses, D2C
              brands and founders, built for retention and sustainable organic
              growth.
            </p>
          </div>

          <div className="space-y-3 md:col-span-3">
            <span className="block font-sans text-[11px] font-bold tracking-[0.12em] text-zinc-500 uppercase">
              Navigation
            </span>
            <ul className="space-y-2 text-sm text-zinc-400">
              {[
                { label: "About PeakLoop", anchor: "#about" },
                { label: "Production Showcase", anchor: "#portfolio" },
                { label: "The Protocol & Approach", anchor: "#approach" },
                { label: "Why PeakLoop", anchor: "#why-peakloop" },
                { label: "Contact", anchor: "#contact" },
              ].map((link) => (
                <li key={link.anchor}>
                  <Link
                    href={`/${link.anchor}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.anchor);
                    }}
                    className="hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 md:col-span-4">
            <span className="block font-sans text-[11px] font-bold tracking-[0.12em] text-zinc-500 uppercase">
              Contact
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
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 font-sans text-xs font-bold tracking-[-0.01em] text-zinc-100 transition-colors hover:bg-zinc-100 hover:text-zinc-950"
              >
                Book a Call
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 border-t border-white/10 pt-7 font-sans text-xs font-medium tracking-[-0.01em] text-zinc-500 sm:flex-row sm:items-center">
          <p>&copy; 2026 PeakLoop Agency. All rights reserved.</p>
          <p>
            GROWTH THROUGH CONTENT // peakloopagency.com
          </p>
        </div>
      </div>
    </footer>
  );
}
