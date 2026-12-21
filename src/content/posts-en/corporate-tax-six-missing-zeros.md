---
title: "Google’s taxes and the limits of EU disclosure"
seoTitle: "Google, EU tax transparency and a comparison of 30 US companies | l0g"
ogTitle: "Checking Google’s tax figures"
description: "One row covers nearly 93% of payments in a country-by-country report. We tried to match the figures for Google’s parent to its US accounts."
pubDate: "2026-12-21T18:07:00+01:00"
updatedDate: "2026-12-21T19:00:47+01:00"
revisionNote: "We clarified the limits of the Alphabet comparison. The $563 million is a difference between reports. At Cognizant, the error concerns the unit supplied to software."
sourceArticle: "impots-multinationales-six-zeros"
sourceUpdatedDate: "2026-12-21T19:00:47+01:00"
tags: ["Tax", "Alphabet", "Google", "Cognizant", "SEC", "United States", "European Union", "Financial data"]
draft: false
ogImage: "/illustrations/news/impots-six-zeros-20261221.jpg"
ogLayout: "immersive"
quickTake:
  fact: "For 2025, the cash income taxes in Alphabet’s European country report add up to about $563 million less than the worldwide figure in its US accounts."
  importance: "EU rules give France its own row and group the US with the rest of the world. The method Alphabet follows leaves readers to compare the two totals on their own."
  uncertainty: "The reports can count different payments. The documents we reviewed neither explain the difference nor give grounds to treat it as unpaid tax."
---

Open the European tax report for Alphabet, Google’s parent, and there’s a row for France. It gives the income tax the group attributed to France in 2025 down to the dollar. To find the United States, where Alphabet says it paid more than $16 billion that year, you need a different document. [S06](#source-S06) [S07](#source-S07)

In [part one of this investigation](/en/analysis/google-tax-france-ireland/), we wanted to know where Google books the profit on an ad seen in France. To check our figures we added up every cash income tax entry in the European report, including the rest of the world. Our sum came to about **$563 million less** than the worldwide figure in Alphabet’s US annual report. [S06](#source-S06) [S07](#source-S07)

That $563 million is the difference between two ways of reporting payments. **Neither document suggests Alphabet owes that amount to a tax authority.** Accounting for the difference would mean knowing which payments and refunds went into each calculation. How far can a reader get with the figures Europe makes public?

## The US share of the last row

On February 5, 2026, Alphabet filed its annual report in the US. Note 14 separates payments to the federal government from those to state and local authorities. Together they come to **$16.577 billion**. Add the income taxes paid abroad and the sum matches Alphabet’s worldwide total of **$21.526 billion** after refunds. [S07](#source-S07)

On December 18, the Irish companies registry received Alphabet’s European disclosure. France and Ireland, bundled with other countries in the US accounts, each get a row of their own. A few entries in the cash column carry a minus sign, including Finland’s. Keeping those signs, we got $1.489 billion for the 29 jurisdictions listed by name. [S06](#source-S06) [S07](#source-S07)

The last row covers everywhere else, including the US. It accounts for **$19.474 billion**, nearly 93% of the total in this report. EU rules call for precisely this arrangement. Companies must break out each member state and certain jurisdictions on EU tax lists, then group the others together. [S06](#source-S06) [S14](#source-S14)

The full column adds up to **$20,963,209,806**. Both documents report cash paid in 2025 in US dollars. We set aside the column showing tax accrued on that year’s profits, some of which may be settled later. Breaking down the final row would help readers compare payments country by country. It would leave the worldwide sum unchanged. [S06](#source-S06) [S07](#source-S07) [S15](#source-S15)

## How Cognizant’s tax figure lost six zeros

We tried the same exercise for 30 US multinationals, including Alphabet. First we had to check how well software read the reports. One discrepancy stood out. IT services company Cognizant reported **$985 million** in worldwide income tax payments for 2025. A data feed from the US Securities and Exchange Commission put that same item at **$985**. [S01](#source-S01) [S02](#source-S02) [S08](#source-S08) [S09](#source-S09)

Two words at the top of Cognizant’s table give the unit for the entire column. *In millions.* The five entries bear this out. Cognizant reports $272 million in federal tax and $140 million in state and local taxes. The UK and India together account for another $472 million. Add $101 million for the rest of the world and the total comes to $985 million after refunds. [S01](#source-S01) [S16](#source-S16)

Software comparing thousands of companies can skip the column headings. Behind the numbers in a [US annual report](/en/guides/how-to-read-10-k-sec/), digital labels tell a computer what each tagged figure measures, which currency it uses and how many zeros to add, if any. The language those labels use is called [XBRL](/en/glossary/xbrl/). [S04](#source-S04)

We inspected the labels on Cognizant’s tax table. In the file submitted on February 12, 2026, the instruction to read the figures as millions is missing from all five items and the total. The SEC faithfully passes along the result in single dollars. The mistake was there when the filing reached the regulator. [S01](#source-S01) [S02](#source-S02)

<figure class="infographic" id="figure-01" style="width:100%;max-width:436px;margin:2.1rem auto 2.45rem;padding-bottom:.4rem">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 270" style="display:block;width:100%;height:auto" role="img" aria-labelledby="tz1t tz1d">
<title id="tz1t">Cognizant, one number on the page</title>
<desc id="tz1d">Both the tax table and cash flows show 985 million. Software reads $985 and $985 million respectively.</desc>
<rect x="1" y="1" width="398" height="268" rx="14" fill="var(--color-surface)" stroke="var(--color-line-strong)"/>
<g font-family="var(--font-read,system-ui,sans-serif)" font-weight="400" stroke-linecap="round" stroke-linejoin="round">
<text x="200" y="28" font-size="16" text-anchor="middle" fill="var(--color-bright)">Cognizant, one number on the page</text>
<path d="M21 43H379" stroke="var(--color-line-strong)" stroke-width="1" fill="none"/>
<path d="M102 57H122L132 67V93H102Z M122 57V67H132 M109 74H124 M109 80H124 M109 86H118" stroke="var(--color-signal)" stroke-width="1.3" fill="none"/>
<text x="146" y="70" font-size="16" text-anchor="start" fill="var(--color-bright)">985</text>
<text x="146" y="89" font-size="14" text-anchor="start" fill="var(--color-muted)">in millions of dollars</text>
<path d="M200 100V107Q200 116 191 116H107Q98 116 98 125V134M94 130L98 134L102 130" stroke="var(--color-accent)" stroke-width="1.45" fill="none"/>
<path d="M200 107Q200 116 209 116H293Q302 116 302 125V134M298 130L302 134L306 130" stroke="var(--color-signal)" stroke-width="1.45" fill="none"/>
<text x="98" y="155" font-size="14.8" text-anchor="middle" fill="var(--color-accent)">Tax note</text>
<text x="302" y="155" font-size="14.8" text-anchor="middle" fill="var(--color-signal)">Cash flows</text>
<text x="98" y="177" font-size="14" text-anchor="middle" fill="var(--color-muted)">Scale omitted</text>
<text x="302" y="177" font-size="14" text-anchor="middle" fill="var(--color-muted)">Add six zeros</text>
<path d="M200 145V223 M30 190H166 M234 190H370" stroke="var(--color-line-strong)" stroke-width="1" fill="none"/>
<text x="98" y="214" font-size="16.6" text-anchor="middle" fill="var(--color-accent)">$985</text>
<text x="302" y="214" font-size="16.6" text-anchor="middle" fill="var(--color-signal)">$985,000,000</text>
<path d="M58 235L63 240L58 245 M67 245H75" stroke="var(--color-muted)" stroke-width="1.4" fill="none"/>
<text x="214" y="246" font-size="14" text-anchor="middle" fill="var(--color-muted)">Figures returned by the SEC</text>
</g>
</svg>
<figcaption style="font-size:.86rem;line-height:1.55;margin-top:.7rem">2025 cash income tax. The two fields have distinct definitions. <a href="#source-S01">S01</a> <a href="#source-S02">S02</a> <a href="#source-S03">S03</a></figcaption>
</figure>

Earlier in the same report, Cognizant lays out the cash that came in and went out over the year. There’s the number 985 again, this time with instructions to add six zeros. Ask the SEC for that field and the answer comes back **985,000,000**. There’s a reason to be careful about swapping one field for another. Only the tax note explicitly says refunds have been deducted. Fortunately, the heading and five amounts in that note are enough to establish the correct figure on their own. [S01](#source-S01) [S02](#source-S02) [S03](#source-S03)

The SEC warned companies about this risk in 2016. We’ve run into problems with automated data before, while examining [the portfolios investment managers report to the SEC](/en/analysis/13f-errors-model-portfolios/). At Cognizant, restoring the unit printed at the top of the table gives us the reported figure. At Alphabet, we did the arithmetic ourselves using the original documents. [S01](#source-S01) [S05](#source-S05) [S06](#source-S06) [S07](#source-S07)

## How often does the sum work?

Teradata saved us the trouble of adding up the country figures. It printed a worldwide total down to the last dollar, $71,463,086. Round that to the nearest million, as the company does in its US accounts, and it matches the reported $71 million. At Veralto we did the addition ourselves. The $235,055,003 in its country report rounds to the same $235 million it filed at home. [S11](#source-S11) [S12](#source-S12) [S09](#source-S09)

American Express was another story. The amounts listed in its Irish filing add up to just over $3.1 billion. In the US it reported $3.195 billion. As with Alphabet, we can establish the difference, about **$93 million**, from the original documents without converting currencies or relying on a data feed. [S13](#source-S13) [S09](#source-S09)

For the other 26 groups we compared US accounts with the country figures collected by the EU Tax Observatory in Taxplorer. The database expresses amounts in euros, so we converted them back to dollars at the 2025 average exchange rate. These estimates help us decide which filings warrant a closer look. They carry less precision than the four direct comparisons. [S08](#source-S08) [S09](#source-S09) [S10](#source-S10)

<figure class="infographic" id="figure-02" style="width:100%;max-width:436px;margin:2.1rem auto 2.45rem;padding-bottom:.4rem">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 302" style="display:block;width:100%;height:auto" role="img" aria-labelledby="tz2t tz2d">
<title id="tz2t">Which report has the higher total?</title>
<desc id="tz2d">Among ten gaps over $10 million, four US annual reports show higher totals and six show lower totals.</desc>
<rect x="1" y="1" width="398" height="300" rx="14" fill="var(--color-surface)" stroke="var(--color-line-strong)"/>
<g font-family="var(--font-read,system-ui,sans-serif)" font-weight="400" stroke-linecap="round" stroke-linejoin="round">
<text x="200" y="28" font-size="16" text-anchor="middle" fill="var(--color-bright)">Which report has the higher total?</text>
<path d="M21 43H379" stroke="var(--color-line-strong)" stroke-width="1" fill="none"/>
<text x="18" y="64" font-size="13.8" text-anchor="start" fill="var(--color-muted)">Company</text>
<text x="120" y="64" font-size="13.5" text-anchor="middle" fill="var(--color-accent)">− Countries</text>
<text x="172" y="64" font-size="13.5" text-anchor="middle" fill="var(--color-muted)">0</text>
<text x="263" y="64" font-size="13.5" text-anchor="middle" fill="var(--color-signal)">+ US accounts</text>
<text x="382" y="64" font-size="13.8" text-anchor="end" fill="var(--color-muted)">$m</text>
<path d="M172 71V292 M19 159H381" stroke="var(--color-line-strong)" stroke-width="1" fill="none"/>
<text x="18" y="86" font-size="13.7" text-anchor="start" fill="var(--color-bright)">Alphabet*</text>
<path d="M172 82H333.52" stroke="var(--color-signal)" stroke-width="2.1" fill="none"/>
<circle cx="333.52" cy="82" r="3" fill="var(--color-signal)"/>
<text x="382" y="86" font-size="14.1" text-anchor="end" fill="var(--color-signal)">+563</text>
<text x="18" y="107" font-size="13.7" text-anchor="start" fill="var(--color-bright)">AmEx*</text>
<path d="M172 103H198.81" stroke="var(--color-signal)" stroke-width="2.1" fill="none"/>
<circle cx="198.81" cy="103" r="3" fill="var(--color-signal)"/>
<text x="382" y="107" font-size="14.1" text-anchor="end" fill="var(--color-signal)">+93</text>
<text x="18" y="128" font-size="13.7" text-anchor="start" fill="var(--color-bright)">Thermo Fisher</text>
<path d="M172 124H184.58" stroke="var(--color-signal)" stroke-width="2.1" fill="none"/>
<circle cx="184.58" cy="124" r="3" fill="var(--color-signal)"/>
<text x="382" y="128" font-size="14.1" text-anchor="end" fill="var(--color-signal)">+44</text>
<text x="18" y="149" font-size="13.7" text-anchor="start" fill="var(--color-bright)">Pfizer</text>
<path d="M172 145H176.57" stroke="var(--color-signal)" stroke-width="2.1" fill="none"/>
<circle cx="176.57" cy="145" r="3" fill="var(--color-signal)"/>
<text x="382" y="149" font-size="14.1" text-anchor="end" fill="var(--color-signal)">+16</text>
<text x="18" y="178" font-size="13.7" text-anchor="start" fill="var(--color-bright)">Mondelez</text>
<path d="M172 174H167.69" stroke="var(--color-accent)" stroke-width="2.1" fill="none"/>
<circle cx="167.69" cy="174" r="3" fill="var(--color-accent)"/>
<text x="382" y="178" font-size="14.1" text-anchor="end" fill="var(--color-accent)">−15</text>
<text x="18" y="199" font-size="13.7" text-anchor="start" fill="var(--color-bright)">ServiceNow</text>
<path d="M172 195H163.12" stroke="var(--color-accent)" stroke-width="2.1" fill="none"/>
<circle cx="163.12" cy="195" r="3" fill="var(--color-accent)"/>
<text x="382" y="199" font-size="14.1" text-anchor="end" fill="var(--color-accent)">−31</text>
<text x="18" y="220" font-size="13.7" text-anchor="start" fill="var(--color-bright)">Coca-Cola</text>
<path d="M172 216H161.74" stroke="var(--color-accent)" stroke-width="2.1" fill="none"/>
<circle cx="161.74" cy="216" r="3" fill="var(--color-accent)"/>
<text x="382" y="220" font-size="14.1" text-anchor="end" fill="var(--color-accent)">−36</text>
<text x="18" y="241" font-size="13.7" text-anchor="start" fill="var(--color-bright)">Honeywell</text>
<path d="M172 237H156.69" stroke="var(--color-accent)" stroke-width="2.1" fill="none"/>
<circle cx="156.69" cy="237" r="3" fill="var(--color-accent)"/>
<text x="382" y="241" font-size="14.1" text-anchor="end" fill="var(--color-accent)">−53</text>
<text x="18" y="262" font-size="13.7" text-anchor="start" fill="var(--color-bright)">Mastercard</text>
<path d="M172 258H137.38" stroke="var(--color-accent)" stroke-width="2.1" fill="none"/>
<circle cx="137.38" cy="258" r="3" fill="var(--color-accent)"/>
<text x="382" y="262" font-size="14.1" text-anchor="end" fill="var(--color-accent)">−121</text>
<text x="18" y="283" font-size="13.7" text-anchor="start" fill="var(--color-bright)">Amgen</text>
<path d="M172 279H130.25" stroke="var(--color-accent)" stroke-width="2.1" fill="none"/>
<circle cx="130.25" cy="279" r="3" fill="var(--color-accent)"/>
<text x="382" y="283" font-size="14.1" text-anchor="end" fill="var(--color-accent)">−145</text>
</g>
</svg>
<figcaption style="font-size:.86rem;line-height:1.55;margin-top:.7rem">Gaps above $10 million in 2025. Positive numbers mean the US total is higher. * Original dollar report. Other differences estimated. <a href="#source-S06">S06</a> <a href="#source-S08">S08</a> <a href="#source-S09">S09</a> <a href="#source-S10">S10</a> <a href="#source-S13">S13</a></figcaption>
</figure>

Once we restored Cognizant’s six zeros, **ten of the 30 groups** cleared the $10 million threshold we chose for further scrutiny. Four reported a higher number in their US accounts. For the other six, the country totals came out higher, by about $145 million in Amgen’s case. Alphabet alone would have given us a misleading impression of which way the differences tend to run. [S08](#source-S08) [S09](#source-S09) [S10](#source-S10)

<details class="filing-method"><summary>Compare all 30 groups and open their US filings</summary><p>US$ millions, 2025. Each entry gives the US annual report figure first, followed by the country total from the original report (*) or estimated from Taxplorer (≈). Dates refer to US filings. <a href="#source-S08">S08</a> <a href="#source-S09">S09</a> <a href="#source-S10">S10</a></p><ul><li><a href="https://www.sec.gov/Archives/edgar/data/66740/000006674026000014/mmm-20251231.htm" target="_blank" rel="noopener noreferrer">3M</a> (2026-02-03) · 800 vs ≈ 798.5</li><li><a href="https://www.sec.gov/Archives/edgar/data/1559720/000155972026000004/abnb-20251231.htm" target="_blank" rel="noopener noreferrer">Airbnb</a> (2026-02-12) · 232 vs ≈ 231.6</li><li><a href="https://www.sec.gov/Archives/edgar/data/1652044/000165204426000018/goog-20251231.htm" target="_blank" rel="noopener noreferrer">Alphabet</a> (2026-02-05) · 21,526 vs 20,963.21 *</li><li><a href="https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm" target="_blank" rel="noopener noreferrer">Amazon</a> (2026-02-06) · 8,295 vs ≈ 8,295.2</li><li><a href="https://www.sec.gov/Archives/edgar/data/4962/000000496226000080/axp-20251231.htm" target="_blank" rel="noopener noreferrer">American Express</a> (2026-02-06) · 3,195 vs 3,101.582 *</li><li><a href="https://www.sec.gov/Archives/edgar/data/318154/000031815426000010/amgn-20251231.htm" target="_blank" rel="noopener noreferrer">Amgen</a> (2026-02-13) · 4,300 vs ≈ 4,445.5</li><li><a href="https://www.sec.gov/Archives/edgar/data/875045/000087504526000013/biib-20251231.htm" target="_blank" rel="noopener noreferrer">Biogen</a> (2026-02-06) · 864 vs ≈ 864.6</li><li><a href="https://www.sec.gov/Archives/edgar/data/1075531/000107553126000009/bkng-20251231.htm" target="_blank" rel="noopener noreferrer">Booking Holdings</a> (2026-02-18) · 2,279 vs ≈ 2,271.3</li><li><a href="https://www.sec.gov/Archives/edgar/data/21344/000162828026010047/ko-20251231.htm" target="_blank" rel="noopener noreferrer">Coca-Cola</a> (2026-02-20) · 2,873 vs ≈ 2,908.7</li><li><a href="https://www.sec.gov/Archives/edgar/data/1058290/000105829026000008/ctsh-20251231.htm" target="_blank" rel="noopener noreferrer">Cognizant</a> (2026-02-12) · 985 vs ≈ 985.4</li><li><a href="https://www.sec.gov/Archives/edgar/data/1561550/000162828026008819/ddog-20251231.htm" target="_blank" rel="noopener noreferrer">Datadog</a> (2026-02-18) · 17.649 vs ≈ 17.6</li><li><a href="https://www.sec.gov/Archives/edgar/data/1467623/000146762326000008/dbx-20251231.htm" target="_blank" rel="noopener noreferrer">Dropbox</a> (2026-02-20) · 56.9 vs ≈ 58.2</li><li><a href="https://www.sec.gov/Archives/edgar/data/1101239/000110123926000032/eqix-20251231.htm" target="_blank" rel="noopener noreferrer">Equinix</a> (2026-02-11) · 207 vs ≈ 207.2</li><li><a href="https://www.sec.gov/Archives/edgar/data/798354/000079835426000009/fi-20251231.htm" target="_blank" rel="noopener noreferrer">Fiserv</a> (2026-02-19) · 1,369 vs ≈ 1,368.5</li><li><a href="https://www.sec.gov/Archives/edgar/data/1932393/000193239326000007/gehc-20251231.htm" target="_blank" rel="noopener noreferrer">GE HealthCare</a> (2026-02-04) · 429 vs ≈ 428.9</li><li><a href="https://www.sec.gov/Archives/edgar/data/1467858/000146785826000013/gm-20251231.htm" target="_blank" rel="noopener noreferrer">General Motors</a> (2026-01-27) · 1,548 vs ≈ 1,548.3</li><li><a href="https://www.sec.gov/Archives/edgar/data/882095/000088209526000006/gild-20251231.htm" target="_blank" rel="noopener noreferrer">Gilead</a> (2026-02-24) · 3,215 vs ≈ 3,212.8</li><li><a href="https://www.sec.gov/Archives/edgar/data/773840/000077384026000013/hon-20251231.htm" target="_blank" rel="noopener noreferrer">Honeywell</a> (2026-02-17) · 1,798 vs ≈ 1,851.3</li><li><a href="https://www.sec.gov/Archives/edgar/data/1141391/000114139126000013/ma-20251231.htm" target="_blank" rel="noopener noreferrer">Mastercard</a> (2026-02-11) · 3,020 vs ≈ 3,140.6</li><li><a href="https://www.sec.gov/Archives/edgar/data/1326801/000162828026003942/meta-20251231.htm" target="_blank" rel="noopener noreferrer">Meta</a> (2026-01-29) · 7,578 vs ≈ 7,577.8</li><li><a href="https://www.sec.gov/Archives/edgar/data/1103982/000162828026005345/mdlz-20251231.htm" target="_blank" rel="noopener noreferrer">Mondelez</a> (2026-02-04) · 1,074 vs ≈ 1,089</li><li><a href="https://www.sec.gov/Archives/edgar/data/895421/000089542126000086/ms-20251231.htm" target="_blank" rel="noopener noreferrer">Morgan Stanley</a> (2026-02-19) · 3,504 vs ≈ 3,503.7</li><li><a href="https://www.sec.gov/Archives/edgar/data/78003/000007800326000026/pfe-20251231.htm" target="_blank" rel="noopener noreferrer">Pfizer</a> (2026-02-26) · 4,688 vs ≈ 4,672.1</li><li><a href="https://www.sec.gov/Archives/edgar/data/1506293/000150629326000021/pins-20251231.htm" target="_blank" rel="noopener noreferrer">Pinterest</a> (2026-02-12) · 22.376 vs ≈ 24.1</li><li><a href="https://www.sec.gov/Archives/edgar/data/64040/000006404026000013/spgi-20251231.htm" target="_blank" rel="noopener noreferrer">S&amp;P Global</a> (2026-02-11) · 1,502 vs ≈ 1,501.3</li><li><a href="https://www.sec.gov/Archives/edgar/data/1373715/000137371526000007/now-20251231.htm" target="_blank" rel="noopener noreferrer">ServiceNow</a> (2026-01-29) · 283 vs ≈ 313.9</li><li><a href="https://www.sec.gov/Archives/edgar/data/93751/000009375126000124/stt-20251231.htm" target="_blank" rel="noopener noreferrer">State Street</a> (2026-02-19) · 594 vs ≈ 593.6</li><li><a href="https://www.sec.gov/Archives/edgar/data/816761/000162828026012671/tdc-20251231.htm" target="_blank" rel="noopener noreferrer">Teradata</a> (2026-02-27) · 71 vs 71.463 *</li><li><a href="https://www.sec.gov/Archives/edgar/data/97745/000009774526000018/tmo-20251231.htm" target="_blank" rel="noopener noreferrer">Thermo Fisher</a> (2026-02-26) · 1,776 vs ≈ 1,732.2</li><li><a href="https://www.sec.gov/Archives/edgar/data/1967680/000196768026000011/vlto-20251231.htm" target="_blank" rel="noopener noreferrer">Veralto</a> (2026-02-20) · 235 vs 235.055 *</li></ul></details>

## One country gets the money, another gets the entry

To understand how to read the line for France or Ireland, we turned to the reporting instructions Alphabet chose to follow. The EU text gives the example of a company lending money abroad. Here’s how it works with some illustrative figures. [S06](#source-S06) [S14](#source-S14) [S15](#source-S15)

A company in country A is due $100 in interest from a borrower in country B. The borrower sends $10 to its own tax authority and pays the lender the remaining $90. That’s [withholding tax](/en/glossary/retenue-a-la-source/). Where should a reader look for the $10 in the lender’s country report?

<figure class="infographic" id="figure-03" style="width:100%;max-width:436px;margin:2.1rem auto 2.45rem;padding-bottom:.4rem">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 289" style="display:block;width:100%;height:auto" role="img" aria-labelledby="tz3t tz3d">
<title id="tz3t">Where does the $100 in interest go?</title>
<desc id="tz3d">Country B receives $10. The lender in country A receives $90 and reports the $10 tax in A.</desc>
<rect x="1" y="1" width="398" height="287" rx="14" fill="var(--color-surface)" stroke="var(--color-line-strong)"/>
<g font-family="var(--font-read,system-ui,sans-serif)" font-weight="400" stroke-linecap="round" stroke-linejoin="round">
<text x="200" y="28" font-size="16" text-anchor="middle" fill="var(--color-bright)">Where does the $100 in interest go?</text>
<path d="M21 43H379" stroke="var(--color-line-strong)" stroke-width="1" fill="none"/>
<path d="M89 89V62H119V89 M84 89H124 M95 69H99 M108 69H112 M95 76H99 M108 76H112 M101 89V83H107V89" stroke="var(--color-bright)" stroke-width="1.25" fill="none"/>
<text x="138" y="72" font-size="14.7" text-anchor="start" fill="var(--color-bright)">Borrower in country B</text>
<text x="138" y="90" font-size="14" text-anchor="start" fill="var(--color-muted)">Interest due, $100</text>
<path d="M200 99V107Q200 115 190 115H95Q87 115 87 123V140 M83 136L87 140L91 136" stroke="var(--color-accent)" stroke-width="1.4" fill="none"/>
<path d="M200 107Q200 115 210 115H305Q313 115 313 123V140 M309 136L313 140L317 136" stroke="var(--color-signal)" stroke-width="1.4" fill="none"/>
<text x="117" y="138" font-size="15" text-anchor="middle" fill="var(--color-accent)">$10</text>
<text x="279" y="138" font-size="15" text-anchor="middle" fill="var(--color-signal)">$90</text>
<path d="M67 162L87 151L107 162Z M73 166V177 M82 166V177 M92 166V177 M101 166V177 M68 181H106 M65 185H109" stroke="var(--color-accent)" stroke-width="1.3" fill="none"/>
<path d="M296 184V157L320 151V184 M320 165H331V184 M291 184H335 M302 164H305 M311 164H314 M302 171H305 M311 171H314 M305 184V178H311V184" stroke="var(--color-signal)" stroke-width="1.3" fill="none"/>
<text x="87" y="207" font-size="14.7" text-anchor="middle" fill="var(--color-accent)">Treasury in B</text>
<text x="313" y="207" font-size="14.7" text-anchor="middle" fill="var(--color-signal)">Lender in A</text>
<path d="M23 221H377" stroke="var(--color-line-strong)" stroke-width="1" fill="none"/>
<path d="M47 236H68V272H38V245Z M47 236V245H38 M44 251H61 M44 257H61 M44 263H54" stroke="var(--color-muted)" stroke-width="1.2" fill="none"/>
<text x="84" y="248" font-size="14" text-anchor="start" fill="var(--color-muted)">Lender’s tax report</text>
<text x="84" y="268" font-size="15.2" text-anchor="start" fill="var(--color-bright)">Country A, $10 in tax paid</text>
</g>
</svg>
<figcaption style="font-size:.86rem;line-height:1.55;margin-top:.7rem">Illustrative amounts based on EU instructions for withholding tax. <a href="#source-S15">S15</a></figcaption>
</figure>

Country B has the money. Yet the instructions assign the $10 to the company receiving the interest, in country A. Reading the amount next to a country’s name as a receipt for its treasury can lead a reader astray. Moving the $10 from one row to another leaves the worldwide total intact, which rules out a purely geographic reshuffle as an explanation for Google’s gap. [S15](#source-S15)

To change the total, a payment has to come in at a different amount or drop out of one calculation entirely. Veralto describes a real example of an exclusion. When a subsidiary pays a dividend to a related company, Veralto leaves the taxes on that dividend out of its country report. Yet Veralto is one of the companies whose totals match to the nearest million. Knowing the policy still leaves us guessing at its dollar impact. [S12](#source-S12)

## The explanation EU rules leave optional

Alphabet says it used an option in the EU directive that lets companies follow the instructions for the country report they file with tax authorities. Under “Source of data”, those instructions allow groups to draw on a range of records, including internal management accounts and individual subsidiaries’ financial statements. Those choices can affect which transactions count. [S06](#source-S06) [S14](#source-S14) [S15](#source-S15)

The same instructions say a company using this method has no obligation to reconcile the figures with its consolidated accounts, which treat the group as a single business. In practice, **a reader can check every addition and still have no way to get from one total to the other**. [S15](#source-S15)

How much of Alphabet’s $563 million difference comes from the payments included, the treatment of refunds or other accounting choices? The public documents we examined leave that question open. Both figures could be correct under their respective rules. [S06](#source-S06) [S07](#source-S07)

The European Commission has until June 22, 2027, to report on how well the rules work. One item on its agenda is whether to ask companies for more information. We’d suggest a short table starting with the sum of country payments, giving the amount and reason for each adjustment and ending with the figure in the annual accounts. France has its own row now. Readers still need the calculation at the bottom of the page. [S14](#source-S14) [S15](#source-S15)

## Method and limits

We selected 30 US groups across industries with a 2025 entry in Taxplorer and US accounts covering the calendar year. The sample includes the companies that prompted this investigation. It cannot tell us how common such differences are among multinationals at large. We checked cash income taxes net of refunds in annual reports and used the printed unit for Cognizant. [S01](#source-S01) [S08](#source-S08) [S09](#source-S09)

In the December 21, 2026 release of Taxplorer, we selected “Company report” records for US parents, adding cash taxes for individual countries and the rest of the world once each, retaining negative amounts. For the 26 estimates we used $1.1300 per euro. The 30 groups account for 688 rows before we substituted the four original dollar totals. The year label alone cannot establish that the reports cover precisely the same periods and subsidiaries. For American Express, we added only the numerical entries in the original document. Our $10 million threshold for further review favors large groups. [S08](#source-S08) [S10](#source-S10) [S13](#source-S13)

## Sources

<ol class="sources-list" role="list">
<li id="source-S01">
<span class="source-meta">S01 · Cognizant · SEC · Published: 2026-02-12 · Accessed: 2026-12-21</span>
<a href="https://www.sec.gov/Archives/edgar/data/1058290/000105829026000008/ctsh-20251231.htm" target="_blank" rel="noopener noreferrer">2025 Form 10-K and embedded data</a>
<details><summary>Passages and scope</summary><p>Note 10, cash taxes net of refunds, in millions of dollars. In the source file the five components and total (f-1128 through f-1133) use dollars with no scale attribute. The cash flow statement (f-394) uses scale="6". Year ended December 31, 2025.</p></details>
</li>
<li id="source-S02">
<span class="source-meta">S02 · SEC · EDGAR · Published: not stated · Accessed: 2026-12-21</span>
<a href="https://data.sec.gov/api/xbrl/companyconcept/CIK0001058290/us-gaap/IncomeTaxesPaidNet.json" target="_blank" rel="noopener noreferrer">Cognizant, tax paid net of refunds</a>
<details><summary>Passages and scope</summary><p>In units.USD, accession 0001058290-26-000008, January 1 through December 31, 2025. IncomeTaxesPaidNet returned 985 when checked.</p></details>
</li>
<li id="source-S03">
<span class="source-meta">S03 · SEC · EDGAR · Published: not stated · Accessed: 2026-12-21</span>
<a href="https://data.sec.gov/api/xbrl/companyconcept/CIK0001058290/us-gaap/IncomeTaxesPaid.json" target="_blank" rel="noopener noreferrer">Cognizant, the second cash tax field</a>
<details><summary>Passages and scope</summary><p>Same filing and period, IncomeTaxesPaid returned 985,000,000. The label does not specify the treatment of refunds.</p></details>
</li>
<li id="source-S04">
<span class="source-meta">S04 · XBRL International · Published: not stated · Accessed: 2026-12-21</span>
<a href="https://www.xbrl.org/guidance/unit-declarations/" target="_blank" rel="noopener noreferrer">How the scale attribute works in a human-readable report</a>
<details><summary>Passages and scope</summary><p>Draft guidance on units. The example using scale="6" shows how software converts the displayed number into the full amount.</p></details>
</li>
<li id="source-S05">
<span class="source-meta">S05 · SEC · Published: 2016-06-28 · Accessed: 2026-12-21</span>
<a href="https://www.sec.gov/newsroom/whats-new/osd-announcement-062816-scaling-june-28-2016" target="_blank" rel="noopener noreferrer">The regulator’s warning on scaling errors</a>
<details><summary>Passages and scope</summary><p>The $35 million example. A general notice last reviewed or updated December 20, 2022, predating Cognizant’s filing.</p></details>
</li>
<li id="source-S06">
<span class="source-meta">S06 · Alphabet · Companies Registration Office · Filed: 2026-12-18 · Accessed: 2026-12-21</span>
<a href="https://cro.ie/document-library/alphabet-inc-2025/" target="_blank" rel="noopener noreferrer">2025 public country-by-country income tax report, XHTML</a>
<details><summary>Passages and scope</summary><p>Received December 18. Sections 1, 2 and 5, worldwide cash tax in US dollars. The 29 named jurisdictions sum to 1,488,925,882, plus 19,474,283,924 for all others. The group indicates it used the Annex III tax instructions.</p></details>
</li>
<li id="source-S07">
<span class="source-meta">S07 · Alphabet · SEC · Published: 2026-02-05 · Accessed: 2026-12-21</span>
<a href="https://www.sec.gov/Archives/edgar/data/1652044/000165204426000018/goog-20251231.htm" target="_blank" rel="noopener noreferrer">2025 annual report on Form 10-K</a>
<details><summary>Passages and scope</summary><p>Note 14, US$ millions. Federal payments of 13,658 plus state and local payments of 2,919 give 16,577 in the US. Foreign payments total 4,949. Worldwide cash income taxes net of refunds total $21,526 million. Reporting in millions limits the precision of the difference.</p></details>
</li>
<li id="source-S08">
<span class="source-meta">S08 · EU Tax Observatory · Version: 2026-12-21 · Accessed: 2026-12-21</span>
<a href="https://www.taxplorer.eu/data/" target="_blank" rel="noopener noreferrer">Taxplorer, country data and currency conversion</a>
<details><summary>Passages and scope</summary><p>December 21, 2026 release. l0g calculations from company reports, excluding the separate Australian series. Aliprandi G., Borders K., Gabriel F., von Zedlitz G. (2022), Public Country-by-Country Reports: a new database, EU Tax Observatory.</p></details>
</li>
<li id="source-S09">
<span class="source-meta">S09 · SEC · EDGAR · Published: not stated · Accessed: 2026-12-21</span>
<a href="https://data.sec.gov/api/xbrl/frames/us-gaap/IncomeTaxesPaidNet/USD/CY2025.json" target="_blank" rel="noopener noreferrer">Net cash income taxes in dollars for 2025</a>
<details><summary>Passages and scope</summary><p>Restricted to January 1 through December 31. Matched by company identifier and accession number to the annual reports linked in our table. The file can change as new reports come in.</p></details>
</li>
<li id="source-S10">
<span class="source-meta">S10 · Deutsche Bundesbank · Published: not stated · Accessed: 2026-12-21</span>
<a href="https://www.bundesbank.de/resource/blob/810504/def114e3ce92101f6cc4f5d408ab90d5/472B63F073F071307366337C94F8C870/iv-uebersicht-ueber-die-waehrungen-der-welt-data.pdf#page=2" target="_blank" rel="noopener noreferrer">Annual average euro to dollar rate for 2025</a>
<details><summary>Passages and scope</summary><p>Page 2, Austria row, 2025 annual average of 1.1300 US dollars per euro. Rounded rate used to estimate dollar amounts from euro data.</p></details>
</li>
<li id="source-S11">
<span class="source-meta">S11 · Teradata · Published: not stated · Accessed: 2026-12-21</span>
<a href="https://xbk.teradata.com/getContentAsset/3be243b1-4f4d-498c-9ae0-b195cb0b8ab4/50c2bc4c-a8ff-46ba-95c2-0e74752d147f/Teradata-EU-Public-Country-by-Country-Report_FY25.pdf?language=en-US" target="_blank" rel="noopener noreferrer">Teradata’s worldwide cash tax total</a>
<details><summary>Passages and scope</summary><p>Page 2, consolidated group total. Cash taxes of $71,463,086 net of refunds appear after the current-year tax column.</p></details>
</li>
<li id="source-S12">
<span class="source-meta">S12 · Veralto · Published: not stated · Accessed: 2026-12-21</span>
<a href="https://it.hach.com/cbc-report-2025" target="_blank" rel="noopener noreferrer">2025 report and treatment of intercompany dividends</a>
<details><summary>Passages and scope</summary><p>Section 2, sum of the cash column for 24 countries and the aggregate row. The methodological note excludes taxes on dividends from related entities.</p></details>
</li>
<li id="source-S13">
<span class="source-meta">S13 · American Express · Companies Registration Office · Published: not stated · Accessed: 2026-12-21</span>
<a href="https://cro.ie/wp-content/uploads/2026/12/American-Express-Company-02-12-2026.pdf" target="_blank" rel="noopener noreferrer">American Express, worldwide cash payments</a>
<details><summary>Passages and scope</summary><p>Section 2 across the first two pages. Sum of 14 numeric cash amounts, including $2,900,579,812 on the aggregate row. Five dashes left unvalued.</p></details>
</li>
<li id="source-S14">
<span class="source-meta">S14 · Union européenne · European Union · Published: 2021-12-01 · Accessed: 2026-12-21</span>
<a href="https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX%3A32021L2101" target="_blank" rel="noopener noreferrer">Directive 2021/2101 on public income tax information</a>
<details><summary>Passages and scope</summary><p>Articles 48c(3), 48c(5) and 48h of the amended directive. Geographic grouping, option to use tax instructions and review of the requirements.</p></details>
</li>
<li id="source-S15">
<span class="source-meta">S15 · Union européenne · European Union · Published: 2016-06-03 · Accessed: 2026-12-21</span>
<a href="https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX%3A32016L0881#page=12" target="_blank" rel="noopener noreferrer">The tax reporting instructions under Directive 2016/881</a>
<details><summary>Passages and scope</summary><p>Annex III, Section III, B.4 and C.1.4. B.4 expressly removes the need to reconcile to consolidated accounts. C.1.4 covers attribution of tax withheld on interest. The example amounts are illustrative.</p></details>
</li>
<li id="source-S16">
<span class="source-meta">S16 · Cognizant · Published: not stated · Accessed: 2026-12-21</span>
<a href="https://cognizant.q4cdn.com/123993165/files/doc_financials/2025/ar/2025_Annual_Report_Final.pdf#page=93" target="_blank" rel="noopener noreferrer">Cognizant’s payments in the printable annual report</a>
<details><summary>Passages and scope</summary><p>PDF page 93, tax note. The five figures in millions allow readers to check the sum without relying on tags.</p></details>
</li>
</ol>
