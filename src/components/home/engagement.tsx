import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Icon } from "@/components/icons";
import { engagementModels } from "@/content/site";

export function EngagementModels() {
  return (
    <section className="relative bg-cream-100 py-20 sm:py-24 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="How to engage"
          title="Nine ways to work with us — defined up front."
          description="A customer can hire one engineer, ten engineers, an entire development team, or engage GCSoulful to deliver a defined technology project. The commercial shape is agreed before the work starts."
          action={
            <Link
              href="/workforce-solutions"
              className="group inline-flex items-center gap-2 text-[13px] font-semibold text-forest-800 transition-colors hover:text-gold-600"
            >
              Workforce solutions
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          }
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {engagementModels.map((model, index) => (
            <Reveal
              key={model.title}
              delay={(index % 3) * 60}
              className="group flex h-full flex-col rounded-2xl border border-line bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-300 hover:shadow-soft"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-forest-800/[0.06] text-forest-700 transition-colors group-hover:bg-forest-800 group-hover:text-gold-400">
                  <Icon name={model.icon} className="size-5" />
                </span>
                <span className="rounded-full border border-line px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-soft/80">
                  {model.duration}
                </span>
              </div>
              <h3 className="mt-4 font-display text-[16px] font-semibold text-forest-950">{model.title}</h3>
              <p className="mt-2 flex-1 text-[12.5px] leading-relaxed text-ink-soft">{model.description}</p>
              <div className="mt-4 flex items-center gap-1.5 border-t border-line pt-3 text-[11.5px] text-ink-soft/80">
                <Clock className="size-3.5 text-gold-600" />
                Best for: <span className="text-forest-800">{model.bestFor}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
