"use client";

import { useMemo, useState } from "react";
import { Check, ListFilter } from "lucide-react";

import {
  getApplicationStatusFilterOptions,
  type ApplicationStatusFilter,
} from "@/lib/applications/search";
import type {
  ApplicationTableParams,
  PriorityFilter,
  WorkplaceFilter,
} from "@/lib/applications/table-params";
import { getWorkplaceTypeLabels } from "@/lib/i18n/labels/applications";
import { WORKPLACE_TYPES } from "@/types/applications";
import { useTranslations } from "@/hooks/use-translations";
import { BottomSheet } from "@/components/motion/bottom-sheet";
import { SelectField } from "@/components/motion/select-field";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ApplicationsFilterBarProps = {
  params: ApplicationTableParams;
  sourceOptions: string[];
  onChange: (patch: Partial<ApplicationTableParams>) => void;
  onReset: () => void;
  className?: string;
};

type FilterOption = { value: string; label: string };

type FilterSelectProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: FilterOption[];
};

function FilterSelect({ id, label, value, onChange, options }: FilterSelectProps) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <SelectField
        id={id}
        value={value}
        onChange={onChange}
        options={options}
        aria-label={label}
        className="w-full min-w-0"
        triggerClassName="h-10 w-full min-w-0 rounded-lg border border-border/60 bg-background px-2.5 text-sm text-foreground shadow-xs outline-none transition-colors focus-visible:border-ring focus-visible:ring-[2px] focus-visible:ring-ring/30 sm:h-9 sm:min-w-[9rem]"
      />
    </div>
  );
}

type FilterOptionListProps = {
  label: string;
  value: string;
  options: FilterOption[];
  onChange: (value: string) => void;
};

function FilterOptionList({
  label,
  value,
  options,
  onChange,
}: FilterOptionListProps) {
  return (
    <fieldset className="space-y-2">
      <legend className="text-xs font-medium text-muted-foreground">{label}</legend>
      <div className="overflow-hidden rounded-xl border border-border/60">
        {options.map((option) => {
          const selected = option.value === value;
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onChange(option.value)}
              aria-pressed={selected}
              className={cn(
                "flex w-full items-center justify-between gap-3 border-b border-border/50 px-3.5 py-3 text-left text-sm last:border-b-0 transition-colors",
                selected
                  ? "bg-primary/5 font-medium text-foreground"
                  : "bg-background text-foreground hover:bg-muted/40",
              )}
            >
              <span className="min-w-0 truncate">{option.label}</span>
              {selected ? (
                <Check className="size-4 shrink-0 text-primary" aria-hidden />
              ) : null}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

export function ApplicationsFilterBar({
  params,
  sourceOptions,
  onChange,
  onReset,
  className,
}: ApplicationsFilterBarProps) {
  const { t } = useTranslations();
  const [sheetOpen, setSheetOpen] = useState(false);
  const workplaceLabels = getWorkplaceTypeLabels(t);
  const statusFilterOptions = getApplicationStatusFilterOptions(t);

  const sourceOptionsList = useMemo(
    () => [
      { value: "all", label: t("applications.filters.allSources") },
      ...sourceOptions.map((source) => ({ value: source, label: source })),
    ],
    [sourceOptions, t],
  );

  const workplaceOptions = useMemo(
    () => [
      { value: "all", label: t("applications.filters.allWorkplaceTypes") },
      { value: "unset", label: t("applications.filters.notSet") },
      ...WORKPLACE_TYPES.map((type) => ({
        value: type,
        label: workplaceLabels[type],
      })),
    ],
    [t, workplaceLabels],
  );

  const priorityOptions = useMemo(
    () => [
      { value: "all", label: t("applications.filters.allPriorities") },
      { value: "unset", label: t("applications.filters.notSet") },
      { value: "1", label: "P1" },
      { value: "2", label: "P2" },
      { value: "3", label: "P3" },
      { value: "4", label: "P4" },
      { value: "5", label: "P5" },
    ],
    [t],
  );

  const activeCount = [
    params.status !== "all",
    params.source !== "all",
    params.workplace !== "all",
    params.priority !== "all",
  ].filter(Boolean).length;
  const hasActiveFilters = activeCount > 0;

  const handleStatusChange = (value: string) =>
    onChange({ status: value as ApplicationStatusFilter, page: 1 });

  const handleSourceChange = (value: string) =>
    onChange({ source: value, page: 1 });

  const handleWorkplaceChange = (value: string) =>
    onChange({ workplace: value as WorkplaceFilter, page: 1 });

  const handlePriorityChange = (value: string) =>
    onChange({
      priority:
        value === "all" || value === "unset"
          ? value
          : (Number(value) as PriorityFilter),
      page: 1,
    });

  const handleReset = () => {
    onReset();
    setSheetOpen(false);
  };

  return (
    <div className={cn("space-y-2", className)}>
      <div className="sm:hidden">
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-full justify-between"
          onClick={() => setSheetOpen(true)}
          aria-expanded={sheetOpen}
          aria-haspopup="dialog"
        >
          <span className="inline-flex items-center gap-2">
            <ListFilter className="size-3.5" aria-hidden />
            {t("applications.filters.title")}
          </span>
          {hasActiveFilters ? (
            <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-primary px-1.5 py-0.5 text-xs font-medium tabular-nums text-primary-foreground">
              {activeCount}
            </span>
          ) : (
            <span className="text-xs font-normal text-muted-foreground">
              {t("applications.filters.noneActive")}
            </span>
          )}
        </Button>
      </div>

      <div className="hidden items-center gap-2 sm:flex sm:flex-wrap">
        <FilterSelect
          id="applications-status-filter"
          label={t("applications.filters.filterByStatus")}
          value={params.status}
          onChange={handleStatusChange}
          options={statusFilterOptions}
        />
        <FilterSelect
          id="applications-source-filter"
          label={t("applications.filters.filterBySource")}
          value={params.source}
          onChange={handleSourceChange}
          options={sourceOptionsList}
        />
        <FilterSelect
          id="applications-workplace-filter"
          label={t("applications.filters.filterByWorkplace")}
          value={params.workplace}
          onChange={handleWorkplaceChange}
          options={workplaceOptions}
        />
        <FilterSelect
          id="applications-priority-filter"
          label={t("applications.filters.filterByPriority")}
          value={String(params.priority)}
          onChange={handlePriorityChange}
          options={priorityOptions}
        />
        {hasActiveFilters ? (
          <button
            type="button"
            onClick={onReset}
            className="text-sm font-medium text-primary hover:underline"
          >
            {t("applications.filters.resetFilters")}
          </button>
        ) : null}
      </div>

      <BottomSheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        ariaLabel={t("applications.filters.title")}
      >
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-2">
          <div className="space-y-1 border-b border-border/60 pb-4">
            <h2 className="text-lg font-semibold text-foreground">
              {t("applications.filters.title")}
            </h2>
            <p className="text-sm text-muted-foreground">
              {t("applications.filters.sheetDescription")}
            </p>
          </div>

          <div className="mt-4 min-h-0 flex-1 space-y-5 overflow-y-auto">
            <FilterOptionList
              label={t("applications.table.status")}
              value={params.status}
              onChange={handleStatusChange}
              options={statusFilterOptions}
            />
            <FilterOptionList
              label={t("applications.table.source")}
              value={params.source}
              onChange={handleSourceChange}
              options={sourceOptionsList}
            />
            <FilterOptionList
              label={t("applications.table.workplaceType")}
              value={params.workplace}
              onChange={handleWorkplaceChange}
              options={workplaceOptions}
            />
            <FilterOptionList
              label={t("applications.table.priority")}
              value={String(params.priority)}
              onChange={handlePriorityChange}
              options={priorityOptions}
            />
          </div>

          <div className="mt-4 flex gap-2 border-t border-border/60 pt-4">
            {hasActiveFilters ? (
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={handleReset}
              >
                {t("applications.filters.resetFilters")}
              </Button>
            ) : null}
            <Button
              type="button"
              className="flex-1"
              onClick={() => setSheetOpen(false)}
            >
              {t("applications.filters.done")}
            </Button>
          </div>
        </div>
      </BottomSheet>
    </div>
  );
}
