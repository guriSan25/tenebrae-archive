import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import type { Locale } from "@/shared/i18n/config";
import type { Dictionary } from "@/shared/i18n/dictionaries";
import { EditorialBadge } from "@/shared/components/editorialBadge";
import type { LegalDocKey, LegalDocumentContent } from "../model/legalTypes";

interface LegalDocumentViewProps {
  locale: Locale;
  docKey: LegalDocKey;
  content: LegalDocumentContent;
  dict: Dictionary["legal"];
}

export function LegalDocumentView({
  locale,
  docKey,
  content,
  dict,
}: LegalDocumentViewProps) {
  const navLinks: Array<{ key: LegalDocKey; label: string }> = [
    { key: "privacy", label: dict.privacyTitle },
    { key: "terms", label: dict.termsTitle },
    { key: "cookies", label: dict.cookiesTitle },
    { key: "attribution", label: dict.attributionTitle },
  ];

  return (
    <article className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <header className="border-b border-border pb-8">
        <EditorialBadge variant="patina">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{dict.lastUpdated}</span>
        </EditorialBadge>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          {content.title}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
          {content.subtitle}
        </p>
      </header>

      <div className="mt-8 space-y-6">
        {content.sections.map((section) => (
          <section
            key={section.heading}
            className="rounded-2xl border border-border bg-surface p-6"
          >
            <h2 className="font-display text-2xl font-semibold text-foreground">
              {section.heading}
            </h2>
            <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-muted">
              {section.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            {section.bullets && (
              <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-foreground/90">
                {section.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      <nav
        aria-label="Legal documents"
        className="mt-10 flex flex-wrap gap-2.5 border-t border-border pt-6"
      >
        {navLinks.map((item) => (
          <Link
            key={item.key}
            href={`/${locale}/legal/${item.key}`}
            className={`rounded-full px-4 py-2 font-mono text-xs font-semibold transition-colors ${
              item.key === docKey
                ? "bg-crimson text-[#faf6ee]"
                : "border border-border bg-surface text-muted hover:border-gold hover:text-foreground"
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </article>
  );
}
