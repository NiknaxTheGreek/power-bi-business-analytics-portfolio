# Power BI Portfolio | Three Business Intelligence Case Studies

**Bank Marketing · Insurance Claims · Sales & Profitability**

Businesses use dashboards to track performance, find problems, and decide what to investigate next.

This portfolio shows that process in three settings. Each project combines data preparation, Power BI modelling, interactive dashboards, and a concise analytical report.

**Inside:** 8 dashboard pages · 3 four-page reports · native, editable Power BI projects

## Explore the projects

| Project | Business question | Headline results |
|---|---|---|
| **[01 · Bank Marketing](01-bank-marketing/README.md)** | Which outreach patterns deserve attention? | 40,000 contact records · 2,896 subscriptions · **7.24% conversion** |
| **[02 · Insurance Claims](02-insurance-claims/README.md)** | Where are claims in the process, and how much has been paid? | 1,543 claims · 751 policies · **87.61% approval among resolved claims** |
| **[03 · Sales & Profitability](03-sales-profitability/README.md)** | Where does revenue translate into profit—or fail to? | **$118.73M sales** · **$16.89M profit** · **14.23% margin** |

Each case follows the same approach: **business question → dashboard evidence → interpretation → recommended action**.

## 01 — Bank Marketing

A marketing team needs to know which contacts convert. It also needs to know whether the underlying data can support that comparison.

![Bank Marketing Campaign Overview](01-bank-marketing/screenshots/01-campaign-overview.png)

Cellular contacts show higher observed conversion than unknown-channel records. But **31.9% of contacts have no recorded channel**. This limits decisions based on the channel ranking.

**[Explore the four dashboards and filter examples](01-bank-marketing/README.md)** · **[Read the four-page report](01-bank-marketing/reports/Bank_Marketing_Analysis_Report_Checkpoint2_Draft.pdf)**

## 02 — Insurance Claims

Claims teams monitor workload and resolution. Finance teams track how claimed amounts move through approval and payment.

![Insurance Claims Executive Overview](02-insurance-claims/screenshots/01-claims-executive-overview.png)

The dashboard separates **claims resolved** from **claims approved**. It also compares claimed, approved, and paid values. That helps avoid treating different measures as if they mean the same thing.

**[Explore both dashboards and filter examples](02-insurance-claims/README.md)** · **[Read the four-page report](02-insurance-claims/reports/Insurance_Claims_Analysis_Report_Checkpoint2_Draft.pdf)**

## 03 — Sales & Profitability

A company can increase sales without improving profit. Management needs to see the cost, discount, and segment patterns behind revenue.

![Sales and Profitability Executive Overview](03-sales-profitability/screenshots/01-executive-sales-overview.png)

The Enterprise segment records an aggregate **$614.5K loss** despite substantial sales. The dashboard helps investigate this result across products, countries, and periods.

**[Explore both dashboards and filter examples](03-sales-profitability/README.md)** · **[Read the four-page report](03-sales-profitability/reports/Sales_Profitability_Analysis_Report_Checkpoint2_Draft.pdf)**

## How the dashboards work

Power BI visuals are connected. When you select a bar, month, plan, or customer group, related cards and charts **filter or cross-highlight** the selected data. The original records do not change.

For example:

- **Bank Marketing:** Select the **45–59** age group. The cards show that group's contact volume and conversion rate.
- **Insurance Claims:** Select a plan or claim status. Related claim counts and financial charts update.
- **Sales & Profitability:** Select **December 2014**. Month-on-month and year-on-year measures show comparisons for that month.

Each project includes screenshots of its baseline dashboards and selected states. You can inspect the interaction examples without Power BI Desktop.

## Open the editable projects

These are genuine **Power BI Project (`.pbip`)** files. Each includes its report and semantic-model definitions. They are not HTML replicas or exported `.pbix` files.

1. Download or clone the repository on a Windows computer with Power BI Desktop.
2. Run `Configure-DataSources.ps1` to point the models to the included source files.
3. Open the relevant `.pbip` file and refresh the data.
4. Select a visual to explore its filtered view. Clear the selection to return to the overview.

See **[SETUP.md](SETUP.md)** for manual source-path instructions.

## Read the results carefully

The case studies are analytical exercises. They do not represent claims of work for a commercial client.

- **Marketing:** Results are based on contact records, not confirmed unique customers. Missing channel values and unknown campaign years limit interpretation. Call duration is measured during or after the call.
- **Insurance:** The data are **synthetic**. Approval and resolution rates have different denominators. The source does not specify a currency. Paid-to-claimed is **not** a profit margin or insurance loss ratio.
- **Sales:** The Microsoft Financial Sample uses USD. Enterprise's loss is a source-data result. It does not prove that discounts alone caused the loss. MoM/YoY values require one selected month.

The reports explain the findings, assumptions, and proposed next steps. See **[VALIDATION.md](VALIDATION.md)** for checks performed and the remaining Power BI Desktop verification.

## Repository structure

```text
power-bi-portfolio/
├── 01-bank-marketing/
│   ├── MarketingContacts.pbip
│   ├── MarketingContacts.Report/
│   ├── MarketingContacts.SemanticModel/
│   └── data/ · screenshots/ · reports/ · README.md
├── 02-insurance-claims/
│   ├── Insurance_Pets.pbip
│   ├── Insurance_Pets.Report/
│   ├── Insurance_Pets.SemanticModel/
│   └── data/ · screenshots/ · reports/ · README.md
├── 03-sales-profitability/
│   ├── Sales_Profitability.pbip
│   ├── Sales_Profitability.Report/
│   ├── Sales_Profitability.SemanticModel/
│   └── data/ · screenshots/ · reports/ · README.md
├── Configure-DataSources.ps1
├── SETUP.md
├── VALIDATION.md
└── README.md
```

**Author:** Nicholas Perikli · **Portfolio:** December 2026
