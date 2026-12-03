"use client";

import {
  getApplicationStatusFilterOptions,
  type ApplicationStatusFilter,
} from "@/lib/applications/search";
import { useTranslations } from "@/hooks/use-translations";
import { cn } from "@/lib/utils";

type StatusFilterTabsProps = {
  value: ApplicationStatusFilter;
  onChange: (value: ApplicationStatusFilter) => void;
  className?: string;
};

export function StatusFilterTabs({
  value,
  onChange,
  className,
}: StatusFilterTabsProps) {
  const { t } = useTranslations();
  const statusFilterOptions = getApplicationStatusFilterOptions(t);

  return (
    <div
      role="tablist"
      aria-label={t("applications.filters.filterByStatus")}
      className={cn(
        "flex gap-1.5 overflow-x-auto pb-0.5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        className,
      )}
    >
      {statusFilterOptions.map((option) => {
        const isActive = value === option.value;

        return (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(option.value)}
            className={cn(
              "shrink-0 rounded-md border px-3 text-xs font-medium transition-colors sm:text-sm",
              "inline-flex min-h-10 items-center sm:min-h-9",
              isActive
                ? "border-primary/30 bg-primary/10 text-foreground"
                : "border-border/60 bg-background text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
