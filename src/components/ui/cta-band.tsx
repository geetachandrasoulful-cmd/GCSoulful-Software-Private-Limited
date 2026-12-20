import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

export function CtaBand({
  eyebrow = "Next step",
  title,
  description,
  primary,
  secondary,
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
  className?: string;
}) {
  return (
    <section className={cn("relative overflow-hidden bg-forest-900", className)}>
      <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-60" />
      <div className="pointer-events-none absolute -right-24 top-1/2 size-[30rem] -translate-y-1/2 rounded-full bg-gold-500/10 blur-3xl" />
      <Container className="relative py-16 sm:py-20 lg:py-24">
        <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <Eyebrow tone="dark">{eyebrow}</Eyebrow>
            <h2 className="mt-5 font-display text-[clamp(1.8rem,4vw,2.75rem)] leading-[1.08] font-semibold text-cream-50">
              {title}
            </h2>
            {description ? (
              <p className="mt-4 text-[15px] leading-relaxed text-cream-200/70">{description}</p>
            ) : null}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button href={primary.href} variant="gold" size="lg" arrow>
              {primary.label}
            </Button>
            {secondary ? (
              <Button href={secondary.href} variant="outline-light" size="lg">
                {secondary.label}
              </Button>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
