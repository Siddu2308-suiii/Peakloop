"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PEAKLOOP_CONTACT } from "@/data/peakloop";
import { InfinityMark } from "@/components/InfinityMark";

gsap.registerPlugin(ScrollTrigger);

const STORY_WORDS =
  "Creating content is easy. Building an audience that trusts and buys is not. PeakLoop replaces guesswork with a structured growth framework—turning raw expertise into long-term brand authority.".split(
    " "
  );

const BUILT_FOR = [
  "Content Creators",
  "Personal Brands",
  "B2B Founders",
  "Influencers",
  "Coaches & Consultants",
  "Digital Educators",
  "Creative Professionals",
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
              <span className="block font-mono text-[11px] tracking-[0.22em] text-[#52525B] uppercase">
                01 // About PeakLoop
              </span>

              <h2 className="font-display text-2xl font-bold leading-[1.15] tracking-tight text-[#111113] md:text-3xl">
                Transforming Creators Into Enduring Brands.
              </h2>

              <div className="inline-flex items-center overflow-hidden rounded-lg border border-black/10 bg-black px-3 py-2 shadow-sm">
                <img
                  src={PEAKLOOP_CONTACT.logoPath}
                  alt="PeakLoop Official Mark"
                  className="h-7 w-auto object-contain"
                />
              </div>

              <p className="max-w-xs text-sm leading-[1.65] text-[#52525B]">
                PeakLoop is a performance-driven content agency built for
                short-form video and sustainable organic scale.
              </p>
            </div>
          </div>

          {/* Right Narrative */}
          <div className="lg:col-span-8">
            <div className="about-story-trigger">
              <p className="font-display text-xl font-medium leading-[1.38] tracking-tight text-[#111113] sm:text-2xl lg:text-[1.8rem]">
                {STORY_WORDS.map((word, idx) => (
                  <span
                    key={`${word}-${idx}`}
                    className={`about-word inline-block mr-[0.27em] ${
                      word.includes("PeakLoop") || word.includes("authority.")
                        ? "font-semibold text-[#111113] underline decoration-[#4B7F65]/60 decoration-2 underline-offset-4"
                        : ""
                    }`}
                  >
                    {word}
                  </span>
                ))}
              </p>
            </div>

            <div className="mt-12 grid gap-8 border-t border-black/10 pt-8 md:grid-cols-2">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] tracking-[0.2em] text-[#4B7F65] uppercase">
                    Our Mission
                  </span>
                  <InfinityMark className="h-4 w-9" tone="dark" />
                </div>
                <h3 className="font-display text-xl font-semibold text-[#111113]">
                  Help creators grow smarter and faster.
                </h3>
                <p className="text-sm leading-[1.7] text-[#52525B]">
                  Every founder and creator deserves a proven growth framework
                  that frees them to focus on their craft while content works
                  reliably in the background.
                </p>
              </div>

              <div className="space-y-2.5 md:border-l md:border-black/10 md:pl-8">
                <span className="block font-mono text-[11px] tracking-[0.2em] text-[#71717A] uppercase">
                  Core Principle
                </span>
                <h3 className="font-display text-xl font-semibold text-[#111113]">
                  Precision beats random volume.
                </h3>
                <p className="text-sm leading-[1.7] text-[#52525B]">
                  By pairing competitive niche research with disciplined
                  storytelling, every published video serves a clear business
                  outcome rather than vanity metrics.
                </p>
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
              <span className="font-display text-sm font-semibold tracking-[0.12em] text-[#27272A] uppercase md:text-base">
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
