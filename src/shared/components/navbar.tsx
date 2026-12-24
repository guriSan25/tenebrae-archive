"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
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
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Minimal Architectural Brand Wordmark */}
        <Link
          href={`/${locale}`}
          className="group flex items-baseline gap-2.5 text-foreground"
        >
          <span className="font-mono text-xs font-bold tracking-[0.28em] uppercase">
            NOCTURNE
          </span>
          <span className="hidden font-mono text-[9px] uppercase tracking-[0.22em] text-muted sm:inline">
            ARCHIVE · MMXXVI
          </span>
        </Link>

        {/* Centered Editorial Hairline Links (Zero SaaS Pills) */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {navItems.map((item) => {
            const active = isActive(item.href, item.exact);
            const isAtelier = item.href.endsWith("/atelier");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group relative inline-flex items-center gap-1.5 py-1 font-mono text-[11px] uppercase tracking-[0.2em] transition-colors ${
                  active
                    ? "text-foreground"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {isAtelier && (
                  <Bookmark
                    className="h-3 w-3 text-crimson"
                    aria-hidden="true"
                  />
                )}
                <span>{item.label}</span>
                {isAtelier && mounted && savedCount > 0 && (
                  <span className="font-mono text-[10px] text-gold">
                    ({savedCount})
                  </span>
                )}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[1px] bg-gold transition-transform duration-300 ${
                    active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Right Minimal Controls */}
        <div className="flex items-center gap-4">
          <Link
            href={switchedPath}
            aria-label={dict.nav.switchLanguage}
            className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-muted transition-colors hover:text-gold"
          >
            <span className="text-foreground">{locale.toUpperCase()}</span>
            <span className="mx-1 text-border">/</span>
            <span>{altLocale.toUpperCase()}</span>
          </Link>

          <span aria-hidden="true" className="h-3.5 w-[1px] bg-border" />

          <button
            type="button"
            onClick={() =>
              setTheme(resolvedTheme === "dark" ? "light" : "dark")
            }
            aria-label={dict.nav.toggleTheme}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center text-muted transition-colors hover:text-gold"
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
            className="inline-flex h-8 w-8 items-center justify-center text-foreground md:hidden"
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
        <div className="border-t border-border bg-background px-6 py-5 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {navItems.map((item) => {
              const active = isActive(item.href, item.exact);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`font-mono text-xs uppercase tracking-[0.2em] ${
                    active ? "text-gold" : "text-muted hover:text-foreground"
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
