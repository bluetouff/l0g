---
title: "How to calculate the value of an all-stock takeover offer"
description: "Use ExxonMobil’s fixed offer of 2.3234 shares per Pioneer share to revalue the deal when Exxon falls, calculate a holding and account for fractional shares."
summary: "ExxonMobil agreed to give Pioneer holders 2.3234 shares for each share they held. If Exxon falls from $100 to $90, the offer falls from $232.34 to $209.11 per Pioneer share. The share entitlement stays fixed."
pubDate: 2026-12-29T08:51:00+01:00
sourceGuide: "calculer-valeur-offre-rachat-payee-en-actions"
sourceUpdatedDate: 2026-12-29T08:51:00+01:00
category: marches
tags: ["mergers and acquisitions","equities","ExxonMobil","methodology"]
draft: false
---

Each Pioneer share entitled its holder to **2.3234 ExxonMobil shares**. At a hypothetical Exxon share price of **$100**, the offer is worth **$232.34 per Pioneer share**. If Exxon drops to **$90**, the very same offer is worth **$209.11**. The exchange ratio holds steady while the dollar value of the stock consideration falls 10%. [S01](#source-S01)

## Find the exchange ratio in the merger agreement

On October 11, 2023, ExxonMobil and Pioneer Natural Resources announced a deal they valued at **$59.5 billion**, or about **$253 per Pioneer share**. The companies used ExxonMobil’s closing price on **October 5, 2023**. The announcement therefore put a date on its dollar valuation. [S02](#source-S02)

In the definitive proxy statement/prospectus, the *Merger Consideration* section specifies how much stock a holder would receive for each eligible Pioneer share. Read the **exchange ratio** in the right direction: **2.3234 shares of the buyer (ExxonMobil, XOM) for 1 share of the target (Pioneer, PXD)**. A change in Exxon’s share price would not reset the ratio. ExxonMobil announced that it closed the acquisition on **May 3, 2024**. The examples below reconstruct how a shareholder could value this type of offer while it was pending. [S01](#source-S01) [S03](#source-S03)

## Revalue one Pioneer share after a drop in Exxon stock

**Implied value per Pioneer share = 2.3234 × Exxon’s share price in dollars.** Check the units: Exxon shares per Pioneer share multiplied by dollars per Exxon share gives dollars per Pioneer share. [S01](#source-S01)

| Assumed Exxon share price | Offer value per Pioneer share |
| ---: | ---: |
| $100.00 | $232.34 |
| $95.00 | $220.72 |
| $90.00 | $209.11 |

At **$90**, the calculation gives **2.3234 × $90 = $209.106** before rounding. Each $1 decline in Exxon stock takes **$2.3234** off the value offered for one Pioneer share. A $10 decline therefore cuts the offer by **$23.234**, exactly **10%** of its starting value of $232.34 in this example. Keep the unrounded amount when valuing an entire holding.

<figure class="central-bank-figure" style="max-width:28rem;padding-bottom:1rem">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 187" role="img" aria-labelledby="offer-en-title offer-en-desc" style="display:block;width:100%;height:auto">
<title id="offer-en-title">Stock consideration for 100 Pioneer shares</title>
<desc id="offer-en-desc">Both bars value the same 232.34 Exxon shares. A drop in Exxon from 100 to 90 dollars reduces the position from 23,234 to 20,910.60 dollars.</desc>
<g fill="var(--color-paper)" font-size="16">
<text x="12" y="24">Offer value for 100 Pioneer shares</text>
<text x="12" y="63">Exxon at $100</text><text x="402" y="63" text-anchor="end">$23,234.00</text>
<path d="M12 76H402" stroke="var(--color-muted)" stroke-width="6"/>
<text x="12" y="110">Exxon at $90</text><text x="363" y="110" text-anchor="end">$20,910.60</text>
<path d="M12 123H363" stroke="var(--color-signal)" stroke-width="6"/><path d="M363 123H402" stroke="var(--color-line-strong)" stroke-width="2" stroke-dasharray="3 3"/>
<path d="M363 137v8h39v-8" fill="none" stroke="var(--color-accent)" stroke-width="1.5"/>
<text x="402" y="171" text-anchor="end">Decrease of $2,323.40</text>
</g></svg>
<figcaption>Hypothetical US dollar values, before settlement of the fractional share. Both bars start at zero and use the fixed 2.3234 exchange ratio in the merger prospectus.</figcaption>
</figure>

## Work out the shares and cash for a 100-share position

A holder of **100 Pioneer shares** was entitled to the economic equivalent of **100 × 2.3234 = 232.34 Exxon shares**. At $90 each, that comes to **$20,910.60**. Multiplying the rounded table value of $209.11 by 100 would give $20,911. The extra 40 cents are entirely a rounding difference.

The agreement also spells out how settlement works. After aggregating the holder’s entitlements, the holder in this example receives **232 whole shares**. The exchange agent sells the pooled fractional shares and allocates the proceeds to the holders. If the 232 shares are valued at $90 and the agent also sells at $90, the position consists of **$20,880 in stock** plus **$30.60 in cash** for the remaining **0.34 share**, before any applicable withholding. The actual cash paid for a fraction depends on the price the agent obtains. [S01](#source-S01)

## Compare the offer with Pioneer’s trading price

While a merger is pending, the target may trade at a different price from the implied value of the shares on offer. Suppose Pioneer trades at **$205** while Exxon trades at $90. The gross spread is **$209.106 − $205 = $4.106** per Pioneer share, about **2.00%** of the $205 purchase price. Exxon would only have to fall to **$205 ÷ 2.3234 ≈ $88.23** for the implied offer value to match that price, all else equal.

The spread is a snapshot. Time to closing, deal conditions and further moves in Exxon shares all matter to the holder’s eventual return. Both quotes in this exercise are hypothetical. To examine another deal, use prices from the same point in time and check the provisions on dividends, exchange-ratio adjustments and fractional shares. [S01](#source-S01)

**In a spreadsheet**, put the buyer’s share price in A2, the exchange ratio in B2 and the target share count in C2. Enter `=A2*B2` for the implied value per target share or `=A2*B2*C2` for the theoretical value of the whole position. For the buyer’s side of the analysis, our [analysis of buybacks and dilution](/en/analysis/share-buybacks-anti-dilution-microsoft-airbus/) explains how to track changes in shares outstanding.

## Sources

<ol class="sources-list" role="list">
<li id="source-S01">
<span class="source-meta">S01 · ExxonMobil · SEC EDGAR · Published: 2024-01-05 · Accessed: 2026-12-29</span>
<a href="https://www.sec.gov/Archives/edgar/data/34088/000119312524003809/d558467d424b3.htm" target="_blank" rel="noopener noreferrer">Definitive Pioneer proxy statement and ExxonMobil prospectus</a>
<details><summary>Passages and scope</summary><p>Document dated January 5, 2024. See Merger Consideration, Fractional Shares, and Comparative Per Share Market Price Information. The scenarios apply the contractual ratio to assumed share prices.</p></details>
</li>
<li id="source-S02">
<span class="source-meta">S02 · ExxonMobil · Pioneer Natural Resources · Published: 2023-10-11 · Accessed: 2026-12-29</span>
<a href="https://corporate.exxonmobil.com/news/news-releases/2023/1011_exxonmobil-announces-merger-with-pioneer-natural-resources-in-an-all-stock-transaction" target="_blank" rel="noopener noreferrer">Announcement of the all-stock merger agreement</a>
<details><summary>Passages and scope</summary><p>Opening paragraph. The announced dollar value uses the October 5 close. It is the companies’ dated valuation of the consideration.</p></details>
</li>
<li id="source-S03">
<span class="source-meta">S03 · ExxonMobil · Published: 2024-05-03 · Accessed: 2026-12-29</span>
<a href="https://corporate.exxonmobil.com/news/news-releases/2024/0503_ExxonMobil-completes-acquisition-of-Pioneer-Natural-Resources" target="_blank" rel="noopener noreferrer">Completion of the Pioneer Natural Resources acquisition</a>
<details><summary>Passages and scope</summary><p>Confirms the transaction closed on May 3, 2024. The example prices in the guide are independent of the closing announcement.</p></details>
</li>
</ol>
