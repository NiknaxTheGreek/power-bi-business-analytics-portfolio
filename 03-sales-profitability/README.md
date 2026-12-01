# Sales & Profitability — Enterprise Discount Economics

**Decision:** Investigate an Enterprise-only discount guardrail. Do not assume that reducing discounts will leave sales volume unchanged.

**[Read the four-page report](reports/Sales_Profitability_Analysis_Report_Checkpoint2_Draft.pdf)** · [Open both HTML dashboards](https://bi-portfolio-dashboard-previews.vercel.app/sales-and-profitability.html) · [Native Power BI project](Sales_Profitability.pbip) · [Power BI screenshots](screenshots/) · [Portfolio home](../README.md)

## The business question

Which segments, products and countries generate profit? Why does Enterprise lose money despite substantial revenue? Which corrective actions deserve commercial testing?

The project uses the **Microsoft Financial Sample**: **700 observations**, September 2013–December 2014, in USD.

## What the report establishes

**Headline performance:** **$118.73M sales**, **$16.89M reported profit** and **14.23% weighted profit margin**. Government contributes **$11.39M**, or **67.41%** of total profit.

**Enterprise is the loss centre:** Enterprise reports **−$614,545.63** in aggregate profit. All **58 loss-making observations** occur in that segment. Its aggregate result is negative across every country and product.

**The accounting explanation:** In each of the **100 Enterprise observations**, **COGS = 96% of gross sales**. This leaves just **4% before discounts**. All 58 loss-making observations have discounts above that threshold.

**The proposed scenario:** Capping Enterprise discounts at **4% of gross sales per record** changes the fixed-volume modelled result to approximately **+$162,776**. The **$777,321 improvement is arithmetic, not a forecast**. It assumes unchanged demand, gross prices and COGS.

**Other signals:** The US has the highest sales but lowest country margin (**11.97%**). Paseo leads product profit (**$4.80M**), while Amarilla has the highest product margin (**15.86%**). Geography, product mix and cost structure all merit investigation.

## Recommended decisions

**First:** Confirm the Enterprise 96% cost ratio and what costs would do if sales volume changed.

**Next:** Assess a **targeted 4% discount-cap pilot**, including contracts, retention, competitive response and margin safeguards. Do not impose a company-wide cap.

**Then:** Monitor country-by-segment and product-by-segment scorecards, particularly the US, Velo / Small Business and Carretera / Enterprise.

## What I built

One native Power BI project with **two connected pages**: Executive Sales Overview and Profitability Analysis. These compare sales, COGS, discounts, profit and margin across months, products, countries and segments.

The model uses Power Query, a date table and DAX. Selecting a single Year–Month enables meaningful MoM/YoY growth cards. The [screenshot collection](screenshots/) contains **two baseline views and two selected-period examples**. The linked HTML dashboards are independent browser reconstructions.

**Technical assets:** [Power BI project](Sales_Profitability.pbip) · [Source workbook](data/Financial%20Sample.xlsx) · [Source notes](data/README.md) · [Metric dictionary](../docs/METRICS_AND_ASSUMPTIONS.md)

**Limitations:** A teaching sample, not client financial records. Profit excludes expenses beyond COGS. The modelled cap does not account for churn, negotiation, contract terms or operating-cost changes. See [validation notes](../VALIDATION.md) and [setup](../SETUP.md).
