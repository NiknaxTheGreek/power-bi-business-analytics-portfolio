# Insurance Claims | From Status Counts to Payment Visibility

## The business question

**How can claims operations and finance teams monitor claim outcomes, identify areas requiring attention, and evaluate the progression of claims from submission through approval and payment?**

A claim can be submitted, assessed, approved or paid. Those stages describe different work. Mixing them can make a busy pipeline appear more complete than it is.

## The dataset and what it lets us examine

This case uses **synthetic pet-insurance data**. A claims fact table is connected to a policy dimension through `policy_id`.

| Data available | Business analysis enabled |
|---|---|
| Claim ID, type and current status | Describe workload and claim outcomes |
| Claim date and claimed, approved and paid amounts | Compare financial progression across claim cohorts |
| Policy plan, status, coverage dates and premium | Compare claim patterns across policy characteristics |
| Province, customer and pet IDs, species and breed | Explore portfolio composition |
| Latest payment date | Identify recorded payment timing where present—not an entire process history |

There are **1,543 claims** and **751 policies**. The amounts have **no documented currency**. Claim statuses are snapshots; approval timestamps and contractual due dates are not available.

## How the measures answer the question

I modelled the claim-to-policy relationship and used DAX to count statuses and sum requested, approved and paid values.

**Resolution rate = resolved claims ÷ all claims.** A claim is classified as resolved when its current status is APPROVED, PAID or REJECTED. The measure tells operations what share reached a recorded decision.

**Approval rate = approved-or-paid claims ÷ resolved claims.** This tells the team what share of resolved decisions had a successful outcome. It is not interchangeable with the resolution rate.

Of **1,543 claims**, **1,235 are resolved** (**80.04% resolution rate**). **1,082 of the resolved claims are APPROVED or PAID** (**87.61% approval rate**). Another **308** are recorded as SUBMITTED or ASSESSED.

Now compare money. The source totals **14.18M claimed**, **8.14M approved** and **5.18M paid**. The **2,964,421.75** difference between approved and paid amounts reconciles to approved amounts on **410 APPROVED-status claims**. Those records deserve payment reconciliation. **No delay or breach can be inferred without due dates and event histories.**

Comparisons by plan and claim type help locate concentrations of workload, but do not indicate real insurer performance because the data are synthetic.

## What should the teams do?

Reconcile approved-but-not-paid-status claims against actual payment records. Add timestamps and due dates before measuring settlement delays. Report claim-resolution and approval rates with their exact denominators. Keep policy counts separate from the number of policies represented in the filtered claims table.

## See the dashboards explain the findings

**Claims Executive Overview** tracks status and workload. **Financial Analysis** compares requested, approved and paid amounts. Selections should update linked visuals according to their filter context.

**[View the illustrated Power BI walkthrough](DASHBOARD_WALKTHROUGH.md)** — the original Power BI dashboards and selected-state screenshots are embedded in the explanatory text. It also flags an outstanding insurance status-filter DAX issue; selected KPIs are not presented as fully reconciled.

[Explore both HTML dashboards](https://bi-portfolio-dashboard-previews.vercel.app/insurance-claims-operations.html) · [Native Power BI project](Insurance_Pets.pbip) · [Four-page analytical PDF](reports/Insurance_Claims_Analysis_Report_Checkpoint2_Draft.pdf) · [Claims CSV](data/fact_claims.csv) · [Policy CSV](data/dim_policy.csv)

The HTML version is an independent implementation. The PDF remains a Checkpoint 2 draft and uses an `R` symbol as an unverified presentation assumption. See [metric definitions](../docs/METRICS_AND_ASSUMPTIONS.md), [setup](../SETUP.md) and [validation](../VALIDATION.md).

[Back to the portfolio](../README.md)
