import { Container } from "@/components/ui/container";
import { stats } from "@/content/site";

export function StatsBand() {
  return (
    <section className="relative border-y border-white/5 bg-forest-900">
      <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-50" />
      <Container className="relative">
        <dl className="grid grid-cols-2 divide-white/10 lg:grid-cols-4 lg:divide-x">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="border-b border-white/10 px-1 py-7 last:border-b-0 sm:px-6 lg:border-b-0 lg:py-9 lg:first:pl-0"
            >
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="block font-display text-[clamp(1.9rem,3.4vw,2.6rem)] font-semibold tracking-[-0.02em] text-cream-50">
                  {stat.value}
                </span>
                <span className="mt-1.5 block text-[12.5px] font-medium text-gold-400">{stat.label}</span>
                <span className="mt-1 block text-[11.5px] leading-snug text-cream-200/50">{stat.detail}</span>
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
