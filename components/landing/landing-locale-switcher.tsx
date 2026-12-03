"use client";

import { Check, ChevronDown } from "lucide-react";
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";

import { useTranslations } from "@/hooks/use-translations";
import {
  LOCALE_LABELS,
  LOCALE_SHORT_LABELS,
  LOCALES,
  type Locale,
} from "@/lib/i18n";
import { cn } from "@/lib/utils";

type LandingLocaleSwitcherProps = {
  className?: string;
  labelledBy?: string;
};

function LocaleFlag({ locale }: { locale: Locale }) {
  return (
    <span
      className="relative block h-2.5 w-[0.9375rem] overflow-hidden ring-1 ring-foreground/15"
      aria-hidden
    >
      {locale === "id" ? (
        <svg viewBox="0 0 3 2" className="block size-full">
          <rect width="3" height="1" fill="#E31D1C" />
          <rect y="1" width="3" height="1" fill="#fff" />
        </svg>
      ) : (
        <svg viewBox="0 0 19 10" className="block size-full">
          <rect width="19" height="10" fill="#B22234" />
          <path
            d="M0 1.54h19M0 3.46h19M0 5.38h19M0 7.31h19M0 9.23h19"
            stroke="#fff"
            strokeWidth="0.77"
          />
          <rect width="7.6" height="5.38" fill="#3C3B6E" />
        </svg>
      )}
    </span>
  );
}

export function LandingLocaleSwitcher({
  className,
  labelledBy,
}: LandingLocaleSwitcherProps) {
  const { locale, setLocale, isPending, t } = useTranslations();
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [placement, setPlacement] = useState<"bottom" | "top">("bottom");

  useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onPointer = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  useLayoutEffect(() => {
    if (!open) return;
    const root = rootRef.current;
    if (!root) return;
    const rect = root.getBoundingClientRect();
    const menuHeight = 104;
    const below = window.innerHeight - rect.bottom;
    setPlacement(below < menuHeight && rect.top > below ? "top" : "bottom");
  }, [open]);

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <button
        type="button"
        disabled={isPending}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={
          labelledBy
            ? undefined
            : `${t("landing.header.language")}: ${LOCALE_LABELS[locale]}`
        }
        aria-labelledby={labelledBy}
        onClick={() => setOpen((value) => !value)}
        className={cn(
          "inline-flex min-h-11 items-center gap-1 rounded-md px-1 text-xs font-medium md:min-h-0",
          "text-foreground/80 transition-colors duration-150 hover:text-foreground",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          "disabled:pointer-events-none disabled:opacity-50",
        )}
      >
        <LocaleFlag locale={locale} />
        <span>{LOCALE_SHORT_LABELS[locale]}</span>
        <ChevronDown
          aria-hidden
          className={cn(
            "size-3 text-foreground/50 transition-transform duration-150",
            open && "rotate-180",
          )}
        />
      </button>

      {open ? (
        <div
          id={listId}
          role="listbox"
          aria-label={t("landing.header.language")}
          className={cn(
            "absolute right-0 z-20 min-w-40 rounded-md border border-border/80 bg-background p-0.5 shadow-md",
            placement === "top" ? "bottom-full mb-1" : "top-full mt-1",
          )}
        >
          {LOCALES.map((option) => {
            const selected = option === locale;

            return (
              <button
                key={option}
                type="button"
                role="option"
                aria-selected={selected}
                disabled={isPending}
                onClick={() => {
                  setLocale(option);
                  setOpen(false);
                }}
                className={cn(
                  "flex w-full items-center gap-2 rounded-sm px-1.5 py-1.5 text-left text-xs",
                  "focus-visible:outline-none focus-visible:bg-muted",
                  selected
                    ? "bg-muted font-medium text-foreground"
                    : "text-foreground/80 hover:bg-muted hover:text-foreground",
                )}
              >
                <LocaleFlag locale={option} />
                <span className="min-w-0 flex-1">{LOCALE_LABELS[option]}</span>
                {selected ? (
                  <Check className="size-3 shrink-0" aria-hidden />
                ) : null}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
