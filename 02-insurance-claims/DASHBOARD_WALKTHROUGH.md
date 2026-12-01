# Insurance Claims | Power BI Dashboard Walkthrough

These images are captures of the **original native Power BI Desktop report**. The two pages work together: one describes claim status and workload; the other follows the recorded amounts from request to approval and payment.

[Business case and findings](README.md) · [Interactive HTML dashboard set](https://bi-portfolio-dashboard-previews.vercel.app/insurance-claims-operations.html) · [Analytical PDF](reports/Insurance_Claims_Analysis_Report_Checkpoint2_Draft.pdf)

## Claims Executive Overview — what has been resolved?

The report brings together total claims, pending statuses, resolved statuses, success outcomes and the approval rate. Monthly counts and plan-level status mix show the distribution of work.

Two rates answer different questions:

**Resolution rate = resolved claims ÷ all claims** measures the proportion reaching a resolved status (**1,235 / 1,543 = 80.04%**).

**Approval rate = approved-or-paid claims ÷ resolved claims** measures the successful share among resolved decisions (**1,082 / 1,235 = 87.61%**).

![Original Power BI Claims Executive Overview dashboard, baseline](screenshots/01-claims-executive-overview.png)

**Selection in action.** This example captures a selection from the report. It demonstrates how charts and KPI cards can respond to a policy-plan or status context.

**Known verification issue:** Some native status-specific DAX measures can override a selection on `claim_status`. Consequently, the visible KPI cards in this selected screenshot may use different filter contexts. Do **not** interpret the displayed selected-state counts as a single reconciled population until these measure interactions are corrected and rerun in Desktop.

![Original Power BI Claims Executive Overview with selected category; filter-context reconciliation pending](screenshots/01-claims-executive-overview-selection.png)

## Financial Analysis — what has been approved and paid?

The financial page compares requested, approved and paid amounts. Plan and claim-type charts let a reviewer examine whether the composition of claims changes the financial picture.

At source level, totals are **14.18M claimed**, **8.14M approved** and **5.18M paid**, in **unspecified monetary units**. The difference between approved and paid amounts reconciles to **410 APPROVED-status claims**. This does not establish overdue settlement or a payment deadline breach.

![Original Power BI Financial Analysis dashboard, baseline](screenshots/02-financial-analysis.png)

**Selection in action.** The second capture illustrates a selected category on the financial page. Related visuals may filter or cross-highlight according to each visual's Power BI interaction settings. Check that any selected totals use consistent denominator and relationship rules before comparing them.

![Original Power BI Financial Analysis dashboard with a selection](screenshots/02-financial-analysis-selection.png)

## What these views can and cannot tell us

The policy dimension provides plan, status, coverage-date and pet descriptors. The claims table provides claim IDs, dates, types, status snapshots and amounts. Joining them by policy ID enables claim comparisons by plan and type.

**A status snapshot is not a process timeline.** The monthly financial charts use claim dates, not payment dates. The source currency is undocumented. These are synthetic records, not actual insurer outcomes.

For reproducibility, open the [native Power BI project](Insurance_Pets.pbip) with its model/report folders. The [validation record](../VALIDATION.md) distinguishes confirmed controls from the outstanding filter-context audit.
