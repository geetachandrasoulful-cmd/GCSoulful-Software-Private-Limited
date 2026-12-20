import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { PhotoVisual } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import { Icon } from "@/components/icons";

const pillars = [
  {
    icon: "users",
    title: "People",
    description: "Screened engineers, embedded in your team or deployed as a dedicated squad.",
  },
  {
    icon: "code",
    title: "Technology",
    description: "AI, cloud, security and enterprise integration built by practitioners.",
  },
  {
    icon: "target",
    title: "Delivery",
    description: "Consulting and managed outcomes, with a named lead accountable end to end.",
  },
];

export function WhoWeAre() {
  return (
    <section className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_0.92fr]">
          <Reveal>
            <Eyebrow>Who we are</Eyebrow>
            <h2 className="mt-5 max-w-xl font-display text-[clamp(1.85rem,4vw,2.9rem)] leading-[1.08] font-semibold text-forest-950">
              One partner for the people who build technology — and the expertise to deliver it.
            </h2>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-ink-soft">
              {`GeetaChandraSoulful Software Private Limited (GCSoulful), incorporated in Bengaluru in December 2026, sits between two worlds that are usually sold separately. We supply technology professionals to organisations that need capacity, and we deliver software, AI, cloud and integration projects end to end.`}
            </p>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink-soft">
              That combination matters when a requirement changes shape: what starts as one engineer can become a
              dedicated team, and what starts as a project can become a long-term workforce partnership.
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-3">
              {pillars.map((pillar) => (
                <div key={pillar.title} className="rounded-2xl border border-line bg-cream-50 p-4">
                  <span className="grid size-9 place-items-center rounded-lg bg-forest-800 text-gold-400">
                    <Icon name={pillar.icon} className="size-[18px]" />
                  </span>
                  <h3 className="mt-3 font-display text-sm font-semibold text-forest-950">{pillar.title}</h3>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-ink-soft">{pillar.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Button href="/about" variant="secondary" arrow>
                Read our story
              </Button>
            </div>
          </Reveal>

          <Reveal delay={120} className="relative">
            <PhotoVisual
              src="/images/agile.jpg"
              alt="Delivery team reviewing an agile board during a planning session"
              className="aspect-[4/3.6] w-full"
            />
            <div className="absolute -bottom-6 left-6 right-6 rounded-2xl border border-line bg-cream-50/95 p-4 shadow-lift backdrop-blur">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-gold-600">
                    One accountable partner
                  </p>
                  <p className="mt-1 font-display text-[15px] font-semibold text-forest-950">
                    People · Technology · Delivery
                  </p>
                </div>
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-forest-800 text-gold-400">
                  <Icon name="handshake" className="size-5" />
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
