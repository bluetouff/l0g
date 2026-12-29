---
title: "How to calculate the effect of a merger delay on annualized returns"
description: "Extend the Exxon–Pioneer trade by 30 or 90 days. Calculate the extra borrowing costs, the effect of dividends and the drop in annualized return."
summary: "At unchanged rates, 30 more days would have cost $3,869.54 in carry on Exxon–Pioneer. Ninety days would have cost $11,608.63. With dividends held constant, the annualized return falls from 7.40% to 5.05% or 2.44%."
pubDate: 2026-12-29T10:43:00+01:00
sourceGuide: "calculer-effet-report-fusion-rendement-annualise"
sourceUpdatedDate: 2026-12-29T10:43:00+01:00
category: marches
tags: ["merger arbitrage","annualized return","stock lending","ExxonMobil"]
draft: false
---

ExxonMobil completed its purchase of Pioneer on **3 May 2024**, **119 days** after the example trade opened. Another **30 days** of borrowing Exxon shares and financing the Pioneer purchase would have cost **$3,869.54**. Another **90 days** would have cost **$11,608.63**. Either delay also keeps the investor’s capital tied up for longer. The annualized return falls because it takes longer to earn a smaller profit. [S01](#source-S01) [S02](#source-S02)

## Work out the cost of one more day

Start with the position in the [Exxon–Pioneer net return guide](/en/guides/calculate-net-merger-arbitrage-return/). On 5 January 2024, the investor bought **5,000 Pioneer shares** and sold **11,617 Exxon shares** short, committing **$1,200,000 in equity**. The example assumes both loans remain available until the exchange goes through at the agreed ratio of **2.3234 Exxon shares for each Pioneer share**. The deal did close on 3 May. The 30- and 90-day extensions are hypothetical and use calendar days. [S01](#source-S01) [S02](#source-S02)

- **Stock loan.** Borrowing at 1% a year on a constant $1,192,252.71 balance costs **$33.12 a day**.
- **Cash loan.** Paying 6% a year on the $575,200 borrowed to buy Pioneer costs **$95.87 a day**.

Both accruals use a **360-day year**. Before rounding, the daily cost is **(1,192,252.71 × 1% + 575,200 × 6%) ÷ 360 = $128.9847975**. Multiply by the days of delay before rounding to cents. The example uses fixed balances and rates and assumes the account earns no interest on collateral or short proceeds. A broker statement may reflect variable rates, daily collateral marks and accruals based on settlement dates. [S03](#source-S03)

## Separate the extra time from the smaller profit

A **compound annualized return** expresses a holding-period return as a one-year rate at the same pace. With net profit *G*, committed equity *C* and a holding period of *J* days, the formula is **(1 + G ÷ C)^(365 ÷ J) − 1**. Use **365 days to annualize the return**. The 360-day basis governs the two interest charges. For this comparison, treat the dividends as part of the total holding-period profit with no interim reinvestment.

At 119 days, the trade earns **$28,267.37** in the reference example, including the March dividends and modeled borrowing costs, before trading commissions and taxes. The “Time alone” column holds that profit constant while extending the holding period. The last column also deducts the extra borrowing costs. Both hold dividends constant to show the effect of the loans.

| Total holding period | Extra borrowing costs | Net holding-period profit | Time alone, annualized | After extra costs, annualized |
| --- | ---: | ---: | ---: | ---: |
| 119 days | $0.00 | $28,267.37 | 7.40% | 7.40% |
| 149 days (+30) | $3,869.54 | $24,397.83 | 5.87% | 5.05% |
| 209 days (+90) | $11,608.63 | $16,658.74 | 4.15% | 2.44% |

A **30-day** delay adds **$993.54** to the Exxon borrow fee and **$2,876.00** to the interest on the cash loan. The trade earns **2.03%** on equity over 149 days, or **5.05% annualized**. A **90-day** delay adds **$2,980.63** and **$8,628.00** respectively. The return falls to **1.39%** over 209 days, or **2.44% annualized**.

<figure class="central-bank-figure" style="max-width:28rem;padding-bottom:1rem">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 252" role="img" aria-labelledby="delay-en-title delay-en-desc" style="display:block;width:100%;height:auto">
<title id="delay-en-title">Annualized return by holding period</title><desc id="delay-en-desc">From 119 to 209 days, the annualized return falls from 7.40% to 4.15% at constant profit. With extra costs it falls to 2.44%.</desc>
<g fill="var(--color-paper)" font-size="16">
<text x="12" y="21">Annualized return by holding period</text>
<path d="M12 43H36" stroke="var(--color-muted)" stroke-width="2.5" stroke-dasharray="5 3"/><text x="43" y="49">Time alone</text>
<path d="M205 43H229" stroke="var(--color-accent)" stroke-width="2.5"/><text x="236" y="49">Time and carry</text>
<path d="M65 68H380 M65 131H380" stroke="var(--color-line-strong)" stroke-dasharray="2 4"/><path d="M65 194H380" stroke="var(--color-muted)"/>
<text x="52" y="73" text-anchor="end">8%</text><text x="52" y="136" text-anchor="end">4%</text><text x="52" y="199" text-anchor="end">0%</text>
<path d="M65 77.45L170 101.55L380 128.64" fill="none" stroke="var(--color-muted)" stroke-width="2.5" stroke-dasharray="5 3"/>
<path d="M65 77.45L170 114.46L380 155.57" fill="none" stroke="var(--color-accent)" stroke-width="2.5"/>
<g fill="var(--color-accent)"><circle cx="65" cy="77.45" r="3"/><circle cx="170" cy="114.46" r="3"/><circle cx="380" cy="155.57" r="3"/></g>
<text x="65" y="218" text-anchor="middle">119</text><text x="170" y="218" text-anchor="middle">149</text><text x="380" y="218" text-anchor="middle">209</text>
<text x="222" y="243" text-anchor="middle">Calendar days</text>
</g></svg>
<figcaption>Compound rates on a 365-day basis. Carry costs rise by $128.9847975 for each day of delay. Both lines hold dividends constant.</figcaption>
</figure>

## Check whether the delay crosses a dividend ex-date

Either delay keeps the Exxon short open across the next **$0.95** dividend, payable on **10 June 2024** to shareholders of record on **15 May**. If Exxon kept that calendar and the short was open on the ex-dividend date, the short seller would owe the lender another **11,617 × $0.95 = $11,036.15**. The payment would still be due if the shares were returned between the ex-date and the payment date. In the 3 May closing example, the stock loan had already ended by then. [S02](#source-S02) [S04](#source-S04) [S05](#source-S05) [S06](#source-S06)

With no extra Pioneer dividend, the delay would cost **$14,905.69** at 30 days or **$22,644.78** at 90 days versus the reference trade. Annualized returns would fall to **2.75%** and **0.82%** respectively. The merger agreement allowed Pioneer to pay a quarterly dividend of up to **$1.25 per share** with a record date from 1 April onward. If Pioneer had declared that amount and the holder were entitled to it, the position would receive **$6,250**, bringing the cost of the delay down to **$8,655.69** or **$16,394.78**. The figures show how dividend assumptions change the delayed trade. [S01](#source-S01) [S04](#source-S04)

## Reproduce the result in a spreadsheet

Put the reference net profit (28,267.3690975) in **B2**, the unrounded daily cost (128.9847975) in **B3**, equity (1,200,000) in **B4**, the reference days (119) in **B5** and the extra days (30 or 90) in **B6**. Put any additional dividend on the long position in **B7** and any additional payment owed to the short lender in **B8**. Enter both as positive amounts or set both to zero to isolate borrowing costs. The delay costs `=B3*B6-B7+B8`. For the annualized return use `=(1+(B2-B3*B6+B7-B8)/B4)^(365/(B5+B6))-1` and format as a percentage.

## Sources

<ol class="sources-list" role="list">
<li id="source-S01">
<span class="source-meta">S01 · ExxonMobil · SEC EDGAR · Published: 2024-01-08 · Accessed: 2026-12-29</span>
<a href="https://www.sec.gov/Archives/edgar/data/34088/000119312524003809/d558467d424b3.htm" target="_blank" rel="noopener noreferrer">Exxon–Pioneer merger prospectus</a>
<details><summary>Passages and scope</summary><p>Dated 5 January and filed 8 January 2024. See the 5 January market prices, fixed exchange ratio and Dividends section for the $1.25 Pioneer cap from April onward.</p></details>
</li>
<li id="source-S02">
<span class="source-meta">S02 · ExxonMobil · SEC EDGAR · Published: 2024-05-03 · Accessed: 2026-12-29</span>
<a href="https://www.sec.gov/Archives/edgar/data/34088/000095010324006322/dp210867_8k.htm" target="_blank" rel="noopener noreferrer">Filing confirming merger completion</a>
<details><summary>Passages and scope</summary><p>The Form 8-K confirms the 3 May 2024 closing and the conversion of Pioneer shares.</p></details>
</li>
<li id="source-S03">
<span class="source-meta">S03 · Interactive Brokers · Published: undated · Accessed: 2026-12-29</span>
<a href="https://www.interactivebrokers.com/en/pricing/short-sale-cost.php" target="_blank" rel="noopener noreferrer">Stock borrow fees and interest on short proceeds</a>
<details><summary>Passages and scope</summary><p>One broker’s methodology illustrates how collateral and the effective fee can vary. The rates used here are assumptions.</p></details>
</li>
<li id="source-S04">
<span class="source-meta">S04 · ExxonMobil · Published: 2024-04-26 · Accessed: 2026-12-29</span>
<a href="https://investor.exxonmobil.com/company-information/press-releases/detail/1162/exxonmobil-announces-first-quarter-2024-results" target="_blank" rel="noopener noreferrer">Exxon’s June dividend declaration</a>
<details><summary>Passages and scope</summary><p>The release gives $0.95 per share, a 15 May record date and payment on 10 June 2024.</p></details>
</li>
<li id="source-S05">
<span class="source-meta">S05 · SEC · Investor.gov · Published: 2015-10-29 · Accessed: 2026-12-29</span>
<a href="https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-51" target="_blank" rel="noopener noreferrer">Short selling and payments in lieu of dividends</a>
<details><summary>Passages and scope</summary><p>Explains the return of borrowed stock and the short seller’s obligation to compensate the lender for a dividend.</p></details>
</li>
<li id="source-S06">
<span class="source-meta">S06 · SEC · Investor.gov · Published: undated · Accessed: 2026-12-29</span>
<a href="https://www.investor.gov/introduction-investing/investing-basics/glossary/ex-dividend-dates-when-are-you-entitled-stock-and" target="_blank" rel="noopener noreferrer">Ex-dividend date and dividend entitlement</a>
<details><summary>Passages and scope</summary><p>Distinguishes the ex-date, record date and payment date. Settlement rules can change over time.</p></details>
</li>
</ol>
