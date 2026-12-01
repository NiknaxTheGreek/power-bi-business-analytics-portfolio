# Insurance Claims | Operations & Financial Progression

**Business decision:** Where does claims work accumulate, and how much value has moved from requests to approval and payment?

**[Open both interactive HTML dashboards](https://bi-portfolio-dashboard-previews.vercel.app/insurance-claims-operations.html)** · [Native Power BI project](Insurance_Pets.pbip) · [Four-page report](reports/Insurance_Claims_Analysis_Report_Checkpoint2_Draft.pdf) · [Original Power BI screenshots](screenshots/) · [Portfolio home](../README.md)

## The problem

Claims operations need to measure throughput and status backlogs. Finance needs separate measures for the amounts claimed, approved and paid. One number cannot represent all three.

This project uses **synthetic insurance data**. It includes **1,543 claims** across **751 policies**.

## What I built

One Power BI report with two connected pages: **Claims Executive Overview** and **Financial Analysis**. The first tracks statuses, resolution, policy-plan composition and monthly workload. The second compares claimed, approved and paid amounts by plan, type and recorded month.

Selecting a plan or claim status filters or cross-highlights related measures. The screenshot folder contains **two complete dashboard views** and **two selection examples**. The HTML link provides a separate browser implementation.

## Findings that matter

**Resolution is not approval.** **1,235 claims (80.04%)** are in resolved statuses. **1,082 of these (87.61%)** are approved or paid. The denominators differ.

**Financial progression is not profitability.** The portfolio has **14.18M** in claimed amounts, **8.14M** approved and **5.18M** paid. The source does not define a currency. Paid-to-claimed is not an insurer's loss ratio or a profit margin.

**Date context matters.** Financial comparisons use the **claim month**, not payment date. Four synthetic records fall in December 2026, after the 1 December review date.

## Recommended decision

Track the resolved backlog and investigate approved claims without recorded payments. Validate the underlying payment timing rules before calling claims overdue. Compare workload and payment progression by plan and claim type.

## Data, measures and limitations

- **Sources:** [Claims](data/fact_claims.csv) and [Policies](data/dim_policy.csv); see [data provenance](data/README.md).
- **Approval rate:** (APPROVED + PAID) ÷ (APPROVED + PAID + REJECTED).
- **Resolution rate:** (APPROVED + PAID + REJECTED) ÷ all claims.
- **Limits:** Synthetic observations, undocumented currency and no validated insurer-level commercial outcomes.
- **Details:** [Metric definitions](../docs/METRICS_AND_ASSUMPTIONS.md) and [validation record](../VALIDATION.md).

**Open the editable project:** Download the **complete** repository. The `.pbip` file requires its matching report and model folders. See [SETUP.md](../SETUP.md).
