"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PEAKLOOP_CONTACT } from "@/data/peakloop";
import { InfinityMark } from "@/components/InfinityMark";

gsap.registerPlugin(ScrollTrigger);

const STORY_WORDS =
  "Creating content is easy. Building an audience that trusts and buys is not. PeakLoop replaces scattered guesswork with one synchronized growth engine—turning raw expertise into compounding authority and measurable pipeline.".split(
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
        { opacity: 0.22 },
        {
          opacity: 1,
          stagger: 0.05,
          ease: "none",
          scrollTrigger: {
            trigger: ".about-story-trigger",
            start: "top 78%",
            end: "bottom 58%",
            scrub: true,
          },
        }
      );

      gsap.from(".about-pillar-item", {
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-pillars-grid",
          start: "top 82%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-black/10 bg-[#F4F4F0] py-20 text-[#111113] md:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        {/* Asymmetric 12-Col Editorial Narrative */}
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Sticky Left Rail */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28 space-y-5">
              <span className="block font-mono text-[11px] tracking-[0.22em] text-[#52525B] uppercase">
                01 // ABOUT PEAKLOOP
              </span>

              <h2 className="font-display text-2xl font-bold leading-[1.15] tracking-tight text-[#111113] md:text-3xl">
                Transforming Creators Into Enduring Brands.
              </h2>

              <div className="inline-flex items-center rounded-xl bg-[#0B0B0D] px-4 py-2.5 shadow-sm">
                <img
                  src={PEAKLOOP_CONTACT.logoPath}
                  alt="PeakLoop Official Mark"
                  className="h-7 w-auto object-contain"
                />
              </div>

              <p className="max-w-xs text-sm leading-relaxed text-[#52525B]">
                A performance-driven content and marketing agency engineered for
                high-impact short-form video and sustainable organic growth.
              </p>
            </div>
          </div>

          {/* Right Scroll-Scrubbed Storytelling */}
          <div className="lg:col-span-8">
            <div className="about-story-trigger">
              <p className="font-display text-xl font-medium leading-[1.38] tracking-tight text-[#111113] sm:text-2xl lg:text-[1.85rem]">
                {STORY_WORDS.map((word, idx) => (
                  <span
                    key={`${word}-${idx}`}
                    className={`about-word inline-block mr-[0.27em] ${
                      word.includes("PeakLoop") || word.includes("pipeline.")
                        ? "font-semibold text-[#111113] underline decoration-[#4B7F65]/60 decoration-2 underline-offset-4"
                        : ""
                    }`}
                  >
                    {word}
                  </span>
                ))}
              </p>
            </div>

            {/* Two-Column Editorial Truths */}
            <div className="about-pillars-grid mt-14 grid gap-8 border-t border-black/10 pt-10 md:grid-cols-2">
              <div className="about-pillar-item space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] tracking-[0.2em] text-[#4B7F65] uppercase">
                    OUR MISSION
                  </span>
                  <InfinityMark className="h-4 w-9" tone="dark" />
                </div>
                <h3 className="font-display text-xl font-semibold text-[#111113]">
                  Scale faster through retention-first storytelling.
                </h3>
                <p className="text-sm leading-[1.7] text-[#52525B]">
                  Every creator and brand deserves proven systems that remove
                  guesswork—freeing you to focus on your expertise while we
                  engineer attention, trust, and inbound demand.
                </p>
              </div>

              <div className="about-pillar-item space-y-3 md:border-l md:border-black/10 md:pl-8">
                <span className="block font-mono text-[11px] tracking-[0.2em] text-[#71717A] uppercase">
                  THE PRINCIPLE
                </span>
                <h3 className="font-display text-xl font-semibold text-[#111113]">
                  Precision beats random volume.
                </h3>
                <p className="text-sm leading-[1.7] text-[#52525B]">
                  We pair competitive niche research with psychological hook
                  frameworks and disciplined post-production so every video
                  serves a measurable business outcome.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Stone Marquee Band */}
      <div className="mt-16 overflow-hidden border-y border-black/10 bg-[#EAEAE4] py-4">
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
