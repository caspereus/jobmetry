import Link from "next/link";

import { BrandLogo } from "@/components/brand-logo";
import { LandingFooter } from "@/components/landing/landing-footer";
import type { LegalDocument } from "@/data/legal-content";

type LegalDocumentPageProps = {
  document: LegalDocument;
  relatedHref: string;
  relatedLabel: string;
};

export function LegalDocumentPage({
  document,
  relatedHref,
  relatedLabel,
}: LegalDocumentPageProps) {
  return (
    <div className="flex min-h-dvh min-w-0 flex-col overflow-x-clip">
      <header className="border-b border-border/40 bg-background/75 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
        <div className="mx-auto flex h-14 max-w-3xl items-center justify-between gap-3 px-4 pt-[max(0px,env(safe-area-inset-top,0px))] sm:h-16 sm:gap-4 sm:px-8">
          <BrandLogo size="base" className="min-w-0 shrink" />
          <Link
            href="/"
            className="shrink-0 text-xs text-muted-foreground transition-colors hover:text-foreground sm:text-sm"
          >
            Back to home
          </Link>
        </div>
      </header>

      <main className="min-w-0 flex-1">
        <article className="mx-auto max-w-3xl px-4 py-8 sm:px-8 sm:py-14">
          <header className="border-b border-border/50 pb-6 sm:pb-8">
            <p className="text-xs font-medium text-muted-foreground sm:text-sm">
              Last updated {document.lastUpdated}
            </p>
            <h1 className="mt-3 font-serif text-2xl font-semibold tracking-tight text-foreground text-balance sm:text-3xl lg:text-4xl">
              {document.title}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground text-pretty sm:text-base">
              {document.description}
            </p>
          </header>

          <div className="mt-8 space-y-8 sm:mt-10 sm:space-y-10">
            {document.sections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-24">
                <h2 className="font-serif text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                  {section.title}
                </h2>
                <div className="mt-3 space-y-3 text-sm leading-relaxed break-words text-muted-foreground sm:text-[0.9375rem]">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <footer className="mt-10 border-t border-border/50 pt-6 text-sm break-words text-muted-foreground sm:mt-12 sm:pt-8">
            <p>
              See also{" "}
              <Link
                href={relatedHref}
                className="font-medium text-foreground/80 underline-offset-2 hover:underline"
              >
                {relatedLabel}
              </Link>
              .
            </p>
          </footer>
        </article>
      </main>

      <LandingFooter />
    </div>
  );
}
