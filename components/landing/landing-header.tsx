"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";

import { BrandLogo } from "@/components/brand-logo";
import { LandingLocaleSwitcher } from "@/components/landing/landing-locale-switcher";
import { Button } from "@/components/ui/button";
import { useLocalizedPath } from "@/hooks/use-localized-path";
import { useTranslations } from "@/hooks/use-translations";
import { cn } from "@/lib/utils";

type LandingHeaderProps = {
  className?: string;
};

const navLinkClassName = cn(
  "text-sm font-medium text-foreground/80 transition-colors duration-150",
  "hover:text-foreground",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
);

export function LandingHeader({ className }: LandingHeaderProps) {
  const { t } = useTranslations();
  const path = useLocalizedPath();
  const pathname = usePathname();
  const menuId = useId();
  const languageLabelId = useId();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState({ open: false, path: pathname });
  const menuOpen = menu.open && menu.path === pathname;

  const setMenuOpen = (next: boolean | ((open: boolean) => boolean)) => {
    setMenu((prev) => {
      const currentOpen = prev.open && prev.path === pathname;
      const open = typeof next === "function" ? next(currentOpen) : next;
      return { open, path: pathname };
    });
  };

  const navItems = [
    { href: path("/#cv"), label: t("landing.footer.buatCv") },
    { href: path("/kalkulator-pph-21"), label: t("landing.footer.pph21") },
    { href: path("/blog"), label: t("landing.header.blog") },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");
    const onChange = () => {
      if (mediaQuery.matches) setMenuOpen(false);
    };

    mediaQuery.addEventListener("change", onChange);
    return () => mediaQuery.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  const isActive = (href: string) => {
    const [itemPath] = href.split("#");
    if (!itemPath || itemPath === "/" || itemPath === path("/")) return false;
    return pathname === itemPath || pathname.startsWith(`${itemPath}/`);
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 flex flex-col pt-[env(safe-area-inset-top,0px)] transition-[background-color,border-color,backdrop-filter,height] duration-200",
        menuOpen
          ? "h-dvh border-b border-border/50 bg-background"
          : scrolled
            ? "border-b border-border/50 bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/70"
            : "border-b border-transparent bg-transparent",
        className,
      )}
    >
      <div className="mx-auto flex h-12 w-full max-w-6xl shrink-0 items-center justify-between gap-4 px-5 sm:h-14 sm:px-8">
        <div className="flex min-w-0 items-center gap-5 sm:gap-6">
          <BrandLogo href={path("/")} size="md" className="shrink-0" />

          <nav
            aria-label={t("common.mainNavigation")}
            className="hidden items-center gap-0.5 md:flex"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  navLinkClassName,
                  "rounded-full px-2.5 py-1.5",
                  isActive(item.href) && "bg-muted font-semibold text-foreground",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="hidden shrink-0 items-center gap-5 md:flex">
          <LandingLocaleSwitcher />
          <div className="flex items-center gap-2">
            <Link href={path("/login")} className={navLinkClassName}>
              {t("landing.header.signIn")}
            </Link>
            <Button
              size="sm"
              render={
                <Link href={path("/register")}>{t("landing.header.getStarted")}</Link>
              }
            />
          </div>
        </div>

        <button
          type="button"
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-md text-foreground/80 transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:hidden"
          aria-expanded={menuOpen}
          aria-controls={menuId}
          aria-label={menuOpen ? t("common.closeMenu") : t("common.openMenu")}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? (
            <X className="size-6" aria-hidden="true" />
          ) : (
            <Menu className="size-6" aria-hidden="true" />
          )}
        </button>
      </div>

      <div
        id={menuId}
        className={cn(
          "min-h-0 flex-1 flex-col md:hidden",
          menuOpen ? "flex" : "hidden",
        )}
      >
        <nav
          aria-label={t("common.mainNavigation")}
          className="mx-auto flex h-full w-full max-w-6xl flex-1 flex-col px-5 pb-[max(1.25rem,env(safe-area-inset-bottom,0px))] pt-2 sm:px-8"
        >
          <div className="flex flex-1 flex-col justify-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "rounded-xl px-3 py-2.5 text-xl font-medium tracking-tight text-foreground/80 transition-colors hover:bg-muted hover:text-foreground",
                  isActive(item.href) && "bg-muted font-semibold text-foreground",
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="flex shrink-0 flex-col gap-4 border-t border-border/50 pt-4">
            <div className="flex items-center justify-between gap-3">
              <span
                id={languageLabelId}
                className="text-sm font-medium text-foreground/80"
              >
                {t("landing.header.language")}
              </span>
              <LandingLocaleSwitcher labelledBy={languageLabelId} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Button
                variant="outline"
                size="lg"
                className="w-full"
                render={
                  <Link href={path("/login")} onClick={closeMenu}>
                    {t("landing.header.signIn")}
                  </Link>
                }
              />
              <Button
                size="lg"
                className="w-full"
                render={
                  <Link href={path("/register")} onClick={closeMenu}>
                    {t("landing.header.getStarted")}
                  </Link>
                }
              />
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
