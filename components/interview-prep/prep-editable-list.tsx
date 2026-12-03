"use client";

import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";

import { Checkbox } from "@/components/motion/checkbox";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useTranslations } from "@/hooks/use-translations";
import type { PrepListItem } from "@/types/interview-prep";
import { cn } from "@/lib/utils";

type PrepEditableListProps = {
  items: PrepListItem[];
  onChange: (items: PrepListItem[]) => void;
  disabled?: boolean;
  doneLabel?: string;
  /** Drop outer card chrome when nested inside a panel. */
  embedded?: boolean;
};

export function PrepEditableList({
  items,
  onChange,
  disabled = false,
  doneLabel,
  embedded = false,
}: PrepEditableListProps) {
  const { t } = useTranslations();
  const [draft, setDraft] = useState("");

  function updateItem(id: string, patch: Partial<PrepListItem>) {
    onChange(
      items.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    );
  }

  function removeItem(id: string) {
    onChange(items.filter((item) => item.id !== id));
  }

  function addItem() {
    const text = draft.trim();
    if (!text) return;

    onChange([
      ...items,
      { id: crypto.randomUUID(), text, done: false },
    ]);
    setDraft("");
  }

  return (
    <div
      className={cn(
        !embedded &&
          "overflow-hidden rounded-xl border border-border/60 bg-card",
      )}
    >
      {items.length > 0 ? (
        <ul className="divide-y divide-border/50">
          {items.map((item) => (
            <li
              key={item.id}
              className="group flex items-start gap-3 px-3 py-2.5 transition-colors hover:bg-muted/30 sm:px-4"
            >
              <Checkbox
                checked={item.done}
                disabled={disabled}
                onCheckedChange={(checked) =>
                  updateItem(item.id, { done: checked })
                }
                aria-label={doneLabel ?? item.text}
                className="mt-0.5"
              />
              <span
                className={cn(
                  "min-w-0 flex-1 pt-0.5 text-sm leading-snug",
                  item.done && "text-muted-foreground line-through",
                )}
              >
                {item.text}
              </span>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                disabled={disabled}
                aria-label={t("interviewPrep.removeItem")}
                className="opacity-60 group-hover:opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100"
                onClick={() => removeItem(item.id)}
              >
                <Trash2 className="size-3.5" />
              </Button>
            </li>
          ))}
        </ul>
      ) : null}

      <div
        className={cn(
          "flex items-center gap-2 px-3 py-2.5 sm:px-4",
          items.length > 0 && "border-t border-border/50",
        )}
      >
        <Plus className="size-4 shrink-0 text-muted-foreground" aria-hidden />
        <Input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder={t("interviewPrep.itemPlaceholder")}
          disabled={disabled}
          className="h-8 border-0 bg-transparent px-0 shadow-none focus-visible:ring-0"
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              addItem();
            }
          }}
        />
        {draft.trim().length > 0 ? (
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="shrink-0"
            disabled={disabled}
            onClick={addItem}
          >
            {t("interviewPrep.addItem")}
          </Button>
        ) : null}
      </div>
    </div>
  );
}
