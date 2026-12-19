"use client";

export function InfinityMark({
  className = "w-14 h-7",
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  const baseStroke =
    tone === "dark" ? "rgba(17,17,19,0.14)" : "rgba(255,255,255,0.16)";
  const traceStroke = tone === "dark" ? "#3F6251" : "#A1A1AA";

  return (
    <svg
      viewBox="0 0 200 90"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M58 45 C58 18, 18 18, 18 45 C18 72, 58 72, 100 45 C142 18, 182 18, 182 45 C182 72, 142 72, 100 45 Z"
        stroke={baseStroke}
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M58 45 C58 18, 18 18, 18 45 C18 72, 58 72, 100 45 C142 18, 182 18, 182 45 C182 72, 142 72, 100 45 Z"
        stroke={traceStroke}
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="animate-infinity-trace"
      />
    </svg>
  );
}
