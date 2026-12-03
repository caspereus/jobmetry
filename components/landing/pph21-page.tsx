"use client";

import { LandingCta } from "@/components/landing/landing-cta";
import { LandingFooter } from "@/components/landing/landing-footer";
import { LandingHeader } from "@/components/landing/landing-header";
import {
  LandingHeroDecoration,
  landingHeroBackgroundClassName,
} from "@/components/landing/landing-hero-decoration";
import { LandingSection } from "@/components/landing/landing-section";
import { Pph21Calculator } from "@/components/landing/pph21-calculator";
import { Pph21Faq } from "@/components/landing/pph21-faq";
import { Pph21Guide } from "@/components/landing/pph21-guide";
import { useLocalizedPath } from "@/hooks/use-localized-path";
import { useTranslations } from "@/hooks/use-translations";
import { marketingPageIntroClass } from "@/lib/landing-layout";
import { cn } from "@/lib/utils";

const REGISTER_HREF =
  "/register?utm_source=pph21_landing&utm_medium=organic&utm_campaign=pph21_landing";

export function Pph21Page() {
  const { t } = useTranslations();
  const path = useLocalizedPath();
  const registerHref = path(REGISTER_HREF);

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <LandingHeader />
      <main>
        <section
          className={`relative overflow-hidden ${landingHeroBackgroundClassName}`}
        >
          <LandingHeroDecoration placement="right" />
          <div className="relative z-10 mx-auto max-w-6xl px-5 pb-14 pt-[5.5rem] sm:px-8 sm:pb-20 sm:pt-32 lg:pb-24">
            <div className="max-w-2xl text-left">
              <p className="text-sm font-medium text-foreground">
                {t("landing.pph21Page.kicker")}
              </p>
              <h1 className="mt-3 font-serif text-3xl font-semibold leading-[1.15] tracking-tight text-balance text-foreground sm:text-4xl sm:leading-tight lg:text-5xl">
                {t("landing.pph21Page.title")}
              </h1>
              <p className={cn(marketingPageIntroClass, "mt-3 sm:mt-5")}>
                {t("landing.pph21Page.description")}
              </p>
            </div>
          </div>
        </section>

        <LandingSection
          id="kalkulator"
          className="scroll-mt-20 sm:scroll-mt-24"
        >
          <Pph21Calculator />
        </LandingSection>

        <Pph21Guide />

        <Pph21Faq />

        <LandingCta
          title={t("landing.pph21Page.ctaTitle")}
          createAccountHref={registerHref}
        />
      </main>
      <LandingFooter />
    </div>
  );
}
