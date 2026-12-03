"use client";

import { LandingCalendarPreview } from "@/components/landing/landing-calendar-preview";
import { LandingShowcaseSection } from "@/components/landing/landing-showcase-section";
import { useTranslations } from "@/hooks/use-translations";

export function LandingCalendarSection() {
  const { t } = useTranslations();

  return (
    <LandingShowcaseSection
      id="calendar"
      title={t("landing.showcases.calendar.title")}
      preview={<LandingCalendarPreview />}
    />
  );
}
