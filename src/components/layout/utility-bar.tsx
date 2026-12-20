import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { site } from "@/content/site";
import { Container } from "@/components/ui/container";
import { LinkedInIcon } from "@/components/icons";

export function UtilityBar() {
  return (
    <div className="hidden border-b border-white/10 bg-forest-950 text-cream-200/70 md:block">
      <Container className="flex h-9 items-center justify-between text-[11.5px]">
        <div className="flex items-center gap-6">
          <Link href={`mailto:${site.email}`} className="flex items-center gap-2 transition-colors hover:text-gold-400">
            <Mail className="size-3.5" strokeWidth={1.6} />
            {site.email}
          </Link>
          <Link href={`tel:${site.phoneHref}`} className="flex items-center gap-2 transition-colors hover:text-gold-400">
            <Phone className="size-3.5" strokeWidth={1.6} />
            {site.phone}
          </Link>
        </div>
        <div className="flex items-center gap-5">
          <span className="hidden lg:inline">{site.locations.join("  ·  ")}</span>
          <span className="hidden h-3 w-px bg-white/15 lg:inline-block" />
          <Link
            href={site.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-gold-400"
            aria-label="GCSoulful on LinkedIn"
          >
            <LinkedInIcon className="size-3.5" />
          </Link>
        </div>
      </Container>
    </div>
  );
}
