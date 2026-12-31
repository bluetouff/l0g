---
title: "Margin calls: collateral and liquidity spirals"
description: "Distinguish initial margin, variation margin and financing haircuts. Calculate a funding shortfall and the asset sales required under explicit assumptions."
summary: "Margins and haircuts protect counterparties against losses while creating time-specific liquidity needs. A fall in collateral value or a higher haircut reduces borrowing capacity and can require cash mobilisation or asset sales."
pubDate: 2026-10-19T10:40:00+02:00
sourceGuide: "comprendre-les-appels-de-marge-et-le-collateral"
sourceUpdatedDate: 2026-10-19T10:40:00+02:00
tags: ["liquidity", "collateral", "derivatives", "risk"]
category: marches
draft: false
---

A position can retain positive net value while requiring an immediate payment its holder struggles to fund. The gap between portfolio value and cash available before a settlement deadline depends on timing and collateral eligibility. Margin calls make that constraint visible.

This guide distinguishes the mechanisms before bringing them together in a funding-risk analysis. Its numerical case is **hypothetical**, covering a secured position in millions of currency units (CU million). Haircuts are teaching assumptions, rather than representations of a regulatory requirement or a particular market convention.

## Identify the protection being required

**Variation margin** settles or collateralises changes in an exposure’s value under the relevant agreement. **Initial margin** addresses potential losses during the period needed to close or replace a position after default. Their different purposes explain why a variation payment can coexist with an additional initial-margin requirement. The [CPMI-IOSCO principles for financial market infrastructures](https://www.bis.org/committees/cpmi/pfmi/overview) set out the role of collateral and central-counterparty margins.

In secured financing, a **haircut** reduces the collateral value used to determine the loan amount. Under our convention, a 10% haircut on collateral worth 100 permits borrowing of 90. The mechanism provides protection, but its exact calculation must follow the contract. The [repo guide](/en/guides/read-repo-market-sofr/) explains the relevant financing transactions.

Central clearing organises exposures and default management. It also requires members to deliver the right eligible asset, in the right currency, on time. For uncleared derivatives, [BCBS-IOSCO standards](https://www.bis.org/committees/bcbs/basel-framework/standard/mgn?allChapters=true) establish a separate framework, whose application depends on the relevant rules and agreements.

## Calculate the reduction in borrowing capacity

The initial position holds **100 CU million of collateral**, funded by **90 of debt** and **10 of equity**. Permitted debt equals **(1 − haircut) × collateral value**. Now assume the price falls **5%** and the haircut rises from **10% to 20%**. Collateral is worth 95 and debt capacity falls to **76**, calculated as 0.80 × 95.

With debt still at 90, the holder must reduce financing by **14 CU million**, or provide enough additional eligible collateral under the lender’s terms. The position’s net value before costs and transactions remains **5**: 95 − 90. The funding shortfall of 14 and value loss of 5 answer different questions.

<figure class="guide-figure">
  <div class="gf-title">Borrowing capacity falls from 90 to 76</div>
  <div class="gf-unit">Hypothetical collateral · millions of currency units</div>
  <ul class="gf-bars">
    <li class="gf-bar-row">
      <div class="gf-label"><span>100 · 10% haircut</span><b>Capacity 90</b></div>
      <span class="gf-meter gf-meter-split" aria-hidden="true"><span style="--gf-width:90%;--gf-fill:var(--color-signal)"></span><span style="--gf-width:10%;--gf-fill:var(--color-muted)"></span></span>
    </li>
    <li class="gf-bar-row">
      <div class="gf-label"><span>95 · 20% haircut</span><b>Capacity 76</b></div>
      <span class="gf-meter gf-meter-split" aria-hidden="true"><span style="--gf-width:76%;--gf-fill:var(--color-signal)"></span><span style="--gf-width:19%;--gf-fill:var(--color-muted)"></span></span>
    </li>
    <li class="gf-bar-row">
      <div class="gf-label"><span>Initial debt of 90</span><b>Shortfall 14</b></div>
      <span class="gf-meter gf-meter-split" aria-hidden="true"><span style="--gf-width:76%;--gf-fill:var(--color-signal)"></span><span style="--gf-width:14%;--gf-fill:var(--color-accent)"></span></span>
    </li>
  </ul>
  <div class="gf-result">Repayment due · 90 − 0.80 × 95 = 14</div>
  <figcaption>After a 5% price drop, the amount deducted from collateral rises from 10 to 19 (grey). Pink marks the portion of debt above the new borrowing limit. l0g calculations. <a href="https://www.fsb.org/uploads/P101224-1.pdf">Liquidity framework: FSB</a>.</figcaption>
</figure>

Decompose the funding reduction in a specified order. Keeping the original 10% haircut, the lower price would permit debt of 85.5, a **4.5** reduction. Raising the haircut to 20% on collateral worth 95 removes another **9.5** of capacity. Together they explain the **14** shortfall. Reversing the sequence would allocate the interaction differently while reaching the same final borrowing limit.

## Solve for asset sales when cash is scarce

Transferring 14 from another liquidity pocket would repay the difference while preserving the collateral position. Selling part of that same collateral creates an additional constraint: each sale repays debt but also removes some of the remaining security. Both effects belong in the calculation.

Let x be sale proceeds applied entirely to debt repayment, with unchanged prices and no costs. The condition becomes **90 − x ≤ 0.80 × (95 − x)**, requiring **x ≥ 70**. Selling 70 leaves collateral of 25 and debt of 20, exactly an 80% financing ratio. Selling only 14 would leave collateral of 81 and debt of 76, against a borrowing limit of 64.8.

The difference between the cash transfer and the required sale illustrates balance-sheet contraction under leverage. In this case, net value of 5 survives because prices are assumed constant and trading is frictionless. Price impact, fees or further haircut changes would alter the result. The example describes a position, without claiming to represent the holder’s whole balance sheet or its other resources.

## Connect funding liquidity with market liquidity

**Funding liquidity** is the ability to obtain the resources needed to carry or settle a position. **Market liquidity** concerns trading an asset with limited transaction cost and price impact. Brunnermeier and Pedersen examine their interaction in [*Market Liquidity and Funding Liquidity*](https://www.princeton.edu/~markus/research/papers/liquidity.pdf), published in the *Review of Financial Studies* in 2009.

Their model provides a framework for a possible sequence: tighter financing, position reductions, reduced intermediation capacity and worsening market conditions. Establishing such a loop in a real episode requires evidence about calls, sales and available depth. High volatility and large margin requirements occurring together provide a clue, while a causal claim needs further support.

Variation payments transfer liquidity between participants. Recipients can have different uses, currencies, deadlines and reinvestment channels from those making the payments. Aggregate liquidity can therefore coexist with local shortages. The [BCBS-CPMI-IOSCO review of margining practices](https://www.bis.org/publications/review-margining-practices) examines movements during the March 2020 stress episode.

## Build a usable liquidity schedule

Start with obligations: amount, deadline, currency, eligible asset and counterparty. Match them against resources that can actually be mobilised, separating available cash, unencumbered assets, already pledged collateral and conditionally available credit lines. An asset pledged elsewhere cannot automatically fund a new call.

A stress scenario should combine factors that could occur together: price changes, higher initial margin, haircuts, withdrawal of financing and transfer delays. The [FSB’s final report on liquidity preparedness](https://www.fsb.org/uploads/P101224-1.pdf) addresses governance, scenario design and collateral management. An operational assessment also specifies authorised staff, accounts and mobilisation times.

This extends the guides to [interest-rate swaps](/en/guides/read-interest-rate-swaps/) and [ETFs](/en/guides/read-etfs-creation-redemption-arbitrage/). An economically sensible hedge or attractive arbitrage can still require intermediate financing. Resilience depends on the path of payments as well as their final balance.

## Sources and limitations

Standards establish protective objectives; research and policy reports investigate their interaction with liquidity. The financing case is a balance-sheet calculation with unchanged debt before adjustment, divisible collateral, fixed prices and no costs. It calibrates no real institution. Conclusions about solvency or resilience would require the complete balance sheet, contractual terms and effective access to resources.
