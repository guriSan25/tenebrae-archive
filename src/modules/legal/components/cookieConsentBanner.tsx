"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ShieldCheck, X } from "lucide-react";
import type { Locale } from "@/shared/i18n/config";
import type { Dictionary } from "@/shared/i18n/dictionaries";
import { EditorialButton } from "@/shared/components/editorialButton";
import { useConsentStore } from "../store/useConsentStore";

interface CookieConsentBannerProps {
  locale: Locale;
  dict: Dictionary["legal"];
}

export function CookieConsentBanner({
  locale,
  dict,
}: CookieConsentBannerProps) {
  const {
    preferences,
    modalOpen,
    acceptAll,
    acceptEssentialOnly,
    saveCustom,
    closePreferencesModal,
  } = useConsentStore();

  const [mounted, setMounted] = useState(false);
  const [editorialOptIn, setEditorialOptIn] = useState(true);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setEditorialOptIn(preferences.editorialPreferences);
  }, [preferences.editorialPreferences]);

  if (!mounted) return null;

  return (
    <>
      {!preferences.decided && (
        <aside
          aria-label={dict.bannerTitle}
          className="fixed bottom-4 left-4 right-4 z-[60] mx-auto max-w-4xl rounded-2xl border border-gold/40 bg-surface/95 p-5 shadow-2xl backdrop-blur-md"
        >
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div className="flex items-start gap-3">
              <ShieldCheck
                className="mt-0.5 h-5 w-5 shrink-0 text-gold"
                aria-hidden="true"
              />
              <div>
                <p className="font-display text-lg font-semibold text-foreground">
                  {dict.bannerTitle}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-muted">
                  {dict.bannerDescription}{" "}
                  <Link
                    href={`/${locale}/legal/cookies`}
                    className="font-semibold text-gold underline"
                  >
                    {dict.cookiesTitle}
                  </Link>
                </p>
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2">
              <EditorialButton
                variant="outline"
                size="sm"
                onClick={acceptEssentialOnly}
              >
                {dict.essentialOnly}
              </EditorialButton>
              <EditorialButton size="sm" onClick={acceptAll}>
                {dict.acceptAll}
              </EditorialButton>
            </div>
          </div>
        </aside>
      )}

      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={dict.preferencesTitle}
          onClick={closePreferencesModal}
          className="fixed inset-0 z-[75] flex items-center justify-center bg-obsidian/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-2xl border border-gold/40 bg-surface p-6 shadow-2xl"
          >
            <button
              type="button"
              onClick={closePreferencesModal}
              aria-label="Close"
              className="absolute right-4 top-4 rounded-full border border-border p-1.5 text-muted hover:text-foreground"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <h3 className="font-display text-2xl font-semibold text-foreground">
              {dict.preferencesTitle}
            </h3>

            <div className="mt-5 space-y-4 text-xs">
              <div className="rounded-xl border border-border bg-background p-4">
                <div className="flex items-center justify-between">
                  <strong className="text-sm text-foreground">
                    {dict.necessaryLabel}
                  </strong>
                  <span className="font-mono text-[10px] text-patina">ON</span>
                </div>
                <p className="mt-1 text-muted">{dict.necessaryDesc}</p>
              </div>

              <label className="block cursor-pointer rounded-xl border border-border bg-background p-4">
                <div className="flex items-center justify-between">
                  <strong className="text-sm text-foreground">
                    {dict.preferencesLabel}
                  </strong>
                  <input
                    type="checkbox"
                    checked={editorialOptIn}
                    onChange={(e) => setEditorialOptIn(e.target.checked)}
                    className="h-4 w-4 accent-crimson"
                  />
                </div>
                <p className="mt-1 text-muted">{dict.preferencesDesc}</p>
              </label>
            </div>

            <div className="mt-6 flex justify-end gap-2">
              <EditorialButton
                variant="outline"
                size="sm"
                onClick={acceptEssentialOnly}
              >
                {dict.essentialOnly}
              </EditorialButton>
              <EditorialButton
                size="sm"
                onClick={() => saveCustom(editorialOptIn)}
              >
                {dict.savePreferences}
              </EditorialButton>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
