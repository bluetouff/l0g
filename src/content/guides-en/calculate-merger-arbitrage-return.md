---
title: "How to calculate the return on a merger arbitrage trade"
description: "Use France’s €12 cash bid for EDF to calculate the upside from an €11.88 entry, the loss if the deal breaks and the success rate needed to break even."
summary: "Buying EDF at €11.88 left €0.12 per share to earn on the French state’s cash bid. A fall back to the pre-announcement price of €7.84 would have cost €4.04 per share. Both returns use the same purchase price."
pubDate: 2026-12-29T09:16:00+01:00
sourceGuide: "calculer-rendement-arbitrage-fusion"
sourceUpdatedDate: 2026-12-29T09:16:00+01:00
category: marches
tags: ["merger arbitrage","cash tender offers","equities","EDF"]
draft: false
---

EDF shares closed at **€11.88 on 10 August 2022**. By then the French state had named its price for the shares it did not own in the electricity company. It would offer **€12 per share in cash**. Buying at the August close left **€0.12 per share** to earn if the bid succeeded. If it fell through and EDF returned to its pre-announcement price, the same buyer stood to lose **€4.04 per share**. [S01](#source-S01) [S02](#source-S02)

## Measure the spread from the price you can pay

EDF closed at **€7.84 on 5 July 2022**, the day before the French state announced its intention to take full ownership. On **19 July**, the state announced plans for a €12 cash tender offer. It quoted a **53% premium** to the 5 July close. By August, a buyer paying €11.88 was already paying away most of that premium. The return available to that buyer has to be measured against the **€11.88 actually put at risk**. [S01](#source-S01) [S02](#source-S02)

In a cash **merger arbitrage** trade, the investor buys shares of the target company with a view to selling them to the bidder. The difference between the bid and the purchase price is the *deal spread*. If the bid is withdrawn, the investor still owns the shares. To exit the position, the investor must find a buyer at the prevailing market price.

## Work out both payoffs on 100 shares

Assume a purchase of **100 shares at €11.88**, an outlay of **€1,188**. For either outcome, the gross holding-period return is **(exit price − purchase price) ÷ purchase price**. The figures below are for ordinary shares and exclude dividends, trading costs, taxes and financing. [S01](#source-S01) [S02](#source-S02) [S03](#source-S03)

| Outcome | Exit per share | Cash proceeds | Profit or loss | Gross return |
| --- | ---: | ---: | ---: | ---: |
| Bid completes | €12.00 | €1,200 | +€12 | +1.01% |
| Bid fails and shares sell at €7.84 | €7.84 | €784 | −€404 | −34.01% |

The bid **did complete**. On 8 June 2023, the state acquired the remaining shares in a squeeze-out. Holders who still owned EDF received €12 per share. For a purchase at the August close, **(12 − 11.88) ÷ 11.88** gives a gross return of **1.01%**, rounded. [S03](#source-S03)

The second row assumes a **break price**, the price at which the holder could sell after a failed deal. The €7.84 July close is observable. Its use as the exit price is hypothetical. EDF’s generation outlook, power prices and the wider stock market could all change the value of its shares in the meantime. At that assumed exit, **(7.84 − 11.88) ÷ 11.88 = −34.01%**, rounded. [S02](#source-S02)

<figure class="central-bank-figure" style="max-width:28rem;padding-bottom:1rem">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 166" style="display:block;width:100%;height:auto" role="img" aria-labelledby="edf-en-title edf-en-desc">
<title id="edf-en-title">Profit and loss on 100 EDF shares</title>
<desc id="edf-en-desc">The €12 profit extends just to the right of zero. The hypothetical €404 loss extends to the left.</desc>
<g fill="var(--color-paper)" font-size="16">
<text x="12" y="23">Profit and loss on 100 EDF shares</text>
<path d="M365 65V84 M365 115V144" fill="none" stroke="var(--color-line-strong)" stroke-width="1.5"/>
<text x="12" y="59">Bid completes</text><text x="402" y="59" text-anchor="end">+€12</text>
<path d="M365 74h9.6" fill="none" stroke="var(--color-signal)" stroke-width="6"/>
<text x="12" y="109">Break at pre-bid price</text><text x="402" y="109" text-anchor="end">−€404</text>
<path d="M41.8 124H365" fill="none" stroke="var(--color-accent)" stroke-width="6"/>
<text x="365" y="160" text-anchor="middle">€0</text>
</g></svg>
<figcaption>Euro profit or loss on the €1,188 invested on 10 August 2022. Both lines use the same scale. The loss assumes a sale at €7.84. <a href="#source-S02">S02</a> · <a href="#source-S03">S03</a></figcaption>
</figure>

## Find the success rate that covers the downside

One €404 loss would wipe out roughly **34 gains** of €12 each. Let *p* stand for the probability of completion. The expected profit on the 100 shares is **p × €12 − (1 − p) × €404**. Set it to zero and solve for *p*. The break-even success rate is **404 ÷ (404 + 12) = 97.12%**, rounded. Above that threshold, the two-outcome model has a positive expected gross profit.

Change the assumed break price to **€10**, and the loss falls to **€188**. The success rate needed to break even drops to **188 ÷ (188 + 12) = 94%**. Each percentage tells you how often a trade with those payoffs would have to work. Estimating the odds of the EDF bid itself is a separate question.

## Account for the holding period and reproduce the trade

From the close on 10 August 2022 to the squeeze-out on 8 June 2023, a holder who kept the shares throughout had capital committed for **302 calendar days**. The 1.01% gross gain works out to a compound annualized return of **(12 ÷ 11.88)^(365 ÷ 302) − 1 ≈ 1.22%**. A holder who tendered earlier would use their own settlement date. On 100 shares, total costs of just €12 would use up the entire gain. [S02](#source-S02) [S03](#source-S03)

To reproduce the trade in a spreadsheet, enter the purchase price in **A2**, the cash bid in **B2**, the assumed break price in **C2** and the share count in **D2**. Use `=(B2-A2)*D2` for the profit on completion and `=(C2-A2)*D2` for the result on a break. Divide each figure by `A2*D2` and format as a percentage to get the two returns. For a bid paid in shares, first [value the stock consideration using the exchange ratio](/en/guides/calculate-value-of-an-all-stock-takeover-offer/).

## Sources

<ol class="sources-list" role="list">
<li id="source-S01">
<span class="source-meta">S01 · French Ministry of the Economy · Published: 2022-07-19 · Accessed: 2026-12-29</span>
<a href="https://presse.economie.gouv.fr/19-07-2022-letat-annonce-son-intention-de-lancer-une-offre-publique-dachat-simplifiee-sur-les-titres-de-capital-dedf-dans-lobjectif-de-retirer-la-societe-de-la-co/" target="_blank" rel="noopener noreferrer">The French state announces the price of its EDF bid</a>
<details><summary>Passages and scope</summary><p>The announcement gives the cash price per ordinary share and the reference date for the quoted premium.</p></details>
</li>
<li id="source-S02">
<span class="source-meta">S02 · EDF · Finexsi · Published: 2022-11-23 · Accessed: 2026-12-29</span>
<a href="https://www.edf.fr/sites/groupe/files/2022-11/2022-11-23-2-note-reponse-societe-visee-amf.pdf" target="_blank" rel="noopener noreferrer">EDF offer response cleared by the French market regulator (PDF, in French)</a>
<details><summary>Passages and scope</summary><p>See section 8.4.1 of the attached Finexsi report. The commentary gives the 10 August close and Table 9 records the 5 July close.</p></details>
</li>
<li id="source-S03">
<span class="source-meta">S03 · EDF · Published: date not stated · Accessed: 2026-12-29</span>
<a href="https://www.edf.fr/groupe-edf/espaces-dedies/investisseurs/offre-publique-d-achat-simplifiee/informations-complementaires" target="_blank" rel="noopener noreferrer">Offer outcome and cash compensation for ordinary shares (in French)</a>
<details><summary>Passages and scope</summary><p>The squeeze-out section confirms the €12 ordinary share price and the transfer date for the remaining shares.</p></details>
</li>
</ol>
