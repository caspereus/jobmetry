"use client";

import Image from "next/image";
import Link from "next/link";

import { LandingSection } from "@/components/landing/landing-section";
import { useLocalizedPath } from "@/hooks/use-localized-path";
import { useTranslations } from "@/hooks/use-translations";

const tiles: Array<{
  key: "pipeline" | "cv" | "calendar" | "analytics";
  href: string;
  illustration: string;
}> = [
  { key: "pipeline", href: "/register", illustration: "/images/landing/pipeline.webp" },
  { key: "cv", href: "/#cv", illustration: "/images/landing/cv.webp" },
  { key: "calendar", href: "/#calendar", illustration: "/images/landing/calendar.webp" },
  { key: "analytics", href: "/#analytics", illustration: "/images/landing/analytics.webp" },
];

export function LandingFeatures() {
  const { t } = useTranslations();
  const path = useLocalizedPath();

  return (
    <LandingSection id="features" className="sm:scroll-mt-24">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4 lg:gap-5">
        {tiles.map((tile) => (
          <article
            key={tile.key}
            className="scroll-mt-20 sm:scroll-mt-24"
          >
            <Link
              href={path(tile.href)}
              className="flex h-full flex-col rounded-xl border border-border/60 bg-white p-4 sm:p-5 dark:bg-background"
            >
              <span className="relative block size-24 overflow-hidden rounded-xl bg-background sm:size-28">
                <Image
                  src={tile.illustration}
                  alt=""
                  fill
                  sizes="112px"
                  className="object-contain"
                />
              </span>
              <h2 className="mt-3 font-heading text-base font-semibold tracking-tight text-foreground sm:mt-4 sm:text-xl lg:mt-5 lg:text-2xl">
                {t(`landing.features.${tile.key}.title`)}
              </h2>
              <p className="mt-1.5 line-clamp-3 text-sm leading-relaxed text-pretty text-foreground sm:mt-2 sm:line-clamp-none sm:text-base">
                {t(`landing.features.${tile.key}.description`)}
              </p>
            </Link>
          </article>
        ))}
      </div>
    </LandingSection>
  );
}
