import type { ApplicationStatus, WorkplaceType } from "@/types/applications";
import { APPLICATION_STATUSES, WORKPLACE_TYPES } from "@/types/applications";

import type { ApplicationStatusFilter } from "@/lib/applications/search";

export type ApplicationSortField =
  | "appliedDate"
  | "company"
  | "status"
  | "updatedAt";

export type SortDirection = "asc" | "desc";

export type WorkplaceFilter = WorkplaceType | "all" | "unset";

export type PriorityFilter = "all" | "unset" | 1 | 2 | 3 | 4 | 5;

export type ApplicationTableParams = {
  q: string;
  status: ApplicationStatusFilter;
  source: string;
  workplace: WorkplaceFilter;
  priority: PriorityFilter;
  sort: ApplicationSortField;
  dir: SortDirection;
  page: number;
};

export const APPLICATIONS_PAGE_SIZE = 25;

export const DEFAULT_TABLE_PARAMS: ApplicationTableParams = {
  q: "",
  status: "all",
  source: "all",
  workplace: "all",
  priority: "all",
  sort: "updatedAt",
  dir: "desc",
  page: 1,
};

const SORT_FIELDS = new Set<ApplicationSortField>([
  "appliedDate",
  "company",
  "status",
  "updatedAt",
]);

const STATUS_FILTERS = new Set<ApplicationStatusFilter>([
  "all",
  "active",
  ...APPLICATION_STATUSES,
]);

function parseStatusFilter(value: string | null): ApplicationStatusFilter {
  if (value && STATUS_FILTERS.has(value as ApplicationStatusFilter)) {
    return value as ApplicationStatusFilter;
  }

  return "all";
}

function parseWorkplaceFilter(value: string | null): WorkplaceFilter {
  if (value === "unset") {
    return "unset";
  }

  if (value && WORKPLACE_TYPES.includes(value as WorkplaceType)) {
    return value as WorkplaceType;
  }

  return "all";
}

function parsePriorityFilter(value: string | null): PriorityFilter {
  if (value === "unset") {
    return "unset";
  }

  const parsed = Number(value);
  if (Number.isInteger(parsed) && parsed >= 1 && parsed <= 5) {
    return parsed as PriorityFilter;
  }

  return "all";
}

function parseSortField(value: string | null): ApplicationSortField {
  if (value && SORT_FIELDS.has(value as ApplicationSortField)) {
    return value as ApplicationSortField;
  }

  return DEFAULT_TABLE_PARAMS.sort;
}

function parseSortDirection(value: string | null): SortDirection {
  return value === "asc" ? "asc" : "desc";
}

function parsePage(value: string | null): number {
  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed < 1) {
    return 1;
  }

  return parsed;
}

export function parseApplicationTableParams(
  searchParams: URLSearchParams,
): ApplicationTableParams {
  return {
    q: searchParams.get("q")?.trim() ?? "",
    status: parseStatusFilter(searchParams.get("status")),
    source: searchParams.get("source")?.trim() || "all",
    workplace: parseWorkplaceFilter(searchParams.get("workplace")),
    priority: parsePriorityFilter(searchParams.get("priority")),
    sort: parseSortField(searchParams.get("sort")),
    dir: parseSortDirection(searchParams.get("dir")),
    page: parsePage(searchParams.get("page")),
  };
}

export function serializeApplicationTableParams(
  params: ApplicationTableParams,
): URLSearchParams {
  const next = new URLSearchParams();

  if (params.q) {
    next.set("q", params.q);
  }

  if (params.status !== "all") {
    next.set("status", params.status);
  }

  if (params.source !== "all") {
    next.set("source", params.source);
  }

  if (params.workplace !== "all") {
    next.set("workplace", params.workplace);
  }

  if (params.priority !== "all") {
    next.set("priority", String(params.priority));
  }

  if (
    params.sort !== DEFAULT_TABLE_PARAMS.sort ||
    params.dir !== DEFAULT_TABLE_PARAMS.dir
  ) {
    next.set("sort", params.sort);
    next.set("dir", params.dir);
  }

  if (params.page > 1) {
    next.set("page", String(params.page));
  }

  return next;
}

export function applicationTableParamsEqual(
  left: ApplicationTableParams,
  right: ApplicationTableParams,
) {
  return (
    left.q === right.q &&
    left.status === right.status &&
    left.source === right.source &&
    left.workplace === right.workplace &&
    left.priority === right.priority &&
    left.sort === right.sort &&
    left.dir === right.dir &&
    left.page === right.page
  );
}

export function getStatusSortIndex(status: ApplicationStatus) {
  return APPLICATION_STATUSES.indexOf(status);
}
