import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { BrandLogo, BrandMarquee } from "@/components/ui/brand-logo";
import { Icon } from "@/components/icons";
import { brandGroups, featuredBrandSlugs } from "@/content/brands";
import { techDomains } from "@/content/technologies";

export function TechEcosystem() {
  return (
    <section className="relative overflow-hidden bg-forest-950 py-20 sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-40" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-[60rem] -translate-x-1/2 rounded-full bg-gold-500/[0.07] blur-3xl" />
      <Container className="relative">
        <SectionHeading
          tone="dark"
          eyebrow="Technology ecosystem"
          title="The platforms we actually build on."
          description="No badge without the capability behind it. These are the stacks our engineers work in every week, across AI, cloud, data, security and enterprise platforms."
          action={
            <Button href="/technology" variant="outline-light" arrow>
              View full stack
            </Button>
          }
        />

        <div className="mt-12">
          <BrandMarquee slugs={featuredBrandSlugs} rows={2} tone="dark" />
        </div>

        <p className="mt-5 text-[11px] leading-relaxed text-cream-200/35">
          Logos identify tools and platforms our teams work with. They do not imply partnership, reseller status,
          certification or endorsement.
        </p>

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {techDomains.slice(0, 4).map((domain, index) => {
            const group = brandGroups.find((item) => item.id === domain.id);
            const logos = group?.slugs.slice(0, 5) ?? [];
            return (
              <Reveal
                key={domain.id}
                delay={index * 60}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-white/20 hover:bg-white/[0.05]"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="grid size-9 place-items-center rounded-lg bg-forest-800 text-gold-400">
                    <Icon name={domain.icon} className="size-[18px]" />
                  </span>
                  <div className="flex items-center gap-2 text-cream-200/45">
                    {logos.map((slug) => (
                      <BrandLogo key={slug} slug={slug} className="size-4" />
                    ))}
                  </div>
                </div>
                <h3 className="mt-3.5 font-display text-[14px] font-semibold text-cream-50">{domain.name}</h3>
                <p className="mt-1 text-[11.5px] leading-relaxed text-cream-200/50">
                  {domain.items.slice(0, 4).join(" · ")}
                </p>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
