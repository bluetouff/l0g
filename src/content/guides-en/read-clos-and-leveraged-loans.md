---
title: "Reading CLOs and leveraged loans: tranches, waterfall and real risks"
description: "How to read a CLO, assess the loans and overcollateralization tests behind its tranches, and compare US institutional leveraged loans with private credit."
summary: "A CLO finances a pool of leveraged loans. The payment waterfall gives senior creditors priority, while equity investors absorb the first losses. When measuring how much companies owe, adding CLO securities to the loans backing them would count the same financing twice."
pubDate: 2026-07-11T14:00:00+02:00
updatedDate: 2026-12-31
sourceGuide: "lire-les-clo-et-prets-a-effet-de-levier"
sourceUpdatedDate: 2026-12-31
tags: ["credit", "securitization", "markets", "risk"]
category: marches
draft: false
---

*A CLO finances a pool of leveraged loans by issuing several classes of securities. Senior creditors are paid first, while junior investors absorb losses first. To assess the protection of each tranche, look at the collateral, the payment waterfall and the tests in the indenture.*

## The leveraged loan, the raw material

A [leveraged loan](/en/glossary/pret-a-effet-de-levier/) finances a company that already carries substantial debt or has a credit rating below investment grade. Loans in US CLOs often pay a floating rate. On a loan tied to [SOFR](/en/glossary/sofr/), the borrower pays the benchmark rate plus a spread.

Companies use these loans to finance [leveraged buyouts](/en/glossary/lbo/) and refinance existing debt. A key question for lenders is when they can intervene. A [cov-lite](/en/glossary/cov-lite/) loan generally dispenses with [regular tests of financial ratios](https://www.federalreserve.gov/econres/notes/feds-notes/who-owns-us-clo-securities-20190719.html). The agreement can still limit how much additional debt the borrower may take on.

## The CLO, a tranche factory

Alone, a leveraged loan is illiquid and risky. Pooled with hundreds of others in a [CLO](/en/glossary/clo/), it changes nature. The CLO, for Collateralized Loan Obligation, is a [securitization](/en/glossary/titrisation/) vehicle: it buys a portfolio of 150 to 300 loans, and funds that purchase by issuing its own securities, split into tranches of rising risk. CLOs are among the main investors in the leveraged loan market.

<figure class="guide-figure">
  <div class="gf-title">A CLO waterfall: stacked tranches</div>
  <div class="gf-unit">Payments flow down from the top, losses climb from the bottom.</div>
  <div class="gf-series"><span style="--gf-series-color:var(--color-signal)">Payments ↓</span><span style="--gf-series-color:var(--color-accent)">Losses ↑</span></div>
  <dl class="gf-roster">
    <div><dt>Senior AAA</dt><dd>paid first, lowest yield about 60% of the structure</dd></div>
    <div><dt>Mezzanine AA-A</dt><dd>intermediate yield</dd></div>
    <div><dt>Junior BBB-BB</dt><dd>riskier, better paid</dd></div>
    <div><dt>Equity, first loss</dt><dd>highest yield, absorbs the defaults</dd></div>
  </dl>
  <div class="gf-notes">
    <p>Indicative structure. Sources: S&amp;P Global Ratings, Moody&#x27;s.</p>
  </div>
  <figcaption>The loans' cash flows first repay the <strong>senior AAA</strong> tranche, then move down the waterfall. Defaults, in turn, hit the <strong>equity</strong> at the bottom first, which shields the tranches above in exchange for the highest yield. Sources: S&P Global, Moody's.</figcaption>
</figure>

The apparent magic of securitization lies in this hierarchy. Even if the portfolio is made of risky loans, diversification and the order of repayment mean the top tranche takes a loss only if a huge fraction of the loans default at once. That is what earns it a AAA rating, though none of the underlying loans would deserve one. The [equity](/en/glossary/tranche/) tranche, at the bottom, plays the reverse role: it takes the first losses and absorbs the shock, in exchange for the highest yield.

## The waterfall and the protection tests

The heart of a CLO is its waterfall, the order in which money flows. Each quarter, the interest paid by the loans first covers fees and the senior tranche, then descends tranche by tranche, the equity receiving only the residual. Losses follow the reverse path, from the bottom up. This structure would be fragile without safeguards: the overcollateralization tests.

The overcollateralization test compares the adjusted collateral value with the principal of the notes covered by the test. The [Financial Stability Board](https://www.fsb.org/uploads/P220125-1.pdf) reports typical thresholds of **5% to 7.5%** for loans rated CCC+ or lower, depending on the deal. In this [example indenture filed with the SEC](https://www.sec.gov/Archives/edgar/data/1889668/000119312523296697/d509361dex101.htm), the excess above the threshold is subject to a haircut in the numerator. If the adjusted ratio falls below its required level, the waterfall can divert cash from junior holders to repay senior notes.

## CLO and CDO: structural differences since 2008

This is the most widespread confusion, and it must be dispelled. The [CDO](/en/glossary/cdo/) that blew up the system in 2008 shared the CLO's technique, tranched securitization, but not its raw material. The crisis CDOs were backed by subprime mortgages, heavily correlated with one another: when U.S. housing fell, all the loans deteriorated together, and diversification protected nothing. Worse, tranches of CDOs had been re-securitized into other CDOs, piling opacity on leverage.

The CLO, by contrast, is backed by loans to companies spread across dozens of sectors, whose troubles are less synchronized. The concrete result: during the 2008 crisis, no AAA CLO tranche took a loss, while subprime CDOs collapsed. This historical robustness is real and worth recalling against hasty comparisons. It has a limit, though: the past does not guarantee the future, and a shock hitting a large number of companies at once, a severe recession or a technological disruption, would test the diversification on which all confidence in the senior tranches rests.

## The real risks

Rising rates make floating-rate loans more expensive to service. Lighter covenants can also delay intervention by lenders. [Liability management exercises](/en/glossary/lme/), or LMEs, add a measurement problem. A borrower may offer an exchange to some creditors or change the priority of collateral claims. Some transactions already qualify as defaults under agency criteria even if coupons are still being paid. [S&P Global Ratings](https://www.spglobal.com/content/dam/spglobal/corporate/en/images/general/special-editorial/buying-time-post-default-with-private-credit.pdf#page=8) distinguishes missed payments from distressed exchanges.

**Example with 100 borrowers.** Over twelve months, one borrower misses a payment and two others each complete an exchange classified as a default. The payment default rate is **1 ÷ 100 = 1%**. The rate including the exchanges is **(1 + 2) ÷ 100 = 3%**. The three issuers are distinct and the denominator stays the same. For an actual portfolio, check the denominator, treatment of exchanges, and whether the rate counts borrowers or weights them by balances.

## The rivalry with private credit

A company can ask a bank to distribute a loan to a wide group of investors. This is a broadly syndicated loan (BSL). In [private credit](/en/guides/read-private-credit-risk/), the company often negotiates directly with one lender or a small group. CLOs can hold loans from either market. Adding CLO securities to the underlying loans would count the same corporate borrowing twice.

The [Federal Reserve’s November 2026 Financial Stability Report](https://www.federalreserve.gov/publications/2026-november-financial-stability-report-asset-valuations.htm#xtable1-1-sizeofselectedassetmarkets-314ebfa4) gives both loan balances at nominal book value at the end of the second quarter. Its leveraged loan series covers institutional loans without breaking out BSLs separately.

<figure class="guide-figure">
  <div class="gf-title">US leveraged loans and private credit</div>
  <div class="gf-unit">Q2 2026 · Amounts outstanding in USD billions</div>
  <ul class="gf-bars">
    <li class="gf-bar-row">
      <div class="gf-label"><span>Institutional loans</span><b>1,568</b></div>
      <span class="gf-meter" aria-hidden="true"><span style="--gf-width:100%;--gf-fill:var(--color-signal)"></span></span>
    </li>
    <li class="gf-bar-row">
      <div class="gf-label"><span>Private credit</span><b>1,504</b></div>
      <span class="gf-meter" aria-hidden="true"><span style="--gf-width:95.9184%;--gf-fill:var(--color-amber)"></span></span>
    </li>
  </ul>
  <figcaption>The gap is <strong>$64 billion</strong> (1,568 − 1,504). The <a href="https://www.federalreserve.gov/publications/2026-november-financial-stability-report-asset-valuations.htm#xtable1-1-sizeofselectedassetmarkets-314ebfa4">Federal Reserve’s Table 1.1</a> generally excludes bank-held commitments such as credit lines from the leveraged loan figure.</figcaption>
</figure>

Why does the Fed also put each market at about **$1.4 trillion** at the end of 2025? [Figure 1 in a separate Fed study](https://www.federalreserve.gov/econres/notes/feds-notes/private-credit-and-leveraged-loan-markets-similarities-differences-and-substitution-20260811.html#fig1) covers privately held nonfinancial companies. It excludes leveraged loans to public companies. Subtracting that estimate from the $1,568 billion above would give a misleading measure of growth.

When comparing two offers to the same borrower, check whether the company can pay interest in kind ([PIK](/en/glossary/pik/)) by [adding it to the principal](https://www.federalreserve.gov/publications/2026-may-financial-stability-report-borrowing.htm#f4). That preserves cash today and increases the debt to be repaid. See [two prices for the same private loan](/en/analysis/private-credit-one-asset-two-prices/) and our [guide to private credit](/en/guides/read-private-credit-risk/).

## Reading a CLO in practice

To judge a CLO, several dials combine. The price of the underlying loans on the secondary market, tracked by indices such as the Morningstar LSTA, gives the general sentiment on leveraged credit. The cushion in the overcollateralization tests says the margin before a tranche is affected. The share of CCC-rated loans signals the portfolio's quality drift. The proportion of cov-lite loans measures the weakness of protections. And above all, the default rate must be read alongside the restructuring rate, because the former alone now lies by omission. The quality of the manager, finally, matters, since it is the manager who steers the portfolio under stress.

A balanced conclusion is in order. The CLO is not the CDO of 2008, and saying so serves the truth. But it concentrates the credit risk of an unprecedented corporate-debt cycle, in structures that few end investors truly understand, and in a market where the sovereign statistic, the default rate, has become misleading. The past resilience of senior tranches is a fact; the growing fragility of the raw material is another. Reading a CLO means holding both at once.

## Sources and further reading

- [Federal Reserve, November 2026 Financial Stability Report, Table 1.1 and footnote 1](https://www.federalreserve.gov/publications/2026-november-financial-stability-report-asset-valuations.htm#xtable1-1-sizeofselectedassetmarkets-314ebfa4)
- [Federal Reserve, private credit and leveraged loan markets, August 11, 2026, Figures 1–3](https://www.federalreserve.gov/econres/notes/feds-notes/private-credit-and-leveraged-loan-markets-similarities-differences-and-substitution-20260811.html#fig1)
- [Moody's Ratings, 2026 leveraged finance and CLO outlooks](https://www.moodys.com/web/en/us/insights/credit-risk/outlooks/global-leveraged-finance-and-clos.html): issuance and default trends.
- [S&P Global Ratings, U.S. leveraged finance quarterly update](https://www.spglobal.com/ratings/en/regulatory/article/us-leveraged-finance-q1-2026-update-encouraging-discipline-in-recent-deals-lingering-default-risk-in-legacy-vintages-s101683653): discipline in recent deals and risk in older vintages.
- [PineBridge Investments, "2026 Leveraged Finance Outlook"](https://www.pinebridge.com/en/insights/2026-leveraged-finance-outlook): the place of restructurings (LMEs) in default activity.
- [Congressional Research Service, "Leveraged Loans and Collateralized Loan Obligations"](https://www.congress.gov/crs_external_products/IN/PDF/IN11421/IN11421.2.pdf): mechanics and financial-stability issues.
- l0g, [Private credit: one asset, two prices](/en/analysis/private-credit-one-asset-two-prices/) and [The silent contagion of private credit](/en/analysis/the-silent-contagion-of-private-credit/).
- Related guides: [Reading private credit risk](/en/guides/read-private-credit-risk/) and [Reading credit spreads](/en/guides/read-credit-spreads-oas/).
</content>
