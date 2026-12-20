import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { PhotoVisual } from "@/components/ui/photo";
import { industryPhotos } from "@/content/photos";
import { CtaBand } from "@/components/ui/cta-band";
import { Icon } from "@/components/icons";
import { industries } from "@/content/industries";

export const metadata = buildMetadata({
  title: "Industries",
  description:
    "Technology staffing and delivery for banking, healthcare, retail, manufacturing, telecommunications, software, logistics and energy.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Sector-aware teams, not generic developers."
        description="Regulation, data models and operational rhythm differ by industry. We staff and deliver with that context already in the room, so the first month is not spent learning the domain."
        crumbs={[{ label: "Industries" }]}
        actions={
          <>
            <Button href="/partner-with-us" variant="gold" size="lg" arrow>
              Discuss your sector
            </Button>
            <Button href="/services" variant="outline-light" size="lg">
              Explore services
            </Button>
          </>
        }
        meta={
          <div className="flex flex-wrap gap-2">
            {industries.map((industry) => (
              <span
                key={industry.slug}
                className="rounded-full border border-white/15 px-3 py-1.5 text-[11.5px] text-cream-200/70"
              >
                {industry.shortTitle}
              </span>
            ))}
          </div>
        }
        aside={
          <PhotoVisual
            src="/images/manufacturing.jpg"
            alt="Engineer using a laptop on a modern factory production line"
            className="aspect-[4/3.3] w-full"
          />
        }
      />

      <section className="bg-cream-50 py-20 sm:py-24 lg:py-28">
        <Container>
          <SectionHeading
            eyebrow="Eight sectors"
            title="Where our teams do their best work."
            description="These are markets we target deliberately — not claims of existing delivery in every one. Where we have not yet delivered in a sector, we say so before contracting."
          />

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((industry, index) => (
              <Reveal key={industry.slug} delay={(index % 4) * 50}>
                <Link
                  href={`/industries/${industry.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-300 hover:shadow-soft"
                >
                  <PhotoVisual
                    src={industryPhotos[industry.slug]?.src ?? "/images/manufacturing.jpg"}
                    alt={industryPhotos[industry.slug]?.alt ?? industry.title}
                    className="aspect-[16/8] w-full shrink-0 rounded-none ring-0"
                  />
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-start justify-between">
                      <span className="grid size-11 place-items-center rounded-xl bg-forest-800/[0.06] text-forest-700 transition-colors group-hover:bg-forest-800 group-hover:text-gold-400">
                        <Icon name={industry.icon} className="size-5" />
                      </span>
                      <span className="font-display text-[11px] font-semibold tracking-[0.16em] text-ink-soft/40">
                        {industry.number}
                      </span>
                    </div>
                    <h2 className="mt-4 font-display text-[15px] font-semibold leading-snug text-forest-950">
                      {industry.shortTitle}
                    </h2>
                    <p className="mt-2 flex-1 text-[12px] leading-relaxed text-ink-soft">{industry.tagline}</p>
                    <div className="mt-5 flex items-center justify-between border-t border-line pt-3.5 text-[11.5px] text-ink-soft/70">
                      <span>Sector detail</span>
                      <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="grid items-center gap-10 rounded-[1.75rem] border border-line bg-cream-50 p-8 sm:p-12 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <SectionHeading
                eyebrow="Cross-industry"
                title="The same engineering standards, applied to your context."
                description="Whichever sector you operate in, the fundamentals do not change: screened people, documented architecture, tested releases and a named lead who answers the phone."
              />
            </div>
            <div className="flex flex-col gap-3">
              <Button href="/services" size="lg" arrow>
                Explore capabilities
              </Button>
              <Button href="/workforce-solutions" variant="secondary" size="lg">
                Workforce solutions
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <CtaBand
        eyebrow="Sector enquiry"
        title="Tell us what your industry makes difficult."
        description="We will tell you honestly whether we have the capability and the people to help — and what it would take."
        primary={{ label: "Talk to us", href: "/contact" }}
        secondary={{ label: "See all services", href: "/services" }}
      />
    </>
  );
}
