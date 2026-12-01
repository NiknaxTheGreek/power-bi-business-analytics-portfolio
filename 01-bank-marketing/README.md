# Term Deposit Marketing | Conversion and Campaign Decisions

## Business question

**How does term-deposit subscription performance vary across customer segments, contact channels and outreach frequency, and how can the marketing team use these findings to improve campaign decisions?**

## Dataset: what we can investigate

The source is an adapted **40,000-record** historical bank-marketing CSV. Each row describes a contact, not a confirmed unique customer.

| Fields | What they allow us to investigate |
|---|---|
| `age`, `job`, `marital`, `education` | Differences in conversion across demographic and occupational groups |
| `balance`, `default`, `housing`, `loan` | Associations between recorded financial characteristics and subscription outcomes |
| `contact`, `day`, `month` | Channel comparisons, data completeness and recorded-month differences |
| `campaign`, `duration` | Number of recorded campaign contacts and completed-call duration |
| `y` | Recorded subscription outcome (`yes` or `no`) |

There is **no reliable year, unique customer ID, campaign identifier, contact cost or subscription revenue**. Balance units are unspecified. The `campaign` field is a contact count, not a campaign ID.

## Method: how the evidence was found

In Power BI, I used Power Query and DAX to create subscription counts and record-level conversion rates. I grouped age, contact frequency and call duration into readable bands.

I then compared **counts and rates together**, rather than ranking percentages alone. The analytical report independently reproduces key calculations from the CSV and uses Wilson 95% intervals to show sampling uncertainty under simplifying assumptions.

**Conversion rate = count of records where `y = yes` ÷ count of contact records.**

## Findings: what answers the question

**Channel performance.** The overall rate is **2,896 / 40,000 = 7.24%**. Cellular records convert at **8.96%**, telephone at **7.15%** and unknown at **3.89%**. But **12,765 records (31.9%)** have an unknown channel. **12,443 (97.5%)** of these occur in May–June. This makes the channel ranking provisional, not a sound basis for shifting budgets.

**Customer segments.** The 60+ group converts at **18.02% (131/727)**, compared with **5.98%** for ages 45–59. Tertiary education records convert at **9.18%** versus **5.63%** for primary education. These comparisons are observational. Age, occupation, finance and campaign exposure may be entangled.

**Outreach frequency.** Single-contact records convert at **8.59%**, while the six-or-more group converts at **4.81%**. The **3.78-percentage-point gap** may reflect diminishing returns or harder-to-convert prospects. A controlled trial is needed to distinguish them.

**Call duration.** Successful records average **682.96 seconds**, compared with **221.41 seconds** for unsuccessful records. Call duration is observed during or after the interaction. Longer calls are not evidence that imposing longer calls will improve conversion.

## Decision and measurement

**First:** Investigate May–June channel capture. A proposed operational target is **under 5% unclassified new records**.

**Next:** Test a two-contact cap against existing practice with unique customer IDs and equal outcome windows. Measure subscription conversion, cost per subscription and customer complaints.

**Then:** Evaluate customer-segment hypotheses through controlled tests and appropriate fairness review. Do not use age or loan patterns as proven drivers.

## Dashboards, report and source

The Power BI case study combines **Campaign Overview, Customer Segmentation, Campaign Analysis and Call Duration Analysis**. Selecting a category filters or cross-highlights linked measures. [Original screenshots and selected states](screenshots/) are grouped together. The HTML version is a separate browser reconstruction.

**[Explore the complete HTML dashboard set](https://bi-portfolio-dashboard-previews.vercel.app/term-deposit-marketing.html)** · [Editable Power BI project](MarketingContacts.pbip) · [Analytical PDF](reports/Bank_Marketing_Analysis_Report_Checkpoint2_Draft.pdf) · [Source CSV](data/term-deposit-marketing-2020.csv) · [Provenance](data/README.md)

The PDF remains a Checkpoint 2 draft. Its figures are independently recreated from source data, not images exported from Power BI. See [metric definitions](../docs/METRICS_AND_ASSUMPTIONS.md), [setup](../SETUP.md) and [validation record](../VALIDATION.md).

[Back to the portfolio](../README.md).
