---
title: "Reading dealer gamma and options hedging"
seoTitle: "Dealer gamma: options hedging and market volatility | l0g"
description: "Read delta, gamma and dealer hedging, compare long and short gamma, and identify the limits of positioning estimates and 0DTE narratives."
summary: "Dealer gamma describes how an options portfolio’s delta changes with the underlying. In a delta-hedging model, long gamma produces trades against price changes and short gamma produces trades in the same direction. The market effect depends on net exposure, hedge execution and available liquidity; gross options volume does not establish it."
pubDate: 2026-07-10T16:00:00+02:00
updatedDate: 2026-12-31T16:24:00+01:00
sourceGuide: "lire-le-gamma-des-dealers"
sourceUpdatedDate: 2026-12-31T16:24:00+01:00
tags: ["options", "volatility", "markets", "gamma"]
category: marches
draft: false
---

An options dealer can buy or sell the underlying as its exposure changes. Those trades may interact with other orders in the market. Understanding the mechanism requires a distinction between the sensitivity of one option, the net position of a portfolio and the market impact of a hedge. None of those quantities can be inferred from a large options-volume headline alone.

## Delta and gamma describe different changes

Delta measures an option value’s local sensitivity to the underlying price. Gamma measures how delta changes as that price moves. As a hypothetical first-order example, a delta of **0.5** means an underlying move of one price unit implies an option-value change of about half a unit, holding other inputs fixed. Delta itself will change as the underlying moves. These are model sensitivities, not guaranteed realised returns. The [Options Industry Council’s guide to the Greeks](https://www.optionseducation.org/advancedconcepts/understanding-options-greeks) explains the definitions and their limitations.

Short-dated, near-the-money options can have high gamma. That describes sensitivity, not the size or direction of a dealer’s net exposure. A portfolio may contain offsetting options, other maturities and existing hedges. The [OIC gamma explanation](https://www.optionseducation.org/advancedconcepts/gamma) discusses the effect of strike and time to expiry.

## Net exposure determines the hedge direction

A dealer seeking to offset portfolio delta adjusts a stock or futures hedge when delta changes. This is a risk-management model, rather than an obligation to maintain perfect neutrality at every instant. The dealer’s positions, risk limits and execution choices matter.

Under that model, a long-gamma portfolio requires hedge trades against the underlying move: selling after a rise and buying after a fall. A short-gamma portfolio requires trades in the same direction as the move. [Cboe’s September 2023 analysis](https://www.cboe.com/insights/posts/volatility-insights-evaluating-the-market-impact-of-spx-0-dte-options/) explains both the sign and the magnitude of net gamma. Cboe operates the exchange and has a commercial interest in these products; its empirical findings should retain their dataset and period.

<figure class="guide-figure">
  <div class="gf-title">Hedge direction under long and short gamma</div>
  <div class="gf-unit">Schematic positions, with other inputs held constant</div>
  <table class="gf-series-table">
    <thead><tr><th scope="col">Underlying</th><th scope="col">Long gamma</th><th scope="col">Short gamma</th></tr></thead>
    <tbody>
      <tr><th scope="row">Price falls</th><td>Buy</td><td>Sell</td></tr>
      <tr><th scope="row">Price rises</th><td>Sell</td><td>Buy</td></tr>
    </tbody>
  </table>
  <div class="gf-notes">
    <p>A long-gamma hedge trades against the price change. A short-gamma hedge trades in the direction of the move.</p>
  </div>
  <figcaption>Conceptual delta-hedging directions. Long gamma implies selling after a rise and buying after a fall; short gamma reverses those hedge trades. The resulting market move is not predetermined. Source: <a href="https://www.cboe.com/insights/posts/volatility-insights-evaluating-the-market-impact-of-spx-0-dte-options/">Cboe’s explanation of net gamma</a>.</figcaption>
</figure>

## Gross 0DTE volume leaves net risk unknown

A zero-days-to-expiry option expires during the trading day. A high share of such contracts in options turnover does not reveal the hedge flow entering the underlying market. Customer purchases and sales can offset one another, and the remaining risk can be hedged across instruments.

[Cboe’s later positioning analysis](https://www.cboe.com/insights/posts/0-dt-es-decoded-positioning-trends-and-market-impact) reports balanced customer activity and limited estimated net hedging in its sample. That finding does not establish the impact on every day or on another underlying. It also does not support a claim that dealer hedging generally represents a fixed large share of index trading. This guide therefore uses no unsourced market-wide percentage.

<figure class="guide-figure">
  <div class="gf-title">Gross activity and the dealer’s net book</div>
  <div class="gf-unit">Offsetting trades · schematic exposure, no market data</div>
  <dl class="gf-grid">
    <div><dt>Customer buys</dt><dd>Customer sells</dd></div>
  </dl>
  <svg class="gf-plot" viewBox="0 0 360 62" role="img" aria-label="Gross activity and the dealer’s net book" style="width:100%;height:auto">
    <path d="M14 12H168m-7 -5l7 5 -7 5" fill="none" stroke="var(--color-signal)" stroke-width="2"/>
    <path d="M346 12H192m7 -5l-7 5 7 5" fill="none" stroke="var(--color-accent)" stroke-width="2"/>
    <path d="M180 20V52m-5 -6l5 6 5 -6" fill="none" stroke="var(--color-line-strong)" stroke-width="2"/>
  </svg>
  <div class="gf-notes">
    <p>Residual exposure drives the hedge</p>
  </div>
  <figcaption>Opposing flows can offset. Volume alone leaves the sign and size of the dealer’s hedge unknown. Source · Cboe positioning studies linked above.</figcaption>
</figure>

## Volatility and time also change delta

Vanna describes how delta changes with implied volatility; charm describes its change with time. The hedge direction depends on the portfolio and option characteristics. Falling implied volatility cannot, by itself, establish that dealers must buy the market. The [OIC discussion of second-order Greeks](https://www.optionseducation.org/news/may-office-hours-faqs) provides the definitions.

<figure class="guide-figure">
  <div class="gf-title">Three ways an option’s delta can change</div>
  <div class="gf-unit">Local sensitivities · other inputs held constant</div>
  <dl class="gf-roster">
    <div><dt>Underlying price</dt><dd>Gamma</dd></div>
    <div><dt>Implied volatility</dt><dd>Vanna</dd></div>
    <div><dt>Time passing</dt><dd>Charm</dd></div>
  </dl>
  <figcaption>A delta hedge may need adjusting even when the underlying price stays flat. The sign depends on the position. Source · Options Industry Council, second-order Greeks.</figcaption>
</figure>

## GameStop requires its own evidence

A theoretical gamma squeeze is a feedback mechanism: buying calls can leave intermediaries with short gamma, and their subsequent hedge purchases may reinforce a rise. Whether that mechanism dominated a particular episode is an empirical question.

In January 2021, individual investors’ options volume in GameStop surged. The [SEC staff report](https://www.sec.gov/files/staff-report-equity-options-market-struction-conditions-early-2021.pdf#page=30) attributes most of that increase to put buying. It also found that market makers were buying calls, the opposite side of the trade required by the proposed squeeze mechanism. The staff found no evidence of a gamma squeeze in the January data.

## Read positioning estimates as conditional scenarios

Before using a gamma-exposure or gamma-flip estimate, identify the underlying, option universe, observation time, assumptions about customer positions and treatment of existing hedges. Open interest does not publicly identify every holder’s position. An estimated sign change in gamma is not a universal boundary between a calm market and a falling one.

Compare the possible hedge size with the liquidity available when execution would occur. Revisit the assumptions after new trades, expiry or changes in implied volatility. Continue with the guides to [VIX and MOVE](/en/guides/read-vix-move-volatility/) and [CFTC positioning](/en/guides/read-cftc-cot-report/) to distinguish option sensitivity from other measures of market risk.

## Sources and revision

The diagrams show hedge direction under stated assumptions. The GameStop section draws on the October 2021 SEC staff report, which compared the side of options trades with the flows a gamma squeeze would require.
