"use client";

import Link from "next/link";

import { BrandLogo } from "@/components/brand-logo";
import { useLocalizedPath } from "@/hooks/use-localized-path";
import { useTranslations } from "@/hooks/use-translations";
import { landingShellClass } from "@/lib/landing-layout";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

const footerLinkClass =
  "text-sm text-foreground transition-colors hover:underline";

type FooterLink = {
  href: string;
  label: string;
};

function FooterLinkList({
  links,
  heading,
  navLabel,
}: {
  links: FooterLink[];
  heading: string;
  navLabel: string;
}) {
  return (
    <nav aria-label={navLabel} className="min-w-0">
      <h2 className="text-sm font-medium text-foreground">{heading}</h2>
      <ul className="mt-4 space-y-3">
        {links.map((link) => (
          <li key={`${heading}-${link.href}-${link.label}`}>
            <Link href={link.href} className={footerLinkClass}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function LandingFooter({ className }: { className?: string }) {
  const { t } = useTranslations();
  const path = useLocalizedPath();
  const yearRange = String(new Date().getFullYear());

  const productLinks = [
    { href: path("/#cv"), label: t("landing.footer.buatCv") },
    { href: path("/kalkulator-pph-21"), label: t("landing.footer.pph21") },
    { href: path("/blog"), label: t("landing.header.blog") },
    { href: path("/#faq"), label: t("landing.faq.nav") },
  ];

  const accountLinks = [
    { href: path("/login"), label: t("landing.footer.signIn") },
    { href: path("/register"), label: t("landing.footer.createAccount") },
  ];

  const legalLinks = [
    { href: path("/terms"), label: t("landing.footer.terms") },
    { href: path("/privacy"), label: t("landing.footer.privacy") },
  ];

  return (
    <footer
      className={cn(
        "relative mt-auto border-t border-border/40 bg-gradient-to-b from-muted/25 to-background pb-[max(0px,env(safe-area-inset-bottom,0px))]",
        className,
      )}
    >
      <div className={cn(landingShellClass, "relative py-12 sm:py-16")}>
        <div className="flex flex-col gap-10 lg:flex-row lg:justify-between lg:gap-16">
          <div className="min-w-0 max-w-sm">
            <BrandLogo href={path("/")} size="base" />
            <p className="mt-3 text-sm leading-relaxed text-foreground">
              {t("landing.footer.tagline")}
            </p>
          </div>

          <div className="grid min-w-0 grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:max-w-2xl lg:flex-1 lg:gap-x-12">
            <FooterLinkList
              heading={t("landing.footer.product")}
              navLabel={t("landing.footer.product")}
              links={productLinks}
            />
            <FooterLinkList
              heading={t("landing.footer.account")}
              navLabel={t("landing.footer.account")}
              links={accountLinks}
            />
            <FooterLinkList
              heading={t("landing.footer.legal")}
              navLabel={t("landing.footer.legal")}
              links={legalLinks}
            />
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-border/40 pt-6 sm:mt-12 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
          <div className="min-w-0 space-y-2">
            <p className="font-brand text-xs font-semibold tracking-tight text-foreground">
              {t("landing.footer.copyright", { yearRange })}
            </p>
            <p className="text-xs leading-relaxed text-foreground sm:max-w-lg">
              {t("landing.footer.madeWith")}{" "}
              <a
                href={siteConfig.author.url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-2 hover:underline"
              >
                {siteConfig.author.name}
              </a>
            </p>
          </div>
          <nav
            aria-label={t("landing.footer.legal")}
            className="flex flex-wrap gap-x-4 gap-y-2 sm:justify-end"
          >
            {legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs text-foreground hover:underline"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
