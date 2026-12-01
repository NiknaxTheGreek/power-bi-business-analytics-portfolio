# Power BI Portfolio

**Three business intelligence case studies | Eight dashboard pages | Three analytical reports**

Businesses use data to monitor operations, measure performance and make better decisions. This portfolio demonstrates that process across marketing, insurance and sales.

Each project includes a set of Power BI dashboards, an independent HTML implementation, source data and a four-page business analysis report.

## 01 — Bank Marketing

**Business question:** Which contact channels and customer groups show higher term-deposit conversion? How reliable is the data behind those comparisons?

Across **40,000 contact records**, the observed subscription rate is **7.24%**. Channel, demographic, contact-frequency and call-duration analyses reveal important differences. However, **31.9% of contact channels are unknown**. This makes data quality a priority before changing marketing strategy.

The **four-page dashboard set** covers Campaign Overview, Customer Segmentation, Campaign Analysis and Call Duration Analysis. Selecting a segment changes the related KPI context.

**Explore:** [HTML dashboard set (source)](web/marketing.html) · [Power BI project (.pbip)](01-bank-marketing/MarketingContacts.pbip) · [Analytical report (PDF)](01-bank-marketing/reports/Bank_Marketing_Analysis_Report_Checkpoint2_Draft.pdf) · [Full case study](01-bank-marketing/README.md)

## 02 — Insurance Claims

**Business question:** How are claims progressing through the process? How do claimed, approved and paid amounts compare?

This synthetic dataset contains **1,543 claims** across **751 policies**. The dashboards distinguish claim resolution from approval. They also track financial progression. **87.61% of resolved claims have approved or paid outcomes.**

The **two-page dashboard set** covers Claims Executive Overview and Financial Analysis. Selecting a plan, status or claim type updates the related analysis.

**Explore:** [HTML dashboard set (source)](web/insurance.html) · [Power BI project (.pbip)](02-insurance-claims/Insurance_Pets.pbip) · [Analytical report (PDF)](02-insurance-claims/reports/Insurance_Claims_Analysis_Report_Checkpoint2_Draft.pdf) · [Full case study](02-insurance-claims/README.md)

## 03 — Sales & Profitability

**Business question:** Which segments generate sustainable profit, and where do revenue, costs and discounts weaken margins?

The Microsoft Financial Sample records **$118.73M in sales** and **$16.89M in profit**. The overall margin is **14.23%**. Enterprise records an aggregate **$614.5K loss**, despite substantial sales. This warrants a closer look at cost, product mix and pricing.

The **two-page dashboard set** covers Executive Sales Overview and Profitability Analysis. Selecting a month or segment changes the comparison context.

**Explore:** [HTML dashboard set (source)](web/sales.html) · [Power BI project (.pbip)](03-sales-profitability/Sales_Profitability.pbip) · [Analytical report (PDF)](03-sales-profitability/reports/Sales_Profitability_Analysis_Report_Checkpoint2_Draft.pdf) · [Full case study](03-sales-profitability/README.md)

## Dashboard formats

**Power BI (.pbip):** The original, editable project files. They contain the report and semantic-model definitions. Open them in Power BI Desktop.

**HTML:** Separate, data-driven browser implementations. The HTML files exist in this repository. GitHub's file viewer shows their *source*. Public, running HTML links require the repository's GitHub Pages site to be enabled. The browser versions are not embedded Power BI reports.

**Screenshots:** Original Power BI report canvases and captured filter-selection examples. These are provided inside each project's [screenshots directory](01-bank-marketing/screenshots) and other case folders, rather than displayed individually in this overview.

**Reports:** Three four-page analytical PDFs. They present evidence, business interpretations, limitations and recommendations.

See [setup instructions](SETUP.md) and [validation notes](VALIDATION.md) for source paths, KPI checks and pending Power BI Desktop refresh verification.

**Author:** Nicholas Perikli · **December 2026**
