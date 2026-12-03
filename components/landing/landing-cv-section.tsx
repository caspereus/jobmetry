"use client";

import { LandingCvMoments } from "@/components/landing/landing-cv-moments";
import { LandingShowcaseSection } from "@/components/landing/landing-showcase-section";
import { useTranslations } from "@/hooks/use-translations";

export function LandingCvSection() {
  const { t } = useTranslations();

  return (
    <LandingShowcaseSection
      id="cv"
      title={t("landing.cvPage.title")}
      preview={<LandingCvMoments />}
    />
  );
}
