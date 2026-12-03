"use client";

import Link from "next/link";

import { LandingApplicationsTablePreview } from "@/components/landing/landing-applications-table-preview";
import {
  LandingHeroDecoration,
  landingHeroBackgroundClassName,
} from "@/components/landing/landing-hero-decoration";
import { Button } from "@/components/ui/button";
import { useLocalizedPath } from "@/hooks/use-localized-path";
import { useTranslations } from "@/hooks/use-translations";
import {
  landingButtonClass,
  landingCtaRowClass,
} from "@/lib/landing-layout";
import { cn } from "@/lib/utils";

export function LandingHero() {
  const { t } = useTranslations();
  const path = useLocalizedPath();

  return (
    <section
      className={`relative overflow-hidden ${landingHeroBackgroundClassName}`}
    >
      <LandingHeroDecoration placement="bottom" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 pb-8 pt-[5.5rem] sm:px-8 sm:pb-16 sm:pt-32 lg:pb-20">
        <div className="max-w-2xl text-left sm:mt-20">
          <h1 className="font-serif text-3xl font-semibold leading-[1.15] tracking-tight text-balance text-foreground sm:text-4xl sm:leading-tight lg:text-5xl">
            {t("landing.hero.title")}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-pretty text-foreground sm:mt-5 sm:text-lg">
            {t("landing.hero.description")}
          </p>
          <div className={cn(landingCtaRowClass, "sm:mt-8")}>
            <Button
              size="lg"
              className={cn(landingButtonClass, "w-full sm:w-auto")}
              render={
                <Link href={path("/register")}>{t("landing.hero.getStarted")}</Link>
              }
            />
            <Button
              variant="secondary"
              size="lg"
              className={cn(landingButtonClass, "w-full sm:w-auto")}
              render={
                <Link href={path("/login")}>{t("landing.hero.signIn")}</Link>
              }
            />
          </div>
        </div>

        <LandingApplicationsTablePreview className="mt-8 sm:mt-12" />
      </div>
    </section>
  );
}
