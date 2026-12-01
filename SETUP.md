# Open the Power BI projects

The complete publication ZIP contains all source files and three native editable `.pbip` projects. It does **not** contain exported `.pbix` binaries.

## One-time local setup (Windows)

1. Extract the publication ZIP into a normal folder.
2. Run `powershell -NoProfile -ExecutionPolicy Bypass -File .\\Configure-DataSources.ps1` from that folder to update four local source paths in the TMDL model definitions.
3. Open one of `01-bank-marketing/MarketingContacts.pbip`, `02-insurance-claims/Insurance_Pets.pbip`, or `03-sales-profitability/Sales_Profitability.pbip` in Power BI Desktop.
4. Refresh and verify the KPI totals in [VALIDATION.md](VALIDATION.md).

Alternatively, update each source manually through **Transform data → Data source settings → Change Source**.

When finished, Power BI Desktop can optionally save/export a `.pbix` copy. The `.pbip` source folders are preferable for versioned GitHub storage because report/model definitions are text-based.
