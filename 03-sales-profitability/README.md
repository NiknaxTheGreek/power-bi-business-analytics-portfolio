# 03 — Sales & Profitability

**[Open the complete 2-page HTML dashboard set](https://bi-portfolio-dashboard-previews.vercel.app/sales-and-profitability.html)** · [Original Power BI project (.pbip)](Sales_Profitability.pbip)

*The HTML dashboard is an independent browser reproduction. The Power BI project contains the native report.*


**Business question:** Where do sales generate profit, and where do costs or discounts put margins under pressure?

Management cannot judge performance from revenue alone. It needs to compare sales with costs, discounts, and profit across products, countries, and customer segments.

This case uses the **Microsoft Financial Sample**. It contains **$118.73M in sales** and **$16.89M in profit**. The overall profit margin is **14.23%**.

[Read the four-page analytical report](reports/Sales_Profitability_Analysis_Report_Checkpoint2_Draft.pdf) · [Back to the portfolio](../README.md)

## What the dashboards show

### Page 1 — Executive Sales Overview

**How is the business performing?** KPI cards show sales, gross sales, units, discounts, COGS, profit, and margin.

Monthly charts compare revenue with costs. Product, country, and segment charts show where performance is concentrated.

![Executive Sales Overview](screenshots/01-executive-sales-overview.png)

**Try a selection.** Select a country, product, or period. Related charts and measures reflect that view.

![Executive Sales Overview — selected period](screenshots/01-executive-sales-overview-selection.png)

Revenue is not the same as profitability. Sales can rise while higher costs or discounts reduce the value retained.

### Page 2 — Profitability Analysis

**Which segments make or lose money?** The page compares profit and margin by segment, country, and product. It also shows discount bands, COGS share, and loss-making records.

**Enterprise records an aggregate loss of about $614.5K**, with a **−3.13% margin**. All **58 loss-making rows** are in Enterprise.

**Government contributes about $11.39M in profit**, at a **21.69% margin**. The difference deserves closer review of cost, discount, and product mix.

![Profitability Analysis — all months](screenshots/02-profitability-analysis-all-months.png)

### Why some growth cards show `--`

Month-on-month and year-on-year comparisons need **one selected Year-Month**. With all months selected, the measures deliberately remain blank.

Select **December 2014** to see a valid example. The captured view shows **122.85% MoM sales growth**, **235.06% MoM profit growth**, and **123.51% YoY sales growth**.

![Profitability Analysis — December 2014 selected](screenshots/02-profitability-analysis-dec-2014.png)

## What the evidence means

**For finance:** Track profit margin alongside sales and COGS. This shows whether revenue growth translates into stronger financial performance.

**For commercial teams:** Compare segments, products, countries, and discount levels. These patterns help decide which deals or pricing practices deserve investigation.

**For management:** Review Enterprise before making broad discount changes. The data show a loss, but do not prove that discounts alone caused it.

## How interaction works

Click a country, segment, product, or month to filter or cross-highlight linked visuals. KPI values are recalculated for that selection.

The source workbook does not change. Clear selections to return to full-period results.

## Measures and data

**Profit margin = profit ÷ sales.** **Discount rate = discounts ÷ gross sales.** Both use the totals for the selected filter context.

The source covers **September 2013 to December 2014**. Values are in **USD**. This is a sample dataset, not a live company's reported results.

## Project files

- **[Power BI project](Sales_Profitability.pbip)** — native report and model, with `Sales_Profitability.Report/` and `Sales_Profitability.SemanticModel/`.
- **[Financial Sample workbook](data/Financial%20Sample.xlsx)** — the reporting source.
- **[Analysis report](reports/Sales_Profitability_Analysis_Report_Checkpoint2_Draft.pdf)** — four-page Checkpoint 2 draft, pending final Desktop reconciliation.
- **`screenshots/`** — dashboard pages and selected-period examples.

See [setup instructions](../SETUP.md) and [validation notes](../VALIDATION.md).
