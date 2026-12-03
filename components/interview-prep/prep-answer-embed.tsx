"use client";

import Link from "next/link";

import { Button } from "@/components/ui/button";
import { useTranslations } from "@/hooks/use-translations";
import type { InterviewQuestionSlug } from "@/data/interview-questions";
import type { AnswerBankItem } from "@/types/prep";
import { cn } from "@/lib/utils";

type PrepAnswerEmbedProps = {
  slug: InterviewQuestionSlug;
  item: AnswerBankItem | null;
  compact?: boolean;
};

export function PrepAnswerEmbed({
  slug,
  item,
  compact = false,
}: PrepAnswerEmbedProps) {
  const { t, locale } = useTranslations();
  const title = t(`prep.questions.${slug}.title`);
  const hint = t(`prep.questions.${slug}.hint`);
  const content =
    locale === "id"
      ? (item?.contentId || item?.contentEn || "")
      : (item?.contentEn || item?.contentId || "");
  const hasContent = content.trim().length > 0;

  return (
    <article className="space-y-2">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0 space-y-0.5">
          <h3 className="text-lg font-semibold text-foreground">{title}</h3>
          {!compact || !hasContent ? (
            <p className="text-xs text-muted-foreground">{hint}</p>
          ) : null}
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="h-7 shrink-0 px-2 text-xs"
          nativeButton={false}
          render={
            <Link href={item ? `/prep#answer-${item.id}` : "/prep"} />
          }
        >
          {item
            ? t("interviewPrep.editInAnswerBank")
            : t("interviewPrep.openAnswerBank")}
        </Button>
      </div>

      {hasContent ? (
        <p
          className={cn(
            "whitespace-pre-wrap text-sm leading-relaxed text-foreground",
            compact && "line-clamp-4",
          )}
        >
          {content}
        </p>
      ) : (
        <p className="text-sm text-muted-foreground">
          {t("interviewPrep.noAnswerYet")}
        </p>
      )}
    </article>
  );
}
