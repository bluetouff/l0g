---
title: "Reading the carry trade: borrow low, invest high, and manage the unwind"
description: "How the yen carry trade works, why leverage amplified the August 2024 sell-off and how the l0g Yen Carry Monitor gauges the risk of an unwind."
summary: "A carry trade involves borrowing in a low-interest currency such as the yen to invest in a higher-yielding asset. A rise in the yen can wipe out the income earned from the interest rate gap. If investors have borrowed heavily, losses can force them to sell assets to repay their loans."
pubDate: 2026-07-10T09:00:00+02:00
updatedDate: 2026-12-16T16:31:33+01:00
sourceGuide: "lire-le-carry-trade"
sourceUpdatedDate: 2026-12-16T16:31:33+01:00
tags: ["carry trade", "fx", "rates", "macro", "markets"]
category: marches
draft: false
---

*In August 2024, investors who had borrowed yen were buying the currency back as it rose. Why pay more to get out of a trade? A lender can demand more collateral long before the investment pays its interest.*

## The principle: capturing a rate gap

In a [carry trade](/en/glossary/carry-trade/), an investor borrows at a low rate in one currency, the [funding currency](/en/glossary/devise-de-financement/), and exchanges the proceeds for another currency to earn a higher return. The loan is still due in the original currency. The exchange rate at repayment can determine whether the trade makes money.

Consider a **hypothetical one-year trade**. An investor borrows the equivalent of $100 in yen at a fixed rate of 1%, converts the proceeds into dollars and invests them at 4%. Assume the investment pays back principal and interest in full, the currency exposure is unhedged and there are no fees or taxes.

## Funding and target currencies

After a year the investor has **$104**. At an unchanged exchange rate, buying enough yen to repay the loan with interest costs $101. That leaves a $3 gain.

If each yen now buys 5% more dollars, repayment costs $101 × 1.05, or $106.05. The investor **loses $2.05** even though the investment paid in full.

<figure class="infographic" style="max-width:26rem;margin-inline:auto;padding-bottom:0.75rem">
<svg viewBox="0 0 360 232" role="img" aria-label="One-year result for $100 borrowed in yen. A $3 gain at unchanged exchange rates, break-even if the yen rises 2.97%, a $2.05 loss at 5%." xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:var(--font-read,system-ui)">
  <rect width="360" height="232" rx="10" fill="var(--color-surface,#121419)"></rect>
  <text x="18" y="26" fill="var(--color-bright,#f5f6f8)" font-size="15" font-weight="600">One-year gain or loss in dollars</text>
  <path d="M46 55H316 M46 79H316 M46 103H316 M46 151H316 M46 175H316" stroke="var(--color-line,#2a2c33)" fill="none"></path>
  <path d="M46 127H316" stroke="var(--color-muted,#8b909b)"></path>
  <g fill="var(--color-paper,#e7e9ee)" font-size="13.5" text-anchor="end">
    <text x="36" y="60">+3</text>
    <text x="36" y="84">+2</text>
    <text x="36" y="108">+1</text>
    <text x="36" y="132">0</text>
    <text x="36" y="156">−1</text>
    <text x="36" y="180">−2</text>
  </g>
  <path d="M46 55L206.4 127" stroke="var(--color-signal,#5eead4)" stroke-width="2.5"></path>
  <path d="M206.4 127L316 176.2" stroke="var(--color-down,#ff4d87)" stroke-width="2.5"></path>
  <path d="M206.4 89V182" stroke="var(--color-muted,#8b909b)" stroke-dasharray="3 3"></path>
  <circle cx="46" cy="55" r="3.5" fill="var(--color-signal,#5eead4)"></circle>
  <circle cx="206.4" cy="127" r="4" fill="var(--color-bright,#f5f6f8)"></circle>
  <circle cx="316" cy="176.2" r="3.5" fill="var(--color-down,#ff4d87)"></circle>
  <g fill="var(--color-bright,#f5f6f8)" font-size="13.5" text-anchor="middle">
    <text x="206.4" y="71">Break-even at +2.97%</text>
    <text x="46" y="198">0</text>
    <text x="100" y="198">1</text>
    <text x="154" y="198">2</text>
    <text x="208" y="198">3</text>
    <text x="262" y="198">4</text>
    <text x="316" y="198">5</text>
    <text x="180" y="218">Rise in the dollar value of the yen (%)</text>
  </g>
</svg>
<figcaption>Illustrative calculation by l0g. Each percentage point the yen gains adds $1.01 to the repayment. The $3 gain disappears when the yen rises by 3 ÷ 101, or about 2.97%.</figcaption>
</figure>

The relevant rates are the cost of borrowing yen and the return available on a dollar investment over the same period. Central bank policy rates provide reference points. A bank may charge a borrower a spread over its own cost of funds.

## A bet on calm: the carry as a short-volatility trade

Traders sometimes compare earning carry to selling volatility. A sudden currency move can wipe out months of interest income in hours. Direction matters here. In our example a *weaker* yen actually benefits the investor by making the loan cheaper to repay.

Implied volatility from dollar-yen options reflects the size of the currency swings priced into those contracts. The [VIX](/en/glossary/vix/) measures a different risk. It draws on options on the S&amp;P 500 equity index.

## Leverage, the accelerator both ways

Suppose the investor sets aside $10 of equity to support the $100 position. With exposure equal to ten times that capital, a $2.05 loss consumes **20.5% of the equity**. Leverage also magnifies the gain when the exchange rate moves in the investor’s favour.

A fund can borrow against securities in the [repo market](/en/glossary/repo/). If the collateral falls in value, the lender may ask for more. To meet that margin call on time, the fund may sell whatever it can turn into cash quickly, even assets whose prices have barely moved.

## The unwind: when it all comes undone at once

To unwind the trade early, the investor sells the dollar investment and buys yen to repay the loan. When many borrowers do this at once, their purchases can drive the yen higher. Other investors with outstanding yen loans then face a steeper bill.

On 5 August 2024, the [Nikkei 225 fell 12.4% in a single session](https://indexes.nikkei.co.jp/en/nkave/archives/summary?dt=08052024&idx=nk225). The [Bank for International Settlements](https://www.bis.org/publ/bisbull90.pdf) found that investors unwinding leveraged positions in equities and currencies amplified the initial reaction to weak U.S. data. In the United States, wider gaps between bid and ask prices for options also contributed to [the spike in the VIX](https://www.bis.org/publ/bisbull95.pdf).

## The dials to watch

A stronger yen means borrowers need more dollars to buy back the yen they owe. When the gap between Federal Reserve and Bank of Japan policy rates narrows, income from the trade covers less of that currency loss.

The l0g **Yen Carry Monitor** gives the greatest weight to positioning in yen futures. The [CFTC](/en/glossary/cftc/) publishes a weekly breakdown of non-commercial traders’ positions in its *Legacy* [Commitments of Traders report](/en/glossary/cot/). The monitor compares their current net short position in standard yen futures with the largest net short position recorded over roughly three years.

<figure class="infographic" style="max-width:26rem;margin-inline:auto;padding-bottom:0.75rem">
<svg viewBox="0 0 360 184" role="img" aria-label="Yen Carry Monitor weights. Net short positioning in yen futures, 45%. Yen strength over four weeks, 35%. Narrower Fed-BoJ rate gap, 20%." xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:var(--font-read,system-ui)">
  <rect width="360" height="184" rx="10" fill="var(--color-surface,#121419)"></rect>
  <text x="20" y="27" fill="var(--color-bright,#f5f6f8)" font-size="15" font-weight="600">Yen Carry Monitor weights</text>
  <g fill="var(--color-paper,#e7e9ee)" font-size="13.5">
    <text x="20" y="58">Net short positioning in yen futures</text>
    <text x="20" y="102">Yen strength over four weeks</text>
    <text x="20" y="146">Narrower Fed-BoJ rate gap</text>
  </g>
  <g fill="var(--color-signal,#5eead4)" font-size="14" font-weight="600" text-anchor="end">
    <text x="340" y="58">45%</text>
    <text x="340" y="102">35%</text>
    <text x="340" y="146">20%</text>
  </g>
  <g fill="var(--color-line,#2a2c33)">
    <rect x="20" y="67" width="320" height="7" rx="2"></rect>
    <rect x="20" y="111" width="320" height="7" rx="2"></rect>
    <rect x="20" y="155" width="320" height="7" rx="2"></rect>
  </g>
  <g fill="var(--color-signal,#5eead4)">
    <rect x="20" y="67" width="144" height="7" rx="2"></rect>
    <rect x="20" y="111" width="112" height="7" rx="2"></rect>
    <rect x="20" y="155" width="64" height="7" rx="2"></rect>
  </g>
</svg>
<figcaption>The <a href="/en/methodology/yen-carry/">l0g methodology</a> assigns each component a score from 0 to 100 before applying these weights. The result measures how vulnerable the trade is to a reversal.</figcaption>
</figure>

Our [yen futures case study](/en/analysis/yen-163412-net-short-contracts-before-shock/) shows why the reporting date matters. A report published after a sharp currency move can still reflect positions held before it.

Implied volatility in currency options and the prospect of [foreign exchange intervention](/en/glossary/intervention-de-change/) provide useful context. The score excludes both implied volatility and any presumed intervention threshold.

## Reading the carry in practice

At the end of the year our investor can compare the yen’s appreciation with the 2.97% break-even point. Earlier in the trade, a more pressing question may be how much cash is available before the next margin call.

Two funds exposed to the same move in the yen may face very different deadlines and collateral requirements. When the index rises, check which component moved and when it was measured. A new positioning report and a move in the exchange rate may describe different moments in the market.

## Sources and further reading

- [Bank of Japan, monetary policy decisions](https://www.boj.or.jp/en/mopo/mpmdeci/index.htm): the path of Japanese rates, the bedrock of the [yen carry](/en/glossary/yen-carry/).
- [CFTC, Commitments of Traders](https://www.cftc.gov/MarketReports/CommitmentsofTraders/index.htm): speculative positioning on the yen and currencies.
- l0g, [Yen carry trade: the fuse in Japanese bonds](/en/analysis/the-yen-carry-trade/) and [Dollar-yen: the unwind risk](/en/analysis/dollar-yen-intervention-carry-unwind/).
- Related guides: [Reading VIX and MOVE volatility](/en/guides/read-vix-move-volatility/), [Reading the CFTC COT report](/en/guides/read-cftc-cot-report/) and [Reading the dollar: DXY and cross-currency basis](/en/guides/read-dollar-dxy-cross-currency-basis/).
