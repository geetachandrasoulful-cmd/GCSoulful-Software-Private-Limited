import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { PhotoVisual } from "@/components/ui/photo";
import { Icon } from "@/components/icons";
import { differentiators } from "@/content/site";

export function WhyUs() {
  return (
    <section className="relative bg-white py-20 sm:py-24 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="Why GCSoulful"
          title="Chosen for the standard of the shortlist."
          description="Anyone can send a CV. The difference is whether the person on it can do the work on Monday morning."
        />

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
            {differentiators.map((item, index) => (
              <Reveal key={item.title} delay={(index % 2) * 60} className="bg-cream-50 p-6 transition-colors hover:bg-white">
                <span className="grid size-10 place-items-center rounded-xl bg-forest-800 text-gold-400">
                  <Icon name={item.icon} className="size-5" />
                </span>
                <h3 className="mt-4 font-display text-[15.5px] font-semibold text-forest-950">{item.title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-ink-soft">{item.description}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={120} className="lg:sticky lg:top-28">
            <PhotoVisual
              src="/images/team-table.jpg"
              alt="Screened technology specialists collaborating at work"
              className="aspect-[4/3.4] w-full"
            />
            <p className="mt-4 text-[12px] leading-relaxed text-ink-soft">
              Every differentiator on the left is a screening step, a named owner or a documented artefact — not a
              marketing claim. Ask us to show you how a shortlist was built.
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
