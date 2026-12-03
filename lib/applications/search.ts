import type {
  ApplicationStatus,
  ApplicationTableRow,
  JobApplicationWithCompany,
} from "@/types/applications";
import { getApplicationStatusLabels } from "@/lib/i18n/labels/applications";
import type { Translator } from "@/lib/i18n";
import { getNextActivityLabel } from "@/lib/applications/next-activity";

import {
  getStatusSortIndex,
  type ApplicationSortField,
  type ApplicationTableParams,
  APPLICATIONS_PAGE_SIZE,
  type PriorityFilter,
  type SortDirection,
  type WorkplaceFilter,
} from "@/lib/applications/table-params";

export type ApplicationStatusFilter = ApplicationStatus | "all" | "active";

export function getApplicationStatusFilterOptions(t: Translator): Array<{
  value: ApplicationStatusFilter;
  label: string;
}> {
  const statusLabels = getApplicationStatusLabels(t);

  return [
    { value: "all", label: t("applications.filters.allStatuses") },
    { value: "active", label: t("applications.filters.active") },
    ...(
      [
        "wishlist",
        "preparing",
        "applied",
        "screening",
        "assessment",
        "interviewing",
        "waiting",
        "offer",
        "accepted",
        "rejected",
        "ghosted",
        "withdrawn",
        "archived",
      ] as ApplicationStatus[]
    ).map((status) => ({
      value: status,
      label: statusLabels[status],
    })),
  ];
}

const ACTIVE_STATUSES = new Set<ApplicationStatus>([
  "wishlist",
  "preparing",
  "applied",
  "screening",
  "assessment",
  "interviewing",
  "waiting",
  "offer",
]);

export function buildApplicationTableRows(
  applications: JobApplicationWithCompany[],
): ApplicationTableRow[] {
  return applications.map((application) => ({
    id: application.id,
    position: application.position,
    companyName: application.company.name,
    location: application.location,
    workplaceType: application.workplaceType,
    employmentType: application.employmentType,
    source: application.source,
    appliedDate: application.appliedDate,
    currentStatus: application.currentStatus,
    salaryMinimum: application.salaryMinimum,
    salaryMaximum: application.salaryMaximum,
    salaryCurrency: application.salaryCurrency,
    priority: application.priority,
    notes: application.notes,
    updatedAt: application.updatedAt,
    nextActivity: getNextActivityLabel(
      application.currentStatus,
      application.notes,
    ),
    href: `/applications/${application.id}`,
  }));
}

function matchesStatusFilter(
  status: ApplicationStatus,
  filter: ApplicationStatusFilter,
) {
  if (filter === "all") {
    return true;
  }

  if (filter === "active") {
    return ACTIVE_STATUSES.has(status);
  }

  return status === filter;
}

function matchesWorkplaceFilter(
  workplaceType: ApplicationTableRow["workplaceType"],
  filter: WorkplaceFilter,
) {
  if (filter === "all") {
    return true;
  }

  if (filter === "unset") {
    return workplaceType == null;
  }

  return workplaceType === filter;
}

function matchesPriorityFilter(
  priority: ApplicationTableRow["priority"],
  filter: PriorityFilter,
) {
  if (filter === "all") {
    return true;
  }

  if (filter === "unset") {
    return priority == null;
  }

  return priority === filter;
}

function matchesSourceFilter(
  source: ApplicationTableRow["source"],
  filter: string,
) {
  if (filter === "all") {
    return true;
  }

  return source === filter;
}

export function filterApplicationRows(
  rows: ApplicationTableRow[],
  filters: Pick<
    ApplicationTableParams,
    "q" | "status" | "source" | "workplace" | "priority"
  >,
) {
  const normalizedQuery = filters.q.trim().toLowerCase();

  return rows.filter((row) => {
    if (!matchesStatusFilter(row.currentStatus, filters.status)) {
      return false;
    }

    if (!matchesSourceFilter(row.source, filters.source)) {
      return false;
    }

    if (!matchesWorkplaceFilter(row.workplaceType, filters.workplace)) {
      return false;
    }

    if (!matchesPriorityFilter(row.priority, filters.priority)) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [row.companyName, row.position]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

function compareNullableStrings(
  left: string | null,
  right: string | null,
  direction: SortDirection,
) {
  if (left == null && right == null) {
    return 0;
  }

  if (left == null) {
    return direction === "asc" ? 1 : -1;
  }

  if (right == null) {
    return direction === "asc" ? -1 : 1;
  }

  const result = left.localeCompare(right, undefined, { sensitivity: "base" });
  return direction === "asc" ? result : -result;
}

function compareNumbers(
  left: number,
  right: number,
  direction: SortDirection,
) {
  const result = left - right;
  return direction === "asc" ? result : -result;
}

export function sortApplicationRows(
  rows: ApplicationTableRow[],
  sort: ApplicationSortField,
  direction: SortDirection,
) {
  const sorted = [...rows];

  sorted.sort((left, right) => {
    switch (sort) {
      case "company":
        return compareNullableStrings(
          left.companyName,
          right.companyName,
          direction,
        );
      case "status":
        return compareNumbers(
          getStatusSortIndex(left.currentStatus),
          getStatusSortIndex(right.currentStatus),
          direction,
        );
      case "appliedDate":
        return compareNullableStrings(
          left.appliedDate,
          right.appliedDate,
          direction,
        );
      case "updatedAt":
      default:
        return compareNullableStrings(left.updatedAt, right.updatedAt, direction);
    }
  });

  return sorted;
}

export function paginateApplicationRows(
  rows: ApplicationTableRow[],
  page: number,
  pageSize = APPLICATIONS_PAGE_SIZE,
) {
  const totalPages = Math.max(1, Math.ceil(rows.length / pageSize));
  const currentPage = Math.min(Math.max(page, 1), totalPages);
  const start = (currentPage - 1) * pageSize;

  return {
    rows: rows.slice(start, start + pageSize),
    totalPages,
    currentPage,
    pageSize,
    totalCount: rows.length,
  };
}

export function collectUniqueSources(rows: ApplicationTableRow[]) {
  const sources = new Set<string>();

  for (const row of rows) {
    if (row.source) {
      sources.add(row.source);
    }
  }

  return [...sources].sort((left, right) => left.localeCompare(right));
}

export function formatAppliedDate(value: string | null) {
  if (!value) {
    return "None";
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(`${value}T00:00:00`));
}

export function formatUpdatedDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value));
}

export function formatNextActivity(value: string | null, noneLabel = "None") {
  return value ?? noneLabel;
}

export function formatPriority(value: number | null, noneLabel = "None") {
  return value != null ? `P${value}` : noneLabel;
}

export function getSortLabel(field: ApplicationSortField, t: Translator) {
  switch (field) {
    case "appliedDate":
      return t("applications.sort.appliedDate");
    case "company":
      return t("applications.sort.company");
    case "status":
      return t("applications.sort.status");
    case "updatedAt":
      return t("applications.sort.updatedAt");
    default:
      return field;
  }
}

export function getStatusLabel(status: ApplicationStatus, t: Translator) {
  return getApplicationStatusLabels(t)[status];
}
