# New Zealand PAYE & Statutory Payroll Rates (2026–2027)

Open, machine-readable JSON dataset and pure TypeScript reference for New Zealand personal income tax brackets, ACC earners' levy, KiwiSaver default rates, ESCT bands, Student Loan thresholds, IETC, and statutory minimum wage effective **1 April 2026 – 31 March 2027** (plus `2025–2026` comparison).

- **Live Reference & Sandbox (GitHub Pages):** https://falopass.github.io/nz-paye-2026-2027-rates/
- **Raw JSON Dataset:** [`data/rates-2026-2027.json`](./data/rates-2026-2027.json)
- **TypeScript Reference Function:** [`src/nz-paye.ts`](./src/nz-paye.ts)
- **Full Interactive NZ Calculator & Methodology:** https://payecalc.co.nz/ · https://payecalc.co.nz/methodology/

## What Changed for 2026–2027

| Parameter | 2025–2026 | 2026–2027 |
| :--- | :---: | :---: |
| ACC Earners' Levy | 1.67% (cap $152,790) | **1.75% (cap $156,641 / max $2,741.22)** |
| KiwiSaver default employee & min employer rate | 3.0% | **3.5%** |
| Adult minimum wage | $23.50/hr | **$23.95/hr** |
| Starting-out / training minimum wage | $18.80/hr | **$19.16/hr** |
| Student Loan repayment threshold (12%) | $24,128/yr ($464/wk) | $24,128/yr ($464/wk) |

## Quick Usage (TypeScript)

```ts
import { estimateNzPaye } from './src/nz-paye';

const result = estimateNzPaye({
  grossAnnual: 80000,
  taxYear: '2026-27',
  kiwisaverRatePct: 3.5,
  hasStudentLoan: false,
});
console.log(result.netAnnual, result.netFortnightly);
```

## Official Sources & Disclaimer

Rates are compiled from published [Inland Revenue (ird.govt.nz)](https://www.ird.govt.nz/) and [Employment New Zealand (employment.govt.nz)](https://www.employment.govt.nz/) tables. Provided under the MIT License for educational and software reference only; always verify final payroll deductions with IRD or a qualified adviser.
