"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { NotebookPen, Plus } from "lucide-react";

import { SearchInput } from "@/components/applications/search-input";
import { AnswerBankItemCard } from "@/components/prep/answer-bank-item-card";
import { TemplatePickerSheet } from "@/components/prep/template-picker-sheet";
import { PageEmptyState } from "@/components/layout/page-empty-state";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import type { InterviewQuestionSlug } from "@/data/interview-questions";
import {
  useAnswerBankItems,
  useAnswerBankMutations,
} from "@/hooks/use-prep-answers";
import { useTranslations } from "@/hooks/use-translations";
import { getPageMetaForRoute } from "@/lib/navigation";
import { getTemplatePrefill } from "@/lib/prep/templates";
import type { AnswerBankItem } from "@/types/prep";
import { cn } from "@/lib/utils";

type AnswerBankViewProps = {
  initialItems: AnswerBankItem[];
};

type StatusFilter = "all" | "ready" | "empty";

function itemHasAnswer(item: AnswerBankItem) {
  return (
    item.contentEn.trim().length > 0 || item.contentId.trim().length > 0
  );
}

function itemSearchText(item: AnswerBankItem) {
  return [
    item.questionEn,
    item.questionId,
    item.contentEn,
    item.contentId,
    item.templateSlug ?? "",
  ]
    .join(" ")
    .toLowerCase();
}

function getHashAnswerId() {
  if (typeof window === "undefined") return null;
  const match = window.location.hash.match(/^#answer-(.+)$/);
  return match?.[1] ?? null;
}

export function AnswerBankView({ initialItems }: AnswerBankViewProps) {
  const { t } = useTranslations();
  const meta = getPageMetaForRoute(t, "/prep");
  const { data: items = initialItems } = useAnswerBankItems(initialItems);
  const { createMutation } = useAnswerBankMutations();
  const [templatePickerOpen, setTemplatePickerOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [expandedIds, setExpandedIds] = useState<Set<string>>(() => {
    const hashId = getHashAnswerId();
    if (hashId) return new Set([hashId]);
    return initialItems.length === 1
      ? new Set([initialItems[0].id])
      : new Set();
  });

  const didDeepLink = useRef(false);

  useEffect(() => {
    if (didDeepLink.current) return;
    const hashId = getHashAnswerId();
    if (!hashId) return;
    if (!items.some((item) => item.id === hashId)) return;

    didDeepLink.current = true;
    const timer = window.setTimeout(() => {
      setExpandedIds((prev) => new Set(prev).add(hashId));
      document.getElementById(`answer-${hashId}`)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 50);
    return () => window.clearTimeout(timer);
  }, [items]);

  const readyCount = useMemo(
    () => items.filter(itemHasAnswer).length,
    [items],
  );

  const filteredItems = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return items.filter((item) => {
      const ready = itemHasAnswer(item);
      if (statusFilter === "ready" && !ready) return false;
      if (statusFilter === "empty" && ready) return false;
      if (!normalizedQuery) return true;
      return itemSearchText(item).includes(normalizedQuery);
    });
  }, [items, query, statusFilter]);

  const toggleExpanded = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const expandItem = (id: string) => {
    setExpandedIds((prev) => new Set(prev).add(id));
  };

  const handleAddQuestion = async () => {
    const item = await createMutation.mutateAsync({});
    expandItem(item.id);
    setStatusFilter("all");
    setQuery("");
  };

  const handleAddFromTemplate = async (slug: InterviewQuestionSlug) => {
    const item = await createMutation.mutateAsync(getTemplatePrefill(slug));
    expandItem(item.id);
    setStatusFilter("all");
    setQuery("");
  };

  const filterOptions: { value: StatusFilter; label: string }[] = [
    { value: "all", label: t("prep.filterAll") },
    { value: "ready", label: t("prep.filterReady") },
    { value: "empty", label: t("prep.filterEmpty") },
  ];

  const headerAction = (
    <div className="flex flex-wrap gap-2">
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => setTemplatePickerOpen(true)}
        disabled={createMutation.isPending}
      >
        {t("prep.addFromTemplate")}
      </Button>
      <Button
        type="button"
        size="sm"
        onClick={handleAddQuestion}
        disabled={createMutation.isPending}
      >
        <Plus className="size-4" aria-hidden />
        {t("prep.addQuestion")}
      </Button>
    </div>
  );

  return (
    <>
      <PageHeader
        title={meta.title}
        action={items.length === 0 ? undefined : headerAction}
        showOnMobile
      />

      {items.length === 0 ? (
        <PageEmptyState
          icon={NotebookPen}
          title={meta.emptyState.title}
          description={meta.emptyState.description}
          action={
            <Button
              type="button"
              onClick={handleAddQuestion}
              disabled={createMutation.isPending}
            >
              <Plus className="size-4" aria-hidden />
              {t("prep.addQuestion")}
            </Button>
          }
        />
      ) : (
        <div className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted-foreground">
              {t("prep.progressSummary", {
                ready: readyCount,
                total: items.length,
              })}
            </p>
            <div
              className="inline-flex w-fit rounded-full border border-border/60 bg-muted/30 p-1"
              role="group"
              aria-label={t("prep.filterLabel")}
            >
              {filterOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setStatusFilter(option.value)}
                  className={cn(
                    "inline-flex h-10 min-h-10 items-center rounded-full px-3.5 text-sm font-medium transition-colors sm:h-8 sm:min-h-0 sm:px-3 sm:text-xs",
                    statusFilter === option.value
                      ? "bg-background text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <SearchInput
            value={query}
            onChange={setQuery}
            placeholder={t("prep.searchPlaceholder")}
            ariaLabel={t("prep.searchAria")}
            size="sm"
            className="max-w-md"
          />

          {filteredItems.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border/60 bg-muted/10 px-5 py-10 text-center">
              <p className="text-sm font-medium text-foreground">
                {t("prep.noMatchesTitle")}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                {t("prep.noMatchesDescription")}
              </p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="mt-4"
                onClick={() => {
                  setQuery("");
                  setStatusFilter("all");
                }}
              >
                {t("prep.clearFilters")}
              </Button>
            </div>
          ) : (
            <ul className="space-y-3">
              {filteredItems.map((item) => (
                <li key={item.id} id={`answer-${item.id}`}>
                  <AnswerBankItemCard
                    item={item}
                    expanded={expandedIds.has(item.id)}
                    onToggle={() => toggleExpanded(item.id)}
                  />
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      <TemplatePickerSheet
        open={templatePickerOpen}
        onOpenChange={setTemplatePickerOpen}
        onSelect={handleAddFromTemplate}
      />
    </>
  );
}
