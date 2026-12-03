"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAnswerBankMutations } from "@/hooks/use-prep-answers";
import { useTranslations } from "@/hooks/use-translations";
import { getTemplateAnswerPrefill } from "@/lib/prep/templates";
import type { AnswerBankItem } from "@/types/prep";
import { cn } from "@/lib/utils";

type AnswerBankItemCardProps = {
  item: AnswerBankItem;
  expanded: boolean;
  onToggle: () => void;
};

type LanguageTab = "en" | "id";

function hasContent(value: string) {
  return value.trim().length > 0;
}

export function AnswerBankItemCard({
  item,
  expanded,
  onToggle,
}: AnswerBankItemCardProps) {
  const { t, locale } = useTranslations();
  const { updateMutation, deleteMutation } = useAnswerBankMutations();
  const [activeTab, setActiveTab] = useState<LanguageTab>("en");
  const [questionEn, setQuestionEn] = useState(item.questionEn);
  const [questionId, setQuestionId] = useState(item.questionId);
  const [contentEn, setContentEn] = useState(item.contentEn);
  const [contentId, setContentId] = useState(item.contentId);
  const [baseline, setBaseline] = useState(item);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [confirmTemplate, setConfirmTemplate] = useState(false);
  const [justSaved, setJustSaved] = useState(false);
  const articleRef = useRef<HTMLElement>(null);
  const wasExpanded = useRef(expanded);

  if (item.id !== baseline.id || item.updatedAt !== baseline.updatedAt) {
    const wasDirty =
      questionEn !== baseline.questionEn ||
      questionId !== baseline.questionId ||
      contentEn !== baseline.contentEn ||
      contentId !== baseline.contentId;

    setBaseline(item);
    if (!wasDirty || item.id !== baseline.id) {
      setQuestionEn(item.questionEn);
      setQuestionId(item.questionId);
      setContentEn(item.contentEn);
      setContentId(item.contentId);
    }
  }

  const isDirty =
    questionEn !== item.questionEn ||
    questionId !== item.questionId ||
    contentEn !== item.contentEn ||
    contentId !== item.contentId;

  const hasAnyAnswer = hasContent(contentEn) || hasContent(contentId);

  const hintKey = item.templateSlug
    ? `prep.questions.${item.templateSlug}.hint`
    : null;

  const previewAnswer = hasContent(contentEn)
    ? contentEn
    : hasContent(contentId)
      ? contentId
      : "";

  const localizedQuestion =
    locale === "id"
      ? questionId || questionEn
      : questionEn || questionId;

  const title =
    localizedQuestion.trim() ||
    (item.templateSlug
      ? t(`prep.questions.${item.templateSlug}.title`)
      : t("prep.untitledQuestion"));

  useEffect(() => {
    if (expanded && !wasExpanded.current) {
      articleRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
    wasExpanded.current = expanded;
  }, [expanded]);

  useEffect(() => {
    if (!justSaved) return;
    const timer = window.setTimeout(() => setJustSaved(false), 2000);
    return () => window.clearTimeout(timer);
  }, [justSaved]);

  const applyTemplate = () => {
    if (!item.templateSlug) return;
    const prefill = getTemplateAnswerPrefill(item.templateSlug);
    setContentEn(prefill.contentEn);
    setContentId(prefill.contentId);
    setConfirmTemplate(false);
  };

  const handleUseTemplate = () => {
    if (!item.templateSlug) return;
    if (hasAnyAnswer) {
      setConfirmTemplate(true);
      return;
    }
    applyTemplate();
  };

  const handleDiscard = () => {
    setQuestionEn(item.questionEn);
    setQuestionId(item.questionId);
    setContentEn(item.contentEn);
    setContentId(item.contentId);
  };

  const handleSave = async () => {
    await updateMutation.mutateAsync({
      id: item.id,
      input: { questionEn, questionId, contentEn, contentId },
    });
    setJustSaved(true);
  };

  const handleDelete = async () => {
    await deleteMutation.mutateAsync(item.id);
    setConfirmDelete(false);
  };

  const currentQuestion = activeTab === "en" ? questionEn : questionId;
  const setCurrentQuestion = activeTab === "en" ? setQuestionEn : setQuestionId;
  const currentContent = activeTab === "en" ? contentEn : contentId;
  const setCurrentContent = activeTab === "en" ? setContentEn : setContentId;

  const statusLabel = isDirty
    ? t("prep.unsaved")
    : justSaved
      ? t("prep.saved")
      : hasAnyAnswer
        ? t("prep.hasAnswer")
        : t("prep.empty");

  const statusClass = isDirty
    ? "bg-accent/15 text-foreground"
    : justSaved
      ? "bg-primary/10 text-primary"
      : hasAnyAnswer
        ? "bg-primary/10 text-primary"
        : "bg-muted text-muted-foreground";

  return (
    <>
      <article
        ref={articleRef}
        className={cn(
          "rounded-xl border border-border/60 bg-card transition-[box-shadow,border-color]",
          expanded && "shadow-sm",
          isDirty && "border-accent/40",
        )}
      >
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={expanded}
          className="flex w-full items-start gap-3 px-4 py-4 text-left sm:px-5"
        >
          <div className="min-w-0 flex-1 space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="truncate text-lg font-semibold text-foreground">
                {title}
              </h2>
              <span
                className={cn(
                  "shrink-0 rounded-full px-2 py-0.5 text-xs font-medium",
                  statusClass,
                )}
              >
                {statusLabel}
              </span>
            </div>

            {hintKey && !expanded ? (
              <p className="line-clamp-1 text-xs text-muted-foreground sm:text-sm">
                {t(hintKey)}
              </p>
            ) : null}

            {!expanded && previewAnswer ? (
              <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                {previewAnswer}
              </p>
            ) : null}
          </div>

          <ChevronDown
            className={cn(
              "mt-0.5 size-4 shrink-0 text-muted-foreground transition-transform duration-200",
              expanded && "rotate-180",
            )}
            aria-hidden
          />
        </button>

        {expanded ? (
          <div className="space-y-4 border-t border-border/60 px-4 pt-4 pb-4 sm:px-5 sm:pb-5">
            {hintKey ? (
              <p className="text-sm text-muted-foreground">{t(hintKey)}</p>
            ) : null}

            <div className="flex flex-wrap items-center gap-2">
              <div
                className="inline-flex rounded-full border border-border/60 bg-muted/30 p-1"
                role="tablist"
                aria-label={t("prep.languageTabs")}
              >
                {(["en", "id"] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab}
                    onClick={() => setActiveTab(tab)}
                    className={cn(
                      "inline-flex h-10 min-h-10 items-center rounded-full px-3.5 text-sm font-medium transition-colors sm:h-8 sm:min-h-0 sm:px-3 sm:text-xs",
                      activeTab === tab
                        ? "bg-background text-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {tab === "en" ? t("prep.english") : t("prep.bahasa")}
                  </button>
                ))}
              </div>

              {item.templateSlug ? (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleUseTemplate}
                >
                  {t("prep.useTemplate")}
                </Button>
              ) : null}
            </div>

            <div className="space-y-2">
              <Label htmlFor={`${item.id}-question-${activeTab}`}>
                {t("prep.questionLabel")}
              </Label>
              <Input
                id={`${item.id}-question-${activeTab}`}
                value={currentQuestion}
                onChange={(event) => setCurrentQuestion(event.target.value)}
                placeholder={t("prep.questionPlaceholder")}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor={`${item.id}-answer-${activeTab}`}>
                {t("prep.answerLabel")}
              </Label>
              <Textarea
                id={`${item.id}-answer-${activeTab}`}
                value={currentContent}
                onChange={(event) => setCurrentContent(event.target.value)}
                rows={8}
                placeholder={t("prep.answerPlaceholder")}
                className="min-h-40 resize-y"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setConfirmDelete(true)}
                disabled={deleteMutation.isPending}
                className="text-destructive hover:bg-destructive/10 hover:text-destructive"
              >
                <Trash2 className="size-4" aria-hidden />
                {t("prep.delete")}
              </Button>

              <div className="flex items-center gap-2">
                {isDirty ? (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={handleDiscard}
                    disabled={updateMutation.isPending}
                  >
                    {t("prep.discard")}
                  </Button>
                ) : null}
                <Button
                  type="button"
                  size="sm"
                  onClick={handleSave}
                  disabled={!isDirty || updateMutation.isPending}
                >
                  {updateMutation.isPending ? t("prep.saving") : t("prep.save")}
                </Button>
              </div>
            </div>
          </div>
        ) : null}
      </article>

      <ConfirmDialog
        open={confirmDelete}
        title={t("prep.deleteConfirmTitle")}
        description={t("prep.deleteConfirmDescription")}
        confirmLabel={t("prep.delete")}
        cancelLabel={t("common.cancel")}
        variant="destructive"
        isLoading={deleteMutation.isPending}
        onConfirm={handleDelete}
        onCancel={() => setConfirmDelete(false)}
      />

      <ConfirmDialog
        open={confirmTemplate}
        title={t("prep.useTemplateConfirmTitle")}
        description={t("prep.useTemplateConfirmDescription")}
        confirmLabel={t("prep.useTemplate")}
        cancelLabel={t("common.cancel")}
        onConfirm={applyTemplate}
        onCancel={() => setConfirmTemplate(false)}
      />
    </>
  );
}
