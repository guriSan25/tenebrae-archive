"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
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

  const [ready, setReady] = useState(false);
  const [editorialOptIn, setEditorialOptIn] = useState(true);

  // Subtle delayed reveal so the opening sanctuary stays completely unobstructed
  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), 1800);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    setEditorialOptIn(preferences.editorialPreferences);
  }, [preferences.editorialPreferences]);

  return (
    <>
      <AnimatePresence>
        {ready && !preferences.decided && (
          <motion.aside
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            aria-label={dict.bannerTitle}
            className="fixed bottom-5 right-5 z-[60] w-[calc(100vw-2.5rem)] max-w-[320px] border border-border/80 bg-background/90 p-4 shadow-[0_18px_50px_-20px_rgba(0,0,0,0.85)] backdrop-blur-xl"
          >
            <div className="flex items-start justify-between gap-3">
              <p className="text-[11px] leading-relaxed text-muted">
                {dict.bannerDescription}{" "}
                <Link
                  href={`/${locale}/legal/cookies`}
                  className="text-foreground/85 underline decoration-gold/50 underline-offset-4 transition-colors hover:text-gold"
                >
                  {locale === "es" ? "Detalles" : "Details"}
                </Link>
              </p>
              <button
                type="button"
                onClick={acceptEssentialOnly}
                aria-label={dict.essentialOnly}
                className="shrink-0 p-0.5 text-muted/70 transition-colors hover:text-foreground"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-3.5 flex items-center justify-end gap-4 border-t border-border/60 pt-3">
              <button
                type="button"
                onClick={acceptEssentialOnly}
                className="cursor-pointer font-mono text-[9.5px] uppercase tracking-[0.2em] text-muted transition-colors hover:text-foreground"
              >
                {dict.essentialOnly}
              </button>
              <button
                type="button"
                onClick={acceptAll}
                className="cursor-pointer border-b border-gold pb-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.22em] text-foreground transition-colors hover:text-gold"
              >
                {dict.acceptAll}
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={dict.preferencesTitle}
            onClick={closePreferencesModal}
            className="fixed inset-0 z-[75] flex items-center justify-center bg-[#050505]/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md border border-gold/35 bg-surface p-7 shadow-2xl"
            >
              <button
                type="button"
                onClick={closePreferencesModal}
                aria-label="Close"
                className="absolute right-5 top-5 border border-border p-1.5 text-muted transition-colors hover:border-gold hover:text-foreground"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <p className="font-mono text-[9.5px] uppercase tracking-[0.28em] text-gold">
                TENEBRAE · {locale === "es" ? "PRIVACIDAD" : "PRIVACY"}
              </p>
              <h3 className="mt-2 font-display text-3xl font-normal text-foreground">
                {dict.preferencesTitle}
              </h3>

              <div className="mt-6 space-y-4 text-xs">
                <div className="border border-border bg-background p-4">
                  <div className="flex items-center justify-between">
                    <strong className="text-sm font-medium text-foreground">
                      {dict.necessaryLabel}
                    </strong>
                    <span className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-patina">
                      {locale === "es" ? "Activo" : "Active"}
                    </span>
                  </div>
                  <p className="mt-1.5 text-muted">{dict.necessaryDesc}</p>
                </div>

                <label className="block cursor-pointer border border-border bg-background p-4">
                  <div className="flex items-center justify-between">
                    <strong className="text-sm font-medium text-foreground">
                      {dict.preferencesLabel}
                    </strong>
                    <input
                      type="checkbox"
                      checked={editorialOptIn}
                      onChange={(e) => setEditorialOptIn(e.target.checked)}
                      className="h-4 w-4 accent-crimson"
                    />
                  </div>
                  <p className="mt-1.5 text-muted">{dict.preferencesDesc}</p>
                </label>
              </div>

              <div className="mt-7 flex justify-end gap-3">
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
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
