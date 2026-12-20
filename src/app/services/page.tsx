import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { PhotoVisual } from "@/components/ui/photo";
import { servicePhotos } from "@/content/photos";
import { Reveal } from "@/components/ui/reveal";
import { CtaBand } from "@/components/ui/cta-band";
import { EngagementModels } from "@/components/home/engagement";
import { ProcessTimeline } from "@/components/home/process";
import { services } from "@/content/services";

export const metadata = buildMetadata({
  title: "Services",
  description:
    "Six service divisions: IT staffing and workforce, software engineering, AI and generative AI, cybersecurity, cloud and data, and enterprise integration.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Capabilities that cover the whole build."
        description="Some clients need people. Some need a delivered outcome. Most need both at different points. Our six divisions are designed to be engaged together or separately."
        crumbs={[{ label: "Services" }]}
        actions={
          <>
            <Button href="/partner-with-us" variant="gold" size="lg" arrow>
              Discuss a requirement
            </Button>
            <Button href="/workforce-solutions" variant="outline-light" size="lg">
              Workforce solutions
            </Button>
          </>
        }
        meta={
          <div className="flex flex-wrap gap-2">
            {services.map((service) => (
              <span
                key={service.slug}
                className="rounded-full border border-white/15 px-3 py-1.5 text-[11.5px] text-cream-200/70"
              >
                {service.shortTitle}
              </span>
            ))}
          </div>
        }
        aside={
          <PhotoVisual
            src="/images/agile.jpg"
            alt="Service team reviewing delivery plans on an agile board"
            className="aspect-[4/3.3] w-full"
          />
        }
      />

      <section className="bg-cream-50 py-20 sm:py-24 lg:py-28">
        <Container>
          <SectionHeading
            eyebrow="Service divisions"
            title="Choose the entry point that matches the problem."
            description="Each division has its own delivery model, screening standard and commercial shape. Click through for capabilities, roles and engagement options."
          />

          <div className="mt-14 grid gap-5 lg:grid-cols-2">
            {services.map((service, index) => (
              <Reveal key={service.slug} delay={(index % 2) * 80}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-line bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-300 hover:shadow-lift"
                >
                  <PhotoVisual
                    src={servicePhotos[service.slug]?.src ?? "/images/developers.jpg"}
                    alt={servicePhotos[service.slug]?.alt ?? service.title}
                    className="aspect-[16/8] w-full rounded-none ring-0"
                  />
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div className="flex items-center gap-3">
                      <span className="font-display text-[11px] font-semibold tracking-[0.18em] text-gold-600">
                        {service.number}
                      </span>
                      <span className="h-px w-8 bg-gold-500/40" />
                      <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-soft/60">
                        Division
                      </span>
                    </div>
                    <h2 className="mt-3 font-display text-[1.3rem] font-semibold leading-snug text-forest-950">
                      {service.title}
                    </h2>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-ink-soft">{service.summary}</p>

                    <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                      {service.bullets.slice(0, 4).map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2 text-[12px] text-ink-soft">
                          <Check className="mt-0.5 size-3.5 shrink-0 text-forest-600" strokeWidth={2.4} />
                          {bullet}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto flex items-center justify-between border-t border-line pt-4 mt-5">
                      <span className="text-[12px] font-semibold text-forest-800">Explore this capability</span>
                      <ArrowUpRight className="size-4 text-forest-700 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <EngagementModels />
      <ProcessTimeline />

      <CtaBand
        eyebrow="Not sure where to start?"
        title="Describe the problem, not the job title."
        description="Tell us what needs to change and we will recommend the capability, the engagement model and the sequence."
        primary={{ label: "Book a scoping call", href: "/contact" }}
        secondary={{ label: "See workforce solutions", href: "/workforce-solutions" }}
      />
    </>
  );
}
