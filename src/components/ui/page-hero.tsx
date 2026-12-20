import { Container } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Eyebrow } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

export function PageHero({
  eyebrow,
  title,
  description,
  crumbs,
  actions,
  aside,
  meta,
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  crumbs: Array<{ label: string; href?: string }>;
  actions?: React.ReactNode;
  aside?: React.ReactNode;
  meta?: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("relative overflow-hidden bg-forest-900 text-cream-100", className)}>
      <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-70" />
      <div className="pointer-events-none absolute -right-32 -top-40 size-[34rem] rounded-full bg-gold-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-56 -left-32 size-[30rem] rounded-full bg-forest-500/20 blur-3xl" />
      <Container className="relative py-14 sm:py-16 lg:py-20">
        <Breadcrumbs items={crumbs} />
        <div
          className={cn(
            "mt-8 grid items-center gap-12",
            aside ? "lg:grid-cols-[1.15fr_0.85fr]" : "",
          )}
        >
          <div className="max-w-3xl">
            {eyebrow ? <Eyebrow tone="dark">{eyebrow}</Eyebrow> : null}
            <h1 className="mt-5 font-display text-[clamp(2.15rem,5vw,3.6rem)] leading-[1.04] font-semibold tracking-[-0.025em] text-cream-50">
              {title}
            </h1>
            {description ? (
              <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-cream-200/75 sm:text-[17px]">
                {description}
              </p>
            ) : null}
            {actions ? <div className="mt-8 flex flex-wrap items-center gap-3">{actions}</div> : null}
            {meta ? <div className="mt-8">{meta}</div> : null}
          </div>
          {aside ? <div className="relative">{aside}</div> : null}
        </div>
      </Container>
    </section>
  );
}
