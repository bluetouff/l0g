---
title: "13FLOW tracks stocks that funds and insiders are buying"
seoTitle: "13FLOW: SEC 13F holdings and Form 4 insider signals | l0g"
description: "13FLOW compares fund holdings on Form 13F with insider purchases on Form 4. See how position size, transaction codes and timing affect the score."
pubDate: 2026-07-14T09:10:00+02:00
updatedDate: 2026-07-14T09:10:00+02:00
tags: ["13flow", "SEC EDGAR", "13F", "Form 4", "markets", "fundamental analysis"]
draft: false
sourceArticle: "13flow"
sourceUpdatedDate: 2026-06-14
---

Form 13F and Form 4 make different disclosures public. Form 13F covers reportable Section 13(f) securities held by managers meeting the **$100 million** reporting threshold; it is not a complete portfolio or a measure of every long position. Form 4 generally reports changes in ownership by covered insiders within **two business days**, including transactions that need not be open-market purchases. The [SEC’s Form 13F FAQ](https://www.sec.gov/rules-regulations/staff-guidance/frequently-asked-questions-about-form-13f) and [insider-transactions bulletin](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-69) explain the scope and exceptions. [13FLOW](https://13flow.eu) organises these public disclosures and compares them.

Timing matters. Managers can file their quarter-end holdings up to **45 days** later under the [SEC reporting timetable](https://www.sec.gov/rules-regulations/staff-guidance/frequently-asked-questions-about-form-13f). Form 4 gives the date of each trade. By the time the reports appear together, a fund may already have sold its shares. Check transaction codes, amendments and the dates of both the valuations and the filings before drawing conclusions. An insider’s reasons for trading remain private.

## Building the score

The Confluence Score ranges from 0 to 100. Each stock’s card shows how four factors contribute to its score. First, how many funds added to their positions and how much of each portfolio does the stock represent? For insider purchases, the score takes account of the number of buyers, their seniority and how much they invested. A purchase by a CEO or CFO carries more weight than one by a director. The other two factors are the dollar amounts involved on both sides and how closely the trades align in direction.

## Which trades count?

An insider purchase carries about half as much weight after 30 days. A trade reported 3 days ago therefore counts for far more than one reported 80 days ago. The model also distinguishes a 30% increase in a holding from a token purchase and gives extra weight to several insiders buying within a 14-day window. It counts only purchases (P) and sales (S) at market prices. It records awards, option exercises (M) and shares withheld for taxes (F) separately because these transactions may reflect compensation arrangements.

## Finding the original filings

13FLOW reads 13F-HR and Form 4 filings directly from EDGAR and uses OpenFIGI to match each security’s CUSIP identifier to its ticker. Alongside Consensus, Funds and Compare, the Confluence table ranks stocks by how closely the signals agree. The tool is live at [13flow.eu](https://13flow.eu) and its code is public on [GitHub](https://github.com/bluetouff/13flow).

Use 13FLOW to narrow a list of stocks for further research. Agreement between managers and insiders offers no guarantee of future performance. The tool provides no investment advice.
