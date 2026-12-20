import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Clock, Quote } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { articles, getArticle, formatDate } from "@/content/insights";
import { Container } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { CtaBand } from "@/components/ui/cta-band";
import { Reveal } from "@/components/ui/reveal";
import { ArticleCover } from "@/components/insights/article-cover";
import { JsonLd } from "@/components/json-ld";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";
import { site } from "@/content/site";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return buildMetadata({ title: "Article not found", description: "", path: "/insights" });
  return buildMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/insights/${article.slug}`,
    keywords: [article.category, "technology insights", article.author],
    type: "article",
  });
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const related = articles.filter((item) => item.slug !== article.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={[
          articleSchema(article),
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Insights", href: "/insights" },
            { name: article.title, href: `/insights/${article.slug}` },
          ]),
        ]}
      />

      <article>
        <header className="relative overflow-hidden border-b border-line bg-cream-50">
          <div className="pointer-events-none absolute inset-0 bg-grid opacity-50" />
          <div className="pointer-events-none absolute -right-32 -top-32 size-[26rem] rounded-full bg-gold-400/10 blur-3xl" />
          <Container className="relative py-12 sm:py-16">
            <Breadcrumbs items={[{ label: "Insights", href: "/insights" }, { label: article.category }]} tone="light" />
            <div className="mt-8 max-w-3xl">
              <span className="inline-flex rounded-full bg-forest-800/[0.06] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-forest-700">
                {article.category}
              </span>
              <h1 className="mt-5 font-display text-[clamp(2rem,4.6vw,3.15rem)] leading-[1.06] font-semibold tracking-[-0.025em] text-forest-950">
                {article.title}
              </h1>
              <p className="mt-5 text-[15.5px] leading-relaxed text-ink-soft">{article.excerpt}</p>
              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-5 text-[12px] text-ink-soft">
                <span className="font-medium text-forest-900">{article.author}</span>
                <span>{formatDate(article.date)}</span>
                <span className="flex items-center gap-1.5">
                  <Clock className="size-3.5 text-gold-600" /> {article.readingTime}
                </span>
              </div>
            </div>
            <div className="mt-10 overflow-hidden rounded-2xl border border-line shadow-soft">
              <ArticleCover category={article.category} label={`Cover illustration for ${article.title}`} />
            </div>
          </Container>
        </header>

        <div className="bg-white py-14 sm:py-20">
          <Container>
            <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-16">
              <div className="max-w-2xl">
                {article.body.map((block, index) => {
                  if (block.type === "h2") {
                    return (
                      <h2
                        key={index}
                        className="mt-10 mb-4 font-display text-[1.35rem] leading-snug font-semibold text-forest-950 first:mt-0"
                      >
                        {block.text}
                      </h2>
                    );
                  }
                  if (block.type === "ul") {
                    return (
                      <ul key={index} className="my-5 space-y-2.5 rounded-2xl border border-line bg-cream-50 p-5">
                        {block.items.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-ink-soft">
                            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-gold-500" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    );
                  }
                  if (block.type === "quote") {
                    return (
                      <blockquote key={index} className="my-7 border-l-2 border-gold-500 pl-5">
                        <Quote className="mb-2 size-5 text-gold-500" />
                        <p className="font-display text-[16.5px] leading-relaxed font-medium text-forest-900">
                          {block.text}
                        </p>
                        {block.attribution ? (
                          <footer className="mt-2 text-[11.5px] text-ink-soft">— {block.attribution}</footer>
                        ) : null}
                      </blockquote>
                    );
                  }
                  return (
                    <p key={index} className="mb-5 text-[14.5px] leading-[1.75] text-ink-soft">
                      {block.text}
                    </p>
                  );
                })}

                <div className="mt-12 flex flex-col gap-4 rounded-2xl border border-line bg-cream-50 p-6 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-600">Written by</p>
                    <p className="mt-1 font-display text-[15px] font-semibold text-forest-950">{article.author}</p>
                    <p className="mt-1 text-[12px] text-ink-soft">
                      Part of the GCSoulful {article.category} practice.
                    </p>
                  </div>
                  <Link
                    href="/insights"
                    className="inline-flex shrink-0 items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-[12.5px] font-medium text-forest-900 transition-colors hover:bg-cream-100"
                  >
                    <ArrowLeft className="size-3.5" /> All insights
                  </Link>
                </div>
              </div>

              <aside className="hidden lg:block">
                <div className="sticky top-28 space-y-4">
                  <div className="rounded-2xl border border-line bg-cream-50 p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-600">In this article</p>
                    <ul className="mt-3 space-y-2">
                      {article.body
                        .filter((block) => block.type === "h2")
                        .slice(0, 8)
                        .map((block) => (
                          <li key={block.text} className="text-[12px] leading-snug text-ink-soft">
                            {block.text}
                          </li>
                        ))}
                    </ul>
                  </div>
                  <div className="rounded-2xl border border-line bg-white p-5">
                    <p className="font-display text-[13.5px] font-semibold text-forest-950">Working on this problem?</p>
                    <p className="mt-1.5 text-[11.5px] leading-relaxed text-ink-soft">
                      We are happy to talk through the approach before you commit to anything.
                    </p>
                    <Link
                      href="/contact"
                      className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-semibold text-forest-800 transition-colors hover:text-gold-600"
                    >
                      Talk to us <ArrowUpRight className="size-3.5" />
                    </Link>
                  </div>
                </div>
              </aside>
            </div>
          </Container>
        </div>
      </article>

      <section className="bg-cream-50 py-16 sm:py-20">
        <Container>
          <div className="flex items-end justify-between gap-6">
            <h2 className="font-display text-[1.4rem] font-semibold text-forest-950">Continue reading</h2>
            <Link href="/insights" className="text-[12.5px] font-semibold text-forest-800 hover:text-gold-600">
              All insights
            </Link>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {related.map((item, index) => (
              <Reveal key={item.slug} delay={index * 60}>
                <Link
                  href={`/insights/${item.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-all hover:-translate-y-0.5 hover:border-gold-300 hover:shadow-soft"
                >
                  <ArticleCover category={item.category} />
                  <div className="flex flex-1 flex-col p-5">
                    <span className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-forest-700">
                      {item.category}
                    </span>
                    <h3 className="mt-2.5 font-display text-[14.5px] leading-snug font-semibold text-forest-950">
                      {item.title}
                    </h3>
                    <p className="mt-2 flex-1 text-[11.5px] leading-relaxed text-ink-soft">{item.excerpt}</p>
                    <span className="mt-4 flex items-center justify-between border-t border-line pt-3 text-[11px] text-ink-soft/70">
                      {formatDate(item.date)}
                      <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand
        eyebrow="From reading to doing"
        title="Let us look at your actual problem."
        description={`Email ${site.email} or send a short brief. We respond within one business day.`}
        primary={{ label: "Contact GCSoulful", href: "/contact" }}
        secondary={{ label: "See our capabilities", href: "/services" }}
      />
    </>
  );
}
