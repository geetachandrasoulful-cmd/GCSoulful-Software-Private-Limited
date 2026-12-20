import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CircleCheck, Clock, MapPin } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { jobs, getJob } from "@/content/jobs";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { PhotoVisual } from "@/components/ui/photo";
import { SectionHeading } from "@/components/ui/section-heading";
import { CtaBand } from "@/components/ui/cta-band";
import { Accordion } from "@/components/ui/accordion";
import { CandidateForm } from "@/components/forms/candidate-form";
import { Icon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { jobPostingSchema, breadcrumbSchema } from "@/lib/schema";
import { formatDate } from "@/content/insights";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return jobs.map((job) => ({ slug: job.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const job = getJob(slug);
  if (!job) return buildMetadata({ title: "Role not found", description: "", path: "/careers" });
  return buildMetadata({
    title: job.title,
    description: job.summary,
    path: `/careers/${job.slug}`,
    keywords: [job.title, job.department, ...job.skills],
  });
}

export default async function JobDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const job = getJob(slug);
  if (!job) notFound();

  const related = jobs.filter((item) => item.slug !== job.slug).slice(0, 3);
  const faqs = [
    {
      question: "What is the interview process for this role?",
      answer:
        "A short intro call, a practical technical assessment relevant to the role, and a conversation with the practice lead. For client-facing roles there may be a final conversation with the client team.",
    },
    {
      question: "Is this role open to remote candidates?",
      answer: `The work mode for this role is ${job.mode}. Where the role is hybrid or on-site, the location listed (${job.location}) is the primary base.`,
    },
    {
      question: "How long does the process usually take?",
      answer:
        "For most roles, two to three weeks from application to offer, depending on interview availability. We will tell you if the timeline changes.",
    },
  ];

  return (
    <>
      <JsonLd
        data={[
          jobPostingSchema(job),
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Careers", href: "/careers" },
            { name: job.title, href: `/careers/${job.slug}` },
          ]),
        ]}
      />

      <PageHero
        eyebrow={job.department}
        title={job.title}
        description={job.summary}
        crumbs={[{ label: "Careers", href: "/careers" }, { label: job.title }]}
        meta={
          <div className="flex flex-wrap items-center gap-3 text-[12px] text-cream-200/70">
            <span className="flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5">
              <MapPin className="size-3.5 text-gold-400" /> {job.location}
            </span>
            <span className="flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5">
              <Clock className="size-3.5 text-gold-400" /> {job.mode}
            </span>
            <span className="rounded-full border border-white/15 px-3 py-1.5">{job.type}</span>
            <span className="rounded-full border border-white/15 px-3 py-1.5">{job.experience}</span>
            <span className="rounded-full border border-white/15 px-3 py-1.5">Posted {formatDate(job.posted)}</span>
          </div>
        }
        aside={
          <PhotoVisual
            src="/images/developers.jpg"
            alt="Engineers collaborating at their desks in a bright office"
            className="aspect-[4/3.3] w-full"
          />
        }
      />

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            <div>
              <Link
                href="/careers"
                className="inline-flex items-center gap-2 text-[12.5px] font-medium text-ink-soft transition-colors hover:text-forest-800"
              >
                <ArrowLeft className="size-3.5" /> All open roles
              </Link>

              <div className="mt-8">
                <h2 className="font-display text-[1.35rem] font-semibold text-forest-950">About the role</h2>
                <p className="mt-3 text-[14.5px] leading-relaxed text-ink-soft">{job.summary}</p>
                <p className="mt-3 text-[14.5px] leading-relaxed text-ink-soft">
                  This is a {job.type.toLowerCase()} position based in {job.location} ({job.mode.toLowerCase()}), at{" "}
                  {job.experience} of experience. You will work with a named delivery lead and a team that reviews its
                  own work.
                </p>
              </div>

              <div className="mt-10">
                <h2 className="font-display text-[1.35rem] font-semibold text-forest-950">What you will do</h2>
                <ul className="mt-4 space-y-2.5">
                  {job.responsibilities.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-ink-soft">
                      <CircleCheck className="mt-0.5 size-4 shrink-0 text-forest-600" strokeWidth={1.9} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10">
                <h2 className="font-display text-[1.35rem] font-semibold text-forest-950">What we are looking for</h2>
                <ul className="mt-4 space-y-2.5">
                  {job.requirements.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-ink-soft">
                      <CircleCheck className="mt-0.5 size-4 shrink-0 text-forest-600" strokeWidth={1.9} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {job.niceToHave.length ? (
                <div className="mt-10">
                  <h2 className="font-display text-[1.35rem] font-semibold text-forest-950">Nice to have</h2>
                  <ul className="mt-4 space-y-2.5">
                    {job.niceToHave.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-ink-soft">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-gold-500" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <div className="mt-10">
                <h2 className="font-display text-[1.35rem] font-semibold text-forest-950">Skills</h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {job.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-line bg-cream-50 px-3 py-1.5 text-[11.5px] font-medium text-forest-800"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-12 rounded-2xl border border-line bg-cream-50 p-6">
                <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-gold-600">Equal opportunity</p>
                <p className="mt-2 text-[12.5px] leading-relaxed text-ink-soft">
                  GCSoulful hires on capability and potential. We do not discriminate on the basis of gender, age,
                  religion, caste, disability or any other protected characteristic. If you need an accommodation during
                  the process, tell us and we will arrange it.
                </p>
              </div>
            </div>

            <aside className="space-y-5">
              <div className="rounded-[1.5rem] border border-line bg-cream-50 p-6">
                <h2 className="font-display text-[15px] font-semibold text-forest-950">Role summary</h2>
                <dl className="mt-4 space-y-3">
                  {[
                    { term: "Department", value: job.department },
                    { term: "Experience", value: job.experience },
                    { term: "Location", value: job.location },
                    { term: "Work mode", value: job.mode },
                    { term: "Type", value: job.type },
                    { term: "Level", value: job.experienceLevel },
                  ].map((row) => (
                    <div
                      key={row.term}
                      className="flex items-center justify-between gap-4 border-b border-line pb-2.5 last:border-0 last:pb-0"
                    >
                      <dt className="text-[12px] text-ink-soft">{row.term}</dt>
                      <dd className="text-right text-[12.5px] font-medium text-forest-950">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="rounded-[1.5rem] border border-line bg-white p-6">
                <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-gold-600">Not the right fit?</p>
                <p className="mt-2 text-[12.5px] leading-relaxed text-ink-soft">
                  Send a speculative application and we will keep your profile for upcoming roles.
                </p>
                <Link
                  href="/careers#apply"
                  className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-forest-800 transition-colors hover:text-gold-600"
                >
                  Submit a general profile
                </Link>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <section id="apply" className="scroll-mt-24 bg-cream-50 py-20 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
            <SectionHeading
              eyebrow="Apply"
              title={`Apply for ${job.title}`}
              description="Submit your profile and our recruitment team will review it against the brief. We reply to every applicant."
            />
            <div className="rounded-[1.5rem] border border-line bg-white p-6 sm:p-8">
              <CandidateForm defaultRole={job.title} />
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <SectionHeading eyebrow="FAQ" title="Questions about applying." />
            <Accordion items={faqs} />
          </div>
        </Container>
      </section>

      <section className="bg-cream-50 py-16 sm:py-20">
        <Container>
          <div className="flex items-end justify-between gap-6">
            <h2 className="font-display text-[1.4rem] font-semibold text-forest-950">Other open roles</h2>
            <Link href="/careers" className="text-[12.5px] font-semibold text-forest-800 hover:text-gold-600">
              All roles
            </Link>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/careers/${item.slug}`}
                className="group rounded-2xl border border-line bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-gold-300 hover:shadow-soft"
              >
                <span className="flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-forest-700">
                  <Icon name="briefcase" className="size-3.5" /> {item.department}
                </span>
                <h3 className="mt-2.5 font-display text-[14px] font-semibold text-forest-950">{item.title}</h3>
                <p className="mt-1 text-[11.5px] text-ink-soft">
                  {item.location} · {item.mode}
                </p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand
        eyebrow="Careers"
        title="Good work, done properly."
        description="If you did not find the right role, send your profile. We hire ahead of demand when the person is strong enough."
        primary={{ label: "See all open roles", href: "/careers" }}
        secondary={{ label: "Contact us", href: "/contact" }}
      />
    </>
  );
}
