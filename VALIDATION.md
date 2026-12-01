# Validation and limitations

The assembled ZIP preserves the supplied editable Power BI Project (`.pbip`) folders, their native report JSON and model TMDL files, and the user's cropped Power BI Desktop screenshots. The assembled package has **eight report pages**, **77 report visuals** (33 marketing + 19 insurance + 25 sales), **16 screenshots**, and **three four-page analytical draft PDFs**. Report visual JSON files were checked for valid syntax and report PDF pages were rendered for visual inspection.

This build environment did **not** independently start Power BI Desktop, refresh the models or validate the final screen layout inside Microsoft Power BI. A final Windows Desktop refresh and visual-level filtering check is recommended.

## Expected control totals
- Marketing: 40,000 contacts; 2,896 subscribed; 7.24% conversion.
- Insurance: 1,543 claims; 751 policies; 1,235 resolved; 87.61% approval among resolved; 80.04% resolved/all; 14,181,826.26 claimed; 8,140,155.11 approved; 5,175,733.36 paid.
- Sales: $118,726,350.26 sales; $16,893,702.26 profit; 14.23% margin.

## Checks of analytical meaning
- Contact record ≠ confirmed unique customer.
- Call duration is post-contact; do not use for pre-call targeting.
- Unknown marketing channel is a real reporting category; do not hide it.
- Insurance paid-to-claimed is payment-progress, not a profit ratio. Insurance monetary units are not documented in the underlying synthetic dataset.
- Sales MoM/YoY measures require selection of one Year-Month; blank without one is intentional.
- Visual interaction selects, filters or highlights; it does not edit source data.
- The three PDFs currently reflect Checkpoint 2 analytical drafts and are labelled accordingly.

The native PBIP assets, screenshots and PDFs are in the prepared local ZIP; their GitHub upload is a separate step.
