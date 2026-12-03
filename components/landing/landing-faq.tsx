"use client";

import { LandingFaqList } from "@/components/landing/landing-faq-list";
import { LandingSection } from "@/components/landing/landing-section";
import { useTranslations } from "@/hooks/use-translations";
import { landingFaqKeys } from "@/lib/landing-faq";
import { landingDisplayHeadingClass } from "@/lib/landing-layout";

export function LandingFaq() {
  const { t } = useTranslations();

  const faqs = landingFaqKeys.map((key) => ({
    question: t(`landing.faq.${key}.question`),
    answer: t(`landing.faq.${key}.answer`),
  }));

  return (
    <LandingSection id="faq" className="scroll-mt-20 sm:scroll-mt-24">
      <h2 id="faq-heading" className={landingDisplayHeadingClass}>
        {t("landing.faq.title")}
      </h2>
      <LandingFaqList faqs={faqs} className="mt-10" />
    </LandingSection>
  );
}
