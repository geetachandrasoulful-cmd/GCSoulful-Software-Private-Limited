import { notFound } from "next/navigation";
import { CircleCheck } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { services, getService } from "@/content/services";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { SectionHeading, Eyebrow } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { PhotoVisual } from "@/components/ui/photo";
import { servicePhotos } from "@/content/photos";
import { BrandTile } from "@/components/ui/brand-logo";
import { Reveal } from "@/components/ui/reveal";
import { CtaBand } from "@/components/ui/cta-band";
import { JsonLd } from "@/components/json-ld";
import { serviceSchema, breadcrumbSchema } from "@/lib/schema";
import { ProcessTimeline } from "@/components/home/process";
import { serviceBrands } from "@/content/brands";
import {
  CapabilityCards,
  RolesAndTech,
  Outcomes,
  FaqSection,
  RelatedServices,
} from "@/components/sections/blocks";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return buildMetadata({ title: "Service not found", description: "", path: "/services" });
  return buildMetadata({
    title: service.title,
    description: service.summary,
    path: `/services/${service.slug}`,
    keywords: [service.shortTitle, ...service.roles.slice(0, 8)],
  });
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  return (
    <>
      <JsonLd
        data={[
          serviceSchema(service),
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Services", href: "/services" },
            { name: service.shortTitle, href: `/services/${service.slug}` },
          ]),
        ]}
      />

      <PageHero
        eyebrow={`Service division ${service.number}`}
        title={service.title}
        description={service.summary}
        crumbs={[{ label: "Services", href: "/services" }, { label: service.shortTitle }]}
        actions={
          <>
            <Button href="/partner-with-us" variant="gold" size="lg" arrow>
              Discuss this capability
            </Button>
            <Button href="/contact" variant="outline-light" size="lg">
              Talk to a specialist
            </Button>
          </>
        }
        meta={
          <div className="flex flex-wrap gap-2">
            {service.bullets.slice(0, 4).map((bullet) => (
              <span
                key={bullet}
                className="rounded-full border border-white/15 px-3 py-1.5 text-[11.5px] text-cream-200/70"
              >
                {bullet}
              </span>
            ))}
          </div>
        }
        aside={
          <PhotoVisual
            src={servicePhotos[service.slug]?.src ?? "/images/developers.jpg"}
            alt={servicePhotos[service.slug]?.alt ?? service.title}
            className="aspect-[4/3.3] w-full"
          />
        }
      />

      {serviceBrands[service.slug] ? (
        <section className="border-b border-line bg-cream-100 py-10">
          <Container>
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="lg:max-w-xs">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-600">
                  Platforms in this practice
                </p>
                <p className="mt-2 text-[12.5px] leading-relaxed text-ink-soft">
                  Tools and platforms our {service.shortTitle.toLowerCase()} team works in day to day.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {serviceBrands[service.slug].map((slug) => (
                  <BrandTile key={slug} slug={slug} />
                ))}
              </div>
            </div>
          </Container>
        </section>
      ) : null}

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            <div>
              <Eyebrow>Overview</Eyebrow>
              <h2 className="mt-5 font-display text-[clamp(1.7rem,3.2vw,2.3rem)] leading-tight font-semibold text-forest-950">
                {service.tagline}
              </h2>
              <div className="mt-5 space-y-4">
                {service.overview.map((paragraph) => (
                  <p key={paragraph} className="text-[14.5px] leading-relaxed text-ink-soft">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <Reveal className="rounded-[1.5rem] border border-line bg-cream-50 p-6 sm:p-7">
              <h3 className="font-display text-[15px] font-semibold text-forest-950">At a glance</h3>
              <dl className="mt-5 space-y-4">
                {[
                  { term: "Capability areas", value: `${service.capabilities.length}` },
                  { term: "Roles available", value: `${service.roles.length}` },
                  { term: "Engagement models", value: "9" },
                  { term: "Typical first shortlist", value: "24–48h" },
                ].map((row) => (
                  <div key={row.term} className="flex items-center justify-between gap-4 border-b border-line pb-3 last:border-0 last:pb-0">
                    <dt className="text-[12.5px] text-ink-soft">{row.term}</dt>
                    <dd className="font-display text-[15px] font-semibold text-forest-950">{row.value}</dd>
                  </div>
                ))}
              </dl>
              <Button href="/partner-with-us" className="mt-6 w-full" arrow>
                Start a conversation
              </Button>
            </Reveal>
          </div>
        </Container>
      </section>

      <CapabilityCards
        eyebrow="What we do"
        title="Capabilities inside this division"
        description="Each capability can be engaged as a staffing requirement, a project or a managed service."
        items={service.capabilities}
      />

      {service.priorityRoles ? (
        <section className="bg-white py-20 sm:py-24">
          <Container>
            <SectionHeading
              eyebrow="Priority hiring"
              title="Where demand is strongest right now"
              description="Suggested business priorities, based on the roles clients ask us for most — not a market-share ranking."
            />
            <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {service.priorityRoles.map((role, index) => (
                <Reveal
                  key={role.title}
                  delay={(index % 4) * 50}
                  className="rounded-2xl border border-line bg-cream-50 p-5"
                >
                  <span className="font-display text-[11px] font-semibold tracking-[0.18em] text-gold-600">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2.5 font-display text-[14.5px] font-semibold text-forest-950">{role.title}</h3>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-ink-soft">{role.detail}</p>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      <RolesAndTech
        roles={service.roles}
        technologies={service.technologies}
        description="Profiles are screened against a written technical rubric before they reach your inbox."
      />

      <Outcomes items={service.outcomes} />

      <ProcessTimeline />

      <FaqSection items={service.faqs} />

      <RelatedServices currentSlug={service.slug} />

      <CtaBand
        eyebrow="Next step"
        title={`Need ${service.shortTitle.toLowerCase()} capability?`}
        description="Share the requirement and we will respond with a shortlist, a delivery plan, or a scoping call — whichever gets you further fastest."
        primary={{ label: "Send a requirement", href: "/partner-with-us" }}
        secondary={{ label: "See all services", href: "/services" }}
      />
    </>
  );
}
