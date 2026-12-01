# Power BI Portfolio

**Three business cases · Eight native Power BI report pages · Three four-page analytical reports**

Business intelligence should answer a decision, not simply display a chart.

These projects use **Power Query, data modelling, DAX and Power BI** to investigate marketing performance, insurance operations and sales profitability. The **analytical reports are the starting point**. The dashboards let reviewers explore the evidence behind each finding.

## 01 · Term Deposit Marketing — Fix data quality before changing outreach

**Business question:** Which contact and customer groups convert, and are the comparisons reliable enough to guide campaign decisions?

The dataset contains **40,000 contact records** and **2,896 subscriptions**: **7.24% conversion** (95% Wilson interval: 6.99–7.50%). Cellular contacts convert at **8.96%**, but **31.9% of records have an unknown channel**. Of these, **97.5% occur in May–June**. The channel ranking may reflect differences in data capture or campaign context.

One-contact records convert at **8.59%** versus **4.81%** for records with six or more contacts. This calls for a test, not an automatic restriction on follow-up calls.

**Recommended decision:** Audit channel capture first. Then test a proposed two-contact cap against current practice. Measure conversion, cost per subscription and customer experience.

**[Read the marketing report](01-bank-marketing/reports/Bank_Marketing_Analysis_Report_Checkpoint2_Draft.pdf)** · [Explore all 4 HTML dashboards](https://bi-portfolio-dashboard-previews.vercel.app/term-deposit-marketing.html) · [Native Power BI project](01-bank-marketing/MarketingContacts.pbip) · [Case study](01-bank-marketing/README.md)

## 02 · Insurance Claims — Reconcile the payment pipeline

**Business question:** Which claims have reached a decision, and how do requested, approved and recorded paid amounts compare?

This **synthetic** portfolio contains **1,543 claims** across **751 policies**. **1,235 claims (80.04%)** have resolved statuses. Of these, **1,082 (87.61%)** are approved or paid.

The source records **14.18M requested**, **8.14M approved** and **5.18M paid**, in **unspecified source currency units**. The **2.96M difference between approved and paid amounts** matches **410 claims still marked APPROVED**. That reconciles the reported figures; it does **not** establish that a payment is overdue.

**Recommended decision:** Match approved claims to payment evidence. Confirm approval dates, due dates and status definitions before assessing settlement delays.

**[Read the insurance report](02-insurance-claims/reports/Insurance_Claims_Analysis_Report_Checkpoint2_Draft.pdf)** · [Explore both HTML dashboards](https://bi-portfolio-dashboard-previews.vercel.app/insurance-claims-operations.html) · [Native Power BI project](02-insurance-claims/Insurance_Pets.pbip) · [Case study](02-insurance-claims/README.md)

## 03 · Sales & Profitability — Investigate Enterprise discount economics

**Business question:** Where does revenue translate into profit, and which pricing decisions deserve a controlled assessment?

Microsoft's **700-record Financial Sample** reports **$118.73M in sales**, **$16.89M in profit** and a **14.23% margin**. Government contributes **67.41% of total profit**. Enterprise, however, records a **$614,546 loss**.

The report identifies the accounting mechanism. In every Enterprise record, **COGS equals 96% of gross sales**. That leaves a **4% margin before discounts**. All **58 loss-making Enterprise records** have discounts above 4% of gross sales.

A modelled **4% Enterprise discount cap** changes reported profit from approximately **−$614,546 to +$162,776**, *only if gross sales and COGS stay unchanged*. This is arithmetic scenario analysis, **not** a forecast of customer behaviour or realised profit.

**Recommended decision:** Assess an Enterprise-only discount guardrail. First verify the cost assumption, contracts, sales-volume risk and customer retention. Do not apply a blanket discount reduction.

**[Read the sales report](03-sales-profitability/reports/Sales_Profitability_Analysis_Report_Checkpoint2_Draft.pdf)** · [Explore both HTML dashboards](https://bi-portfolio-dashboard-previews.vercel.app/sales-and-profitability.html) · [Native Power BI project](03-sales-profitability/Sales_Profitability.pbip) · [Case study](03-sales-profitability/README.md)

## How to review the work

**Start with the reports.** Each four-page PDF presents the business question, figures, interpretation, recommendations and limitations. They remain labelled **Checkpoint 2 analytical drafts**.

**Explore each complete dashboard set.** The linked HTML versions allow browser-based exploration. They are **independent reconstructions**, not embedded Power BI reports. The original Power BI screenshots and captured filter examples are grouped within each case study.

**Inspect the native work.** [Download the full repository](https://github.com/NiknaxTheGreek/power-bi-portfolio/archive/refs/heads/main.zip) to open the three editable `.pbip` projects in Power BI Desktop. Each project requires its accompanying report and semantic-model folders. Follow the [setup guide](SETUP.md).

**Review the evidence.** See [metric definitions](docs/METRICS_AND_ASSUMPTIONS.md), [source provenance](docs/DATA_PROVENANCE.md), the [five-minute review guide](docs/REVIEW_GUIDE.md) and [automated source-data checks](scripts/validate_portfolio.py). These checks do **not** replace a fresh Power BI Desktop validation of DAX and visual interactions.

**Author:** Nicholas Perikli · December 2026 · Independent portfolio work, not commissioned client analysis.
