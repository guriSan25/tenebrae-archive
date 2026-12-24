"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { Bookmark, Languages, Menu, Moon, Sun, X } from "lucide-react";
import { getAlternateLocale, type Locale } from "@/shared/i18n/config";
import type { Dictionary } from "@/shared/i18n/dictionaries";
import { useCollectionsStore } from "@/modules/collections";

interface NavbarProps {
  locale: Locale;
  dict: Dictionary;
}

export function Navbar({ locale, dict }: NavbarProps) {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const savedCount = useCollectionsStore((s) => s.savedSlugs.length);

  const [mounted, setMounted] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const altLocale = getAlternateLocale(locale);
  const switchedPath = pathname
    ? pathname.replace(/^\/(es|en)(?=\/|$)/, `/${altLocale}`)
    : `/${altLocale}`;

  const navItems = [
    { href: `/${locale}`, label: dict.nav.home, exact: true },
    { href: `/${locale}/archive`, label: dict.nav.archive, exact: false },
    { href: `/${locale}/masters`, label: dict.nav.masters, exact: false },
    { href: `/${locale}/exhibitions`, label: dict.nav.exhibitions, exact: false },
    { href: `/${locale}/journal`, label: dict.nav.journal, exact: false },
    { href: `/${locale}/atelier`, label: dict.nav.atelier, exact: false },
  ];

  const isActive = (href: string, exact: boolean) => {
    if (!pathname) return false;
    return exact
      ? pathname === href
      : pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href={`/${locale}`}
          className="group flex items-center gap-3 text-foreground"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-gold/55 bg-obsidian font-display text-lg font-bold text-parchment shadow-xs transition-transform group-hover:scale-105">
            N
            <span
              aria-hidden="true"
              className="absolute -right-0.5 -top-0.5 h-2 w-2 rotate-45 bg-crimson"
            />
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-lg font-bold tracking-[0.18em]">
              {dict.brand.name}
            </span>
            <span className="hidden font-mono text-[9px] uppercase tracking-[0.16em] text-gold sm:block">
              {dict.brand.subtitle}
            </span>
          </div>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {navItems.map((item) => {
            const active = isActive(item.href, item.exact);
            const isAtelier = item.href.endsWith("/atelier");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold tracking-wide transition-colors ${
                  active
                    ? "border border-gold/45 bg-gold-soft text-foreground"
                    : "text-muted hover:bg-surface-elevated hover:text-foreground"
                }`}
              >
                {isAtelier && (
                  <Bookmark className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
                )}
                <span>{item.label}</span>
                {isAtelier && mounted && savedCount > 0 && (
                  <span className="rounded-full bg-crimson px-1.5 py-0.2 font-mono text-[10px] text-[#faf6ee]">
                    {savedCount}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={switchedPath}
            aria-label={dict.nav.switchLanguage}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-surface px-3 font-mono text-[11px] font-semibold text-foreground transition-colors hover:border-gold"
          >
            <Languages className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            <span>{locale.toUpperCase()}</span>
            <span className="text-muted">/</span>
            <span className="text-muted">{altLocale.toUpperCase()}</span>
          </Link>

          <button
            type="button"
            onClick={() =>
              setTheme(resolvedTheme === "dark" ? "light" : "dark")
            }
            aria-label={dict.nav.toggleTheme}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-foreground transition-colors hover:border-gold"
          >
            {mounted ? (
              resolvedTheme === "dark" ? (
                <Sun className="h-4 w-4 text-gold" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4 text-crimson" aria-hidden="true" />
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
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-foreground md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-border bg-background px-4 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navItems.map((item) => {
              const active = isActive(item.href, item.exact);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-4 py-2.5 text-sm font-medium ${
                    active
                      ? "bg-gold-soft text-foreground"
                      : "text-muted hover:bg-surface-elevated"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
