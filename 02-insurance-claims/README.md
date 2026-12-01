# Insurance Claims Operations | Workload, Outcomes and Payments

## Business question

**How can claims operations and finance teams monitor claim outcomes, identify areas requiring attention, and evaluate the progression of claims from submission through approval and payment?**

## Dataset: what we can investigate

This case uses **synthetic pet-insurance records**, linked by `policy_id`.

| Table and fields | What they allow us to investigate |
|---|---|
| Claims: `claim_id`, `policy_id`, `claim_type`, `claim_status` | Claim-level activity, current outcomes and status mix |
| Claims: `claim_date`, `claim_amount`, `approved_amount`, `paid_amount` | Claim-month trends and the bridge from requested to approved and recorded paid amounts |
| Claims: `latest_payment_date` | A recorded payment date where available, **not** a full event history |
| Policies: `plan_type`, `policy_status`, `start_date`, `end_date`, `monthly_premium` | Comparisons by policy plan, status and coverage characteristics |
| Policies: `province`, `species`, `breed`, customer and pet IDs | Portfolio composition by geography and pet characteristics |

The source contains **1,543 claims** and **751 policies**. Current statuses are snapshots. The data have no documented currency or reliable approval/due-date history.

## Method: how the evidence was found

I used a claims fact table and a linked policy dimension. DAX measures count claims in each status and sum requested, approved and paid amounts. The PDF reproduces status, plan, claim-type and financial summaries from source data.

**Resolved = APPROVED + PAID + REJECTED.**

**Resolution rate = resolved claims ÷ all claims.**

**Approval rate = (APPROVED + PAID) ÷ resolved claims.**

These rates have **different denominators**. A count of all dimension policies is also distinct from a count of policies associated with filtered claims.

## Findings: what answers the question

**Workload and outcomes.** Of **1,543 claims**, **157 are SUBMITTED** and **151 ASSESSED**: **308** pending-status claims. **1,235 (80.04%)** are in resolved statuses. **1,082 / 1,235 = 87.61%** of resolved claims are APPROVED or PAID.

**Financial progression.** Recorded totals are **14,181,826.26 claimed**, **8,140,155.11 approved** and **5,175,733.36 paid**, in **unspecified currency units**. The difference, **2,964,421.75**, reconciles exactly to the approved amounts on **410 claims currently marked APPROVED**. It does not show when those claims should have been paid.

**Plan and claim type.** Observed approval among resolved claims is **89.50% Core**, **88.34% Accident** and **85.25% Comprehensive**. Claim-type comparisons show variation in workload and financial totals. Since the sample is synthetic, these are demonstrations of monitoring, not evidence of real plan effectiveness.

**Time attribution.** Monthly financial charts group amounts by **claim date**, not payment date. The generator produces some future-dated 2026 records relative to the November 2026 report.

## Decision and measurement

**First:** Reconcile the 410 APPROVED-status records against payment evidence and check the definitions used to move claims into PAID.

**Next:** Capture approval timestamps, due dates and complete payment events. Only then measure settlement delays and outstanding obligations.

**Then:** Monitor claim counts, resolution and approval rates separately by policy plan and claim type. Add exposure denominators before using the trends for operating policy.

## Dashboards, report and source

The original Power BI case study has **Claims Executive Overview** and **Financial Analysis**. Selecting a plan, status or claim type filters or highlights related visuals. [Power BI screenshots and selected states](screenshots/) are grouped together. The HTML version is independently built for browser exploration.

**[Explore the complete HTML dashboard set](https://bi-portfolio-dashboard-previews.vercel.app/insurance-claims-operations.html)** · [Editable Power BI project](Insurance_Pets.pbip) · [Analytical PDF](reports/Insurance_Claims_Analysis_Report_Checkpoint2_Draft.pdf) · [Claims data](data/fact_claims.csv) · [Policy data](data/dim_policy.csv)

The PDF remains a Checkpoint 2 draft and uses **R as a presentation assumption**, not a currency documented by the source. No real insurer performance or actuarial inference is claimed. See [provenance](data/README.md), [metric definitions](../docs/METRICS_AND_ASSUMPTIONS.md), [setup](../SETUP.md) and [validation](../VALIDATION.md).

[Back to the portfolio](../README.md).
