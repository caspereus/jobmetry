"use client";

import { LandingFaqList } from "@/components/landing/landing-faq-list";
import { LandingSection } from "@/components/landing/landing-section";
import { useTranslations } from "@/hooks/use-translations";
import { landingDisplayHeadingClass } from "@/lib/landing-layout";
import { pph21FaqKeys } from "@/lib/pph21-faq";

export function Pph21Faq() {
  const { t } = useTranslations();

  const faqs = pph21FaqKeys.map((key) => ({
    question: t(`landing.pph21Page.faq.${key}.question`),
    answer: t(`landing.pph21Page.faq.${key}.answer`),
  }));

  return (
    <LandingSection id="pph21-faq" className="scroll-mt-20 sm:scroll-mt-24">
      <h2 id="pph21-faq-heading" className={landingDisplayHeadingClass}>
        {t("landing.pph21Page.faqTitle")}
      </h2>
      <LandingFaqList faqs={faqs} className="mt-10" />
    </LandingSection>
  );
}
