"use client";

import { Check, Copy, Link2Off, LoaderCircle } from "lucide-react";
import { useState } from "react";

import { BottomSheet } from "@/components/motion/bottom-sheet";
import { Button } from "@/components/ui/button";
import { useTranslations } from "@/hooks/use-translations";
import { cn } from "@/lib/utils";

type CvShareSheetProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  shareUrl: string | null;
  isEnabling: boolean;
  isDisabling: boolean;
  onEnable: () => void;
  onDisable: () => void;
};

export function CvShareSheet({
  open,
  onOpenChange,
  shareUrl,
  isEnabling,
  isDisabling,
  onEnable,
  onDisable,
}: CvShareSheetProps) {
  const { t } = useTranslations();
  const [copied, setCopied] = useState(false);
  const isShared = Boolean(shareUrl);
  const busy = isEnabling || isDisabling;

  async function handleCopy() {
    if (!shareUrl) {
      return;
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: select input text so the user can copy manually.
      const input = document.getElementById(
        "cv-share-url",
      ) as HTMLInputElement | null;
      input?.select();
    }
  }

  return (
    <BottomSheet
      open={open}
      onOpenChange={onOpenChange}
      ariaLabel={t("cv.share.title")}
      className="sm:mx-auto"
    >
      <div className="flex flex-col gap-4 px-5 pt-3 pb-6">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-foreground dark:font-medium dark:text-muted-foreground">
            {t("cv.share.title")}
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
            {isShared
              ? t("cv.share.descriptionActive")
              : t("cv.share.description")}
          </p>
        </div>

        {isShared && shareUrl ? (
          <div className="flex flex-col gap-3">
            <div className="flex gap-2">
              <input
                id="cv-share-url"
                readOnly
                value={shareUrl}
                className={cn(
                  "min-w-0 flex-1 rounded-lg border border-border/80 bg-muted/40 px-3 py-2",
                  "text-sm text-foreground outline-none",
                )}
                onFocus={(event) => event.currentTarget.select()}
              />
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => void handleCopy()}
                className="shrink-0 gap-1.5"
                aria-label={t("cv.share.copy")}
              >
                {copied ? (
                  <Check className="size-3.5" aria-hidden />
                ) : (
                  <Copy className="size-3.5" aria-hidden />
                )}
                {copied ? t("cv.share.copied") : t("cv.share.copy")}
              </Button>
            </div>

            <Button
              type="button"
              variant="outline"
              disabled={busy}
              onClick={onDisable}
              className="w-full gap-1.5 text-muted-foreground"
            >
              {isDisabling ? (
                <LoaderCircle className="size-3.5 animate-spin" aria-hidden />
              ) : (
                <Link2Off className="size-3.5" aria-hidden />
              )}
              {t("cv.share.disable")}
            </Button>
          </div>
        ) : (
          <Button
            type="button"
            disabled={busy}
            onClick={onEnable}
            className="w-full gap-1.5"
          >
            {isEnabling ? (
              <LoaderCircle className="size-3.5 animate-spin" aria-hidden />
            ) : null}
            {t("cv.share.enable")}
          </Button>
        )}
      </div>
    </BottomSheet>
  );
}
