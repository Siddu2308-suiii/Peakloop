"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PEAKLOOP_CONTACT } from "@/data/peakloop";
import { SectionLabel } from "@/components/SectionLabel";

const HEADLINE_FULL = "We turn attention into compounding brand growth.";
const EMPHASIS_START = HEADLINE_FULL.indexOf("compounding");
const EMPHASIS_END = EMPHASIS_START + "compounding".length;

const TOP_CROWN_PATH =
  "M 0 161 L 77 58 L 96 79 L 160 0 L 224 79 L 243 58 L 320 161 L 296 161 C 266 112, 206 112, 160 158 C 114 112, 54 112, 24 161 Z";
const BOTTOM_CROWN_PATH =
  "M 0 174 L 24 174 C 54 223, 114 223, 160 177 C 206 223, 266 223, 296 174 L 320 174 L 243 276 L 224 256 L 160 330 L 96 256 L 77 276 Z";

function HeroGlassEmblem({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <motion.div
      aria-hidden="true"
      initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.05, ease: "easeOut" }}
      className="pointer-events-none relative mx-auto mt-10 flex w-[230px] select-none items-center justify-center sm:w-[275px] lg:absolute lg:top-1/2 lg:right-2 lg:mt-0 lg:w-[360px] lg:-translate-y-1/2 xl:right-6 xl:w-[430px]"
    >
      {/* Atmospheric dark-emerald & cool mist glow behind emblem */}
      <div className="absolute -inset-12 rounded-full bg-[radial-gradient(circle_at_52%_60%,rgba(16,185,129,0.22)_0%,rgba(12,74,48,0.16)_36%,rgba(0,0,0,0)_72%)] blur-3xl" />
      <div className="absolute -top-6 right-4 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(226,232,240,0.09)_0%,rgba(0,0,0,0)_70%)] blur-3xl" />

      <motion.div
        animate={
          reducedMotion
            ? undefined
            : {
                y: [0, -10, 0],
                rotate: [-0.6, 0.7, -0.6],
              }
        }
        transition={
          reducedMotion
            ? undefined
            : {
                duration: 7.5,
                repeat: Infinity,
                ease: "easeInOut",
              }
        }
        className="relative w-full"
      >
        <svg
          viewBox="-48 -42 406 414"
          className="h-auto w-full opacity-90 blur-[0.65px]"
          shapeRendering="geometricPrecision"
        >
          <defs>
            {/* 3D Glass Side-Wall Extrusion Gradients */}
            <linearGradient
              id="hero-top-sidewall"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#94A39E" stopOpacity="0.45" />
              <stop offset="50%" stopColor="#3F4745" stopOpacity="0.62" />
              <stop offset="100%" stopColor="#141817" stopOpacity="0.82" />
            </linearGradient>

            <linearGradient
              id="hero-bottom-sidewall"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#34D399" stopOpacity="0.42" />
              <stop offset="55%" stopColor="#065F46" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#022C22" stopOpacity="0.85" />
            </linearGradient>

            {/* Front Smoked Silver Glass Face (Top Mountain Half) */}
            <linearGradient
              id="hero-top-glass"
              x1="15%"
              y1="0%"
              x2="85%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#E5EBE8" stopOpacity="0.72" />
              <stop offset="35%" stopColor="#8E9B96" stopOpacity="0.52" />
              <stop offset="72%" stopColor="#3A4240" stopOpacity="0.58" />
              <stop offset="100%" stopColor="#1F2422" stopOpacity="0.75" />
            </linearGradient>

            {/* Front Emerald Crystal Glass Face (Bottom Half) */}
            <linearGradient
              id="hero-bottom-glass"
              x1="15%"
              y1="0%"
              x2="85%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#6EE7B7" stopOpacity="0.68" />
              <stop offset="38%" stopColor="#10B981" stopOpacity="0.58" />
              <stop offset="76%" stopColor="#059669" stopOpacity="0.66" />
              <stop offset="100%" stopColor="#043A29" stopOpacity="0.82" />
            </linearGradient>

            {/* Internal Specular Sheen */}
            <radialGradient id="hero-top-sheen" cx="46%" cy="32%" r="54%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.32" />
              <stop offset="60%" stopColor="#CBD5E1" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="hero-bottom-sheen" cx="50%" cy="62%" r="54%">
              <stop offset="0%" stopColor="#6EE7B7" stopOpacity="0.36" />
              <stop offset="55%" stopColor="#10B981" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </radialGradient>

            {/* Crisp Bevel Rim Highlights */}
            <linearGradient
              id="hero-top-rim"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
              <stop offset="45%" stopColor="#CBD5D1" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#64746E" stopOpacity="0.22" />
            </linearGradient>

            <linearGradient
              id="hero-bottom-rim"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#A7F3D0" stopOpacity="0.85" />
              <stop offset="50%" stopColor="#34D399" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#065F46" stopOpacity="0.25" />
            </linearGradient>

            <filter
              id="hero-emblem-shadow"
              x="-30%"
              y="-30%"
              width="160%"
              height="160%"
            >
              <feDropShadow
                dx="-6"
                dy="14"
                stdDeviation="18"
                floodColor="#10B981"
                floodOpacity="0.22"
              />
            </filter>
          </defs>

          <g filter="url(#hero-emblem-shadow)">
            {/* Multi-step 3D glass thickness extrusion (shifted slightly left like perspective edge) */}
            <g transform="translate(-14, 3)" opacity="0.65">
              <path d={TOP_CROWN_PATH} fill="url(#hero-top-sidewall)" />
              <path d={BOTTOM_CROWN_PATH} fill="url(#hero-bottom-sidewall)" />
            </g>
            <g transform="translate(-7, 1.5)" opacity="0.8">
              <path
                d={TOP_CROWN_PATH}
                fill="url(#hero-top-sidewall)"
                stroke="#94A39E"
                strokeOpacity="0.25"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              <path
                d={BOTTOM_CROWN_PATH}
                fill="url(#hero-bottom-sidewall)"
                stroke="#34D399"
                strokeOpacity="0.28"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
            </g>

            {/* Primary Smoked-Glass Top Peak Crown */}
            <path
              d={TOP_CROWN_PATH}
              fill="url(#hero-top-glass)"
              stroke="url(#hero-top-rim)"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path d={TOP_CROWN_PATH} fill="url(#hero-top-sheen)" />

            {/* Primary Emerald-Glass Bottom Reflection Crown */}
            <path
              d={BOTTOM_CROWN_PATH}
              fill="url(#hero-bottom-glass)"
              stroke="url(#hero-bottom-rim)"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path d={BOTTOM_CROWN_PATH} fill="url(#hero-bottom-sheen)" />
          </g>
        </svg>
      </motion.div>
    </motion.div>
  );
}

export function HeroSection() {
  const [charCount, setCharCount] = useState<number>(HEADLINE_FULL.length);
  const [cursorVisible, setCursorVisible] = useState<boolean>(false);
  const [typingDone, setTypingDone] = useState<boolean>(true);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    setReducedMotion(reduced);

    if (reduced || window.location.hash) {
      setCharCount(HEADLINE_FULL.length);
      setCursorVisible(false);
      setTypingDone(true);
      return;
    }

    let typeTimer: number | undefined;
    let fadeTimer: number | undefined;
    let started = false;

    const startTyping = () => {
      if (started) return;
      started = true;
      setCharCount(0);
      setTypingDone(false);
      setCursorVisible(true);

      let idx = 0;
      typeTimer = window.setInterval(() => {
        idx += 1;
        setCharCount(idx);
        if (idx >= HEADLINE_FULL.length) {
          if (typeTimer) window.clearInterval(typeTimer);
          setTypingDone(true);
          fadeTimer = window.setTimeout(() => {
            setCursorVisible(false);
          }, 950);
        }
      }, 30);
    };

    const onIntroDone = () => startTyping();
    window.addEventListener("peakloop:intro-done", onIntroDone, { once: true });

    // Safety fallback if intro-done already fired before listener attached
    const fallbackTimer = window.setTimeout(() => startTyping(), 2400);

    return () => {
      window.removeEventListener("peakloop:intro-done", onIntroDone);
      if (typeTimer) window.clearInterval(typeTimer);
      if (fadeTimer) window.clearTimeout(fadeTimer);
      if (fallbackTimer) window.clearTimeout(fallbackTimer);
    };
  }, []);

  const beforeEmphasis = HEADLINE_FULL.slice(
    0,
    Math.min(charCount, EMPHASIS_START)
  );
  const emphasisText =
    charCount > EMPHASIS_START
      ? HEADLINE_FULL.slice(
          EMPHASIS_START,
          Math.min(charCount, EMPHASIS_END)
        )
      : "";
  const afterEmphasis =
    charCount > EMPHASIS_END ? HEADLINE_FULL.slice(EMPHASIS_END, charCount) : "";

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-black pt-24 pb-16 md:pt-28 md:pb-20"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-5 md:px-10">
        <div className="relative z-10 max-w-3xl space-y-6">
          <SectionLabel
            label="PEAKLOOP · GROWTH THROUGH CONTENT"
            tone="dark"
          />

          {/* Zero-layout-shift typing headline: invisible full-text anchor + typed overlay */}
          <h1
            aria-label={HEADLINE_FULL}
            className="relative font-display text-[clamp(2.45rem,5.2vw,4.9rem)] font-semibold leading-[1.03] tracking-[-0.035em] text-zinc-100"
          >
            <span
              aria-hidden="true"
              className="invisible block select-none pointer-events-none"
            >
              We turn attention into{" "}
              <span className="italic font-medium">compounding</span> brand
              growth.
            </span>

            <span aria-hidden="true" className="absolute inset-0 block">
              <span>{beforeEmphasis}</span>
              {emphasisText && (
                <span className="italic font-medium text-white">
                  {emphasisText}
                </span>
              )}
              <span>{afterEmphasis}</span>
              {cursorVisible && (
                <span
                  className={`ml-1 inline-block h-[0.84em] w-[2px] align-[-0.06em] bg-[#8CC5A8] transition-opacity duration-500 ${typingDone ? "animate-pulse opacity-60" : "opacity-100"
                    }`}
                />
              )}
            </span>
          </h1>

          <p className="font-sans max-w-xl text-base font-normal leading-[1.65] tracking-[-0.01em] text-zinc-400 md:text-[18px]">
            We script, shoot and edit short-form content for local businesses,
            D2C brands and founders, built around retention so views turn into
            enquiries.
          </p>

          <div className="pt-2">
            <a
              href={PEAKLOOP_CONTACT.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="BOOK"
              className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-zinc-100 px-7 py-3.5 font-sans text-xs font-bold tracking-[-0.01em] text-zinc-950 transition-all duration-200 hover:scale-[1.02] hover:bg-white md:text-[13px]"
            >
              Book a call
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        <HeroGlassEmblem reducedMotion={reducedMotion} />
      </div>
    </section>
  );
}
