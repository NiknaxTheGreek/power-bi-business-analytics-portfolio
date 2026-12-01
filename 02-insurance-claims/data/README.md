# Synthetic pet insurance reporting data

- **Files:** `fact_claims.csv` (1,543 rows) and `dim_policy.csv` (751 policies).
- **Origin:** Synthetic demonstration records; no live policyholders, insured pets or real payment instructions.
- **Use in this case:** The native `Insurance_Pets` semantic model reads only these two CSV files; an underlying DuckDB file is not needed for this portfolio project.
- **Caveats:** Some synthetic claim dates extend into December 2026 (four records after the 1 December review date). The source has no authoritative currency specification; currency symbols in historical report drafts are presentation assumptions.

Run `../../Configure-DataSources.ps1` after extraction to configure local file paths.
