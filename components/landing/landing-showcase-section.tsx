import type { ReactNode } from "react";

import { LandingSection } from "@/components/landing/landing-section";
import { landingDisplayHeadingClass } from "@/lib/landing-layout";
import { cn } from "@/lib/utils";

type LandingShowcaseSectionProps = {
  id?: string;
  title: string;
  preview: ReactNode;
  className?: string;
};

export function LandingShowcaseSection({
  id,
  title,
  preview,
  className,
}: LandingShowcaseSectionProps) {
  return (
    <LandingSection
      id={id}
      className={cn("scroll-mt-20 sm:scroll-mt-24", className)}
    >
      <h2 className={cn(landingDisplayHeadingClass, "max-w-2xl leading-snug")}>
        {title}
      </h2>
      <div className="mt-8 min-w-0 sm:mt-12">{preview}</div>
    </LandingSection>
  );
}
