"use client";

import Link from "next/link";
import { X } from "lucide-react";

import { ApplicationStatusBadge } from "@/components/applications/application-status-badge";
import { Drawer } from "@/components/motion/drawer";
import { useTranslations } from "@/hooks/use-translations";
import type { AnalyticsApplicationRef } from "@/types/analytics";
import type { ApplicationStatus } from "@/types/applications";

type AnalyticsApplicationDrawerProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  applicationIds: string[];
  applicationIndex: Record<string, AnalyticsApplicationRef>;
};

export function AnalyticsApplicationDrawer({
  open,
  onOpenChange,
  title,
  description,
  applicationIds,
  applicationIndex,
}: AnalyticsApplicationDrawerProps) {
  const { t } = useTranslations();
  const applications = applicationIds
    .map((id) => applicationIndex[id])
    .filter((application): application is AnalyticsApplicationRef => Boolean(application));

  return (
    <Drawer
      open={open}
      onOpenChange={onOpenChange}
      ariaLabel={title}
      className="w-full max-w-md"
    >
      <div className="flex items-start justify-between gap-3 border-b border-border px-4 py-4">
        <div className="min-w-0 space-y-1">
          <h2 className="text-base font-semibold text-foreground">{title}</h2>
          {description ? (
            <p className="text-xs text-muted-foreground">{description}</p>
          ) : null}
          <p className="text-xs text-muted-foreground">
            {applications.length === 1
              ? t("analytics.drawer.applicationOne", { count: applications.length })
              : t("analytics.drawer.applicationMany", { count: applications.length })}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onOpenChange(false)}
          className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-muted/60 hover:text-foreground sm:size-8"
          aria-label={t("analytics.drawer.closeAria")}
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto p-2">
        {applications.length === 0 ? (
          <p className="px-3 py-8 text-center text-sm text-muted-foreground">
            {t("analytics.drawer.empty")}
          </p>
        ) : (
          <ul className="space-y-1">
            {applications.map((application) => (
              <li key={application.id}>
                <Link
                  href={application.href}
                  className="group flex items-start justify-between gap-3 rounded-xl border border-transparent px-3 py-2.5 transition hover:border-border/60 hover:bg-muted/30"
                  onClick={() => onOpenChange(false)}
                >
                  <div className="min-w-0">
                    <p className="truncate text-lg font-semibold text-foreground">
                      {application.position}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-muted-foreground">
                      {application.companyName}
                    </p>
                  </div>
                  <ApplicationStatusBadge
                    status={application.currentStatus as ApplicationStatus}
                  />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Drawer>
  );
}
