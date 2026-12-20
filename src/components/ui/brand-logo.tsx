import type { CSSProperties } from "react";
import { getBrand, resolveBrand, type BrandIcon } from "@/content/brands";
import { cn } from "@/lib/utils";

function paths(icon: BrandIcon) {
  return icon.paths.map((path, index) => (
    <path
      key={index}
      d={path.d}
      fillRule={path.fillRule as "nonzero" | "evenodd" | "inherit" | undefined}
      clipRule={path.clipRule as "nonzero" | "evenodd" | "inherit" | undefined}
    />
  ));
}

export function BrandLogo({
  slug,
  name,
  className,
  colored = false,
}: {
  slug: string;
  name?: string;
  className?: string;
  colored?: boolean;
}) {
  const icon = getBrand(slug);
  if (!icon) return null;
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      role="img"
      aria-label={name ?? icon.title}
      className={cn("shrink-0", className)}
      style={colored ? { color: `#${icon.hex}` } : undefined}
    >
      <title>{name ?? icon.title}</title>
      {paths(icon)}
    </svg>
  );
}

export function BrandTile({
  slug,
  tone = "light",
  className,
}: {
  slug: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  const icon = getBrand(slug);
  if (!icon) return null;
  const blackish = ["000000", "181717", "0D1117"].includes(icon.hex.toUpperCase());
  return (
    <div
      className={cn(
        "group flex items-center gap-3 rounded-xl border px-3.5 py-3 transition-all duration-300",
        tone === "dark"
          ? "border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.06]"
          : "border-line bg-white hover:-translate-y-0.5 hover:border-gold-300 hover:shadow-soft",
        className,
      )}
      style={{ "--brand": `#${icon.hex}` } as CSSProperties}
    >
      <BrandLogo
        slug={slug}
        className={cn(
          "size-5 transition-colors duration-300 sm:size-[22px]",
          tone === "dark" && blackish ? "text-cream-50" : "text-[var(--brand)]",
        )}
      />
      <span
        className={cn(
          "text-[12px] font-medium leading-tight",
          tone === "dark" ? "text-cream-100/80" : "text-forest-950",
        )}
      >
        {icon.title}
      </span>
    </div>
  );
}

export function BrandGrid({
  slugs,
  tone = "light",
  className,
  columns = "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4",
}: {
  slugs: string[];
  tone?: "light" | "dark";
  className?: string;
  columns?: string;
}) {
  return (
    <div className={cn("grid gap-2.5", columns, className)}>
      {slugs.map((slug) => (
        <BrandTile key={slug} slug={slug} tone={tone} />
      ))}
    </div>
  );
}

/** A technology name that becomes a logo chip when we have a mark for it. */
export function TechChip({
  name,
  tone = "light",
  className,
}: {
  name: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  const icon = resolveBrand(name);
  if (!icon) {
    return (
      <span
        className={cn(
          "flex items-center justify-center rounded-xl border px-3 py-2.5 text-center text-[11.5px] font-medium",
          tone === "dark"
            ? "border-white/10 bg-white/[0.03] text-cream-200/70"
            : "border-line bg-white text-forest-800",
          className,
        )}
      >
        {name}
      </span>
    );
  }

  const blackish = ["000000", "181717", "0D1117"].includes(icon.hex.toUpperCase());
  return (
    <span
      className={cn(
        "group flex items-center gap-2 rounded-xl border px-3 py-2.5 transition-colors",
        tone === "dark"
          ? "border-white/10 bg-white/[0.03] text-cream-200/80 hover:border-white/25"
          : "border-line bg-white text-forest-900 hover:border-gold-300",
        className,
      )}
      style={{ "--brand": `#${icon.hex}` } as CSSProperties}
    >
      <BrandLogo
        slug={icon.slug}
        className={cn(
          "size-[18px] transition-colors",
          tone === "dark" && blackish ? "text-cream-50" : "text-[var(--brand)]",
        )}
      />
      <span className="text-[11.5px] font-medium leading-tight">{name}</span>
    </span>
  );
}

function splitRows(slugs: string[], rows: number) {
  const result: string[][] = Array.from({ length: rows }, () => []);
  slugs.forEach((slug, index) => result[index % rows].push(slug));
  return result;
}

export function BrandMarquee({
  slugs,
  rows = 2,
  tone = "dark",
  className,
}: {
  slugs: string[];
  rows?: number;
  tone?: "light" | "dark";
  className?: string;
}) {
  const isDark = tone === "dark";
  return (
    <div className={cn("space-y-1.5", className)}>
      {splitRows(slugs, rows).map((row, rowIndex) => (
        <div key={rowIndex} className="mask-fade-x overflow-hidden py-1">
          <div
            className={cn(
              "flex w-max animate-marquee gap-2.5",
              rowIndex % 2 === 1 && "[animation-direction:reverse]",
            )}
            style={{ animationDuration: `${44 + rowIndex * 12}s` }}
          >
            {[...row, ...row].map((slug, index) => {
              const icon = getBrand(slug);
              if (!icon) return null;
              const blackish = ["000000", "181717", "0D1117"].includes(icon.hex.toUpperCase());
              return (
                <span
                  key={`${slug}-${index}`}
                  className={cn(
                    "group flex items-center gap-2.5 whitespace-nowrap rounded-full border px-5 py-2.5 transition-colors",
                    isDark
                      ? "border-white/10 bg-white/[0.035] hover:border-white/25 hover:bg-white/[0.06]"
                      : "border-line bg-white hover:border-gold-300",
                  )}
                  style={{ "--brand": `#${icon.hex}` } as CSSProperties}
                >
                  <BrandLogo
                    slug={slug}
                    className={cn(
                      "size-5 transition-colors duration-300",
                      isDark && blackish ? "text-cream-50" : "text-[var(--brand)]",
                    )}
                  />
                  <span
                    className={cn(
                      "text-[12px] font-medium",
                      isDark ? "text-cream-200/75" : "text-forest-900",
                    )}
                  >
                    {icon.title}
                  </span>
                </span>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
