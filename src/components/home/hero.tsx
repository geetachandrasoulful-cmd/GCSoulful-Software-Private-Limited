import { ArrowRight, CircleCheck } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { PhotoVisual } from "@/components/ui/photo";
import { BrandLogo } from "@/components/ui/brand-logo";
import { site } from "@/content/site";

const heroTools = [
  { slug: "ibm", name: "IBM" },
  { slug: "mulesoft", name: "MuleSoft" },
  { slug: "mongodb", name: "MongoDB" },
  { slug: "nextdotjs", name: "Next.js" },
  { slug: "python", name: "Python" },
  { slug: "javascript", name: "JavaScript" },
  { slug: "typescript", name: "TypeScript" },
  { slug: "react", name: "React" },
];

export function HomeHero() {
  return (
    <section className="relative overflow-hidden bg-cream-50">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.55]" />
      <div className="pointer-events-none absolute -right-40 -top-40 size-[38rem] rounded-full bg-gold-400/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-40 top-1/3 size-[30rem] rounded-full bg-forest-500/[0.07] blur-3xl" />

      <Container className="relative pt-12 pb-16 sm:pt-16 lg:pt-20 lg:pb-24">
        <div className="grid items-center gap-14 lg:grid-cols-[1.06fr_0.94fr]">
          <div>
            <div className="inline-flex items-center gap-2.5 rounded-full border border-forest-800/15 bg-white/70 px-3.5 py-1.5 text-[11.5px] font-medium text-forest-800 backdrop-blur">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-forest-500 opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-forest-600" />
              </span>
              Technology consulting · Workforce solutions
            </div>

            <h1 className="mt-6 font-display text-[clamp(2.45rem,5.6vw,4.15rem)] leading-[1.02] font-semibold tracking-[-0.03em] text-forest-950">
              Building technology.
              <br />
              Empowering people.
              <br />
              <span className="text-gradient-gold">Delivering purpose.</span>
            </h1>

            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-ink-soft sm:text-[16.5px]">
              {site.name} partners with businesses to deliver technology consulting, screened engineering talent and
              intelligent digital solutions — from a single specialist to a complete delivery team.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href="/services" size="lg" arrow>
                Explore Services
              </Button>
              <Button href="/partner-with-us" variant="secondary" size="lg">
                Partner With Us
              </Button>
            </div>

            <ul className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-[12.5px] text-ink-soft">
              {["India-based delivery", "Global time-zone overlap", "Screened before shortlist"].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CircleCheck className="size-4 text-forest-600" strokeWidth={1.8} />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-9 border-t border-forest-800/10 pt-6">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-gold-600">
                Tools &amp; technologies we work with
              </p>
              <div className="mt-3.5 flex flex-wrap items-center gap-x-5 gap-y-3">
                {heroTools.map((tool) => (
                  <span
                    key={tool.slug}
                    className="flex items-center gap-2 text-[12px] font-medium text-forest-900/80"
                    title={tool.name}
                  >
                    <BrandLogo slug={tool.slug} name={tool.name} colored className="size-5" />
                    {tool.name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="relative">
            <PhotoVisual
              src="/images/team-coding.jpg"
              alt="Engineering team coding together around a table with laptops"
              priority
              className="aspect-[4/3.4] w-full sm:aspect-[4/3]"
            />

            <div className="absolute -left-3 top-6 hidden items-center gap-3 rounded-2xl border border-line bg-cream-50/95 px-4 py-3 shadow-lift backdrop-blur sm:flex lg:-left-8">
              <span className="grid size-9 place-items-center rounded-full bg-forest-800 text-gold-400">
                <CircleCheck className="size-4.5" />
              </span>
              <div>
                <p className="font-display text-[13px] font-semibold text-forest-950">Technically screened</p>
                <p className="text-[11px] text-ink-soft">Every profile, every time</p>
              </div>
            </div>

            <div className="absolute -bottom-5 right-4 hidden rounded-2xl border border-line bg-cream-50/95 px-4 py-3 shadow-lift backdrop-blur sm:block lg:-right-6">
              <p className="font-display text-2xl font-semibold tracking-tight text-forest-950">24–48h</p>
              <p className="text-[11px] text-ink-soft">First shortlist for standard roles</p>
            </div>

            <a
              href="#capabilities"
              className="absolute bottom-6 left-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-forest-950/40 px-3.5 py-2 text-[11.5px] font-medium text-cream-100 backdrop-blur transition-colors hover:bg-forest-950/60"
            >
              Our capabilities <ArrowRight className="size-3.5" />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
