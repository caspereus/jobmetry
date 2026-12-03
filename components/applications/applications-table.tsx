"use client";

import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { ChevronRight } from "lucide-react";

import { ApplicationStatusBadge } from "@/components/applications/application-status-badge";
import { Checkbox } from "@/components/motion/checkbox";
import {
  Table,
  type SortState,
  type TableColumn,
} from "@/components/motion/table";
import {
  formatAppliedDate,
  formatNextActivity,
  formatPriority,
  formatUpdatedDate,
} from "@/lib/applications/search";
import { getStatusSortIndex } from "@/lib/applications/table-params";
import type {
  ApplicationSortField,
  SortDirection,
} from "@/lib/applications/table-params";
import type { ApplicationTableRow } from "@/types/applications";
import { getWorkplaceTypeLabels } from "@/lib/i18n/labels/applications";
import { useTranslations } from "@/hooks/use-translations";
import { cn } from "@/lib/utils";

type ApplicationsTableProps = {
  rows: ApplicationTableRow[];
  selectedIds: Set<string>;
  sort: ApplicationSortField;
  direction: SortDirection;
  onToggleRow: (id: string) => void;
  onSelectionChange: (ids: Set<string>) => void;
  onSortChange: (field: ApplicationSortField) => void;
  className?: string;
};

const ROW_HEIGHT = 52;

function MobileCard({
  row,
  selected,
  onToggleRow,
  onNavigate,
  noneLabel,
  workplaceLabels,
}: {
  row: ApplicationTableRow;
  selected: boolean;
  onToggleRow: (id: string) => void;
  onNavigate: (href: string) => void;
  noneLabel: string;
  workplaceLabels: ReturnType<typeof getWorkplaceTypeLabels>;
}) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onNavigate(row.href)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onNavigate(row.href);
        }
      }}
      className={cn(
        "flex items-start gap-3 px-3.5 py-3 transition-colors active:bg-muted/30",
        selected && "bg-primary/5",
      )}
    >
      <div className="pt-0.5">
        <Checkbox
          checked={selected}
          onCheckedChange={() => onToggleRow(row.id)}
          aria-label={`Select ${row.position} at ${row.companyName}`}
        />
      </div>

      <div className="min-w-0 flex-1 space-y-1.5">
        <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-0.5">
          <p className="min-w-0 truncate text-lg font-semibold text-foreground">
            {row.companyName}
          </p>
          <ApplicationStatusBadge status={row.currentStatus} />
        </div>
        <p className="truncate text-base text-foreground/90">{row.position}</p>
        <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-xs text-muted-foreground">
          <span className="truncate">{formatAppliedDate(row.appliedDate)}</span>
          <span className="truncate">{row.location ?? noneLabel}</span>
          <span className="truncate">
            {row.workplaceType ? workplaceLabels[row.workplaceType] : noneLabel}
          </span>
          <span className="truncate">{row.source ?? noneLabel}</span>
          <span className="truncate">{formatPriority(row.priority)}</span>
          <span className="truncate">{formatNextActivity(row.nextActivity)}</span>
        </div>
        <p className="text-xs text-muted-foreground">
          Updated {formatUpdatedDate(row.updatedAt)}
        </p>
      </div>

      <ChevronRight className="mt-1 size-4 shrink-0 text-muted-foreground/70" aria-hidden />
    </div>
  );
}

function useApplicationColumns(
  t: ReturnType<typeof useTranslations>["t"],
  noneLabel: string,
  workplaceLabels: ReturnType<typeof getWorkplaceTypeLabels>,
): TableColumn<ApplicationTableRow>[] {
  return useMemo(
    () => [
      {
        key: "company",
        header: t("applications.table.company"),
        sortable: true,
        width: "12%",
        sortValue: (row) => row.companyName,
        cell: (row) => (
          <span className="font-semibold">{row.companyName}</span>
        ),
      },
      {
        key: "position",
        header: t("applications.table.position"),
        width: "14%",
        cell: (row) => <span className="line-clamp-2">{row.position}</span>,
      },
      {
        key: "status",
        header: t("applications.table.status"),
        sortable: true,
        width: "11%",
        sortValue: (row) => getStatusSortIndex(row.currentStatus),
        cell: (row) => <ApplicationStatusBadge status={row.currentStatus} />,
      },
      {
        key: "appliedDate",
        header: t("applications.table.applied"),
        sortable: true,
        width: "10%",
        sortValue: (row) => row.appliedDate ?? "",
        cell: (row) => (
          <span className="text-xs tabular-nums">
            {formatAppliedDate(row.appliedDate)}
          </span>
        ),
      },
      {
        key: "location",
        header: t("applications.table.location"),
        width: "10%",
        cell: (row) => (
          <span className="text-xs">{row.location ?? noneLabel}</span>
        ),
      },
      {
        key: "workplaceType",
        header: t("applications.table.workplaceType"),
        width: "9%",
        cell: (row) => (
          <span className="text-xs">
            {row.workplaceType
              ? workplaceLabels[row.workplaceType]
              : noneLabel}
          </span>
        ),
      },
      {
        key: "source",
        header: t("applications.table.source"),
        width: "9%",
        cell: (row) => <span className="text-xs">{row.source ?? noneLabel}</span>,
      },
      {
        key: "priority",
        header: t("applications.table.priority"),
        width: "7%",
        cell: (row) => (
          <span className="text-xs font-medium tabular-nums">
            {formatPriority(row.priority)}
          </span>
        ),
      },
      {
        key: "nextActivity",
        header: t("applications.table.next"),
        width: "10%",
        cell: (row) => (
          <span className="text-xs text-muted-foreground">
            {formatNextActivity(row.nextActivity)}
          </span>
        ),
      },
      {
        key: "updatedAt",
        header: t("applications.table.updatedAt"),
        sortable: true,
        width: "10%",
        sortValue: (row) => row.updatedAt,
        cell: (row) => (
          <span className="text-xs tabular-nums">
            {formatUpdatedDate(row.updatedAt)}
          </span>
        ),
      },
    ],
    [noneLabel, t, workplaceLabels],
  );
}

function mapTableSortChange(
  next: SortState | null,
  sort: ApplicationSortField,
  direction: SortDirection,
  onSortChange: (field: ApplicationSortField) => void,
) {
  if (!next) {
    onSortChange(sort);
    return;
  }

  const field = next.key as ApplicationSortField;

  if (field !== sort || next.direction !== direction) {
    onSortChange(field);
  }
}

export function ApplicationsTable({
  rows,
  selectedIds,
  sort,
  direction,
  onToggleRow,
  onSelectionChange,
  onSortChange,
  className,
}: ApplicationsTableProps) {
  const router = useRouter();
  const { t } = useTranslations();
  const noneLabel = t("common.none");
  const workplaceLabels = getWorkplaceTypeLabels(t);
  const columns = useApplicationColumns(t, noneLabel, workplaceLabels);

  const handleNavigate = (href: string) => {
    router.push(href);
  };

  return (
    <div className={cn("overflow-hidden rounded-xl", className)}>
      <div className="divide-y divide-border/40 lg:hidden">
        {rows.map((row) => (
          <MobileCard
            key={row.id}
            row={row}
            selected={selectedIds.has(row.id)}
            onToggleRow={onToggleRow}
            onNavigate={handleNavigate}
            noneLabel={noneLabel}
            workplaceLabels={workplaceLabels}
          />
        ))}
      </div>

      <div className="hidden lg:block">
        <Table
          data={rows}
          columns={columns}
          getRowId={(row) => row.id}
          selectable
          selectedRowIds={[...selectedIds]}
          onSelectionChange={(ids) => onSelectionChange(new Set(ids))}
          sort={{ key: sort, direction }}
          onSortChange={(next) =>
            mapTableSortChange(next, sort, direction, onSortChange)
          }
          onRowClick={(row) => handleNavigate(row.href)}
          rowHeight={ROW_HEIGHT}
          height="auto"
          className="rounded-xl border-border/60"
        />
      </div>
    </div>
  );
}
