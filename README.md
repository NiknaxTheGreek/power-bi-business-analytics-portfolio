# Business Intelligence | Power BI Portfolio

Business intelligence connects operational data to decisions. These case studies examine how marketing, claims operations and commercial finance teams can measure performance, identify problems and evaluate possible actions.

I used **Power BI, Power Query, DAX and data modelling** to organise the data, define measures and build interactive reports. The findings are supported by source-data calculations and analytical reports.

## 01 · Term Deposit Marketing

### Business question

**How does term-deposit subscription performance vary across customer segments, contact channels and outreach frequency, and how can the marketing team use these findings to improve campaign decisions?**

**Dataset.** An adapted historical bank-marketing dataset contains **40,000 contact records**. It includes demographics (`age`, `job`, `education`, `marital`), financial characteristics (`balance`, `housing`, `loan`, `default`), contact details (`contact`, `day`, `month`, `duration`, `campaign`) and a subscription outcome (`y`). These fields let us compare conversion across customer groups, contact methods and recorded contact frequency.

**Analysis and evidence.** I grouped customers by age and contact-frequency bands, then calculated **conversion = subscribed records / contact records** in each group. The results show **2,896 subscriptions (7.24%)**, with **8.96% conversion for cellular** and **3.89% for unknown channel**. But **12,765 records (31.9%)** lack a classified channel. **12,443 of those (97.5%)** occur in May–June. This limits a direct comparison of channel effectiveness.

One-contact records convert at **8.59%**, versus **4.81%** for records with six or more campaign contacts. The data show an association, not that repeat calling causes worse results. The source has no verified customer IDs, full year or contact costs.

**Business response.** First improve channel capture and KPI completeness. Then test contact-frequency policies using customer-level controls, conversion, cost and complaints. Do not reallocate channel budgets from the descriptive ranking alone.

**[Explore the complete HTML dashboard set](https://bi-portfolio-dashboard-previews.vercel.app/term-deposit-marketing.html)** · [Power BI project](01-bank-marketing/MarketingContacts.pbip) · [Analytical report](01-bank-marketing/reports/Bank_Marketing_Analysis_Report_Checkpoint2_Draft.pdf) · [Detailed case study](01-bank-marketing/README.md)

## 02 · Insurance Claims Operations

### Business question

**How can claims operations and finance teams monitor claim outcomes, identify areas requiring attention, and evaluate the progression of claims from submission through approval and payment?**

**Dataset.** This is a **synthetic pet-insurance dataset**. A claims table records `claim_id`, `policy_id`, claim type, current status, claim date and amounts claimed, approved and paid. A linked policy table adds plan type, policy status, coverage dates, premiums, province and pet details. Joining the tables by `policy_id` makes it possible to compare claim outcomes and financial amounts across policy plans, claim types and recorded months.

**Analysis and evidence.** I reconciled status counts and calculated **resolution = resolved claims / all claims** and **approval = approved-or-paid claims / resolved claims**. Of **1,543 claims**, **1,235 (80.04%)** are resolved. **1,082 of those (87.61%)** have APPROVED or PAID outcomes.

Summing the amount fields gives **14.18M claimed**, **8.14M approved** and **5.18M paid**, in **unspecified source currency units**. The **2,964,421.75** difference between approved and recorded paid amounts matches the approved amounts associated with **410 claims still marked APPROVED**. This is an accounting reconciliation. It does **not** establish that any payment is late.

**Business response.** Monitor pending and resolved statuses separately. Investigate approved claims that lack recorded payment completion. Add approval timestamps, due dates and payment histories before assessing settlement times. The dataset is synthetic, so the findings do not describe actual insurer operations.

**[Explore the complete HTML dashboard set](https://bi-portfolio-dashboard-previews.vercel.app/insurance-claims-operations.html)** · [Power BI project](02-insurance-claims/Insurance_Pets.pbip) · [Analytical report](02-insurance-claims/reports/Insurance_Claims_Analysis_Report_Checkpoint2_Draft.pdf) · [Detailed case study](02-insurance-claims/README.md)

## 03 · Sales & Profitability

### Business question

**How does profitability vary across products, countries and customer segments, and what role do sales, costs and discounts play in determining financial performance?**

**Dataset.** The **Microsoft Financial Sample** contains **700 dated observations** from September 2013 to December 2014. Fields identify customer segment, country, product and discount band. They also record units, selling prices, gross sales, discounts, net sales, cost of goods sold (COGS) and profit. These variables support comparisons across products, geographies, segments and months.

**Analysis and evidence.** I used reconciled sales and cost measures, a calendar table and weighted margins: **profit margin = total profit / total sales**. The dataset shows **$118.73M sales**, **$16.89M profit** and a **14.23% margin**. Government contributes **$11.39M** of profit. Enterprise records a **$614,546 loss**, with all **58 loss-making observations** in that segment.

The accounting relationship explains the Enterprise result. In each of its **100 observations, COGS equals 96% of gross sales**. That leaves a **4% pre-discount margin**. Each loss-making Enterprise observation has discounts above 4% of gross sales.

A record-level **4% discount-cap scenario** moves Enterprise's modelled profit to approximately **+$162,776**, *assuming gross sales and COGS remain unchanged*. This is a fixed-volume calculation, not a forecast of demand or realised returns.

**Business response.** Review Enterprise costs and discount terms. Assess a targeted pricing pilot with volume, contract and customer-retention safeguards. Do not extend the 4% threshold to other segments without evidence.

**[Explore the complete HTML dashboard set](https://bi-portfolio-dashboard-previews.vercel.app/sales-and-profitability.html)** · [Power BI project](03-sales-profitability/Sales_Profitability.pbip) · [Analytical report](03-sales-profitability/reports/Sales_Profitability_Analysis_Report_Checkpoint2_Draft.pdf) · [Detailed case study](03-sales-profitability/README.md)

## Explore the evidence and implementation

**Power BI:** The editable `.pbip` files include native report and semantic-model definitions. [Download the complete repository](https://github.com/NiknaxTheGreek/power-bi-portfolio/archive/refs/heads/main.zip) and follow the [setup guide](SETUP.md). The pointer file alone is not a complete Power BI report.

**Browser:** Each linked HTML dashboard set is a separate implementation based on source data, not an embedded Power BI report. The original Power BI screenshots and captured selection examples are available within the individual case studies.

**Reports and verification:** The PDFs document calculations, findings, proposed actions and limitations. They remain **Checkpoint 2 analytical drafts**. See [metric definitions](docs/METRICS_AND_ASSUMPTIONS.md), [data provenance](docs/DATA_PROVENANCE.md), [review guide](docs/REVIEW_GUIDE.md) and [validation record](VALIDATION.md). Source-level automated checks do not replace independent DAX execution or a fresh Power BI Desktop audit.

**Author:** Nicholas Perikli · December 2026 · Independent case studies, not commissioned client work.
