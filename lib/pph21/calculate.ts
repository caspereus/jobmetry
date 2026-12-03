import {
  DEFAULT_PPH21_INPUT,
  JHT_EMPLOYEE_RATE,
  JHT_EMPLOYER_RATE,
  JKM_EMPLOYER_RATE,
  JP_EMPLOYEE_RATE,
  JP_EMPLOYER_RATE,
  JP_WAGE_CAP,
  KESEHATAN_EMPLOYEE_RATE,
  KESEHATAN_EMPLOYER_RATE,
  KESEHATAN_WAGE_CAP,
  NON_NPWP_MULTIPLIER,
  jkkRateFor,
  type JkkLevelId,
  type PtkpStatus,
  type TaxScheme,
} from "@/lib/pph21/constants";
import { terCategoryFor, terRateFor, type TerCategory } from "@/lib/pph21/ter";

export type Pph21Input = {
  baseSalary: number;
  fixedAllowance: number;
  bonus: number;
  ptkp: PtkpStatus;
  hasNpwp: boolean;
  bpjsEnrolled: boolean;
  taxScheme: TaxScheme;
  jkkLevel: JkkLevelId;
};

export type Pph21Result = {
  cashIncome: number;
  bpjsWage: number;
  jpWage: number;
  kesehatanWage: number;
  employeeJht: number;
  employeeJp: number;
  employeeKesehatan: number;
  employeeBpjsTotal: number;
  employerJht: number;
  employerJp: number;
  employerJkk: number;
  employerJkm: number;
  employerKesehatan: number;
  employerBpjsTotal: number;
  taxableAdditions: number;
  taxAllowance: number;
  taxableBruto: number;
  terCategory: TerCategory;
  terRate: number;
  pph21: number;
  deductions: number;
  takeHomePay: number;
  companyCost: number;
};

function roundRp(value: number): number {
  return Math.round(value);
}

function nonNegative(value: number): number {
  if (!Number.isFinite(value) || value < 0) {
    return 0;
  }

  return value;
}

function calculateOnce(input: Pph21Input, taxAllowance: number): Pph21Result {
  const baseSalary = nonNegative(input.baseSalary);
  const fixedAllowance = nonNegative(input.fixedAllowance);
  const bonus = nonNegative(input.bonus);
  const cashIncome = roundRp(baseSalary + fixedAllowance + bonus);
  const terCategory = terCategoryFor(input.ptkp);

  const bpjsWage = input.bpjsEnrolled ? roundRp(baseSalary + fixedAllowance) : 0;
  const jpWage = Math.min(bpjsWage, JP_WAGE_CAP);
  const kesehatanWage = Math.min(bpjsWage, KESEHATAN_WAGE_CAP);
  const jkkRate = jkkRateFor(input.jkkLevel);

  const employeeJht = roundRp(bpjsWage * JHT_EMPLOYEE_RATE);
  const employeeJp = roundRp(jpWage * JP_EMPLOYEE_RATE);
  const employeeKesehatan = roundRp(kesehatanWage * KESEHATAN_EMPLOYEE_RATE);
  const employeeBpjsTotal = employeeJht + employeeJp + employeeKesehatan;

  const employerJht = roundRp(bpjsWage * JHT_EMPLOYER_RATE);
  const employerJp = roundRp(jpWage * JP_EMPLOYER_RATE);
  const employerJkk = roundRp(bpjsWage * jkkRate);
  const employerJkm = roundRp(bpjsWage * JKM_EMPLOYER_RATE);
  const employerKesehatan = roundRp(kesehatanWage * KESEHATAN_EMPLOYER_RATE);
  const employerBpjsTotal =
    employerJht + employerJp + employerJkk + employerJkm + employerKesehatan;

  const taxableAdditions = employerJkk + employerJkm + employerKesehatan;
  const taxableBruto = roundRp(cashIncome + taxableAdditions + taxAllowance);
  const terRate = terRateFor(terCategory, taxableBruto);
  const npwpMultiplier = input.hasNpwp ? 1 : NON_NPWP_MULTIPLIER;
  const pph21 = roundRp(taxableBruto * terRate * npwpMultiplier);

  const employeeTax = input.taxScheme === "gross" ? pph21 : 0;
  const deductions = employeeBpjsTotal + employeeTax;
  const takeHomePay = cashIncome - deductions;
  const companyCost =
    cashIncome +
    employerBpjsTotal +
    (input.taxScheme === "gross_up" ? pph21 : 0);

  return {
    cashIncome,
    bpjsWage,
    jpWage,
    kesehatanWage,
    employeeJht,
    employeeJp,
    employeeKesehatan,
    employeeBpjsTotal,
    employerJht,
    employerJp,
    employerJkk,
    employerJkm,
    employerKesehatan,
    employerBpjsTotal,
    taxableAdditions,
    taxAllowance,
    taxableBruto,
    terCategory,
    terRate,
    pph21,
    deductions,
    takeHomePay,
    companyCost,
  };
}

export function calculatePph21(
  input: Pph21Input = DEFAULT_PPH21_INPUT,
): Pph21Result {
  if (input.taxScheme === "gross") {
    return calculateOnce(input, 0);
  }

  let taxAllowance = 0;
  let result = calculateOnce(input, 0);

  for (let i = 0; i < 24; i += 1) {
    result = calculateOnce(input, taxAllowance);
    if (Math.abs(result.pph21 - taxAllowance) < 1) {
      break;
    }
    taxAllowance = result.pph21;
  }

  return {
    ...result,
    taxAllowance: result.pph21,
  };
}
