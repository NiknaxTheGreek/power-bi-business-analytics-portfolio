# Open the three Power BI projects

Each case contains a native Power BI Project (`.pbip`), its report definitions, model definitions, source data and screenshots. Use **Power BI Desktop for Windows** to open the `.pbip` files. The projects are not web dashboards and the repo does not contain exported `.pbix` binaries.

## Fast setup on Windows

1. Clone the repository or extract the release ZIP into a normal local folder.
2. Open PowerShell in the repository root and run `powershell -NoProfile -ExecutionPolicy Bypass -File .\Configure-DataSources.ps1`.
3. Double-click one of the `.pbip` files listed in the root README.
4. In Desktop, select **Refresh** and let the model update from the included local datasets.

The setup script updates only four exact source-file references in the *local* semantic model TMDL definitions. It does not contact the network, install software, alter original datasets or run external commands. It uses the extracted folder location, so no fixed `C:\BI_Portfolio_Data` folder is required.

## If you prefer not to run scripts

Open the `.pbip` project. For each Power Query file source, use **Transform data → Data source settings → Change Source** to point to its corresponding file under the project folder's `data/` directory. Repeat for all four source files across the three projects.

| Project | Required local source file(s) |
|---|---|
| 01 Bank Marketing | `01-bank-marketing/data/term-deposit-marketing-2020.csv` |
| 02 Insurance Claims | `02-insurance-claims/data/fact_claims.csv` and `02-insurance-claims/data/dim_policy.csv` |
| 03 Sales & Profitability | `03-sales-profitability/data/Financial Sample.xlsx` |

## Quick controls

- **Marketing:** overall 40,000 contacts; 2,896 subscribed; 7.24% conversion.
- **Insurance:** overall 1,543 claims; 751 policies; approved-or-paid among resolved outcomes 87.61%.
- **Sales:** $118,726,350.26 sales; $16,893,702.26 profit; 14.23% weighted profit margin.

See [`VALIDATION.md`](VALIDATION.md) for interpretation caveats and interactive test states.
