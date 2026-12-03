const formatterCache = new Map<string, Intl.NumberFormat>();

function getCacheKey(currency: string, locale?: string | string[]) {
  const localeKey = Array.isArray(locale) ? locale.join(",") : (locale ?? "default");
  return `${localeKey}:${currency}`;
}

function normalizeCurrencyCode(currency: string) {
  return currency.trim().toUpperCase() || "USD";
}

function createCurrencyFormatter(
  currency: string,
  locale?: string | string[],
): Intl.NumberFormat {
  try {
    const formatter = new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
      currencyDisplay: "narrowSymbol",
      maximumFractionDigits: 0,
    });

    formatter.format(0);
    return formatter;
  } catch {
    return new Intl.NumberFormat(locale, {
      style: "decimal",
      maximumFractionDigits: 0,
    });
  }
}

function getCurrencyFormatter(
  currency: string,
  locale?: string | string[],
): Intl.NumberFormat {
  const normalizedCurrency = normalizeCurrencyCode(currency);
  const cacheKey = getCacheKey(normalizedCurrency, locale);

  const cached = formatterCache.get(cacheKey);
  if (cached) {
    return cached;
  }

  const formatter = createCurrencyFormatter(normalizedCurrency, locale);
  formatterCache.set(cacheKey, formatter);
  return formatter;
}

function usesDecimalFallback(formatter: Intl.NumberFormat) {
  return formatter.resolvedOptions().style !== "currency";
}

export function formatCurrency(
  amount: number,
  currency: string,
  locale?: string | string[],
): string {
  const normalizedCurrency = normalizeCurrencyCode(currency);
  const formatter = getCurrencyFormatter(normalizedCurrency, locale);

  if (usesDecimalFallback(formatter)) {
    return `${formatter.format(amount)} ${normalizedCurrency}`;
  }

  return formatter.format(amount);
}

function formatCurrencyRange(
  minimum: number,
  maximum: number,
  currency: string,
  locale?: string | string[],
): string {
  if (minimum === maximum) {
    return formatCurrency(minimum, currency, locale);
  }

  const formatter = getCurrencyFormatter(currency, locale);

  if (usesDecimalFallback(formatter)) {
    return `${formatCurrency(minimum, currency, locale)} to ${formatCurrency(maximum, currency, locale)}`;
  }

  const minimumFormatted = formatter.format(minimum);
  const maximumParts = formatter.formatToParts(maximum);
  const numericStartIndex = maximumParts.findIndex(
    (part) => part.type === "integer" || part.type === "minusSign",
  );

  if (numericStartIndex === -1) {
    return `${minimumFormatted} to ${formatter.format(maximum)}`;
  }

  const maximumCompact = maximumParts
    .slice(numericStartIndex)
    .map((part) => part.value)
    .join("");

  return `${minimumFormatted} to ${maximumCompact}`;
}

export function formatSalaryRange(
  minimum: number | null,
  maximum: number | null,
  currency: string,
  locale?: string | string[],
) {
  if (minimum != null && maximum != null) {
    return formatCurrencyRange(minimum, maximum, currency, locale);
  }

  if (minimum != null) {
    return `${formatCurrency(minimum, currency, locale)}+`;
  }

  if (maximum != null) {
    return `Up to ${formatCurrency(maximum, currency, locale)}`;
  }

  return "None";
}
