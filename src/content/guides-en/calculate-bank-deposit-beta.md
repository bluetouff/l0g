---
title: "How to Calculate a Bank’s Deposit Beta"
description: "Calculate deposit beta from East West Bancorp’s annual report and the Fed’s effective rate. Compare all deposits with interest-bearing accounts."
pubDate: 2026-12-29T07:00:00+01:00
sourceGuide: "calculer-beta-depots-banque"
sourceUpdatedDate: 2026-12-29T07:00:00+01:00
category: fed
tags: ["banks","Federal Reserve","deposits","methodology"]
summary: "East West Bancorp’s average deposit cost rose 173 basis points from 2022 to 2023. The increase was 239 basis points on interest-bearing deposits alone. The same bank therefore has two useful measures of rate pass-through."
draft: false
---

East West Bancorp paid an average **2.19%** on all deposits in 2023, up from **0.46%** in 2022. An investor looking only at interest-bearing deposits will find a different pair of rates in the same annual report, **3.19%** and **0.80%**. The choice matters when asking how much of a rise in the policy benchmark reached the bank’s funding costs. [S01](#source-S01)

## Choose a deposit base and a benchmark

**Deposit beta** is the change in the average rate paid on deposits divided by the change in a benchmark rate over the same period. For US banks, New York Fed researchers use the effective federal funds rate (EFFR), an overnight market rate. A beta of 0.40 means that 40 basis points of a 100-basis-point benchmark move passed through to deposit costs. One basis point is 0.01 percentage point. [S02](#source-S02) [S03](#source-S03)

To get the cost of **all deposits**, divide a full year’s deposit interest expense by that year’s average total deposits. For the **interest-bearing deposit rate**, divide the same expense by the average interest-bearing balance. Zero-interest accounts count in the first denominator. An advertised savings rate describes the terms on one product. The average funding cost reflects how much money customers actually hold in each product. [S01](#source-S01) [S03](#source-S03)

## Work through East West Bancorp’s annual report

Page 40 of the 2023 Form 10-K gives both years’ average deposit costs. For the benchmark, use the Fed’s **RIFSPFFNA** series, which averages daily readings for each calendar year. A December reading would put a year-end rate alongside a full year of deposit costs. [S01](#source-S01) [S02](#source-S02)

| Annual average | 2022 | 2023 | Change |
| --- | ---: | ---: | ---: |
| Effective federal funds rate | 1.69% | 5.03% | +334 bp |
| Cost of all deposits | 0.46% | 2.19% | +173 bp |
| Cost of interest-bearing deposits | 0.80% | 3.19% | +239 bp |

For all deposits, **173 ÷ 334 = 0.518**, a beta of about **52%**. For interest-bearing deposits, **239 ÷ 334 = 0.716**, or **72%**. Both estimates use rounded annual averages. They capture the change between 2022 and 2023. A cumulative beta measured from just before the first rate hike would use a different starting point. [S01](#source-S01) [S02](#source-S02)

<figure class="central-bank-figure" style="max-width:26rem;padding-bottom:1rem">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 412 180" role="img" lang="en" aria-labelledby="bank-chart-title bank-chart-desc" style="display:block;width:100%;height:auto">
<title id="bank-chart-title">Deposit costs followed the benchmark</title>
<desc id="bank-chart-desc">Annual average rate changes from 2022 to 2023 in basis points.</desc>
<text x="10" y="21" text-anchor="start" fill="var(--color-paper)" font-size="16">Change in basis points · 2022 to 2023</text>
<text x="10" y="61" text-anchor="start" fill="var(--color-paper)" font-size="16">Fed funds</text>
<line x1="166" y1="56" x2="329.65999999999997" y2="56" stroke="var(--color-muted)" stroke-width="5"/>
<text x="401" y="61" text-anchor="end" fill="var(--color-paper)" font-size="16">+334</text>
<text x="10" y="108" text-anchor="start" fill="var(--color-paper)" font-size="16">All deposits</text>
<line x1="166" y1="103" x2="250.76999999999998" y2="103" stroke="var(--color-signal)" stroke-width="5"/>
<text x="401" y="108" text-anchor="end" fill="var(--color-paper)" font-size="16">+173</text>
<text x="10" y="155" text-anchor="start" fill="var(--color-paper)" font-size="16">Interest-bearing</text>
<line x1="166" y1="150" x2="283.11" y2="150" stroke="var(--color-signal)" stroke-width="5"/>
<text x="401" y="155" text-anchor="end" fill="var(--color-paper)" font-size="16">+239</text>
<line x1="166" y1="37" x2="166" y2="166" stroke="var(--color-line-strong)" stroke-width="1"/>
</svg>
<figcaption>East West Bancorp and Federal Reserve. Each bar starts at zero. Divide each deposit rate change by the 334-basis-point benchmark move.</figcaption>
</figure>

## How the deposit mix changes the result

Noninterest-bearing balances fell from **42% to 31%** of East West Bancorp’s average deposits. The bank attributed the increase in funding costs both to higher rates and to customers moving money into higher-yielding products. The weights provide a cross-check. In 2023, roughly 69% of deposits earned interest. **0.69 × 3.19% ≈ 2.20%**, close to the reported 2.19% after rounding. For 2022, **0.58 × 0.80% ≈ 0.46%**. A change in the mix can affect the all-deposit beta even within a single institution. [S01](#source-S01)

## Convert a rate increase into dollars of expense

Consider a hypothetical bank that carries **$100 billion** in interest-bearing deposits for a year. A **0.40 percentage point** increase in their annual cost adds **$100 billion × 0.004 = $400 million per year** at the new rate. If the increase takes effect halfway through the year, the extra expense for that year is roughly $200 million, assuming steady balances. To estimate the effect on net interest margin, an analyst also needs the income earned on loans and securities.

When comparing banks, use the same deposit base, dates, frequency and benchmark. If the benchmark is unchanged, the denominator is zero and the beta is undefined. With only a small move, rounding can materially change the answer. When deposit costs continue rising during a Fed pause, check for maturing time deposits and shifts into better-paying accounts. [S03](#source-S03)

For the asset side, see [how to read bank lending with H.8 and SLOOS](/en/guides/read-us-bank-lending-h8-sloos/). The [bank earnings guide to risk](/en/analysis/q2-2026-bank-earnings-reading-the-risk/) puts funding costs in the context of interest margins.

## Sources

<ol class="sources-list" role="list">
<li id="source-S01">
<span class="source-meta">S01 · East West Bancorp · SEC EDGAR · Published: 2024-02-29 · Accessed: 2026-12-29</span>
<a href="https://www.sec.gov/Archives/edgar/data/1069157/000106915724000020/ewbc-20231231.htm" target="_blank" rel="noopener noreferrer">2023 Form 10-K</a>
<details><summary>Passages and scope</summary><p>Page 40, management discussion and analysis. Annual average costs and noninterest-bearing shares for the consolidated company.</p></details>
</li>
<li id="source-S02">
<span class="source-meta">S02 · Federal Reserve Board · FRED · Updated: 2026-01-02 · Accessed: 2026-12-29</span>
<a href="https://fred.stlouisfed.org/data/RIFSPFFNA" target="_blank" rel="noopener noreferrer">Effective federal funds rate, annual averages</a>
<details><summary>Passages and scope</summary><p>H.15 series RIFSPFFNA, observations for 2022 and 2023. The date shown is the update date of the series consulted.</p></details>
</li>
<li id="source-S03">
<span class="source-meta">S03 · Federal Reserve Bank of New York · Published: 2023-04-11 · Accessed: 2026-12-29</span>
<a href="https://libertystreeteconomics.newyorkfed.org/2023/04/deposit-betas-up-up-and-away/" target="_blank" rel="noopener noreferrer">Deposit Betas: Up, Up, and Away?</a>
<details><summary>Passages and scope</summary><p>The authors use interest expense and average balances and also measure cumulative pass-through over a rate cycle.</p></details>
</li>
</ol>
