---
title: "How to hedge a stock-for-stock merger arbitrage trade"
description: "Work through Exxon’s takeover of Pioneer. Size the short position, compare hedged and unhedged profits, and calculate the loss if the deal breaks."
summary: "At the 5 January 2024 closes, buying 5,000 Pioneer shares and shorting 11,617 Exxon shares left a gross spread of $41,852.71 if the deal closed. If the deal broke, the short would have to be covered in the market."
pubDate: 2026-12-29T09:46:00+01:00
sourceGuide: "couvrir-arbitrage-fusion-paye-en-actions"
sourceUpdatedDate: 2026-12-29T09:46:00+01:00
category: marches
tags: ["merger arbitrage","short selling","ExxonMobil","Pioneer"]
draft: false
---

On 5 January 2024, Pioneer Natural Resources closed at **$230.08** and ExxonMobil at **$102.63**. Exxon had agreed to issue **2.3234 of its shares** for each Pioneer share. A buyer at the close could pay $230.08 for a claim on roughly $238.45 worth of Exxon stock if the deal went through. How much of that spread would survive a fall in Exxon’s share price? [S01](#source-S01)

## Size the short from the exchange ratio

Suppose you buy **5,000 Pioneer shares** (PXD) for **$1,150,400**. The contract entitles you to **5,000 × 2.3234 = 11,617 Exxon shares** (XOM) on completion. To hedge the full entitlement, borrow 11,617 XOM shares and sell them short at $102.63. The sale brings in **$1,192,252.71** and leaves you owing the lender 11,617 shares. [S01](#source-S01) [S02](#source-S02)

When the deal closes, you can return the Exxon shares you receive for Pioneer directly to the lender. The gross profit is the cash raised on the short sale less the amount spent on Pioneer, or **$1,192,252.71 − $1,150,400 = $41,852.71**. Per Pioneer share, the spread is **2.3234 × $102.63 − $230.08 = $8.370542**. Rounding to $8.37 before multiplying by the share count would understate the position’s profit by $2.71. [S01](#source-S01)

## Compare the payoffs if Exxon finishes at $90 or $110

Assume both trades execute at the 5 January closing prices and the stock loan stays in place until completion. **$90 and $110 are hypothetical exit prices.** The unhedged column values the 11,617 shares received at Exxon’s final price, then deducts the purchase cost of Pioneer. The short position is shown separately so you can add the two legs yourself. Figures are in US dollars and exclude dividends, stock borrow fees, financing, trading costs and taxes. [S01](#source-S01) [S02](#source-S02)

| Exxon at completion | Unhedged Pioneer | Exxon short | Hedged position |
| ---: | ---: | ---: | ---: |
| $90.00 | −$104,870.00 | +$146,722.71 | +$41,852.71 |
| $102.63 | +$41,852.71 | $0.00 | +$41,852.71 |
| $110.00 | +$127,470.00 | −$85,617.29 | +$41,852.71 |

At **$90**, the shares received are worth **11,617 × $90 = $1,045,530**, leaving the unhedged holder **$104,870** below the entry cost. The short earns **11,617 × ($102.63 − $90) = $146,722.71**. At **$110**, the unhedged holder keeps all the upside. The hedged holder gave up that upside by selling the Exxon entitlement in advance. [S01](#source-S01)

<figure class="central-bank-figure" style="max-width:28rem;padding-bottom:1rem">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 252" role="img" aria-labelledby="hedge-en-title hedge-en-desc" style="display:block;width:100%;height:auto">
<title id="hedge-en-title">Gross profit or loss at completion</title>
<desc id="hedge-en-desc">As Exxon moves from $90 to $110, the unhedged result rises from a $104,870 loss to a $127,470 gain. The hedged profit remains $41,852.71.</desc>
<g fill="var(--color-paper)" font-size="16">
<text x="12" y="21">Gross profit or loss at completion</text>
<path d="M12 43h22" stroke="var(--color-accent)" stroke-width="2.5"/><text x="40" y="49">Unhedged</text>
<path d="M202 43h22" stroke="var(--color-signal)" stroke-width="2.5" stroke-dasharray="5 3"/><text x="231" y="49">Hedged</text>
<path d="M85 86H385 M85 196H385" stroke="var(--color-line-strong)" stroke-dasharray="2 4"/><path d="M85 141H385" stroke="var(--color-muted)"/>
<text x="77" y="91" text-anchor="end">+$100k</text><text x="77" y="146" text-anchor="end">$0</text><text x="77" y="201" text-anchor="end">−$100k</text>
<path d="M85 198.679L385 70.8915" fill="none" stroke="var(--color-accent)" stroke-width="2.5"/>
<path d="M85 117.981H385" stroke="var(--color-signal)" stroke-width="2.5" stroke-dasharray="6 3"/>
<circle cx="274.45" cy="117.981" r="3.3" fill="var(--color-paper)"/>
<text x="85" y="221" text-anchor="middle">$90</text><text x="235" y="221" text-anchor="middle">$100</text><text x="385" y="221" text-anchor="middle">$110</text>
<text x="235" y="246" text-anchor="middle">Exxon share price at completion</text>
</g></svg>
<figcaption>US dollars on 5,000 Pioneer shares bought at the 5 January 2024 close. Each $1 rise in Exxon adds $11,617 to the unhedged position. The short offsets that move in full if the shares are exchanged. <a href="#source-S01">S01</a></figcaption>
</figure>

## Unwind both legs if the deal breaks

ExxonMobil completed the acquisition on **3 May 2024**. To see the risk a holder faced in January, suppose instead that the deal breaks, Pioneer falls to **$200** and Exxon rises to **$110**. A break requires **two** exit prices. You still own Pioneer, and you receive no Exxon shares to return to the lender. [S01](#source-S01) [S03](#source-S03)

- **Unhedged**, selling Pioneer produces a loss of **5,000 × ($200 − $230.08) = −$150,400**.
- **Hedged**, you take the same loss on Pioneer and buy back the borrowed Exxon shares. Selling at $102.63 and buying back at $110 costs another **$85,617.29**, taking the total loss to **$236,017.29**.

The short offset price changes in the Exxon shares due **on completion**. A break cancels that entitlement while leaving the stock loan outstanding. Even before the outcome is known, a widening deal spread can produce a mark-to-market loss and put pressure on the trader’s margin account. [S01](#source-S01) [S02](#source-S02)

## Adjust for whole shares and the cost of the hedge

A smaller holding of **100 Pioneer shares** carries an entitlement to **232.34 Exxon shares**. Shorting **232 whole shares** leaves exposure to **0.34 of a share** until the fraction is settled. Under the agreement, the exchange agent sells pooled fractions and distributes the proceeds. The 5,000-share example avoids that rounding issue. [S01](#source-S01)

The **$41,852.71** is a gross price spread. To turn it into a net profit, add any Pioneer dividends received, deduct the Exxon dividend payments owed to the lender and account for borrow fees, financing and trading costs. The broker requires margin. Calculating a return on committed capital requires the actual margin and funding arrangements. [S01](#source-S01) [S02](#source-S02)

**To reproduce the trade in a spreadsheet**, put the Pioneer share count in A2, the exchange ratio in B2, the Pioneer entry price in C2, the Exxon entry price in D2 and the Exxon exit price in E2. On completion, the unhedged profit is `=A2*(B2*E2-C2)`. Add the short profit, `=A2*B2*(D2-E2)`, for the hedged result. If the deal breaks, put the Pioneer sale price in F2 and replace the unhedged formula with `=A2*(F2-C2)` before adding the same short profit.

For the contract terms, see [valuing an all-stock takeover offer](/en/guides/calculate-value-of-an-all-stock-takeover-offer/). For a fixed cash bid, see [calculating a merger arbitrage return](/en/guides/calculate-merger-arbitrage-return/).

## Sources

<ol class="sources-list" role="list">
<li id="source-S01">
<span class="source-meta">S01 · ExxonMobil · SEC EDGAR · Prospectus dated 2024-01-05 · Filed with the SEC: 2024-01-08 · Accessed: 2026-12-29</span>
<a href="https://www.sec.gov/Archives/edgar/data/34088/000119312524003809/d558467d424b3.htm" target="_blank" rel="noopener noreferrer">Merger prospectus and comparative per-share market prices</a>
<details><summary>Passages and scope</summary><p>See Comparative Per Share Market Price and Dividend Information (5 January 2024 row), Merger Consideration and Fractional Shares. The closing prices and exchange ratio are historical. The exit prices are illustrative.</p></details>
</li>
<li id="source-S02">
<span class="source-meta">S02 · SEC · Investor.gov · Published: 2015-10-29 · Accessed: 2026-12-29</span>
<a href="https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-51" target="_blank" rel="noopener noreferrer">Investor Bulletin on short sales</a>
<details><summary>Passages and scope</summary><p>Explains stock borrowing and return, margin requirements, fees and the dividend payments owed to the lender.</p></details>
</li>
<li id="source-S03">
<span class="source-meta">S03 · ExxonMobil · Published: 2024-05-03 · Accessed: 2026-12-29</span>
<a href="https://corporate.exxonmobil.com/news/news-releases/2024/0503_ExxonMobil-completes-acquisition-of-Pioneer-Natural-Resources" target="_blank" rel="noopener noreferrer">Completion of the Pioneer acquisition</a>
<details><summary>Passages and scope</summary><p>Confirms completion on 3 May 2024. The broken-deal example is counterfactual.</p></details>
</li>
</ol>
