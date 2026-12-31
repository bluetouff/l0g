---
title: "How to Read the CFTC COT Report: Who Is Positioned, and How to Know"
description: "Read net futures positions by trader group, choose the right CFTC report and line up observation dates under the twice-weekly schedule introduced in December 2026."
pubDate: 2026-07-08T18:00:00+02:00
updatedDate: 2026-12-31T14:55:13+01:00
sourceGuide: "lire-cot-cftc"
sourceUpdatedDate: 2026-12-31T14:55:13+01:00
tags: ["markets", "institutional flows", "commodities", "methodology"]
category: marches
summary: "The CFTC’s Commitments of Traders reports break down open interest by trader category. In a normal week, Wednesday’s release covers Monday’s positions and Friday’s covers Wednesday’s."
draft: false
---

*By the time a rise in net long yen positions shows up in the [COT](/en/glossary/cot/), funds may already have unwound some of those trades. Match a currency move to the date the positions were measured, then check when the market could first read the report.*

The Commitments of Traders report breaks down [open interest](/en/glossary/open-interest/) by type of trader. In yen futures, for example, you can compare the net position of leveraged funds with that of institutional asset managers.

## Positioning in the futures market

The report decomposes, for each covered contract, total open interest: the number of contracts opened and not yet closed. This mass is split across trader categories, each shown in long positions, short positions and, when relevant, spreads, meaning offsetting long and short positions held by the same participant. By construction, total longs equal total shorts: every buyer has a seller. The common reading is to calculate a category’s net position, longs minus shorts. A positive number signals a long bias, a negative number a short bias.

A market qualifies when [at least 20 traders](https://www.cftc.gov/MarketReports/CommitmentsofTraders/AbouttheCOTReports/index.htm) meet or exceed the reporting thresholds. Subtract reported long and short positions from total open interest on each side to obtain the residual positions of non-reportable traders.

<span id="the-calendar-and-the-three-day-lag"></span>

## Matching publication dates to trading sessions

The [CFTC switched to twice-weekly releases](https://www.cftc.gov/PressRoom/PressReleases/9336-26) on **December 16, 2026**, with a report covering December 14. Normally, **Monday’s** close appears on **Wednesday** and **Wednesday’s** close on **Friday**, both at 3:30 p.m. New York time. Check the [release schedule](https://www.cftc.gov/MarketReports/CommitmentsofTraders/ReleaseSchedule/index.htm) for holiday exceptions.

Under the old schedule, Friday’s report normally covered Tuesday. Subtracting Wednesday’s release from Friday’s now measures the change from Monday to Wednesday. Compare two consecutive Wednesday observations for a weekly change. Our [yen case study](/en/analysis/yen-163412-net-short-contracts-before-shock/) illustrates the importance of the reporting lag.

## The four reports, and which one to read

The [CFTC publishes](https://www.cftc.gov/MarketReports/CommitmentsofTraders/index.htm) futures-only and combined futures-and-options data for three report families. The agricultural supplement is available only on a combined basis.

Legacy divides reportable traders into commercial and non-commercial groups. The [historical series](https://www.cftc.gov/MarketReports/CommitmentsofTraders/AbouttheCOTReports/index.htm) start in **1986** for futures alone and **1995** for futures and options combined. An options hedge can make the two versions tell different stories.

According to the [CFTC’s data guide](https://www.cftc.gov/MarketReports/CommitmentsofTraders/index.htm), the Disaggregated and Traders in Financial Futures (TFF) series both start on June 13, 2006. The Supplemental series dates back to January 3, 2006 and identifies index traders across 13 agricultural contracts.

For oil, start with Managed Money in the Disaggregated report. For yen or interest rate futures, look at Leveraged Funds in TFF. Funds can hedge a portfolio or trade a price difference, so interpreting the net figure requires some understanding of how traders are classified.

## The categories that carry signal

In the Disaggregated report, there are four main boxes. Producers, merchants, processors and users are physical actors (miners, refiners, merchants) who hedge. Swap dealers are banks facilitating client trades, often for hedging on behalf of others. Managed Money covers hedge funds, commodity trading advisors and third-party managers. Other Reportables gathers other large participants, such as some pension funds or corporate treasuries.

In TFF, the same logic applies to financial markets. Dealers and intermediaries are market makers, usually banks. Asset managers and institutional investors cover pension funds, insurers and mutual funds. Leveraged Funds are hedge funds and leveraged managers. Other Reportables are the rest of the large-reporting universe. If you want to follow directional speculative money, Leveraged Funds are the bucket.

## How classification is done

One decisive point is often ignored. A trader’s category is not inferred from each trade, but from its predominant business activity, self-declared on CFTC Form 40 and monitored by the Commission. Classification is therefore at the entity level, based on declared purpose, not at the intention level of each position.

That nuance matters. An industrial company classified as commercial can also take speculative positions, and a bank classified as swap dealer can carry directional bets alongside hedges. COT categories are institutional approximations, not certainty about the motive behind every contract. That is exactly the kind of caveat this site insists on before any interpretation.

## Reading a positioning extreme

The most common analytical use is to watch extremes. The idea is that hedgers, or commercials, tend to lean against the move when the market drifts far from fundamental value, while speculative money (Managed Money or Leveraged Funds) crowds into trends until saturation. A speculative net position at a historical extreme is then read as a crowded market, vulnerable to reversal once buyers or sellers are exhausted.

This framework has real contextual value, but it is not a timing signal. An extreme can stay extreme and become even more extreme before it unwinds. Serious reading looks not at the raw level alone but at the weekly change and at the position within a long historical range, through percentiles or z-scores. COT locates pressure. It does not give the hour of reversal. It is a positioning compass, not a stopwatch.

<aside class="guide-signal" aria-label="l0g indicator">
  <span>l0g indicator</span>
  <strong>When do crowded yen shorts become fragile?</strong>
  <p>The l0g index combines net short positions in yen futures, the yen’s appreciation over four weeks and the narrowing of the US–Japan interest rate gap.</p>
  <a href="/en/series/thermometre-fragilite-carry-yen/">Explore the yen carry index <span aria-hidden="true">↗</span></a>
</aside>

## Blind spots

A trade opened and closed between snapshots can still disappear from the data. A fund short futures could also hold the asset outright or take the opposite side through an over-the-counter swap. Only part of that hedge is visible.

The [May 5, 2026 notice](https://www.govinfo.gov/content/pkg/FR-2026-05-05/html/2026-08743.htm) set an initial comment deadline of June 4. For historical analysis, use the [December rollout](https://www.cftc.gov/PressRoom/PressReleases/9336-26) to mark the frequency change in your data.

## Reading COT from the primary source

The raw data is free and public. It is available on the CFTC website under Market Reports, in text and spreadsheet files, with Legacy history back to **1986**. The CFTC also provides a Public Reporting Environment to filter by contract and date and export series. Exchanges such as CME publish charting tools built from the same data. For rigorous use, return to the CFTC source file rather than an aggregator, and make sure you are reading the right report for the asset class.

COT sits in the same family as the other regulatory disclosures decoded on this site, such as [SEC Form 13F](/en/guides/how-to-analyze-sec-13f-filings/). It usefully complements futures-market readings in our analyses of the [Treasury basis trade](/en/analysis/the-treasury-basis-trade/) and [gold positioning](/en/analysis/central-banks-gold-de-dollarisation/).

## Methodology

This guide describes the public functioning of the Commitments of Traders program using official CFTC explanatory notes and release schedules. Categories, thresholds and dates come from Commission documents and institutional sources. No investment strategy is recommended. COT is presented as a positioning-reading tool, with explicit limits.

---

**Sources.** CFTC [reports and definitions](https://www.cftc.gov/MarketReports/CommitmentsofTraders/index.htm), [historical files](https://www.cftc.gov/MarketReports/CommitmentsofTraders/HistoricalCompressed/index.htm) and [release schedule](https://www.cftc.gov/MarketReports/CommitmentsofTraders/ReleaseSchedule/index.htm).
