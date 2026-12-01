# 02 — Pet Insurance Claims Operations

**[Open the complete 2-page HTML dashboard set](https://bi-portfolio-dashboard-previews.vercel.app/insurance-claims-operations.html)** · [Original Power BI project (.pbip)](Insurance_Pets.pbip)

*The HTML dashboard is an independent browser reproduction. The Power BI project contains the native report.*


**Business question:** How many claims are moving through the process, and how much value has been approved or paid?

An insurer needs to monitor claim volumes and outcomes. Operations teams watch the workload. Finance teams track amounts claimed, approved, and paid.

This case uses **synthetic data**. It covers **1,543 claims** across **751 policies**.

[Read the four-page analytical report](reports/Insurance_Claims_Analysis_Report_Checkpoint2_Draft.pdf) · [Back to the portfolio](../README.md)

## What the dashboards show

### Page 1 — Claims Executive Overview

**Where are claims in the process?** KPI cards show submitted, assessed, approved, paid, rejected, pending, successful, and resolved counts.

A monthly trend compares total claims with claims in paid status. Plan and status charts show how workloads differ across **Accident**, **Comprehensive**, and **Core** plans.

![Claims Executive Overview](screenshots/01-claims-executive-overview.png)

**Try a selection.** Click a plan or status. The linked measures and charts update or cross-highlight that group.

![Claims Executive Overview — selected category](screenshots/01-claims-executive-overview-selection.png)

**Read the rates carefully.** **1,235 claims are resolved**, or **80.04%** of all claims. The **87.61% approval rate** uses resolved claims as its denominator. Those two percentages answer different questions.

### Page 2 — Financial Analysis

**How does claim value move through the process?** The dashboard compares **14.18 million claimed**, **8.14 million approved**, and **5.18 million paid**, in source-data units.

Cards also show **672 paid-status claims** and the average claim value. Charts compare months, plans, and claim types.

![Financial Analysis](screenshots/02-financial-analysis.png)

**Try a selection.** Choose a plan, claim type, or month. The relevant amounts and distributions update to reflect the selection.

![Financial Analysis — selected category](screenshots/02-financial-analysis-selection.png)

**Do not confuse progress with profit.** The **36.50% paid-to-claimed ratio** compares paid amounts with submitted claimed amounts. It is not a profit margin or an insurance loss ratio.

## What the evidence means

**For operations:** Monitor the backlog, resolved claims, and differences between plans. A high total claim count alone does not reveal where work is accumulating.

**For finance:** Compare claimed, approved, and paid amounts. Keep the three measures separate when discussing outstanding work or payment progress.

**For management:** Use the dashboard to investigate differences before changing procedures. The sample is synthetic, so it does not establish actual insurer performance.

## How interaction works

Selecting a category filters or cross-highlights related visuals. The cards show the selected context, while the underlying claims remain unchanged.

Clear the selection to restore the full dataset.

## Data notes

The source does **not identify a currency**. Treat monetary values as source-data units, even where a report visual shows a currency symbol.

Monthly payment comparisons use **claim month**, not payment date. They cannot be read as a cash-flow timeline.

The synthetic data include four December 2026 claims dated after the **1 December 2026** review date.

## Project files

- **[Power BI project](Insurance_Pets.pbip)** — native report and model, with `Insurance_Pets.Report/` and `Insurance_Pets.SemanticModel/`.
- **[Claims data](data/fact_claims.csv)** and **[policy data](data/dim_policy.csv)** — inputs used by the model.
- **[Analysis report](reports/Insurance_Claims_Analysis_Report_Checkpoint2_Draft.pdf)** — four-page Checkpoint 2 draft, pending final Desktop reconciliation.
- **`screenshots/`** — both dashboards and captured selection states.

See [setup instructions](../SETUP.md) and [validation notes](../VALIDATION.md).
