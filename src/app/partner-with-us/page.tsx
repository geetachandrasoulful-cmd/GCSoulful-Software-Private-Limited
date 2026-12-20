import Link from "next/link";
import { CircleCheck, ArrowUpRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { SectionHeading, Eyebrow } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { PhotoVisual } from "@/components/ui/photo";
import { BrandGrid } from "@/components/ui/brand-logo";
import { partnerBrands } from "@/content/brands";
import { EngagementModels } from "@/components/home/engagement";
import { ProcessTimeline } from "@/components/home/process";
import { BusinessEnquiryForm } from "@/components/forms/business-enquiry-form";
import { Icon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import { site } from "@/content/site";

export const metadata = buildMetadata({
  title: "Partner With Us",
  description:
    "Share a staffing requirement or project brief with GCSoulful. We respond with a shortlist, a delivery plan, or a scoping call within one business day.",
  path: "/partner-with-us",
});

const reasons = [
  {
    icon: "search",
    title: "Screened before shortlist",
    description:
      "Every profile is assessed against a role-specific rubric. You interview fewer people who cannot do the job.",
  },
  {
    icon: "layers",
    title: "People and projects",
    description:
      "One supplier for individual hires, dedicated teams and delivered outcomes. No hand-offs between vendors.",
  },
  {
    icon: "globe",
    title: "India delivery, global hours",
    description:
      "Overlap with US, UK and Gulf time zones, with onsite options where the work genuinely needs a body in the room.",
  },
  {
    icon: "badge",
    title: "One accountable lead",
    description:
      "A named delivery lead coordinates screening, onboarding, reporting and escalations for the life of the engagement.",
  },
];

const nextSteps = [
  {
    step: "01",
    title: "You send a brief",
    description: "Role, skills, timeline, constraints — or a problem statement if you have not scoped it yet.",
  },
  {
    step: "02",
    title: "We respond",
    description: "Within one business day, with clarifying questions or a proposed approach and next step.",
  },
  {
    step: "03",
    title: "We scope together",
    description: "A 30-minute call to agree the engagement model, success criteria and commercial shape.",
  },
  {
    step: "04",
    title: "We start",
    description: "Shortlist, project plan or team mobilisation — with a named lead and a written plan.",
  },
];

const commitments = [
  "We will tell you if we cannot do the work.",
  "Screening notes are recorded for every candidate we present.",
  "Commercial terms are agreed before work starts.",
  "Replacement cover is defined in the contract, not improvised.",
  "Your data is handled under an NDA and access is need-to-know.",
  "One named contact, not a rotating account team.",
];

export default function PartnerPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Partner With Us", href: "/partner-with-us" },
        ])}
      />

      <PageHero
        eyebrow="Partner with us"
        title="Bring us the requirement. We will tell you what is realistic."
        description="Whether you need one specialist next month or a delivery team for the next year, the first step is the same: a short brief and an honest conversation about fit."
        crumbs={[{ label: "Partner With Us" }]}
        actions={
          <>
            <Button href="#brief" variant="gold" size="lg" arrow>
              Submit a brief
            </Button>
            <Button href="/contact" variant="outline-light" size="lg">
              Just ask a question
            </Button>
          </>
        }
        meta={
          <p className="text-[12px] text-cream-200/60">
            Prefer email? Write to{" "}
            <a href={`mailto:${site.email}`} className="text-gold-400 underline-offset-2 hover:underline">
              {site.email}
            </a>
            . Response within one business day.
          </p>
        }
        aside={
          <PhotoVisual
            src="/images/planning.jpg"
            alt="Partners planning delivery together at a wall of sticky notes"
            className="aspect-[4/3.3] w-full"
          />
        }
      />

      <section className="border-b border-line bg-cream-100 py-14">
        <Container>
          <div className="grid items-center gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <Eyebrow>Platforms our teams work on</Eyebrow>
              <h2 className="mt-4 font-display text-[1.45rem] leading-tight font-semibold text-forest-950">
                IBM, MuleSoft, SAP, Salesforce — and the modern cloud stack.
              </h2>
              <p className="mt-3 text-[13px] leading-relaxed text-ink-soft">
                Enterprise suites, integration platforms and hyperscalers our engineers and consultants deploy into
                every week. Logos identify capability only — not vendor partnership.
              </p>
            </div>
            <BrandGrid slugs={partnerBrands} columns="grid-cols-2 sm:grid-cols-4" />
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Why partner with GCSoulful"
            title="A supplier you can check against the brief."
            description="These are commitments we can be held to, not slogans."
          />
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((reason, index) => (
              <Reveal key={reason.title} delay={(index % 4) * 50} className="bg-cream-50 p-6 transition-colors hover:bg-white">
                <span className="grid size-10 place-items-center rounded-xl bg-forest-800 text-gold-400">
                  <Icon name={reason.icon} className="size-5" />
                </span>
                <h3 className="mt-4 font-display text-[15px] font-semibold text-forest-950">{reason.title}</h3>
                <p className="mt-2 text-[12.5px] leading-relaxed text-ink-soft">{reason.description}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <div id="engagement">
        <EngagementModels />
      </div>

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <Eyebrow>What happens next</Eyebrow>
              <h2 className="mt-5 font-display text-[clamp(1.7rem,3.2vw,2.3rem)] leading-tight font-semibold text-forest-950">
                Four steps from brief to start.
              </h2>
              <p className="mt-4 text-[14px] leading-relaxed text-ink-soft">
                No procurement theatre. We keep the front end of the process short so the actual work can start sooner.
              </p>
              <div className="mt-8">
                <Button href="#brief" arrow>
                  Send your brief
                </Button>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {nextSteps.map((step, index) => (
                <Reveal key={step.step} delay={(index % 2) * 60} className="rounded-2xl border border-line bg-cream-50 p-5">
                  <span className="font-display text-[11px] font-semibold tracking-[0.18em] text-gold-600">
                    {step.step}
                  </span>
                  <h3 className="mt-2.5 font-display text-[14.5px] font-semibold text-forest-950">{step.title}</h3>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-ink-soft">{step.description}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <ProcessTimeline />

      <section id="brief" className="scroll-mt-24 bg-cream-50 py-20 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Submit a brief"
                title="Tell us what you need."
                description="The more context you give, the more useful our first response will be. All fields marked required are used to route your enquiry correctly."
              />
              <div className="mt-8 rounded-2xl border border-line bg-white p-6">
                <h3 className="font-display text-[14px] font-semibold text-forest-950">Our commitments</h3>
                <ul className="mt-4 space-y-2.5">
                  {commitments.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[12px] leading-relaxed text-ink-soft">
                      <CircleCheck className="mt-0.5 size-4 shrink-0 text-forest-600" strokeWidth={1.9} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-4 rounded-2xl border border-line bg-white p-6">
                <h3 className="font-display text-[14px] font-semibold text-forest-950">Prefer to talk first?</h3>
                <p className="mt-2 text-[12px] leading-relaxed text-ink-soft">
                  Call {site.phone} or email {site.email}. Office hours are Monday to Friday, 9:00–18:00 IST.
                </p>
                <Link
                  href="/contact"
                  className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-semibold text-forest-800 transition-colors hover:text-gold-600"
                >
                  See all contact options <ArrowUpRight className="size-3.5" />
                </Link>
              </div>
            </div>

            <div className="rounded-[1.75rem] border border-line bg-white p-6 sm:p-9">
              <BusinessEnquiryForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
