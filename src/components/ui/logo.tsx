import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { site } from "@/content/site";

// The company's main logo picture (gold intertwined "GC" on black).
// Master file: public/brand/main-logo.jpeg; this is its tightly-cropped
// derivative so the monogram stays legible at header/favicon sizes.
export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "relative block size-10 shrink-0 overflow-hidden rounded-[13px] bg-black shadow-[inset_0_0_0_1px_rgba(200,162,74,0.35),0_4px_14px_-6px_rgba(0,0,0,0.7)]",
        className,
      )}
    >
      <Image
        src="/brand/gcsoulful-logo.jpg"
        alt=""
        fill
        sizes="40px"
        className="object-cover"
        aria-hidden="true"
      />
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
