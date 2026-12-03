"use client";

import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

import { useTranslations } from "@/hooks/use-translations";
import { cn } from "@/lib/utils";

const THEME_OPTIONS = ["light", "dark", "system"] as const;

type ThemeOption = (typeof THEME_OPTIONS)[number];

function isThemeOption(value: string | undefined): value is ThemeOption {
  return value === "light" || value === "dark" || value === "system";
}

function ThemeSwatch({ mode }: { mode: ThemeOption }) {
  if (mode === "system") {
    return (
      <span
        aria-hidden
        className="relative block aspect-[5/3] overflow-hidden rounded-md border border-border/60"
      >
        <span className="absolute inset-y-0 left-0 w-1/2 bg-[#f7f7f7]" />
        <span className="absolute inset-y-0 right-0 w-1/2 bg-[#151515]" />
      </span>
    );
  }

  const isDark = mode === "dark";

  return (
    <span
      aria-hidden
      className={cn(
        "block aspect-[5/3] overflow-hidden rounded-md border",
        isDark ? "border-white/10 bg-[#151515]" : "border-black/10 bg-[#f7f7f7]",
      )}
    >
      <span
        className={cn(
          "mx-1 mt-1 block h-1 w-2/5 rounded-sm",
          isDark ? "bg-white/25" : "bg-black/15",
        )}
      />
      <span
        className={cn(
          "mx-1 mt-1 block h-0.5 w-3/4 rounded-sm",
          isDark ? "bg-white/15" : "bg-black/10",
        )}
      />
    </span>
  );
}

export function ThemeSwitcher() {
  const { t } = useTranslations();
  const { theme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const selected: ThemeOption = mounted && isThemeOption(theme) ? theme : "system";

  return (
    <div
      role="radiogroup"
      aria-label={t("settings.theme.label")}
      className="grid w-full grid-cols-3 gap-1.5"
    >
      {THEME_OPTIONS.map((option) => {
        const isSelected = option === selected;

        return (
          <button
            key={option}
            type="button"
            role="radio"
            aria-checked={isSelected}
            disabled={!mounted}
            onClick={() => setTheme(option)}
            className={cn(
              "flex flex-col gap-1.5 rounded-lg p-1 text-center transition-colors",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
              isSelected
                ? "bg-foreground/[0.06] text-foreground ring-1 ring-foreground/15"
                : "text-muted-foreground hover:bg-foreground/[0.04] hover:text-foreground",
            )}
          >
            <ThemeSwatch mode={option} />
            <span className="text-xs font-medium leading-none">
              {t(`settings.theme.${option}`)}
            </span>
          </button>
        );
      })}
    </div>
  );
}
