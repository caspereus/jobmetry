"use client";

import Link from "next/link";

import {
  LandingHeroDecoration,
  landingHeroBackgroundClassName,
} from "@/components/landing/landing-hero-decoration";
import { Button } from "@/components/ui/button";
import { useLocalizedPath } from "@/hooks/use-localized-path";
import { useTranslations } from "@/hooks/use-translations";
import {
  landingButtonClass,
  landingDisplayHeadingClass,
  landingShellClass,
} from "@/lib/landing-layout";
import { cn } from "@/lib/utils";

type LandingCtaProps = {
  title?: string;
  createAccountHref?: string;
  createAccountLabel?: string;
};

export function LandingCta({
  title,
  createAccountHref,
  createAccountLabel,
}: LandingCtaProps) {
  const { t } = useTranslations();
  const path = useLocalizedPath();

  return (
    <section
      className={cn(
        landingHeroBackgroundClassName,
        "border-t border-border/40 py-10 sm:py-14",
      )}
    >
      <LandingHeroDecoration placement="bottom" />
      <div
        className={cn(
          landingShellClass,
          "relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between sm:gap-10",
        )}
      >
        <h2
          className={cn(
            landingDisplayHeadingClass,
            "max-w-xl leading-snug sm:text-3xl",
          )}
        >
          {title ?? t("landing.cta.title")}
        </h2>
        <Button
          size="lg"
          className={cn(landingButtonClass, "w-full shrink-0 sm:w-auto")}
          render={
            <Link href={createAccountHref ?? path("/register")}>
              {createAccountLabel ?? t("landing.cta.createAccount")}
            </Link>
          }
        />
      </div>
    </section>
  );
}
