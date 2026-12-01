# Term Deposit Marketing — Conversion & Data Quality

**Decision:** Improve contact-channel recording before changing marketing spend or outreach rules.

**[Read the four-page report](reports/Bank_Marketing_Analysis_Report_Checkpoint2_Draft.pdf)** · [Open all four HTML dashboards](https://bi-portfolio-dashboard-previews.vercel.app/term-deposit-marketing.html) · [Native Power BI project](MarketingContacts.pbip) · [Power BI screenshots](screenshots/) · [Portfolio home](../README.md)

## The business question

Where do term-deposit subscriptions occur? Which customer and contact patterns deserve investigation? Can the available records support a reliable operational decision?

The analysis uses **40,000 historical contact records**. These are not confirmed unique customers.

## What the report establishes

**Baseline:** **2,896 subscriptions** and **7.24% record-level conversion**. The report gives a **95% Wilson interval of 6.99–7.50%** under a simple binomial model.

**Channel completeness is the leading issue:** **12,765 records (31.9%)** have an unknown channel. Of those, **12,443 (97.5%)** occur in May–June. Cellular converts at **8.96%** compared with **3.89%** for unknown channel. This unadjusted ranking does not establish channel effectiveness.

**Follow-up frequency merits testing:** Records with one campaign contact convert at **8.59%**. Those in the six-or-more group convert at **4.81%**. The gap could reflect diminishing returns or harder-to-convert prospects requiring more attempts.

**Age and call duration need care:** The 60+ age band converts at **18.02%**, but includes only **727 records**. Successful calls average **682.96 seconds**, compared with **221.41 seconds** for unsuccessful calls. Duration is measured during or after contact. It is not evidence that longer calls cause subscriptions.

## Recommended decisions

**First:** Audit the May–June channel-classification problem. Improve mandatory channel capture and report completeness.

**Then:** Run a customer-level controlled trial of a proposed two-contact cap. Compare subscription rate, cost per subscription and complaints.

**Finally:** Test segment hypotheses only with appropriate customer identifiers, controls and fairness review. Do not reallocate budgets from descriptive rankings alone.

## What I built

One native Power BI project with **four connected pages**: Campaign Overview, Customer Segmentation, Campaign Analysis and Call Duration Analysis. Together they move from overall performance to segments, outreach frequency and completed-call outcomes.

Selecting a category filters or highlights related visuals. The [screenshot collection](screenshots/) contains **four baseline report pages and four selected states**. The linked HTML dashboards are a separate browser reconstruction.

**Technical assets:** [Power BI project](MarketingContacts.pbip) · [Source CSV](data/term-deposit-marketing-2020.csv) · [Data origin](data/README.md) · [Metric dictionary](../docs/METRICS_AND_ASSUMPTIONS.md)

**Limitations:** No verified customer IDs, full year, campaign ID, revenue or contact costs. Observational comparisons do not establish causation. The report figures are independently calculated from the CSV and are not screenshots of the native Power BI visualizations. See [validation notes](../VALIDATION.md) and [setup](../SETUP.md).
