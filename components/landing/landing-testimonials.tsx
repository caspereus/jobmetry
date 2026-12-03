"use client";

import { Star } from "lucide-react";

import { LandingMarquee } from "@/components/landing/landing-marquee";
import { useTranslations } from "@/hooks/use-translations";
import {
  landingDisplayHeadingClass,
  landingSectionClass,
  landingShellClass,
} from "@/lib/landing-layout";
import { cn } from "@/lib/utils";

const reviewKeys = [
  "review1",
  "review2",
  "review3",
  "review4",
  "review5",
  "review6",
] as const;

const STAR_COUNT = 5;

function ReviewStars({ rating, label }: { rating: number; label: string }) {
  const filled = Math.max(0, Math.min(STAR_COUNT, Math.round(rating)));

  return (
    <p aria-label={label}>
      <span className="inline-flex items-center gap-0.5" aria-hidden>
        {Array.from({ length: STAR_COUNT }, (_, index) => (
          <Star
            key={index}
            className={cn(
              "size-3.5",
              index < filled
                ? "fill-amber-400 text-amber-400"
                : "fill-transparent text-foreground/35",
            )}
          />
        ))}
      </span>
    </p>
  );
}

function ReviewCard({
  topic,
  quote,
  name,
  ratingLabel,
}: {
  topic: string;
  quote: string;
  name: string;
  ratingLabel: string;
}) {
  return (
    <li className="w-72 shrink-0 sm:w-80">
      <figure className="flex h-full flex-col justify-between rounded-xl border border-border/50 bg-card px-5 py-5 sm:px-6 sm:py-6">
        <blockquote>
          <ReviewStars rating={STAR_COUNT} label={ratingLabel} />
          <p className="mt-3 text-sm font-medium text-foreground">{topic}</p>
          <p className="mt-2.5 text-base leading-relaxed text-pretty text-foreground">
            {quote}
          </p>
        </blockquote>
        <figcaption className="mt-5">
          <cite className="font-heading not-italic font-medium tracking-tight text-foreground">
            {name}
          </cite>
        </figcaption>
      </figure>
    </li>
  );
}

export function LandingTestimonials() {
  const { t } = useTranslations();

  return (
    <section
      id="ulasan"
      aria-labelledby="testimonials-heading"
      className={cn(
        landingSectionClass,
        "scroll-mt-20 overflow-hidden sm:scroll-mt-24",
      )}
    >
      <div className={landingShellClass}>
        <h2
          id="testimonials-heading"
          className={cn(landingDisplayHeadingClass, "max-w-2xl leading-snug")}
        >
          {t("landing.testimonials.title")}
        </h2>
      </div>

      <LandingMarquee
        className="mt-8 sm:mt-12"
        label={t("landing.testimonials.listLabel")}
      >
        {reviewKeys.map((key) => (
          <ReviewCard
            key={key}
            topic={t(`landing.testimonials.${key}.topic`)}
            quote={t(`landing.testimonials.${key}.quote`)}
            name={t(`landing.testimonials.${key}.name`)}
            ratingLabel={t("landing.testimonials.ratingAria")}
          />
        ))}
      </LandingMarquee>
    </section>
  );
}
