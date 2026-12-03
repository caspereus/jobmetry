import { cn } from "@/lib/utils";

export const landingShellClass = "mx-auto w-full max-w-6xl px-5 sm:px-8";

export const landingSectionClass =
  "border-t border-border/40 bg-background py-14 sm:py-20";

export const landingDisplayHeadingClass =
  "font-serif text-2xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl";

/** Body intro on public pages. Full-contrast, not muted. */
export const landingIntroParagraphClass =
  "text-base leading-relaxed text-pretty text-foreground sm:text-lg";

/** Page-header intro used on public marketing pages. Matches the landing hero. */
export const marketingPageIntroClass =
  "max-w-2xl text-sm leading-relaxed text-pretty text-foreground sm:text-lg";

export const landingCtaRowClass =
  "mt-5 grid w-full grid-cols-2 gap-2 sm:mt-6 sm:flex sm:w-auto sm:items-center sm:gap-3";

export const landingSectionLabelClass =
  "inline-flex items-center gap-0.5 text-sm font-medium text-foreground";

/** Size override so landing CTAs stay on the DS Button, just larger. */
export const landingButtonClass = "h-11 px-5 text-base";

/** Divided list container used on landing and marketing catalogs. */
export const landingDividerListClass =
  "divide-y divide-border/50 border-y border-border/50";

export function landingFrameClassName(
  ...extra: Array<string | false | null | undefined>
) {
  return cn("px-0 py-0", ...extra);
}
