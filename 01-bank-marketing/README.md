# Term Deposit Marketing | From Conversion Patterns to Campaign Decisions

## The business question

**How does term-deposit subscription performance vary across customer segments, contact channels and outreach frequency, and how can the marketing team use these findings to improve campaign decisions?**

A conversion percentage can look convincing until you ask who was contacted, how often, and whether their channel was even recorded. This case study examines all three questions.

## The dataset and the tools it gives us

The historical CSV contains **40,000 contact records**. Its fields connect the recorded subscription outcome (`y`) to:

| Data available | Business analysis enabled |
|---|---|
| `age`, `job`, `education`, `marital` | Compare conversion across customer groups |
| `balance`, `default`, `housing`, `loan` | Investigate financial-characteristic differences |
| `contact`, `day`, `month` | Compare channels and examine missing classifications |
| `campaign`, `duration` | Study campaign-contact frequency and completed-call length |

The record describes an **interaction, not a verified unique customer**. No complete year, campaign ID, contact cost or subscription revenue is provided. Balance units are unspecified.

I used Power Query and DAX to construct age, contact-frequency and call-duration bands. I then calculated **conversion rate = subscribed records ÷ contact records** in each filtered group. Both rates and group sizes matter.

## What emerged from the analysis

**A missing field changes the channel story.** The campaign recorded **2,896 subscriptions (7.24%)**. Cellular contacts show **8.96% conversion** and unknown-channel contacts **3.89%**. Yet **12,765 records—31.9% of the sample—have no classified channel**, and **97.5% of them occur in May–June**. The recorded channel ranking is therefore not reliable evidence of channel *effectiveness*.

**More contacts do not necessarily mean better results.** The single-contact category converts at **8.59%**; the six-or-more category at **4.81%**. That **3.78-percentage-point gap** could reflect diminishing returns or harder-to-convert prospects. Only a controlled trial can distinguish the explanations.

**Customer attributes and call duration provide clues, not causes.** Conversion is **18.02%** among ages 60+ (**131 of 727 records**), compared with **5.98%** among ages 45–59. Successful calls average **682.96 seconds**, against **221.41 seconds** for unsuccessful calls. Call length is a completed-interaction measure; imposing longer calls is not a justified strategy.

The [analytical PDF](reports/Bank_Marketing_Analysis_Report_Checkpoint2_Draft.pdf) reproduces these findings with supporting charts, group sizes and confidence intervals.

## What should the marketing team do?

Start by auditing the unknown-channel spike and improving channel capture. Then test a proposed two-contact cap, using customer IDs, a common conversion window, contact costs and customer-experience outcomes. Segment hypotheses should also undergo controlled and appropriate fairness review.

The data support *investigation*. They do not establish which strategy would cause more subscriptions.

## See the dashboards explain the findings

The original Power BI project moves from **Campaign Overview** to **Customer Segmentation**, **Campaign Analysis** and **Call Duration Analysis**. Clicking a category filters or cross-highlights linked visuals. The source records do not change.

**[View the illustrated Power BI walkthrough](DASHBOARD_WALKTHROUGH.md)** — original dashboard screenshots embedded beside explanations and selected-filter examples.

[Explore the full HTML dashboard set](https://bi-portfolio-dashboard-previews.vercel.app/term-deposit-marketing.html) · [Native Power BI project](MarketingContacts.pbip) · [Source CSV](data/term-deposit-marketing-2020.csv) · [Source provenance](data/README.md)

The HTML version is independent, not an embedded Power BI report. The PDF is a Checkpoint 2 analytical draft. For implementation and limits, see [KPI definitions](../docs/METRICS_AND_ASSUMPTIONS.md), [setup](../SETUP.md) and [validation](../VALIDATION.md).

[Back to the portfolio](../README.md)
