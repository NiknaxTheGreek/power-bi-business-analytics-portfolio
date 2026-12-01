# Power BI Portfolio — Business Intelligence Case Studies

**Three business case studies | 8 interactive Power BI report pages | 3 analytical PDF reports**

This portfolio demonstrates an end-to-end BI approach: transform source data, define auditable KPIs, explore business performance interactively, and communicate findings and decisions. It covers **bank marketing**, **insurance claims operations**, and **sales profitability**. Created by Nicholas Perikli.

## Case studies

| Project | Business question | Verified headline metrics | Main BI skills |
|---|---|---|---|
| **[01 — Bank Marketing](01-bank-marketing/README.md)** | Which customers, channels and outreach conditions are associated with term-deposit subscriptions? | **40,000** contact records; **2,896** subscriptions; **7.24%** conversion | Power Query, DAX, customer segmentation, channel completeness and conversion analysis |
| **[02 — Insurance Claims](02-insurance-claims/README.md)** | How do claims progress through operational statuses, and how do claimed, approved and paid amounts compare? | **1,543** claims; **751** policies; **87.61%** approval among resolved outcomes | Data modelling, claim-status KPIs, operational monitoring and financial reconciliation |
| **[03 — Sales & Profitability](03-sales-profitability/README.md)** | Which products, geographies and segments generate sustainable profit? | **$118.73M** sales; **$16.89M** profit; **14.23%** margin | DAX time intelligence, margin analysis, cost and discount analysis, segment comparisons |

### What the Power BI interactions demonstrate

In a functioning report, clicking a bar, age category, plan or month **filters or cross-highlights related visuals** and recalculates measures for that context. This makes it possible to investigate *where* changes occur without changing the underlying data. The offline publication package includes genuine report-canvas screenshots of every page and selected-filter examples.

**Examples:**
- Bank Marketing: selecting an age group changes the contact and conversion KPIs, with linked occupation and loan breakdowns.
- Insurance: selecting a plan or status changes claim counts and financial comparisons, subject to each visual's filter/highlight settings.
- Sales: selecting a single `Year-Month` enables valid MoM/YoY comparison measures; those measures are intentionally blank when no one comparison month is selected.

## Key findings and cautions

**Bank Marketing.** Cellular records convert at 8.96%, but **31.9%** of channel values are unknown, disproportionately in May–June. More repeat contacts correlate with lower conversion; this does not establish causation. Call duration is observed only during/after contact, so it is descriptive rather than a pre-call targeting feature.

**Insurance Claims.** The source is **synthetic**. There are **1,235 resolved** claims (80.04% of 1,543) and **1,082 approved or paid** (87.61% of resolved). The 36.50% paid/claimed amount ratio is **not** an insurance loss ratio or profit margin. Source currency is undocumented. A small number of future-dated synthetic claims occur in December 2026.

**Sales & Profitability.** The Enterprise segment shows approximately **$614.5K** of aggregate losses, a **−3.13%** profit margin; all 58 loss-making records are in Enterprise. Discounts, cost mix and product mix require joint interpretation. Correlation is not proof that a blanket discount reduction would improve results.

## What the completed package contains

The complete, prepared portfolio package contains these project directories and their respective native Power BI files, screenshots and business reports:

```text
power-bi-portfolio/
├── 01-bank-marketing/
│   ├── MarketingContacts.pbip
│   ├── MarketingContacts.Report/
│   ├── MarketingContacts.SemanticModel/
│   ├── data/  screenshots/  reports/
│   └── README.md
├── 02-insurance-claims/
│   ├── Insurance_Pets.pbip
│   ├── Insurance_Pets.Report/
│   ├── Insurance_Pets.SemanticModel/
│   ├── data/  screenshots/  reports/
│   └── README.md
├── 03-sales-profitability/
│   ├── Sales_Profitability.pbip
│   ├── Sales_Profitability.Report/
│   ├── Sales_Profitability.SemanticModel/
│   ├── data/  screenshots/  reports/
│   └── README.md
├── Configure-DataSources.ps1
├── SETUP.md
└── VALIDATION.md
```

**Publication status:** This GitHub README and project documentation are being added first. The Power BI project folders, PDF files, and PNG screenshots are prepared as a separate ZIP and **must still be pushed** to this repository. Until that upload, the files shown in the layout above should not be considered live GitHub assets. The ZIP is provided in the accompanying ChatGPT conversation.

## How to open the native reports

The prepared package provides three **Power BI Project (`.pbip`)** files, not simulated dashboards. With Power BI Desktop on Windows, extract the package, run its `Configure-DataSources.ps1` to point each model to its local source data, then open a `.pbip` file and Refresh. See [SETUP.md](SETUP.md) after uploading the full package.

> The native `.pbix` single-file exports have **not** been supplied in the recovered publication package. The included `.pbip` projects preserve the report and model definitions; optional `.pbix` copies can be saved from Power BI Desktop after opening.

## Data provenance and interpretation

The sales workbook is Microsoft's public Power BI Financial Sample; the bank marketing dataset is an adapted historical contact-level source associated with the Bank Marketing dataset; insurance claims are synthetic. No real commercial client relationship is claimed. Full details, limitations, KPI definitions, report screenshots and supporting analytical reports belong in the case-study folders.

**Portfolio assembled:** December 2026 | **Author:** Nicholas Perikli
