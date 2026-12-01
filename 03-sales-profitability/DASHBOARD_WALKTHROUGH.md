# Sales & Profitability | Power BI Dashboard Walkthrough

These screenshots come from the **native Power BI Desktop report**. The pages follow a financial question: how much did the business sell, and how much profit did it retain after discounts and cost of goods sold?

[Business case and findings](README.md) · [Interactive HTML dashboard set](https://bi-portfolio-dashboard-previews.vercel.app/sales-and-profitability.html) · [Analytical PDF](reports/Sales_Profitability_Analysis_Report_Checkpoint2_Draft.pdf)

## Executive Sales Overview — distinguish revenue from profit

The overview brings together sales, gross sales, discounts, COGS, units and profit. Month, country, product and customer-segment charts give an overall picture before drilling into individual sources of margin pressure.

![Original Power BI Executive Sales Overview, baseline](screenshots/01-executive-sales-overview.png)

**Selection in action.** Selecting a category or period updates related cards and charts. This screenshot records a selected view so the reviewer can compare the full dataset with a narrower slice.

![Original Power BI Executive Sales Overview, selected context](screenshots/01-executive-sales-overview-selection.png)

## Profitability Analysis — find where sales lose value

The second page compares profit, profit margin, discount bands and loss-making records across business dimensions. The report's key finding is that **Enterprise loses approximately $614.5K** despite significant sales. It has a **4% pre-discount margin** because COGS equal 96% of gross sales. That leaves little room for discounting without a recorded loss.

![Original Power BI Profitability Analysis, all months selected](screenshots/02-profitability-analysis-all-months.png)

**Selection in action.** The native **Year–Month** slicer is set to **December 2014**. This enables the month's comparison cards: **122.85% month-on-month sales growth**, **235.06% month-on-month profit growth** and **123.51% year-on-year sales growth** in the captured state.

![Original Power BI Profitability Analysis, December 2014 selected](screenshots/02-profitability-analysis-dec-2014.png)

With **all months** selected, those growth cards are intentionally blank. A single month is needed to define an unambiguous comparison. The prior-profit denominator convention and any partial-month filters should be checked before making financial claims.

## What the business could test

The analytical report models a **4% Enterprise discount cap** under fixed gross sales and COGS. It is a sensitivity exercise, **not** an estimate of realised profit or customer retention. A pricing pilot would need evidence on demand, contracts and changes in cost.

To reproduce the native interactions, open the [Power BI project](Sales_Profitability.pbip) with its Report and SemanticModel folders. The [analytical PDF](reports/Sales_Profitability_Analysis_Report_Checkpoint2_Draft.pdf) documents the accounting evidence and scenario assumptions.
