---
title: "How to calculate a daily 2x leveraged ETF’s return"
description: "Work through a 100 to 110 to 100 index round trip. Calculate each daily 2x ETF return, see why the fund ends at 98.18 and reproduce it in a spreadsheet."
summary: "A daily 2x fund sizes its exposure from its latest net assets. After a gain, more money is exposed to the next day’s move. A two-day example shows the effect before fees."
pubDate: 2026-12-29T07:35:00+01:00
sourceGuide: "calculer-rendement-etf-levier-x2"
sourceUpdatedDate: 2026-12-29T07:35:00+01:00
category: marches
tags: ["ETF","markets","leverage","methodology"]
draft: false
---

An index rises from **100 to 110**, then falls back to **100** the next day. A fund that earns exactly twice each day’s index return follows a different path, **100 → 120 → 98.18**. It loses **1.82%** over the two sessions, even before fees. By the first close, the fund has more money exposed to the next day’s decline.

## The holding period behind a 2x target

An exchange-traded fund (ETF) has shares that trade on an exchange. To interpret “2x,” look for the time period in its investment objective. ProShares says its **Ultra S&P500 (SSO)** targets twice the **daily** performance of the S&P 500 before fees and expenses. The SEC explains that a daily target covers one market close to the next. An investor who buys at midday has a different starting point. [S01](#source-S01) [S02](#source-S02)

To see how the daily reset works, consider a hypothetical fund that hits its target exactly each session. Start both the index and the fund’s net asset value per share at 100. Set aside distributions, fees, financing costs and tracking differences. All values below come from that model.

## Follow the index and the fund through two closes

| Close | Index level | Fund NAV per share, rebased to 100 |
| --- | ---: | ---: |
| Start | 100 | 100 |
| Day 1 | 110 | 120 |
| Day 2 | 100 | 98.18 |

**Day 1.** The index gains 10 points from a starting level of 100, a **10% return**. The fund earns **20%** on its opening value. Each share is worth **100 × 1.20 = 120** at the close.

**Day 2.** The index gives back the same 10 points, this time from **110**. Its exact return is **−10/110 = −1/11**, or about **−9.09%**. The fund therefore loses **2/11**, roughly **18.18%**, on a share now worth **120**. Its closing value is **120 × (1 − 2/11) = 1,080/11 ≈ 98.18**. Use the fraction until the last step to avoid rounding the daily return too soon.

The share gained **20** on the way up and lost roughly **21.82** on the way down. Daily compounding accounts for the **1.82** shortfall. The index finishes where it started, with a cumulative return of **0%**.

<figure class="guide-figure gf-compact">
  <div class="gf-series">
    <span class="gf-dashed" style="--gf-series-color:var(--color-muted)">Index</span>
    <span style="--gf-series-color:var(--color-signal)">2x ETF</span>
  </div>
  <div class="gf-diagram" style="--gf-w:436;--gf-h:210;--gf-top:18">
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 18 436 210" role="img" aria-labelledby="etf-roundtrip-en-title etf-roundtrip-en-desc" style="display:block;width:100%;height:auto">
      <title id="etf-roundtrip-en-title">The index breaks even while the fund ends lower</title>
      <desc id="etf-roundtrip-en-desc">Closing values rebased to 100. The index reaches 110 and returns to 100. The fund reaches 120 and finishes at 98.18.</desc>
      <path d="M36 160H358" stroke="var(--color-line-strong)" fill="none"/>
      <path d="M36 160L194 109L352 160" fill="none" stroke="var(--color-muted)" stroke-width="2" stroke-dasharray="5 4"/>
      <path d="M36 160L194 58L352 169.27" fill="none" stroke="var(--color-signal)" stroke-width="2.6"/>
      <g fill="var(--color-muted)"><circle cx="194" cy="109" r="3.5"/><circle cx="352" cy="160" r="3.5"/></g>
      <g fill="var(--color-signal)"><circle cx="36" cy="160" r="4"/><circle cx="194" cy="58" r="4"/><circle cx="352" cy="169.27" r="4"/></g>
    </svg>
    <span style="--x:27;--y:135">100</span>
    <span class="gf-highlight" style="--x:194;--y:35">120</span>
    <span style="--x:194;--y:133">110</span>
    <span class="gf-left" style="--x:365;--y:145">100</span>
    <span class="gf-left gf-highlight" style="--x:365;--y:180">98.18</span>
    <span style="--x:36;--y:211">Start</span>
    <span style="--x:194;--y:211">Day 1</span>
    <span style="--x:352;--y:211">Day 2</span>
  </div>
  <figcaption>Simulated closing values on a common scale, starting at 100. The model doubles each daily index return before costs. The table gives the values used to draw both lines.</figcaption>
</figure>

## Why the fund increases its exposure from 200 to 240

The same arithmetic makes sense in dollars of exposure. With **100** of net assets, the fund targets **200** of index exposure. Model this as a 200 position financed with 100 of borrowing at zero interest. After the index gains 10%, the position is worth **220**. Subtract the unchanged **100** debt and the fund has **120** of net assets. To enter the next session at twice that amount, it increases its exposure to **240**. A **1/11** decline then costs **240/11 ≈ 21.82**. Keeping the position at 220 at the first close would have limited the next day’s loss to 20, but the fund would have started day two at only **220/120 ≈ 1.83** times net assets.

This simplified balance sheet explains the reset. Funds can adjust exposure through derivatives. France’s markets regulator, the AMF, describes one arrangement in which the reference amount of a total return swap is adjusted each day. [S03](#source-S03)

## Reproduce daily leveraged returns in a spreadsheet

Enter consecutive index closes in column A, starting with **100, 110, 100** in cells A2 through A4. Set B2 to **100** for the opening value of a fund share. Enter this formula in B3 and fill it down.

`=B2*(1+2*(A3/A2-1))`

**A3/A2 − 1** gives the daily index return. Applying twice that return to the previous fund value carries each day’s gain or loss into the next session. To get the full holding-period return, enter `=B4/B2-1` and format the cell as a percentage.

Now enter **100, 110, 121** in column A. After two consecutive 10% gains, the fund goes from 100 to 120 to **144**. Its **44%** gain exceeds twice the index’s cumulative gain (**2 × 21% = 42%**). The spreadsheet uses the same rule for this rising market as for the round trip. [S02](#source-S02)

For an actual fund, identify the precise benchmark and its dividend convention in the prospectus. Match close-to-close benchmark returns to the fund’s NAV returns, accounting for distributions where applicable. The price an investor pays or receives on the exchange can also differ from NAV. The [guide to ETF creation, redemption and price formation](/en/guides/read-etfs-creation-redemption-arbitrage/) explains that difference.

## Sources

<ol class="sources-list" role="list">
<li id="source-S01">
<span class="source-meta">S01 · ProShares · Publication date unknown · Accessed: 2026-12-29</span>
<a href="https://www.proshares.com/our-etfs/leveraged-and-inverse/sso" target="_blank" rel="noopener noreferrer">ProShares Ultra S&amp;P500 (SSO)</a>
<details><summary>Passages and scope</summary><p>The fund’s stated daily investment objective, before fees and expenses. Its historical returns are not inputs to the model.</p></details>
</li>
<li id="source-S02">
<span class="source-meta">S02 · SEC · Investor.gov · Published: 2023-08-29 · Accessed: 2026-12-29</span>
<a href="https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-alerts/sec" target="_blank" rel="noopener noreferrer">Updated Investor Bulletin: Leveraged and Inverse ETFs</a>
<details><summary>Passages and scope</summary><p>Sections on the daily target, the holding period and compounding. The two paths above are separate worked examples.</p></details>
</li>
<li id="source-S03">
<span class="source-meta">S03 · AMF · Published: 2023-07 · Accessed: 2026-12-29</span>
<a href="https://www.amf-france.org/sites/institutionnel/files/private/2023-07/CARTOGRAPHIE%25202023_FR-_0.pdf#page=119" target="_blank" rel="noopener noreferrer">Cartographie 2023 des marchés et des risques</a>
<details><summary>Passages and scope</summary><p>Box 10, chart 139. The AMF explains daily swap rebalancing and financing costs using its own index scenario.</p></details>
</li>
</ol>
