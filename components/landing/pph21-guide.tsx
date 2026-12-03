"use client";

import { useMemo } from "react";

import { LandingSection } from "@/components/landing/landing-section";
import { useTranslations } from "@/hooks/use-translations";
import {
  landingDisplayHeadingClass,
  landingDividerListClass,
  landingIntroParagraphClass,
} from "@/lib/landing-layout";
import {
  calculatePph21,
  DEFAULT_PPH21_INPUT,
  formatRupiah,
  formatTerPercent,
  PTKP_ANNUAL,
  PTKP_STATUSES,
  terCategoryFor,
  type PtkpStatus,
} from "@/lib/pph21";
import {
  PPH21_OFFER_EXAMPLES,
  PPH21_SOURCES,
  PPH21_THR_EXAMPLE,
} from "@/lib/pph21/guide";
import { cn } from "@/lib/utils";

function exampleInput(baseSalary: number, ptkp: PtkpStatus) {
  return {
    ...DEFAULT_PPH21_INPUT,
    baseSalary,
    ptkp,
  };
}

export function Pph21Guide() {
  const { locale, t } = useTranslations();

  const examples = useMemo(
    () =>
      PPH21_OFFER_EXAMPLES.map((example) => ({
        ...example,
        result: calculatePph21(exampleInput(example.baseSalary, example.ptkp)),
      })),
    [],
  );

  const regularThrBase = useMemo(
    () => calculatePph21(exampleInput(PPH21_THR_EXAMPLE.baseSalary, PPH21_THR_EXAMPLE.ptkp)),
    [],
  );
  const thrMonth = useMemo(() => calculatePph21(PPH21_THR_EXAMPLE), []);

  return (
    <LandingSection id="panduan" className="scroll-mt-20 sm:scroll-mt-24">
      <div className="mx-auto max-w-2xl">
        <h2 className={landingDisplayHeadingClass}>
          {t("landing.pph21Page.guideTitle")}
        </h2>
        <p className={cn(landingIntroParagraphClass, "mt-3")}>
          {t("landing.pph21Page.guideIntro")}
        </p>

        <h3 className="mt-10 font-heading text-base font-semibold tracking-tight text-foreground sm:text-lg">
          {t("landing.pph21Page.examplesTitle")}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-foreground sm:text-base">
          {t("landing.pph21Page.examplesCaption")}
        </p>
        <ul className={cn(landingDividerListClass, "mt-5")}>
          {examples.map((example) => (
            <li
              key={`${example.baseSalary}-${example.ptkp}`}
              className="flex items-baseline justify-between gap-4 py-4"
            >
              <div className="min-w-0">
                <p className="font-medium tabular-nums text-foreground">
                  {formatRupiah(example.baseSalary)}
                </p>
                <p className="mt-0.5 text-sm text-foreground">
                  {example.ptkp}
                  {" · "}
                  {t("landing.pph21Page.examplesTer", {
                    category: example.result.terCategory,
                    rate: formatTerPercent(example.result.terRate, locale),
                  })}
                </p>
              </div>
              <p className="shrink-0 text-right">
                <span className="block text-xs text-foreground">
                  {t("landing.pph21Page.examplesTakeHome")}
                </span>
                <span className="mt-0.5 block font-medium tabular-nums text-foreground">
                  {formatRupiah(example.result.takeHomePay)}
                </span>
              </p>
            </li>
          ))}
        </ul>

        <h3 className="mt-10 font-heading text-base font-semibold tracking-tight text-foreground sm:text-lg">
          {t("landing.pph21Page.thrTitle")}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-pretty text-foreground sm:text-base">
          {t("landing.pph21Page.thrDescription", {
            base: formatRupiah(PPH21_THR_EXAMPLE.baseSalary),
            regularRate: formatTerPercent(regularThrBase.terRate, locale),
            regularTakeHome: formatRupiah(regularThrBase.takeHomePay),
            thrRate: formatTerPercent(thrMonth.terRate, locale),
            thrTakeHome: formatRupiah(thrMonth.takeHomePay),
          })}
        </p>

        <h3 className="mt-10 font-heading text-base font-semibold tracking-tight text-foreground sm:text-lg">
          {t("landing.pph21Page.ptkpTitle")}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-pretty text-foreground sm:text-base">
          {t("landing.pph21Page.ptkpDescription")}
        </p>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[22rem] border-y border-border/50 text-left text-sm">
            <thead>
              <tr className="border-b border-border/50">
                <th className="py-2.5 pr-3 font-medium text-foreground">
                  {t("landing.pph21Page.ptkpColumnStatus")}
                </th>
                <th className="py-2.5 pr-3 font-medium text-foreground">
                  {t("landing.pph21Page.ptkpColumnAnnual")}
                </th>
                <th className="py-2.5 font-medium text-foreground">
                  {t("landing.pph21Page.ptkpColumnTer")}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {PTKP_STATUSES.map((status) => (
                <tr key={status}>
                  <td className="py-2.5 pr-3 tabular-nums text-foreground">
                    {status}
                    <span className="mt-0.5 block text-xs font-normal">
                      {t(`landing.pph21Page.ptkpStatus.${status}`)}
                    </span>
                  </td>
                  <td className="py-2.5 pr-3 tabular-nums text-foreground">
                    {formatRupiah(PTKP_ANNUAL[status])}
                  </td>
                  <td className="py-2.5 text-foreground">
                    {terCategoryFor(status)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 className="mt-10 font-heading text-base font-semibold tracking-tight text-foreground sm:text-lg">
          {t("landing.pph21Page.brutoTitle")}
        </h3>
        <ul className="mt-3 space-y-3 text-sm leading-relaxed text-foreground sm:text-base">
          <li>{t("landing.pph21Page.brutoCash")}</li>
          <li>{t("landing.pph21Page.brutoAdded")}</li>
          <li>{t("landing.pph21Page.brutoNotAdded")}</li>
          <li>{t("landing.pph21Page.brutoEmployee")}</li>
        </ul>
        <p className="mt-3 text-sm leading-relaxed text-pretty text-foreground sm:text-base">
          {t("landing.pph21Page.decemberNote")}
        </p>

        <p className="mt-8 text-sm text-foreground">
          {t("landing.pph21Page.sourcesLabel")}
          {": "}
          {PPH21_SOURCES.map((source, index) => (
            <span key={source.key}>
              {index > 0 ? ", " : null}
              <a
                href={source.href}
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-2"
              >
                {t(`landing.pph21Page.source.${source.key}`)}
              </a>
            </span>
          ))}
          .
        </p>
      </div>
    </LandingSection>
  );
}