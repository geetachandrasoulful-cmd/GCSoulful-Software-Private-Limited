"use client";

import { useState } from "react";
import { Icon } from "@/components/icons";
import { TechChip } from "@/components/ui/brand-logo";
import { techDomains } from "@/content/technologies";
import { cn } from "@/lib/utils";

export function TechTabs({ tone = "light" }: { tone?: "light" | "dark" }) {
  const [active, setActive] = useState(techDomains[0].id);
  const domain = techDomains.find((item) => item.id === active) ?? techDomains[0];
  const isDark = tone === "dark";

  return (
    <div>
      <div role="tablist" aria-label="Technology domains" className="flex flex-wrap gap-2">
        {techDomains.map((item) => {
          const selected = item.id === active;
          return (
            <button
              key={item.id}
              role="tab"
              aria-selected={selected}
              aria-controls={`panel-${item.id}`}
              onClick={() => setActive(item.id)}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[12px] font-medium transition-colors",
                selected
                  ? "border-forest-800 bg-forest-800 text-cream-50"
                  : isDark
                    ? "border-white/15 text-cream-200/70 hover:border-white/35 hover:text-cream-50"
                    : "border-line bg-white text-ink-soft hover:border-forest-800/30 hover:text-forest-900",
              )}
            >
              <Icon name={item.icon} className="size-3.5" />
              {item.name}
            </button>
          );
        })}
      </div>

      <div
        id={`panel-${domain.id}`}
        role="tabpanel"
        className="mt-8 grid gap-4 lg:grid-cols-[0.85fr_1.15fr]"
      >
        <div className="relative overflow-hidden rounded-2xl bg-forest-900 p-7 text-cream-100">
          <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-40" />
          <div className="relative">
            <span className="grid size-11 place-items-center rounded-xl bg-forest-800 text-gold-400">
              <Icon name={domain.icon} className="size-5" />
            </span>
            <h3 className="mt-4 font-display text-[1.35rem] font-semibold text-cream-50">{domain.name}</h3>
            <p className="mt-2.5 text-[13px] leading-relaxed text-cream-200/65">{domain.description}</p>
            <p className="mt-6 text-[11px] uppercase tracking-[0.16em] text-gold-500">
              {domain.items.length} technologies
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 content-start gap-2 sm:grid-cols-3">
          {domain.items.map((item) => (
            <TechChip key={item} name={item} tone={isDark ? "dark" : "light"} />
          ))}
        </div>
      </div>
    </div>
  );
}
