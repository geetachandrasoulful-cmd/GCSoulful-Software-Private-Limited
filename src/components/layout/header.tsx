"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X, ArrowRight, Mail, Phone, MapPin } from "lucide-react";
import { mainNav, site, type NavItem } from "@/content/site";
import { Container } from "@/components/ui/container";
import { Logo, LogoMark } from "@/components/ui/logo";
import { Icon, LinkedInIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function MegaPanel({
  item,
  onNavigate,
}: {
  item: NavItem & { children: NonNullable<NavItem["children"]> };
  onNavigate: () => void;
}) {
  const isServices = item.label === "Services";
  return (
    <div className="border-t border-line bg-cream-50">
      <Container className="py-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
          <div className={cn("grid gap-1", isServices ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-4")}>
            {item.children.map((child) => (
              <Link
                key={child.href}
                href={child.href}
                onClick={onNavigate}
                className="group flex items-start gap-3.5 rounded-xl p-3 transition-colors hover:bg-cream-100"
              >
                <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-lg border border-line bg-white text-forest-700 transition-colors group-hover:border-gold-300 group-hover:text-gold-600">
                  <Icon name={child.icon ?? "sparkles"} className="size-[18px]" />
                </span>
                <span>
                  <span className="block font-display text-[13.5px] font-semibold leading-snug text-forest-950">
                    {child.label}
                  </span>
                  <span className="mt-1 block text-[12px] leading-snug text-ink-soft">{child.description}</span>
                </span>
              </Link>
            ))}
          </div>
          <aside className="relative overflow-hidden rounded-2xl bg-forest-900 p-6 text-cream-100">
            <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-50" />
            <div className="relative">
              <LogoMark className="size-9" />
              <p className="mt-4 font-display text-[17px] font-semibold leading-snug text-cream-50">
                Not sure which capability fits?
              </p>
              <p className="mt-2 text-[12.5px] leading-relaxed text-cream-200/70">
                A 30-minute scoping call is usually enough to define the requirement and the right engagement model.
              </p>
              <Link
                href="/contact"
                onClick={onNavigate}
                className="mt-5 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-gold-400 transition-colors hover:text-gold-300"
              >
                Book a scoping call <ArrowRight className="size-3.5" />
              </Link>
            </div>
          </aside>
        </div>
      </Container>
    </div>
  );
}

export function Header() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const activeItem = mainNav.find((item) => item.label === openMenu && item.children);

  return (
    <>
      <header
        ref={headerRef}
        onMouseLeave={() => setOpenMenu(null)}
        className="sticky top-0 z-50 border-b border-line bg-cream-50/90 backdrop-blur-xl"
      >
        <Container className="relative">
          <div className="flex h-16 items-center justify-between gap-4 lg:h-[70px]">
            <Logo />

            <nav aria-label="Primary" className="hidden lg:block">
              <ul className="flex items-center gap-0.5">
                {mainNav.map((item) => {
                  const active = isActive(pathname, item.href);
                  return (
                    <li key={item.label}>
                      {item.children ? (
                        <button
                          type="button"
                          aria-expanded={openMenu === item.label}
                          aria-haspopup="true"
                          onClick={() => setOpenMenu(openMenu === item.label ? null : item.label)}
                          onMouseEnter={() => setOpenMenu(item.label)}
                          onFocus={() => setOpenMenu(item.label)}
                          className={cn(
                            "flex items-center gap-1 rounded-full px-3 py-2 text-[13.5px] font-medium transition-colors",
                            active || openMenu === item.label
                              ? "text-forest-900"
                              : "text-ink-soft hover:text-forest-900",
                          )}
                        >
                          {item.label}
                          <ChevronDown
                            className={cn(
                              "size-3.5 transition-transform duration-200",
                              openMenu === item.label && "rotate-180",
                            )}
                          />
                        </button>
                      ) : (
                        <Link
                          href={item.href}
                          onMouseEnter={() => setOpenMenu(null)}
                          className={cn(
                            "flex items-center rounded-full px-3 py-2 text-[13.5px] font-medium transition-colors",
                            active ? "text-forest-900" : "text-ink-soft hover:text-forest-900",
                          )}
                        >
                          {item.label}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex items-center gap-2">
              <Button href="/partner-with-us" size="sm" className="hidden md:inline-flex">
                Partner With Us
              </Button>
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="grid size-10 place-items-center rounded-full border border-line bg-white text-forest-900 lg:hidden"
                aria-label="Open menu"
                aria-expanded={mobileOpen}
              >
                <Menu className="size-5" />
              </button>
            </div>
          </div>
        </Container>

        {activeItem?.children ? (
          <div className="absolute inset-x-0 top-full hidden shadow-[0_28px_48px_-28px_rgba(10,33,26,0.3)] lg:block">
            <MegaPanel
              item={activeItem as NavItem & { children: NonNullable<NavItem["children"]> }}
              onNavigate={() => setOpenMenu(null)}
            />
          </div>
        ) : null}
      </header>

      {mobileOpen ? (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <button
            type="button"
            aria-label="Close menu"
            className="absolute inset-0 bg-forest-950/50 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute inset-y-0 right-0 flex w-[90%] max-w-sm flex-col overflow-y-auto bg-cream-50">
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <Logo showTagline={false} />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="grid size-9 place-items-center rounded-full border border-line bg-white text-forest-900"
                aria-label="Close menu"
              >
                <X className="size-4.5" />
              </button>
            </div>

            <nav aria-label="Mobile" className="flex-1 px-3 py-4">
              <ul className="space-y-0.5">
                {mainNav.map((item) => (
                  <li key={item.label}>
                    {item.children ? (
                      <>
                        <button
                          type="button"
                          onClick={() => setMobileSection(mobileSection === item.label ? null : item.label)}
                          aria-expanded={mobileSection === item.label}
                          className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-left font-display text-[15px] font-semibold text-forest-950"
                        >
                          {item.label}
                          <ChevronDown
                            className={cn(
                              "size-4 text-ink-soft transition-transform",
                              mobileSection === item.label && "rotate-180",
                            )}
                          />
                        </button>
                        <div
                          className={cn(
                            "grid transition-all duration-300",
                            mobileSection === item.label ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                          )}
                        >
                          <div className="overflow-hidden">
                            <div className="mb-2 ml-2 border-l border-line pl-2">
                              <Link
                                href={item.href}
                                className="block rounded-lg px-3 py-2 text-[13px] font-medium text-forest-800"
                              >
                                All {item.label}
                              </Link>
                              {item.children.map((child) => (
                                <Link
                                  key={child.href}
                                  href={child.href}
                                  className="block rounded-lg px-3 py-2 text-[13px] text-ink-soft"
                                >
                                  {child.label}
                                </Link>
                              ))}
                            </div>
                          </div>
                        </div>
                      </>
                    ) : (
                      <Link
                        href={item.href}
                        className="block rounded-xl px-3 py-3 font-display text-[15px] font-semibold text-forest-950"
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>

              <div className="mt-6 space-y-2 px-1">
                <Button href="/partner-with-us" size="lg" className="w-full" arrow>
                  Partner With Us
                </Button>
                <Button href="/contact" size="lg" variant="secondary" className="w-full">
                  Contact us
                </Button>
              </div>
            </nav>

            <div className="border-t border-line px-5 py-5 text-[12.5px] text-ink-soft">
              <a href={`mailto:${site.email}`} className="flex items-center gap-2 py-1.5">
                <Mail className="size-4 text-gold-600" /> {site.email}
              </a>
              <a href={`tel:${site.phoneHref}`} className="flex items-center gap-2 py-1.5">
                <Phone className="size-4 text-gold-600" /> {site.phone}
              </a>
              <span className="flex items-start gap-2 py-1.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-gold-600" />
                {site.address.city}, {site.address.country}
              </span>
              <a
                href={site.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center gap-2 text-forest-800"
              >
                <LinkedInIcon className="size-4" /> LinkedIn
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
