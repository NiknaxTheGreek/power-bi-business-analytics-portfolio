# Independent Browser Implementation

This folder contains a **local HTML/JavaScript implementation** of three dashboard sets: marketing (four pages), insurance (two) and sales (two). It reads the portfolio source files and recalculates metrics when filters change.

It is **not** an exported Power BI report and does not reproduce every native visual or Power BI interaction. The original `.pbip` project files remain in the three project folders.

## Run locally

From the repository root, start a local static server:

```bash
cd web
python -m http.server 8000
```

Open `http://localhost:8000/` and choose a case. The browser must be online to fetch marketing and insurance CSVs through the repository's public raw-data URLs. Sales reads `web/data/sales.json`.

The **published HTML preview links** in the [main README](../README.md) point to a separate, already-deployed browser reconstruction. Do not assume those deployed pages are built from this folder or updated automatically when this code changes.

## Technical boundaries

Filter selections change the view, not the datasets. Monetary units for synthetic insurance claims are unspecified. Marketing records do not identify unique customers. Sales MoM/YoY definitions in native Power BI should be reviewed in the corresponding model before making claims about growth comparisons.
