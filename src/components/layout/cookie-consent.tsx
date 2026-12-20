"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Cookie, X } from "lucide-react";

const STORAGE_KEY = "gc-cookie-consent";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (!stored) {
        const timer = window.setTimeout(() => setVisible(true), 1200);
        return () => window.clearTimeout(timer);
      }
    } catch {
      // localStorage unavailable — do not show the banner.
    }
  }, []);

  const decide = (value: "accepted" | "declined") => {
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch {
      // ignore
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed inset-x-4 bottom-4 z-[70] sm:inset-x-auto sm:right-6 sm:bottom-6 sm:max-w-md">
      <div className="rounded-2xl border border-line bg-cream-50 p-5 shadow-lift">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-full bg-forest-800 text-gold-400">
              <Cookie className="size-4" />
            </span>
            <div>
              <p className="font-display text-sm font-semibold text-forest-950">Cookies on this site</p>
              <p className="mt-1 text-[12.5px] leading-relaxed text-ink-soft">
                We use essential cookies to run the site and optional analytics to understand how it is used. Read our{" "}
                <Link href="/cookie-policy" className="underline decoration-gold-500 underline-offset-2">
                  cookie policy
                </Link>
                .
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => decide("declined")}
            aria-label="Dismiss"
            className="text-ink-soft/60 hover:text-forest-900"
          >
            <X className="size-4" />
          </button>
        </div>
        <div className="mt-4 flex items-center gap-2">
          <button
            type="button"
            onClick={() => decide("accepted")}
            className="rounded-full bg-forest-800 px-4 py-2 text-[12.5px] font-medium text-cream-50 transition-colors hover:bg-forest-700"
          >
            Accept all
          </button>
          <button
            type="button"
            onClick={() => decide("declined")}
            className="rounded-full border border-line px-4 py-2 text-[12.5px] font-medium text-forest-900 transition-colors hover:bg-cream-100"
          >
            Essential only
          </button>
        </div>
      </div>
    </div>
  );
}
