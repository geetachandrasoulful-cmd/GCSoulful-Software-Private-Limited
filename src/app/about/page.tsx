import { Compass, Target, Users, Code, Workflow, ShieldCheck } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { SectionHeading, Eyebrow } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { PhotoVisual } from "@/components/ui/photo";
import { BrandGrid } from "@/components/ui/brand-logo";
import { Reveal } from "@/components/ui/reveal";
import { CtaBand } from "@/components/ui/cta-band";
import { StatsBand } from "@/components/home/stats";
import { values, site } from "@/content/site";
import { leadership } from "@/content/leadership";
import { LinkedInIcon } from "@/components/icons";
import { featuredBrandSlugs } from "@/content/brands";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/json-ld";

export const metadata = buildMetadata({
  title: "About Us",
  description:
    "GeetaChandraSoulful Software Private Limited (GCSoulful) is a Bengaluru-based IT services and technology consulting company focused on enterprise integration, IT consulting, software development, AI and technology training. Excellence with Passion.",
  path: "/about",
});

// Registered objects of the company, summarised from the memorandum objects
// carried over from the company's preview site (Company_temp_web).
const registeredFocus = [
  {
    title: "Bespoke software, systems & integration",
    description:
      "Design, develop, test, deploy and maintain bespoke software, databases, APIs and business systems for individuals and enterprises — through consultancy, projects and contract development.",
    chips: ["Bespoke software", "APIs & databases", "Integration", "Testing & support"],
  },
  {
    title: "Technology consultancy, QA & learning delivery",
    description:
      "Technology consultancy, software quality assurance, digital solution assessment, troubleshooting, documentation and technical support — plus training curricula and courseware for programming, website design and testing.",
    chips: ["Technology advisory", "Quality assurance", "Troubleshooting", "Courseware"],
  },
  {
    title: "Partnerships, platforms & business enablement",
    description:
      "Client, vendor and technology-licensing arrangements, intellectual-property licensing, offices and online platforms, and the marketing, administration and customer support that enable the work above.",
    chips: ["Partnerships", "IP & licensing", "Online platforms", "Administration"],
  },
  {
    title: "Practical technology education & training",
    description:
      "Classroom, online and blended training, workshops and skills programmes in software, programming, web development and testing — without representing the company as a recognised educational institution.",
    chips: ["Programming", "Software testing", "Workshops & coaching", "Online & blended"],
  },
  {
    title: "Websites, web applications & digital experiences",
    description:
      "Design, development, redesign, hosting, maintenance and optimisation of websites and web applications — responsive interfaces, content-management features, migration and ongoing support.",
    chips: ["Websites", "Web applications", "Responsive design", "Migration & support"],
  },
  {
    title: "Technology products, tools & after-sales services",
    description:
      "Supply of computers, servers, networking equipment, software and development tools and licensed digital products, with installation, configuration and after-sales services, subject to applicable licences.",
    chips: ["Hardware & tools", "Licensed products", "Installation", "After-sales"],
  },
];

const functions = [
  {
    title: "Delivery",
    description: "Owns engagement scoping, milestones, reporting and the named delivery lead for every client.",
    icon: Workflow,
  },
  {
    title: "Talent",
    description: "Owns sourcing, technical screening, onboarding and the candidate experience.",
    icon: Users,
  },
  {
    title: "Engineering",
    description: "Owns architecture standards, code review, quality gates and technology choices.",
    icon: Code,
  },
  {
    title: "Security & Compliance",
    description: "Owns information handling, access control, contractual controls and audit readiness.",
    icon: ShieldCheck,
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "About Us", href: "/about" },
        ])}
      />

      <PageHero
        eyebrow="About GCSoulful"
        title="Excellence with Passion. Deliver with proof."
        description="GeetaChandraSoulful Software Private Limited (GCSoulful) is a Bengaluru-based IT services and technology consulting company. Our primary focus is enterprise integration and middleware — IBM technologies, MuleSoft and API connectivity — alongside IT consulting, software and web development, AI solutions, workforce services and practical technology training."
        crumbs={[{ label: "About Us" }]}
        actions={
          <>
            <Button href="/contact" variant="gold" size="lg" arrow>
              Talk to us
            </Button>
            <Button href="/services" variant="outline-light" size="lg">
              Explore services
            </Button>
          </>
        }
        aside={
          <PhotoVisual
            src="/images/collaboration.jpg"
            alt="GCSoulful team members smiling and working together with laptops"
            className="aspect-[4/3.3] w-full"
          />
        }
      />

      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <Eyebrow>Our story</Eyebrow>
              <h2 className="mt-5 font-display text-[clamp(1.8rem,3.6vw,2.6rem)] leading-tight font-semibold text-forest-950">
                A company built around two questions clients keep asking.
              </h2>
              <p className="mt-5 text-[14.5px] leading-relaxed text-ink-soft">
                The first is: “can you find us the right engineer?” The second is: “can you build this for us?” Most
                organisations ask both, often in the same quarter, and usually to different suppliers.
              </p>
              <p className="mt-4 text-[14.5px] leading-relaxed text-ink-soft">
                GCSoulful was formed to answer both from one place. We recruit and deploy technology professionals, and
                we deliver software, AI, cloud, security and integration work. The two sides reinforce each other: the
                people we place are screened by practitioners, and the projects we deliver are staffed by people we
                would hire ourselves.
              </p>
              <p className="mt-4 text-[14.5px] leading-relaxed text-ink-soft">
                The company was incorporated on {site.incorporatedOn} (CIN: {site.cin}) with its registered office in{" "}
                {site.address.city}, {site.address.state}. Our stated motto is simple — employment and company growth:
                build real B2B integration, AI and cybersecurity outcomes while building a capable team and a
                sustainable business.
              </p>
              <p className="mt-4 text-[14.5px] leading-relaxed text-ink-soft">
                We are deliberately honest about scale. We will not claim offices, certifications or client logos we do
                not have. What we will claim is a screening standard, a delivery process and a named person accountable
                for the outcome.
              </p>
            </div>
            <Reveal className="relative">
              <PhotoVisual
                src="/images/developers.jpg"
                alt="Engineers working at their desks in a bright modern office"
                className="aspect-[4/3.6] w-full"
              />
              <div className="absolute -bottom-6 left-6 right-6 rounded-2xl border border-line bg-cream-50/95 p-5 shadow-lift backdrop-blur">
                <p className="font-display text-[15px] font-semibold text-forest-950">{`"Excellence with Passion."`}</p>
                <p className="mt-1 text-[11.5px] text-ink-soft">
                  Our operating principle — every engagement should leave your estate stronger.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-cream-100 py-20 sm:py-24">
        <Container>
          <div className="grid gap-4 lg:grid-cols-2">
            <Reveal className="rounded-[1.5rem] border border-line bg-white p-8">
              <span className="grid size-11 place-items-center rounded-xl bg-forest-800 text-gold-400">
                <Compass className="size-5" />
              </span>
              <h2 className="mt-5 font-display text-[1.4rem] font-semibold text-forest-950">Vision</h2>
              <p className="mt-3 text-[14px] leading-relaxed text-ink-soft">
                To become a trusted global technology and workforce solutions partner, empowering organisations through
                innovation, skilled talent and meaningful digital transformation.
              </p>
            </Reveal>
            <Reveal delay={80} className="rounded-[1.5rem] border border-line bg-white p-8">
              <span className="grid size-11 place-items-center rounded-xl bg-forest-800 text-gold-400">
                <Target className="size-5" />
              </span>
              <h2 className="mt-5 font-display text-[1.4rem] font-semibold text-forest-950">Mission</h2>
              <p className="mt-3 text-[14px] leading-relaxed text-ink-soft">
                To connect businesses with the right technology expertise, build capable engineering teams and deliver
                reliable solutions that create lasting value.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Registered focus"
            title="What the company is set up to do."
            description="Summarised from the company's registered objects. Our primary focus is B2B enterprise integration, AI and cybersecurity projects, AI integration of client infrastructure and technology advisory — supported by software, web and training services."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {registeredFocus.map((item, index) => (
              <Reveal
                key={item.title}
                delay={(index % 3) * 60}
                className="flex h-full flex-col rounded-2xl border border-line bg-cream-50 p-6"
              >
                <span className="font-display text-[11px] font-semibold tracking-[0.18em] text-gold-600">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-display text-[15.5px] font-semibold text-forest-950">{item.title}</h3>
                <p className="mt-2 text-[12.5px] leading-relaxed text-ink-soft">{item.description}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5 pt-1">
                  {item.chips.map((chip) => (
                    <li
                      key={chip}
                      className="rounded-full border border-line bg-white px-2.5 py-1 text-[10.5px] font-medium text-ink-soft"
                    >
                      {chip}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-[12.5px] leading-relaxed text-ink-soft/80">
            Core services in practice: Enterprise Integration &amp; Middleware (IBM technologies, MuleSoft, API
            integration and system connectivity) · IT Consulting &amp; Technology Services · Software &amp; Web
            Development · Artificial Intelligence &amp; Machine Learning · Talent Development — technical training,
            mentorship and practical learning.
          </p>
        </Container>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Our values"
            title="Six commitments we can be held to."
            description="These are not posters. Each one describes a behaviour a client or colleague can reasonably expect from us."
          />
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={(index % 3) * 60} className="bg-cream-50 p-6 transition-colors hover:bg-white">
                <span className="font-display text-[11px] font-semibold tracking-[0.18em] text-gold-600">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-display text-[16px] font-semibold text-forest-950">{value.title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-ink-soft">{value.description}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-cream-100 py-16 sm:py-20">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:gap-14">
            <div>
              <Eyebrow>Our toolkit</Eyebrow>
              <h2 className="mt-4 font-display text-[clamp(1.5rem,3vw,2.1rem)] leading-tight font-semibold text-forest-950">
                Built on platforms your teams already run.
              </h2>
              <p className="mt-3 text-[13.5px] leading-relaxed text-ink-soft">
                Our engineers and consultants work across the major clouds, data platforms, AI frameworks and
                enterprise suites. Logos identify capability, not vendor partnership.
              </p>
            </div>
            <BrandGrid
              slugs={featuredBrandSlugs.slice(0, 16)}
              columns="grid-cols-2 sm:grid-cols-3"
              className="lg:grid-cols-4"
            />
          </div>
        </Container>
      </section>

      <section className="bg-cream-50 py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="How we are organised"
            title="Four functions, one accountable lead."
            description="Every engagement has a named delivery lead. Behind that person sit four functions with clear ownership."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {functions.map((item, index) => (
              <Reveal
                key={item.title}
                delay={index * 60}
                className="rounded-2xl border border-line bg-white p-6"
              >
                <span className="grid size-10 place-items-center rounded-xl bg-forest-800/[0.06] text-forest-700">
                  <item.icon className="size-5" strokeWidth={1.7} />
                </span>
                <h3 className="mt-4 font-display text-[15px] font-semibold text-forest-950">{item.title}</h3>
                <p className="mt-2 text-[12.5px] leading-relaxed text-ink-soft">{item.description}</p>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 max-w-2xl text-[12.5px] leading-relaxed text-ink-soft/80">
            Registered entity: {site.legalName} · CIN: {site.cin} · SRN {site.srn} · Incorporated{" "}
            {site.incorporatedOn} · Registered office: {site.address.line1}, {site.address.line2},{" "}
            {site.address.city}, {site.address.state} {site.address.postalCode}, {site.address.country}.
          </p>
        </Container>
      </section>

      <section className="bg-cream-100 py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Meet our leadership"
            title="The minds behind our mission."
            description="Four perspectives. One vision. Our leadership team brings together vision, technology, operations and culture — guiding the company toward dependable solutions, employment and sustainable growth."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {leadership.map((leader, index) => (
              <Reveal
                key={leader.name}
                delay={index * 60}
                className="flex h-full flex-col rounded-[1.5rem] border border-line bg-white p-4"
              >
                <PhotoVisual src={leader.image} alt={leader.imageAlt} className="aspect-[4/5] w-full" />
                <h3 className="mt-5 font-display text-[16px] font-semibold text-forest-950">{leader.name}</h3>
                <p className="mt-1 text-[11.5px] font-semibold tracking-[0.04em] text-gold-600 uppercase">
                  {leader.role}
                </p>
                <p className="mt-2.5 text-[12.5px] leading-relaxed text-ink-soft">{leader.short}</p>
                <p className="mt-2 text-[11.5px] leading-relaxed text-ink-soft/75">{leader.focus}</p>
                {leader.linkedin ? (
                  <a
                    href={leader.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${leader.name} on LinkedIn`}
                    className="mt-4 inline-flex items-center gap-2 pt-1 text-[12px] font-semibold text-forest-800 transition-colors hover:text-gold-600"
                  >
                    <LinkedInIcon className="size-4" /> LinkedIn profile
                  </a>
                ) : null}
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <StatsBand />

      <CtaBand
        eyebrow="Work with us"
        title="A conversation is the fastest way to find out if we fit."
        description="Bring a role, a project or a problem. We will tell you what we can do, what we cannot, and what it would take."
        primary={{ label: "Contact GCSoulful", href: "/contact" }}
        secondary={{ label: "See our services", href: "/services" }}
      />
    </>
  );
}
