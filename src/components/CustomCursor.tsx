"use client";

import { useEffect, useState } from "react";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string>("");
  const [isPointer, setIsPointer] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!finePointer || reducedMotion) return;
    setEnabled(true);

    let mouseX = -100;
    let mouseY = -100;
    let currentX = -100;
    let currentY = -100;
    let rafId = 0;

    const ring = document.getElementById("peakloop-cursor-ring");
    const dot = document.getElementById("peakloop-cursor-dot");

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const cursorNode = target?.closest("[data-cursor]") as HTMLElement | null;
      const interactive = target?.closest("a, button, [role='button']");

      if (cursorNode) {
        setLabel(cursorNode.getAttribute("data-cursor") || "");
        setIsPointer(true);
      } else if (interactive) {
        setLabel("");
        setIsPointer(true);
      } else {
        setLabel("");
        setIsPointer(false);
      }
    };

    const onLeave = () => setVisible(false);

    const loop = () => {
      currentX += (mouseX - currentX) * 0.16;
      currentY += (mouseY - currentY) * 0.16;

      if (ring) {
        ring.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      }
      if (dot) {
        dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[90] transition-opacity duration-300 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        id="peakloop-cursor-dot"
        className={`fixed top-0 left-0 rounded-full bg-zinc-200 mix-blend-difference transition-transform duration-150 ${
          label ? "h-0 w-0 opacity-0" : "h-2 w-2 opacity-100"
        }`}
      />
      <div
        id="peakloop-cursor-ring"
        className={`fixed top-0 left-0 flex items-center justify-center rounded-full border transition-all duration-200 ${
          label
            ? "h-14 w-14 border-zinc-200 bg-zinc-100 text-zinc-900 shadow-lg"
            : isPointer
              ? "h-10 w-10 border-zinc-400/70 bg-zinc-400/10"
              : "h-7 w-7 border-zinc-400/35 bg-transparent"
        }`}
      >
        {label ? (
          <span className="font-mono text-[9px] font-semibold tracking-widest uppercase">
            {label}
          </span>
        ) : null}
      </div>
    </div>
  );
}
