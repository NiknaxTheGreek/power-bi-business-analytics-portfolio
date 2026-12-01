# Power BI Portfolio | Business Intelligence Case Studies

**Three end-to-end business intelligence projects · eight Power BI report pages · three analytical reports**

This portfolio demonstrates how Power BI, Power Query, DAX, and business interpretation transform operational data into **clear decisions**, not just attractive charts. It contains three distinct case studies: bank marketing conversion, insurance claims operations, and financial sales/profitability.

> **How to review:** Start with the dashboard previews below, read each project's 4-page decision-focused analytical report, then open the native Power BI project (`.pbip`) in Power BI Desktop to test filtering and drill-down interactions. Results are historical or synthetic case studies, not performance claims about a real client.

## At a glance

| Case study | Core business decision | Headline evidence | Skills demonstrated |
|---|---|---|---|
| **[01 · Bank Marketing](01-bank-marketing/README.md)** | Which contact and customer segments merit investigation before changing outreach? | **40,000** contact records · **2,896** subscriptions · **7.24%** conversion | Power Query groupings, DAX KPIs, segmentation, rates versus volumes, channel/data-quality analysis |
| **[02 · Insurance Claims](02-insurance-claims/README.md)** | Where are claims in the lifecycle, and what is the financial progression from claimed to paid? | **1,543** claims · **751** policies · **87.61%** approval among resolved-status claims | Relationships, status classification, claims funnels, operational and financial reconciliation |
| **[03 · Sales & Profitability](03-sales-profitability/README.md)** | Which products, countries and segments generate revenue without sustainable margin? | **$118.73M** sales · **$16.89M** profit · **14.23%** margin | Date model, DAX time comparisons, profit/margin logic, discount and segment analysis |

## Dashboard previews and interaction examples

Each Power BI page is captured as an actual report-canvas screenshot. The individual case study READMEs show **every page and a selected-filter example** demonstrating interactive KPI and visual changes.

### Bank Marketing — Campaign Overview

![Bank Marketing Campaign Overview](01-bank-marketing/screenshots/01-campaign-overview.png)

**Read:** [Business report (PDF)](01-bank-marketing/reports/Bank_Marketing_Analysis_Report_Checkpoint2_Draft.pdf) · [All four pages and filter demonstrations](01-bank-marketing/README.md)

### Insurance Claims — Claims Executive Overview

![Insurance Claims Executive Overview](02-insurance-claims/screenshots/01-claims-executive-overview.png)

**Read:** [Business report (PDF)](02-insurance-claims/reports/Insurance_Claims_Analysis_Report_Checkpoint2_Draft.pdf) · [Both pages and filter demonstrations](02-insurance-claims/README.md)

### Sales & Profitability — Executive Sales Overview

![Sales and Profitability Executive Overview](03-sales-profitability/screenshots/01-executive-sales-overview.png)

**Read:** [Business report (PDF)](03-sales-profitability/reports/Sales_Profitability_Analysis_Report_Checkpoint2_Draft.pdf) · [Both pages and filter demonstrations](03-sales-profitability/README.md)

## What interaction demonstrates

Power BI visuals share a **filter context**. For example, selecting an age band in Bank Marketing changes the conversion and contact KPIs for that segment; selecting an insurance plan changes claim-status and financial distributions; and selecting December 2014 in Sales enables meaningful month-on-month and year-on-year comparisons. A selection **filters or highlights existing data**; it does not alter source records. Each case includes screenshots of the filtered state so reviewers without Power BI can still see the behaviour.

## Open and explore the real Power BI projects

The repository includes **native Power BI Project (`.pbip`) files** and their corresponding `.Report` and `.SemanticModel` folders. They are not HTML imitations and are not `.pbix` binaries.

1. Download/clone this repository on Windows with a recent version of **Power BI Desktop**.
2. Run `Configure-DataSources.ps1` in PowerShell to update the project's local data-source paths to your extracted folder. (This changes *local* TMDL source paths only.)
3. Open `01-bank-marketing/MarketingContacts.pbip`, `02-insurance-claims/Insurance_Pets.pbip`, or `03-sales-profitability/Sales_Profitability.pbip`.
4. Select **Refresh** if needed. Test category selections and clear selections to return to the full-period report.

The data files are inside each case folder's `data/` directory. If Windows restricts PowerShell scripts, you can follow the manual path-update instructions in [SETUP.md](SETUP.md) instead. You can also open the projects in Desktop and **Save As `.pbix`** for a single-file copy; those binaries are not claimed to be included here.

## Important analytical boundaries

- **Bank marketing:** `unknown` contact channel is **31.9%** of records; it should not be discarded. The source lacks a reliable year/unique customer ID. Call duration is a *post-contact* indicator, not a pre-call targeting variable. Group comparisons are observational.
- **Insurance:** A **synthetic** dataset. The resolved-status rate is **1,235/1,543 = 80.04%**; the approval rate **87.61%** uses a different denominator. Paid-to-claimed **36.50%** is a payment-progress ratio, **not an insurance loss ratio or profit margin**. The underlying currency is not documented; any `R` or `$` display in earlier presentation material is an assumption, not source evidence. There are four synthetic December 2026 claims after the 1 December 2026 review date.
- **Sales:** Sales **$118.73M**, reported profit **$16.89M**. Enterprise has an aggregate **$614.5K loss** at **−3.13% margin**; all 58 loss-making rows are in Enterprise. Aggregated discount comparisons do not establish that discounting alone caused the losses. MoM/YoY measures are intentionally blank unless one Year-Month is selected.
- **Source and rights:** Marketing data are derived from publicly available bank-marketing data and circulated in the separate Term Deposit project; the Financial Sample workbook is distributed as a Microsoft Power BI sample. They are attributed in the case-specific data notes and should not be mistaken for proprietary client records. Insurance data are synthetic.

## Repository layout

```
power-bi-portfolio/
├── README.md
├── SETUP.md
├── Configure-DataSources.ps1
├── VALIDATION.md
├── 01-bank-marketing/
│   ├── MarketingContacts.pbip
│   ├── MarketingContacts.Report/
│   ├── MarketingContacts.SemanticModel/
│   ├── data/ · screenshots/ · reports/
│   └── README.md
├── 02-insurance-claims/
│   ├── Insurance_Pets.pbip
│   ├── Insurance_Pets.Report/
│   ├── Insurance_Pets.SemanticModel/
│   ├── data/ · screenshots/ · reports/
│   └── README.md
└── 03-sales-profitability/
    ├── Sales_Profitability.pbip
    ├── Sales_Profitability.Report/
    ├── Sales_Profitability.SemanticModel/
    ├── data/ · screenshots/ · reports/
    └── README.md
```

See [VALIDATION.md](VALIDATION.md) for the scope of completed checks and outstanding local refresh verification. This portfolio is built from supplied PBIP project definitions and genuine Desktop screenshots; it is **not claimed** that Power BI Desktop was launched in this environment.

**Author:** Nicholas Perikli · **Portfolio assembled:** December 2026
