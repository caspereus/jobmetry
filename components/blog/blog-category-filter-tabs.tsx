"use client";

import {
  BLOG_CATEGORY_FILTER_OPTIONS,
  type BlogCategoryFilter,
} from "@/types/blog";
import { cn } from "@/lib/utils";

type BlogCategoryFilterTabsProps = {
  value: BlogCategoryFilter;
  onChange: (value: BlogCategoryFilter) => void;
  className?: string;
};

export function BlogCategoryFilterTabs({
  value,
  onChange,
  className,
}: BlogCategoryFilterTabsProps) {
  return (
    <div
      role="tablist"
      aria-label="Filter kategori artikel"
      className={cn(
        "no-scrollbar flex gap-5 overflow-x-auto border-b border-border/60",
        className,
      )}
    >
      {BLOG_CATEGORY_FILTER_OPTIONS.map((option) => {
        const isActive = value === option.value;

        return (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(option.value)}
            className={cn(
              "-mb-px inline-flex min-h-10 shrink-0 items-center border-b-2 text-sm transition-colors sm:min-h-0 sm:pb-2.5",
              isActive
                ? "border-foreground font-medium text-foreground"
                : "border-transparent text-foreground/80 hover:text-foreground",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
