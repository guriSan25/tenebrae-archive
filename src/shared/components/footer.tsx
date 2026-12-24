"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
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
  const portfolioUrl = `https://grimaldi-portfolio-v2-production.up.railway.app/${locale}`;

  return (
    <footer className="relative overflow-hidden border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-12">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href={`/${locale}`}
              className="group inline-flex items-center gap-3 text-foreground"
            >
              <span className="font-gothic text-2xl font-bold tracking-[0.2em] text-foreground transition-colors group-hover:text-gold">
                TENEBRAE
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              {dict.footer.description}
            </p>
            <p className="mt-4 text-xs leading-relaxed text-muted/80">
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
                  className="cursor-pointer text-left text-muted transition-colors hover:text-gold"
                >
                  {dict.legal.manageCookies}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 font-mono text-[10px] uppercase tracking-[0.22em] text-muted sm:flex-row sm:items-center">
          <p>
            © {year} TENEBRAE · {dict.footer.rights}
          </p>

          <a
            href={portfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 text-muted transition-colors hover:text-gold"
          >
            <span>{dict.footer.craftedByPrefix}</span>
            <span className="border-b border-gold/50 pb-0.5 text-foreground transition-colors group-hover:border-gold group-hover:text-gold">
              Grimaldi Solano
            </span>
            <ArrowUpRight
              className="h-3.5 w-3.5 text-gold transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
