# Sales & Profitability | Why Revenue Is Not the Whole Story

## The business question

**How does profitability vary across products, countries and customer segments, and what role do sales, costs and discounts play in determining financial performance?**

Strong sales can conceal weak margins. To understand performance, we need to see not only what customers bought, but what the company retained after discounts and costs.

## The dataset and what it makes possible

The **Microsoft Financial Sample** contains **700 observations** dated September 2013–December 2014. Its commercial and financial fields support several linked questions:

| Data available | Business analysis enabled |
|---|---|
| `Segment`, `Country`, `Product`, `Discount Band` | Compare margins across customer groups, markets and products |
| `Units Sold`, `Sale Price`, `Manufacturing Price` | Examine quantities and pricing |
| `Gross Sales`, `Discounts`, `Sales` | Reconcile gross and net sales |
| `COGS`, `Profit` | Identify margin pressure and loss-making records |
| `Date`, `Month Number`, `Year` | Compare financial performance across months |

These are **sample records**, not a real client's accounts. The reported profit is sales minus COGS; it does not include all operating expenses.

I used Power Query, a date table and DAX to calculate **net sales = gross sales − discounts**, **profit = net sales − COGS** and **weighted margin = total profit ÷ total sales**. I then compared margins by segment, country, product and month.

## What emerged from the analysis

**The headline business is profitable, but not every segment is.** Total sales are **$118.73M** and reported profit **$16.89M**, a **14.23% margin**. Government contributes **$11.39M** in profit. Enterprise records an aggregate **$614,545.63 loss**. All **58 loss-making observations** fall in Enterprise.

**Enterprise has very little room for discounts.** Across all **100 Enterprise observations**, COGS equal **96% of gross sales**. Only **4% remains before discounts**. Every loss-making Enterprise observation has a discount above that threshold. This accounts for the recorded loss mathematically.

**The proposed improvement is a scenario, not a forecast.** A **4% Enterprise-only discount cap**, keeping gross sales and COGS fixed, produces approximately **+$162,776 modelled profit** instead of the recorded loss. Customers might buy less under a different discount policy. The scenario cannot quantify that response.

Country and product comparisons reinforce why aggregate revenue is insufficient. The US leads sales but has the lowest country margin (**11.97%**). Paseo has the most product profit (**$4.80M**), while Amarilla has the highest product margin (**15.86%**).

## What should commercial management do?

First verify the Enterprise cost relationship. Then evaluate a targeted discount policy, checking sales volume, contract obligations, customer retention and realised margin. Do not apply Enterprise's 4% threshold to other segments automatically.

## See the dashboards explain the findings

The native report moves from **Executive Sales Overview** to **Profitability Analysis**. Selecting a product, segment or single month changes the relevant view. A specific Year–Month selection enables comparable MoM and YoY cards.

**[View the illustrated Power BI walkthrough](DASHBOARD_WALKTHROUGH.md)** — native Power BI dashboard screenshots are embedded beside explanations of baseline and selected states.

[Explore both HTML dashboards](https://bi-portfolio-dashboard-previews.vercel.app/sales-and-profitability.html) · [Native Power BI project](Sales_Profitability.pbip) · [Four-page analytical PDF](reports/Sales_Profitability_Analysis_Report_Checkpoint2_Draft.pdf) · [Source workbook](data/Financial%20Sample.xlsx)

The HTML dashboard is a separate implementation. The PDF is a Checkpoint 2 draft. See [source information](data/README.md), [metric definitions](../docs/METRICS_AND_ASSUMPTIONS.md), [setup](../SETUP.md) and [validation](../VALIDATION.md).

[Back to the portfolio](../README.md)
