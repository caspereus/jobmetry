"use client";

import { ArrowLeft, Check, Copy, Mail } from "lucide-react";
import { useMemo, useState } from "react";

import {
  FOLLOW_UP_CATEGORIES,
  getTemplatesByCategory,
  type FollowUpCategory,
  type FollowUpTemplateSlug,
} from "@/data/follow-up-templates";
import { BottomSheet } from "@/components/motion/bottom-sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useTranslations } from "@/hooks/use-translations";
import {
  buildFollowUpTemplateVars,
  fillFollowUpTemplate,
  type FollowUpTemplateSource,
} from "@/lib/applications/follow-up-templates";
import { cn } from "@/lib/utils";

type FollowUpTemplatesSheetProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  source: FollowUpTemplateSource;
};

export function FollowUpTemplatesTrigger({
  source,
  className,
}: {
  source: FollowUpTemplateSource;
  className?: string;
}) {
  const { t } = useTranslations();
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        type="button"
        variant="outline"
        onClick={() => setOpen(true)}
        className={cn("gap-1.5", className)}
      >
        <Mail className="size-3.5" aria-hidden />
        {t("applications.followUp.open")}
      </Button>
      <FollowUpTemplatesSheet
        open={open}
        onOpenChange={setOpen}
        source={source}
      />
    </>
  );
}

export function FollowUpTemplatesSheet({
  open,
  onOpenChange,
  source,
}: FollowUpTemplatesSheetProps) {
  const { t, locale } = useTranslations();
  const [selectedCategory, setSelectedCategory] =
    useState<FollowUpCategory | null>(null);
  const [selectedSlug, setSelectedSlug] = useState<FollowUpTemplateSlug | null>(
    null,
  );
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [copied, setCopied] = useState<"message" | "all" | null>(null);

  const vars = useMemo(
    () =>
      buildFollowUpTemplateVars(source, locale, {
        recruiterName: t("applications.followUp.placeholders.recruiterName"),
        interviewDate: t("applications.followUp.placeholders.interviewDate"),
      }),
    [source, locale, t],
  );

  const categoryTemplates = useMemo(
    () => (selectedCategory ? getTemplatesByCategory(selectedCategory) : []),
    [selectedCategory],
  );

  function resetSheetState() {
    setSelectedCategory(null);
    setSelectedSlug(null);
    setSubject("");
    setBody("");
    setCopied(null);
  }

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen) {
      resetSheetState();
    }
    onOpenChange(nextOpen);
  }

  function selectTemplate(slug: FollowUpTemplateSlug) {
    const filledSubject = fillFollowUpTemplate(
      t(`applications.followUp.templates.${slug}.subject`),
      vars,
    );
    const filledBody = fillFollowUpTemplate(
      t(`applications.followUp.templates.${slug}.body`),
      vars,
    );
    setSelectedSlug(slug);
    setSubject(filledSubject);
    setBody(filledBody);
    setCopied(null);
  }

  async function copyText(text: string, mode: "message" | "all") {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(mode);
      window.setTimeout(() => setCopied(null), 2000);
    } catch {
      const textarea = document.getElementById(
        "follow-up-body",
      ) as HTMLTextAreaElement | null;
      textarea?.select();
    }
  }

  function renderBack(onClick: () => void) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="mb-2 inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-3.5" aria-hidden />
        {t("applications.followUp.back")}
      </button>
    );
  }

  return (
    <BottomSheet
      open={open}
      onOpenChange={handleOpenChange}
      ariaLabel={t("applications.followUp.title")}
      className="max-h-[min(90dvh,760px)] sm:mx-auto sm:max-w-lg"
    >
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden px-4 pb-6 pt-2">
        {selectedSlug ? (
          <div className="flex min-h-0 flex-1 flex-col gap-4">
            <div className="space-y-1 border-b border-border/60 pb-4">
              {renderBack(() => {
                setSelectedSlug(null);
                setCopied(null);
              })}
              <h2 className="text-lg font-semibold text-foreground">
                {t(`applications.followUp.templates.${selectedSlug}.title`)}
              </h2>
              <p className="text-sm text-muted-foreground">
                {t("applications.followUp.editHint")}
              </p>
            </div>

            <div className="min-h-0 flex-1 space-y-4 overflow-y-auto">
              <div className="space-y-2">
                <Label htmlFor="follow-up-subject">
                  {t("applications.followUp.subject")}
                </Label>
                <Input
                  id="follow-up-subject"
                  value={subject}
                  onChange={(event) => setSubject(event.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="follow-up-body">
                  {t("applications.followUp.body")}
                </Label>
                <Textarea
                  id="follow-up-body"
                  value={body}
                  onChange={(event) => setBody(event.target.value)}
                  rows={12}
                  className="min-h-48 resize-y"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2 border-t border-border/60 pt-4 sm:flex-row">
              <Button
                type="button"
                variant="outline"
                className="gap-1.5 whitespace-nowrap sm:flex-1"
                onClick={() => void copyText(body, "message")}
              >
                {copied === "message" ? (
                  <Check className="size-3.5" aria-hidden />
                ) : (
                  <Copy className="size-3.5" aria-hidden />
                )}
                {copied === "message"
                  ? t("applications.followUp.copied")
                  : t("applications.followUp.copyBody")}
              </Button>
              <Button
                type="button"
                className="gap-1.5 whitespace-nowrap sm:flex-1"
                onClick={() =>
                  void copyText(
                    `${t("applications.followUp.subject")}: ${subject}\n\n${body}`,
                    "all",
                  )
                }
              >
                {copied === "all" ? (
                  <Check className="size-3.5" aria-hidden />
                ) : (
                  <Copy className="size-3.5" aria-hidden />
                )}
                {copied === "all"
                  ? t("applications.followUp.copied")
                  : t("applications.followUp.copyAll")}
              </Button>
            </div>
          </div>
        ) : selectedCategory ? (
          <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
            <div className="space-y-1 border-b border-border/60 pb-4">
              {renderBack(() => setSelectedCategory(null))}
              <h2 className="text-lg font-semibold text-foreground">
                {t(`applications.followUp.categories.${selectedCategory}.title`)}
              </h2>
              <p className="text-sm text-muted-foreground">
                {t(
                  `applications.followUp.categories.${selectedCategory}.description`,
                )}
              </p>
            </div>

            <ul className="mt-4 min-h-0 flex-1 space-y-2 overflow-y-auto">
              {categoryTemplates.map((template) => (
                <li key={template.slug}>
                  <button
                    type="button"
                    onClick={() => selectTemplate(template.slug)}
                    className={cn(
                      "w-full rounded-xl border border-border/60 bg-card p-4 text-left transition-colors",
                      "hover:border-primary/30 hover:bg-primary/5",
                    )}
                  >
                    <p className="font-medium text-foreground">
                      {t(
                        `applications.followUp.templates.${template.slug}.title`,
                      )}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {t(
                        `applications.followUp.templates.${template.slug}.description`,
                      )}
                    </p>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
            <div className="space-y-1 border-b border-border/60 pb-4">
              <h2 className="text-lg font-semibold text-foreground">
                {t("applications.followUp.title")}
              </h2>
              <p className="text-sm text-muted-foreground">
                {t("applications.followUp.description")}
              </p>
            </div>

            <ul className="mt-4 min-h-0 flex-1 space-y-2 overflow-y-auto">
              {FOLLOW_UP_CATEGORIES.map((category) => (
                <li key={category}>
                  <button
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={cn(
                      "w-full rounded-xl border border-border/60 bg-card p-4 text-left transition-colors",
                      "hover:border-primary/30 hover:bg-primary/5",
                    )}
                  >
                    <p className="font-medium text-foreground">
                      {t(`applications.followUp.categories.${category}.title`)}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {t(
                        `applications.followUp.categories.${category}.description`,
                      )}
                    </p>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </BottomSheet>
  );
}
