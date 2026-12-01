# 01 — Term Deposit Marketing

**[Open the complete 4-page HTML dashboard set](https://bi-portfolio-dashboard-previews.vercel.app/term-deposit-marketing.html)** · [Original Power BI project (.pbip)](MarketingContacts.pbip)

*The HTML dashboard is an independent browser reproduction. The Power BI project contains the native report.*


**Business question:** Which outreach patterns are associated with subscriptions, and how reliable are the comparisons?

Marketing teams need to track conversion. They also need to see who was contacted, through which channel, and how often.

This case examines **40,000 contact records** and **2,896 successful subscriptions**. The overall conversion rate is **7.24%**.

[Read the four-page analytical report](reports/Bank_Marketing_Analysis_Report_Checkpoint2_Draft.pdf) · [Back to the portfolio](../README.md)

## What the dashboards show

### Page 1 — Campaign Overview

**What happened?** The cards show contacts, subscriptions, and conversion. Bar charts compare channels, occupation, education, housing loans, and marital status.

**Why it matters:** A high conversion rate is not enough on its own. The underlying contact count matters too.

![Campaign Overview](screenshots/01-campaign-overview.png)

**Try a selection.** Click a category. Related KPIs and charts reflect that slice of the campaign.

![Campaign Overview — selected category](screenshots/01-campaign-overview-selection.png)

### Page 2 — Customer Segmentation

**Where is response strongest?** Age charts compare contact volume with conversion. A personal-loan chart adds context. The occupation scatter shows average balance, conversion, and group size.

The **60+ group converts at 18.02%**, but it contains only **727 records**. That is a promising pattern to investigate, not proof that age causes conversion.

![Customer Segmentation](screenshots/02-customer-segmentation.png)

**Try a selection.** The captured **45–59** age band shows about **13K contacts** and **5.98% conversion**. Its average age is 51.3, and average balance is about 1.52K in source units.

![Customer Segmentation — 45–59 selected](screenshots/02-customer-segmentation-selection.png)

### Page 3 — Campaign Analysis

**Do repeated contacts help?** One-contact records convert at **8.59%**. Records associated with six or more contacts convert at **4.81%**.

The charts compare frequency bands, contact volume, months, and channels. They show where performance differs. They do not prove that repeated calls cause lower conversion.

![Campaign Analysis](screenshots/03-campaign-analysis.png)

**Try a selection.** Choose a contact-frequency band. The cards and related charts update to show the selected group.

![Campaign Analysis — selected frequency](screenshots/03-campaign-analysis-selection.png)

### Page 4 — Call Duration Analysis

**What differs between successful and unsuccessful calls?** Successful calls average **682.96 seconds**. Unsuccessful calls average **221.41 seconds**.

Duration bands compare conversion and contact volume. Two pie charts show each channel's **share of total call time** for subscribed and unsuccessful records. They do not show conversion rates.

![Call Duration Analysis](screenshots/04-call-duration-analysis.png)

**Try a selection.** In the captured **10+ minute** group, average duration is about **919.5 seconds**. The median is **810 seconds**.

![Call Duration Analysis — 10+ minutes selected](screenshots/04-call-duration-analysis-selection.png)

## What the evidence means

**First, fix channel reporting.** The channel is unknown for **12,765 records (31.9%)**. Almost all those records fall in May and June. Channel comparisons may reflect differences in campaign timing or recording.

**Next, test outreach practices.** Lower conversion after more recorded contacts has several possible explanations. A controlled test can help distinguish them.

**Do not lengthen calls to chase conversion.** Duration is observed during or after a call. Longer calls may reflect customer engagement. The dashboard does not show that forcing longer calls improves outcomes.

## How interaction works

Click a bar, point, or category to filter or highlight linked visuals. Values change because the selected group changes. The source records stay the same.

Clear the selection to return to the full-campaign baseline.

## Project files

- **[Power BI project](MarketingContacts.pbip)** — opens the native report, with its accompanying `MarketingContacts.Report/` and `MarketingContacts.SemanticModel/` folders.
- **[Source CSV](data/term-deposit-marketing-2020.csv)** — supports the reproducible calculations.
- **[Analysis report](reports/Bank_Marketing_Analysis_Report_Checkpoint2_Draft.pdf)** — four-page Checkpoint 2 draft, pending final Desktop reconciliation.
- **`screenshots/`** — four report pages and four selected states.

**Limitations:** Contact records are not verified unique customers. The year and campaign identifiers are missing. These are observational findings, not causal claims. See [setup instructions](../SETUP.md) and [validation notes](../VALIDATION.md).
