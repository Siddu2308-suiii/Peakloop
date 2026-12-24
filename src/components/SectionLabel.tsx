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
    <p
      className={`font-sans text-[11px] font-medium leading-none tracking-[0.22em] uppercase antialiased ${
        isDark ? "text-zinc-400" : "text-[#52525B]"
      } ${className}`}
    >
      {label}
    </p>
  );
}
