"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

function PeakLoopEmblemSvg({ idPrefix }: { idPrefix: string }) {
  return (
    <svg
      viewBox="-24 -24 368 388"
      className="h-full w-full overflow-visible"
      shapeRendering="geometricPrecision"
      aria-label="PeakLoop Emblem"
    >
      <defs>
        {/* Subtle 3D specular gradient for top white mountain */}
        <linearGradient
          id={`${idPrefix}-white-3d`}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="62%" stopColor="#F5F7F6" />
          <stop offset="100%" stopColor="#DDE3E0" />
        </linearGradient>

        {/* Vibrant emerald 3D gradient for lower half */}
        <linearGradient
          id={`${idPrefix}-green-3d`}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#14FF8B" />
          <stop offset="50%" stopColor="#02F67A" />
          <stop offset="100%" stopColor="#00C460" />
        </linearGradient>

        {/* Animated diagonal light glint */}
        <linearGradient
          id={`${idPrefix}-glint`}
          x1="-100%"
          y1="0%"
          x2="0%"
          y2="100%"
        >
          <stop offset="0%" stopColor="rgba(255,255,255,0)" />
          <stop offset="42%" stopColor="rgba(255,255,255,0)" />
          <stop offset="50%" stopColor="rgba(255,255,255,0.65)" />
          <stop offset="58%" stopColor="rgba(255,255,255,0)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          <animateTransform
            attributeName="gradientTransform"
            type="translate"
            from="-1.4 -0.4"
            to="1.8 0.4"
            dur="1.6s"
            begin="0.15s"
            fill="freeze"
          />
        </linearGradient>

        {/* Soft glow filter with generous bounds so corners never clip */}
        <filter
          id={`${idPrefix}-glow`}
          x="-30%"
          y="-30%"
          width="160%"
          height="160%"
        >
          <feDropShadow
            dx="0"
            dy="0"
            stdDeviation="7"
            floodColor="#02F67A"
            floodOpacity="0.32"
          />
        </filter>
      </defs>

      <g filter={`url(#${idPrefix}-glow)`}>
        {/* Top Half: Solid White 3-Peak Mountain Crown along Infinity Curve */}
        <path
          d="M 0 161 L 77 58 L 96 79 L 160 0 L 224 79 L 243 58 L 320 161 L 296 161 C 266 112, 206 112, 160 158 C 114 112, 54 112, 24 161 Z"
          fill={`url(#${idPrefix}-white-3d)`}
        />
        <path
          d="M 0 161 L 77 58 L 96 79 L 160 0 L 224 79 L 243 58 L 320 161 L 296 161 C 266 112, 206 112, 160 158 C 114 112, 54 112, 24 161 Z"
          fill={`url(#${idPrefix}-glint)`}
        />

        {/* Lower Half: Vibrant Emerald-Green Inverted Peak along Infinity Curve */}
        <path
          d="M 0 174 L 24 174 C 54 223, 114 223, 160 177 C 206 223, 266 223, 296 174 L 320 174 L 243 276 L 224 256 L 160 330 L 96 256 L 77 276 Z"
          fill={`url(#${idPrefix}-green-3d)`}
        />
        <path
          d="M 0 174 L 24 174 C 54 223, 114 223, 160 177 C 206 223, 266 223, 296 174 L 320 174 L 243 276 L 224 256 L 160 330 L 96 256 L 77 276 Z"
          fill={`url(#${idPrefix}-glint)`}
          opacity="0.7"
        />
      </g>
    </svg>
  );
}

function PeakLoopWordmarkSvg() {
  return (
    <svg
      viewBox="-12 -12 854 196"
      className="h-full w-full overflow-visible"
      shapeRendering="geometricPrecision"
      aria-label="peakloop"
    >
      {/* p + e + a + k + l in crisp white rounded geometric sans-serif */}
      <g fill="none" stroke="#FFFFFF" strokeWidth="20" strokeLinecap="butt" strokeLinejoin="round">
        {/* p */}
        <circle cx="51" cy="85" r="39" />
        <line x1="12" y1="36" x2="12" y2="170" />

        {/* e */}
        <path d="M 203 85 A 39 39 0 1 0 193 111" />
        <line x1="125" y1="85" x2="212" y2="85" strokeWidth="18" />

        {/* a */}
        <circle cx="277" cy="85" r="39" />
        <line x1="316" y1="36" x2="316" y2="134" />

        {/* l */}
        <line x1="462" y1="0" x2="462" y2="134" />
      </g>

      {/* k (clean geometric stem + seamless angled arms) */}
      <g fill="#FFFFFF">
        <rect x="348" y="0" width="20" height="134" />
        <polygon points="368,70 410,36 436,36 368,98" />
        <polygon points="382,74 438,134 412,134 366,88" />
      </g>

      {/* oo (vibrant emerald-green infinity loop matching stroke weight) */}
      <path
        d="M 600 85 C 582 52, 560 46, 537 46 A 39 39 0 1 0 537 124 C 560 124, 582 118, 600 85 C 618 52, 640 46, 663 46 A 39 39 0 1 1 663 124 C 640 124, 618 118, 600 85 Z"
        fill="none"
        stroke="#02F67A"
        strokeWidth="20"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* trailing p */}
      <g fill="none" stroke="#FFFFFF" strokeWidth="20" strokeLinecap="butt">
        <circle cx="777" cy="85" r="39" />
        <line x1="738" y1="36" x2="738" y2="170" />
      </g>
    </svg>
  );
}

export function Preloader() {
  const [stage, setStage] = useState<"emerge" | "expand" | "exit" | "done">(
    "emerge"
  );

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduced) {
      setStage("done");
      return;
    }

    const expandTimer = window.setTimeout(() => setStage("expand"), 1050);
    const exitTimer = window.setTimeout(() => setStage("exit"), 2850);
    const doneTimer = window.setTimeout(() => setStage("done"), 3450);

    return () => {
      window.clearTimeout(expandTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  const isExpanded = stage === "expand" || stage === "exit";

  return (
    <AnimatePresence>
      {stage !== "done" && (
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: stage === "exit" ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] m-0 flex items-center justify-center overflow-hidden bg-black p-0"
          aria-label="PeakLoop Intro"
        >
          {/* Soft dark-to-emerald radial aura behind centered/shifted emblem */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{
              opacity: isExpanded ? 0.32 : 0.55,
              scale: isExpanded ? 1.05 : 1,
              x: isExpanded ? -110 : 0,
            }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(2,246,122,0.28)_0%,rgba(255,255,255,0.06)_36%,rgba(0,0,0,0)_72%)] blur-2xl"
          />

          {/* Tight Lockup Row — zero extra padding or margins */}
          <div
            className="relative m-0 flex items-center p-0"
            style={{ perspective: "1100px" }}
          >
            {/* 1. Centered 3D-Style Emblem + Subtle Floor Reflection */}
            <motion.div
              layout
              initial={{
                opacity: 0,
                scale: 0.82,
                rotateX: 22,
                rotateY: -16,
                z: -50,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                rotateX: 0,
                rotateY: 0,
                z: 0,
              }}
              transition={{
                duration: 0.95,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative m-0 shrink-0 p-0"
              style={{
                width: "clamp(68px, 11vw, 108px)",
                aspectRatio: "320 / 330",
                transformStyle: "preserve-3d",
              }}
            >
              <PeakLoopEmblemSvg idPrefix="intro-main" />

              {/* Subtle Emblem Floor Reflection */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-[96%] m-0 w-full p-0 opacity-20"
                style={{
                  aspectRatio: "320 / 330",
                  transform: "scaleY(-0.42)",
                  transformOrigin: "top center",
                  filter: "blur(1.2px)",
                  maskImage:
                    "linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0) 68%)",
                  WebkitMaskImage:
                    "linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0) 68%)",
                }}
              >
                <PeakLoopEmblemSvg idPrefix="intro-refl" />
              </div>
            </motion.div>

            {/* 2. Thin Vertical Divider + Lowercase "peakloop" Wordmark + Reflection */}
            <motion.div
              initial={false}
              animate={{
                width: isExpanded ? "auto" : 0,
                marginLeft: isExpanded ? "14px" : "0px",
              }}
              transition={{
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative m-0 flex items-center overflow-visible p-0"
              style={{
                clipPath: isExpanded
                  ? "inset(-30% -20% -65% -5%)"
                  : "inset(-30% 100% -65% 0)",
              }}
            >
              {/* Thin Vertical White Divider */}
              <motion.span
                aria-hidden="true"
                initial={{ scaleY: 0, opacity: 0 }}
                animate={{
                  scaleY: isExpanded ? 1 : 0,
                  opacity: isExpanded ? 0.92 : 0,
                }}
                transition={{
                  duration: 0.5,
                  delay: isExpanded ? 0.12 : 0,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mr-3.5 block w-[1.5px] shrink-0 origin-center bg-white"
                style={{ height: "clamp(46px, 7.6vw, 76px)" }}
              />

              {/* Wordmark + Subtle Reflection */}
              <motion.div
                initial={{ opacity: 0, x: -14 }}
                animate={{
                  opacity: isExpanded ? 1 : 0,
                  x: isExpanded ? 0 : -14,
                }}
                transition={{
                  duration: 0.72,
                  delay: isExpanded ? 0.18 : 0,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative m-0 p-0"
                style={{
                  width: "clamp(172px, 28vw, 276px)",
                  aspectRatio: "830 / 172",
                }}
              >
                <PeakLoopWordmarkSvg />

                {/* Subtle Wordmark Floor Reflection */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 top-[82%] m-0 w-full p-0 opacity-20"
                  style={{
                    aspectRatio: "830 / 172",
                    transform: "scaleY(-0.55)",
                    transformOrigin: "top center",
                    filter: "blur(1px)",
                    maskImage:
                      "linear-gradient(to bottom, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 72%)",
                    WebkitMaskImage:
                      "linear-gradient(to bottom, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 72%)",
                  }}
                >
                  <PeakLoopWordmarkSvg />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
