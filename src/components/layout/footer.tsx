import Link from "next/link";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import { site, footerNav } from "@/content/site";
import { services } from "@/content/services";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";
import { LinkedInIcon } from "@/components/icons";

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: Array<{ label: string; href: string }>;
}) {
  return (
    <div>
      <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-500">{title}</h3>
      <ul className="mt-4 space-y-2.5">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-[13.5px] text-cream-200/65 transition-colors hover:text-cream-50"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-forest-950 text-cream-200">
      <div className="pointer-events-none absolute -right-40 -top-40 size-[32rem] rounded-full bg-forest-700/25 blur-3xl" />
      <Container className="relative py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <Logo onDark />
            <p className="mt-6 text-[13.5px] leading-relaxed text-cream-200/60">{site.shortDescription}</p>

            <ul className="mt-6 space-y-3 text-[13px] text-cream-200/70">
              <li>
                <a href={`mailto:${site.email}`} className="flex items-center gap-2.5 transition-colors hover:text-gold-400">
                  <Mail className="size-4 text-gold-500" strokeWidth={1.6} />
                  {site.email}
                </a>
              </li>
              <li>
                <a href={`tel:${site.phoneHref}`} className="flex items-center gap-2.5 transition-colors hover:text-gold-400">
                  <Phone className="size-4 text-gold-500" strokeWidth={1.6} />
                  {site.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-gold-500" strokeWidth={1.6} />
                <span>
                  {site.address.line1}
                  <br />
                  {site.address.line2}, {site.address.city}, {site.address.state} {site.address.postalCode},{" "}
                  {site.address.country}
                </span>
              </li>
            </ul>

            <div className="mt-6 flex items-center gap-2">
              <a
                href={site.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="grid size-9 place-items-center rounded-full border border-white/15 text-cream-200/70 transition-colors hover:border-gold-500/60 hover:text-gold-400"
              >
                <LinkedInIcon className="size-4" />
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-2 text-[12px] font-medium text-cream-200/80 transition-colors hover:border-gold-500/60 hover:text-gold-400"
              >
                Talk to us <ArrowUpRight className="size-3.5" />
              </Link>
            </div>
          </div>

          <FooterColumn title="Services" links={footerNav.services} />
          <FooterColumn title="Company" links={footerNav.company} />
          <FooterColumn title="Industries" links={footerNav.industries} />
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 text-[11.5px] text-cream-200/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.legalName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {footerNav.legal.map((link) => (
              <Link key={link.href} href={link.href} className="transition-colors hover:text-cream-100">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <p className="mt-3 text-[10.5px] text-cream-200/30">
          {site.legalName} · CIN: {site.cin}
          {site.gstin ? <> · GSTIN: {site.gstin}</> : null} · Incorporated {site.incorporatedOn}, India
        </p>
      </Container>

      <div className="relative overflow-hidden border-t border-white/5">
        <Container className="py-4">
          <p className="text-center text-[10.5px] tracking-[0.35em] text-cream-200/20 uppercase">
            {services.map((s) => s.shortTitle).join("  ·  ")}
          </p>
        </Container>
      </div>
    </footer>
  );
}
