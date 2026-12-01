# Term Deposit Marketing

## Business purpose

This case helps a bank review the effectiveness of term-deposit outreach. The report joins an overall campaign result with customer, channel, contact-frequency, and call-duration breakdowns so a marketing or analytics team can identify segments worth investigating and plan more informed tests.

The dataset contains 40,000 contacts and 2,896 subscriptions, for an overall conversion rate of 7.24%. The `unknown` channel category is kept visible because missing channel information is itself a data-quality issue and may be concentrated in particular periods or records.

## Report pages

### 1. Campaign Overview

The top cards establish the scale and outcome of the campaign: total contact records, subscriptions, and conversion rate. The channel, education, occupation, housing-loan, and marital-status bars compare conversion rates across groups. These views answer **where response rates differ**; the counts behind each rate still matter because a high rate from a small group may represent few customers.

![Campaign Overview](screenshots/01-campaign-overview.png)

![Campaign Overview selection example](screenshots/01-campaign-overview-selection.png)

### 2. Customer Segmentation

Contact volume by age group shows where campaign effort was concentrated; conversion by age group shows how those groups responded. The personal-loan chart adds context about the contacted population, while the occupation scatter compares average account balance, conversion rate, and contact volume. In the captured selection example, choosing the 45–59 age band narrows the visible context to roughly 13K contacts, a 5.98% conversion rate, average age 51.3, and average balance about 1.52K. This is an interactive slice of the same data, not a change to the source records.

![Customer Segmentation](screenshots/02-customer-segmentation.png)

![Customer Segmentation selection example](screenshots/02-customer-segmentation-selection.png)

The analytical question is whether outreach volume and response are aligned. The report does not establish that age, occupation, or balance causes subscription; it helps identify segments for follow-up analysis or controlled campaign tests.

### 3. Campaign Analysis

Contact-frequency charts compare the number of records in each number-of-contacts band with conversion. Monthly channel comparisons show how the channel mix varies across the campaign period. The channel mix and subscription-outcome bars help distinguish audience composition from response. The captured selection state shows how a chosen campaign-frequency slice changes the cards and related charts.

Repeated contacts can reflect persistence, but they can also signal diminishing returns. The view is intended to help evaluate that trade-off, not to recommend repeated contact without considering consent, cost, and customer experience. Month/channel spikes should be checked against segment size and data completeness before being treated as a stable pattern.

![Campaign Analysis](screenshots/03-campaign-analysis.png)

![Campaign Analysis selection example](screenshots/03-campaign-analysis-selection.png)

### 4. Call Duration Analysis

Cards summarize average and median call duration and compare average duration for subscribed and non-subscribed contacts. The duration-band charts show contact volume and conversion by duration; the two channel pies show **total call time** by channel for subscribed and non-subscribed outcomes. They are workload/time-share views, not conversion-rate pies.

In the captured `10+ min` selection example, the average duration is about 919.5 seconds and the median is 810 seconds. This describes the selected band. Duration is only known after a call, so it is a post-contact diagnostic and must not be treated as a feature available for pre-call targeting.

![Call Duration Analysis](screenshots/04-call-duration-analysis.png)

![Call Duration Analysis selection example](screenshots/04-call-duration-analysis-selection.png)

## Interactions

Selecting a bar or point applies a filter or highlight to related visuals according to the report's interaction settings. KPI changes therefore describe the selected slice; clear the selection to return to the full-campaign baseline. Compare rates with their underlying volumes and avoid causal interpretations from these observational summaries.

## Files

- `MarketingContacts.pbip` — Power BI project entry point.
- `MarketingContacts.Report/` and `MarketingContacts.SemanticModel/` — native report and model definitions; keep them beside the `.pbip` file.
- `data/term-deposit-marketing-2020.csv` — source data included for reproducibility.
- `screenshots/` — four dashboard pages and four captured selection states, cropped to the report canvas.

For setup, dataset cautions, and portfolio-wide interpretation, see the [portfolio README](../README.md).


## Analytical report

[Read the four-page data analyst report (PDF)](reports/Bank_Marketing_Analysis_Report_Checkpoint2_Draft.pdf). This is the reviewed Checkpoint 2 analytical draft; it is included as-is pending final Power BI reconciliation.
