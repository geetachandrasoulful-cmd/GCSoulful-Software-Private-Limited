import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "gold" | "secondary" | "ghost" | "light" | "outline-light";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary:
    "bg-forest-800 text-cream-50 hover:bg-forest-700 shadow-[0_1px_0_rgba(255,255,255,0.08)_inset,0_10px_24px_-12px_rgba(10,33,26,0.55)]",
  gold: "bg-gold-500 text-forest-950 hover:bg-gold-400",
  secondary:
    "border border-forest-800/20 bg-transparent text-forest-900 hover:border-forest-800/40 hover:bg-forest-800/[0.04]",
  ghost: "text-forest-900 hover:text-gold-600",
  light: "bg-cream-50 text-forest-900 hover:bg-white shadow-soft",
  "outline-light": "border border-white/25 text-cream-50 hover:border-white/50 hover:bg-white/10",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-[13px]",
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3.5 text-[15px]",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  arrow?: boolean;
  children: React.ReactNode;
};

export function Button({
  href,
  variant = "primary",
  size = "md",
  className,
  arrow = false,
  children,
  ...rest
}: CommonProps & {
  href: string;
} & Omit<React.ComponentProps<typeof Link>, "href" | "className" | "children">) {
  const isExternal = href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:");

  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors duration-200",
        variants[variant],
        sizes[size],
        className,
      )}
      {...(isExternal ? { target: href.startsWith("http") ? "_blank" : undefined, rel: "noreferrer" } : {})}
      {...rest}
    >
      <span>{children}</span>
      {arrow && (
        <ArrowUpRight
          className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          strokeWidth={2}
        />
      )}
    </Link>
  );
}

export function ButtonSubmit({
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: CommonProps & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60",
        variants[variant],
        sizes[size],
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
