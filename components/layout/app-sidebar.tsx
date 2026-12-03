"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";

import { BrandLogo } from "@/components/brand-logo";
import { useTranslations } from "@/hooks/use-translations";
import {
  getAdminNavItem,
  getNavItems,
  getSettingsNavItem,
  isNavActive,
  type NavItem,
} from "@/lib/navigation";
import { prefetchAppRoute } from "@/lib/query/prefetch";
import { cn } from "@/lib/utils";

const menuLinkClass = cn(
  "flex h-10 w-full items-center gap-3 rounded-xl px-3 text-sm font-medium transition-colors",
  "[&_svg]:size-[1.125rem]",
);

function SidebarNavLink({ item }: { item: NavItem }) {
  const pathname = usePathname();
  const queryClient = useQueryClient();
  const active = isNavActive(pathname, item.href);

  return (
    <Link
      href={item.href}
      aria-current={active ? "page" : undefined}
      onMouseEnter={() => prefetchAppRoute(queryClient, item.href)}
      onFocus={() => prefetchAppRoute(queryClient, item.href)}
      className={cn(
        menuLinkClass,
        active
          ? "bg-foreground/[0.06] text-foreground"
          : "text-muted-foreground hover:bg-foreground/[0.04] hover:text-foreground",
      )}
    >
      <item.icon aria-hidden />
      <span className="truncate">{item.label}</span>
    </Link>
  );
}

type AppSidebarProps = {
  isAdmin?: boolean;
};

export function AppSidebar({ isAdmin = false }: AppSidebarProps) {
  const { t } = useTranslations();
  const navItems = getNavItems(t);
  const adminNavItem = getAdminNavItem(t);
  const settingsNavItem = getSettingsNavItem(t);

  return (
    <aside
      className="hidden h-svh w-[17.5rem] shrink-0 flex-col bg-sidebar lg:flex"
      aria-label={t("common.mainNavigation")}
    >
      <div className="px-5 pb-4 pt-6">
        <BrandLogo href="/dashboard" size="lg" />
      </div>

      <nav className="flex-1 space-y-0.5 overflow-y-auto px-3">
        {navItems.map((item) => (
          <SidebarNavLink key={item.href} item={item} />
        ))}
      </nav>

      <div className="space-y-0.5 px-3 pb-5 pt-2">
        {isAdmin ? <SidebarNavLink item={adminNavItem} /> : null}
        <SidebarNavLink item={settingsNavItem} />
      </div>
    </aside>
  );
}
