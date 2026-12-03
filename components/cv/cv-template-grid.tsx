"use client";

import { CvListPreview } from "@/components/cv/cv-list-preview";
import { useTranslations } from "@/hooks/use-translations";
import {
  createCvDocFromTemplate,
  CV_TEMPLATE_CATALOG,
  type CvTemplateSlug,
} from "@/lib/cv/templates";
import { cn } from "@/lib/utils";

const TEMPLATE_PREVIEW_DOCS = Object.fromEntries(
  CV_TEMPLATE_CATALOG.map((template) => [
    template.slug,
    createCvDocFromTemplate(template.slug),
  ]),
) as Record<CvTemplateSlug, ReturnType<typeof createCvDocFromTemplate>>;

type CvTemplateGridProps = {
  onSelect: (slug: CvTemplateSlug) => void;
  isLoading?: boolean;
  className?: string;
};

export function CvTemplateGrid({
  onSelect,
  isLoading = false,
  className,
}: CvTemplateGridProps) {
  const { t } = useTranslations();

  return (
    <ul
      className={cn(
        "grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4",
        className,
      )}
    >
      {CV_TEMPLATE_CATALOG.map((template) => (
        <li key={template.slug}>
          <button
            type="button"
            disabled={isLoading}
            onClick={() => onSelect(template.slug)}
            className={cn(
              "group flex w-full flex-col gap-2 rounded-lg text-left outline-none",
              "focus-visible:ring-2 focus-visible:ring-ring",
              "disabled:pointer-events-none disabled:opacity-60",
            )}
          >
            <div className="overflow-hidden rounded-lg border border-border/50 bg-white shadow-sm transition-[box-shadow,border-color] group-hover:border-border group-hover:shadow-md">
              <CvListPreview
                doc={TEMPLATE_PREVIEW_DOCS[template.slug]}
                templateSlug={template.slug}
                emptyLabel={t("cv.emptyPreview")}
              />
            </div>
            <span className="min-w-0 px-0.5">
              <span className="block truncate text-lg font-semibold text-foreground">
                {t(`cv.templates.${template.slug}.title`)}
              </span>
              <span className="mt-0.5 block truncate text-xs text-muted-foreground">
                {t(`cv.templates.${template.slug}.bestFor`)}
              </span>
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}
