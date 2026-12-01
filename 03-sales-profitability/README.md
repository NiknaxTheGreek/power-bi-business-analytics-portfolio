# Sales & Profitability | Margin and Commercial Decisions

## Business question

**How does profitability vary across products, countries and customer segments, and what role do sales, costs and discounts play in determining financial performance?**

## Dataset: what we can investigate

The **Microsoft Financial Sample** contains **700 monthly-dated observations** from September 2013 to December 2014. It covers six products, five countries and five customer segments.

| Fields | What they allow us to investigate |
|---|---|
| `Segment`, `Country`, `Product`, `Discount Band` | Where revenue, profit and discounts are concentrated |
| `Units Sold`, `Sale Price`, `Manufacturing Price` | Quantity and price context for commercial comparisons |
| `Gross Sales`, `Discounts`, `Sales` | The difference between gross and realised sales |
| `COGS`, `Profit` | How costs and discounts relate to reported profit and margin |
| `Date`, month and year | Monthly performance and comparable time periods |

The source is a teaching sample, not verified customer transactions or a commissioned financial audit. Profit excludes operating costs beyond COGS.

## Method: how the evidence was found

I used Power Query and DAX with a date table to calculate sales, profit, weighted margins and discount rates by segment, country, product and month.

**Net sales = gross sales − discounts. Profit = net sales − COGS.**

**Weighted profit margin = total profit ÷ total sales.**

The analytical report independently reconciles these identities on all **700 observations**. It then examines loss-making records by segment and discount band.

## Findings: what answers the question

**Overall and segment performance.** The sample has **$118.73M sales** and **$16.89M reported profit**, a **14.23% margin**. Government contributes **$11.39M (67.41%)** of total profit. Enterprise records **−$614,545.63** and a **−3.13% margin**. All **58 loss-making observations** belong to Enterprise.

**Geography and products.** The United States has the highest country sales (**$25.03M**) but the lowest margin (**11.97%**). Paseo generates the most product profit (**$4.80M**), while Amarilla has the highest product margin (**15.86%**). Volume and margin efficiency therefore tell different stories.

**Enterprise accounting mechanism.** In every one of its **100 observations**, **COGS = 96% of gross sales**. This leaves **4% before discounts**. All 58 loss-making observations carry discounts above 4% of gross sales. This arithmetically explains the negative reported profits in this source.

**Scenario—not forecast.** Under fixed gross sales and COGS, limiting each Enterprise discount to **4% of gross sales** changes modelled Enterprise profit to approximately **+$162,776**, an arithmetic improvement of about **$777,321**. The result does **not** predict customer response, demand, retention or realised business profit.

## Decision and measurement

**First:** Verify the 96% Enterprise COGS relationship and how cost scales with volume.

**Next:** Assess an Enterprise-specific discount-cap pilot. Monitor sales volume, margin, contract compliance and retention. Do not apply a blanket policy across other segments.

**Then:** Use country-by-segment and product-by-segment scorecards to investigate US margin and weaker product–segment combinations.

## Dashboards, report and source

The native Power BI case study contains **Executive Sales Overview** and **Profitability Analysis**, with a date table and DAX time-intelligence measures. Selecting a single Year–Month enables meaningful MoM/YoY measures. [Original screenshots and selected states](screenshots/) remain available together; the HTML dashboards are a separate browser implementation.

**[Explore the complete HTML dashboard set](https://bi-portfolio-dashboard-previews.vercel.app/sales-and-profitability.html)** · [Editable Power BI project](Sales_Profitability.pbip) · [Analytical PDF](reports/Sales_Profitability_Analysis_Report_Checkpoint2_Draft.pdf) · [Source workbook](data/Financial%20Sample.xlsx) · [Source notes](data/README.md)

The PDF is a Checkpoint 2 analytical draft. The fixed-volume discount scenario cannot capture churn, negotiations, competition or operating costs. See [metric definitions](../docs/METRICS_AND_ASSUMPTIONS.md), [setup](../SETUP.md) and [validation](../VALIDATION.md).

[Back to the portfolio](../README.md).
