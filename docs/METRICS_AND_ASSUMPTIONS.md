# Metric Definitions & Analytical Assumptions

These definitions describe the business questions and denominator rules used in the reports. They are not a substitute for the DAX measures in the original semantic models.

## Bank Marketing

| Metric | Calculation | Interpretation |
|---|---|---|
| Contact records | Count rows in the historical marketing CSV | A row is not a verified unique customer |
| Subscriptions | Count rows where `y = yes` | Recorded successful subscription outcomes |
| Conversion rate | Subscriptions ÷ contact records | Weighted record-level rate in the current filter context |
| Unknown-channel share | Count `contact = unknown` ÷ all records | A data completeness indicator |
| Campaign contact band | `1`, `2`, `3`, `4–5`, `6+` from `campaign` | Recorded number of campaign contacts, not a campaign ID |
| Age group | 19–29, 30–44, 45–59, 60+ | Groups for descriptive comparisons |
| Call duration bands | Under 120s, 120–299s, 300–599s, 600s+ | Observed during/after contact, not available for pre-call prediction |

The **7.24% overall rate** is 2,896 ÷ 40,000. **31.9%** of channel fields are unknown (12,765 ÷ 40,000). **97.5%** of unknown-channel records occur in May–June (12,443 ÷ 12,765). The file lacks a year field and unique-customer IDs. These gaps prevent defensible claims about seasonality or individual-customer conversion.

## Insurance Claims

| Metric | Calculation | Interpretation |
|---|---|---|
| Claims | Count claim records | 1,543 synthetic claims |
| Resolved | Count statuses APPROVED, PAID and REJECTED | 1,235 resolved-status claims |
| Resolution rate | Resolved ÷ all claims | 1,235 ÷ 1,543 = **80.04%** |
| Successful outcome | Count statuses APPROVED and PAID | 1,082 claims |
| Approval rate | Successful outcome ÷ resolved | 1,082 ÷ 1,235 = **87.61%** |
| Claimed | Sum of `claim_amount` | Requested amounts |
| Approved | Sum of `approved_amount` | Approved amounts |
| Paid | Sum of `paid_amount` | Recorded paid amounts |
| Paid-to-claimed | Paid amount ÷ claimed amount | **36.50%**, a payment-progress ratio, not an insurance loss ratio |

Amounts are in **unspecified source units**. Historical draft report visuals used an `R` currency symbol as a presentation assumption; the underlying synthetic data do **not** establish ZAR. Claim-month aggregations do not represent payments by settlement date.

## Sales & Profitability

| Metric | Calculation | Interpretation |
|---|---|---|
| Net sales | Sum of the `Sales` field | $118,726,350.26 in the sample |
| Profit | Sum of `Profit` = Sales − COGS | $16,893,702.26 |
| Margin | Sum Profit ÷ Sum Sales | **14.23%**; use weighted ratio, not mean of row margins |
| Discount rate | Sum Discounts ÷ Sum Gross Sales | Weighted rate in the selected filter context |
| Loss-making records | Count records where Profit is negative | 58, all in Enterprise |
| Monthly comparison | Selected month vs comparable prior month / year | Requires a single Year–Month selection |

Enterprise's profit is **−$614,545.625** before rounding to cents (**−$614,545.63** under half-up rounding). COGS and discounts interact. The sample cannot establish how demand would respond to any discount cap.

## Statistical discipline

Charts compare observed historical outcomes. They do **not** establish causation, incremental return on investment or customer-level treatment effects. The marketing report's Wilson 95% intervals assume independent binomial observations; repeated customers and cohort selection may violate those assumptions.

For source-level checks, run `python scripts/validate_portfolio.py` from the repository root. For what the original Desktop screenshots establish—and what they do not—see [VALIDATION.md](../VALIDATION.md).
