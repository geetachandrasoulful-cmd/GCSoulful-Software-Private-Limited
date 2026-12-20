import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { PhotoVisual } from "@/components/ui/photo";
import { CtaBand } from "@/components/ui/cta-band";
import { InsightsList } from "@/components/insights/insights-list";
import { articles, formatDate } from "@/content/insights";

export const metadata = buildMetadata({
  title: "Insights",
  description:
    "Practical writing on AI engineering, workforce models, cloud, security and enterprise delivery from the GCSoulful engineering team.",
  path: "/insights",
});

export default function InsightsPage() {
  const featured = articles[0];

  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="What we are learning, in public."
        description="Practical writing on the delivery problems we run into — AI systems in production, workforce models that work, security that holds and integrations that survive upgrade cycles."
        crumbs={[{ label: "Insights" }]}
        actions={
          <>
            <Button href="#articles" variant="gold" size="lg" arrow>
              Read the latest
            </Button>
            <Button href="/contact" variant="outline-light" size="lg">
              Suggest a topic
            </Button>
          </>
        }
        aside={
          <PhotoVisual
            src="/images/dashboard.jpg"
            alt="Analytics dashboard with live performance charts on a laptop screen"
            className="aspect-[4/3.3] w-full"
          />
        }
      />

      <section className="bg-cream-50 py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Featured"
            title="Start here."
            description="The piece we would send to a client who asked what we actually think about."
          />
          <Link
            href={`/insights/${featured.slug}`}
            className="group mt-10 grid overflow-hidden rounded-[1.75rem] border border-line bg-white transition-all duration-300 hover:border-gold-300 hover:shadow-lift lg:grid-cols-[1.1fr_0.9fr]"
          >
            <div className="relative overflow-hidden bg-forest-900 p-8 text-cream-100 sm:p-10">
              <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-50" />
              <div className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-gold-500/10 blur-2xl" />
              <div className="relative flex h-full flex-col">
                <span className="inline-flex w-fit rounded-full border border-gold-500/30 bg-forest-950/40 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-gold-400">
                  {featured.category}
                </span>
                <h2 className="mt-5 max-w-lg font-display text-[clamp(1.5rem,3vw,2.15rem)] leading-tight font-semibold text-cream-50">
                  {featured.title}
                </h2>
                <p className="mt-4 max-w-lg flex-1 text-[13.5px] leading-relaxed text-cream-200/70">
                  {featured.excerpt}
                </p>
                <div className="mt-8 flex items-center justify-between gap-4 text-[11.5px] text-cream-200/50">
                  <span>{formatDate(featured.date)}</span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="size-3" /> {featured.readingTime}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-center gap-6 p-8 sm:p-10">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-600">Why it matters</p>
              <p className="text-[14px] leading-relaxed text-ink-soft">{featured.excerpt}</p>
              <div className="flex items-center justify-between border-t border-line pt-5">
                <span className="text-[12px] font-semibold text-forest-800">Read the article</span>
                <span className="grid size-10 place-items-center rounded-full bg-forest-800 text-gold-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="size-4" />
                </span>
              </div>
            </div>
          </Link>
        </Container>
      </section>

      <section id="articles" className="scroll-mt-24 bg-white py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="All articles"
            title={`${articles.length} pieces and counting.`}
            description="Filter by practice area or search for a topic. No newsletter gate — read everything."
          />
          <div className="mt-10">
            <InsightsList />
          </div>
        </Container>
      </section>

      <CtaBand
        eyebrow="Work with the authors"
        title="Reading is useful. Shipping is better."
        description="If something here maps to a problem you are facing, tell us. We are happy to talk through the approach before you commit to anything."
        primary={{ label: "Talk to our team", href: "/contact" }}
        secondary={{ label: "Explore services", href: "/services" }}
      />
    </>
  );
}
