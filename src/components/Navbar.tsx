"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { PEAKLOOP_CONTACT } from "@/data/peakloop";
import { useSmoothScroll } from "./SmoothScrollProvider";

const NAV_LINKS = [
  { num: "01", label: "About", href: "/#about", anchor: "#about" },
  { num: "02", label: "Services", href: "/#services", anchor: "#services" },
  { num: "03", label: "Work", href: "/#portfolio", anchor: "#portfolio" },
  { num: "04", label: "Protocol", href: "/#approach", anchor: "#approach" },
  { num: "05", label: "Why PeakLoop", href: "/#why-peakloop", anchor: "#why-peakloop" },
  { num: "06", label: "Proof", href: "/#proof", anchor: "#proof" },
  { num: "07", label: "Contact", href: "/#contact", anchor: "#contact" },
];

const DEEP_ROUTES = [
  { label: "5-Step Growth System", href: "/system", tag: "WORKFLOW" },
  { label: "Protocol Breakdown", href: "/protocol", tag: "PILLARS" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    anchor: string
  ) => {
    if (pathname === "/") {
      e.preventDefault();
      setMenuOpen(false);
      scrollTo(anchor);
    } else {
      setMenuOpen(false);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-white/10 bg-[#0E0E10]/90 backdrop-blur-xl py-3"
            : "bg-[#0E0E10]/65 backdrop-blur-md py-4"
        }`}
      >
        <div className="mx-auto flex max-w-[1320px] items-center justify-between px-5 md:px-10">
          {/* Official PeakLoop Logo (Unchanged inside pure black capsule) */}
          <Link
            href="/"
            className="group relative flex items-center rounded-lg bg-black px-2 py-1 focus:outline-none"
            aria-label="PeakLoop Home"
          >
            <img
              src={PEAKLOOP_CONTACT.logoPath}
              alt="PeakLoop Agency Logo"
              className="h-7 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02] md:h-8"
            />
          </Link>

          {/* Desktop Center Quick Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {[
              { label: "About", anchor: "#about", href: "/#about" },
              { label: "Services", anchor: "#services", href: "/#services" },
              { label: "Work", anchor: "#portfolio", href: "/#portfolio" },
              { label: "Protocol", anchor: "#approach", href: "/#approach" },
              { label: "System", anchor: "", href: "/system" },
            ].map((item) =>
              item.anchor ? (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.anchor)}
                  className="group relative font-mono text-[11px] tracking-[0.16em] text-zinc-300 uppercase transition-colors hover:text-white"
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 h-[1px] w-0 bg-zinc-200 transition-all duration-300 group-hover:w-full" />
                </Link>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`group relative font-mono text-[11px] tracking-[0.16em] uppercase transition-colors hover:text-white ${
                    pathname === item.href ? "text-white" : "text-zinc-300"
                  }`}
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 h-[1px] w-0 bg-zinc-200 transition-all duration-300 group-hover:w-full" />
                </Link>
              )
            )}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <a
              href={PEAKLOOP_CONTACT.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="BOOK"
              className="hidden items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 font-mono text-[11px] font-medium tracking-[0.14em] text-zinc-100 uppercase transition-all duration-300 hover:border-white hover:bg-white hover:text-zinc-900 sm:inline-flex"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#4B7F65]" />
              Book a Call
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 font-mono text-[11px] tracking-[0.14em] text-zinc-100 uppercase transition-colors hover:border-white/40"
            >
              <span>{menuOpen ? "Close" : "Menu"}</span>
              {menuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Editorial Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{
              opacity: 1,
              clipPath: "inset(0 0 0% 0)",
              transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] },
            }}
            exit={{
              opacity: 0,
              clipPath: "inset(0 0 100% 0)",
              transition: { duration: 0.35, ease: [0.76, 0, 0.24, 1] },
            }}
            className="fixed inset-0 z-40 overflow-y-auto bg-[#0E0E10]/98 pt-24 pb-12 backdrop-blur-2xl"
          >
            <div className="mx-auto grid max-w-[1320px] gap-12 px-6 md:grid-cols-12 md:px-12">
              <div className="md:col-span-7">
                <p className="mb-6 font-mono text-[11px] tracking-[0.22em] text-zinc-500 uppercase">
                  NAVIGATION // INDEX
                </p>
                <div className="flex flex-col divide-y divide-white/10">
                  {NAV_LINKS.map((item, idx) => (
                    <motion.div
                      key={item.num}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        transition: { delay: 0.08 + idx * 0.035, duration: 0.35 },
                      }}
                    >
                      <Link
                        href={item.href}
                        onClick={(e) => handleNavClick(e, item.anchor)}
                        className="group flex items-baseline justify-between py-3.5 transition-colors"
                      >
                        <div className="flex items-baseline gap-5">
                          <span className="font-mono text-xs text-zinc-500">
                            {item.num}
                          </span>
                          <span className="font-display text-2xl font-semibold tracking-tight text-zinc-100 transition-transform duration-300 group-hover:translate-x-2.5 group-hover:text-white md:text-4xl">
                            {item.label}
                          </span>
                        </div>
                        <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-white" />
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col justify-between gap-10 border-t border-white/10 pt-8 md:col-span-5 md:border-t-0 md:border-l md:pl-12 md:pt-0">
                <div>
                  <p className="mb-4 font-mono text-[11px] tracking-[0.22em] text-zinc-500 uppercase">
                    DEEP DIVES
                  </p>
                  <div className="flex flex-col gap-3">
                    {DEEP_ROUTES.map((route) => (
                      <Link
                        key={route.href}
                        href={route.href}
                        onClick={() => setMenuOpen(false)}
                        className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] p-5 transition-all hover:border-white/30 hover:bg-white/[0.05]"
                      >
                        <div>
                          <span className="block font-mono text-[10px] tracking-[0.2em] text-zinc-400">
                            {route.tag}
                          </span>
                          <span className="mt-1 block font-display text-lg font-semibold text-zinc-100">
                            {route.label}
                          </span>
                        </div>
                        <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform group-hover:rotate-45 group-hover:text-white" />
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="space-y-5">
                  <p className="font-mono text-[11px] tracking-[0.22em] text-zinc-500 uppercase">
                    DIRECT CHANNEL
                  </p>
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
                  <a
                    href={PEAKLOOP_CONTACT.calendlyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-zinc-100 px-6 py-3.5 font-mono text-xs font-semibold tracking-[0.16em] text-zinc-900 uppercase transition-transform hover:scale-[1.01] hover:bg-white"
                  >
                    Book 30-Min Strategy Call
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
