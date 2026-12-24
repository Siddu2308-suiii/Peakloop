"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { PEAKLOOP_CONTACT } from "@/data/peakloop";
import { useSmoothScroll } from "./SmoothScrollProvider";

const NAV_LINKS = [
  { label: "About", href: "/#about", anchor: "#about" },
  { label: "Showcase", href: "/#portfolio", anchor: "#portfolio" },
  { label: "Protocol", href: "/#approach", anchor: "#approach" },
  { label: "Why PeakLoop", href: "/#why-peakloop", anchor: "#why-peakloop" },
  { label: "Contact", href: "/#contact", anchor: "#contact" },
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
    setMenuOpen(false);
    if (pathname === "/") {
      e.preventDefault();
      scrollTo(anchor);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-white/10 bg-[#0E0E10]/92 backdrop-blur-xl py-2.5"
            : "bg-[#0E0E10]/70 backdrop-blur-md py-3.5"
        }`}
      >
        <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-5 md:px-10">
          {/* Official PeakLoop Logo — balanced medium sizing */}
          <Link
            href="/"
            onClick={(e) => {
              if (pathname === "/") {
                e.preventDefault();
                setMenuOpen(false);
                scrollTo("#hero");
              }
            }}
            className="group relative flex shrink-0 items-center overflow-hidden rounded-lg border border-white/10 bg-black px-3 py-1.5 focus:outline-none"
            aria-label="PeakLoop Home"
          >
            <img
              src={PEAKLOOP_CONTACT.logoPath}
              alt="PeakLoop Agency Logo"
              className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02] md:h-12"
            />
          </Link>

          {/* Desktop Single-Page Smooth Scroll Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.anchor)}
                className="group relative font-sans text-[13px] font-medium tracking-[-0.01em] text-zinc-300 transition-colors hover:text-white"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 h-[1px] w-0 bg-zinc-200 transition-all duration-200 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex shrink-0 items-center gap-3">
            <a
              href={PEAKLOOP_CONTACT.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="BOOK"
              className="hidden items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 font-sans text-xs font-bold tracking-[-0.01em] text-zinc-100 transition-all duration-200 hover:border-white hover:bg-white hover:text-zinc-900 sm:inline-flex"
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
              className="flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 font-sans text-xs font-medium tracking-[-0.01em] text-zinc-100 transition-colors hover:border-white/40 lg:hidden"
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

      {/* Responsive Mobile/Tablet Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.22 } }}
            exit={{ opacity: 0, transition: { duration: 0.18 } }}
            className="fixed inset-0 z-40 overflow-y-auto bg-[#0E0E10]/98 pt-28 pb-12 backdrop-blur-2xl lg:hidden"
          >
            <div className="mx-auto flex max-w-[1320px] flex-col justify-between gap-10 px-6 md:px-10">
              <div>
                <p className="mb-5 font-mono text-[11px] tracking-[0.22em] text-zinc-500 uppercase">
                  NAVIGATION
                </p>
                <div className="flex flex-col divide-y divide-white/10">
                  {NAV_LINKS.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.anchor)}
                      className="group flex items-baseline justify-between py-4 transition-colors"
                    >
                      <span className="font-display text-2xl font-semibold tracking-tight text-zinc-100 transition-transform duration-200 group-hover:translate-x-2 group-hover:text-white md:text-3xl">
                        {item.label}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="space-y-4 border-t border-white/10 pt-8">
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
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-zinc-100 px-6 py-3.5 font-sans text-sm font-bold tracking-[-0.01em] text-zinc-900 transition-colors hover:bg-white"
                >
                  Book a Call
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
