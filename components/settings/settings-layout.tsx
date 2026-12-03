"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

import { PageContainer } from "@/components/layout/page-container";
import { useTranslations } from "@/hooks/use-translations";
import { cn } from "@/lib/utils";

export type SettingsSection = "account" | "profile" | "preferences";

const SECTIONS: SettingsSection[] = ["account", "profile", "preferences"];

type SettingsLayoutProps = {
  children: ReactNode;
};

export function SettingsLayout({ children }: SettingsLayoutProps) {
  const { t } = useTranslations();
  const pathname = usePathname();

  return (
    <PageContainer size="full" className="flex h-full flex-col gap-8 py-8 lg:gap-10 lg:py-10">
      <div className="space-y-1">
        <h1 className="font-heading text-2xl font-semibold tracking-tight text-foreground">
          {t("settings.title")}
        </h1>
      </div>

      <div className="flex min-h-0 flex-1 flex-col gap-8 lg:flex-row lg:gap-12">
        <nav
          aria-label={t("settings.sections.label")}
          className="flex shrink-0 gap-1 overflow-x-auto lg:w-52 lg:flex-col lg:overflow-visible"
        >
          {SECTIONS.map((section) => {
            const href =
              section === "account" ? "/settings" : `/settings/${section}`;
            const active =
              section === "account"
                ? pathname === "/settings"
                : pathname === href || pathname.startsWith(`${href}/`);

            return (
              <Link
                key={section}
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex min-h-10 shrink-0 items-center rounded-xl px-3 text-sm font-medium transition-colors lg:min-h-0 lg:py-2",
                  active
                    ? "bg-foreground/[0.06] text-foreground"
                    : "text-muted-foreground hover:bg-foreground/[0.04] hover:text-foreground",
                )}
              >
                {t(`settings.sections.${section}`)}
              </Link>
            );
          })}
        </nav>

        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </PageContainer>
  );
}
