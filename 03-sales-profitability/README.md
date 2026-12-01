# Sales & Profitability

## Business purpose

This case looks beyond sales volume to the economics behind it. Decision-makers need to see whether revenue converts into profit, how discounts and cost of goods sold affect margins, and where performance differs by month, country, product, or customer segment. The report provides an executive trend view and a deeper profitability diagnostic.

Across the full sample, sales are approximately **$118.73M**, gross sales **$127.93M**, discounts **$9.21M**, COGS **$101.83M**, and profit **$16.89M**. Profit margin is profit divided by sales (**14.23%**); discount rate is discounts divided by gross sales (**7.20%**). These definitions keep related measures comparable.

## Report pages

### 1. Executive Sales Overview

Headline cards show sales, gross sales, units sold, profit, discounts, profit margin, discount rate, and COGS. Date and month controls support period review. Monthly trend visuals place gross sales, net sales, and COGS together, then show profit margin alongside discount rate, units sold, and discounts versus profit. The design makes it easier to spot whether rising sales are accompanied by proportionate costs, heavier discounts, or weaker margin.

The country and segment comparisons show where sales are concentrated; the product and country profit views show whether sales scale and profit contribution tell the same story. The captured date/point selection changes the report context and exposes a month tooltip. Clear the selection to restore full-period totals.

![Executive Sales Overview](screenshots/01-executive-sales-overview.png)

![Executive Sales Overview date and point selection example](screenshots/01-executive-sales-overview-selection.png)

### 2. Profitability Analysis

This page adds COGS as a share of sales, year-to-date sales and profit, loss-making record count/rate, and segment-level sales, profit, margin, and discount rate. Country and product profit bars show where profit is earned; the discount-band chart helps investigate the relationship between discount levels and margin.

The full-period segment table highlights **Enterprise** as a loss-making segment (about **−$614.5K**, **−3.13% margin**) while **Government** contributes about **$11.39M** profit at a **21.69% margin**. These are investigation leads for pricing, cost, and deal-mix review; segment summaries alone do not prove that discounting caused a loss.

### Why the monthly growth cards may show `--`

The month-over-month sales/profit and year-over-year sales measures are defined for one selected `Year-Month`. With `All` selected there is no single comparison month, so the measures intentionally return blank rather than display an invalid aggregate growth rate. Select one month to compare it with the preceding month and the same month one year earlier. In the captured **2014-12** selection, the cards show **122.85% MoM sales growth**, **235.06% MoM profit growth**, and **123.51% YoY sales growth**. The rest of the page is then evaluated in that selected-month context.

![Profitability Analysis with all months selected](screenshots/02-profitability-analysis-all-months.png)

![Profitability Analysis with December 2014 selected](screenshots/02-profitability-analysis-dec-2014.png)

## Interactions

Selecting a month, segment, country, or product updates the relevant filter context and can cross-filter or highlight related visuals. KPI values change because they are recalculated for the selected slice; the source workbook remains unchanged. For valid comparisons, use the same period and check both the selected value and the baseline. Full-period KPIs and single-month KPIs answer different questions.

## Files

- `Sales_Profitability.pbip` — Power BI project entry point.
- `Sales_Profitability.Report/` and `Sales_Profitability.SemanticModel/` — native report and model definitions; keep them beside the `.pbip` file.
- `data/Financial Sample.xlsx` — Microsoft Financial Sample source workbook supplied with the project.
- `screenshots/` — two dashboard pages plus captured date/month interaction states, cropped to the report canvas.

For setup, dataset cautions, and portfolio-wide interpretation, see the [portfolio README](../README.md).


## Analytical report

[Read the four-page data analyst report (PDF)](reports/Sales_Profitability_Analysis_Report_Checkpoint2_Draft.pdf). This is the reviewed Checkpoint 2 analytical draft; it is included as-is pending final Power BI reconciliation.
