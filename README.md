# Power BI Portfolio

**Three business cases · Eight Power BI dashboard pages · Three analytical reports**

I build business intelligence reports that connect data to decisions. These case studies cover marketing conversion, insurance claims operations and sales profitability.

Each case has a **complete interactive HTML dashboard set**, an **editable Power BI project**, and a **four-page business report**. The dashboard screenshots are grouped in the respective project folders, not repeated here.

## Case studies

### 01 · Term Deposit Marketing

**The question.** Which outreach patterns are linked to subscriptions, and can the channel data support reliable decisions?

The campaign records **40,000 contacts**, **2,896 subscriptions** and **7.24% conversion**. Yet **31.9% of channel values are unknown**. Improving classification is the first recommendation. Contact-frequency and call-duration patterns need controlled evaluation before any policy changes.

**[Explore the four HTML dashboards](https://bi-portfolio-dashboard-previews.vercel.app/term-deposit-marketing.html)** · [Power BI project](01-bank-marketing/MarketingContacts.pbip) · [Business report](01-bank-marketing/reports/Bank_Marketing_Analysis_Report_Checkpoint2_Draft.pdf) · [Case study](01-bank-marketing/README.md)

### 02 · Insurance Claims Operations

**The question.** How are claims progressing, and how do claimed, approved and paid values compare?

This **synthetic** insurance portfolio contains **1,543 claims** and **751 policies**. **80.04%** of claims are resolved. **87.61%** of resolved claims have approved or paid outcomes. The dashboards separate workload tracking from financial progression.

**[Explore the two HTML dashboards](https://bi-portfolio-dashboard-previews.vercel.app/insurance-claims-operations.html)** · [Power BI project](02-insurance-claims/Insurance_Pets.pbip) · [Business report](02-insurance-claims/reports/Insurance_Claims_Analysis_Report_Checkpoint2_Draft.pdf) · [Case study](02-insurance-claims/README.md)

### 03 · Sales & Profitability

**The question.** Which segments generate profit, and where do cost and discount patterns require attention?

Microsoft's Financial Sample records **$118.73M in sales** and **$16.89M in profit**. Margin is **14.23%**. The Enterprise segment records an aggregate **$614.5K loss**. That finding supports a focused commercial review, not an automatic company-wide discount change.

**[Explore the two HTML dashboards](https://bi-portfolio-dashboard-previews.vercel.app/sales-and-profitability.html)** · [Power BI project](03-sales-profitability/Sales_Profitability.pbip) · [Business report](03-sales-profitability/reports/Sales_Profitability_Analysis_Report_Checkpoint2_Draft.pdf) · [Case study](03-sales-profitability/README.md)

## How to explore

**In a browser:** Open a linked HTML dashboard set. Select a bar, category or month to update the displayed analysis. These are independent browser implementations using source-derived data. They are **not embedded Power BI reports**.

**In Power BI Desktop:** [Download the complete repository](https://github.com/NiknaxTheGreek/power-bi-portfolio/archive/refs/heads/main.zip), including each `.pbip` file and its accompanying report/model folders. Follow [setup instructions](SETUP.md). Selecting a visual filters or cross-highlights related measures; it never changes the source data.

**For evidence:** Read the four-page reports and browse each project's original Power BI [screenshot collection](docs/REVIEW_GUIDE.md). The reports are **Checkpoint 2 analytical drafts**. Their limitations and validation status are stated explicitly.

## Method and verification

**Tools:** Power BI Desktop, Power Query, DAX, Power BI Project (`.pbip`/TMDL), Python, CSV and Excel.

The [metric dictionary](docs/METRICS_AND_ASSUMPTIONS.md) defines key measures. [Data provenance](docs/DATA_PROVENANCE.md) explains where the sources come from. The [review guide](docs/REVIEW_GUIDE.md) maps each dashboard to its business question.

An automated [source-data validation script](scripts/validate_portfolio.py) checks control totals, report assets and local documentation links. [Desktop validation notes](VALIDATION.md) distinguish captured evidence from checks that still require Power BI Desktop.

**Author:** Nicholas Perikli · December 2026 · Independent portfolio case studies, not commissioned client work.
