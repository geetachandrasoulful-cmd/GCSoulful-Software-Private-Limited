import Link from "next/link";
import { cn } from "@/lib/utils";
import { site } from "@/content/site";

// Intertwined "GC" monogram in gold on black — redrawn to match the
// company's LinkedIn logo/cover (gold GC on black, "Excellence with Passion").
// Geometry adapted from the GC mark in company_temp_web/assets/gc-icon.svg.
export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "relative grid size-10 place-items-center overflow-hidden rounded-[13px] bg-[#050505] shadow-[inset_0_0_0_1px_rgba(200,162,74,0.45),0_4px_14px_-6px_rgba(0,0,0,0.7)]",
        className,
      )}
    >
      <svg viewBox="0 0 64 64" className="size-8" aria-hidden="true">
        <defs>
          <linearGradient id="lm-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#F5D67A" />
            <stop offset="0.55" stopColor="#C8A24A" />
            <stop offset="1" stopColor="#9C7A2E" />
          </linearGradient>
        </defs>
        <g fill="none" stroke="url(#lm-gold)" strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M28.5 23.5a10.5 10.5 0 1 0 1.2 15.2V32H20" />
          <path d="M51.5 23.5a10.5 10.5 0 1 0 0 17" />
        </g>
      </svg>
    </span>
  );
}

export function Logo({
  onDark = false,
  className,
  showTagline = true,
}: {
  onDark?: boolean;
  className?: string;
  showTagline?: boolean;
}) {
  return (
    <Link href="/" aria-label="GCSoulful — home" className={cn("group inline-flex items-center gap-3", className)}>
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[1.08rem] font-bold tracking-[-0.02em]",
            onDark ? "text-cream-50" : "text-forest-950",
          )}
        >
          GC<span className="text-gold-500">Soulful</span>
        </span>
        {showTagline ? (
          <span
            className={cn(
              "mt-1 text-[9px] font-medium uppercase tracking-[0.19em]",
              onDark ? "text-cream-200/60" : "text-ink-soft/70",
            )}
          >
            {site.tagline}
          </span>
        ) : null}
      </span>
    </Link>
  );
}
