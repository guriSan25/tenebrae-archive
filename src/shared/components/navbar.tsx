"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { Bookmark, Menu, Moon, Sun, X } from "lucide-react";
import { getAlternateLocale, type Locale } from "@/shared/i18n/config";
import type { Dictionary } from "@/shared/i18n/dictionaries";
import { useCollectionsStore } from "@/modules/collections";

interface NavbarProps {
  locale: Locale;
  dict: Dictionary;
}

export function Navbar({ locale, dict }: NavbarProps) {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const { resolvedTheme, setTheme } = useTheme();
  const savedCount = useCollectionsStore((s) => s.savedSlugs.length);

  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const altLocale = getAlternateLocale(locale);
  const switchedPath = pathname
    ? pathname.replace(/^\/(es|en)(?=\/|$)/, `/${altLocale}`)
    : `/${altLocale}`;

  const navItems = [
    { roman: "I", href: `/${locale}/archive`, label: dict.nav.archive },
    { roman: "II", href: `/${locale}/masters`, label: dict.nav.masters },
    { roman: "III", href: `/${locale}/exhibitions`, label: dict.nav.exhibitions },
    { roman: "IV", href: `/${locale}/journal`, label: dict.nav.journal },
    { roman: "V", href: `/${locale}/atelier`, label: dict.nav.atelier },
  ];

  const isActive = (href: string) => {
    if (!pathname) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-border/80 bg-background/88 shadow-[0_12px_40px_-24px_rgba(0,0,0,0.85)] backdrop-blur-xl"
          : "border-b border-border/35 bg-background/65 backdrop-blur-md"
      }`}
    >
      {/* Subtle Golden Reading Progress Hairline */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX: smoothProgress }}
          className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] origin-left bg-gradient-to-r from-crimson via-gold to-gold/40"
        />
      )}

      <div
        className={`mx-auto flex max-w-7xl items-center justify-between px-5 transition-[height] duration-500 sm:px-8 lg:px-10 ${
          scrolled ? "h-16" : "h-20"
        }`}
      >
        {/* Sculptural TENEBRAE Gothic Crest & Wordmark */}
        <Link
          href={`/${locale}`}
          className="group flex items-center gap-3.5 text-foreground"
        >
          <span className="relative flex h-9 w-9 shrink-0 items-center justify-center border border-gold/45 bg-obsidian transition-colors duration-300 group-hover:border-gold">
            <svg
              viewBox="0 0 36 36"
              aria-hidden="true"
              className="h-7 w-7 text-gold transition-transform duration-500 group-hover:rotate-45"
            >
              <polygon
                points="18,2 34,18 18,34 2,18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeOpacity="0.65"
              />
              <polygon
                points="18,7 22,18 18,29 14,18"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.9"
                strokeOpacity="0.45"
              />
              <circle cx="18" cy="18" r="2.2" fill="#9E2428" />
            </svg>
          </span>

          <span className="flex flex-col leading-none">
            <span className="font-gothic text-lg font-bold tracking-[0.22em] text-foreground transition-colors duration-300 group-hover:text-gold sm:text-xl">
              TENEBRAE
            </span>
            <span className="mt-1 hidden font-mono text-[8.5px] uppercase tracking-[0.34em] text-muted sm:block">
              {locale === "es" ? "Santuario de Arte" : "House of Shadow"}
            </span>
          </span>
        </Link>

        {/* Centered Museum Gallery Navigation with Gliding Gold Indicator */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {navItems.map((item) => {
            const active = isActive(item.href);
            const isAtelier = item.href.endsWith("/atelier");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group relative inline-flex items-baseline gap-1.5 py-2 font-mono text-[11px] uppercase tracking-[0.2em] transition-colors duration-300 ${
                  active
                    ? "text-foreground"
                    : "text-muted hover:text-foreground"
                }`}
              >
                <span className="text-[9px] text-gold/70 transition-colors group-hover:text-gold">
                  {item.roman}
                </span>
                {isAtelier && (
                  <Bookmark
                    className="h-3 w-3 self-center text-crimson"
                    aria-hidden="true"
                  />
                )}
                <span>{item.label}</span>
                {isAtelier && mounted && savedCount > 0 && (
                  <span className="text-[10px] text-gold">({savedCount})</span>
                )}

                {active ? (
                  <motion.span
                    layoutId="tenebrae-nav-underline"
                    aria-hidden="true"
                    transition={{
                      type: "spring",
                      stiffness: 320,
                      damping: 30,
                    }}
                    className="absolute inset-x-0 bottom-0 h-[1.5px] bg-gradient-to-r from-transparent via-gold to-transparent"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[1px] origin-center scale-x-0 bg-gold/60 transition-transform duration-300 group-hover:scale-x-100"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Architectural Utility Controls */}
        <div className="flex items-center gap-4">
          <Link
            href={switchedPath}
            aria-label={dict.nav.switchLanguage}
            className="inline-flex items-center gap-1.5 border border-border/70 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-muted transition-colors hover:border-gold hover:text-gold"
          >
            <span className="text-foreground">{locale.toUpperCase()}</span>
            <span className="text-border">/</span>
            <span>{altLocale.toUpperCase()}</span>
          </Link>

          <button
            type="button"
            onClick={() =>
              setTheme(resolvedTheme === "dark" ? "light" : "dark")
            }
            aria-label={dict.nav.toggleTheme}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-transparent text-muted transition-colors hover:border-border hover:text-gold"
          >
            {mounted ? (
              resolvedTheme === "dark" ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )
            ) : (
              <span className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? dict.nav.closeMenu : dict.nav.openMenu}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center border border-border/70 text-foreground transition-colors hover:border-gold lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Animated Atmospheric Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-border bg-background/98 backdrop-blur-xl lg:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="mx-auto flex max-w-7xl flex-col divide-y divide-border/60 px-6 py-4"
            >
              {navItems.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-baseline justify-between py-4 font-display text-2xl transition-colors ${
                      active
                        ? "italic text-gold"
                        : "text-foreground/85 hover:text-gold"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-[10px] tracking-[0.28em] text-muted">
                      {item.roman}
                    </span>
                  </Link>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
