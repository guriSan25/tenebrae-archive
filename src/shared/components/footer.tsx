"use client";

import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import type { Locale } from "@/shared/i18n/config";
import type { Dictionary } from "@/shared/i18n/dictionaries";
import { useConsentStore } from "@/modules/legal";

interface FooterProps {
  locale: Locale;
  dict: Dictionary;
}

export function Footer({ locale, dict }: FooterProps) {
  const openPreferencesModal = useConsentStore((s) => s.openPreferencesModal);
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-12">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href={`/${locale}`}
              className="inline-flex items-baseline gap-3 text-foreground"
            >
              <span className="font-gothic text-3xl text-foreground">
                Nocturne
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-gold">
                Archive
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              {dict.footer.description}
            </p>
            <p className="mt-4 font-mono text-[11px] text-patina">
              {dict.legal.demoNotice}
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.3em] text-gold">
              {dict.footer.explore}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href={`/${locale}/archive`}
                  className="text-muted transition-colors hover:text-foreground"
                >
                  {dict.nav.archive}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/masters`}
                  className="text-muted transition-colors hover:text-foreground"
                >
                  {dict.nav.masters}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/exhibitions`}
                  className="text-muted transition-colors hover:text-foreground"
                >
                  {dict.nav.exhibitions}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/journal`}
                  className="text-muted transition-colors hover:text-foreground"
                >
                  {dict.nav.journal}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/atelier`}
                  className="text-muted transition-colors hover:text-foreground"
                >
                  {dict.nav.atelier}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.3em] text-gold">
              {dict.footer.legal}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href={`/${locale}/legal/privacy`}
                  className="text-muted transition-colors hover:text-foreground"
                >
                  {dict.legal.privacyTitle}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/legal/terms`}
                  className="text-muted transition-colors hover:text-foreground"
                >
                  {dict.legal.termsTitle}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/legal/cookies`}
                  className="text-muted transition-colors hover:text-foreground"
                >
                  {dict.legal.cookiesTitle}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/legal/attribution`}
                  className="text-muted transition-colors hover:text-foreground"
                >
                  {dict.legal.attributionTitle}
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={openPreferencesModal}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-gold transition-colors hover:text-crimson"
                >
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{dict.legal.manageCookies}</span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-2 border-t border-border pt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-muted sm:flex-row sm:items-center">
          <p>
            © {year} NOCTURNE · {dict.footer.rights}
          </p>
          <p className="text-gold/80">{dict.footer.architectureNote}</p>
        </div>
      </div>
    </footer>
  );
}
