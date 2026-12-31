---
title: "How to assess a bank’s financial health"
description: "Silicon Valley Bank failed in 48 hours. Learn how to compare capital and liquidity ratios, spot unrealized losses and assess the risks of uninsured deposits."
summary: "A bank can fail if its capital cannot absorb losses or if it runs out of cash to meet withdrawals. Silicon Valley Bank faced both risks in 2023. Compare CET1 and leverage ratios with liquidity measures such as the LCR and NSFR. Then check unrealized losses on bonds and how much funding comes from uninsured deposits."
pubDate: 2026-07-10T14:00:00+02:00
updatedDate: 2026-12-31
sourceGuide: "lire-la-solidite-d-une-banque"
sourceUpdatedDate: 2026-12-31
tags: ["banks", "regulation", "liquidity", "risk", "markets"]
category: fed
draft: false
---

*In March 2023, [Silicon Valley Bank ran out of cash in two days](https://www.federalreserve.gov/publications/2023-April-SVB-Key-Takeaways.htm). How could a bank with apparently ample capital run short of cash so quickly? The answer lies in the losses on its bond portfolio and the speed at which its depositors could move their money.*

## Solvency and liquidity

Solvency depends on how much equity the bank has to absorb losses before depositors’ money is at risk. Liquidity is about timing. If customers demand their money today, can the bank pay them without selling assets at a steep discount?

A bank may own assets worth more than its liabilities and still fail during a run. Some assets take time to sell. Depositors can withdraw their funds in hours, forcing the bank to accept lower prices. Selling at a loss then eats into capital and a liquidity crisis can turn into a solvency crisis.

## Capital: how much loss a bank can absorb

Capital is the loss-absorption cushion. The headline measure is the [CET1](/en/glossary/cet1/) ratio, for Common Equity Tier 1: the highest quality capital, essentially common shares and retained earnings, divided by [risk-weighted assets](/en/glossary/apr/). That weighting is crucial: a loan to a fragile company counts for more than a government bond deemed risk-free, so two banks with the same balance-sheet size can face very different capital needs.

The [Basel III](/en/glossary/bale-iii/) framework stacks several requirements. The CET1 minimum is 4.5% of risk-weighted assets, to which a 2.5% conservation buffer is added, lifting the effective floor to 7%. Systemically important banks ([G-SIBs](/en/glossary/g-sib/)) carry an additional surcharge of 1 to 3.5 points, and large banks hold a management buffer above that in practice.

<figure class="guide-figure">
  <div class="gf-title">The capital ladder, as a share of risk-weighted assets</div>
  <div class="gf-unit">CET1 requirements under Basel III, from the minimum to the level actually held.</div>
  <ul class="gf-bars">
    <li class="gf-bar-row">
      <div class="gf-label"><span>CET1 minimum</span><b>4.5%</b></div>
      <span class="gf-meter" aria-hidden="true"><span style="--gf-width:35%;--gf-fill:var(--color-signal)"></span></span>
    </li>
    <li class="gf-bar-row">
      <div class="gf-label"><span>+ conservation buffer</span><b>7.0%</b></div>
      <span class="gf-meter" aria-hidden="true"><span style="--gf-width:54%;--gf-fill:var(--color-amber)"></span></span>
    </li>
    <li class="gf-bar-row">
      <div class="gf-label"><span>+ systemic surcharge (G-SIB)</span><b>up to ~10.5%</b></div>
      <span class="gf-meter" aria-hidden="true"><span style="--gf-width:81%;--gf-fill:var(--color-accent)"></span></span>
    </li>
    <li class="gf-bar-row">
      <div class="gf-label"><span>Level held by large banks</span><b>~12-13%</b></div>
      <span class="gf-meter" aria-hidden="true"><span style="--gf-width:96%;--gf-fill:var(--color-muted)"></span></span>
    </li>
  </ul>
  <div class="gf-notes">
    <p>Sources: Basel Committee, Federal Reserve. G-SIB surcharge of 1 to 3.5 points per bank.</p>
  </div>
  <figcaption>From the <strong>4.5%</strong> minimum to the <strong>7%</strong> effective floor once the conservation buffer is added, up to <strong>10.5%</strong> for systemic banks. Large banks hold an extra cushion in practice. Sources: Basel Committee, Fed.</figcaption>
</figure>

A second safeguard is the [leverage ratio](/en/glossary/ratio-de-levier/). It divides equity by total exposures without weighting them by risk, which stops a bank from looking sound by holding only assets the models deem "risk-free." A bank that scores well on CET1 but poorly on leverage holds little capital relative to its gross size: the dual view is essential.

## Liquidity: surviving a run

The [Liquidity Coverage Ratio (LCR)](/en/glossary/lcr/) divides [high-quality liquid assets](/en/glossary/hqla/) by projected net cash outflows over **30 calendar days** of stress. A bank with $100 million in liquid assets against $100 million in net outflows has an LCR of **100%**. That meets the [Basel minimum](https://www.bis.org/committees/bcbs/basel-framework/standard/lcr/20/inforce/2019-12-15/published/2022-12-08) in normal times. During a crisis the bank can draw on the buffer and fall below 100%, subject to supervisory oversight.

The [Net Stable Funding Ratio (NSFR)](/en/glossary/nsfr/) looks **one year** ahead. It divides available stable funding by the stable funding required for assets and off-balance-sheet exposures. The [minimum is also 100%](https://www.bis.org/publications/fsi-summary-net-stable-funding-ratio-nsfr-executive-summary). A bank can have ample long-term funding and still struggle to meet withdrawals tomorrow.

Check which rules applied at the time. When Silicon Valley Bank failed in March 2023, its parent, SVB Financial Group (SVBFG), was not yet subject to either standardized U.S. ratio. The [Fed’s review](https://www.federalreserve.gov/publications/2023-April-SVB-Federal-Reserve-Regulation.htm) says reduced requirements would have applied from the fourth quarter of 2023. See our analysis of [liquidity rules for regional banks](/en/analysis/us-regional-banks-liquidity-lcr/).

## The trap of unrealized losses: HTM, AFS and AOCI

A rise in rates lowers the market price of a fixed-rate bond, all else equal. In [SVBFG’s U.S. financial statements](https://www.sec.gov/Archives/edgar/data/719739/000071973923000021/sivb-20221231.htm), available-for-sale debt securities ([AFS](/en/glossary/htm-afs/)) appear at fair value. Unrealized losses due to higher rates reduce equity through accumulated other comprehensive income ([AOCI](/en/glossary/aoci/)).

The balance sheet carries held-to-maturity securities ([HTM](/en/glossary/htm-afs/)) at **amortized cost**, net of the allowance for credit losses. SVBFG also disclosed fair value. The difference measures the market discount at year-end even though the bank had yet to realize it in earnings.

<figure class="guide-figure">
  <div class="gf-title">SVB Financial Group’s HTM securities</div>
  <div class="gf-unit">December 31, 2022 · USD millions</div>
  <ul class="gf-bars">
    <li class="gf-bar-row">
      <div class="gf-label"><span>Net amortized cost</span><b>91,321</b></div>
      <span class="gf-meter" aria-hidden="true"><span style="--gf-width:100%;--gf-fill:var(--color-signal)"></span></span>
    </li>
    <li class="gf-bar-row">
      <div class="gf-label"><span>Fair value</span><b>76,169</b></div>
      <span class="gf-meter" aria-hidden="true"><span style="--gf-width:83.408%;--gf-fill:var(--color-amber)"></span></span>
    </li>
  </ul>
  <figcaption>91,321 − 76,169 = <strong>$15,152 million</strong>. Both values appear on the <a href="https://www.sec.gov/Archives/edgar/data/719739/000071973923000021/sivb-20221231.htm">consolidated balance sheet in the 2022 Form 10-K</a>.</figcaption>
</figure>

To reconcile book equity with regulatory capital (CET1), check how the bank treats AOCI. Following their [March 2026 proposal](https://www.federalreserve.gov/aboutthefed/boardmeetings/files/board-memo-basel-gsib-standardized-approach-20260319.pdf#page=10), U.S. regulators [adopted a final rule on December 10, 2026](https://www.federalreserve.gov/newsevents/pressreleases/bcreg20261210a.htm) requiring Category III and IV banking organizations to include certain components of AOCI in CET1. The rule takes effect on **January 1, 2028**.

Eligible banks that previously excluded those items can elect a [five-year transition, Table 1](https://www.federalreserve.gov/aboutthefed/boardmeetings/files/frn-risk-based-capital-20261210.pdf#page=56). They can still offset 100% of the relevant adjustment in 2028. That share drops to 80% in 2029 and falls by 20 percentage points each year until it reaches zero on January 1, 2033. The market discount on HTM securities carried at amortized cost is separate from this AOCI calculation.

## The liability side: where the money comes from, and how fast it leaves

The [FDIC’s standard insurance limit](https://www.fdic.gov/system/files/2024-07/deposit-insurance-at-a-glance-english.pdf#page=2) is **$250,000 per depositor, per insured bank, per ownership category**. A customer who splits $400,000 between two individual accounts in their own name at the same bank still has $150,000 at risk. Concerns about the bank give that customer an incentive to move the uninsured balance quickly.

The share of uninsured deposits is therefore a first-order fragility indicator, as is their concentration. A bank whose depositors are few, connected and alike, as SVB's start-ups and venture funds were, faces a herd-run risk: they hear the same rumour, draw the same conclusion and flee at the same instant. A retail bank with millions of small insured depositors, by contrast, has far stickier funding. Reading the liability side means measuring not only how much the bank owes, but how fast that money can leave.

## The textbook case: Silicon Valley Bank

At year-end 2022, about **94% of SVBFG’s deposits** were uninsured, according to the [Fed’s review, Figure 7](https://www.federalreserve.gov/publications/2023-April-SVB-Evolution-of-Silicon-Valley-Bank.htm). Many clients were drawing down cash to fund their operations. If withdrawals forced the bank to sell bonds, it would have to realize losses on the securities it sold.

<figure class="guide-figure">
  <div class="gf-title">The run on Silicon Valley Bank</div>
  <div class="gf-unit">March 2023 · USD billions</div>
  <dl class="gf-roster">
    <div><dt>March 9 · recorded outflows</dt><dd><b>&gt; 40</b></dd></div>
    <div><dt>March 10 · expected additional outflows</dt><dd><b>≈ 100</b></dd></div>
  </dl>
  <figcaption>The bank closed on March 10. The <a href="https://www.federalreserve.gov/publications/2023-April-SVB-Key-Takeaways.htm">Fed’s review</a> distinguishes the previous day’s withdrawals from management’s forecast.</figcaption>
</figure>

On March 8, SVB announced securities sales and a capital raise. Withdrawals exceeded **$40 billion** the very next day. After the failures, the Fed set up the [BTFP](/en/glossary/btfp/), a facility that lent against eligible securities valued at par.

## Checking a bank’s accounts

Start with the reported CET1 and leverage ratios. Estimate potential withdrawals based on how concentrated deposits are. How much cash can the bank raise from its reserves and by borrowing against available collateral?

If a shortfall remains, identify the bonds the bank would need to sell. Compare likely sale proceeds with their carrying amount to estimate the loss. Deducting the full HTM discount from CET1 would assume that the bank sells the entire portfolio.

## Sources and further reading

- [Federal Reserve, "Review of the Federal Reserve's Supervision and Regulation of Silicon Valley Bank," 28 April 2023](https://www.federalreserve.gov/publications/files/svb-review-20230428.pdf): the Barr report, uninsured-deposit share (~94%) and withdrawal figures.
- [Basel Committee on Banking Supervision, the Basel III framework](https://www.bis.org/bcbs/basel3.htm): capital minimums, LCR and NSFR.
- [Basel Committee, report on the 2023 banking turmoil](https://www.bis.org/bcbs/publ/d555.pdf): lessons from the 2023 failures.
- Basel Committee, [LCR 20](https://www.bis.org/committees/bcbs/basel-framework/standard/lcr/20/inforce/2019-12-15/published/2022-12-08) and [NSFR](https://www.bis.org/publications/fsi-summary-net-stable-funding-ratio-nsfr-executive-summary). [Fed, liquidity requirements for SVBFG](https://www.federalreserve.gov/publications/2023-April-SVB-Federal-Reserve-Regulation.htm).
- SVBFG, [2022 Form 10-K, consolidated balance sheet and securities note](https://www.sec.gov/Archives/edgar/data/719739/000071973923000021/sivb-20221231.htm). [FDIC deposit insurance](https://www.fdic.gov/system/files/2024-07/deposit-insurance-at-a-glance-english.pdf#page=2).
- Fed, OCC and FDIC, [March proposal](https://www.federalreserve.gov/aboutthefed/boardmeetings/files/board-memo-basel-gsib-standardized-approach-20260319.pdf#page=10), [December 10, 2026 decision](https://www.federalreserve.gov/newsevents/pressreleases/bcreg20261210a.htm) and [final rule, pp. 56–57](https://www.federalreserve.gov/aboutthefed/boardmeetings/files/frn-risk-based-capital-20261210.pdf#page=56).
- l0g, [U.S. regional banks: from the 2023 panic to the liquidity reform](/en/analysis/us-regional-banks-liquidity-lcr/).
- Related guides: [Reading net liquidity: reserves, TGA, RRP](/en/guides/read-net-liquidity-tga-rrp/) and [Reading the Fed's H.4.1 balance sheet](/en/guides/read-h41-fed-balance-sheet/).
</content>
