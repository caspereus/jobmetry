"use client";

import { useId, useMemo, useState } from "react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/motion/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useTranslations } from "@/hooks/use-translations";
import {
  calculatePph21,
  DEFAULT_PPH21_INPUT,
  formatRupiah,
  formatTerPercent,
  JKK_LEVELS,
  JP_WAGE_CAP,
  KESEHATAN_WAGE_CAP,
  parseRupiahInput,
  PTKP_STATUSES,
  type JkkLevelId,
  type Pph21Input,
  type PtkpStatus,
  type TaxScheme,
} from "@/lib/pph21";
import { cn } from "@/lib/utils";

const cardClassName = "rounded-xl border border-border-strong bg-card p-5 sm:p-7";

const fieldClassName =
  "h-11 rounded-xl border-border-strong bg-background shadow-none dark:bg-background";

const checkRowClassName =
  "flex cursor-pointer items-start gap-3 rounded-xl border border-border-strong bg-background px-3.5 py-3.5";

function RupiahField({
  id,
  label,
  hint,
  value,
  onChange,
}: {
  id: string;
  label: string;
  hint?: string;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <div className="relative">
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-sm font-medium text-foreground"
        >
          Rp
        </span>
        <Input
          id={id}
          inputMode="numeric"
          autoComplete="off"
          className={cn(fieldClassName, "pl-9 tabular-nums")}
          value={value === 0 ? "" : value.toLocaleString("id-ID")}
          onChange={(event) => onChange(parseRupiahInput(event.target.value))}
        />
      </div>
      {hint ? (
        <p className="text-sm leading-relaxed text-muted-foreground">{hint}</p>
      ) : null}
    </div>
  );
}

function SlipRow({
  label,
  value,
  muted,
  strong,
}: {
  label: string;
  value: string;
  muted?: boolean;
  strong?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex items-baseline justify-between gap-4 py-1.5 text-sm",
        muted && "text-muted-foreground",
        strong && "font-medium text-foreground",
      )}
    >
      <span className="min-w-0 text-pretty">{label}</span>
      <span className="shrink-0 tabular-nums">{value}</span>
    </div>
  );
}

export function Pph21Calculator() {
  const { locale, t } = useTranslations();
  const formId = useId();
  const [input, setInput] = useState<Pph21Input>(DEFAULT_PPH21_INPUT);
  const result = useMemo(() => calculatePph21(input), [input]);

  const patch = (partial: Partial<Pph21Input>) => {
    setInput((current) => ({ ...current, ...partial }));
  };

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,26rem)] lg:gap-8">
      <form
        className={cn("space-y-8", cardClassName)}
        onSubmit={(event) => event.preventDefault()}
      >
        <fieldset className="space-y-4">
          <legend className="font-heading text-base font-semibold tracking-tight text-foreground sm:text-lg">
            {t("landing.pph21Page.incomeLegend")}
          </legend>
          <RupiahField
            id={`${formId}-base`}
            label={t("landing.pph21Page.baseSalary")}
            value={input.baseSalary}
            onChange={(baseSalary) => patch({ baseSalary })}
          />
          <RupiahField
            id={`${formId}-allowance`}
            label={t("landing.pph21Page.fixedAllowance")}
            hint={t("landing.pph21Page.fixedAllowanceHint")}
            value={input.fixedAllowance}
            onChange={(fixedAllowance) => patch({ fixedAllowance })}
          />
          <RupiahField
            id={`${formId}-bonus`}
            label={t("landing.pph21Page.bonus")}
            hint={t("landing.pph21Page.bonusHint")}
            value={input.bonus}
            onChange={(bonus) => patch({ bonus })}
          />
        </fieldset>

        <fieldset className="space-y-4">
          <legend className="font-heading text-base font-semibold tracking-tight text-foreground sm:text-lg">
            {t("landing.pph21Page.statusLegend")}
          </legend>

          <div className="space-y-2">
            <Label htmlFor={`${formId}-ptkp`}>
              {t("landing.pph21Page.ptkp")}
            </Label>
            <Select
              triggerId={`${formId}-ptkp`}
              value={input.ptkp}
              onValueChange={(value) => patch({ ptkp: value as PtkpStatus })}
              className="w-full"
            >
              <SelectTrigger className={fieldClassName}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <div className="max-h-56 overflow-y-auto overscroll-contain">
                  {PTKP_STATUSES.map((status) => (
                    <SelectItem key={status} value={status}>
                      {`${status}: ${t(`landing.pph21Page.ptkpStatus.${status}`)}`}
                    </SelectItem>
                  ))}
                </div>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor={`${formId}-scheme`}>
              {t("landing.pph21Page.taxScheme")}
            </Label>
            <Select
              triggerId={`${formId}-scheme`}
              value={input.taxScheme}
              onValueChange={(value) =>
                patch({ taxScheme: value as TaxScheme })
              }
              className="w-full"
            >
              <SelectTrigger className={fieldClassName}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="gross">
                  {t("landing.pph21Page.taxSchemeGross")}
                </SelectItem>
                <SelectItem value="gross_up">
                  {t("landing.pph21Page.taxSchemeGrossUp")}
                </SelectItem>
              </SelectContent>
            </Select>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {input.taxScheme === "gross_up"
                ? t("landing.pph21Page.taxSchemeGrossUpHint")
                : t("landing.pph21Page.taxSchemeGrossHint")}
            </p>
          </div>

          <label className={checkRowClassName}>
            <input
              type="checkbox"
              className="mt-0.5 size-4 shrink-0 accent-foreground"
              checked={input.hasNpwp}
              onChange={(event) => patch({ hasNpwp: event.target.checked })}
            />
            <span>
              <span className="block text-sm font-medium text-foreground">
                {t("landing.pph21Page.hasNpwp")}
              </span>
              <span className="mt-0.5 block text-sm leading-relaxed text-muted-foreground">
                {t("landing.pph21Page.hasNpwpHint")}
              </span>
            </span>
          </label>

          <label className={checkRowClassName}>
            <input
              type="checkbox"
              className="mt-0.5 size-4 shrink-0 accent-foreground"
              checked={input.bpjsEnrolled}
              onChange={(event) =>
                patch({ bpjsEnrolled: event.target.checked })
              }
            />
            <span>
              <span className="block text-sm font-medium text-foreground">
                {t("landing.pph21Page.bpjsEnrolled")}
              </span>
              <span className="mt-0.5 block text-sm leading-relaxed text-muted-foreground">
                {t("landing.pph21Page.bpjsEnrolledHint", {
                  jpCap: formatRupiah(JP_WAGE_CAP),
                  kesehatanCap: formatRupiah(KESEHATAN_WAGE_CAP),
                })}
              </span>
            </span>
          </label>

          {input.bpjsEnrolled ? (
            <div className="space-y-2">
              <Label htmlFor={`${formId}-jkk`}>
                {t("landing.pph21Page.jkkLevel")}
              </Label>
              <Select
                triggerId={`${formId}-jkk`}
                value={input.jkkLevel}
                onValueChange={(value) =>
                  patch({ jkkLevel: value as JkkLevelId })
                }
                className="w-full"
              >
                <SelectTrigger className={fieldClassName}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {JKK_LEVELS.map((level) => (
                    <SelectItem key={level.id} value={level.id}>
                      {t(`landing.pph21Page.jkk.${level.id}`)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          ) : null}
        </fieldset>
      </form>

      <aside>
        <div className={cardClassName}>
          <p className="text-sm font-medium text-muted-foreground">
            {t("landing.pph21Page.slipLabel")}
          </p>
          <p className="mt-4 text-sm text-muted-foreground">
            {t("landing.pph21Page.takeHomePay")}
          </p>
          <p
            className="mt-1 font-serif text-3xl font-semibold tracking-tight tabular-nums text-foreground sm:text-4xl"
            aria-live="polite"
          >
            {formatRupiah(result.takeHomePay)}
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            {t("landing.pph21Page.companyCost", {
              amount: formatRupiah(result.companyCost),
            })}
          </p>

          <div className="mt-6 border-t border-border/50 pt-4">
            <p className="text-xs font-medium text-muted-foreground">
              {t("landing.pph21Page.incomeSection")}
            </p>
            <SlipRow
              label={t("landing.pph21Page.baseSalary")}
              value={formatRupiah(input.baseSalary)}
            />
            {input.fixedAllowance > 0 ? (
              <SlipRow
                label={t("landing.pph21Page.fixedAllowance")}
                value={formatRupiah(input.fixedAllowance)}
              />
            ) : null}
            {input.bonus > 0 ? (
              <SlipRow
                label={t("landing.pph21Page.bonus")}
                value={formatRupiah(input.bonus)}
              />
            ) : null}
            <SlipRow
              label={t("landing.pph21Page.cashIncome")}
              value={formatRupiah(result.cashIncome)}
              strong
            />
          </div>

          <div className="mt-4 border-t border-border/50 pt-4">
            <p className="text-xs font-medium text-muted-foreground">
              {t("landing.pph21Page.deductionSection")}
            </p>
            {input.bpjsEnrolled ? (
              <>
                <SlipRow
                  label={t("landing.pph21Page.slipJht")}
                  value={formatRupiah(result.employeeJht)}
                />
                <SlipRow
                  label={t("landing.pph21Page.slipJp")}
                  value={formatRupiah(result.employeeJp)}
                />
                <SlipRow
                  label={t("landing.pph21Page.slipKesehatan")}
                  value={formatRupiah(result.employeeKesehatan)}
                />
              </>
            ) : null}
            <SlipRow
              label={t("landing.pph21Page.slipPph", {
                category: result.terCategory,
                rate: formatTerPercent(result.terRate, locale),
              })}
              value={formatRupiah(result.pph21)}
            />
            <SlipRow
              label={t("landing.pph21Page.totalDeductions")}
              value={formatRupiah(result.deductions)}
              strong
            />
          </div>

          <div className="mt-4 border-t border-border/50 pt-4">
            <p className="text-xs font-medium text-muted-foreground">
              {t("landing.pph21Page.taxSection")}
            </p>
            <SlipRow
              label={t("landing.pph21Page.taxableCash")}
              value={formatRupiah(result.cashIncome)}
              muted
            />
            {result.taxableAdditions > 0 ? (
              <SlipRow
                label={t("landing.pph21Page.taxableAdditions")}
                value={formatRupiah(result.taxableAdditions)}
                muted
              />
            ) : null}
            {result.taxAllowance > 0 ? (
              <SlipRow
                label={t("landing.pph21Page.taxAllowance")}
                value={formatRupiah(result.taxAllowance)}
                muted
              />
            ) : null}
            <SlipRow
              label={t("landing.pph21Page.taxableBruto")}
              value={formatRupiah(result.taxableBruto)}
              strong
            />
          </div>

          <p className="mt-6 text-xs leading-relaxed text-pretty text-muted-foreground">
            {t("landing.pph21Page.disclaimer")}
          </p>
        </div>
      </aside>
    </div>
  );
}
