import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { process } from "@/content/site";

export function ProcessTimeline() {
  return (
    <section className="relative overflow-hidden bg-forest-900 py-20 sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-40" />
      <Container className="relative">
        <SectionHeading
          tone="dark"
          eyebrow="Engagement process"
          title="Predictable from the first call."
          description="Whether you are hiring one specialist or commissioning a project, the sequence is the same — and you know what happens at every step."
        />

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-6 lg:gap-5">
          {process.map((step, index) => (
            <Reveal key={step.step} delay={index * 70} className="relative">
              <div className="flex items-center gap-3 lg:block">
                <span className="relative z-10 grid size-10 shrink-0 place-items-center rounded-full border border-gold-500/40 bg-forest-950 font-display text-[12px] font-semibold text-gold-400">
                  {step.step}
                </span>
                {index < process.length - 1 ? (
                  <span
                    className="absolute left-12 right-0 top-5 hidden h-px bg-gradient-to-r from-gold-500/40 to-white/5 lg:block"
                    aria-hidden="true"
                  />
                ) : null}
              </div>
              <h3 className="mt-4 font-display text-[15px] font-semibold text-cream-50 lg:mt-5">{step.title}</h3>
              <p className="mt-2 text-[12px] leading-relaxed text-cream-200/55">{step.description}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
