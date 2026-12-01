# Marketing dataset provenance

- **File:** `term-deposit-marketing-2020.csv` (40,000 records, 14 columns).
- **Use in this case:** Source file for the `MarketingContacts` Power BI model.
- **Origin:** An adapted bank telemarketing dataset from the public Bank Marketing family, associated with Moro, Cortez & Rita (2014), *A data-driven approach to predict the success of bank telemarketing*; UCI dataset: https://archive.ics.uci.edu/dataset/222/bank+marketing (CC BY 4.0 for the UCI source). This specific 40,000-row/14-column derivative should not be conflated with UCI's full 45,211-row dataset.
- **Project source copy:** https://github.com/NiknaxTheGreek/Term-Deposit-Customer-Ranking/blob/main/term-deposit-marketing-2020.csv
- **Limitations:** Historical contact records without verifiable unique-customer IDs or full year metadata. `unknown` channel is retained and reported. No confidential banking client data are claimed.

The local setup script (`../../Configure-DataSources.ps1`) points Power Query to this file inside the project folder after extraction. It is not necessary to copy the file to a hard-coded C: drive directory.
