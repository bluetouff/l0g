---
title: "How to Read US Bank Lending with the Fed’s H.8 and SLOOS"
description: "Why can business loans rise when banks tighten lending standards? Use the Fed’s spring 2020 data to calculate loan growth and net tightening."
pubDate: 2026-12-29T07:00:00+01:00
sourceGuide: "lire-credit-bancaire-americain-h8-sloos"
sourceUpdatedDate: 2026-12-29T07:00:00+01:00
category: fed
tags: ["banks","Federal Reserve","bank lending","methodology"]
summary: "US commercial banks added $319.8 billion in business loans outstanding between March 18 and April 8, 2020. A business drawing on a credit line it already holds faces a different decision from one applying for a new line."
draft: false
---

In spring 2020, a US business with a revolving credit line could draw cash under an agreement signed before the pandemic. A business approaching the same lender for its first line might need more collateral than it would have needed a few months earlier. The draw went straight onto the bank’s loan book. The tighter underwriting affected the next application. Federal Reserve researchers found evidence of precautionary draws in bank reports and company earnings calls. [S03](#source-S03) [S04](#source-S04)

## Find the business loan balance in H.8

Open the **April 17, 2020 H.8 release** and go to page 2. Line 10, *Commercial and industrial loans* (C&I), covers US commercial banks’ business loan balances in this category. Read the four weekly columns on the right, in seasonally adjusted billions of dollars. Line 1 is broader and includes securities. Page 1 gives annualized rates of change. [S01](#source-S01)

| Week ending | C&I loans outstanding ($ billions) |
| --- | ---: |
| March 18, 2020 | 2,551.1 |
| March 25, 2020 | 2,739.3 |
| April 1, 2020 | 2,846.0 |
| April 8, 2020 | 2,870.9 |

Subtract the first balance from the last. **2,870.9 − 2,551.1 = $319.8 billion**. Divide by the opening balance to calculate growth over the interval. **319.8 ÷ 2,551.1 × 100 = 12.54%**, or **12.5% in three weeks**. Use the archived release to reproduce the figures at their published precision. [S01](#source-S01)

<figure class="central-bank-figure" style="max-width:26rem;padding-bottom:1rem">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 412 180" role="img" lang="en" aria-labelledby="bank-chart-title bank-chart-desc" style="display:block;width:100%;height:auto">
<title id="bank-chart-title">Business loan balances above March 18</title>
<desc id="bank-chart-desc">Increase in C&amp;I loans since March 18, 2020, in billions of dollars.</desc>
<text x="10" y="20" text-anchor="start" fill="var(--color-paper)" font-size="16">Cumulative change · $ billions</text>
<line x1="22" y1="140" x2="383" y2="140" stroke="var(--color-line-strong)" stroke-width="1"/>
<polyline points="31,140.0 145,85.4 259,54.5 370,47.3" fill="none" stroke="var(--color-signal)" stroke-width="2.5"/>
<circle cx="31" cy="140.0" r="3.5" fill="var(--color-signal)"/>
<text x="31" y="129" text-anchor="start" fill="var(--color-paper)" font-size="16">0</text>
<text x="31" y="166" text-anchor="start" fill="var(--color-paper)" font-size="16">Mar 18</text>
<circle cx="145" cy="85.4" r="3.5" fill="var(--color-signal)"/>
<text x="145" y="74" text-anchor="middle" fill="var(--color-paper)" font-size="16">+188.2</text>
<text x="145" y="166" text-anchor="middle" fill="var(--color-paper)" font-size="16">Mar 25</text>
<circle cx="259" cy="54.5" r="3.5" fill="var(--color-signal)"/>
<text x="259" y="43" text-anchor="middle" fill="var(--color-paper)" font-size="16">+294.9</text>
<text x="259" y="166" text-anchor="middle" fill="var(--color-paper)" font-size="16">Apr 1</text>
<circle cx="370" cy="47.3" r="3.5" fill="var(--color-signal)"/>
<text x="370" y="36" text-anchor="end" fill="var(--color-paper)" font-size="16">+319.8</text>
<text x="370" y="166" text-anchor="end" fill="var(--color-paper)" font-size="16">Apr 8</text>
</svg>
<figcaption>Federal Reserve H.8, April 17, 2020. Seasonally adjusted C&amp;I loan balances, rebased to show the change since March 18.</figcaption>
</figure>

## Calculate net tightening from the survey responses

The Fed sent its quarterly *Senior Loan Officer Opinion Survey* (SLOOS) on March 23. Responses were due April 3 and covered the previous three months. In table 1, question 1.A, use the *All Respondents* column for loans and credit lines to large and middle-market firms. The survey suggests an annual sales threshold of $50 million for this borrower group. [S02](#source-S02) [S03](#source-S03)

Of the **65 banks** answering the question, 10 tightened considerably, 20 tightened somewhat, 32 reported little change and 3 eased. **Net tightening = (10 + 20 − 3) ÷ 65 × 100 = 41.5%.** Each bank has one vote. This measures how widespread the shift in underwriting was among respondents. An application rejection rate would require counts of individual credit decisions. [S02](#source-S02)

## A committed line can add to today’s loan balance

Consider a company that has drawn $2 million on a $10 million line. It draws another $5 million under the terms of the agreement. With everything else held constant, the loan on the bank’s books rises from $2 million to $7 million, while undrawn capacity falls from $8 million to $3 million. The bank can offer another customer a smaller line at renewal without changing the amount owed by the first borrower.

In March 2020, businesses built cash buffers against disruptions to revenue and funding. Fed researchers attributed most of the initial surge in C&I balances to draws on existing lines. Survey respondents also reported stronger demand from large and middle-market firms, with little overall change among small firms. New loan disbursements and repayments also affect the outstanding balance. H.8 does not break the $319.8 billion increase down by transaction. [S03](#source-S03) [S04](#source-S04)

## Apply the method to another quarter

Start with the [H.8 release calendar](https://www.federalreserve.gov/releases/h8/) and the [SLOOS archive](https://www.federalreserve.gov/data/sloos.htm). Record the loan category, seasonal adjustment and weekly dates. In the survey, read the questions on approval standards, terms on approved loans and demand by borrower size separately. Then check the survey commentary for evidence of draws, repayments or cash needs. Here, the three-week balance comparison overlaps the survey window and extends a few days beyond it. The two sources document concurrent changes across different populations.

To work through the funding side of a bank’s balance sheet, see [how to calculate deposit beta](/en/guides/calculate-bank-deposit-beta/).

## Sources

<ol class="sources-list" role="list">
<li id="source-S01">
<span class="source-meta">S01 · Federal Reserve Board · Published: 2020-04-17 · Accessed: 2026-12-29</span>
<a href="https://www.federalreserve.gov/releases/h8/20200417/" target="_blank" rel="noopener noreferrer">H.8 release for April 17, 2020</a>
<details><summary>Passages and scope</summary><p>Page 2, line 10. The final four columns are seasonally adjusted weekly balances.</p></details>
</li>
<li id="source-S02">
<span class="source-meta">S02 · Federal Reserve Board · Published: 2020-05-04 · Accessed: 2026-12-29</span>
<a href="https://www.federalreserve.gov/data/sloos/sloos-202004-table-1.htm" target="_blank" rel="noopener noreferrer">SLOOS domestic bank responses</a>
<details><summary>Passages and scope</summary><p>Table 1, question 1.A, first column. Use the number answering this specific question.</p></details>
</li>
<li id="source-S03">
<span class="source-meta">S03 · Federal Reserve Board · Published: 2020-05-04 · Accessed: 2026-12-29</span>
<a href="https://www.federalreserve.gov/data/sloos/sloos-202004.htm" target="_blank" rel="noopener noreferrer">April 2020 SLOOS summary and field dates</a>
<details><summary>Passages and scope</summary><p>Business lending discussion and footnote 1. Demand is reported by lenders participating in the survey.</p></details>
</li>
<li id="source-S04">
<span class="source-meta">S04 · Federal Reserve Board · Published: 2020-07-31 · Accessed: 2026-12-29</span>
<a href="https://www.federalreserve.gov/econres/notes/feds-notes/how-did-banks-fund-c-and-i-drawdowns-at-the-onset-of-the-covid-19-crisis-20200731.html" target="_blank" rel="noopener noreferrer">How Did Banks Fund C&amp;I Drawdowns at the Onset of the COVID-19 Crisis?</a>
<details><summary>Passages and scope</summary><p>The authors combine bank data with commentary on March credit line draws and distinguish subsequent Paycheck Protection Program lending.</p></details>
</li>
</ol>
