# Pet Insurance Claims Operations

## Business purpose

An insurer needs to monitor both the claims-service pipeline and the financial value moving through it. This report separates claim counts and statuses from claimed, approved, and paid amounts, then breaks those measures down by month, policy plan, and claim type. Operations teams can use it to investigate workload, turnaround, approval patterns, and settlement progress; finance teams can use it to review exposure and payment progress.

This project uses synthetic claims and policy data. The full dataset contains **1,543 claims** and **751 policies**.

## Report pages

### 1. Claims Executive Overview

Cards summarize total, pending, resolved, successful, and rejected claims, total policies, and the approval rate. The monthly line chart compares claims received with claims in paid status. The plan chart shows claim-status mix across Accident, Comprehensive, and Core plans; the donut gives the overall status distribution.

The measures intentionally answer different questions: **1,235 claims are resolved** (80.04% of all claims), while **87.61% is the approval rate among resolved decisions**. “Successful” and “resolved” should not be treated as synonyms. Selecting a status or plan changes the visible context in linked visuals; use the baseline screenshot for portfolio-wide totals and the selection screenshot to see the interaction.

![Claims Executive Overview](screenshots/01-claims-executive-overview.png)

![Claims Executive Overview selection example](screenshots/01-claims-executive-overview-selection.png)

### 2. Financial Analysis

The cards show about **$14.18M claimed**, **$8.14M approved**, **$5.18M paid**, an average claim of about **$9.19K**, **672 paid claims**, and a **36.50% paid-to-claimed ratio**. Trend and comparison visuals show claimed versus paid amounts by claim month and by plan; a second comparison breaks claimed, approved, and paid amounts down by claim type.

These measures describe financial progression through the claim lifecycle. Paid-to-claimed is not profit or loss ratio: it compares paid value with submitted claimed value. Amounts grouped by **claim month** are not a payment-date cash-flow series, so they should not be read as the exact timing of cash leaving the business. The captured selection example shows the report recalculating for a chosen category while other visuals may cross-highlight according to their interaction settings.

![Pet Insurance Financial Analysis](screenshots/02-financial-analysis.png)

![Pet Insurance Financial Analysis selection example](screenshots/02-financial-analysis-selection.png)

## Interactions

Selecting a plan, claim type, status, or month changes the filter context for related visuals. Depending on the visual interaction, Power BI may filter an entire visual or highlight the selected portion while retaining the overall context. KPI changes describe the selected view; they do not alter the data. Clear the selection to return to the full portfolio of claims.

## Data note

The source is synthetic, not a live insurer portfolio. Its date range extends into 2026, including four synthetic December 2026 claims after the 1 December 2026 review date. Currency is not specified in the source; displayed currency amounts should be treated as dataset units until a business currency is formally assigned.

## Files

- `Insurance_Pets.pbip` — Power BI project entry point.
- `Insurance_Pets.Report/` and `Insurance_Pets.SemanticModel/` — native report and model definitions; keep them beside the `.pbip` file.
- `data/fact_claims.csv` and `data/dim_policy.csv` — included reporting sources. The PBIP model reads these two CSVs; the project does not require a DuckDB database.
- `screenshots/` — both dashboard pages and captured selection states, cropped to the report canvas.

For setup, dataset cautions, and portfolio-wide interpretation, see the [portfolio README](../README.md).


## Analytical report

[Read the four-page data analyst report (PDF)](reports/Insurance_Claims_Analysis_Report_Checkpoint2_Draft.pdf). This is the reviewed Checkpoint 2 analytical draft; it is included as-is pending final Power BI reconciliation.
