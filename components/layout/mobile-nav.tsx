"use client";

import { useQueryClient } from "@tanstack/react-query";
import { Ellipsis } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";

import { BottomSheet } from "@/components/motion/bottom-sheet";
import { useTranslations } from "@/hooks/use-translations";
import {
  getAdminNavItem,
  getMoreNavItems,
  getPrimaryNavItems,
  isNavActive,
  type NavItem,
} from "@/lib/navigation";
import { prefetchAppRoute } from "@/lib/query/prefetch";
import { cn } from "@/lib/utils";

const tabClassName = cn(
  "flex min-w-0 flex-1 flex-col items-center justify-center gap-1.5 px-1 text-xs font-medium transition-colors",
);

type MobileBottomNavProps = React.ComponentPropsWithoutRef<"nav"> & {
  isAdmin?: boolean;
};

export const MobileBottomNav = React.forwardRef<
  HTMLElement,
  MobileBottomNavProps
>(function MobileBottomNav({ className, isAdmin = false, ...props }, ref) {
  const pathname = usePathname();
  const { t } = useTranslations();
  const queryClient = useQueryClient();
  const primaryItems = getPrimaryNavItems(t);
  const moreItems = [
    ...getMoreNavItems(t),
    ...(isAdmin ? [getAdminNavItem(t)] : []),
  ];
  const [more, setMore] = React.useState({ open: false, path: pathname });
  const moreOpen = more.open && more.path === pathname;
  const moreActive = moreItems.some((item) => isNavActive(pathname, item.href));

  const setMoreOpen = (next: boolean | ((open: boolean) => boolean)) => {
    setMore((prev) => {
      const currentOpen = prev.open && prev.path === pathname;
      const open = typeof next === "function" ? next(currentOpen) : next;
      return { open, path: pathname };
    });
  };

  return (
    <>
      <nav
        ref={ref}
        aria-label={t("common.mainNavigation")}
        className={cn(
          "fixed inset-x-0 bottom-0 z-[60] border-t border-border/40 bg-background lg:hidden",
          className,
        )}
        style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
        {...props}
      >
        <div className="flex h-16 w-full items-stretch">
          {primaryItems.map((item) => (
            <MobileNavTab
              key={item.href}
              item={item}
              active={isNavActive(pathname, item.href)}
              onPrefetch={() => prefetchAppRoute(queryClient, item.href)}
            />
          ))}
          <button
            type="button"
            aria-expanded={moreOpen}
            aria-haspopup="dialog"
            aria-label={t("nav.more.label")}
            onClick={() => setMoreOpen((open) => !open)}
            className={cn(
              tabClassName,
              moreActive || moreOpen
                ? "text-primary"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <Ellipsis className="size-5 shrink-0" aria-hidden />
            <span className="w-full truncate text-center">
              {t("nav.more.shortLabel")}
            </span>
          </button>
        </div>
      </nav>

      <BottomSheet
        open={moreOpen}
        onOpenChange={setMoreOpen}
        ariaLabel={t("nav.more.sheetTitle")}
        wrapperClassName="bottom-[max(4rem,var(--app-mobile-bottom-nav-height,4rem))]"
      >
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden px-4 pb-5 pt-2">
          <div className="space-y-1 border-b border-border/60 pb-4">
            <h2 className="text-lg font-semibold text-foreground">
              {t("nav.more.sheetTitle")}
            </h2>
            <p className="text-sm text-muted-foreground">
              {t("nav.more.sheetDescription")}
            </p>
          </div>

          <ul className="mt-4 space-y-2">
            {moreItems.map((item) => {
              const active = isNavActive(pathname, item.href);

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onMouseEnter={() => prefetchAppRoute(queryClient, item.href)}
                    onFocus={() => prefetchAppRoute(queryClient, item.href)}
                    onClick={() => setMoreOpen(false)}
                    className={cn(
                      "flex w-full items-start gap-3 rounded-xl border p-4 text-left transition-colors",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      active
                        ? "border-border bg-foreground/[0.06] text-foreground"
                        : "border-border/60 bg-card text-foreground hover:border-border hover:bg-foreground/[0.04]",
                    )}
                  >
                    <item.icon
                      className="mt-0.5 size-5 shrink-0 text-muted-foreground"
                      aria-hidden
                    />
                    <span className="min-w-0">
                      <span className="block font-medium">{item.label}</span>
                      <span className="mt-1 block text-sm text-muted-foreground">
                        {item.description}
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </BottomSheet>
    </>
  );
});

function MobileNavTab({
  item,
  active,
  onPrefetch,
}: {
  item: NavItem;
  active: boolean;
  onPrefetch: () => void;
}) {
  return (
    <Link
      href={item.href}
      aria-current={active ? "page" : undefined}
      onMouseEnter={onPrefetch}
      onFocus={onPrefetch}
      className={cn(
        tabClassName,
        active
          ? "text-primary"
          : "text-muted-foreground hover:text-foreground",
      )}
    >
      <item.icon className="size-5 shrink-0" aria-hidden />
      <span className="w-full truncate text-center">
        {item.shortLabel ?? item.label}
      </span>
    </Link>
  );
}
