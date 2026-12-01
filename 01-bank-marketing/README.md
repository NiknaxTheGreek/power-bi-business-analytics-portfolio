# Term Deposit Marketing | Conversion & Data Quality

**Business decision:** Where should campaign operations investigate conversion differences before reallocating effort?

**[Open all four interactive HTML dashboards](https://bi-portfolio-dashboard-previews.vercel.app/term-deposit-marketing.html)** · [Native Power BI project](MarketingContacts.pbip) · [Four-page report](reports/Bank_Marketing_Analysis_Report_Checkpoint2_Draft.pdf) · [Original Power BI screenshots](screenshots/) · [Portfolio home](../README.md)

## The problem

A marketing team needs more than a conversion percentage. It must compare subscription outcomes with contact volumes, customer mix and data completeness.

The source has **40,000 contact records** and **2,896 successful subscriptions**. The overall conversion rate is **7.24%**.

## What I built

One Power BI report with four connected pages: **Campaign Overview**, **Customer Segmentation**, **Campaign Analysis** and **Call Duration Analysis**. Together, they show the path from headline performance to customer groups, outreach patterns and call outcomes.

Selecting an age group, contact channel or frequency band changes the context of related cards and visuals. The screenshot folder contains **four complete dashboard views** and **four selection examples**. The HTML link opens the independent browser version of the full dashboard set.

## Findings that matter

**Channel comparisons need caution.** Cellular contacts convert at **8.96%**, but **12,765 records (31.9%)** have an unknown channel. **97.5%** of those unclassified records fall in May and June. A simple channel ranking is not enough to justify spending changes.

**Repeated outreach warrants testing.** One-contact records convert at **8.59%**. Records associated with six or more contacts convert at **4.81%**. This is an association, not proof that repeated calls reduce success.

**Duration is descriptive.** Subscribed calls average **682.96 seconds** versus **221.41 seconds** for unsuccessful calls. Duration is known during or after the interaction. It is not valid as a pre-call targeting variable.

## Recommended decision

Investigate the missing-channel concentration first. Then test follow-up practices with a controlled customer-level experiment. Track conversion, cost and customer experience together.

## Data, measures and limitations

- **Source:** [Marketing CSV](data/term-deposit-marketing-2020.csv); see the [provenance note](data/README.md).
- **Conversion:** Successful subscription records divided by all contact records in the selected context.
- **Limits:** No confirmed unique-customer identifier, reliable campaign year, contact costs or subscription revenue. No causal inference.
- **Details:** [Metric definitions](../docs/METRICS_AND_ASSUMPTIONS.md) and [validation record](../VALIDATION.md).

**Open the editable project:** Download the **complete** repository. The `.pbip` file requires its accompanying `.Report` and `.SemanticModel` folders. See [SETUP.md](../SETUP.md).
