import Link from "next/link";
import type { Locale } from "@/shared/i18n/config";
import type { Dictionary } from "@/shared/i18n/dictionaries";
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
    <article className="mx-auto max-w-4xl px-6 py-16 sm:px-10">
      <header className="border-b border-border/70 pb-10">
        <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-gold">
          TENEBRAE · {dict.lastUpdated}
        </p>
        <h1 className="mt-3 font-display text-4xl font-normal tracking-tight text-foreground sm:text-5xl">
          {content.title}
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          {content.subtitle}
        </p>
      </header>

      <div className="mt-10 divide-y divide-border/60">
        {content.sections.map((section) => (
          <section key={section.heading} className="py-8 first:pt-2">
            <h2 className="font-display text-2xl font-normal text-foreground sm:text-3xl">
              {section.heading}
            </h2>
            <div className="mt-3 space-y-3 text-sm leading-loose text-muted sm:text-[15px]">
              {section.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            {section.bullets && (
              <ul className="mt-5 space-y-2 border-l border-gold/40 pl-5 text-sm leading-relaxed text-foreground/85">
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
        className="mt-10 flex flex-wrap gap-2 border-t border-border/70 pt-8"
      >
        {navLinks.map((item) => (
          <Link
            key={item.key}
            href={`/${locale}/legal/${item.key}`}
            className={`px-4 py-2 font-mono text-[10.5px] uppercase tracking-[0.2em] transition-colors ${
              item.key === docKey
                ? "bg-surface-elevated text-gold"
                : "text-muted hover:bg-surface/60 hover:text-foreground"
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </article>
  );
}
