# Power BI Portfolio

**Three business intelligence case studies. Eight dashboard pages. Three analytical reports.**

I use Power BI, Power Query and DAX to turn raw data into clear business questions, measurable findings and practical recommendations. This portfolio covers three different business functions: marketing, insurance operations and financial performance.

Each case includes an **interactive HTML dashboard set**, the **original editable Power BI project**, and a **four-page analytical report**.

---

## 01 · Bank Marketing

**Business problem.** Which customer segments and contact strategies are associated with term-deposit subscriptions? Can we trust the channel data before acting on the results?

The historical dataset contains **40,000 contact records** and **2,896 subscriptions**. The observed conversion rate is **7.24%**. Cellular contacts perform better in aggregate, but **31.9% of channels are unclassified**. This is a material data-quality concern.

The four dashboards cover the overall campaign, customer segmentation, contact frequency and call duration. They support investigation, not causal claims.

**[Open all four interactive HTML dashboards](https://bi-portfolio-dashboard-previews.vercel.app/term-deposit-marketing.html)** · [Power BI project (.pbip)](01-bank-marketing/MarketingContacts.pbip) · [Analysis report (PDF)](01-bank-marketing/reports/Bank_Marketing_Analysis_Report_Checkpoint2_Draft.pdf) · [Project details](01-bank-marketing/README.md)

---

## 02 · Insurance Claims

**Business problem.** Where are claims in the processing pipeline? How do requested, approved and paid amounts compare?

The synthetic dataset contains **1,543 claims** and **751 policies**. **80.04%** of claims are resolved. Among resolved claims, **87.61%** are approved or paid. These measures use different denominators.

The two dashboards track operational workload and financial progression. Selecting a plan or claim type updates the corresponding view.

**[Open both interactive HTML dashboards](https://bi-portfolio-dashboard-previews.vercel.app/insurance-claims-operations.html)** · [Power BI project (.pbip)](02-insurance-claims/Insurance_Pets.pbip) · [Analysis report (PDF)](02-insurance-claims/reports/Insurance_Claims_Analysis_Report_Checkpoint2_Draft.pdf) · [Project details](02-insurance-claims/README.md)

---

## 03 · Sales & Profitability

**Business problem.** Which segments generate sustainable profit? Where do costs, discounts and product mix require investigation?

The Microsoft Financial Sample records **$118.73M in sales** and **$16.89M in profit**, a **14.23% margin**. Enterprise records an aggregate loss of approximately **$614.5K**. Its loss needs a closer look at costs and mix before any pricing decision.

The two dashboards compare overall sales performance and profitability. Month, product and segment selections let reviewers examine different slices of the data.

**[Open both interactive HTML dashboards](https://bi-portfolio-dashboard-previews.vercel.app/sales-and-profitability.html)** · [Power BI project (.pbip)](03-sales-profitability/Sales_Profitability.pbip) · [Analysis report (PDF)](03-sales-profitability/reports/Sales_Profitability_Analysis_Report_Checkpoint2_Draft.pdf) · [Project details](03-sales-profitability/README.md)

---

## How to review this portfolio

**Browser:** Start with the [combined HTML dashboard landing page](https://bi-portfolio-dashboard-previews.vercel.app/). The HTML dashboards are independent, data-driven reproductions. They are **not live embedded Power BI reports**.

**Power BI Desktop:** Open the native `.pbip` projects to inspect their original report pages, data models and filter interactions. Follow [SETUP.md](SETUP.md) to configure local data paths.

**Reports:** Read the four-page PDFs for the business question, evidence, limitations and recommended next steps. These are labelled Checkpoint 2 analytical drafts.

**Screenshots:** Original Power BI screenshots and selected-filter examples remain inside the individual project folders. They are not substituted for the HTML implementations.

**Validation:** Review [VALIDATION.md](VALIDATION.md) for control totals and remaining independent Desktop checks.

These are portfolio case studies. The insurance dataset is synthetic. The other sources are historical or published samples. Results should not be interpreted as performance claims for a real client.

**Nicholas Perikli · December 2026**
