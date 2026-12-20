import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { PhotoVisual } from "@/components/ui/photo";
import { servicePhotos } from "@/content/photos";
import { Reveal } from "@/components/ui/reveal";
import { services } from "@/content/services";

export function Divisions() {
  return (
    <section id="capabilities" className="relative bg-cream-50 py-20 sm:py-24 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="Core capabilities"
          title={
            <>
              Six divisions.
              <br className="hidden sm:block" /> One delivery partner.
            </>
          }
          description="Engage the capability you need today, and expand into the others as the requirement grows. Every division is staffed by practitioners who ship."
          action={
            <Button href="/services" variant="secondary" arrow>
              All services
            </Button>
          }
        />

        <div className="mt-16 space-y-16 lg:mt-20 lg:space-y-24">
          {services.map((service, index) => {
            const reversed = index % 2 === 1;
            return (
              <Reveal key={service.slug} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <div className={reversed ? "lg:order-2" : ""}>
                  <div className="flex items-center gap-4">
                    <span className="font-display text-[13px] font-semibold tracking-[0.18em] text-gold-600">
                      {service.number}
                    </span>
                    <span className="h-px w-10 bg-gold-500/50" />
                  </div>
                  <h3 className="mt-4 font-display text-[clamp(1.5rem,2.6vw,2.05rem)] leading-tight font-semibold text-forest-950">
                    {service.title}
                  </h3>
                  <p className="mt-3 max-w-lg text-[14.5px] leading-relaxed text-ink-soft">{service.summary}</p>

                  <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                    {service.bullets.slice(0, 4).map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5 text-[13px] text-ink-soft">
                        <Check className="mt-0.5 size-4 shrink-0 text-forest-600" strokeWidth={2.2} />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={`/services/${service.slug}`}
                    className="group mt-6 inline-flex items-center gap-2 text-[13px] font-semibold text-forest-800 transition-colors hover:text-gold-600"
                  >
                    Explore {service.shortTitle}
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>

                <div className={reversed ? "lg:order-1" : ""}>
                  <PhotoVisual
                    src={servicePhotos[service.slug]?.src ?? "/images/developers.jpg"}
                    alt={servicePhotos[service.slug]?.alt ?? service.title}
                    className="aspect-[4/3.2] w-full"
                  />
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
