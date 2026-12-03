"use client";

import { LandingAnalyticsPreview } from "@/components/landing/landing-analytics-preview";
import { LandingShowcaseSection } from "@/components/landing/landing-showcase-section";
import { useTranslations } from "@/hooks/use-translations";

export function LandingAnalyticsSection() {
  const { t } = useTranslations();

  return (
    <LandingShowcaseSection
      id="analytics"
      title={t("landing.showcases.analytics.title")}
      preview={<LandingAnalyticsPreview />}
    />
  );
}
