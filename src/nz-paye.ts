/**
 * Pure TypeScript reference estimator for New Zealand PAYE, ACC, KiwiSaver,
 * Student Loan, and IETC (2026-2027 and 2025-2026 tax years).
 *
 * Interactive calculator & full methodology: https://payecalc.co.nz/methodology/
 */

export type NzTaxYear = '2026-27' | '2025-26';

export interface NzPayeInput {
  grossAnnual: number;
  taxYear?: NzTaxYear;
  kiwisaverRatePct?: number;
  hasStudentLoan?: boolean;
  eligibleForIetc?: boolean;
}

export interface NzPayeResult {
  taxYear: NzTaxYear;
  grossAnnual: number;
  incomeTax: number;
  accLevy: number;
  kiwisaverEmployee: number;
  studentLoan: number;
  ietcCredit: number;
  netAnnual: number;
  netFortnightly: number;
  netWeekly: number;
  effectiveTaxRate: number;
}

const BRACKETS = [
  { min: 0, max: 15600, rate: 0.105 },
  { min: 15600, max: 53500, rate: 0.175 },
  { min: 53500, max: 78100, rate: 0.30 },
  { min: 78100, max: 180000, rate: 0.33 },
  { min: 180000, max: Infinity, rate: 0.39 },
] as const;

const YEAR_SETTINGS = {
  '2026-27': { accRate: 0.0175, accCap: 156641, defaultKsPct: 3.5, slThreshold: 24128 },
  '2025-26': { accRate: 0.0167, accCap: 152790, defaultKsPct: 3.0, slThreshold: 24128 },
} as const;

function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

export function estimateNzPaye(input: NzPayeInput): NzPayeResult {
  const taxYear: NzTaxYear = input.taxYear ?? '2026-27';
  const cfg = YEAR_SETTINGS[taxYear];
  const gross = Math.max(0, Number.isFinite(input.grossAnnual) ? input.grossAnnual : 0);
  const ksPct = input.kiwisaverRatePct ?? cfg.defaultKsPct;

  let rawTax = 0;
  for (const band of BRACKETS) {
    const upper = Number.isFinite(band.max) ? Math.min(gross, band.max) : gross;
    rawTax += Math.max(0, upper - band.min) * band.rate;
  }

  const incomeTax = round2(rawTax);
  const accLevy = round2(Math.min(gross, cfg.accCap) * cfg.accRate);
  const kiwisaverEmployee = round2(gross * (Math.max(0, ksPct) / 100));
  const studentLoan = input.hasStudentLoan
    ? round2(Math.max(0, gross - cfg.slThreshold) * 0.12)
    : 0;

  let ietcCredit = 0;
  if (input.eligibleForIetc && gross >= 24000 && gross <= 70000) {
    ietcCredit = gross <= 66000 ? 520 : round2(Math.max(0, 520 - (gross - 66000) * 0.13));
  }

  const netAnnual = round2(gross - incomeTax - accLevy - kiwisaverEmployee - studentLoan + ietcCredit);
  return {
    taxYear,
    grossAnnual: round2(gross),
    incomeTax,
    accLevy,
    kiwisaverEmployee,
    studentLoan,
    ietcCredit,
    netAnnual,
    netFortnightly: round2(netAnnual / 26),
    netWeekly: round2(netAnnual / 52),
    effectiveTaxRate: gross > 0 ? round2(((incomeTax + accLevy - ietcCredit) / gross) * 10000) / 10000 : 0,
  };
}
