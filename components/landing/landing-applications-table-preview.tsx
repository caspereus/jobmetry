"use client";

import { ApplicationStatusBadge } from "@/components/applications/application-status-badge";
import { useTranslations } from "@/hooks/use-translations";
import { localeToIntl } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import type { ApplicationStatus } from "@/types/applications";

type NextKey = "panelInterview" | "recruiterCall" | "respondByFri" | "followUpMon";

type PreviewRow = {
  company: string;
  position: string;
  status: ApplicationStatus;
  applied: Date;
  location: string | "hybrid";
  nextKey: NextKey | null;
};

const previewRows: PreviewRow[] = [
  {
    company: "Unilever",
    position: "Marketing Manager",
    status: "interviewing",
    applied: new Date(Date.UTC(2026, 2, 4)),
    location: "Jakarta",
    nextKey: "panelInterview",
  },
  {
    company: "Accenture",
    position: "Account Executive",
    status: "screening",
    applied: new Date(Date.UTC(2026, 2, 2)),
    location: "Jakarta",
    nextKey: "recruiterCall",
  },
  {
    company: "Siloam Hospitals",
    position: "Registered Nurse",
    status: "offer",
    applied: new Date(Date.UTC(2026, 1, 18)),
    location: "Bandung",
    nextKey: "respondByFri",
  },
  {
    company: "Bank Mandiri",
    position: "Relationship Manager",
    status: "applied",
    applied: new Date(Date.UTC(2026, 1, 28)),
    location: "Jakarta",
    nextKey: "followUpMon",
  },
  {
    company: "Ruangguru",
    position: "Content Specialist",
    status: "waiting",
    applied: new Date(Date.UTC(2026, 1, 12)),
    location: "Surabaya",
    nextKey: null,
  },
  {
    company: "IKEA Indonesia",
    position: "Sales Associate",
    status: "rejected",
    applied: new Date(Date.UTC(2026, 0, 30)),
    location: "hybrid",
    nextKey: null,
  },
];

const columnKeys = [
  { key: "company", className: "min-w-[7rem]" },
  { key: "position", className: "min-w-[9rem]" },
  { key: "status", className: "min-w-[6.5rem]" },
  { key: "applied", className: "min-w-[6.5rem]" },
  { key: "location", className: "min-w-[5.5rem]" },
  { key: "next", className: "min-w-[8rem]" },
] as const;

function formatAppliedDate(date: Date, locale: string) {
  return new Intl.DateTimeFormat(locale, {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function LandingApplicationsTablePreview({
  className,
}: {
  className?: string;
}) {
  const { locale, t } = useTranslations();
  const intlLocale = localeToIntl(locale);

  const locationLabel = (location: PreviewRow["location"]) =>
    location === "hybrid" ? t("applications.workplace.hybrid") : location;

  const nextLabel = (nextKey: PreviewRow["nextKey"]) =>
    nextKey
      ? t(`landing.previews.table.next.${nextKey}`)
      : t("common.none");

  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-border/60 bg-card shadow-[0_12px_40px_-24px_rgba(0,0,0,0.1)] ring-1 ring-foreground/[0.03] dark:shadow-[0_16px_40px_-20px_rgba(0,0,0,0.3)]",
        className,
      )}
      aria-hidden
    >
      <ul className="divide-y divide-border/60 sm:hidden">
        {previewRows.slice(0, 3).map((row) => (
          <li key={`${row.company}-${row.position}`} className="px-4 py-3.5">
            <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
              <p className="min-w-0 truncate text-sm font-medium text-foreground">
                {row.company}
              </p>
              <ApplicationStatusBadge status={row.status} />
            </div>
            <p className="mt-1 truncate text-sm text-foreground">{row.position}</p>
            <p className="mt-1.5 truncate text-xs text-foreground">
              {nextLabel(row.nextKey)} · {locationLabel(row.location)}
            </p>
          </li>
        ))}
      </ul>

      <div className="hidden overflow-x-auto sm:block">
        <table className="w-full min-w-[44rem] border-collapse text-left">
          <thead>
            <tr className="border-b border-border/60 bg-background">
              <th className="w-12 px-4 py-3">
                <span className="mx-auto block size-3.5 rounded border border-border-strong/60 bg-background" />
              </th>
              {columnKeys.map((column) => (
                <th
                  key={column.key}
                  className={cn(
                    "px-3 py-3 text-xs font-medium text-foreground",
                    column.className,
                  )}
                >
                  {t(`applications.table.${column.key}`)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {previewRows.map((row) => (
              <tr
                key={`${row.company}-${row.position}`}
                className="border-b border-border/60 last:border-b-0"
              >
                <td className="px-4 py-3">
                  <span className="mx-auto block size-3.5 rounded border border-border-strong/60 bg-background" />
                </td>
                <td className="px-3 py-3 text-sm font-medium text-foreground">
                  {row.company}
                </td>
                <td className="px-3 py-3 text-sm text-foreground">
                  {row.position}
                </td>
                <td className="px-3 py-3">
                  <ApplicationStatusBadge status={row.status} />
                </td>
                <td className="px-3 py-3 text-xs tabular-nums text-foreground">
                  {formatAppliedDate(row.applied, intlLocale)}
                </td>
                <td className="px-3 py-3 text-xs text-foreground">
                  {locationLabel(row.location)}
                </td>
                <td className="px-3 py-3 text-xs text-foreground">
                  {nextLabel(row.nextKey)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
