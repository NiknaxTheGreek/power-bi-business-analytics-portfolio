# Insurance Claims — Lifecycle & Payment Visibility

**Decision:** Reconcile claims approved but not recorded as paid. Confirm the timing rules before calling any payment overdue.

**[Read the four-page report](reports/Insurance_Claims_Analysis_Report_Checkpoint2_Draft.pdf)** · [Open both HTML dashboards](https://bi-portfolio-dashboard-previews.vercel.app/insurance-claims-operations.html) · [Native Power BI project](Insurance_Pets.pbip) · [Power BI screenshots](screenshots/) · [Portfolio home](../README.md)

## The business question

How many claims have reached a decision? Where is work still pending? What do requested, approved and paid amounts actually represent?

This independent case study uses **synthetic pet-insurance data**. It does not describe a real insurer.

## What the report establishes

**Claim status:** There are **1,543 claims** across **751 policies**. **308** remain in SUBMITTED or ASSESSED statuses. **1,235 (80.04%)** are resolved. Of those, **1,082 (87.61%)** have APPROVED or PAID outcomes.

**Financial progression:** The source records **14.18 million requested**, **8.14 million approved** and **5.18 million paid** in *unspecified source currency units*. The report prints an **R** symbol, but the synthetic data do **not** establish ZAR.

**The payment bridge:** The **2,964,421.75** difference between approved and paid amounts matches the approved amounts on **410 claims currently marked APPROVED**. It is a reconciliation category—not proof of delay, outstanding debt or a missed settlement deadline.

**Plan comparison:** The synthetic approval rates are **89.50% for Core**, **88.34% for Accident** and **85.25% for Comprehensive**. These differences do not establish real differences in plan quality.

## Recommended decisions

**First:** Reconcile APPROVED-stage records with actual payment evidence. Add approval dates, due dates and reliable event histories.

**Next:** Publish clear definitions of submitted, assessed, approved, rejected, paid and resolved. Keep the denominator of each KPI visible.

**Then:** Add payment-date reporting and policy exposure before using trends to assess operations. Current monthly sums use **claim date**, not settlement date.

## What I built

One native Power BI project with **two connected pages**: Claims Executive Overview and Financial Analysis. One monitors claim statuses and plan composition. The other compares requested, approved and paid amounts.

Selecting a plan, type or status filters or cross-highlights related visuals. The [screenshot collection](screenshots/) contains **two baseline report pages and two selected states**. The HTML dashboards are an independent browser reproduction.

**Technical assets:** [Power BI project](Insurance_Pets.pbip) · [Claims table](data/fact_claims.csv) · [Policy table](data/dim_policy.csv) · [Source notes](data/README.md) · [Metric dictionary](../docs/METRICS_AND_ASSUMPTIONS.md)

**Limitations:** Synthetic statuses are snapshots, not real process histories. No approval timestamps, contractual due dates, earned premiums or validated currency. The report also contains future-dated synthetic claims relative to its November 2026 report date. See [validation notes](../VALIDATION.md) and [setup](../SETUP.md).
