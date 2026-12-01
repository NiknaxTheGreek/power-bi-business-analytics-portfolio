# Five-Minute Portfolio Review

Start with the [main README](../README.md). It introduces all three cases without filling the page with separate screenshots. Each link opens the **complete** dashboard set.

## 1 · Marketing conversion — four pages

[Open live HTML set](https://bi-portfolio-dashboard-previews.vercel.app/term-deposit-marketing.html) · [Original Power BI screenshots](../01-bank-marketing/screenshots/) · [PDF report](../01-bank-marketing/reports/Bank_Marketing_Analysis_Report_Checkpoint2_Draft.pdf)

The four pages move from overall conversion to customer groups, contact frequency and call duration. Compare **40,000 contacts / 2,896 subscriptions / 7.24% conversion** to the source totals. Select a channel or age band and inspect related values.

Look for the important qualification: **31.9% of channel fields are unknown**. Duration describes a completed interaction and must not be treated as a pre-call predictor.

## 2 · Insurance operations — two pages

[Open live HTML set](https://bi-portfolio-dashboard-previews.vercel.app/insurance-claims-operations.html) · [Original Power BI screenshots](../02-insurance-claims/screenshots/) · [PDF report](../02-insurance-claims/reports/Insurance_Claims_Analysis_Report_Checkpoint2_Draft.pdf)

The two pages separate the claims status funnel from claimed, approved and paid amounts. Select a plan or claim status. Check that **resolution (80.04%)** and **approval among resolved (87.61%)** are labelled with their correct denominators.

The data are synthetic. The financial amounts have no documented currency. Paid-to-claimed is **not** an insurance loss ratio.

## 3 · Sales profitability — two pages

[Open live HTML set](https://bi-portfolio-dashboard-previews.vercel.app/sales-and-profitability.html) · [Original Power BI screenshots](../03-sales-profitability/screenshots/) · [PDF report](../03-sales-profitability/reports/Sales_Profitability_Analysis_Report_Checkpoint2_Draft.pdf)

The pages move from revenue overview to margin, discount and segment economics. Inspect Enterprise: **−$614.5K profit** and **58 loss-making observations**. A decision about pricing requires cost and customer-response context.

In native Power BI, select **2014-12** in Year–Month. The MoM/YoY growth cards require a single month and intentionally remain blank across All months.

## Deliverables and format distinctions

| Asset | Purpose | What it does not prove |
|---|---|---|
| `.pbip`, `.Report/`, `.SemanticModel/` | Editable native Power BI project | Independent, latest Desktop refresh in this execution environment |
| Interactive HTML set | Browser-accessible, source-driven exploration | That the native Power BI report is hosted or pixel-for-pixel identical |
| Original screenshots | Evidence of the eight Power BI canvas pages and selected states | A live, clickable Power BI Service embed |
| Four-page analytical PDFs | Findings, decision rationale, constraints | Causation, client endorsement or actual business impact |

The **native projects** and their datasets live in this repository. For local setup see [SETUP.md](../SETUP.md). For recorded verification evidence see [VALIDATION.md](../VALIDATION.md). Run the [independent data checks](../scripts/validate_portfolio.py) to compare source totals.
