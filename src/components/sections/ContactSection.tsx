"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, Phone } from "lucide-react";
import { PEAKLOOP_CONTACT } from "@/data/peakloop";
import { InfinityMark } from "@/components/InfinityMark";

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(
    null
  );
  const [name, setName] = useState("");
  const [brandUrl, setBrandUrl] = useState("");
  const [goal, setGoal] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleCopy = async (text: string, field: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API fallback ignored cleanly
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !goal.trim()) return;
    const subject = encodeURIComponent(
      `PeakLoop Growth Inquiry — ${name.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nChannel / Website: ${brandUrl.trim() || "Not provided"}\n\nGoal:\n${goal.trim()}`
    );
    window.location.href = `mailto:${PEAKLOOP_CONTACT.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/10 bg-[#0E0E10] py-20 text-zinc-100 md:py-28"
    >
      <div className="relative z-10 mx-auto max-w-[1320px] px-5 md:px-10">
        <div className="mb-12 flex flex-wrap items-center justify-between gap-6 border-b border-white/10 pb-5">
          <span className="font-mono text-[11px] tracking-[0.22em] text-zinc-400 uppercase">
            07 // INITIATE YOUR GROWTH LOOP
          </span>
          <InfinityMark className="h-6 w-14" tone="light" />
        </div>

        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Refined Editorial Headline & Direct Channels */}
          <div className="space-y-8 lg:col-span-7">
            <h2 className="font-display text-[clamp(2rem,3.9vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-white">
              Ready to build a repeatable{" "}
              <span className="italic font-semibold text-zinc-400">
                growth loop?
              </span>
            </h2>

            <p className="max-w-xl text-sm leading-[1.7] text-zinc-400 md:text-base">
              Every enduring brand begins with a single piece of content—turned
              into a disciplined, compounding system. Book a 30-minute strategy
              call or reach Bhargav directly below.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={PEAKLOOP_CONTACT.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="BOOK"
                className="group inline-flex items-center gap-2.5 rounded-full bg-zinc-100 px-7 py-3.5 font-mono text-[11px] font-semibold tracking-[0.16em] text-zinc-950 uppercase transition-all duration-300 hover:bg-white hover:scale-[1.02]"
              >
                Book 30-Min Call via Calendly
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            {/* Direct Contact Strip */}
            <div className="grid gap-4 pt-2 sm:grid-cols-2">
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#151518] p-4">
                <a
                  href={`mailto:${PEAKLOOP_CONTACT.email}`}
                  className="flex min-w-0 items-center gap-3"
                >
                  <Mail className="h-4 w-4 shrink-0 text-zinc-400" />
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] tracking-[0.18em] text-zinc-500 uppercase">
                      EMAIL
                    </span>
                    <span className="block truncate text-sm font-medium text-zinc-200 hover:text-white">
                      {PEAKLOOP_CONTACT.email}
                    </span>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PEAKLOOP_CONTACT.email, "email")}
                  aria-label="Copy email address"
                  className="ml-2 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 text-zinc-400 transition-colors hover:border-white/40 hover:text-white"
                >
                  {copiedField === "email" ? (
                    <Check className="h-3.5 w-3.5 text-[#4B7F65]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#151518] p-4">
                <a
                  href={PEAKLOOP_CONTACT.phoneHref}
                  className="flex min-w-0 items-center gap-3"
                >
                  <Phone className="h-4 w-4 shrink-0 text-zinc-400" />
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] tracking-[0.18em] text-zinc-500 uppercase">
                      PHONE / WHATSAPP
                    </span>
                    <span className="block truncate text-sm font-medium text-zinc-200 hover:text-white">
                      {PEAKLOOP_CONTACT.phone}
                    </span>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PEAKLOOP_CONTACT.phone, "phone")}
                  aria-label="Copy phone number"
                  className="ml-2 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 text-zinc-400 transition-colors hover:border-white/40 hover:text-white"
                >
                  {copiedField === "phone" ? (
                    <Check className="h-3.5 w-3.5 text-[#4B7F65]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right Quick Brief Form */}
          <div className="lg:col-span-5">
            <form
              onSubmit={handleSubmit}
              className="space-y-4 rounded-2xl border border-white/10 bg-[#151518] p-6 md:p-8"
            >
              <div className="border-b border-white/10 pb-4">
                <span className="font-mono text-[10px] tracking-[0.2em] text-zinc-400 uppercase">
                  DIRECT BRIEF
                </span>
                <h3 className="mt-1 font-display text-xl font-bold text-white">
                  Send a Growth Brief
                </h3>
              </div>

              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-[10px] tracking-[0.16em] text-zinc-400 uppercase"
                >
                  Your Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="w-full rounded-lg border border-white/10 bg-[#0E0E10] px-4 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-zinc-400 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-brand"
                  className="mb-1.5 block font-mono text-[10px] tracking-[0.16em] text-zinc-400 uppercase"
                >
                  Channel / Brand URL
                </label>
                <input
                  id="contact-brand"
                  type="text"
                  value={brandUrl}
                  onChange={(e) => setBrandUrl(e.target.value)}
                  placeholder="https://instagram.com/yourhandle"
                  className="w-full rounded-lg border border-white/10 bg-[#0E0E10] px-4 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-zinc-400 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-goal"
                  className="mb-1.5 block font-mono text-[10px] tracking-[0.16em] text-zinc-400 uppercase"
                >
                  Primary Growth Goal *
                </label>
                <textarea
                  id="contact-goal"
                  rows={4}
                  required
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  placeholder="Tell us about your niche, current content cadence, and growth objective..."
                  className="w-full resize-none rounded-lg border border-white/10 bg-[#0E0E10] px-4 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-zinc-400 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 font-mono text-[11px] font-semibold tracking-[0.16em] text-white uppercase transition-all hover:bg-zinc-100 hover:text-zinc-950"
              >
                {submitted ? "Mail Client Opened ✓" : "Compose Email Brief"}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
