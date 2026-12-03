export const PTKP_STATUSES = [
  "TK/0",
  "TK/1",
  "TK/2",
  "TK/3",
  "K/0",
  "K/1",
  "K/2",
  "K/3",
] as const;

export type PtkpStatus = (typeof PTKP_STATUSES)[number];

/** Annual PTKP under UU PPh (self Rp54jt, spouse +Rp4.5jt, dependent +Rp4.5jt, max 3). */
export const PTKP_ANNUAL: Record<PtkpStatus, number> = {
  "TK/0": 54_000_000,
  "TK/1": 58_500_000,
  "TK/2": 63_000_000,
  "TK/3": 67_500_000,
  "K/0": 58_500_000,
  "K/1": 63_000_000,
  "K/2": 67_500_000,
  "K/3": 72_000_000,
};

export const JKK_LEVELS = [
  { id: "very_low", rate: 0.0024 },
  { id: "low", rate: 0.0054 },
  { id: "medium", rate: 0.0089 },
  { id: "high", rate: 0.0127 },
  { id: "very_high", rate: 0.0174 },
] as const;

export type JkkLevelId = (typeof JKK_LEVELS)[number]["id"];

export const TAX_SCHEMES = ["gross", "gross_up"] as const;

export type TaxScheme = (typeof TAX_SCHEMES)[number];

/** BPJS Ketenagakerjaan JP wage ceiling from 1 March 2026 (SE B/1226/022026). */
export const JP_WAGE_CAP = 11_086_300;

/** National BPJS Kesehatan wage ceiling. */
export const KESEHATAN_WAGE_CAP = 12_000_000;

export const JHT_EMPLOYEE_RATE = 0.02;
export const JHT_EMPLOYER_RATE = 0.037;
export const JP_EMPLOYEE_RATE = 0.01;
export const JP_EMPLOYER_RATE = 0.02;
export const KESEHATAN_EMPLOYEE_RATE = 0.01;
export const KESEHATAN_EMPLOYER_RATE = 0.04;
export const JKM_EMPLOYER_RATE = 0.003;

/** Withholding is 20% higher when the recipient has no NPWP. */
export const NON_NPWP_MULTIPLIER = 1.2;

export const DEFAULT_PPH21_INPUT = {
  baseSalary: 8_000_000,
  fixedAllowance: 0,
  bonus: 0,
  ptkp: "TK/0" as PtkpStatus,
  hasNpwp: true,
  bpjsEnrolled: true,
  taxScheme: "gross" as TaxScheme,
  jkkLevel: "very_low" as JkkLevelId,
};

export function jkkRateFor(level: JkkLevelId): number {
  const match = JKK_LEVELS.find((item) => item.id === level);
  return match?.rate ?? JKK_LEVELS[0].rate;
}
