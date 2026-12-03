"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { useTranslations } from "@/hooks/use-translations";
import { getPageTitle, getSettingsNavItem } from "@/lib/navigation";
import { cn } from "@/lib/utils";

type AppHeaderProps = {
  action?: ReactNode;
  className?: string;
};

export const AppHeader = React.forwardRef<HTMLElement, AppHeaderProps>(
  function AppHeader({ action, className }, ref) {
    const pathname = usePathname();
    const { t } = useTranslations();
    const pageTitle = getPageTitle(pathname, t);
    const settingsNavItem = getSettingsNavItem(t);
    const SettingsIcon = settingsNavItem.icon;
    const settingsActive = pathname === "/settings" || pathname.startsWith("/settings/");

    return (
      <header
        ref={ref}
        className={cn(
          "sticky top-0 z-30 flex items-center gap-3 px-2 pt-[max(0.75rem,env(safe-area-inset-top,0px))] pb-3 sm:px-3 lg:hidden",
          className,
        )}
      >
        <h1 className="min-w-0 flex-1 truncate text-base font-semibold text-foreground">
          {pageTitle}
        </h1>
        {action}
        <Button
          nativeButton={false}
          variant="ghost"
          size="icon-sm"
          render={
            <Link href="/settings" aria-label={settingsNavItem.label} />
          }
          className={cn(
            "size-10 shrink-0 rounded-xl",
            settingsActive
              ? "bg-primary/10 text-primary hover:bg-primary/15 hover:text-primary"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          <SettingsIcon className="size-5" aria-hidden />
        </Button>
      </header>
    );
  },
);
