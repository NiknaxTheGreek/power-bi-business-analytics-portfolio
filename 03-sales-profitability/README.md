# Sales & Profitability | Revenue, Costs & Margin

**Business decision:** Where does revenue translate into profit, and where should management investigate margin pressure?

**[Open both interactive HTML dashboards](https://bi-portfolio-dashboard-previews.vercel.app/sales-and-profitability.html)** · [Native Power BI project](Sales_Profitability.pbip) · [Four-page report](reports/Sales_Profitability_Analysis_Report_Checkpoint2_Draft.pdf) · [Original Power BI screenshots](screenshots/) · [Portfolio home](../README.md)

## The problem

Sales growth can conceal weak profitability. Finance and commercial teams need to compare net sales, cost of goods sold, discounts and product mix in the same view.

The **Microsoft Financial Sample** contains **700 records** spanning **September 2013 to December 2014**. Values are in USD.

## What I built

One Power BI report with two connected pages: **Executive Sales Overview** and **Profitability Analysis**. These track revenue, discounts, COGS, profit and margin by month, product, country and customer segment.

Selecting a segment, product or month changes related measures. The screenshots show **two full dashboards** and **two selection examples**. The independent HTML version provides browser filtering.

## Findings that matter

**Revenue alone masks risk.** The sample has **$118.73M in sales** and **$16.89M in profit**. The overall margin is **14.23%**.

**Enterprise is the priority review segment.** It records **$19.61M in sales** and an aggregate **$614,545.63 loss** (**−3.13% margin**). All **58 loss-making records** occur in this segment. Discount levels, cost structure and product mix need to be evaluated jointly.

**Government provides the main profit contribution.** It records **$11.39M profit**, representing about **67.4% of total profit**.

**Month comparisons require a month.** MoM/YoY growth measures are intentionally blank when **all months** are selected. Selecting **December 2014** allows a like-for-like comparison.

## Recommended decision

Investigate Enterprise pricing and cost economics before testing targeted commercial changes. Do not introduce a company-wide discount cap from descriptive analysis alone.

## Data, measures and limitations

- **Source:** [Microsoft Financial Sample workbook](data/Financial%20Sample.xlsx); see [provenance](data/README.md).
- **Profit:** Net sales − COGS. **Profit margin:** Profit ÷ net sales.
- **Discount rate:** Discounts ÷ gross sales; calculate from sums within the selected context.
- **Limits:** Historical sample, not a live business. Segment differences are observational, not controlled causal effects.
- **Details:** [Metric definitions](../docs/METRICS_AND_ASSUMPTIONS.md) and [validation record](../VALIDATION.md).

**Open the editable project:** Download the **complete** repository, not just the small `.pbip` pointer file. Follow [SETUP.md](../SETUP.md).
