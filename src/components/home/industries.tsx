import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Icon } from "@/components/icons";
import { industries } from "@/content/industries";

export function IndustriesGrid({ limit, tone = "light" }: { limit?: number; tone?: "light" | "dark" }) {
  const items = limit ? industries.slice(0, limit) : industries;
  const isDark = tone === "dark";

  return (
    <section className={isDark ? "relative bg-forest-900 py-20 sm:py-24 lg:py-28" : "relative bg-white py-20 sm:py-24 lg:py-28"}>
      {isDark ? <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-40" /> : null}
      <Container className="relative">
        <SectionHeading
          tone={tone}
          eyebrow="Industries"
          title="Sector-aware teams, not generic developers."
          description="We staff and deliver with the compliance, data and process context of your industry already in the room."
        />

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((industry, index) => (
            <Reveal key={industry.slug} delay={(index % 4) * 50}>
              <Link
                href={`/industries/${industry.slug}`}
                className={
                  isDark
                    ? "group flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-500/40 hover:bg-white/[0.06]"
                    : "group flex h-full flex-col justify-between rounded-2xl border border-line bg-cream-50 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-300 hover:bg-white hover:shadow-soft"
                }
              >
                <div>
                  <span
                    className={
                      isDark
                        ? "grid size-10 place-items-center rounded-xl bg-forest-800 text-gold-400"
                        : "grid size-10 place-items-center rounded-xl bg-forest-800/[0.06] text-forest-700 transition-colors group-hover:bg-forest-800 group-hover:text-gold-400"
                    }
                  >
                    <Icon name={industry.icon} className="size-5" />
                  </span>
                  <h3
                    className={
                      isDark
                        ? "mt-4 font-display text-[14.5px] font-semibold leading-snug text-cream-50"
                        : "mt-4 font-display text-[14.5px] font-semibold leading-snug text-forest-950"
                    }
                  >
                    {industry.shortTitle}
                  </h3>
                </div>
                <div
                  className={
                    isDark
                      ? "mt-6 flex items-center justify-between text-[11.5px] text-cream-200/50"
                      : "mt-6 flex items-center justify-between text-[11.5px] text-ink-soft/70"
                  }
                >
                  <span>{industry.number}</span>
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
