---
title: "Reading interest rate swaps: IRS, OIS and swap spreads"
description: "How an interest rate swap can turn floating-rate debt into fixed-rate funding. Calculate a swap spread, read OIS rates and distinguish daily turnover from notional amounts outstanding."
summary: "A company with floating-rate debt can lock in its borrowing cost by paying fixed on a swap. The notional amount determines the size of the interest payments. The guide covers the swap curve, OIS, the transition from LIBOR to SOFR and margin calls during the 2022 UK gilt crisis."
pubDate: 2026-07-11T09:00:00+02:00
updatedDate: 2026-12-31T23:23:56+01:00
sourceGuide: "lire-les-swaps-de-taux"
sourceUpdatedDate: 2026-12-31T23:23:56+01:00
tags: ["rates", "derivatives", "markets", "central-banks"]
category: marches
draft: false
---

*A company wants to fix its interest bill without renegotiating a floating-rate loan. It can use a swap to receive the same floating rate it owes the bank and pay a fixed rate to its counterparty. It still owes the bank its lending spread.*

## An interest rate swap, in one transaction

An [interest rate swap](/en/glossary/swap-de-taux/) is an agreement in which two parties exchange interest flows calculated on the same reference amount, the [notional](/en/glossary/notionnel/). One pays a fixed rate, set at the outset; the other pays a floating rate, recalculated each period on a market rate such as SOFR. The counter-intuitive point is that the notional principal is never exchanged: only the interest flows circulate, and most often only the net difference between the two legs is settled.

<figure class="guide-figure">
  <div class="gf-title">An interest rate swap: fixed for floating</div>
  <div class="gf-unit">Two parties exchange interest flows on the same reference amount.</div>
  <dl class="gf-roster">
    <div><dt>Party A → Party B</dt><dd>fixed rate (e.g. 4%)</dd></div>
    <div><dt>Party B → Party A</dt><dd>floating rate (SOFR)</dd></div>
  </dl>
  <div class="gf-notes">
    <p>The notional principal is never exchanged: only the interest is, and usually only the net difference between the two legs is settled.</p>
  </div>
  <figcaption><strong>Party A</strong> pays a fixed rate and receives a floating rate; <strong>Party B</strong> does the opposite. The one paying fixed is the "payer": it hedges against a rise in rates. The notional serves only as a basis for the calculation.</figcaption>
</figure>

Take the fixed rate in the example above. If the lender charges SOFR plus one percentage point and the swap pays the company the same SOFR, the annual borrowing cost comes to **5%** (SOFR + 1% + 4% − SOFR). This assumes the principal amounts, reset dates and interest calculation conventions match.

Global turnover in over-the-counter interest rate derivatives averaged **$7,853 billion a day** in April 2025, according to the [Bank for International Settlements (BIS)](https://www.bis.org/publications/202509-commentary-otc-derivatives-0). How much of that was swaps?

[Table 1 of the Triennial Survey](https://www.bis.org/publications/triennial-survey/rpfx25-ir-annex-2606.pdf#page=3) adjusts for double counting. Rounded to the nearest billion dollars, overnight index swaps (OIS) averaged **$5,113 billion** a day and other swaps **$1,868 billion**. Together, they accounted for **(5,113 + 1,868) ÷ 7,853 ≈ 88.9%** of daily turnover.

## The swap rate and its curve

How is the fixed rate of a swap set? At a level such that, at the outset, the contract is worth nothing to either party: this is the swap rate, the one that equalizes the expected value of the fixed and floating flows. By construction, it therefore embeds the path the market expects for the floating rate over the whole life of the contract. A ten-year swap rate sums up in a single number what the market thinks about short rates for the coming decade.

Linking the swap rates of all maturities gives the swap curve, a benchmark parallel to that of government bonds. The two curves track each other closely, but the gap between them, discussed below, carries valuable information. For banks and corporates, the swap curve is often the most direct pricing reference, because it reflects the real cost of hedging rather than the yield of a particular security.

## OIS: the risk-free rate and bets on the central bank

One family of swaps deserves special attention, the [OIS](/en/glossary/ois/), for Overnight Index Swap. Its floating leg is not a three-month rate but the overnight rate compounded over the period, SOFR in the United States. Because that overnight rate tracks the central bank's policy rate very closely, an OIS quote directly reveals what the market expects of monetary policy. Reading the OIS curve means reading the bets on coming rate hikes and cuts, central-bank meeting by meeting.

The OIS plays a second role, more technical but fundamental: it serves as the "risk-free" rate for discounting the future flows of derivatives. Since the 2008 crisis, which showed that banks were not risk-free among themselves, the market has abandoned LIBOR in favour of OIS discounting. It is invisible plumbing, but it underpins the valuation of trillions of contracts.

## From LIBOR to SOFR: the great shift

Many dollar swaps once used [LIBOR](/en/glossary/libor/) for their floating leg. The rate was calculated from submissions by a panel of banks. The [US dollar LIBOR panel ceased at the end of June 2023](https://www.fca.org.uk/news/news-stories/us-dollar-libor-panel-has-now-ceased). Synthetic **one-, three- and six-month** settings continued for legacy contracts during the transition. The FCA records their [last publication on September 30, 2024](https://www.fca.org.uk/news/press-releases/end-libor). [SOFR](/en/glossary/sofr/) is based on repurchase agreements backed by Treasuries. Our [repo and SOFR guide](/en/guides/read-repo-market-sofr/) explains how it is calculated.

The shift is not just a change of name. LIBOR embedded a bank-risk premium and existed for several maturities; SOFR is an overnight rate based on secured transactions, without LIBOR’s unsecured bank-credit component. The whole edifice of swaps had to be rebuilt on this new foundation, and once-common instruments, such as forward rate agreements, have virtually disappeared in the post-LIBOR world. It is one of the largest market overhauls ever undertaken, and it happened almost without a hitch.

## The swap spread: swaps and Treasuries

The [swap spread](/en/glossary/swap-spread/) is the fixed swap rate minus the yield on a Treasury of the same maturity. The [BIS documented negative spreads at several US maturities in 2015](https://www.bis.org/publications/recent-dislocations-fixed-income-derivatives-markets). Check the sign for the actual date and tenor.

<figure class="guide-figure">
  <div class="gf-title">Two ways the swap spread can fall</div>
  <div class="gf-unit">Hypothetical example, ten-year rates</div>
  <dl class="gf-grid">
    <div><dt>Only the Treasury yield rises</dt><dd>Swap 4.25% − Treasury 4.50% = <b>−25 bp</b></dd></div>
    <div><dt>Only the swap rate falls</dt><dd>Swap 4.05% − Treasury 4.30% = <b>−25 bp</b></dd></div>
  </dl>
  <figcaption>The starting spread is 4.25% minus 4.30%, or −5 bp. Raising the Treasury yield or cutting the swap rate by 20 bp gives the same −25 bp spread. The BIS documents both mechanisms.</figcaption>
</figure>

The [BIS](https://www.bis.org/publications/negative-interest-rate-swap-spreads-signal-pressure-government-debt-absorption) describes two channels. Additional government bond supply can raise yields when dealers have limited capacity to hold the bonds. Strong demand to receive fixed in swaps can drive down the fixed swap rate. Financing a Treasury in repo uses balance-sheet capacity. A swap creates counterparty exposure and can require margin. The cost comparison depends on those funding and hedging terms.

## Clearing and margin: the safeguard that can bite

After 2008, regulators sought to reduce the risk that a counterparty default on a swap would spread. The answer was central clearing: most standardized swaps now pass through a clearing house, a [central counterparty](/en/glossary/ccp/) that steps between the two parties and guarantees the flows. In exchange, it demands margin: an initial margin posted as collateral, and a variation margin marked to market every day.

This setup makes the system safer in normal times, but it introduces a fragility channel. When rates move violently, variation-margin calls explode, and participants must find cash immediately to meet them. If they do not have it on hand, they sell assets, often the most liquid ones, which can amplify the initial shock. Margin protects against counterparty risk, but it transmits liquidity risk. This is exactly the mechanism that nearly took down the UK debt market.

## When swaps break: the UK LDI spiral

In 2022, British pension funds heavily practised liability-driven investment, or [LDI](/en/glossary/ldi/): to hedge their very long-term obligations, they held gilts and leveraged interest rate swaps. As long as rates rose slowly, all was well. On 23 September 2022, an unfunded budget sent gilt yields soaring at an unprecedented pace.

<figure class="guide-figure">
  <div class="gf-title">The 2022 LDI spiral</div>
  <div class="gf-unit">How a rate shock turns into forced sales of sovereign debt.</div>
  <ol class="gf-flow">
    <li><b>Gilt yields</b><span>soar</span></li>
    <li><b>Margin calls on</b><span>swaps and repo</span></li>
    <li><b>Forced gilt sales</b><span>to raise cash</span></li>
    <li><b>Yields rise</b><span>still further</span></li>
  </ol>
  <div class="gf-notes">
    <p>Broken on 28 September 2022 by the Bank of England, buying gilts in emergency. Source: BoE.</p>
  </div>
  <figcaption>Each rise in yields triggered margin calls, which forced gilt sales, which pushed yields higher still. The <strong>Bank of England</strong> broke the loop on 28 September 2022 with a backstop of up to £65 billion in purchases. Source: BoE.</figcaption>
</figure>

The loop was under way: rising yields, margin calls on leveraged positions, gilt sales to find cash, further yield rises. Within days, a pension-hedging problem threatened the country's financial stability. The Bank of England had to intervene in emergency on 28 September 2022, buying gilts to break the spiral. This episode remains the textbook case of the risk that leveraged swaps pose to sovereign debt, a risk the UK regulator is still trying to defuse, as we described in our article on [deleveraging the gilt market](/en/analysis/gilts-repo-leverage-bank-of-england/).

## Reading swaps in practice

Interest rate swaps offer several layers of reading. The swap curve gives, better than any other instrument, the price at which the market exchanges rate risk at each maturity. The OIS curve, more precisely, reads as a permanent poll on the central bank's coming decisions. The swap spread says less about credit risk than about the state of bank balance-sheet constraints, and a sharp move can signal an arbitrage unwind. Finally, the margin mechanism is the channel through which a rate shock becomes a liquidity shock: watching who is leveraged on swaps, and with what collateral cushion, means watching the next possible accident.

A swap agreed in April counts towards turnover on its trade date. If it is still open at the end of June, its reference amount also counts towards the [notional amount outstanding reported by the BIS](https://data.bis.org/topics/OTC_DER) on that date. To estimate the cost of replacing that swap at current rates, look at its market value.

## Sources and further reading

- [BIS, April 2025 Triennial Survey of OTC interest rate derivatives, Table 1](https://www.bis.org/publications/triennial-survey/rpfx25-ir-annex-2606.pdf#page=3)
- [BIS, definitions of notional amounts outstanding and market values](https://data.bis.org/topics/OTC_DER)
- [Bank for International Settlements, "Beyond LIBOR: a primer on the new benchmark rates"](https://www.bis.org/publ/qtrpdf/r_qt1903e.pdf): the transition to risk-free rates.
- [Federal Reserve Bank of New York, Secured Overnight Financing Rate (SOFR)](https://www.newyorkfed.org/markets/reference-rates/sofr): the reference rate for dollar swaps.
- [Bank of England, gilt market operation, 28 September 2022](https://www.bankofengland.co.uk/news/2022/september/bank-of-england-announces-gilt-market-operation): the response to the LDI crisis.
- l0g, [Gilts: deleveraging before the next accident](/en/analysis/gilts-repo-leverage-bank-of-england/) and [Basis trade: at its peak per the Fed, moribund per the market](/en/analysis/the-fed-on-the-basis-trade/).
- Related guides: [Reading the repo market and SOFR](/en/guides/read-repo-market-sofr/) and [Reading the Treasury market](/en/guides/read-us-treasuries-market/).
</content>
