import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/ui/section-heading";
import { PhotoVisual } from "@/components/ui/photo";

export function DualCta() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <Container>
        <div className="grid gap-4 lg:grid-cols-2">
          <Reveal className="relative overflow-hidden rounded-[1.75rem] bg-forest-900 p-8 text-cream-100 sm:p-10">
            <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-50" />
            <div className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-gold-500/10 blur-2xl" />
            <div className="relative">
              <PhotoVisual
                src="/images/team-table.jpg"
                alt="Technology specialists collaborating with laptops in a meeting"
                className="mb-7 aspect-[16/6.5] w-full"
              />
              <Eyebrow tone="dark">For businesses</Eyebrow>
              <h2 className="mt-5 max-w-md font-display text-[clamp(1.6rem,3vw,2.15rem)] leading-tight font-semibold text-cream-50">
                Looking to scale your technology team?
              </h2>
              <p className="mt-3 max-w-md text-[13.5px] leading-relaxed text-cream-200/70">
                Share your requirement and we will come back with a shortlist, a delivery plan, or both — whichever
                the problem actually needs.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button href="/partner-with-us" variant="gold" arrow>
                  Discuss your requirement
                </Button>
                <Button href="/contact" variant="outline-light">
                  Contact us
                </Button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100} className="relative overflow-hidden rounded-[1.75rem] border border-line bg-cream-100 p-8 sm:p-10">
            <div className="pointer-events-none absolute -right-16 -bottom-16 size-64 rounded-full bg-gold-400/15 blur-2xl" />
            <div className="relative">
              <PhotoVisual
                src="/images/celebration.jpg"
                alt="Colleagues celebrating a successful project delivery in the office"
                className="mb-7 aspect-[16/6.5] w-full"
              />
              <Eyebrow>For candidates</Eyebrow>
              <h2 className="mt-5 max-w-md font-display text-[clamp(1.6rem,3vw,2.15rem)] leading-tight font-semibold text-forest-950">
                Build your career with purpose.
              </h2>
              <p className="mt-3 max-w-md text-[13.5px] leading-relaxed text-ink-soft">
                Work on AI, cloud and enterprise programmes with clients who care about how the work is done. Send us
                your profile even if the right role is not listed yet.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button href="/careers" arrow>
                  Explore opportunities
                </Button>
                <Button href="/careers#apply" variant="secondary">
                  Submit your resume
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
