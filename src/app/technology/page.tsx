import { ShieldCheck } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { CtaBand } from "@/components/ui/cta-band";
import { PhotoVisual } from "@/components/ui/photo";
import { BrandTile } from "@/components/ui/brand-logo";
import { Icon } from "@/components/icons";
import { TechTabs } from "@/components/sections/tech-tabs";
import { techDomains, roleFamilies } from "@/content/technologies";
import { brandGroups } from "@/content/brands";

export const metadata = buildMetadata({
  title: "Technology",
  description:
    "The technology stack GCSoulful builds in: AI and generative AI, languages, frontend, backend, cloud, DevOps, data, security and enterprise platforms.",
  path: "/technology",
});

export default function TechnologyPage() {
  return (
    <>
      <PageHero
        eyebrow="Technology"
        title="Platforms we build on. Not logos we collect."
        description="Services describe what we do. This page describes the ecosystems we do it in — the frameworks, clouds and platforms our engineers work in every week."
        crumbs={[{ label: "Technology" }]}
        actions={
          <>
            <Button href="/partner-with-us" variant="gold" size="lg" arrow>
              Discuss your stack
            </Button>
            <Button href="/services" variant="outline-light" size="lg">
              Explore services
            </Button>
          </>
        }
        aside={
          <PhotoVisual
            src="/images/data-center.jpg"
            alt="Engineer reviewing servers in a data centre corridor"
            className="aspect-[4/3.3] w-full"
          />
        }
      />

      <section className="bg-cream-50 py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Technology domains"
            title="Nine domains. One engineering standard."
            description="Select a domain to see the platforms and tools our teams work with."
          />
          <div className="mt-12">
            <TechTabs />
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Tools and platforms"
            title="The stack, in full colour."
            description="Every logo below is a platform our engineers have worked in. It is a capability statement, not a partner wall."
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            {brandGroups.map((group, index) => (
              <Reveal
                key={group.id}
                delay={(index % 2) * 50}
                className="rounded-2xl border border-line bg-cream-50 p-6"
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-display text-[15px] font-semibold text-forest-950">{group.name}</h3>
                  <span className="rounded-full border border-line bg-white px-2.5 py-1 text-[10.5px] font-semibold text-ink-soft">
                    {group.slugs.length} platforms
                  </span>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {group.slugs.map((slug) => (
                    <BrandTile key={slug} slug={slug} />
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 max-w-3xl text-[11px] leading-relaxed text-ink-soft/70">
            All product names, logos and brands are the property of their respective owners. Logos are shown to
            identify the technologies our teams work with and do not imply partnership, reseller status, certification
            or endorsement.
          </p>
        </Container>
      </section>

      <section className="bg-cream-100 py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Role families"
            title="The engineering talent behind the stack."
            description="Roles we recruit, screen and deploy across each technology family."
          />
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {roleFamilies.map((family, index) => (
              <Reveal
                key={family.name}
                delay={(index % 2) * 60}
                className="rounded-2xl border border-line bg-cream-50 p-6"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-xl bg-forest-800 text-gold-400">
                      <Icon name={family.icon} className="size-5" />
                    </span>
                    <h3 className="font-display text-[15.5px] font-semibold text-forest-950">{family.name}</h3>
                  </div>
                  <span className="rounded-full border border-line bg-white px-2.5 py-1 text-[10.5px] font-semibold text-ink-soft">
                    {family.roles.length} roles
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {family.roles.map((role) => (
                    <span
                      key={role}
                      className="rounded-md border border-line bg-white px-2 py-1 text-[10.5px] text-ink-soft"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="flex flex-col gap-6 rounded-[1.5rem] border border-line bg-white p-7 sm:flex-row sm:items-start sm:p-9">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-forest-800 text-gold-400">
              <ShieldCheck className="size-5" />
            </span>
            <div>
              <h2 className="font-display text-[1.1rem] font-semibold text-forest-950">
                A note on partnerships and certifications
              </h2>
              <p className="mt-2 max-w-3xl text-[13.5px] leading-relaxed text-ink-soft">
                Technology names on this page describe capability, not reseller or partner status. GCSoulful does not
                claim official AWS, Microsoft, SAP, Salesforce or other vendor partnerships unless a separate,
                documented agreement exists. Where a project requires formal partner involvement, we will say so and
                agree the route with you before contracting.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <CtaBand
        eyebrow="Stack enquiry"
        title="Working in a stack you do not see here?"
        description="Tell us what you run. If we have the depth, we will say so. If we do not, we will tell you that too."
        primary={{ label: "Talk to us", href: "/contact" }}
        secondary={{ label: "See workforce solutions", href: "/workforce-solutions" }}
      />
    </>
  );
}
