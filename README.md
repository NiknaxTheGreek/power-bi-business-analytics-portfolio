# Power BI | Business Intelligence Portfolio

**Turning business data into measurable findings and better-informed decisions.**

These case studies examine three common business challenges: improving marketing performance, monitoring insurance claims, and understanding profitability. Each combines **Power BI, Power Query, DAX and data modelling** with an evidence-based assessment of what management can do next.

## [01 · Term Deposit Marketing](01-bank-marketing/README.md)

**Business question:** How does term-deposit subscription performance vary across customer segments, contact channels and outreach frequency, and how can the marketing team use these findings to improve campaign decisions?

**Dataset.** The historical bank-marketing data contain **40,000 contact records**. Customer fields include age, occupation, education, marital status, account balance and loans. Contact fields include channel, day, month, number of campaign contacts, call duration and subscription outcome. Together, they support comparisons of **who subscribed**, **how they were reached** and **how often they were contacted**.

**Approach.** I calculated subscription conversion rates within each group, alongside contact counts. I also checked the completeness of the channel field and compared conversion across contact-frequency bands.

**Key findings**

- **Overall conversion:** **7.24%** — 2,896 subscriptions from 40,000 contact records.
- **Contact channel:** Cellular **8.96%** vs unknown **3.89%** conversion. However, **31.9%** of all records have an unknown channel; **97.5%** of those occur in May–June.
- **Customer age:** Ages 60+ **18.02%** (**131 of 727** records) vs ages 45–59 **5.98%**.
- **Contact frequency:** One contact **8.59%** vs six or more **4.81%** conversion.

**Business implication.** The channel data need improvement before the team can confidently compare contact methods. Differences in age and contact frequency suggest questions for controlled testing, not proven causes of conversion.

**Explore:** [Dashboards (HTML)](https://bi-portfolio-dashboard-previews.vercel.app/term-deposit-marketing.html) · [Power BI project](01-bank-marketing/MarketingContacts.pbip) · [Report (PDF)](01-bank-marketing/reports/Bank_Marketing_Analysis_Report_Checkpoint2_Draft.pdf) · [Screenshot walkthrough](01-bank-marketing/DASHBOARD_WALKTHROUGH.md)

## [02 · Insurance Claims Operations](02-insurance-claims/README.md)

**Business question:** How can claims operations and finance teams monitor claim outcomes, identify areas requiring attention, and evaluate the progression of claims from submission through approval and payment?

**Dataset.** The **synthetic pet-insurance data** comprise a claims table and a policy table, linked by policy ID. Claims include type, status, claim date, requested amount, approved amount and paid amount. Policies contain plan type, coverage dates, status, premiums, province and pet details. The relationship supports comparisons across **claim stages**, **policy plans** and **claim types**.

**Approach.** I reconciled claims by status, calculated the **resolution and approval rates**, and compared amounts claimed, approved and paid. These measures use different denominators:

- **Resolution rate:** Resolved claims ÷ all claims.
- **Approval rate:** Approved-or-paid claims ÷ resolved claims.

**Key findings**

- **Claims recorded:** **1,543**, across **751 policies**.
- **Resolution rate:** **80.04%** — 1,235 of 1,543 claims have resolved statuses.
- **Approval rate:** **87.61%** — 1,082 of 1,235 resolved claims are approved or paid.
- **Financial progression:** **14.18M claimed** vs **8.14M approved** vs **5.18M paid**, in unspecified monetary units.
- **Reconciliation:** **2.96M** in approved amounts without recorded payment completion is associated with **410 claims** still marked APPROVED.

**Business implication.** Claims and finance teams can use the status and amount reconciliation to prioritise follow-up. The records do **not** establish that any payment is overdue; approval dates and payment deadlines are needed for that assessment.

**Explore:** [Dashboards (HTML)](https://bi-portfolio-dashboard-previews.vercel.app/insurance-claims-operations.html) · [Power BI project](02-insurance-claims/Insurance_Pets.pbip) · [Report (PDF)](02-insurance-claims/reports/Insurance_Claims_Analysis_Report_Checkpoint2_Draft.pdf) · [Screenshot walkthrough](02-insurance-claims/DASHBOARD_WALKTHROUGH.md)

## [03 · Sales & Profitability](03-sales-profitability/README.md)

**Business question:** How does profitability vary across products, countries and customer segments, and what role do sales, costs and discounts play in determining financial performance?

**Dataset.** Microsoft's **Financial Sample** contains **700 dated sales observations**. Its fields identify products, countries, customer segments, discount bands, units and prices. Gross sales, discounts, net sales, cost of goods sold (COGS) and profit allow us to compare **revenue**, **cost** and **margin** across business groups and months.

**Approach.** I reconciled net sales and profit, then calculated **weighted profit margin = total profit ÷ total sales**. I compared results by product, country and segment, before examining Enterprise's cost and discount structure.

**Key findings**

- **Overall performance:** **$118.73M sales** and **$16.89M profit** — a **14.23% margin**.
- **Customer segments:** Government contributes **$11.39M profit** (**67.41%** of total). Enterprise records a **$614,546 loss**, with all **58 loss-making observations** in that segment.
- **Countries and products:** The US has the lowest country margin (**11.97%**). Paseo produces **$4.80M product profit**; Amarilla has the highest product margin (**15.86%**).
- **Enterprise economics:** COGS equal **96% of gross sales**, leaving **4% before discounts**. Every loss-making Enterprise record exceeds that discount threshold.
- **Scenario analysis:** A **4% Enterprise discount cap** gives approximately **+$162,776 modelled profit** *if gross sales and COGS remain unchanged*.

**Business implication.** Enterprise's narrow pre-discount margin warrants a focused pricing and cost review. The scenario is an accounting sensitivity test, **not** a forecast of sales volume, customer response or realised profit.

**Explore:** [Dashboards (HTML)](https://bi-portfolio-dashboard-previews.vercel.app/sales-and-profitability.html) · [Power BI project](03-sales-profitability/Sales_Profitability.pbip) · [Report (PDF)](03-sales-profitability/reports/Sales_Profitability_Analysis_Report_Checkpoint2_Draft.pdf) · [Screenshot walkthrough](03-sales-profitability/DASHBOARD_WALKTHROUGH.md)

## Explore the work

- **Dashboards (HTML):** Browser-based versions for exploring each complete dashboard set. These are independent implementations, not embedded Power BI reports.
- **Power BI project:** The editable `.pbip` and its accompanying report and semantic-model folders. [Download the repository](https://github.com/NiknaxTheGreek/power-bi-portfolio/archive/refs/heads/main.zip) and follow the [setup guide](SETUP.md).
- **Report (PDF):** The business analysis, supporting calculations and recommendations.
- **Screenshot walkthrough:** Original Power BI Desktop dashboard images embedded alongside explanations of selected filter states.

For technical detail, see [metric definitions](docs/METRICS_AND_ASSUMPTIONS.md), [data provenance](docs/DATA_PROVENANCE.md) and [validation checks](VALIDATION.md).
