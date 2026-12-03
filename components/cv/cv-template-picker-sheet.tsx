"use client";

import { CvTemplateGrid } from "@/components/cv/cv-template-grid";
import { BottomSheet } from "@/components/motion/bottom-sheet";
import { useTranslations } from "@/hooks/use-translations";
import type { CvTemplateSlug } from "@/lib/cv/templates";

type CvTemplatePickerSheetProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelect: (slug: CvTemplateSlug) => void;
  isLoading?: boolean;
};

export function CvTemplatePickerSheet({
  open,
  onOpenChange,
  onSelect,
  isLoading = false,
}: CvTemplatePickerSheetProps) {
  const { t } = useTranslations();

  return (
    <BottomSheet
      open={open}
      onOpenChange={onOpenChange}
      ariaLabel={t("cv.templatePickerTitle")}
      className="max-h-[min(92dvh,900px)] max-w-3xl sm:max-w-4xl"
    >
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden px-4 pb-6 pt-2">
        <div className="pb-4">
          <h2 className="text-lg font-semibold text-foreground">
            {t("cv.templatePickerTitle")}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {t("cv.templatePickerDescription")}
          </p>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto pb-1">
          <CvTemplateGrid onSelect={onSelect} isLoading={isLoading} />
        </div>
      </div>
    </BottomSheet>
  );
}
