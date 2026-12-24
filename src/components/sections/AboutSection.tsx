"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PEAKLOOP_CONTACT } from "@/data/peakloop";
import { SectionLabel } from "@/components/SectionLabel";

gsap.registerPlugin(ScrollTrigger);

const STORY_WORDS =
  "Creating content is easy. Building an audience that trusts and buys is not. PeakLoop replaces guesswork with a structured growth system, turning your expertise into long-term brand authority.".split(
    " "
  );

const BUILT_FOR = [
  "Local Businesses",
  "D2C Brands",
  "Founders",
  "Coaches & Consultants",
  "Clinics & Studios",
  "Course Creators",
  "Niche Experts",
];

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reduced) {
        gsap.set(".about-word", { opacity: 1 });
        return;
      }

      gsap.fromTo(
        ".about-word",
        { opacity: 0.35 },
        {
          opacity: 1,
          stagger: 0.04,
          ease: "none",
          scrollTrigger: {
            trigger: ".about-story-trigger",
            start: "top 85%",
            end: "bottom 65%",
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="scroll-mt-20 relative overflow-hidden border-t border-black/10 bg-[#F4F4F0] py-16 text-[#111113] md:py-22"
    >
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Rail */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24 space-y-5">
              <SectionLabel label="ABOUT PEAKLOOP" tone="light" />

              <h2 className="font-display text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-[#111113] md:text-4xl">
                Turning Expertise Into Enduring Brands.
              </h2>

              <div className="inline-flex items-center overflow-hidden rounded-lg border border-black/10 bg-black px-3.5 py-2 shadow-sm">
                <img
                  src={PEAKLOOP_CONTACT.logoPath}
                  alt="PeakLoop Official Mark"
                  className="h-9 w-auto object-contain md:h-11"
                />
              </div>

              <p className="font-sans max-w-xs text-sm font-normal leading-[1.65] tracking-[-0.01em] text-[#52525B]">
                PeakLoop is a short-form content agency for local businesses,
                D2C brands and founders, built for retention and sustainable
                organic growth.
              </p>
            </div>
          </div>

          {/* Right Narrative */}
          <div className="lg:col-span-8">
            <div className="about-story-trigger">
              <p className="font-sans text-xl font-normal leading-[1.38] tracking-[-0.02em] text-[#111113] sm:text-2xl lg:text-[1.9rem]">
                {STORY_WORDS.map((word, idx) => (
                  <span
                    key={`${word}-${idx}`}
                    className={`about-word inline-block mr-[0.27em] ${
                      word.includes("PeakLoop") || word.includes("authority.")
                        ? "font-medium text-[#111113] underline decoration-[#4B7F65]/60 decoration-2 underline-offset-4"
                        : ""
                    }`}
                  >
                    {word}
                  </span>
                ))}
              </p>
            </div>

            <div className="mt-12 grid gap-8 border-t border-black/10 pt-8 md:grid-cols-2">
              <div className="space-y-3">
                <span className="block font-sans text-[11px] font-bold tracking-[0.12em] text-[#4B7F65] uppercase">
                  Our Mission
                </span>
                <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-[#111113]">
                  Help businesses and founders grow smarter, with content that
                  compounds.
                </h3>
                <p className="font-sans text-sm font-normal leading-[1.7] tracking-[-0.005em] text-[#52525B]">
                  Every brand deserves a structured content system that works in
                  the background while they focus on running the business.
                </p>
              </div>

              <div className="space-y-3 md:border-l md:border-black/10 md:pl-8">
                <span className="block font-sans text-[11px] font-bold tracking-[0.12em] text-[#71717A] uppercase">
                  Core Principle
                </span>
                <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-[#111113]">
                  Precision beats random volume.
                </h3>
                <ul className="font-sans space-y-2 text-sm font-normal leading-[1.65] tracking-[-0.005em] text-[#52525B]">
                  <li className="flex items-start gap-2.5">
                    <span className="font-mono text-[#4B7F65]">—</span>
                    <span>We research what already works in your niche.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="font-mono text-[#4B7F65]">—</span>
                    <span>
                      We script every video around one clear business goal.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="font-mono text-[#4B7F65]">—</span>
                    <span>We track enquiries, not vanity metrics.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Marquee Band */}
      <div className="mt-14 overflow-hidden border-y border-black/10 bg-[#EAEAE4] py-4">
        <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
          {[...BUILT_FOR, ...BUILT_FOR].map((item, i) => (
            <div key={`${item}-${i}`} className="flex items-center gap-8">
              <span className="font-sans text-xs font-bold tracking-[0.08em] text-[#27272A] uppercase md:text-sm">
                {item}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#52525B]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
