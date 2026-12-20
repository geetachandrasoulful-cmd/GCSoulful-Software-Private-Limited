import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { ArticleCover } from "@/components/insights/article-cover";
import { articles, formatDate } from "@/content/insights";

export function InsightsPreview() {
  const latest = articles.slice(0, 3);

  return (
    <section className="relative bg-cream-50 py-20 sm:py-24 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="Insights"
          title="What we are learning, in public."
          description="Practical writing on AI engineering, workforce models, security and the delivery problems we run into."
          action={
            <Link
              href="/insights"
              className="group inline-flex items-center gap-2 text-[13px] font-semibold text-forest-800 transition-colors hover:text-gold-600"
            >
              All insights
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          }
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {latest.map((article, index) => (
            <Reveal key={article.slug} delay={index * 70} className="h-full">
              <Link
                href={`/insights/${article.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-300 hover:shadow-soft"
              >
                <ArticleCover category={article.category} />
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full bg-forest-800/[0.06] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-forest-700">
                      {article.category}
                    </span>
                    <span className="flex items-center gap-1.5 text-[11px] text-ink-soft/70">
                      <Clock className="size-3" /> {article.readingTime}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-[17px] leading-snug font-semibold text-forest-950 transition-colors group-hover:text-forest-800">
                    {article.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-[12.5px] leading-relaxed text-ink-soft">{article.excerpt}</p>
                  <div className="mt-5 flex items-center justify-between border-t border-line pt-4 text-[11.5px] text-ink-soft/70">
                    <span>{formatDate(article.date)}</span>
                    <ArrowUpRight className="size-4 text-forest-700 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
