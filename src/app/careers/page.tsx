import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { CtaBand } from "@/components/ui/cta-band";
import { CareersList } from "@/components/careers/careers-list";
import { CandidateForm } from "@/components/forms/candidate-form";
import { PhotoVisual } from "@/components/ui/photo";
import { Icon } from "@/components/icons";
import { jobs } from "@/content/jobs";

export const metadata = buildMetadata({
  title: "Careers",
  description:
    "Build your career with purpose. Explore open engineering, AI, cloud, security and delivery roles at GCSoulful, or send your profile for upcoming opportunities.",
  path: "/careers",
});

const culture = [
  {
    icon: "target",
    title: "Real problems",
    description:
      "You work on systems that carry money, patient data or production traffic — not internal demos that never ship.",
  },
  {
    icon: "users",
    title: "Senior support",
    description:
      "Every engagement has a named lead and a review standard. You are not dropped into a client alone on day one.",
  },
  {
    icon: "compass",
    title: "Clear direction",
    description:
      "Written briefs, defined scope and honest timelines. You should know what success looks like before you start.",
  },
  {
    icon: "sparkles",
    title: "Modern stacks",
    description:
      "Generative AI, platform engineering and cloud-native delivery sit alongside enterprise integration work.",
  },
];

const hiringSteps = [
  { step: "01", title: "Application review", description: "A human reads your profile against the role brief." },
  { step: "02", title: "Intro call", description: "A 30-minute conversation about the role, your goals and logistics." },
  { step: "03", title: "Technical assessment", description: "A practical exercise or live session relevant to the role." },
  { step: "04", title: "Team interview", description: "Meet the practice lead and, where relevant, the client team." },
  { step: "05", title: "Offer", description: "Transparent terms, start date and onboarding plan in writing." },
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Build your career with purpose."
        description="We hire engineers who care how the work is done. If you want to solve real problems with a team that reviews its own code, we would like to hear from you."
        crumbs={[{ label: "Careers" }]}
        actions={
          <>
            <Button href="#open-roles" variant="gold" size="lg" arrow>
              View open roles
            </Button>
            <Button href="#apply" variant="outline-light" size="lg">
              Submit your resume
            </Button>
          </>
        }
        aside={
          <PhotoVisual
            src="/images/celebration.jpg"
            alt="Colleagues celebrating a successful project delivery in the office"
            className="aspect-[4/3.3] w-full"
          />
        }
      />

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Why GCSoulful"
            title="What the work is actually like."
            description="No ping-pong tables. The things that matter to engineers who want to grow: real systems, real review, real ownership."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {culture.map((item, index) => (
              <Reveal key={item.title} delay={index * 60} className="rounded-2xl border border-line bg-cream-50 p-6">
                <span className="grid size-10 place-items-center rounded-xl bg-forest-800 text-gold-400">
                  <Icon name={item.icon} className="size-5" />
                </span>
                <h3 className="mt-4 font-display text-[15px] font-semibold text-forest-950">{item.title}</h3>
                <p className="mt-2 text-[12.5px] leading-relaxed text-ink-soft">{item.description}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section id="open-roles" className="scroll-mt-24 bg-cream-50 py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Open roles"
            title={`${jobs.length} opportunities across six practices.`}
            description="Filter by department, experience level or work mode. Every role below is a real, currently open requirement."
          />
          <div className="mt-10">
            <CareersList />
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <SectionHeading
              eyebrow="Hiring process"
              title="Five steps, no black box."
              description="We keep the process short and tell you where you stand at every stage."
            />
            <div className="grid gap-5 sm:grid-cols-2">
              {hiringSteps.map((step, index) => (
                <Reveal key={step.step} delay={(index % 2) * 60} className="flex gap-4">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full border border-gold-500/40 font-display text-[11px] font-semibold text-gold-600">
                    {step.step}
                  </span>
                  <div>
                    <h3 className="font-display text-[14.5px] font-semibold text-forest-950">{step.title}</h3>
                    <p className="mt-1 text-[12.5px] leading-relaxed text-ink-soft">{step.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section id="apply" className="scroll-mt-24 bg-cream-100 py-20 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Speculative application"
                title="No matching role? Send your profile anyway."
                description="We keep strong profiles on file for upcoming requirements. Tell us what you do and what you want to do next."
              />
              <div className="mt-8 rounded-2xl border border-line bg-white p-5">
                <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-gold-600">A note on data</p>
                <p className="mt-2 text-[12.5px] leading-relaxed text-ink-soft">
                  We use your application only for recruitment. You can ask us to remove your details at any time by
                  emailing our team. Read the{" "}
                  <a href="/recruitment-privacy" className="underline decoration-gold-500 underline-offset-2">
                    recruitment privacy notice
                  </a>
                  .
                </p>
              </div>
            </div>
            <div className="rounded-[1.5rem] border border-line bg-white p-6 sm:p-8">
              <CandidateForm />
            </div>
          </div>
        </Container>
      </section>

      <CtaBand
        eyebrow="Referrals"
        title="Know someone who would fit?"
        description="Good engineers tend to know good engineers. Point them to our careers page, or send us a note with their profile."
        primary={{ label: "Contact our team", href: "/contact" }}
        secondary={{ label: "Browse services", href: "/services" }}
      />
    </>
  );
}
