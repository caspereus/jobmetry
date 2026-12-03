"use client";

import { useMemo } from "react";

import {
  INTERVIEW_QUESTION_CATALOG,
  INTERVIEW_QUESTION_CATEGORIES,
} from "@/data/interview-questions";
import type { InterviewQuestionSlug } from "@/data/interview-questions";
import { BottomSheet } from "@/components/motion/bottom-sheet";
import { useTranslations } from "@/hooks/use-translations";
import { cn } from "@/lib/utils";

type TemplatePickerSheetProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelect: (slug: InterviewQuestionSlug) => void;
};

export function TemplatePickerSheet({
  open,
  onOpenChange,
  onSelect,
}: TemplatePickerSheetProps) {
  const { t } = useTranslations();

  const grouped = useMemo(() => {
    return INTERVIEW_QUESTION_CATEGORIES.map((category) => ({
      category,
      templates: INTERVIEW_QUESTION_CATALOG.filter(
        (template) => template.category === category,
      ),
    })).filter((group) => group.templates.length > 0);
  }, []);

  return (
    <BottomSheet
      open={open}
      onOpenChange={onOpenChange}
      ariaLabel={t("prep.templatePickerTitle")}
      className="max-h-[min(85dvh,720px)]"
    >
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden px-4 pb-6 pt-2">
        <div className="space-y-1 border-b border-border/60 pb-4">
          <h2 className="text-lg font-semibold text-foreground">
            {t("prep.templatePickerTitle")}
          </h2>
          <p className="text-sm text-muted-foreground">
            {t("prep.templatePickerDescription")}
          </p>
        </div>

        <div className="mt-4 min-h-0 flex-1 space-y-5 overflow-y-auto">
          {grouped.map((group) => (
            <section key={group.category} className="space-y-2">
              <h3 className="px-0.5 text-xs font-medium text-muted-foreground">
                {t(`prep.categories.${group.category}`)}
              </h3>
              <ul className="space-y-2">
                {group.templates.map((template) => {
                  const titleKey = `prep.questions.${template.slug}.title`;
                  const hintKey = `prep.questions.${template.slug}.hint`;

                  return (
                    <li key={template.slug}>
                      <button
                        type="button"
                        onClick={() => {
                          onSelect(template.slug);
                          onOpenChange(false);
                        }}
                        className={cn(
                          "w-full rounded-xl border border-border/60 bg-card p-4 text-left transition-colors",
                          "hover:border-primary/30 hover:bg-primary/5",
                          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        )}
                      >
                        <p className="font-medium text-foreground">
                          {t(titleKey)}
                        </p>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {t(hintKey)}
                        </p>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </BottomSheet>
  );
}
