---
title: "How to calculate the net return on a merger arbitrage trade"
description: "Take the Exxon–Pioneer spread down to a net return on committed equity. Calculate dividends on both legs, the stock borrow fee and interest on the cash loan."
summary: "On 5,000 hedged Pioneer shares, dividends added $1,763.85 to the spread. With the example’s borrowing terms and equity commitment, the trade earned $28,267.37, or 2.36% over 119 days."
pubDate: 2026-12-29T10:08:00+01:00
sourceGuide: "calculer-rendement-net-arbitrage-fusion"
sourceUpdatedDate: 2026-12-29T10:08:00+01:00
category: marches
tags: ["merger arbitrage","dividends","stock lending","ExxonMobil"]
draft: false
---

At the 5 January 2024 closing prices, buying **5,000 Pioneer shares** and shorting ExxonMobil against them left a **$41,852.71 gross spread**. By the time the deal closed on **3 May 2024**, the trade had earned one dividend and owed another. With a 1% stock borrow fee and a 6% cash loan in this example, the holder keeps **$28,267.37**, a **2.36% return over 119 days** on $1.2 million of committed equity. The share prices, exchange ratio and dividends are historical. The financing and margin arrangements are assumptions. [S01](#source-S01) [S02](#source-S02) [S03](#source-S03) [S04](#source-S04)

## Establish the opening spread and the equity commitment

Buying 5,000 Pioneer shares at **$230.08** on 5 January costs **$1,150,400**. Each share is exchangeable for **2.3234 Exxon shares**. Borrowing and selling the matching **11,617 Exxon shares** at **$102.63** raises **$1,192,252.71** and leaves the seller owing 11,617 shares. At closing, the holder returns the shares received in the merger to the lender. Subtract the cost of Pioneer from the short sale proceeds to get the opening **$41,852.71**. The [Exxon–Pioneer hedging guide](/en/guides/hedge-stock-for-stock-merger-arbitrage/) works through both legs and the loss on a deal break. [S01](#source-S01) [S02](#source-S02)

Assume the investor commits **$1,200,000 of equity**. Of that, **$575,200** goes towards buying Pioneer and **$624,800** stays in the account as cash collateral. A **$575,200 cash loan** funds the rest of the purchase. Short sale proceeds remain restricted. Assume no interest on either those proceeds or the cash collateral, and no further capital contributions. The broker’s actual terms determine all of these amounts in a live trade. [S06](#source-S06) [S07](#source-S07)

## Credit the Pioneer dividend and debit the Exxon payment

- **Pioneer paid the shareholder.** Holders of record on 4 March were entitled to a **$1.25 base dividend plus a $1.31 variable dividend**, payable on 22 March. The long position receives **5,000 × $2.56 = +$12,800.00**. [S03](#source-S03)
- **The short seller owed the Exxon lender.** Exxon’s **$0.95** quarterly dividend was payable on 11 March to holders of record on 14 February. The payment in lieu costs the account **11,617 × $0.95 = $11,036.15**. The next record date was 15 May, after the example assumes the shares were returned. [S04](#source-S04) [S05](#source-S05) [S06](#source-S06)

The two dividend entries add **$1,763.85** to the trade, taking the profit to **$43,616.56** before borrowing costs. The opening spread uses closing prices reported in the prospectus. Starting from a total-return series that already reinvests dividends would count the same cash flow twice. [S01](#source-S01)

## Price the stock loan and the cash loan separately

The broker lends shares on one side of the trade and cash on the other. The example uses simple interest for **119 calendar days**, excluding 5 January and including 3 May, on a **360-day year**. Both loan balances stay constant, and both accrue over the modelled trade dates. [S01](#source-S01) [S02](#source-S02)

| Entry over 119 days | Calculation in US dollars | Effect on profit |
| --- | --- | ---: |
| Fee to borrow Exxon shares | 1,192,252.71 × 1% × 119 / 360 | −$3,941.06 |
| Interest on the Pioneer purchase loan | 575,200 × 6% × 119 / 360 | −$11,408.13 |
| Profit after both costs | 43,616.56 − 3,941.06 − 11,408.13 | **+$28,267.37** |

The **1%** fee uses a constant balance equal to the initial value of the Exxon short. For an actual trade, sum the daily charges using the broker’s collateral marks, borrow rates and settlement dates. If entering gross borrow fees, add any interest credited on short sale proceeds separately. The **6%** applies only to the cash debit. Both rates are illustrative. [S07](#source-S07)

<figure class="guide-figure gf-compact" aria-labelledby="net-en-title" aria-describedby="net-en-desc">
  <div class="gf-title" id="net-en-title">From gross spread to net profit</div>
  <span id="net-en-desc" hidden>The $41,852.71 spread rises by $1,763.85 after dividends, then falls by $3,941.06 and $11,408.13 to $28,267.37.</span>
  <ul class="gf-bars">
    <li class="gf-bar-row">
      <div class="gf-label"><span>Price spread</span><b>$41,852.71</b></div>
      <span class="gf-meter" aria-hidden="true"><span style="--gf-width:calc(100% * 4185271 / 4500000);--gf-fill:var(--color-muted)"></span></span>
    </li>
    <li class="gf-bar-row">
      <div class="gf-label"><span>After dividends</span><b>$43,616.56</b></div>
      <span class="gf-meter" aria-hidden="true"><span class="gf-change" style="--gf-start:calc(100% * 4185271 / 4500000);--gf-width:calc(100% * 176385 / 4500000);--gf-fill:var(--color-signal)"></span></span>
    </li>
    <li class="gf-bar-row">
      <div class="gf-label"><span>After stock borrow</span><b>$39,675.50</b></div>
      <span class="gf-meter" aria-hidden="true"><span class="gf-change" style="--gf-start:calc(100% * 3967550 / 4500000);--gf-width:calc(100% * 394106 / 4500000);--gf-fill:var(--color-accent)"></span></span>
    </li>
    <li class="gf-bar-row">
      <div class="gf-label"><span>After interest</span><b>$28,267.37</b></div>
      <span class="gf-meter" aria-hidden="true"><span class="gf-change" style="--gf-start:calc(100% * 2826737 / 4500000);--gf-width:calc(100% * 1140813 / 4500000);--gf-fill:var(--color-accent)"></span></span>
    </li>
    <li class="gf-bar-row">
      <div class="gf-label"><span>Net profit</span><b>$28,267.37</b></div>
      <span class="gf-meter" aria-hidden="true"><span style="--gf-width:calc(100% * 2826737 / 4500000);--gf-fill:var(--color-signal)"></span></span>
    </li>
  </ul>
  <figcaption>Cumulative US dollar profit over 119 days. Intermediate segments show how much each item adds or subtracts. Assumed rates are 1% on stock borrow and 6% on cash debt. <a href="#source-S01">S01</a> · <a href="#source-S03">S03</a> · <a href="#source-S04">S04</a></figcaption>
</figure>

## Divide the net profit by equity committed

**$28,267.37 / $1,200,000 = 2.36%** over the holding period, before trading commissions and taxes. The gross price spread alone was **3.49%** of the same equity. Raise the Exxon borrow fee from **1% to 2%** for all 119 days and the extra charge is **$3,941.06**. Net profit falls to **$24,326.31**, or **2.03%**. The fixed-ratio hedge offsets changes in Exxon’s closing share price if the deal goes through. It leaves the holder exposed to changes in the borrow fee. [S01](#source-S01) [S07](#source-S07)

**To reproduce the return in a spreadsheet**, fill B2 through B9 in order with the gross spread (41,852.71), Pioneer dividend received (12,800), Exxon dividend owed (11,036.15), stock borrow balance (1,192,252.71), annual borrow rate (1%), cash loan (575,200), annual funding rate (6%) and days held (119). Enter charges as positive numbers. Put committed equity (1,200,000) in B10. Use `=(B2+B3-B4-(B5*B6+B7*B8)*B9/360)/B10` and format the cell as a percentage. Keep full precision until the final result.

## Sources

<ol class="sources-list" role="list">
<li id="source-S01">
<span class="source-meta">S01 · ExxonMobil · SEC EDGAR · Published: 2024-01-08 · Accessed: 2026-12-29</span>
<a href="https://www.sec.gov/Archives/edgar/data/34088/000119312524003809/d558467d424b3.htm" target="_blank" rel="noopener noreferrer">Merger prospectus and comparative share prices</a>
<details><summary>Passages and scope</summary><p>Dated 5 January and filed 8 January 2024. See the 5 January row in the market prices table and the merger consideration.</p></details>
</li>
<li id="source-S02">
<span class="source-meta">S02 · ExxonMobil · Published: 2024-05-03 · Accessed: 2026-12-29</span>
<a href="https://corporate.exxonmobil.com/news/news-releases/2024/0503_ExxonMobil-completes-acquisition-of-Pioneer-Natural-Resources" target="_blank" rel="noopener noreferrer">Completion of the Pioneer acquisition</a>
<details><summary>Passages and scope</summary><p>Confirms the completion date used as the end of the example.</p></details>
</li>
<li id="source-S03">
<span class="source-meta">S03 · Pioneer Natural Resources · SEC EDGAR · Published: 2024-02-22 · Accessed: 2026-12-29</span>
<a href="https://www.sec.gov/Archives/edgar/data/1038357/000103835724000020/pxd-20231231.htm" target="_blank" rel="noopener noreferrer">Pioneer annual report and March dividend declaration</a>
<details><summary>Passages and scope</summary><p>The dividend disclosure gives the base and variable components, the 4 March record date and the 22 March payment date.</p></details>
</li>
<li id="source-S04">
<span class="source-meta">S04 · ExxonMobil · Published: 2024-02-02 · Accessed: 2026-12-29</span>
<a href="https://corporate.exxonmobil.com/news/news-releases/2024/0202_exxonmobil-announces-2023-results" target="_blank" rel="noopener noreferrer">Exxon first-quarter 2024 dividend declaration</a>
<details><summary>Passages and scope</summary><p>The 2023 results release announces the $0.95 distribution payable in March.</p></details>
</li>
<li id="source-S05">
<span class="source-meta">S05 · ExxonMobil · Published: 2024-04-26 · Accessed: 2026-12-29</span>
<a href="https://investor.exxonmobil.com/company-information/press-releases/detail/1162/exxonmobil-announces-first-quarter-2024-results" target="_blank" rel="noopener noreferrer">Record date for the following Exxon dividend</a>
<details><summary>Passages and scope</summary><p>The second-quarter record date was 15 May and the dividend was payable on 10 June.</p></details>
</li>
<li id="source-S06">
<span class="source-meta">S06 · SEC · Investor.gov · Published: 2015-10-29 · Accessed: 2026-12-29</span>
<a href="https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-51" target="_blank" rel="noopener noreferrer">Short sales, margin and payments in lieu of dividends</a>
<details><summary>Passages and scope</summary><p>Explains the obligation to return borrowed stock and compensate the lender for dividends.</p></details>
</li>
<li id="source-S07">
<span class="source-meta">S07 · Interactive Brokers · Published: undated · Accessed: 2026-12-29</span>
<a href="https://www.interactivebrokers.com/en/pricing/short-sale-cost.php" target="_blank" rel="noopener noreferrer">Stock borrow fees and interest on short sale proceeds</a>
<details><summary>Passages and scope</summary><p>One broker’s methodology separates collateral value, borrow fees and interest on proceeds. The rates used in the guide are assumptions.</p></details>
</li>
</ol>
