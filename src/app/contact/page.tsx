import { Mail, Phone, MapPin, Clock, MessageSquare, Building2 } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { PhotoVisual } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import { Accordion } from "@/components/ui/accordion";
import { BusinessEnquiryForm } from "@/components/forms/business-enquiry-form";
import { LinkedInIcon } from "@/components/icons";
import { site } from "@/content/site";

export const metadata = buildMetadata({
  title: "Contact",
  description:
    "Talk to GCSoulful about a technology requirement, a staffing need or a project. Email, phone and enquiry form — we respond within one business day.",
  path: "/contact",
});

const channels = [
  {
    icon: Mail,
    label: "Business enquiries",
    value: site.email,
    href: `mailto:${site.email}`,
    detail: "Best for requirement briefs and proposals.",
  },
  {
    icon: Phone,
    label: "Phone",
    value: site.phone,
    href: `tel:${site.phoneHref}`,
    detail: "Monday to Friday, 9:00–18:00 IST.",
  },
  {
    icon: MessageSquare,
    label: "Careers",
    value: site.careersEmail,
    href: `mailto:${site.careersEmail}`,
    detail: "For applications and recruitment questions.",
  },
  {
    icon: MapPin,
    label: "Registered office",
    value: `${site.address.city}, ${site.address.state} ${site.address.postalCode}`,
    detail: "Full registered address below — Bengaluru Rural, Karnataka.",
  },
];

const faqs = [
  {
    question: "How quickly will I hear back?",
    answer:
      "Within one business day for most enquiries. If your requirement is urgent, say so in the message and we will prioritise it.",
  },
  {
    question: "Do you work with clients outside India?",
    answer:
      "Yes. We deliver from India with overlap hours for US, UK and Gulf time zones, and we can arrange onsite presence where a project requires it.",
  },
  {
    question: "Can we sign an NDA before sharing details?",
    answer:
      "Of course. Send us your NDA or ask for ours, and we will complete it before any substantive conversation about your requirement.",
  },
  {
    question: "What information should I include in an enquiry?",
    answer:
      "The problem you are trying to solve, the skills or capability you think you need, your timeline and any constraints. A short paragraph is enough to start.",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Tell us what you are trying to solve."
        description="A role to fill, a project to deliver, or a problem you have not fully scoped yet — all are good reasons to get in touch. We answer within one business day."
        crumbs={[{ label: "Contact" }]}
        actions={
          <>
            <Button href={`mailto:${site.email}`} variant="gold" size="lg" arrow>
              Email us
            </Button>
            <Button href={`tel:${site.phoneHref}`} variant="outline-light" size="lg">
              Call us
            </Button>
          </>
        }
        meta={
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[12px] text-cream-200/60">
            <span className="flex items-center gap-2">
              <Clock className="size-3.5 text-gold-400" /> {site.responseTime}
            </span>
            <span className="flex items-center gap-2">
              <Building2 className="size-3.5 text-gold-400" /> {site.legalName}
            </span>
            <a
              href={site.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 transition-colors hover:text-gold-400"
            >
              <LinkedInIcon className="size-3.5" /> LinkedIn
            </a>
          </div>
        }
        aside={
          <PhotoVisual
            src="/images/office.jpg"
            alt="Bright modern office interior with glass-walled meeting rooms"
            className="aspect-[4/3.3] w-full"
          />
        }
      />

      <section className="bg-cream-50 py-20 sm:py-24">
        <Container>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {channels.map((channel, index) => {
              const content = (
                <>
                  <span className="grid size-10 place-items-center rounded-xl bg-forest-800 text-gold-400">
                    <channel.icon className="size-5" strokeWidth={1.7} />
                  </span>
                  <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-soft/70">
                    {channel.label}
                  </p>
                  <p className="mt-1.5 break-words font-display text-[14px] font-semibold text-forest-950">
                    {channel.value}
                  </p>
                  <p className="mt-1.5 text-[11.5px] leading-relaxed text-ink-soft">{channel.detail}</p>
                </>
              );
              return (
                <Reveal key={channel.label} delay={index * 50}>
                  {channel.href ? (
                    <a
                      href={channel.href}
                      className="flex h-full flex-col rounded-2xl border border-line bg-white p-6 transition-colors hover:border-gold-300"
                    >
                      {content}
                    </a>
                  ) : (
                    <div className="flex h-full flex-col rounded-2xl border border-line bg-white p-6">{content}</div>
                  )}
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Enquiry form"
                title="A short brief is enough to start."
                description="Tell us the problem, the capability you need and your timeline. We will come back with a shortlist, a delivery plan, or a scoping call — whichever is most useful."
              />
              <div className="mt-8 space-y-4 rounded-2xl border border-line bg-cream-50 p-6">
                <div className="flex items-start gap-3">
                  <span className="mt-1 size-1.5 shrink-0 rounded-full bg-gold-500" />
                  <p className="text-[12.5px] leading-relaxed text-ink-soft">
                    For staffing requirements, include the role, seniority and start date.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-1 size-1.5 shrink-0 rounded-full bg-gold-500" />
                  <p className="text-[12.5px] leading-relaxed text-ink-soft">
                    For projects, describe the outcome you need and any constraints you already know about.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-1 size-1.5 shrink-0 rounded-full bg-gold-500" />
                  <p className="text-[12.5px] leading-relaxed text-ink-soft">
                    Not sure what you need? Say that too. Scoping is part of the conversation.
                  </p>
                </div>
              </div>
              <div className="mt-6 rounded-2xl border border-line bg-white p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-600">Office hours</p>
                <p className="mt-2 text-[12.5px] leading-relaxed text-ink-soft">
                  Monday to Friday, 9:00–18:00 India Standard Time. Messages received outside these hours are answered
                  the next business day.
                </p>
                <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-600">
                  Registered entity
                </p>
                <p className="mt-2 text-[12.5px] leading-relaxed text-ink-soft">
                  {site.legalName}
                  <br />
                  {site.address.line1}
                  <br />
                  {site.address.line2}
                  <br />
                  {site.address.city}, {site.address.state} {site.address.postalCode}
                  <br />
                  {site.address.country} · CIN: {site.cin}
                  <br />
                  SRN {site.srn} · Incorporated {site.incorporatedOn}
                </p>
                <p className="mt-3 text-[12.5px] leading-relaxed text-ink-soft">
                  Prefer WhatsApp? Message us on{" "}
                  <a
                    href={site.whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium text-forest-800 underline decoration-gold-500 underline-offset-2"
                  >
                    {site.phone}
                  </a>
                  .
                </p>
              </div>
            </div>

            <div className="rounded-[1.75rem] border border-line bg-cream-50 p-6 sm:p-9">
              <BusinessEnquiryForm />
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-cream-100 py-20 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <SectionHeading
              eyebrow="FAQ"
              title="Before you write to us."
              description="The questions we are asked most often at first contact."
            />
            <Accordion items={faqs} />
          </div>
        </Container>
      </section>
    </>
  );
}
