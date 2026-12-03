"use client";

import type { ReactNode } from "react";
import {
  Bold,
  Copy,
  FileDown,
  Italic,
  List,
  Share2,
  Underline,
} from "lucide-react";

import { LANDING_CV_PREVIEW_NAME } from "@/components/landing/landing-cv-preview-doc";
import { useTranslations } from "@/hooks/use-translations";
import { cn } from "@/lib/utils";

function Moment({
  visual,
  title,
  description,
  visualClassName,
}: {
  visual: ReactNode;
  title: string;
  description: string;
  visualClassName?: string;
}) {
  return (
    <article>
      <div
        className={cn(
          "pointer-events-none select-none overflow-hidden rounded-2xl border border-border/50",
          visualClassName,
        )}
        aria-hidden
      >
        {visual}
      </div>
      <h3 className="mt-4 font-heading text-base font-semibold tracking-tight text-foreground sm:text-lg">
        {title}
      </h3>
      <p className="mt-1.5 text-base leading-relaxed text-pretty text-foreground">
        {description}
      </p>
    </article>
  );
}

function WriteVisual() {
  return (
    <div className="relative h-64 bg-[#f0f0f0] sm:h-72 lg:h-80">
      <div className="absolute inset-x-5 top-8 bottom-0 overflow-hidden rounded-t-md bg-white px-7 pt-7 shadow-[0_8px_30px_rgba(0,0,0,0.08)] sm:inset-x-8 sm:px-9">
        <div className="cv-template-chronological">
          <div className="cv-prose cv-thumb-page !min-h-0 !px-0 !py-0">
            <h1>{LANDING_CV_PREVIEW_NAME}</h1>
            <p>Jakarta · aldy.kusuma@email.com · +62 812 555 0148</p>
            <h2>Work Experience</h2>
            <p>
              <strong>Senior Software Engineer</strong>
            </p>
            <p>GoTo · Jakarta · Mar 2023 – Present</p>
            <div className="mt-3 mb-1 flex items-center gap-0.5 rounded-lg border border-black/10 bg-white p-0.5 shadow-[0_8px_24px_rgba(0,0,0,0.12)] w-fit">
              <span className="inline-flex size-8 items-center justify-center rounded-md bg-black/[0.08] text-black">
                <Bold className="size-3.5" />
              </span>
              <span className="inline-flex size-8 items-center justify-center rounded-md text-black/70">
                <Italic className="size-3.5" />
              </span>
              <span className="inline-flex size-8 items-center justify-center rounded-md text-black/70">
                <Underline className="size-3.5" />
              </span>
              <span className="mx-0.5 hidden h-5 w-px bg-black/10 sm:block" />
              <span className="inline-flex size-8 items-center justify-center rounded-md text-black/70">
                <List className="size-3.5" />
              </span>
            </div>
            <ul>
              <li>
                <span className="rounded-sm bg-[#d7ebe6] box-decoration-clone px-0.5 ring-1 ring-[#8bbbb0]">
                  Led rewrite of merchant checkout in Next.js across GoPay and
                  GoFood entry points
                </span>
              </li>
              <li>
                Cut p95 API latency 40% by introducing caching and query
                redesign
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function ShareVisual({
  shareUrl,
  copyLabel,
  shareLabel,
  exportLabel,
}: {
  shareUrl: string;
  copyLabel: string;
  shareLabel: string;
  exportLabel: string;
}) {
  return (
    <div className="relative h-64 bg-[#f0f0f0] sm:h-72 lg:h-80">
      <div className="flex items-center gap-2 border-b border-black/5 bg-[#f8f9fa] px-3 py-2.5">
        <p className="min-w-0 flex-1 truncate text-sm font-medium text-[#1f1f1f]">
          {LANDING_CV_PREVIEW_NAME}
        </p>
        <span className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-black/70">
          <Share2 className="size-3.5" />
          {shareLabel}
        </span>
        <span className="hidden items-center gap-1.5 rounded-md px-2 py-1 text-xs text-black/70 sm:inline-flex">
          <FileDown className="size-3.5" />
          {exportLabel}
        </span>
      </div>

      <div className="mx-auto mt-5 h-full w-[78%] overflow-hidden bg-white px-6 pt-5 shadow-[0_8px_30px_rgba(0,0,0,0.08)]">
        <div className="cv-template-chronological">
          <div className="cv-prose cv-thumb-page !min-h-0 !px-0 !py-0">
            <h1>{LANDING_CV_PREVIEW_NAME}</h1>
            <p>Jakarta · aldy.kusuma@email.com</p>
            <h2>Work Experience</h2>
            <p>
              <strong>Senior Software Engineer</strong>
            </p>
            <p>GoTo · Jakarta · Mar 2023 – Present</p>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-5 bottom-5 flex items-center gap-2 rounded-xl border border-black/10 bg-white p-2 pl-3 shadow-[0_12px_32px_rgba(0,0,0,0.12)] sm:inset-x-8">
        <p className="min-w-0 flex-1 truncate font-mono text-xs text-[#1f1f1f] sm:text-sm">
          {shareUrl}
        </p>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#1f1f1f] px-2.5 py-1.5 text-xs font-medium text-white">
          <Copy className="size-3" />
          {copyLabel}
        </span>
      </div>
    </div>
  );
}

export function LandingCvMoments() {
  const { t } = useTranslations();
  const shareUrl = t("landing.cvPage.previewShareUrl");
  const copyLabel = t("cv.share.copy");

  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-x-8">
      <Moment
        visual={<WriteVisual />}
        title={t("landing.cvPage.moments.writeTitle")}
        description={t("landing.cvPage.moments.writeDescription")}
      />
      <Moment
        visual={
          <ShareVisual
            shareUrl={shareUrl}
            copyLabel={copyLabel}
            shareLabel={t("cv.share.button")}
            exportLabel={t("cv.exportPdf")}
          />
        }
        title={t("landing.cvPage.moments.shareTitle")}
        description={t("landing.cvPage.moments.shareDescription")}
      />
    </div>
  );
}
