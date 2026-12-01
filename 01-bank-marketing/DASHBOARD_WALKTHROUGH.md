# Bank Marketing | Power BI Dashboard Walkthrough

This walkthrough shows the **original Power BI Desktop dashboards**, not the independent HTML version. Each pair compares a full report page with a captured selection. The selected state illustrates how clicking a category changes the filter or highlight context.

[Business case and findings](README.md) · [Interactive HTML dashboard set](https://bi-portfolio-dashboard-previews.vercel.app/term-deposit-marketing.html) · [Analytical PDF](reports/Bank_Marketing_Analysis_Report_Checkpoint2_Draft.pdf)

## Campaign Overview — from total conversion to a customer group

The overview starts with total contact records, recorded subscriptions and conversion rate. Channel, education, occupation, housing-loan and marital-status charts explain where the differences lie. The business question is not simply *which bar is largest?*—it is *how large is the underlying group, and how reliably was it recorded?*

![Original Power BI Campaign Overview dashboard, unfiltered](screenshots/01-campaign-overview.png)

**Selection in action.** The occupation chart's **student** category is highlighted. The KPI cards show **524 contact records**, **82 subscriptions** and **15.65% conversion** for that selected group. The other breakdowns provide context for the selection. This is a filtered view—not an independent customer-level conversion estimate.

![Original Power BI Campaign Overview with student occupation selected](screenshots/01-campaign-overview-selection.png)

## Customer Segmentation — why the denominator matters

The age charts compare contact counts with subscription rates. The loan chart adds a financial characteristic. The occupation scatter relates average recorded account balance, conversion and group size. These views make it possible to distinguish a high conversion rate in a small group from a moderate rate in a large group.

![Original Power BI Customer Segmentation dashboard, unfiltered](screenshots/02-customer-segmentation.png)

**Selection in action.** Selecting **ages 45–59** changes the KPI context. The captured view shows approximately **13K contact records**, **5.98% conversion**, **51.3 years average age** and **1.52K recorded balance units**. Rounded card values should be read alongside precise record counts in the report.

![Original Power BI Customer Segmentation dashboard, ages 45–59 selected](screenshots/02-customer-segmentation-selection.png)

## Campaign Analysis — reach versus efficiency

This page examines campaign-contact frequency and recorded-month differences. The contact-frequency chart combines contact volumes with conversion rates. Other views show how channel composition changes across groups. It helps identify where a further outreach experiment may be useful, but the historical data cannot establish whether repeated calls themselves lower success.

![Original Power BI Campaign Analysis dashboard, unfiltered](screenshots/03-campaign-analysis.png)

**Selection in action.** A contact/channel portion of a visual is selected. The resulting card context shows approximately **3K contacts**, **4.32 average campaign contacts** and **7.94% conversion**. That is a selected subset, not the full-campaign conversion rate of 7.24%. Selection and cross-highlighting can differ across visual types.

![Original Power BI Campaign Analysis dashboard with a selected chart category](screenshots/03-campaign-analysis-selection.png)

## Call Duration Analysis — association, not causation

This page compares duration bands, contact volume and conversion rates. The two channel pie charts show **shares of total call time**, split by recorded subscription outcome. They do **not** represent conversion rates.

![Original Power BI Call Duration Analysis dashboard, unfiltered](screenshots/04-call-duration-analysis.png)

**Selection in action.** The captured **10+ minute** selection shows a mean duration of approximately **919.5 seconds** and a median of **810 seconds** within that selection. These are completed-call measurements. They do not justify deliberately extending calls.

![Original Power BI Call Duration Analysis dashboard, 10+ minute group selected](screenshots/04-call-duration-analysis-selection.png)

## How to interpret the interaction

When you select a bar or category, Power BI filters or cross-highlights other visuals according to the model relationships and visual interaction settings. **The underlying records are unchanged.** Clear the selection to recover the complete dataset.

The screenshots preserve captured Power BI Desktop states. They are not clickable substitutes for Power BI. To reproduce the interaction, open the [native project](MarketingContacts.pbip) with its Report and SemanticModel folders and follow the [setup instructions](../SETUP.md).

**Analytical caution:** The source lacks verified unique-customer IDs and year information; 31.9% of contact-channel values are unknown. The [four-page report](reports/Bank_Marketing_Analysis_Report_Checkpoint2_Draft.pdf) explains why these limitations matter.
