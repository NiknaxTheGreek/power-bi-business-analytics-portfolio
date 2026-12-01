# Desktop validation record

## Confirmed from the supplied Power BI Desktop captures

- All three `.pbip` projects opened in Power BI Desktop after extraction and data-path setup.
- The eight report pages rendered with populated visuals: four Term Deposit Marketing pages, two Pet Insurance pages, and two Sales & Profitability pages.
- Captures include baseline views and selected-segment or selected-period examples for each case.
- The Sales & Profitability `MoM Sales Growth %`, `MoM Profit Growth %`, and `YoY Sales Growth %` cards are blank with `Year-Month = All` by design. Selecting `2014-12` produces 122.85%, 235.06%, and 123.51%, respectively.
- Full-period control values visible in the captures match the supplied review figures: marketing 40,000 contacts / 2,896 subscriptions / 7.24%; sales $118,726,350.26 / $16,893,702.26 / 14.23%; insurance 1,543 claims / 751 policies / 87.61% approval.

## Interpretation checks

- Marketing call duration is a post-call diagnostic. The two call-time pies display total call time, not conversion or average duration.
- Insurance resolution rate is 1,235 / 1,543 = 80.04%; approval rate (87.61%) uses resolved decisions as its denominator. The synthetic source includes four December 2026 claims after the review date.
- Insurance paid amounts are grouped by claim month, not payment date. Currency is not documented in the source.
- Sales growth cards need one selected `Year-Month`; use a full month rather than a partial date-range selection for like-for-like month comparisons.
- Segment, category, and time selections change filter context or cross-highlight related visuals. They do not modify source data.

## Remaining environment limitation

The supplied screenshots confirm that reports rendered and refreshed on the user's Windows Power BI Desktop. This build environment did not independently launch Power BI or re-run the refresh. The PBIP/PBIR/TMDL project files are preserved from the supplied archive; this package does not reauthor them.

## Data redistribution

The marketing CSV and Financial Sample workbook are third-party sources included in the local package at the user's request. Verify the source terms before publishing those raw files publicly. Pet insurance data are synthetic.
