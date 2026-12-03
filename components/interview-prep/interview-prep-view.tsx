"use client";

import Link from "next/link";
import { useMemo, useRef, useState, type ReactNode } from "react";
import { Check, ExternalLink } from "lucide-react";

import { InterviewCountdownBadge } from "@/components/interview-prep/interview-countdown";
import { PrepAnswerEmbed } from "@/components/interview-prep/prep-answer-embed";
import { PrepEditableList } from "@/components/interview-prep/prep-editable-list";
import { PrepSection } from "@/components/interview-prep/prep-section";
import { InterviewStatusBadge } from "@/components/interviews/interview-status-badge";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import type { InterviewQuestionSlug } from "@/data/interview-questions";
import { useInterviewPrepMutations } from "@/hooks/use-interview-prep";
import { useTranslations } from "@/hooks/use-translations";
import { getSuggestedQuestionSlugs } from "@/lib/interview-prep/defaults";
import { formatDuration } from "@/lib/interviews/format";
import { getInterviewFormatLabels } from "@/lib/i18n/labels/interviews";
import { getInterviewStageTypeLabel } from "@/types/interviews";
import {
  INTRO_QUESTION_SLUG,
  STAR_QUESTION_SLUGS,
  isTechnicalStage,
} from "@/types/interview-prep";
import type { InterviewPrepData, InterviewPrepPageData } from "@/types/interview-prep";
import { cn } from "@/lib/utils";

type InterviewPrepViewProps = {
  initialData: InterviewPrepPageData;
};

function countDone(items: { done: boolean }[] | undefined) {
  return items?.filter((item) => item.done).length ?? 0;
}

function MetaBadge({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function InterviewPrepView({ initialData }: InterviewPrepViewProps) {
  const { t } = useTranslations();
  const { application, stage, answerBankItems } = initialData;
  const [prepData, setPrepData] = useState<InterviewPrepData>(initialData.prepData);
  const [companyResearchNotes, setCompanyResearchNotes] = useState(
    initialData.companyResearchNotes ?? "",
  );
  const prepDataRef = useRef(prepData);
  const lastSavedPrepRef = useRef(initialData.prepData);
  const { savePrepData, saveCompanyResearchNotes, isSaving } =
    useInterviewPrepMutations(application.id, stage.id);
  const formatLabels = getInterviewFormatLabels(t);

  const answerBySlug = useMemo(() => {
    const map = new Map<InterviewQuestionSlug, (typeof answerBankItems)[number]>();
    for (const item of answerBankItems) {
      if (item.templateSlug) {
        map.set(item.templateSlug, item);
      }
    }
    return map;
  }, [answerBankItems]);

  const suggestedSlugs = getSuggestedQuestionSlugs(stage.stageType);
  const checklistDone = countDone(prepData.checklist);
  const checklistTotal = prepData.checklist?.length ?? 0;
  const questionsDone = countDone(prepData.questionsToAsk);
  const questionsTotal = prepData.questionsToAsk?.length ?? 0;
  const showTechnical = isTechnicalStage(stage.stageType);
  const typeLabel = getInterviewStageTypeLabel(stage, t);
  const description =
    typeLabel !== stage.name
      ? `${typeLabel} · ${application.position} · ${application.company.name}`
      : `${application.position} · ${application.company.name}`;

  function updatePrepData(recipe: (prev: InterviewPrepData) => InterviewPrepData) {
    const next = recipe(prepDataRef.current);
    prepDataRef.current = next;
    setPrepData(next);
    savePrepData(next, {
      onSuccess: (saved) => {
        lastSavedPrepRef.current = saved;
      },
      onError: () => {
        prepDataRef.current = lastSavedPrepRef.current;
        setPrepData(lastSavedPrepRef.current);
      },
    });
  }

  function togglePracticed(slug: InterviewQuestionSlug) {
    updatePrepData((prev) => {
      const current = prev.practicedQuestionSlugs ?? [];
      const next = current.includes(slug)
        ? current.filter((value) => value !== slug)
        : [...current, slug];
      return { ...prev, practicedQuestionSlugs: next };
    });
  }

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <PageHeader
          showOnMobile
          title={stage.name}
          description={description}
          action={
            <>
              <Button
                variant="outline"
                nativeButton={false}
                render={<Link href={`/applications/${application.id}`} />}
              >
                {t("interviewPrep.backToApplication")}
              </Button>
              {stage.meetingLink ? (
                <Button
                  nativeButton={false}
                  render={
                    <Link
                      href={stage.meetingLink}
                      target="_blank"
                      rel="noreferrer"
                    />
                  }
                >
                  {t("interviewPrep.joinMeeting")}
                  <ExternalLink className="size-3.5" />
                </Button>
              ) : null}
            </>
          }
        />

        <div className="flex flex-wrap items-center gap-1.5">
          <InterviewStatusBadge status={stage.status} />
          {stage.interviewFormat ? (
            <MetaBadge>{formatLabels[stage.interviewFormat]}</MetaBadge>
          ) : null}
          {stage.durationMinutes ? (
            <MetaBadge>{formatDuration(stage.durationMinutes)}</MetaBadge>
          ) : null}
          <InterviewCountdownBadge scheduledAt={stage.scheduledAt} />
          {checklistTotal > 0 ? (
            <MetaBadge>
              {t("interviewPrep.progress", {
                done: checklistDone,
                total: checklistTotal,
              })}
            </MetaBadge>
          ) : null}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] xl:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="min-w-0 space-y-6">
          <div
            className={
              application.jobDescription
                ? "grid gap-6 md:grid-cols-2"
                : "grid gap-6"
            }
          >
            <PrepSection title={t("interviewPrep.sections.companySummary")}>
              <div className="mb-3 space-y-0.5">
                <p className="text-lg font-semibold text-foreground">
                  {application.company.name}
                </p>
                {application.company.website ? (
                  <a
                    href={application.company.website}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex max-w-full items-center gap-1 truncate text-sm text-primary hover:underline"
                  >
                    <span className="truncate">
                      {application.company.website.replace(/^https?:\/\//, "")}
                    </span>
                    <ExternalLink className="size-3.5 shrink-0" />
                  </a>
                ) : null}
              </div>
              <Textarea
                value={companyResearchNotes}
                onChange={(event) => setCompanyResearchNotes(event.target.value)}
                onBlur={() => {
                  const trimmed = companyResearchNotes.trim();
                  saveCompanyResearchNotes(trimmed.length === 0 ? null : trimmed);
                }}
                placeholder={t("interviewPrep.companyResearchPlaceholder")}
                rows={5}
                disabled={isSaving}
                className="resize-none"
              />
            </PrepSection>

            <PrepSection title={t("interviewPrep.sections.jobRequirements")}>
              {application.jobUrl ? (
                <p className="mb-3">
                  <a
                    href={application.jobUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                  >
                    {t("interviewPrep.viewJobPosting")}
                    <ExternalLink className="size-3.5" />
                  </a>
                </p>
              ) : null}
              {application.jobDescription ? (
                <div className="max-h-48 overflow-y-auto">
                  <p className="whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground">
                    {application.jobDescription}
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-foreground">
                      {t("interviewPrep.jobRequirementsEmptyTitle")}
                    </p>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {t("interviewPrep.jobRequirementsEmptyDescription")}
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    nativeButton={false}
                    render={
                      <Link href={`/applications/${application.id}/edit`} />
                    }
                  >
                    {t("interviewPrep.addJobDescription")}
                  </Button>
                </div>
              )}
            </PrepSection>
          </div>

          <PrepSection title={t("interviewPrep.sections.personalIntro")}>
            <div className="space-y-4">
              <PrepAnswerEmbed
                slug={INTRO_QUESTION_SLUG}
                item={answerBySlug.get(INTRO_QUESTION_SLUG) ?? null}
              />
              <Textarea
                value={prepData.stageIntroNote ?? ""}
                onChange={(event) => {
                  const stageIntroNote = event.target.value;
                  const next = { ...prepDataRef.current, stageIntroNote };
                  prepDataRef.current = next;
                  setPrepData(next);
                }}
                onBlur={(event) =>
                  updatePrepData((prev) => ({
                    ...prev,
                    stageIntroNote: event.target.value,
                  }))
                }
                placeholder={t("interviewPrep.stageIntroPlaceholder")}
                rows={3}
                className="resize-none"
              />
            </div>
          </PrepSection>

          <PrepSection title={t("interviewPrep.sections.starStories")}>
            <div className="grid gap-4 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-5">
              {STAR_QUESTION_SLUGS.map((slug) => (
                <PrepAnswerEmbed
                  key={slug}
                  slug={slug}
                  item={answerBySlug.get(slug) ?? null}
                  compact
                />
              ))}
            </div>
          </PrepSection>

          <PrepSection title={t("interviewPrep.sections.possibleQuestions")}>
            <ul className="divide-y divide-border/50">
              {suggestedSlugs.map((slug) => {
                const practiced = (prepData.practicedQuestionSlugs ?? []).includes(
                  slug,
                );
                const hasAnswer = Boolean(answerBySlug.get(slug));

                return (
                  <li
                    key={slug}
                    className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                  >
                    <div className="min-w-0">
                      <p className="text-base font-semibold text-foreground">
                        {t(`prep.questions.${slug}.title`)}
                      </p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {hasAnswer
                          ? t("prep.hasAnswer")
                          : t("interviewPrep.noAnswerYet")}
                      </p>
                    </div>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      className="gap-1.5"
                      onClick={() => togglePracticed(slug)}
                    >
                      {practiced ? (
                        <Check className="size-3.5" aria-hidden />
                      ) : null}
                      {practiced
                        ? t("interviewPrep.practiced")
                        : t("interviewPrep.markPracticed")}
                    </Button>
                  </li>
                );
              })}
            </ul>
          </PrepSection>

          <PrepSection
            title={t("interviewPrep.sections.questionsToAsk")}
            description={
              questionsTotal > 0
                ? t("interviewPrep.progress", {
                    done: questionsDone,
                    total: questionsTotal,
                  })
                : undefined
            }
          >
            <PrepEditableList
              embedded
              items={prepData.questionsToAsk ?? []}
              onChange={(questionsToAsk) =>
                updatePrepData((prev) => ({ ...prev, questionsToAsk }))
              }
            />
          </PrepSection>

          {showTechnical ? (
            <PrepSection title={t("interviewPrep.sections.technicalTopics")}>
              <PrepEditableList
                embedded
                items={prepData.technicalTopics ?? []}
                onChange={(technicalTopics) =>
                  updatePrepData((prev) => ({ ...prev, technicalTopics }))
                }
              />
            </PrepSection>
          ) : null}
        </div>

        <aside className="min-w-0 rounded-2xl border border-border/60 bg-card xl:sticky xl:top-4 xl:self-start">
          <div className="border-b border-border/50 px-4 py-3">
            <h2 className="text-base font-semibold text-foreground">
              {t("interviewPrep.sections.checklist")}
            </h2>
            {checklistTotal > 0 ? (
              <p className="mt-0.5 text-xs text-muted-foreground">
                {t("interviewPrep.progress", {
                  done: checklistDone,
                  total: checklistTotal,
                })}
              </p>
            ) : null}
          </div>
          <PrepEditableList
            embedded
            items={prepData.checklist ?? []}
            onChange={(checklist) =>
              updatePrepData((prev) => ({ ...prev, checklist }))
            }
          />
        </aside>
      </div>

      {isSaving ? (
        <p className="text-center text-xs text-muted-foreground">
          {t("prep.saving")}
        </p>
      ) : null}
    </div>
  );
}
