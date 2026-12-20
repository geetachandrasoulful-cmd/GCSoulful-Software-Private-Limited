import { cn } from "@/lib/utils";

export function Eyebrow({
  children,
  tone = "light",
  className,
}: {
  children: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <span className="h-px w-7 bg-gold-500" />
      <span
        className={cn(
          "text-[11px] font-semibold uppercase tracking-[0.2em]",
          tone === "dark" ? "text-gold-400" : "text-gold-600",
        )}
      >
        {children}
      </span>
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  action,
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  action?: React.ReactNode;
  className?: string;
}) {
  const isCenter = align === "center";
  return (
    <div
      className={cn(
        "flex flex-col gap-6",
        isCenter
          ? "items-center text-center"
          : "md:flex-row md:items-end md:justify-between md:gap-10",
        className,
      )}
    >
      <div className={cn("max-w-2xl", isCenter && "mx-auto")}>
        {eyebrow ? <Eyebrow tone={tone} className={cn(isCenter && "justify-center")}>{eyebrow}</Eyebrow> : null}
        <h2
          className={cn(
            "mt-5 font-display text-[clamp(1.85rem,4vw,2.9rem)] leading-[1.08] font-semibold tracking-[-0.02em]",
            tone === "dark" ? "text-cream-50" : "text-forest-950",
          )}
        >
          {title}
        </h2>
        {description ? (
          <p
            className={cn(
              "mt-5 text-[15px] leading-relaxed sm:text-base",
              tone === "dark" ? "text-cream-200/75" : "text-ink-soft",
            )}
          >
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
