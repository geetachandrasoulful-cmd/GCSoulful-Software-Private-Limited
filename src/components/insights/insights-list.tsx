"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Clock, Search } from "lucide-react";
import { articles, categories, formatDate } from "@/content/insights";
import { ArticleCover } from "@/components/insights/article-cover";
import { cn } from "@/lib/utils";

export function InsightsList() {
  const [category, setCategory] = useState<string>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((article) => {
      const matchesCategory = category === "All" || article.category === category;
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {["All", ...categories].map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-[12px] font-medium transition-colors",
                category === item
                  ? "border-forest-800 bg-forest-800 text-cream-50"
                  : "border-line bg-white text-ink-soft hover:border-forest-800/30 hover:text-forest-900",
              )}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="relative max-w-xs lg:w-64">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-soft/50" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search insights"
            aria-label="Search insights"
            className="w-full rounded-full border border-line bg-white py-2 pl-10 pr-4 text-[12.5px] text-forest-950 placeholder:text-ink-soft/45 focus:border-forest-600 focus:outline-none focus:ring-2 focus:ring-forest-600/15"
          />
        </div>
      </div>

      <p className="mt-5 text-[12px] text-ink-soft">
        <span className="font-semibold text-forest-900">{filtered.length}</span>{" "}
        {filtered.length === 1 ? "article" : "articles"}
      </p>

      {filtered.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-line bg-cream-50 p-10 text-center">
          <p className="font-display text-[15px] font-semibold text-forest-950">No articles match that search.</p>
          <p className="mt-1.5 text-[12.5px] text-ink-soft">Try a different keyword or clear the filters.</p>
          <button
            type="button"
            onClick={() => {
              setCategory("All");
              setQuery("");
            }}
            className="mt-4 rounded-full bg-forest-800 px-4 py-2 text-[12.5px] font-medium text-cream-50 hover:bg-forest-700"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <Link
              key={article.slug}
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
          ))}
        </div>
      )}
    </div>
  );
}
