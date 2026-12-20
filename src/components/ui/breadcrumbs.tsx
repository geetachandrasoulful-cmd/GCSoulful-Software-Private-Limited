import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function Breadcrumbs({
  items,
  tone = "dark",
}: {
  items: Array<{ label: string; href?: string }>;
  tone?: "dark" | "light";
}) {
  return (
    <nav aria-label="Breadcrumb">
      <ol
        className={cn(
          "flex flex-wrap items-center gap-1.5 text-[12px]",
          tone === "dark" ? "text-cream-200/60" : "text-ink-soft",
        )}
      >
        <li>
          <Link href="/" className={cn("transition-colors", tone === "dark" ? "hover:text-gold-400" : "hover:text-forest-800")}>
            Home
          </Link>
        </li>
        {items.map((item) => (
          <li key={item.label} className="flex items-center gap-1.5">
            <ChevronRight className="size-3 opacity-50" />
            {item.href ? (
              <Link
                href={item.href}
                className={cn("transition-colors", tone === "dark" ? "hover:text-gold-400" : "hover:text-forest-800")}
              >
                {item.label}
              </Link>
            ) : (
              <span className={tone === "dark" ? "text-cream-100" : "text-forest-900"} aria-current="page">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
