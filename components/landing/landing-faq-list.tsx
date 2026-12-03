import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";

import { landingDividerListClass } from "@/lib/landing-layout";
import { cn } from "@/lib/utils";

export type LandingFaqItem = {
  question: string;
  answer: ReactNode;
};

type LandingFaqListProps = {
  faqs: readonly LandingFaqItem[];
  className?: string;
};

export function LandingFaqList({ faqs, className }: LandingFaqListProps) {
  return (
    <div className={cn(landingDividerListClass, className)}>
      {faqs.map((faq) => (
        <details key={faq.question} className="group">
          <summary
            className={cn(
              "flex cursor-pointer list-none items-start justify-between gap-4 py-5 text-base font-semibold text-foreground",
              "outline-none transition-colors sm:py-6 sm:text-lg",
              "hover:bg-muted/30 focus-visible:bg-muted/30",
              "group-open:pb-2 sm:group-open:pb-2",
              "[&::-webkit-details-marker]:hidden",
            )}
          >
            {faq.question}
            <ChevronDown
              aria-hidden
              className="mt-0.5 size-4 shrink-0 transition-transform duration-200 group-open:rotate-180"
            />
          </summary>
          <div className="pb-5 text-sm leading-relaxed text-foreground sm:pb-6 sm:text-base">
            {faq.answer}
          </div>
        </details>
      ))}
    </div>
  );
}
