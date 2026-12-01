# Data Provenance & Reuse Notes

All three projects are independent portfolio exercises. No banking, insurance or sales organisation commissioned this work.

## Marketing

**Source file:** [term-deposit-marketing-2020.csv](../01-bank-marketing/data/term-deposit-marketing-2020.csv), originally used in the [Term-Deposit-Customer-Ranking](https://github.com/NiknaxTheGreek/Term-Deposit-Customer-Ranking) project.

This is a **40,000-row, 14-column adaptation** associated with the public Bank Marketing data family. It is not identical to the UCI full 45,211-record dataset. The [UCI Bank Marketing entry](https://archive.ics.uci.edu/dataset/222/bank+marketing) provides upstream context and licensing information. Verify the derivative's own redistribution terms rather than assuming its precise lineage or licence is identical.

## Insurance

**Source files:** [fact_claims.csv](../02-insurance-claims/data/fact_claims.csv) and [dim_policy.csv](../02-insurance-claims/data/dim_policy.csv).

Both are **synthetic records** for portfolio demonstration. They are not customer data. Claim amounts have no documented currency. Dates include observations after the December 2026 review start.

## Sales

**Source:** [Financial Sample.xlsx](../03-sales-profitability/data/Financial%20Sample.xlsx).

This is the [Microsoft Power BI Financial Sample](https://learn.microsoft.com/en-us/power-bi/create-reports/sample-financial-download). It contains 700 rows for September 2013–December 2014. Amounts are in USD. It is a teaching sample, not a financial statement from a real client.

## Reproducibility and boundaries

Source files are kept next to the native Power BI project folders. The reports explain important calculation choices. The independent [validator](../scripts/validate_portfolio.py) checks row counts, source totals, relationships and required deliverables.

Do not interpret channel differences as causal, insurance ratios as profit, or discount patterns as proof that a pricing change will improve results.
