"use client";

interface SectionLabelProps {
  label: string;
  tone?: "dark" | "light";
  className?: string;
}

export function SectionLabel({
  label,
  tone = "dark",
  className = "",
}: SectionLabelProps) {
  const isDark = tone === "dark";

  return (
    <div className={className}>
      <span
        className={`inline-flex items-center gap-2.5 rounded-none border border-l-2 px-3 py-1.5 font-sans text-[11px] font-bold leading-none tracking-[0.14em] uppercase ${
          isDark
            ? "border-white/15 border-l-[#8CC5A8] bg-white/[0.03] text-zinc-200"
            : "border-black/15 border-l-[#4B7F65] bg-black/[0.03] text-[#111113]"
        }`}
      >
        <span
          aria-hidden="true"
          className={`h-1.5 w-1.5 shrink-0 rounded-none ${
            isDark ? "bg-[#8CC5A8]" : "bg-[#111113]"
          }`}
        />
        <span>{label}</span>
      </span>
    </div>
  );
}
