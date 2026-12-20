import Link from "next/link";
import { ArrowUpRight, CircleCheck } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Accordion, type AccordionItem } from "@/components/ui/accordion";
import { TechChip } from "@/components/ui/brand-logo";
import { services } from "@/content/services";
import { industries } from "@/content/industries";
import { Icon } from "@/components/icons";
import { cn } from "@/lib/utils";

export function CapabilityCards({
  eyebrow,
  title,
  description,
  items,
  tone = "light",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  items: Array<{ title: string; description: string }>;
  tone?: "light" | "dark";
}) {
  const isDark = tone === "dark";
  return (
    <section className={isDark ? "relative bg-forest-900 py-20 sm:py-24" : "relative bg-white py-20 sm:py-24"}>
      {isDark ? <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-40" /> : null}
      <Container className="relative">
        <SectionHeading tone={tone} eyebrow={eyebrow} title={title} description={description} />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
            <Reveal
              key={item.title}
              delay={(index % 3) * 60}
              className={cn(
                "rounded-2xl border p-6 transition-colors",
                isDark
                  ? "border-white/10 bg-white/[0.03] hover:border-gold-500/30"
                  : "border-line bg-cream-50 hover:border-gold-300 hover:bg-white",
              )}
            >
              <span className={cn("font-display text-[11px] font-semibold tracking-[0.18em]", isDark ? "text-gold-400" : "text-gold-600")}>
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className={cn("mt-3 font-display text-[16px] font-semibold", isDark ? "text-cream-50" : "text-forest-950")}>
                {item.title}
              </h3>
              <p className={cn("mt-2 text-[13px] leading-relaxed", isDark ? "text-cream-200/60" : "text-ink-soft")}>
                {item.description}
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function RolesAndTech({
  roles,
  technologies,
  title = "Roles we deploy",
  techTitle = "Platforms and tools",
  description,
}: {
  roles: string[];
  technologies: string[];
  title?: string;
  techTitle?: string;
  description?: string;
}) {
  return (
    <section className="bg-cream-50 py-20 sm:py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <SectionHeading eyebrow="Workforce" title={title} description={description} />
            <ul className="mt-8 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {roles.map((role) => (
                <li key={role} className="flex items-start gap-2.5 text-[13.5px] text-ink-soft">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-gold-500" />
                  {role}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-line bg-white p-7">
            <h3 className="font-display text-[15px] font-semibold text-forest-950">{techTitle}</h3>
            <p className="mt-1.5 text-[12.5px] text-ink-soft">
              Technology names are used to describe capability, not to imply vendor partnership.
            </p>
            <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {technologies.map((tech) => (
                <TechChip key={tech} name={tech} />
              ))}
            </div>
            <Link
              href="/technology"
              className="group mt-7 inline-flex items-center gap-2 text-[12.5px] font-semibold text-forest-800 transition-colors hover:text-gold-600"
            >
              View the full technology stack
              <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function Outcomes({ items, title = "What you can expect" }: { items: string[]; title?: string }) {
  return (
    <section className="bg-white py-20 sm:py-24">
      <Container>
        <SectionHeading eyebrow="Outcomes" title={title} />
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {items.map((item, index) => (
            <Reveal
              key={item}
              delay={index * 60}
              className="flex gap-4 rounded-2xl border border-line bg-cream-50 p-6"
            >
              <CircleCheck className="mt-0.5 size-5 shrink-0 text-forest-600" strokeWidth={1.8} />
              <p className="text-[13.5px] leading-relaxed text-ink-soft">{item}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function FaqSection({ items, title = "Questions we get asked" }: { items: AccordionItem[]; title?: string }) {
  return (
    <section className="bg-cream-100 py-20 sm:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading eyebrow="FAQ" title={title} description="If your question is not here, ask it directly — we answer within one business day." />
          <Accordion items={items} />
        </div>
      </Container>
    </section>
  );
}

export function RelatedServices({ currentSlug }: { currentSlug: string }) {
  const related = services.filter((service) => service.slug !== currentSlug).slice(0, 3);
  return (
    <section className="bg-cream-50 py-16 sm:py-20">
      <Container>
        <div className="flex items-end justify-between gap-6">
          <h2 className="font-display text-[1.5rem] font-semibold text-forest-950">Explore related capabilities</h2>
          <Link
            href="/services"
            className="hidden text-[12.5px] font-semibold text-forest-800 transition-colors hover:text-gold-600 sm:inline"
          >
            All services
          </Link>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {related.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group rounded-2xl border border-line bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-gold-300 hover:shadow-soft"
            >
              <span className="grid size-9 place-items-center rounded-lg bg-forest-800/[0.06] text-forest-700 transition-colors group-hover:bg-forest-800 group-hover:text-gold-400">
                <Icon name={service.icon} className="size-[18px]" />
              </span>
              <h3 className="mt-3.5 font-display text-[14px] font-semibold text-forest-950">{service.shortTitle}</h3>
              <p className="mt-1.5 text-[12px] leading-relaxed text-ink-soft">{service.tagline}</p>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function RelatedIndustries({ currentSlug }: { currentSlug: string }) {
  const related = industries.filter((industry) => industry.slug !== currentSlug).slice(0, 4);
  return (
    <section className="bg-white py-16 sm:py-20">
      <Container>
        <div className="flex items-end justify-between gap-6">
          <h2 className="font-display text-[1.5rem] font-semibold text-forest-950">Other industries we serve</h2>
          <Link
            href="/industries"
            className="hidden text-[12.5px] font-semibold text-forest-800 transition-colors hover:text-gold-600 sm:inline"
          >
            All industries
          </Link>
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((industry) => (
            <Link
              key={industry.slug}
              href={`/industries/${industry.slug}`}
              className="group flex items-center justify-between gap-3 rounded-xl border border-line bg-cream-50 px-4 py-3.5 transition-colors hover:border-gold-300 hover:bg-white"
            >
              <span className="flex items-center gap-2.5 text-[12.5px] font-medium text-forest-900">
                <Icon name={industry.icon} className="size-4 text-forest-700" />
                {industry.shortTitle}
              </span>
              <ArrowUpRight className="size-3.5 text-ink-soft/50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
