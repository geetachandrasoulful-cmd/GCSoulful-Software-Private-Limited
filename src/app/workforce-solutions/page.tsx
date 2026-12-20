import Link from "next/link";
import { ArrowRight, CircleCheck, FileText, Users, Globe, ShieldCheck } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { SectionHeading, Eyebrow } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { PhotoVisual } from "@/components/ui/photo";
import { BrandMarquee } from "@/components/ui/brand-logo";
import { Reveal } from "@/components/ui/reveal";
import { CtaBand } from "@/components/ui/cta-band";
import { Accordion } from "@/components/ui/accordion";
import { EngagementModels } from "@/components/home/engagement";
import { services } from "@/content/services";
import { featuredBrandSlugs } from "@/content/brands";
import { roleFamilies } from "@/content/technologies";

export const metadata = buildMetadata({
  title: "Workforce Solutions",
  description:
    "IT staffing, staff augmentation, contract-to-hire, permanent recruitment, dedicated teams and offshore development centres — screened and deployed by GCSoulful.",
  path: "/workforce-solutions",
});

const staffingDivision = services.find((service) => service.slug === "it-staffing")!;

const screeningSteps = [
  {
    step: "01",
    title: "Role definition",
    description: "A written brief covering must-have skills, seniority, team context and timeline.",
  },
  {
    step: "02",
    title: "Sourcing",
    description: "Targeted search across our network and partner channels — not a keyword database dump.",
  },
  {
    step: "03",
    title: "Technical screen",
    description: "Role-specific assessment against a written rubric, with notes recorded for every candidate.",
  },
  {
    step: "04",
    title: "Client selection",
    description: "You interview the shortlist and make the hiring decision. We coordinate scheduling and feedback.",
  },
  {
    step: "05",
    title: "Onboarding & follow-up",
    description: "Structured start, tooling access and a check-in cadence through the first 30 and 90 days.",
  },
];

const definedTerms = [
  "Engagement duration and notice period",
  "Resource experience and seniority band",
  "Onsite, remote or hybrid availability",
  "Screening and technical evaluation method",
  "Onboarding and deployment plan",
  "Reporting cadence and performance management",
  "Commercial rates and contractual terms",
];

const candidateBenefits = [
  { icon: Users, text: "Work with client teams on real products and programmes" },
  { icon: Globe, text: "Remote, hybrid and onsite options across India" },
  { icon: FileText, text: "Clear role briefs before you interview" },
  { icon: ShieldCheck, text: "Transparent terms and a named point of contact" },
];

export default function WorkforceSolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Workforce solutions"
        title="One engineer, a full team, or a delivery centre."
        description="GCSoulful supplies technology professionals to organisations that need capacity without compromising on quality. Every profile is screened against a written technical rubric before it reaches you."
        crumbs={[{ label: "Workforce Solutions" }]}
        actions={
          <>
            <Button href="/partner-with-us" variant="gold" size="lg" arrow>
              Share a requirement
            </Button>
            <Button href="/careers" variant="outline-light" size="lg">
              Looking for a role?
            </Button>
          </>
        }
        aside={
          <PhotoVisual
            src="/images/team-table.jpg"
            alt="Technology professionals collaborating around a table with laptops"
            className="aspect-[4/3.3] w-full"
          />
        }
      />

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <Eyebrow>Why a specialist</Eyebrow>
              <h2 className="mt-5 font-display text-[clamp(1.7rem,3.2vw,2.3rem)] leading-tight font-semibold text-forest-950">
                Screened, not scraped.
              </h2>
              <p className="mt-5 text-[14.5px] leading-relaxed text-ink-soft">
                Most staffing problems are not sourcing problems. They are screening problems. A large CV database can
                produce twenty profiles in an hour — and still leave you interviewing people who cannot do the job.
              </p>
              <p className="mt-4 text-[14.5px] leading-relaxed text-ink-soft">
                We start from a written role definition, assess against a role-specific rubric, and record what was
                tested. You get a shorter list, but it is a list you can trust.
              </p>
              <div className="mt-7">
                <Button href="#engagement" variant="secondary" arrow>
                  See engagement models
                </Button>
              </div>
            </div>

            <Reveal className="rounded-[1.5rem] border border-line bg-cream-50 p-7">
              <h3 className="font-display text-[15px] font-semibold text-forest-950">
                What is agreed before we start
              </h3>
              <ul className="mt-4 space-y-2.5">
                {definedTerms.map((term) => (
                  <li key={term} className="flex items-start gap-2.5 text-[12.5px] text-ink-soft">
                    <CircleCheck className="mt-0.5 size-4 shrink-0 text-forest-600" strokeWidth={1.9} />
                    {term}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </section>

      <div id="engagement">
        <EngagementModels />
      </div>

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Priority hiring catalogue"
            title="Where client demand is strongest."
            description="A suggested set of hiring priorities, based on the roles we are asked for most often — not a market-share ranking."
          />
          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {staffingDivision.priorityRoles?.map((role, index) => (
              <Reveal
                key={role.title}
                delay={(index % 4) * 50}
                className="rounded-2xl border border-line bg-cream-50 p-5"
              >
                <span className="font-display text-[11px] font-semibold tracking-[0.18em] text-gold-600">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2.5 font-display text-[14.5px] font-semibold text-forest-950">{role.title}</h3>
                <p className="mt-1.5 text-[12px] leading-relaxed text-ink-soft">{role.detail}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="relative bg-forest-900 py-20 sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-40" />
        <Container className="relative">
          <SectionHeading
            tone="dark"
            eyebrow="Screening process"
            title="Five steps between a requirement and a start date."
            description="The same process applies whether you need one specialist or a squad of ten."
          />
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {screeningSteps.map((step, index) => (
              <Reveal key={step.step} delay={index * 60}>
                <span className="grid size-10 place-items-center rounded-full border border-gold-500/40 font-display text-[12px] font-semibold text-gold-400">
                  {step.step}
                </span>
                <h3 className="mt-4 font-display text-[15px] font-semibold text-cream-50">{step.title}</h3>
                <p className="mt-2 text-[12px] leading-relaxed text-cream-200/55">{step.description}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-forest-950 py-16 sm:py-20">
        <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-40" />
        <div className="pointer-events-none absolute left-1/2 top-0 h-56 w-[52rem] -translate-x-1/2 rounded-full bg-gold-500/[0.07] blur-3xl" />
        <Container className="relative">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400">Stacks we hire for</p>
              <h2 className="mt-3 font-display text-[clamp(1.5rem,3vw,2.1rem)] leading-tight font-semibold text-cream-50">
                From enterprise Java to generative AI.
              </h2>
              <p className="mt-3 text-[13.5px] leading-relaxed text-cream-200/60">
                Our screening rubrics are built around the platforms your teams actually run.
              </p>
            </div>
            <Button href="/technology" variant="outline-light" arrow>
              See the full stack
            </Button>
          </div>
          <div className="mt-10">
            <BrandMarquee slugs={featuredBrandSlugs} rows={2} tone="dark" />
          </div>
          <p className="mt-5 text-[11px] leading-relaxed text-cream-200/35">
            Logos identify technologies our candidates and teams work with. They do not imply vendor partnership or
            certification.
          </p>
        </Container>
      </section>

      <section className="bg-cream-50 py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Roles we place"
            title="From AI engineering to enterprise integration."
            description="Seven practice areas, each with defined role families and screening criteria."
          />
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {roleFamilies.map((family) => (
              <div key={family.name} className="rounded-2xl border border-line bg-white p-5">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-[13.5px] font-semibold text-forest-950">{family.name}</h3>
                  <span className="text-[10.5px] font-semibold text-gold-600">{family.roles.length}</span>
                </div>
                <p className="mt-2 line-clamp-2 text-[11.5px] leading-relaxed text-ink-soft">
                  {family.roles.slice(0, 6).join(" · ")}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <Link
              href="/technology"
              className="group inline-flex items-center gap-2 text-[13px] font-semibold text-forest-800 transition-colors hover:text-gold-600"
            >
              See the full role catalogue
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="grid gap-4 lg:grid-cols-2">
            <Reveal className="rounded-[1.5rem] border border-line bg-cream-100 p-8">
              <Eyebrow>For employers</Eyebrow>
              <h2 className="mt-4 font-display text-[1.5rem] font-semibold text-forest-950">Looking to scale your team?</h2>
              <p className="mt-3 text-[13.5px] leading-relaxed text-ink-soft">
                Share your hiring requirement and we will respond with a shortlist, a delivery plan, or a scoping call.
              </p>
              <Button href="/partner-with-us" className="mt-6" arrow>
                Submit a requirement
              </Button>
            </Reveal>
            <Reveal delay={80} className="rounded-[1.5rem] bg-forest-900 p-8 text-cream-100">
              <Eyebrow tone="dark">For candidates</Eyebrow>
              <h2 className="mt-4 font-display text-[1.5rem] font-semibold text-cream-50">
                Looking for your next role?
              </h2>
              <ul className="mt-4 space-y-2.5">
                {candidateBenefits.map((item) => (
                  <li key={item.text} className="flex items-start gap-2.5 text-[12.5px] text-cream-200/70">
                    <item.icon className="mt-0.5 size-4 shrink-0 text-gold-500" strokeWidth={1.7} />
                    {item.text}
                  </li>
                ))}
              </ul>
              <Button href="/careers" variant="gold" className="mt-6" arrow>
                View open roles
              </Button>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-cream-100 py-20 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <SectionHeading
              eyebrow="FAQ"
              title="Staffing questions, answered directly."
              description="If your question is not here, ask it — we respond within one business day."
            />
            <Accordion items={staffingDivision.faqs} />
          </div>
        </Container>
      </section>

      <CtaBand
        eyebrow="Start here"
        title="Tell us the role. We will tell you what is realistic."
        description="Send the brief, the timeline and the constraints. If the market cannot supply what you need in that window, we will say so before you commit."
        primary={{ label: "Submit a requirement", href: "/partner-with-us" }}
        secondary={{ label: "Contact us", href: "/contact" }}
      />
    </>
  );
}
