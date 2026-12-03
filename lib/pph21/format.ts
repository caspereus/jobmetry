const rupiahFormatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

export function formatRupiah(amount: number): string {
  return rupiahFormatter.format(amount);
}

export function parseRupiahInput(value: string): number {
  const digits = value.replace(/\D/g, "");
  if (!digits) {
    return 0;
  }

  const parsed = Number(digits);
  return Number.isFinite(parsed) ? parsed : 0;
}

export function formatTerPercent(rate: number, locale: "id" | "en"): string {
  const percent = rate * 100;
  const formatted = Number.isInteger(percent)
    ? String(percent)
    : percent.toLocaleString(locale === "en" ? "en-US" : "id-ID", {
        maximumFractionDigits: 2,
      });

  return `${formatted}%`;
}
