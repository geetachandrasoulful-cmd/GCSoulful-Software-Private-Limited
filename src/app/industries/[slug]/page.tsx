import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { industries, getIndustry } from "@/content/industries";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { SectionHeading, Eyebrow } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { PhotoVisual } from "@/components/ui/photo";
import { industryPhotos } from "@/content/photos";
import { Reveal } from "@/components/ui/reveal";
import { CtaBand } from "@/components/ui/cta-band";
import { JsonLd } from "@/components/json-ld";
import { industrySchema, breadcrumbSchema } from "@/lib/schema";
import { CapabilityCards, RolesAndTech, RelatedIndustries } from "@/components/sections/blocks";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return industries.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) return buildMetadata({ title: "Industry not found", description: "", path: "/industries" });
  return buildMetadata({
    title: `${industry.shortTitle} Technology Services`,
    description: industry.summary,
    path: `/industries/${industry.slug}`,
    keywords: [industry.shortTitle, "technology staffing", "IT services"],
  });
}

export default async function IndustryDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) notFound();

  return (
    <>
      <JsonLd
        data={[
          industrySchema(industry),
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Industries", href: "/industries" },
            { name: industry.shortTitle, href: `/industries/${industry.slug}` },
          ]),
        ]}
      />

      <PageHero
        eyebrow={`Industry ${industry.number}`}
        title={industry.title}
        description={industry.summary}
        crumbs={[{ label: "Industries", href: "/industries" }, { label: industry.shortTitle }]}
        actions={
          <>
            <Button href="/partner-with-us" variant="gold" size="lg" arrow>
              Discuss your requirement
            </Button>
            <Button href="/contact" variant="outline-light" size="lg">
              Talk to a specialist
            </Button>
          </>
        }
        aside={
          <PhotoVisual
            src={industryPhotos[industry.slug]?.src ?? "/images/manufacturing.jpg"}
            alt={industryPhotos[industry.slug]?.alt ?? industry.title}
            className="aspect-[4/3.3] w-full"
          />
        }
      />

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            <div>
              <Eyebrow>Overview</Eyebrow>
              <h2 className="mt-5 font-display text-[clamp(1.7rem,3.2vw,2.3rem)] leading-tight font-semibold text-forest-950">
                {industry.tagline}
              </h2>
              <div className="mt-5 space-y-4">
                {industry.overview.map((paragraph) => (
                  <p key={paragraph} className="text-[14.5px] leading-relaxed text-ink-soft">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
            <div className="rounded-[1.5rem] border border-line bg-cream-50 p-6 sm:p-7">
              <h3 className="font-display text-[15px] font-semibold text-forest-950">Where we usually start</h3>
              <ul className="mt-4 space-y-3">
                {industry.solutions.map((solution) => (
                  <li key={solution.title} className="flex items-start gap-3 text-[12.5px] text-ink-soft">
                    <span className="mt-1 size-1.5 shrink-0 rounded-full bg-gold-500" />
                    {solution.title}
                  </li>
                ))}
              </ul>
              <Button href="/partner-with-us" className="mt-6 w-full" arrow>
                Start a conversation
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <CapabilityCards
        eyebrow="Challenges"
        title="What tends to go wrong"
        description="The problems we hear most often in this sector, stated plainly."
        items={industry.challenges}
      />

      <CapabilityCards
        eyebrow="Solutions"
        tone="dark"
        title="How we address them"
        description="Combinations of people, engineering and managed delivery — scoped to the constraint that matters most."
        items={industry.solutions}
      />

      <RolesAndTech
        roles={industry.roles}
        technologies={industry.platforms}
        title="Roles and platforms for this sector"
        techTitle="Relevant platforms"
        description="Typical profiles we deploy into this industry, alongside the platforms they work in."
      />

      <section className="bg-cream-50 py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Example use cases"
            title="What delivery looks like in practice"
            description="Illustrative patterns drawn from how these problems are typically solved — not client case studies."
          />
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {industry.useCases.map((useCase, index) => (
              <Reveal
                key={useCase.title}
                delay={index * 60}
                className="flex h-full flex-col rounded-2xl border border-line bg-white p-6"
              >
                <span className="font-display text-[11px] font-semibold tracking-[0.18em] text-gold-600">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-display text-[15px] font-semibold text-forest-950">{useCase.title}</h3>
                <p className="mt-2 flex-1 text-[13px] leading-relaxed text-ink-soft">{useCase.description}</p>
                <ArrowRight className="mt-5 size-4 text-forest-700" />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <RelatedIndustries currentSlug={industry.slug} />

      <CtaBand
        eyebrow="Next step"
        title={`Need ${industry.shortTitle.toLowerCase()} capability?`}
        description="Share the requirement and we will respond with a shortlist, a delivery plan, or a scoping call."
        primary={{ label: "Send a requirement", href: "/partner-with-us" }}
        secondary={{ label: "See all industries", href: "/industries" }}
      />
    </>
  );
}
