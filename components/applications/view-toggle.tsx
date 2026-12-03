"use client";

import { useSyncExternalStore } from "react";
import { LayoutGrid, Table2 } from "lucide-react";

import { cn } from "@/lib/utils";

export type ApplicationsViewMode = "table" | "kanban";

export const APPLICATIONS_VIEW_STORAGE_KEY = "jobmetry:applications-view";
const VIEW_CHANGE_EVENT = "jobmetry:applications-view-change";

function subscribeToViewChanges(onStoreChange: () => void) {
  const handleChange = () => onStoreChange();

  window.addEventListener(VIEW_CHANGE_EVENT, handleChange);
  window.addEventListener("storage", handleChange);

  return () => {
    window.removeEventListener(VIEW_CHANGE_EVENT, handleChange);
    window.removeEventListener("storage", handleChange);
  };
}

export function getStoredApplicationsView(): ApplicationsViewMode {
  if (typeof window === "undefined") {
    return "table";
  }

  const stored = window.localStorage.getItem(APPLICATIONS_VIEW_STORAGE_KEY);
  return stored === "kanban" ? "kanban" : "table";
}

export function storeApplicationsView(view: ApplicationsViewMode) {
  window.localStorage.setItem(APPLICATIONS_VIEW_STORAGE_KEY, view);
  window.dispatchEvent(new Event(VIEW_CHANGE_EVENT));
}

export function useApplicationsViewMode() {
  return useSyncExternalStore(
    subscribeToViewChanges,
    getStoredApplicationsView,
    () => "table" as ApplicationsViewMode,
  );
}

type ViewToggleProps = {
  value: ApplicationsViewMode;
  onChange: (value: ApplicationsViewMode) => void;
  className?: string;
};

const VIEW_OPTIONS: Array<{
  value: ApplicationsViewMode;
  label: string;
  icon: typeof Table2;
}> = [
  { value: "table", label: "Table", icon: Table2 },
  { value: "kanban", label: "Kanban", icon: LayoutGrid },
];

export function ViewToggle({ value, onChange, className }: ViewToggleProps) {
  return (
    <div
      role="group"
      aria-label="Applications view"
      className={cn(
        "inline-flex shrink-0 rounded-lg border border-border/60 bg-background p-0.5",
        className,
      )}
    >
      {VIEW_OPTIONS.map((option) => {
        const Icon = option.icon;
        const isActive = value === option.value;

        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(option.value)}
            className={cn(
              "inline-flex min-h-10 items-center gap-1.5 rounded-md px-3 text-xs font-medium transition-colors sm:min-h-9 sm:px-2.5 sm:text-sm",
              isActive
                ? "bg-primary/10 text-foreground"
                : "text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            <Icon className="size-3.5" aria-hidden />
            <span>{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
