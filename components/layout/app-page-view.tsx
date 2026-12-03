"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { PageContainer } from "@/components/layout/page-container";
import { PageEmptyState } from "@/components/layout/page-empty-state";
import { PageHeader } from "@/components/layout/page-header";
import { useTranslations } from "@/hooks/use-translations";
import {
  getNavItems,
  getPageMeta,
  getPrimaryActionHref,
  getSettingsNavItem,
  isNavActive,
} from "@/lib/navigation";

type AppPageViewProps = {
  children?: ReactNode;
  showEmpty?: boolean;
};

export function AppPageView({ children, showEmpty = true }: AppPageViewProps) {
  const pathname = usePathname();
  const { t } = useTranslations();
  const meta = getPageMeta(pathname, t);
  const navItem = [...getNavItems(t), getSettingsNavItem(t)].find((item) =>
    isNavActive(pathname, item.href),
  );
  const Icon = navItem?.icon;
  const actionHref = getPrimaryActionHref(pathname);

  const primaryAction = actionHref ? (
    <Button
      nativeButton={false}
      render={<Link href={actionHref} aria-label={meta.primaryAction.ariaLabel} />}
    >
      {meta.primaryAction.label}
    </Button>
  ) : (
    <Button aria-label={meta.primaryAction.ariaLabel}>
      {meta.primaryAction.label}
    </Button>
  );

  return (
    <PageContainer className="space-y-6">
      <PageHeader title={meta.title} />

      {children ??
        (showEmpty ? (
          <PageEmptyState
            icon={Icon}
            title={meta.emptyState.title}
            description={meta.emptyState.description}
            action={primaryAction}
          />
        ) : null)}
    </PageContainer>
  );
}

export function usePagePrimaryAction() {
  const pathname = usePathname();
  const { t } = useTranslations();
  const meta = getPageMeta(pathname, t);
  const actionHref = getPrimaryActionHref(pathname);

  if (!actionHref) {
    return null;
  }

  return (
    <Button
      size="sm"
      nativeButton={false}
      render={<Link href={actionHref} aria-label={meta.primaryAction.ariaLabel} />}
    >
      {meta.primaryAction.label}
    </Button>
  );
}
