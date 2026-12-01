# Power BI | Business Intelligence Case Studies

**How should a bank evaluate its outreach? Which insurance claims need attention? Why can strong sales still produce a loss?**

These case studies explore three everyday management problems. They show how I use **Power BI, Power Query, DAX and data modelling** to turn source records into measurable answers—and how those answers inform decisions.

## 01 · Term Deposit Marketing

### Business question

**How does term-deposit subscription performance vary across customer segments, contact channels and outreach frequency, and how can the marketing team use these findings to improve campaign decisions?**

A bank has more than a list of successful sales. Its historical contact records describe **age, occupation, education, account balance, loans, communication channel, contact frequency, call duration and subscription outcome**. Together, these fields allow us to compare *who converts*, *how they were contacted* and *how often*.

I calculated **record-level subscription rates** for each customer and contact group, keeping the number of records alongside every percentage. The campaign converted **2,896 of 40,000 contacts (7.24%)**. Cellular records converted at **8.96%**, against **3.89%** for records with an unknown channel.

But there is a catch: **31.9% of channels are unclassified**. Almost all these records occur in May and June. Meanwhile, conversion is **8.59%** for one-contact records and **4.81%** for six-or-more-contact records. Neither comparison proves a better channel or an optimal calling policy.

**What should the team do?** Repair channel capture first. Then test follow-up rules with a customer-level control group, including costs and complaints.

[**Explore the full HTML dashboard set**](https://bi-portfolio-dashboard-previews.vercel.app/term-deposit-marketing.html) · [Illustrated Power BI walkthrough](01-bank-marketing/DASHBOARD_WALKTHROUGH.md) · [Native Power BI project](01-bank-marketing/MarketingContacts.pbip) · [Analytical report](01-bank-marketing/reports/Bank_Marketing_Analysis_Report_Checkpoint2_Draft.pdf) · [Detailed analysis](01-bank-marketing/README.md)

## 02 · Insurance Claims Operations

### Business question

**How can claims operations and finance teams monitor claim outcomes, identify areas requiring attention, and evaluate the progression of claims from submission through approval and payment?**

The synthetic pet-insurance data link **claim records** to **policy records**. Claims provide status, type, date and requested, approved and paid amounts. Policies add coverage dates, plan, policy status, premium, province and pet details. This relationship lets us investigate workloads and financial progression across plans and claim types.

I reconciled the status categories and calculated two distinct measures:

- **Resolution rate = resolved claims ÷ all claims.** It describes the share that reached a resolved status.
- **Approval rate = approved-or-paid claims ÷ resolved claims.** It describes the share of resolved outcomes that were successful.

Of **1,543 claims**, **1,235 are resolved (80.04% resolution rate)**. **1,082 of those are approved or paid (87.61% approval rate)**.

The financial bridge is equally revealing. Recorded totals are **14.18M claimed**, **8.14M approved** and **5.18M paid** in *unspecified source units*. The **2.96M difference** between approved and paid amounts reconciles to **410 claims still marked APPROVED**. That identifies records for review, **not proven late payments**.

**What should the teams do?** Reconcile approved claims against payment records. Capture approval and due dates before attempting to measure settlement delays.

[**Explore the full HTML dashboard set**](https://bi-portfolio-dashboard-previews.vercel.app/insurance-claims-operations.html) · [Illustrated Power BI walkthrough](02-insurance-claims/DASHBOARD_WALKTHROUGH.md) · [Native Power BI project](02-insurance-claims/Insurance_Pets.pbip) · [Analytical report](02-insurance-claims/reports/Insurance_Claims_Analysis_Report_Checkpoint2_Draft.pdf) · [Detailed analysis](02-insurance-claims/README.md)

## 03 · Sales & Profitability

### Business question

**How does profitability vary across products, countries and customer segments, and what role do sales, costs and discounts play in determining financial performance?**

The **Microsoft Financial Sample** contains dated sales observations covering **country, customer segment, product, units, selling price, discounts, gross sales, net sales, COGS and profit**. These fields let us compare revenue with the cost of earning it—across markets, products and time.

I reconciled **net sales = gross sales − discounts** and **profit = net sales − COGS**. I then compared **weighted profit margins** by segment, country and product.

The business records **$118.73M in sales** and **$16.89M in profit**, a **14.23% margin**. Yet Enterprise loses **$614,546**. In its **100 records**, COGS are consistently **96% of gross sales**, leaving only **4% before discounts**. All **58 loss-making Enterprise records** exceed that discount threshold.

I also modelled a **4% Enterprise discount cap**. Under unchanged gross sales and COGS, it moves the segment's calculated profit to approximately **+$162,776**. That is a fixed-volume scenario, **not a prediction** of how customers would respond.

**What should the commercial team do?** Review Enterprise costs and trial a targeted discount guardrail. Measure the effect on volume, margin and customer retention before changing policy.

[**Explore the full HTML dashboard set**](https://bi-portfolio-dashboard-previews.vercel.app/sales-and-profitability.html) · [Illustrated Power BI walkthrough](03-sales-profitability/DASHBOARD_WALKTHROUGH.md) · [Native Power BI project](03-sales-profitability/Sales_Profitability.pbip) · [Analytical report](03-sales-profitability/reports/Sales_Profitability_Analysis_Report_Checkpoint2_Draft.pdf) · [Detailed analysis](03-sales-profitability/README.md)

## Examine the work

**See the original Power BI dashboards.** Each illustrated walkthrough embeds the actual Power BI Desktop captures, alongside a selected-filter example and an explanation of what changes. The main README stays focused on the business cases.

**Explore in a browser.** Each HTML link opens an independent, source-derived implementation. These are **not embedded Power BI Service reports** and may not reproduce every native visual.

**Inspect the modelling.** [Download the full repository](https://github.com/NiknaxTheGreek/power-bi-portfolio/archive/refs/heads/main.zip) to open each editable `.pbip` project *with* its matching Report and SemanticModel folders. See [setup](SETUP.md), [KPI definitions](docs/METRICS_AND_ASSUMPTIONS.md), [data provenance](docs/DATA_PROVENANCE.md) and [validation evidence](VALIDATION.md).

The linked PDFs remain **Checkpoint 2 analytical drafts**. Source-data tests do not substitute for independent DAX execution or a fresh Desktop interaction audit. These are portfolio case studies, not commissioned client engagements.

**Nicholas Perikli · December 2026**
