import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { CtaBand } from "@/components/ui/cta-band";
import { site } from "@/content/site";

export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  list?: string[];
};

export function LegalPage({
  eyebrow,
  title,
  description,
  updated,
  sections,
  contactNote,
}: {
  eyebrow: string;
  title: string;
  description: string;
  updated: string;
  sections: LegalSection[];
  contactNote?: string;
}) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} description={description} crumbs={[{ label: title }]} />

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16">
            <aside className="hidden lg:block">
              <div className="sticky top-28">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-600">On this page</p>
                <nav className="mt-3 space-y-1.5" aria-label="Document sections">
                  {sections.map((section, index) => (
                    <a
                      key={section.heading}
                      href={`#section-${index + 1}`}
                      className="block text-[12px] leading-snug text-ink-soft transition-colors hover:text-forest-900"
                    >
                      {section.heading}
                    </a>
                  ))}
                </nav>
                <p className="mt-6 border-t border-line pt-4 text-[11px] text-ink-soft/70">Last updated {updated}</p>
              </div>
            </aside>

            <div className="max-w-3xl">
              <p className="rounded-xl border border-line bg-cream-50 px-4 py-3 text-[12px] text-ink-soft">
                <span className="font-semibold text-forest-900">Last updated:</span> {updated}. This document is
                written in plain language and applies to {site.legalName}.
              </p>

              <div className="mt-10 space-y-10">
                {sections.map((section, index) => (
                  <section key={section.heading} id={`section-${index + 1}`} className="scroll-mt-28">
                    <h2 className="font-display text-[1.25rem] font-semibold text-forest-950">
                      {index + 1}. {section.heading}
                    </h2>
                    {section.paragraphs?.map((paragraph) => (
                      <p key={paragraph} className="mt-3 text-[13.5px] leading-[1.75] text-ink-soft">
                        {paragraph}
                      </p>
                    ))}
                    {section.list ? (
                      <ul className="mt-4 space-y-2">
                        {section.list.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-ink-soft">
                            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-gold-500" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </section>
                ))}
              </div>

              <div className="mt-12 rounded-2xl border border-line bg-cream-50 p-6">
                <h2 className="font-display text-[15px] font-semibold text-forest-950">Questions about this document</h2>
                <p className="mt-2 text-[13px] leading-relaxed text-ink-soft">
                  {contactNote ??
                    "Write to us and we will respond within a reasonable period. If you are a client or candidate, you can also raise the question with your usual contact."}
                </p>
                <p className="mt-3 text-[13px] text-ink-soft">
                  Email:{" "}
                  <a href={`mailto:${site.email}`} className="font-medium text-forest-800 underline decoration-gold-500 underline-offset-2">
                    {site.email}
                  </a>
                </p>
                <p className="mt-1 text-[13px] text-ink-soft">
                  {site.legalName}, {site.address.city}, {site.address.state}, {site.address.country}.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <CtaBand
        eyebrow="Need clarity?"
        title="We would rather answer the question than have you guess."
        description="Legal and data-protection questions are welcome. Ask directly and we will point you to the right detail."
        primary={{ label: "Contact us", href: "/contact" }}
        secondary={{ label: "Read our services", href: "/services" }}
      />
    </>
  );
}
