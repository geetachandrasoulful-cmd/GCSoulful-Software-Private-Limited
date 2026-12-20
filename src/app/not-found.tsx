import Link from "next/link";
import { ArrowRight, Home } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { LogoMark } from "@/components/ui/logo";

const links = [
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Technology", href: "/technology" },
  { label: "Careers", href: "/careers" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-cream-50">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-60" />
      <div className="pointer-events-none absolute -right-40 -top-40 size-[34rem] rounded-full bg-gold-400/10 blur-3xl" />
      <Container className="relative flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
        <LogoMark className="size-14" />
        <p className="mt-8 font-display text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-600">
          Error 404
        </p>
        <h1 className="mt-4 font-display text-[clamp(2.2rem,6vw,3.6rem)] leading-[1.04] font-semibold tracking-[-0.03em] text-forest-950">
          This page went looking for purpose.
        </h1>
        <p className="mt-4 max-w-md text-[14.5px] leading-relaxed text-ink-soft">
          The link may be old, or the page may have moved. Everything important is one click away.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button href="/" size="lg" arrow>
            Back to home
          </Button>
          <Button href="/contact" variant="secondary" size="lg">
            Contact us
          </Button>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-2">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3.5 py-1.5 text-[12px] font-medium text-forest-900 transition-colors hover:border-gold-300 hover:bg-cream-100"
            >
              {link.label}
              <ArrowRight className="size-3 text-ink-soft/50 transition-transform group-hover:translate-x-0.5" />
            </Link>
          ))}
        </div>

        <Link
          href="/"
          className="mt-10 inline-flex items-center gap-2 text-[11.5px] text-ink-soft/70 transition-colors hover:text-forest-800"
        >
          <Home className="size-3.5" /> GCSoulful — Excellence with Passion
        </Link>
      </Container>
    </section>
  );
}
