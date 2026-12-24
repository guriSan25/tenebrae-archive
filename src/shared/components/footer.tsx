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
    <footer className="border-t border-border bg-surface/65">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href={`/${locale}`}
              className="inline-flex items-center gap-2.5 text-foreground"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-gold/55 bg-obsidian font-display text-base font-bold text-parchment">
                N
              </span>
              <span className="font-display text-lg font-bold tracking-[0.2em]">
                {dict.brand.name}
              </span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
              {dict.footer.description}
            </p>
            <p className="mt-3 font-mono text-[11px] text-patina">
              {dict.legal.demoNotice}
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-gold">
              {dict.footer.explore}
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <Link
                  href={`/${locale}/archive`}
                  className="text-muted transition-colors hover:text-gold"
                >
                  {dict.nav.archive}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/masters`}
                  className="text-muted transition-colors hover:text-gold"
                >
                  {dict.nav.masters}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/exhibitions`}
                  className="text-muted transition-colors hover:text-gold"
                >
                  {dict.nav.exhibitions}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/journal`}
                  className="text-muted transition-colors hover:text-gold"
                >
                  {dict.nav.journal}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/atelier`}
                  className="text-muted transition-colors hover:text-gold"
                >
                  {dict.nav.atelier}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-gold">
              {dict.footer.legal}
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <Link
                  href={`/${locale}/legal/privacy`}
                  className="text-muted transition-colors hover:text-gold"
                >
                  {dict.legal.privacyTitle}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/legal/terms`}
                  className="text-muted transition-colors hover:text-gold"
                >
                  {dict.legal.termsTitle}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/legal/cookies`}
                  className="text-muted transition-colors hover:text-gold"
                >
                  {dict.legal.cookiesTitle}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/legal/attribution`}
                  className="text-muted transition-colors hover:text-gold"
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

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-border pt-6 font-mono text-[11px] text-muted sm:flex-row sm:items-center">
          <p>
            © {year} NOCTURNE · {dict.footer.rights}
          </p>
          <p className="text-gold/80">{dict.footer.architectureNote}</p>
        </div>
      </div>
    </footer>
  );
}
