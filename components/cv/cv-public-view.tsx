import Link from "next/link";

import { CvDocumentView } from "@/components/cv/cv-document-view";
import type { SharedCv } from "@/types/cv";

const REGISTER_HREF =
  "/register?utm_source=cv_share&utm_medium=referral&utm_campaign=shared_cv";
const HOME_HREF =
  "/?utm_source=cv_share&utm_medium=referral&utm_campaign=shared_cv";

type CvPublicViewProps = {
  cv: SharedCv;
  poweredByLabel: string;
  updatedLabel: string;
  ctaTitle: string;
  ctaDescription: string;
  ctaLabel: string;
};

export function CvPublicView({
  cv,
  poweredByLabel,
  updatedLabel,
  ctaTitle,
  ctaDescription,
  ctaLabel,
}: CvPublicViewProps) {
  return (
    <div className="cv-editor-surface min-h-dvh bg-[#f0f0f0] text-[#1f1f1f]">
      <header className="cv-no-print border-b border-black/5 bg-[#f8f9fa]">
        <div className="mx-auto flex max-w-[980px] items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-[#1f1f1f]">
              {cv.title}
            </p>
            <p className="mt-0.5 text-xs text-black/45">{updatedLabel}</p>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <Link
              href={HOME_HREF}
              className="hidden text-xs text-black/45 transition-colors hover:text-black/70 sm:inline"
            >
              {poweredByLabel}
            </Link>
            <Link
              href={REGISTER_HREF}
              className="rounded-md bg-[#1f1f1f] px-3 py-1.5 text-xs font-medium text-white transition-opacity hover:opacity-90"
            >
              {ctaLabel}
            </Link>
          </div>
        </div>
      </header>

      <div className="px-3 py-8 sm:px-6 sm:py-10 md:py-12">
        <CvDocumentView content={cv.content} />
      </div>

      <aside className="cv-no-print border-t border-black/5 bg-[#f8f9fa]">
        <div className="mx-auto flex max-w-[980px] flex-col gap-3 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="min-w-0">
            <p className="text-sm font-medium text-[#1f1f1f]">{ctaTitle}</p>
            <p className="mt-0.5 text-xs text-black/45">{ctaDescription}</p>
          </div>
          <Link
            href={REGISTER_HREF}
            className="inline-flex shrink-0 items-center justify-center rounded-md bg-[#1f1f1f] px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            {ctaLabel}
          </Link>
        </div>
      </aside>
    </div>
  );
}
