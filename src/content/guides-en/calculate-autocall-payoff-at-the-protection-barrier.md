---
title: "How to calculate an autocall’s payout at the protection barrier"
description: "Compare two EURO STOXX 50 closes one point apart. Use an actual JPMorgan note to calculate principal, the final coupon and the cash due at maturity."
summary: "Two notes with $2,000 face value pay $2,043.75 just above the barrier. One index point lower, the holder receives about $1,699.68. The terms determine both the final coupon and how much principal is repaid."
pubDate: 2026-12-29T08:10:00+01:00
sourceGuide: "calculer-remboursement-autocall-barriere-protection"
sourceUpdatedDate: 2026-12-29T08:10:00+01:00
category: marches
tags: ["autocall","structured notes","markets","methodology"]
draft: false
---

Two JPMorgan notes with a face value of $1,000 each would pay **$2,043.75** at maturity if the EURO STOXX 50 closed at **4,862**. At **4,861**, the holder would receive about **$1,699.68**. One index point changes the final payment by **$344.07**. The difference comes from a threshold in the contract: the full principal is payable if the final close reaches **4,861.915**. [S01](#source-S01)

The issue terms are real. The two closes are hypothetical and assume that the notes have survived to maturity and that the issuer or guarantor meets its obligations. Amounts are in US dollars, before tax and excluding earlier coupons.

## Find the three payment tests in the pricing supplement

JPMorgan Chase Financial Company LLC priced the notes on March 6, 2026. The issue is identifiable by **CUSIP 46660MH99**. JPMorgan Chase & Co. guarantees its subsidiary’s obligations. The underlying is the **EURO STOXX 50 (SX5E)**. The pricing supplement sets the initial index level at **5,719.90**, principal at **$1,000 per note** and scheduled maturity on **March 9, 2029**. Its *Key Terms* section sets out three separate decisions. [S01](#source-S01)

1. **Quarterly interest.** While the notes are outstanding, a review-date close at or above **85% of the initial level** earns **$21.875 per note**, or 2.1875% of principal for the quarter. A close below the threshold earns nothing for that observation. The terms provide no catch-up payment for a missed coupon. [S01](#source-S01)
2. **Automatic redemption.** On an eligible call date, a close at or above **5,719.90** triggers repayment of principal plus that observation’s coupon. The investment ends there. September 7, 2026 is the first scheduled date on which a call can be triggered. The first and final review dates are excluded from the call test. [S01](#source-S01)
3. **Principal at maturity.** If the notes remain outstanding, the close on the scheduled final review date, **March 6, 2029**, determines the maturity payment. Here the principal trigger equals the interest barrier: **5,719.90 × 0.85 = 4,861.915**. An earlier dip below that level can cost a coupon if it falls on a review date. The final principal test still uses the closing level on the final review date. Scheduled dates are subject to the postponement provisions in the terms. [S01](#source-S01)

## Calculate the cash payment on either side of 4,861.915

Use **$2,000 face value**, or two notes bought at issue. When the final coupon is payable, it amounts to **2 × $21.875 = $43.75**. Using two notes gives a coupon in whole cents. Keep the barrier at its stated three-decimal precision for the comparison, then round the displayed payment to cents. [S01](#source-S01)

| Final close (points) | Cash at maturity |
| ---: | ---: |
| 4,862 | **$2,043.75** |
| 4,861.915 (barrier) | **$2,043.75** |
| 4,861 | **$1,699.68** |

**At 4,862**, the index has fallen since pricing but finishes above the barrier. Both notes repay face value and earn the final coupon. An exact tie gives the same answer because the contractual comparison includes equality. [S01](#source-S01)

**At 4,861**, the holder misses the last coupon. The principal payment also reflects **the entire index decline from 5,719.90**. Multiply the original investment by the fraction of the index level that remains: **$2,000 × 4,861 ÷ 5,719.90 ≈ $1,699.68**. Of the **$344.07** difference between the two payments, **$300.32** is lost principal and **$43.75** is the missed coupon. The holder bears the decline all the way from the initial level, including the first fifteen percentage points. [S01](#source-S01)

<figure class="guide-figure gf-compact">
  <div class="gf-title">Maturity payment · USD</div>
  <div class="gf-diagram" style="--gf-w:420;--gf-h:207;--gf-top:13">
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 13 420 207" role="img" aria-labelledby="autocall-en-title autocall-en-desc" style="display:block;width:100%;height:auto">
      <title id="autocall-en-title">The jump in the maturity payment at 85%</title>
      <desc id="autocall-en-desc">For two notes, payment rises toward 1,700 dollars from below the barrier. At 85% of the initial level it jumps to 2,043.75 dollars and stays there above the barrier.</desc>
      <path d="M56 178H382 M219 42V193" stroke="var(--color-line-strong)" stroke-dasharray="3 4" fill="none"/>
      <path d="M56 178L219 126" stroke="var(--color-accent)" stroke-width="2.6" fill="none"/>
      <path d="M219 36.625H382" stroke="var(--color-signal)" stroke-width="2.6" fill="none"/>
      <circle cx="219" cy="126" r="4.3" stroke="var(--color-accent)" stroke-width="2.2" fill="var(--color-ink)"/>
      <circle cx="219" cy="36.625" r="4.3" fill="var(--color-signal)"/>
    </svg>
    <span style="--x:56;--y:148">1,500</span>
    <span class="gf-left" style="--x:240;--y:126">1,700</span>
    <span class="gf-right gf-highlight" style="--x:380;--y:61">2,043.75</span>
    <span style="--x:56;--y:203">75%</span>
    <span class="gf-em" style="--x:219;--y:203">85%</span>
    <span style="--x:382;--y:203">95%</span>
  </div>
  <figcaption>Final index level as a share of its initial level. The open circle marks the limit from below. The filled dot is the payment due at the barrier, including the final coupon. Two notes, no earlier call. Calculated from JPMorgan’s pricing supplement.</figcaption>
</figure>

## Add earlier coupons to measure the holding-period result

The table shows the last cash payment. To measure a holder’s gain or loss, add coupons actually received and subtract the purchase price. Suppose the two notes have already paid **four coupons of $43.75**, or **$175** in total. With the same prior history, total cash received would be **$2,218.75** under the higher close and about **$1,874.68** under the lower close. Against a $2,000 purchase at issue, that is a **$218.75 gain** or a **$125.32 loss**, before tax. Four earlier coupons are an assumption for this example. [S01](#source-S01)

To reproduce the table in a spreadsheet, put the final closing level in A2 and enter the following formula.

```text
=IF(A2>=4861.915,
    2043.75,
    2000*A2/5719.90)
```

This calculates only the maturity cash payment on two surviving notes. An earlier automatic call ends the contract on its own schedule. A holder who sells before maturity receives the resale price. [S01](#source-S01) [S02](#source-S02)

When comparing another autocall, check the exact underlying, when the barrier is observed, which side includes equality and whether missed coupons can be recovered. Index design also matters. Our [analysis of decrement indices in structured products](/en/analysis/structured-products-decrement-indices-savings-risk/) follows a note linked to an index with a built-in deduction.

## Sources

<ol class="sources-list" role="list">
<li id="source-S01">
<span class="source-meta">S01 · JPMorgan Chase Financial Company LLC · SEC EDGAR · Published: 2026-03-06 · Accessed: 2026-12-29</span>
<a href="https://www.sec.gov/Archives/edgar/data/1665650/000191870426006842/form424b2.htm" target="_blank" rel="noopener noreferrer">Final pricing supplement for EURO STOXX 50 autocallable notes, CUSIP 46660MH99</a>
<details><summary>Passages and scope</summary><p>Pricing supplement dated March 6, 2026. Cover, Key Terms and How the Notes Work. The closing level and trigger are contractual inputs. The two final closes in this guide are illustrative.</p></details>
</li>
<li id="source-S02">
<span class="source-meta">S02 · SEC · Investor.gov · Published: 2015-01-12 · Accessed: 2026-12-29</span>
<a href="https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-76" target="_blank" rel="noopener noreferrer">Investor Bulletin: Structured Notes</a>
<details><summary>Passages and scope</summary><p>Sections on payoff structures, credit risk and liquidity. The specific tests and payment amounts come from the pricing supplement.</p></details>
</li>
</ol>
