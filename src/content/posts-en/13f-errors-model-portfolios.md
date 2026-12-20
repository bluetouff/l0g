---
title: "How Cantor’s filing errors became market data"
seoTitle: "Cantor, Nvidia and the errors in SEC Form 13F data | l0g"
ogTitle: "How Cantor’s Nvidia stake doubled on screen"
description: "Cantor ticked a box on an SEC filing. Financial sites showed twice as many Nvidia shares as the firm reported. We traced the figures back to the original files."
pubDate: "2026-12-20T17:19:18+01:00"
sourceArticle: "erreurs-13f-portefeuilles"
sourceUpdatedDate: "2026-12-20T17:19:18+01:00"
tags: ["Markets", "13F", "SEC", "Quantitative investing", "Financial data", "Nvidia", "Cantor Fitzgerald", "Howard Lutnick", "United States"]
draft: false
ogImage: "/illustrations/news/13f-erreurs-2026-12-16.jpg"
ogLayout: "immersive"
quickTake:
  fact: "In one Cantor filing, 221 entries reference a manager absent from the summary. The same mismatch appears in the SEC’s public dataset."
  importance: "A data provider displayed twice Cantor’s reported Nvidia share count. FilingExplorer says it added warnings after our inquiry."
  uncertainty: "The identity of manager No. 4 and the checks EDGAR applied to the September 2026 filing remain open questions."
---

Who shares responsibility for **954,507 Nvidia shares** at Cantor Fitzgerald? The investment bank’s November 16, 2026 filing with the U.S. Securities and Exchange Commission points to manager No. 4. The list of managers on the summary page ends at No. 3. [S01](#source-S01) [S02](#source-S02)

We checked all 1,012 entries. **Manager No. 4 turns up 221 times.** To see whether the problem was confined to the page we were reading, we downloaded the files the SEC makes available to analysts. All 221 entries are there. The file that should tell us who manages those positions lists the same three names. Software trying to assign the shares to the right subsidiary would face exactly the same problem. [S01](#source-S01) [S02](#source-S02) [S03](#source-S03)

We started reading Cantor’s filings to check a billion-dollar figure three members of Congress had cited in a dispute over Nvidia. Going back through earlier quarters, we found shares bearing Tesla’s name, two columns that appeared to be reversed and a ticked box on an amendment. That box led us to a spectacular increase in Cantor’s Nvidia holdings on financial data sites. We could reproduce the jump by counting the same shares twice. [S04](#source-S04) [S05](#source-S05) [S06](#source-S06) [S09](#source-S09) [S17](#source-S17) [S18](#source-S18) [S20](#source-S20)

## Who was manager No. 4 in June?

Large institutional investment managers covered by [Form 13F](/en/guides/how-to-analyze-sec-13f-filings/) file a quarterly snapshot of certain holdings with the SEC. Column 7 ties an entry to another manager who shares discretion over the holding. For that link to work, the number in the table has to match a name on the summary page. [S07](#source-S07) [S08](#source-S08)

In June 2026, No. 4 meant CF Secured, a Cantor subsidiary. By September, it had become No. 3, and Cantor Fitzgerald Europe had moved from No. 3 to No. 2. Yet the September table still refers to No. 4. No entry refers to No. 2. The table may have carried over the old numbering. We asked Cantor which entities the entries marked 3 and 4 refer to. [S09](#source-S09) [S01](#source-S01) [S02](#source-S02)

The entries marked 4 add up to **$7.41 billion in reported values**. That sum includes the shares underlying options and cannot measure how much money the bank had at risk. The mismatch itself is much simpler. It takes two files from the same submission and a comparison of the manager numbers. [S07](#source-S07) [S01](#source-S01) [S02](#source-S02) [S03](#source-S03)

## Nvidia shares filed under Tesla’s name

In the June 2025 filing, the trouble was in the names of the securities. On December 16, 2026, FilingExplorer showed a 26.3% decline in Cantor’s reported Nvidia share count between March and June 2025. The 13F gave the same June figure down to the last share. We looked up the filing to see how both sites arrived at **2,931,588 shares**. Cantor had called the two entries Tesla and SatixFy Communications. [S10](#source-S10) [S05](#source-S05) [S11](#source-S11) [S12](#source-S12)

<figure class="infographic" id="figure-01" style="width:100%;max-width:436px;margin:2.1rem auto 2.45rem;padding-bottom:.35rem">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 276" style="display:block;width:100%;height:auto" role="img" aria-labelledby="sec-en-2-title sec-en-2-desc">
<title id="sec-en-2-title">Two names share one security identifier</title>
<desc id="sec-en-2-desc">Two entries whose names conflict with the code add up to the total reported for Nvidia.</desc>
<rect x="1" y="1" width="398" height="274" rx="14" fill="var(--color-surface)" stroke="var(--color-line-strong)"/>
<g font-family="var(--font-read,system-ui,sans-serif)" font-weight="400" stroke-linecap="round" stroke-linejoin="round">
<text x="16" y="26" text-anchor="start" font-size="15.8" fill="var(--color-bright)">Two names share one security identifier</text>
<text x="16" y="48" text-anchor="start" font-size="13.4" fill="var(--color-muted)">Cantor · non-option entries · June 30, 2025</text>
<path d="M16 59H384" stroke="var(--color-line-strong)" stroke-width="1" fill="none"/>
<path d="M26 94v-7l5-3 5-7h18l6 7 6 3v7h-5m-8 0H39m-9 0h-4m9-10h24m-13-7v7" stroke="var(--color-topic-blue)" stroke-width="1.25" fill="none"/>
<path d="M31 94a4 4 0 1 0 8 0a4 4 0 1 0-8 0M53 94a4 4 0 1 0 8 0a4 4 0 1 0-8 0" stroke="var(--color-topic-blue)" stroke-width="1.25" fill="none"/>
<path d="M233 75l10 10-10 10-10-10zM220 85l-8 8-7-7 8-8zM246 85l8-8 7 7-8 8zM217 82l5 5m22-4 5 5M226 96q7 8 14 0m-17 3q10 10 20 0" stroke="var(--color-topic-blue)" stroke-width="1.15" fill="none"/>
<text x="75" y="93" text-anchor="start" font-size="15.3" fill="var(--color-bright)">Tesla</text>
<text x="271" y="93" text-anchor="start" font-size="15.3" fill="var(--color-bright)">SatixFy</text>
<text x="99" y="123" text-anchor="middle" font-size="13.8" fill="var(--color-bright)">2,783,620 shares</text>
<text x="301" y="123" text-anchor="middle" font-size="13.8" fill="var(--color-bright)">147,968 shares</text>
<path d="M99 133v8q0 12 12 12h178q12 0 12-12v-8M200 153v12" stroke="var(--color-topic-blue)" stroke-width="1.3" fill="none"/>
<circle cx="200" cy="153" r="2.8" fill="var(--color-topic-blue)"/>
<text x="200" y="184" text-anchor="middle" font-size="15.4" fill="var(--color-topic-blue)">CUSIP 67066G104</text>
<path d="M200 194v19m-4-5 4 5 4-5" stroke="var(--color-signal)" stroke-width="1.4" fill="none"/>
<text x="200" y="236" text-anchor="middle" font-size="16" fill="var(--color-signal)">Nvidia · 2,931,588 shares</text>
<text x="200" y="258" text-anchor="middle" font-size="14.3" fill="var(--color-bright)">$463,161,588</text>
</g>
</svg>
<figcaption style="font-size:.875rem;line-height:1.55">We grouped the two rows by identifier. Both sites display this sum. FilingExplorer and The 13F confirmed they group holdings this way. <a href="#source-S05">S05</a> · <a href="#source-S11">S11</a> · <a href="#source-S10">S10</a></figcaption>
</figure>

To the right of both names is the same code, **67066G104**, the [CUSIP](/en/glossary/cusip/) that identifies Nvidia common stock. We divided the value of each entry by its share count. Both work out to $157.99, Nvidia’s closing price. The shares Cantor filed under Tesla’s own identifier work out to $317.66 apiece. The code and the price agree. The names are the odd ones out. Only Cantor can confirm what it held. [S05](#source-S05) [S13](#source-S13) [S14](#source-S14)

On December 17, Tom Pickel, founder of [The 13F](https://the13f.com/filings/0001024896/2025-06-30/), told us his site assigns each row to the CUSIP entered by the filer. The page shows Nvidia. In the data feed, the as-filed view also includes the name on the larger row, Tesla. To see SatixFy, a reader has to reopen the filing. Pickel said he was considering adding a notice to the page. FilingExplorer confirmed that it also groups securities by identifier and stores the original names. Both sites were reading the same Cantor entries. [S10](#source-S10) [S05](#source-S05) [S11](#source-S11) [S15](#source-S15)

Just above them, we found two Nvidia options. One appears to cover 481.6 million shares worth a little over $3 million altogether. That puts Nvidia stock at less than a cent per share. Swap the value and share count in the calculation and the amount comes out right to the nearest dollar at Nvidia’s closing price. The same holds for the other option. A basic check of the table’s dollar total, meanwhile, would have reassured the reader. It is within **two dollars** of the amount on the summary page. [S05](#source-S05) [S13](#source-S13) [S16](#source-S16)

## FilingExplorer adds a warning

FilingExplorer told us that our inquiry prompted it to add public notices from December 17. The site keeps Cantor’s numbers and shows the conflicting names as filed. It says a second notice flags per-share values that are out of line with comparable entries. On Cantor’s page the second check covers both Nvidia options. [S10](#source-S10) [S15](#source-S15)

As for the 26.3% decline we saw, FilingExplorer says it removed that figure and the following quarter’s change. A questionable share count in June can skew comparisons with both March and September. Flagged positions drop out of the largest buys and sells. FilingExplorer says its filing API includes the notices and the original names. Holdings exports retain the names and leave the change fields blank. [S15](#source-S15)

## The amendment that doubled Nvidia on screen

On August 14, 2026, Cantor filed its holdings as of June 30. Five days later it filed an amendment. It checked the box for new holdings on the amendment. Under the SEC’s instructions, the corresponding table should list only the added entries. We compared the two files. The second repeats **all 333 original entries**, right down to voting rights, and adds a line for GCM Grosvenor. [S08](#source-S08) [S17](#source-S17) [S09](#source-S09) [S18](#source-S18)

Here is the trap for anyone following the instructions to the letter. The original table already lists 1,810,531 Nvidia shares. Add the second table and the count jumps to **3,621,062**. That is exactly the number in the indexed copy of ElixStocks’ report. Its $18.53 billion portfolio total also matches the sum of the two filings after rounding. Nvidia still looks like roughly 3.9% of the portfolio. Almost everything else doubled along with it. [S17](#source-S17) [S18](#source-S18) [S06](#source-S06)

For an investor looking for big purchases on Wall Street, the difference is striking. An indexed excerpt from GuruTrack showed a **103.60%** increase in Cantor’s Nvidia share count for the quarter. On December 17, its page showed **1.80%**. That is the increase the two quarterly filings show when June is counted once. The earlier figure suggested Cantor had added more shares in three months than it held at the end of March. The filings show an increase of 32,027 shares. [S19](#source-S19) [S17](#source-S17) [S18](#source-S18) [S20](#source-S20)

The 13F and FilingExplorer both told us they treated the amendment as a replacement. Their systems arrived at **1,810,531 shares**. FilingExplorer said it made no manual changes to the figures. The 13F keeps each successive filing and displays the holdings recalculated from them. Reconstructing the table a reader would have seen on the first filing date would still require a saved copy of the page from that day. The 13F does not provide that history of its processed data. [S21](#source-S21) [S22](#source-S22)

## The portfolio an investor might have bought

We looked for swaps between share counts and values in more than 8,000 filings from the same period as Cantor’s 2025 options. At Laurel Wealth Advisors, a correction lets us check the diagnosis. In its August filing, almost 22 million Berkshire Hathaway Class A shares were worth thirty dollars. In November, Laurel reported a formatting problem and filed a table showing **thirty shares worth nearly $22 million**. The amended figures are still for June 30. [S23](#source-S23) [S24](#source-S24) [S25](#source-S25) [S26](#source-S26)

Say an investor ranked Laurel’s positions by reported value and bought the top ten. We repeated the exercise with the securities appearing in both filings. Berkshire goes from last place to seventh. Microsoft enters the list in second place. In all, **six of the ten holdings change**. Using the corrected table to simulate an August purchase would give the investor 104 days of advance knowledge. [S24](#source-S24) [S25](#source-S25) [S26](#source-S26) [S27](#source-S27) [S28](#source-S28)

<figure class="infographic" id="figure-03" style="width:100%;max-width:436px;margin:2.1rem auto 2.45rem;padding-bottom:.35rem">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 307" style="display:block;width:100%;height:auto" role="img" aria-labelledby="sec-en-1-title sec-en-1-desc">
<title id="sec-en-1-title">Only four holdings stay in the top ten</title>
<desc id="sec-en-1-desc">Among 188 common identifiers, Microsoft, Apple, Nvidia, Berkshire A, JPMorgan and Alphabet replace six holdings.</desc>
<rect x="1" y="1" width="398" height="305" rx="14" fill="var(--color-surface)" stroke="var(--color-line-strong)"/>
<g font-family="var(--font-read,system-ui,sans-serif)" font-weight="400" stroke-linecap="round" stroke-linejoin="round">
<text x="16" y="26" text-anchor="start" font-size="15.8" fill="var(--color-bright)">Only four holdings stay in the top ten</text>
<text x="16" y="48" text-anchor="start" font-size="13.4" fill="var(--color-muted)">Laurel · June 30, 2025 · rank by value</text>
<path d="M16 59H384" stroke="var(--color-line-strong)" stroke-width="1" fill="none"/>
<text x="17" y="80" text-anchor="start" font-size="14.4" fill="var(--color-topic-blue)">Aug 12</text>
<text x="382" y="80" text-anchor="end" font-size="14.4" fill="var(--color-signal)">Nov 24</text>
<text x="26" y="100" text-anchor="end" font-size="13.2" fill="var(--color-muted)">1</text>
<text x="35" y="100" text-anchor="start" font-size="13.3" fill="var(--color-bright)">iShares V860</text>
<text x="256" y="100" text-anchor="start" font-size="13.3" fill="var(--color-bright)">Vanguard 8844</text>
<text x="382" y="100" text-anchor="end" font-size="13.2" fill="var(--color-muted)">1</text>
<path d="M151 95C192 95 208 158 245 158" stroke="var(--color-muted)" stroke-width="1.3" fill="none"/>
<circle cx="151" cy="95" r="2.4" fill="var(--color-muted)"/>
<circle cx="245" cy="158" r="2.4" fill="var(--color-muted)"/>
<text x="26" y="121" text-anchor="end" font-size="13.2" fill="var(--color-muted)">2</text>
<text x="35" y="121" text-anchor="start" font-size="13.3" fill="var(--color-topic-blue)">Invesco J783</text>
<text x="256" y="121" text-anchor="start" font-size="13.3" fill="var(--color-signal)">Microsoft</text>
<text x="382" y="121" text-anchor="end" font-size="13.2" fill="var(--color-muted)">2</text>
<path d="M151 116h21m-5 -4 5 4-5 4" stroke="var(--color-topic-blue)" stroke-width="1.3" fill="none"/>
<path d="M225 116h20m-5 -4 5 4-5 4" stroke="var(--color-signal)" stroke-width="1.3" fill="none"/>
<text x="26" y="142" text-anchor="end" font-size="13.2" fill="var(--color-muted)">3</text>
<text x="35" y="142" text-anchor="start" font-size="13.3" fill="var(--color-topic-blue)">iShares GAA0</text>
<text x="256" y="142" text-anchor="start" font-size="13.3" fill="var(--color-signal)">Apple</text>
<text x="382" y="142" text-anchor="end" font-size="13.2" fill="var(--color-muted)">3</text>
<path d="M151 137h21m-5 -4 5 4-5 4" stroke="var(--color-topic-blue)" stroke-width="1.3" fill="none"/>
<path d="M225 137h20m-5 -4 5 4-5 4" stroke="var(--color-signal)" stroke-width="1.3" fill="none"/>
<text x="26" y="163" text-anchor="end" font-size="13.2" fill="var(--color-muted)">4</text>
<text x="35" y="163" text-anchor="start" font-size="13.3" fill="var(--color-bright)">iShares E718</text>
<text x="256" y="163" text-anchor="start" font-size="13.3" fill="var(--color-bright)">iShares V860</text>
<text x="382" y="163" text-anchor="end" font-size="13.2" fill="var(--color-muted)">4</text>
<path d="M151 158C192 158 208 179 245 179" stroke="var(--color-muted)" stroke-width="1.3" fill="none"/>
<circle cx="151" cy="158" r="2.4" fill="var(--color-muted)"/>
<circle cx="245" cy="179" r="2.4" fill="var(--color-muted)"/>
<text x="26" y="184" text-anchor="end" font-size="13.2" fill="var(--color-muted)">5</text>
<text x="35" y="184" text-anchor="start" font-size="13.3" fill="var(--color-topic-blue)">Bank of America</text>
<text x="256" y="184" text-anchor="start" font-size="13.3" fill="var(--color-bright)">iShares E718</text>
<text x="382" y="184" text-anchor="end" font-size="13.2" fill="var(--color-muted)">5</text>
<path d="M151 179h21m-5 -4 5 4-5 4" stroke="var(--color-topic-blue)" stroke-width="1.3" fill="none"/>
<text x="26" y="205" text-anchor="end" font-size="13.2" fill="var(--color-muted)">6</text>
<text x="35" y="205" text-anchor="start" font-size="13.3" fill="var(--color-topic-blue)">iShares VBD1</text>
<text x="256" y="205" text-anchor="start" font-size="13.3" fill="var(--color-signal)">Nvidia</text>
<text x="382" y="205" text-anchor="end" font-size="13.2" fill="var(--color-muted)">6</text>
<path d="M151 200h21m-5 -4 5 4-5 4" stroke="var(--color-topic-blue)" stroke-width="1.3" fill="none"/>
<path d="M225 200h20m-5 -4 5 4-5 4" stroke="var(--color-signal)" stroke-width="1.3" fill="none"/>
<text x="26" y="226" text-anchor="end" font-size="13.2" fill="var(--color-muted)">7</text>
<text x="35" y="226" text-anchor="start" font-size="13.3" fill="var(--color-bright)">Vanguard 8844</text>
<text x="256" y="226" text-anchor="start" font-size="13.3" fill="var(--color-signal)">Berkshire A</text>
<text x="382" y="226" text-anchor="end" font-size="13.2" fill="var(--color-muted)">7</text>
<path d="M151 221C192 221 208 95 245 95" stroke="var(--color-muted)" stroke-width="1.3" fill="none"/>
<circle cx="151" cy="221" r="2.4" fill="var(--color-muted)"/>
<circle cx="245" cy="95" r="2.4" fill="var(--color-muted)"/>
<path d="M225 221h20m-5 -4 5 4-5 4" stroke="var(--color-signal)" stroke-width="1.3" fill="none"/>
<text x="26" y="247" text-anchor="end" font-size="13.2" fill="var(--color-muted)">8</text>
<text x="35" y="247" text-anchor="start" font-size="13.3" fill="var(--color-topic-blue)">Invesco J791</text>
<text x="256" y="247" text-anchor="start" font-size="13.3" fill="var(--color-bright)">Duke Energy</text>
<text x="382" y="247" text-anchor="end" font-size="13.2" fill="var(--color-muted)">8</text>
<path d="M151 242h21m-5 -4 5 4-5 4" stroke="var(--color-topic-blue)" stroke-width="1.3" fill="none"/>
<text x="26" y="268" text-anchor="end" font-size="13.2" fill="var(--color-muted)">9</text>
<text x="35" y="268" text-anchor="start" font-size="13.3" fill="var(--color-topic-blue)">iShares UAA9</text>
<text x="256" y="268" text-anchor="start" font-size="13.3" fill="var(--color-signal)">JPMorgan</text>
<text x="382" y="268" text-anchor="end" font-size="13.2" fill="var(--color-muted)">9</text>
<path d="M151 263h21m-5 -4 5 4-5 4" stroke="var(--color-topic-blue)" stroke-width="1.3" fill="none"/>
<path d="M225 263h20m-5 -4 5 4-5 4" stroke="var(--color-signal)" stroke-width="1.3" fill="none"/>
<text x="26" y="289" text-anchor="end" font-size="13.2" fill="var(--color-muted)">10</text>
<text x="35" y="289" text-anchor="start" font-size="13.3" fill="var(--color-bright)">Duke Energy</text>
<text x="256" y="289" text-anchor="start" font-size="13.3" fill="var(--color-signal)">Alphabet A</text>
<text x="382" y="289" text-anchor="end" font-size="13.2" fill="var(--color-muted)">10</text>
<path d="M151 284C192 284 208 242 245 242" stroke="var(--color-muted)" stroke-width="1.3" fill="none"/>
<circle cx="151" cy="284" r="2.4" fill="var(--color-muted)"/>
<circle cx="245" cy="242" r="2.4" fill="var(--color-muted)"/>
<path d="M225 284h20m-5 -4 5 4-5 4" stroke="var(--color-signal)" stroke-width="1.3" fill="none"/>
</g>
</svg>
<figcaption style="font-size:.875rem;line-height:1.55">Lines connect the holdings that stay. Blue arrows mark exits and green arrows mark entries. Fund labels show the end of each CUSIP. <a href="#source-S24">S24</a> · <a href="#source-S25">S25</a></figcaption>
</figure>

Real money follows data like this. The index tracked by Goldman Sachs’ Hedge Industry VIP ETF uses filings and applies its own prices to the share counts. That can fix a wrong value if the quantity is right. Apply the same operation to Laurel’s original Berkshire entry and it would put a market price on millions of shares that did not belong there. Our simulation uses Laurel’s filings. We have no evidence that an index or an investor used that particular entry. [S24](#source-S24) [S25](#source-S25) [S29](#source-S29)

## The billion dollars cited in Congress

On November 17, 2026, U.S. Representatives Jamie Raskin, Gregory Meeks and Sydney Kamlager-Dove wrote to Brandon Lutnick. They said Cantor held more than $1.3 billion in Nvidia shares when the Senate confirmed his father, Howard Lutnick, as commerce secretary. They suspect the secretary delayed restrictions on Megaspeed, a Nvidia customer, giving the [firm his sons run](/en/analysis/lutnick-tether-family-trust-cantor-sale/) time to sell. Cantor denies influencing government decisions. The Commerce Department says the secretary followed his ethics obligations. [S04](#source-S04) [S30](#source-S30) [S31](#source-S31)

The latest available filing at the time of the vote put Cantor’s Nvidia common stock at **$479 million** at the end of 2024. We can get to $1.313 billion by adding all four Nvidia entries, including the securities underlying a put and a call. The form asks filers to report the value of those securities. With a put, treating the underlying shares as stock held outright could turn protection against a fall into what looks like a bet on a rise. It would take the lawmakers’ calculation to establish whether that was how they got their figure. [S04](#source-S04) [S32](#source-S32) [S07](#source-S07) [S33](#source-S33) [S34](#source-S34) [S35](#source-S35)

The filings do show a 49% drop in reported shares between September 2025 and March 2026. Cantor says it bought much of the stock to hedge swaps, contracts under which it paid clients the gains on Nvidia and received the equivalent of their losses. When a client closed a swap, the bank could sell the shares it had held as a hedge. In the Nvidia section of its fact sheet, Cantor says hedges account for **99.17%** of holdings. It cites the September 30, 2026 filing, six months after the period the lawmakers examined. Which holdings went into that calculation? The bank gives no breakdown, and the filing provides no way to match individual shares to swaps. [S30](#source-S30) [S36](#source-S36) [S37](#source-S37) [S19](#source-S19) [S38](#source-S38) [S39](#source-S39)

The U.S. added Megaspeed to its list of restricted companies on November 23, 2026. Testifying before the Senate Banking Committee on December 17, Howard Lutnick attributed the delay to a process involving several government agencies, the Associated Press reported. [S04](#source-S04) [S40](#source-S40) [S41](#source-S41) [Our reporting on chip exports](/en/analysis/nvidia-huang-congress-trump-lutnick/)

As of December 20, we had heard from The 13F and FilingExplorer. We were still awaiting Cantor’s reply on the manager number and the hedging calculation, and the SEC’s on the checks applied by its filing system, [EDGAR](/en/glossary/edgar/). [S04](#source-S04) [S11](#source-S11) [S21](#source-S21) [S39](#source-S39) [S15](#source-S15)

## Checks readers can repeat

In 2010, the SEC’s inspector general recommended automated checks for obvious filing errors. The December edition of the EDGAR manual describes a warning if the total entered online differs from the sum of the rows. A warning can still allow a filing through. For Cantor’s 221 entries, we can see that the submission was accepted. We asked whether EDGAR checked that every manager number appeared on the summary page and whether it alerted Cantor. [S42](#source-S42) [S43](#source-S43) [S01](#source-S01) [S02](#source-S02) [S44](#source-S44)

The SEC describes its 13F archives as extracts of figures supplied by managers and cautions that it cannot guarantee their accuracy. One detail worth saving alongside any share count is the filing number. Open Cantor’s two August tables and look for Nvidia. The same block of 1,809,031 shares appears twice, each time alongside a smaller lot of 1,500. That is how an investor could see Cantor apparently double its stake in Nvidia when the only new entry was GCM Grosvenor. [S17](#source-S17) [S18](#source-S18) [Guide to SEC filings](/en/guides/how-to-analyze-sec-13f-filings/) · [Institutional data in 13FLOW](/en/analysis/13flow-institutional-and-insider-signals/) · [S23](#source-S23)

## Methods and limitations

We followed filings from Cantor Fitzgerald, L.P. (CIK 0001024896), amendments and copies we could date. To count Nvidia shares, we kept the common stock entries under CUSIP 67066G104 and excluded options. Comparisons between share counts and values use prices as of the reporting date. [S07](#source-S07) [S05](#source-S05) [S14](#source-S14)

Our search for switched columns uses a specific test and cannot supply an error rate for all of EDGAR. Indexed copies of financial websites show that a figure appeared in a report. They seldom establish when readers first saw it or whether anyone acted on it. The details of FilingExplorer’s API and exports come from its reply to l0g. [S23](#source-S23) [S06](#source-S06) [S20](#source-S20) [S15](#source-S15)

<details class="filing-method"><summary>The missing manager number and Cantor’s 99.17% figure</summary><p>We matched column 7 of the November 16, 2026 filing against the list of managers on its summary page. The 221 rows marked 4 add up to $7,405,662,175 in the value column. They include 37 put and 14 call entries. For options the form uses the value of the underlying securities. The gross sum does not measure the risk Cantor bore. <a href="#source-S07">S07</a> <a href="#source-S08">S08</a> <a href="#source-S01">S01</a> <a href="#source-S02">S02</a></p><p>For Nvidia (67066G104), excluding options, the entry for No. 3 shows 45,825 shares and the one for No. 4 shows 954,507. Of the 1,000,332 shares, 95.42% thus appear under No. 4. That percentage describes how the shares are split between rows. Cantor’s 99.17% refers to the use of holdings as hedges. The filing does not match either entry to a particular swap. <a href="#source-S39">S39</a> <a href="#source-S01">S01</a> <a href="#source-S02">S02</a></p><p>We compared the numbering in the June and September 2026 summaries and checked the 221 entries in the September holdings table. The same check using the SEC’s public dataset produced the same result. The filing history as of December 20 shows no amendment for the quarter ended September 30, 2026. <a href="#source-S45">S45</a> <a href="#source-S09">S09</a> <a href="#source-S03">S03</a></p></details>

<details class="filing-method"><summary>The two Nvidia options and Cantor’s rank</summary><p>Ranking the original June 30, 2025 filings by shares underlying puts listed under Nvidia’s common stock CUSIP puts Cantor first. Ranking the same filings by reported value puts it 96th. This shows how sensitive the rankings are to the entered figures and the units used. <a href="#source-S23">S23</a> <a href="#source-S14">S14</a></p><p>Entries 312 and 313 at June 30, 2025, give 299,900 × 157.99 = 47,381,201 and 3,048,200 × 157.99 = 481,585,118. Swapping the two columns would add $525.6 million to the total reported value of the underlying shares. The 546 entries sum to $5,645,155,146. As of December 16, 2026, the SEC filing history showed no Cantor amendment for that period. <a href="#source-S05">S05</a> <a href="#source-S16">S16</a> <a href="#source-S13">S13</a> <a href="#source-S45">S45</a></p><p><strong>Quarterly archive.</strong> We selected forms 13F-HR for the period ending June 30 from the SEC archive of filings received from June through August 2025. That left 3,040,893 rows excluding amendments. For Cantor, we compared issuer name, CUSIP, option side, quantity and dollar value with the original file, preserving duplicates. The ranking sums Put rows marked SH under 67066G104 by filing. Adding the put identifier 67066G954 puts Cantor first by quantity and 114th by value among 189 filings. <a href="#source-S05">S05</a> <a href="#source-S23">S23</a> <a href="#source-S14">S14</a></p><p>Using only the stock CUSIP, Cantor ranks first by quantity and 96th by value among 160 filings. Of 534 entries, 301 imply a share price exactly 100 times the closing price. They come from two filings. The different units make the ranking unsuitable for estimating market share. <a href="#source-S23">S23</a> <a href="#source-S14">S14</a></p></details>

<details class="filing-method"><summary>How corrections can mislead</summary><p>For September 2025, 396 entries add up to $11,373,749,948 against $7,138,623,457 on the cover page. Cantor revised several entries on December 1. The value reported for the BitMine put alone fell by nearly $932 million, while the summary total rose to $10,283,348,722. The gap fell to $3. The second amendment on February 17, 2026, still showed a $39,997 discrepancy. <a href="#source-S46">S46</a> <a href="#source-S47">S47</a> <a href="#source-S48">S48</a> <a href="#source-S49">S49</a> <a href="#source-S37">S37</a> <a href="#source-S50">S50</a></p><p>In August 2026 an amendment marked as adding new holdings repeated all 333 June entries and added GCM Grosvenor. For Cantor Fitzgerald L. P., CUSIP 67066G104 excluding options, The 13F, FilingExplorer, BLARKAD and 13Fholding show 1,810,531 shares. Indexed excerpts from Value Investor and Fintel show 3,621,062. Fintel pairs that number with August 14 and the single count with August 19. Distill Markets shows a rounded $724.54 million, consistent with twice the reported $362,269,148. The figures alone cannot identify the code behind each result or when each version was visible. <a href="#source-S06">S06</a> <a href="#source-S51">S51</a> <a href="#source-S52">S52</a> <a href="#source-S20">S20</a> <a href="#source-S53">S53</a> <a href="#source-S54">S54</a> <a href="#source-S55">S55</a> <a href="#source-S08">S08</a> <a href="#source-S17">S17</a> <a href="#source-S09">S09</a> <a href="#source-S18">S18</a> <a href="#source-S21">S21</a> <a href="#source-S22">S22</a></p><p>In 2013 the SEC reported closing eleven of the twelve recommendations from the 2010 audit. In 2018 Anne Anderson and Paul Brockman documented errors in bank filings, including amendments. <a href="#source-S42">S42</a> <a href="#source-S56">S56</a> <a href="#source-S57">S57</a></p></details>

<details class="filing-method"><summary>Screening 8,039 filings and comparing five managers</summary><p><strong>Reversal screen.</strong> We grouped non-option SH entries with positive quantities and values by filing and uppercase CUSIP. Total dollars divided by total shares, rounded to the nearest cent, gives one price per filing. We kept identifiers present in at least 50 filings where an absolute majority agreed on a price of at least $10. For those 4,437 identifiers, now including options, we multiplied each reported value of $1,000 or more by that price. A result within 0.50 of the reported quantity, inclusive, triggered a flag. These cutoffs narrow the search. The 87 hits cannot tell us the overall error rate. <a href="#source-S23">S23</a></p><p>Four of the quarter’s 8,039 original filings account for the 87 flags. Laurel accounts for 83. All 46 flagged entries that survived in its amendment had the two numbers reversed. The other flags were a Disney position at Hutchinson, Cantor’s two Nvidia options and an option at Discovery. Hutchinson corrected the value and quantity but kept the original quantity in a voting column. Automatic reversal carries risks. For one Cantor MicroStrategy option it produces $113.15 against $404.23 for the shares. <a href="#source-S24">S24</a> <a href="#source-S25">S25</a> <a href="#source-S58">S58</a> <a href="#source-S59">S59</a> <a href="#source-S05">S05</a> <a href="#source-S60">S60</a></p><p><strong>Five-manager comparison.</strong> We matched the identifiers, option side, quantities and values in all 24 Cantor XML tables against the SEC archives for the filing periods from January 2022 through November 2026. Older filings used thousands of dollars. Only the fourteen quarter-ends from June 2023 to September 2026 enter the peer comparison. We used the original 13F-HR in each corresponding filing window. The SEC identifiers for Cantor, Goldman Sachs, JPMorgan, Morgan Stanley and Citadel Advisors are respectively 1024896, 886982, 19617, 895421 and 1423053. <a href="#source-S23">S23</a> <a href="#source-S45">S45</a> <a href="#source-S08">S08</a></p><p>Comparing the seven quarters before Lutnick’s departure with the seven that followed, Cantor’s flags fell from 14 in 1,359 entries to four in 1,931. The other four managers combined recorded 12 in 1,041,633 entries. Excluding options leaves nine in 2,905 for Cantor, all in a single quarter, and ten in 945,014 elsewhere. <a href="#source-S23">S23</a></p><p>We rebuilt the majority price each quarter using the same eligibility rules as the reversal screen. We divided each eligible row’s reported value by its quantity and compared that price with the majority price. We counted rows as available in the archive, including a partial original JPMorgan table for March 2026, restated the same day. For March 2024 Goldman Sachs reported 12,337 entries on the summary page. We counted 12,210 in the table and reproduced the full dollar total. Excluding both quarters for all five managers leaves the flag counts unchanged. This screen can pick up reporting conventions as well as errors. It covers only part of each filing, and a clean result offers no assurance about the rest. <a href="#source-S23">S23</a> <a href="#source-S61">S61</a> <a href="#source-S62">S62</a> <a href="#source-S63">S63</a></p><p>Across fourteen quarters, the test flags four of Cantor’s original filings, mostly in the second half of 2023, before Howard Lutnick stepped down. It flags five of fifty-six filings across JPMorgan, Goldman Sachs, Morgan Stanley and Citadel. Different reporting units can also produce a gap in implied prices. <a href="#source-S23">S23</a> <a href="#source-S64">S64</a></p>

<figure class="infographic" id="figure-02" style="width:100%;max-width:436px;margin:2.1rem auto 2.45rem;padding-bottom:.35rem">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 294" style="display:block;width:100%;height:auto" role="img" aria-labelledby="sec-en-3-title sec-en-3-desc">
<title id="sec-en-3-title">A few filings account for all the flags</title>
<desc id="sec-en-3-desc">Cantor accounts for 18 flags across four filings. The other four managers have 12 across five filings.</desc>
<rect x="1" y="1" width="398" height="292" rx="14" fill="var(--color-surface)" stroke="var(--color-line-strong)"/>
<g font-family="var(--font-read,system-ui,sans-serif)" font-weight="400" stroke-linecap="round" stroke-linejoin="round">
<text x="16" y="26" text-anchor="start" font-size="15.8" fill="var(--color-bright)">A few filings account for all the flags</text>
<text x="16" y="48" text-anchor="start" font-size="13.2" fill="var(--color-muted)">Flagged rows per quarter · Jun 2023 to Sep 2026</text>
<path d="M16 60H384" stroke="var(--color-line-strong)" stroke-width="1" fill="none"/>
<text x="115.8" y="81" text-anchor="middle" font-size="13.4" fill="var(--color-muted)">2023</text>
<text x="188.60000000000002" y="81" text-anchor="middle" font-size="13.4" fill="var(--color-muted)">2024</text>
<text x="271.8" y="81" text-anchor="middle" font-size="13.4" fill="var(--color-muted)">2025</text>
<text x="344.6" y="81" text-anchor="middle" font-size="13.4" fill="var(--color-muted)">2026</text>
<text x="95" y="103" text-anchor="middle" font-size="13.2" fill="var(--color-muted)">2</text>
<text x="115.8" y="103" text-anchor="middle" font-size="13.2" fill="var(--color-muted)">3</text>
<text x="136.6" y="103" text-anchor="middle" font-size="13.2" fill="var(--color-muted)">4</text>
<text x="157.4" y="103" text-anchor="middle" font-size="13.2" fill="var(--color-muted)">1</text>
<text x="178.2" y="103" text-anchor="middle" font-size="13.2" fill="var(--color-muted)">2</text>
<text x="199" y="103" text-anchor="middle" font-size="13.2" fill="var(--color-muted)">3</text>
<text x="219.8" y="103" text-anchor="middle" font-size="13.2" fill="var(--color-muted)">4</text>
<text x="240.6" y="103" text-anchor="middle" font-size="13.2" fill="var(--color-muted)">1</text>
<text x="261.4" y="103" text-anchor="middle" font-size="13.2" fill="var(--color-muted)">2</text>
<text x="282.20000000000005" y="103" text-anchor="middle" font-size="13.2" fill="var(--color-muted)">3</text>
<text x="303" y="103" text-anchor="middle" font-size="13.2" fill="var(--color-muted)">4</text>
<text x="323.8" y="103" text-anchor="middle" font-size="13.2" fill="var(--color-muted)">1</text>
<text x="344.6" y="103" text-anchor="middle" font-size="13.2" fill="var(--color-muted)">2</text>
<text x="365.40000000000003" y="103" text-anchor="middle" font-size="13.2" fill="var(--color-muted)">3</text>
<path d="M147 70V252" stroke="var(--color-line-strong)" stroke-width="1" fill="none"/>
<path d="M230.20000000000002 70V252" stroke="var(--color-signal)" stroke-width="1" fill="none" stroke-dasharray="3 4"/>
<path d="M313.4 70V252" stroke="var(--color-line-strong)" stroke-width="1" fill="none"/>
<text x="13" y="129" text-anchor="start" font-size="13.1" fill="var(--color-bright)">Cantor</text>
<circle cx="95" cy="124" r="1.3" fill="var(--color-muted)"/>
<circle cx="115.8" cy="124" r="9.1" fill="var(--color-accent)"/>
<text x="115.8" y="128.6" text-anchor="middle" font-size="13.2" fill="var(--color-surface)">5</text>
<circle cx="136.6" cy="124" r="9.1" fill="var(--color-accent)"/>
<text x="136.6" y="128.6" text-anchor="middle" font-size="13.2" fill="var(--color-surface)">9</text>
<circle cx="157.4" cy="124" r="1.3" fill="var(--color-muted)"/>
<circle cx="178.2" cy="124" r="1.3" fill="var(--color-muted)"/>
<circle cx="199" cy="124" r="1.3" fill="var(--color-muted)"/>
<circle cx="219.8" cy="124" r="1.3" fill="var(--color-muted)"/>
<circle cx="240.6" cy="124" r="1.3" fill="var(--color-muted)"/>
<circle cx="261.4" cy="124" r="9.1" fill="var(--color-accent)"/>
<text x="261.4" y="128.6" text-anchor="middle" font-size="13.2" fill="var(--color-surface)">3</text>
<circle cx="282.20000000000005" cy="124" r="9.1" fill="var(--color-accent)"/>
<text x="282.20000000000005" y="128.6" text-anchor="middle" font-size="13.2" fill="var(--color-surface)">1</text>
<circle cx="303" cy="124" r="1.3" fill="var(--color-muted)"/>
<circle cx="323.8" cy="124" r="1.3" fill="var(--color-muted)"/>
<circle cx="344.6" cy="124" r="1.3" fill="var(--color-muted)"/>
<circle cx="365.40000000000003" cy="124" r="1.3" fill="var(--color-muted)"/>
<text x="13" y="157" text-anchor="start" font-size="13.1" fill="var(--color-bright)">JPMorgan</text>
<circle cx="95" cy="152" r="1.3" fill="var(--color-muted)"/>
<circle cx="115.8" cy="152" r="1.3" fill="var(--color-muted)"/>
<circle cx="136.6" cy="152" r="1.3" fill="var(--color-muted)"/>
<circle cx="157.4" cy="152" r="1.3" fill="var(--color-muted)"/>
<circle cx="178.2" cy="152" r="1.3" fill="var(--color-muted)"/>
<circle cx="199" cy="152" r="1.3" fill="var(--color-muted)"/>
<circle cx="219.8" cy="152" r="1.3" fill="var(--color-muted)"/>
<circle cx="240.6" cy="152" r="1.3" fill="var(--color-muted)"/>
<circle cx="261.4" cy="152" r="1.3" fill="var(--color-muted)"/>
<circle cx="282.20000000000005" cy="152" r="1.3" fill="var(--color-muted)"/>
<circle cx="303" cy="152" r="9.1" fill="var(--color-topic-blue)"/>
<text x="303" y="156.6" text-anchor="middle" font-size="13.2" fill="var(--color-surface)">8</text>
<circle cx="323.8" cy="152" r="1.3" fill="var(--color-muted)"/>
<circle cx="344.6" cy="152" r="9.1" fill="var(--color-topic-blue)"/>
<text x="344.6" y="156.6" text-anchor="middle" font-size="13.2" fill="var(--color-surface)">1</text>
<circle cx="365.40000000000003" cy="152" r="1.3" fill="var(--color-muted)"/>
<text x="13" y="185" text-anchor="start" font-size="13.1" fill="var(--color-bright)">Goldman</text>
<circle cx="95" cy="180" r="1.3" fill="var(--color-muted)"/>
<circle cx="115.8" cy="180" r="9.1" fill="var(--color-topic-blue)"/>
<text x="115.8" y="184.6" text-anchor="middle" font-size="13.2" fill="var(--color-surface)">1</text>
<circle cx="136.6" cy="180" r="9.1" fill="var(--color-topic-blue)"/>
<text x="136.6" y="184.6" text-anchor="middle" font-size="13.2" fill="var(--color-surface)">1</text>
<circle cx="157.4" cy="180" r="1.3" fill="var(--color-muted)"/>
<circle cx="178.2" cy="180" r="1.3" fill="var(--color-muted)"/>
<circle cx="199" cy="180" r="1.3" fill="var(--color-muted)"/>
<circle cx="219.8" cy="180" r="1.3" fill="var(--color-muted)"/>
<circle cx="240.6" cy="180" r="1.3" fill="var(--color-muted)"/>
<circle cx="261.4" cy="180" r="1.3" fill="var(--color-muted)"/>
<circle cx="282.20000000000005" cy="180" r="1.3" fill="var(--color-muted)"/>
<circle cx="303" cy="180" r="1.3" fill="var(--color-muted)"/>
<circle cx="323.8" cy="180" r="1.3" fill="var(--color-muted)"/>
<circle cx="344.6" cy="180" r="1.3" fill="var(--color-muted)"/>
<circle cx="365.40000000000003" cy="180" r="1.3" fill="var(--color-muted)"/>
<text x="13" y="213" text-anchor="start" font-size="13.1" fill="var(--color-bright)">Citadel</text>
<circle cx="95" cy="208" r="1.3" fill="var(--color-muted)"/>
<circle cx="115.8" cy="208" r="1.3" fill="var(--color-muted)"/>
<circle cx="136.6" cy="208" r="1.3" fill="var(--color-muted)"/>
<circle cx="157.4" cy="208" r="1.3" fill="var(--color-muted)"/>
<circle cx="178.2" cy="208" r="1.3" fill="var(--color-muted)"/>
<circle cx="199" cy="208" r="1.3" fill="var(--color-muted)"/>
<circle cx="219.8" cy="208" r="9.1" fill="var(--color-topic-blue)"/>
<text x="219.8" y="212.6" text-anchor="middle" font-size="13.2" fill="var(--color-surface)">1</text>
<circle cx="240.6" cy="208" r="1.3" fill="var(--color-muted)"/>
<circle cx="261.4" cy="208" r="1.3" fill="var(--color-muted)"/>
<circle cx="282.20000000000005" cy="208" r="1.3" fill="var(--color-muted)"/>
<circle cx="303" cy="208" r="1.3" fill="var(--color-muted)"/>
<circle cx="323.8" cy="208" r="1.3" fill="var(--color-muted)"/>
<circle cx="344.6" cy="208" r="1.3" fill="var(--color-muted)"/>
<circle cx="365.40000000000003" cy="208" r="1.3" fill="var(--color-muted)"/>
<text x="13" y="241" text-anchor="start" font-size="13.1" fill="var(--color-bright)">Morgan St.</text>
<circle cx="95" cy="236" r="1.3" fill="var(--color-muted)"/>
<circle cx="115.8" cy="236" r="1.3" fill="var(--color-muted)"/>
<circle cx="136.6" cy="236" r="1.3" fill="var(--color-muted)"/>
<circle cx="157.4" cy="236" r="1.3" fill="var(--color-muted)"/>
<circle cx="178.2" cy="236" r="1.3" fill="var(--color-muted)"/>
<circle cx="199" cy="236" r="1.3" fill="var(--color-muted)"/>
<circle cx="219.8" cy="236" r="1.3" fill="var(--color-muted)"/>
<circle cx="240.6" cy="236" r="1.3" fill="var(--color-muted)"/>
<circle cx="261.4" cy="236" r="1.3" fill="var(--color-muted)"/>
<circle cx="282.20000000000005" cy="236" r="1.3" fill="var(--color-muted)"/>
<circle cx="303" cy="236" r="1.3" fill="var(--color-muted)"/>
<circle cx="323.8" cy="236" r="1.3" fill="var(--color-muted)"/>
<circle cx="344.6" cy="236" r="1.3" fill="var(--color-muted)"/>
<circle cx="365.40000000000003" cy="236" r="1.3" fill="var(--color-muted)"/>
<path d="M16 254H384" stroke="var(--color-line-strong)" stroke-width="1" fill="none"/>
<circle cx="21" cy="273" r="1.5" fill="var(--color-muted)"/>
<text x="31" y="278" text-anchor="start" font-size="13.2" fill="var(--color-muted)">no flags</text>
<path d="M151 266v14" stroke="var(--color-signal)" stroke-width="1" fill="none" stroke-dasharray="3 3"/>
<text x="161" y="278" text-anchor="start" font-size="13.2" fill="var(--color-signal)">Lutnick leaves · Feb 2025</text>
</g>
</svg>
<figcaption style="font-size:.875rem;line-height:1.55">Quarter numbers run across the top. Each flag marks a discrepancy by a factor of ten or more in either direction. Original filings only. <a href="#source-S23">S23</a> · <a href="#source-S64">S64</a></figcaption>
</figure>

</details>

<details class="filing-method"><summary>Replicating Laurel’s portfolio</summary><p>To repeat the Laurel exercise, match both tables by CUSIP, retain common identifiers and sort each version by descending dollar value. Including all 698 original entries leaves the August top ten unchanged. If we reverse the two numbers for each of the 510 entries that disappeared, all fall below both SEC thresholds for omitting small positions, fewer than 10,000 shares and less than $200,000. That offers a possible explanation for the change in coverage. Laurel gives little detail on its method. <a href="#source-S24">S24</a> <a href="#source-S25">S25</a> <a href="#source-S26">S26</a> <a href="#source-S07">S07</a></p><p>For each of the 188 securities common to both filings the two figures reversed between versions. The August ranking favored large share counts. The November one brought in Microsoft, Apple, Nvidia, Berkshire, JPMorgan and Alphabet. The exercise measures turnover in the list of holdings. It makes no assumptions about returns. <a href="#source-S24">S24</a> <a href="#source-S25">S25</a></p></details>

<details class="filing-method"><summary>Reconstructing the two billion-dollar figures</summary><p>On December 31, 2024, Cantor Fitzgerald, L.P. reported 3,568,118 shares worth $479,162,566. CF Secured accounted for 3,517,591. The shares underlying Cantor Fitzgerald &amp; Co.’s puts and calls were worth $772,167,500 and $61,370,530 respectively. The four entries total $1,312,700,596. At $139.40 on February 18, the December shares alone would have been worth $497,395,649.20. <a href="#source-S32">S32</a> <a href="#source-S65">S65</a> <a href="#source-S66">S66</a></p><p>Footnote 2 of the letter cites CBS. In the version we accessed on December 16, CBS puts the figure at $1.2 billion at the time of the nomination. That number appeared in the press as early as January 2025, before the December report came out. At September 30, 2024, the stock was worth $433,344,675 and the five lines added up to $1,192,150,371. Both comparisons round to the nearest $100 million. <a href="#source-S04">S04</a> <a href="#source-S67">S67</a> <a href="#source-S68">S68</a> <a href="#source-S69">S69</a> <a href="#source-S45">S45</a></p><p><strong>Which Cantor?</strong> The December 2024 cover names two managers that file separately. We checked their Nvidia holdings. Cantor Fitzgerald Investment Advisors reported 23,078 shares and Smith Group Asset Management 66,910. Adding both amounts in full to the $479 million would bring the figure to $491,247,055. This is a scale check only, as mandates could overlap. Our comparisons use the single filer Cantor Fitzgerald, L.P. <a href="#source-S65">S65</a> <a href="#source-S70">S70</a> <a href="#source-S71">S71</a> <a href="#source-S32">S32</a></p></details>

<details class="filing-method"><summary>When did Howard Lutnick sell his stake?</summary><p>The letter dates the divestiture to February 2025. Lutnick stepped down on February 18 and took office on the 21st. His signed statement dates the sale agreement to May 16 and closing to October 6. According to the White House counsel, the price was fixed and gains and losses passed to the buyers at signing. The July 8 waiver covers certain general policy decisions and preserves his recusal from specific matters involving Cantor as a party or representing a party. <a href="#source-S04">S04</a> <a href="#source-S64">S64</a> <a href="#source-S72">S72</a> <a href="#source-S73">S73</a> <a href="#source-S74">S74</a></p></details>

## Sources

<ol class="sources-list" role="list">
<li id="source-S01">
<span class="source-meta">S01 · Cantor Fitzgerald · SEC · Published: 2026-11-16 · Accessed: 2026-12-17</span>
<a href="https://www.sec.gov/Archives/edgar/data/1024896/000092963826004323/xslForm13F_X02/primary_doc.xml" target="_blank" rel="noopener noreferrer">The three managers in the September 2026 summary</a>
<details><summary>Passages and scope</summary><p>Filing 0000929638-26-004323, list of other managers on the summary page. No. 1 is Cantor Fitzgerald &amp; Co., No. 2 is Cantor Fitzgerald Europe and No. 3 is CF Secured.</p></details>
</li>
<li id="source-S02">
<span class="source-meta">S02 · Cantor Fitzgerald · SEC · Published: 2026-11-16 · Accessed: 2026-12-17</span>
<a href="https://www.sec.gov/Archives/edgar/data/1024896/000092963826004323/xslForm13F_X02/infotable.xml" target="_blank" rel="noopener noreferrer">All 1,012 entries as of September 30, 2026</a>
<details><summary>Passages and scope</summary><p>Columns 4, 5 and 7. The number 4 appears on 221 rows, including one Nvidia common stock entry and two Nvidia option entries. The share count excludes all options.</p></details>
</li>
<li id="source-S03">
<span class="source-meta">S03 · SEC · Publication date not stated · Accessed: 2026-12-20</span>
<a href="https://www.sec.gov/files/datastandardsinnovation/data/form-13f-data-sets/01sep2026-30nov2026_form13f.zip" target="_blank" rel="noopener noreferrer">September to November 2026 Form 13F dataset (ZIP)</a>
<details><summary>Passages and scope</summary><p>Accession 0000929638-26-004323. OTHERMANAGER2.tsv lists numbers 1, 2 and 3. In INFOTABLE.tsv, 221 of the submission’s 1,012 entries reference No. 4. The summary and the holdings were matched by accession number.</p></details>
</li>
<li id="source-S04">
<span class="source-meta">S04 · Chambre des représentants · U.S. House · Published: 2026-11-17 · Accessed: 2026-12-16</span>
<a href="https://democrats-foreignaffairs.house.gov/wp-content/uploads/2026/11/2026-11-17-raskin-meeks-kamlager-dove-to-lutnick-cantor-fitzgerald-re-nvidia.pdf" target="_blank" rel="noopener noreferrer">The letter from Jamie Raskin, Gregory Meeks and Sydney Kamlager-Dove to Brandon Lutnick</a>
<details><summary>Passages and scope</summary><p>Pages 1 and 2, allegations, value of the stock, potential losses and footnotes 2 and 6. Pages 3 and 4, requests concerning Megaspeed, Nvidia trades and financing in Asia. December 1 deadline. The allegations are the signatories’ own.</p></details>
</li>
<li id="source-S05">
<span class="source-meta">S05 · Cantor Fitzgerald · SEC · Published: 2025-08-14 · Accessed: 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/1024896/000092963825003031/xslForm13F_X02/informationtable.xml" target="_blank" rel="noopener noreferrer">Four Cantor entries under Nvidia’s identifier</a>
<details><summary>Passages and scope</summary><p>Information table for accession 0000929638-25-003031. Search for 67066G104 and 594972408. Row numbers start at 1 in XML order.</p></details>
</li>
<li id="source-S06">
<span class="source-meta">S06 · ElixStocks · Publication date not stated · Accessed: 2026-12-17</span>
<a href="https://elixstocks.com/blog/cantor-fitzgerald-l-p-q2-2026" target="_blank" rel="noopener noreferrer">ElixStocks’ June 2026 report</a>
<details><summary>Passages and scope</summary><p>Full indexed report. Row six shows 3,621,062 shares and $724.5 million against an $18.53 billion total. Direct access unavailable on recheck.</p></details>
</li>
<li id="source-S07">
<span class="source-meta">S07 · SEC · Publication date not stated · Accessed: 2026-12-16</span>
<a href="https://www.sec.gov/about/forms/form13f.pdf" target="_blank" rel="noopener noreferrer">Instructions for Form 13F</a>
<details><summary>Passages and scope</summary><p>Filing timetable and special instructions 8 through 10, pages 6 and 7. Closing prices, dollar rounding and the underlying securities for option entries.</p></details>
</li>
<li id="source-S08">
<span class="source-meta">S08 · SEC · Publication date not stated · Accessed: 2026-12-17</span>
<a href="https://www.sec.gov/rules-regulations/staff-guidance/frequently-asked-questions-about-form-13f" target="_blank" rel="noopener noreferrer">Identifying managers, reporting options and amending filings</a>
<details><summary>Passages and scope</summary><p>Written options are excluded. When adding previously omitted holdings, managers should list only the additional securities. Question 48. Column 7 refers to the number assigned on the summary page of the same filing.</p></details>
</li>
<li id="source-S09">
<span class="source-meta">S09 · Cantor Fitzgerald · SEC · Published: 2026-08-19 · Accessed: 2026-12-17</span>
<a href="https://www.sec.gov/Archives/edgar/data/1024896/000092963826003170/xslForm13F_X02/primary_doc.xml" target="_blank" rel="noopener noreferrer">Manager numbers and the amendment type in the June filing</a>
<details><summary>Passages and scope</summary><p>First amendment for the quarter. The cover identifies an addition of new holdings. The summary lists Cantor Fitzgerald Europe as No. 3 and CF Secured as No. 4.</p></details>
</li>
<li id="source-S10">
<span class="source-meta">S10 · FilingExplorer · Publication date not stated · Accessed: 2026-12-16</span>
<a href="https://www.filingexplorer.com/form13f-holding/67066G104/0001024896?period_of_report=2025-06-30" target="_blank" rel="noopener noreferrer">The quarterly change attributed to Nvidia</a>
<details><summary>Passages and scope</summary><p>Display observed on December 16, before the notices announced by FilingExplorer. In a written reply to l0g, the site confirmed that it groups shares by CUSIP and excludes options.</p></details>
</li>
<li id="source-S11">
<span class="source-meta">S11 · The 13F · Publication date not stated · Accessed: 2026-12-16</span>
<a href="https://the13f.com/filings/0001024896/2025-06-30/" target="_blank" rel="noopener noreferrer">Cantor holdings and options on The 13F</a>
<details><summary>Passages and scope</summary><p>NVDA rows in the securities and options tables. Observation of the public page on the access date. Written response to l0g from The 13F founder Tom Pickel on December 17, 2026. The link opens the public page. CUSIP matching and the largest entry’s name in the API.</p></details>
</li>
<li id="source-S12">
<span class="source-meta">S12 · Cantor Fitzgerald · SEC · Published: 2025-05-15 · Accessed: 2026-12-18</span>
<a href="https://www.sec.gov/Archives/edgar/data/1024896/000092963825001913/xslForm13F_X02/informationtable.xml" target="_blank" rel="noopener noreferrer">The three Nvidia entries at the end of March 2025</a>
<details><summary>Passages and scope</summary><p>CUSIP 67066G104, excluding options. Adding 3,931,359, 7,700 and 38,554 yields 3,977,613 shares.</p></details>
</li>
<li id="source-S13">
<span class="source-meta">S13 · Citigroup Global Markets Holdings · SEC · Published: 2025-07-01 · Accessed: 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/831001/000191870425010535/form424b2.htm" target="_blank" rel="noopener noreferrer">Nvidia’s June 30, 2025 closing price</a>
<details><summary>Passages and scope</summary><p>The 424B2 supplement gives a closing price of $157.99 in the NVIDIA history and attributes historical prices to Bloomberg. It is independent of Cantor’s filing.</p></details>
</li>
<li id="source-S14">
<span class="source-meta">S14 · SEC · Publication date not stated · Accessed: 2026-12-16</span>
<a href="https://www.sec.gov/files/investment/13flist2025q2.pdf" target="_blank" rel="noopener noreferrer">Official list of Section 13(f) securities for Q2 2025</a>
<details><summary>Passages and scope</summary><p>Search for 67066G, 88160R and M82363. The sensitivity check distinguishes Nvidia’s common stock identifier from its put identifier.</p></details>
</li>
<li id="source-S15">
<span class="source-meta">S15 · FilingExplorer · Publication date not stated · Accessed: 2026-12-18</span>
<a href="https://www.filingexplorer.com/investment-managers/methodology#as-filed" target="_blank" rel="noopener noreferrer">Notices for conflicting 13F entries</a>
<details><summary>Passages and scope</summary><p>Section on figures as filed. In a written reply to l0g, FilingExplorer described the scope of the notices announced as of December 17, 2026, and the handling of changes, the filing API and exports. The link opens the public methodology.</p></details>
</li>
<li id="source-S16">
<span class="source-meta">S16 · Cantor Fitzgerald · SEC · Published: 2025-08-14 · Accessed: 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/1024896/000092963825003031/xslForm13F_X02/primary_doc.xml" target="_blank" rel="noopener noreferrer">Cantor’s summary page</a>
<details><summary>Passages and scope</summary><p>Combination report. Number 4 identifies CF Secured and number 3 Cantor Fitzgerald Europe. The cover total relates to the entries in this table.</p></details>
</li>
<li id="source-S17">
<span class="source-meta">S17 · Cantor Fitzgerald · SEC · Published: 2026-08-14 · Accessed: 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/1024896/000092963826003053/xslForm13F_X02/informationtable.xml" target="_blank" rel="noopener noreferrer">Cantor’s initial table for June 30, 2026</a>
<details><summary>Passages and scope</summary><p>The 333 initial entries include two Nvidia common stock rows.</p></details>
</li>
<li id="source-S18">
<span class="source-meta">S18 · Cantor Fitzgerald · SEC · Published: 2026-08-19 · Accessed: 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/1024896/000092963826003170/xslForm13F_X02/informationtable.xml" target="_blank" rel="noopener noreferrer">All 334 entries in the amendment</a>
<details><summary>Passages and scope</summary><p>Comparison of all populated fields in each entry, retaining duplicates. One additional row under 36831E108.</p></details>
</li>
<li id="source-S19">
<span class="source-meta">S19 · Cantor Fitzgerald · SEC · Published: 2026-05-15 · Accessed: 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/1024896/000092963826001888/xslForm13F_X02/informationtable.xml" target="_blank" rel="noopener noreferrer">Nvidia shares on March 31, 2026</a>
<details><summary>Passages and scope</summary><p>CUSIP 67066G104, excluding options. Compared with September 30, 2025.</p></details>
</li>
<li id="source-S20">
<span class="source-meta">S20 · GuruTrack · Publication date not stated · Accessed: 2026-12-17</span>
<a href="https://gurutrack.ai/en/filer/cantor-fitzgerald-1024896" target="_blank" rel="noopener noreferrer">Two versions of the June table</a>
<details><summary>Passages and scope</summary><p>Indexed excerpt compared with the live table for the same quarter. Timing and reason for the change unknown.</p></details>
</li>
<li id="source-S21">
<span class="source-meta">S21 · The 13F · Publication date not stated · Accessed: 2026-12-16</span>
<a href="https://the13f.com/filings/0001024896/2026-06-30/" target="_blank" rel="noopener noreferrer">June 2026 holdings on The 13F</a>
<details><summary>Passages and scope</summary><p>NVDA shares displayed on the access date, excluding options. Written response to l0g from The 13F founder Tom Pickel on December 17, 2026. The link opens the public page. Automated handling of amendments and limits of historical data.</p></details>
</li>
<li id="source-S22">
<span class="source-meta">S22 · FilingExplorer · Publication date not stated · Accessed: 2026-12-16</span>
<a href="https://www.filingexplorer.com/form13f-holding/67066G104/0001024896?period_of_report=2026-06-30" target="_blank" rel="noopener noreferrer">The June 2026 Nvidia position on FilingExplorer</a>
<details><summary>Passages and scope</summary><p>The page shows 1,810,531 shares. In its reply to l0g, FilingExplorer confirmed that its system replaced the first table with the amendment.</p></details>
</li>
<li id="source-S23">
<span class="source-meta">S23 · SEC · Publication date not stated · Accessed: 2026-12-16</span>
<a href="https://www.sec.gov/data-research/sec-markets-data/form-13f-data-sets" target="_blank" rel="noopener noreferrer">Form 13F data sets and SEC disclaimer</a>
<details><summary>Passages and scope</summary><p>June 1 through August 31, 2025 archive. Join SUBMISSION to INFOTABLE on ACCESSION_NUMBER. The SEC describes the origin and limits of its structured data.</p></details>
</li>
<li id="source-S24">
<span class="source-meta">S24 · Laurel Wealth Advisors · SEC · Published: 2025-08-12 · Accessed: 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/1757128/000175712825000005/xslForm13F_X02/lwmq2202513f.xml" target="_blank" rel="noopener noreferrer">Laurel’s original June 30 holdings</a>
<details><summary>Passages and scope</summary><p>698 rows. Look up 084670108 for Berkshire Class A and 594918104 for Microsoft. Ranks use reported dollar values in descending order.</p></details>
</li>
<li id="source-S25">
<span class="source-meta">S25 · Laurel Wealth Advisors · SEC · Published: 2025-11-24 · Accessed: 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/1757128/000175712825000009/xslForm13F_X02/13F_2025-06-30.xml" target="_blank" rel="noopener noreferrer">All 188 rows of the restated table</a>
<details><summary>Passages and scope</summary><p>Each CUSIP occurs once per version. For every security retained in the amendment the two numbers appear in precisely the opposite columns.</p></details>
</li>
<li id="source-S26">
<span class="source-meta">S26 · Laurel Wealth Advisors · SEC · Published: 2025-11-24 · Accessed: 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/1757128/000175712825000009/xslForm13F_X02/primary_doc.xml" target="_blank" rel="noopener noreferrer">Laurel explains the November amendment</a>
<details><summary>Passages and scope</summary><p>Restatement and Additional Information on Form 13F-HR/A. The manager cites a formatting issue. The report date remains June 30, 2025.</p></details>
</li>
<li id="source-S27">
<span class="source-meta">S27 · The 13F · Publication date not stated · Accessed: 2026-12-16</span>
<a href="https://the13f.com/filings/0001757128/2025-06-30/" target="_blank" rel="noopener noreferrer">Both Laurel filings on one page</a>
<details><summary>Passages and scope</summary><p>Compare the headline date, the Amended field and the filing history. The BRK-A entry reflects the November version.</p></details>
</li>
<li id="source-S28">
<span class="source-meta">S28 · The 13F · Publication date not stated · Accessed: 2026-12-16</span>
<a href="https://the13f.com/filings/0001757128/2025-06-30/index.md" target="_blank" rel="noopener noreferrer">The machine-readable version of Laurel’s page</a>
<details><summary>Passages and scope</summary><p>The Markdown version dates the table November 24, 2025 and lists the filings separately at the end.</p></details>
</li>
<li id="source-S29">
<span class="source-meta">S29 · Goldman Sachs ETF Trust · SEC · Published: 2025-12-29 · Accessed: 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/1479026/000119312525334820/d43716d497k.htm" target="_blank" rel="noopener noreferrer">How the Hedge Industry VIP ETF’s index selects stocks</a>
<details><summary>Passages and scope</summary><p>Principal Strategy and Form Filings and Public Data Risk. The index applies its own prices and eligibility screens. Our exercise uses a different rule.</p></details>
</li>
<li id="source-S30">
<span class="source-meta">S30 · The Guardian · Published: 2026-11-18 · Accessed: 2026-12-16</span>
<a href="https://www.theguardian.com/us-news/2026/nov/18/howard-lutnick-nvidia-cantor-fitzgerald" target="_blank" rel="noopener noreferrer">Cantor’s response on client transactions</a>
<details><summary>Passages and scope</summary><p>The Guardian quotes the lawmakers’ figure and publishes the firm’s response on client hedges and the allegation of government influence.</p></details>
</li>
<li id="source-S31">
<span class="source-meta">S31 · Reuters · Investing.com · Published: 2026-11-18 · Accessed: 2026-12-16</span>
<a href="https://www.investing.com/news/stock-market-news/democrats-probe-whether-howardlutnick-helped-cantor-avoid-nvidia-losses-ft-reports-5035313" target="_blank" rel="noopener noreferrer">Commerce and Cantor respond to the House inquiry</a>
<details><summary>Passages and scope</summary><p>A Commerce spokesperson addresses the secretary’s ethics agreement, divestiture and recusals. This is the department’s account.</p></details>
</li>
<li id="source-S32">
<span class="source-meta">S32 · Cantor Fitzgerald · SEC · Published: 2025-02-14 · Accessed: 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/1024896/000092963825000760/xslForm13F_X02/informationtable.xml" target="_blank" rel="noopener noreferrer">The four Nvidia entries at year-end 2024</a>
<details><summary>Passages and scope</summary><p>Two common stock entries, a put and a call. Identifiers 67066G104, 67066G954 and 67066G904.</p></details>
</li>
<li id="source-S33">
<span class="source-meta">S33 · SEC · Investor.gov · Published: 2015-03-18 · Accessed: 2026-12-16</span>
<a href="https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-63" target="_blank" rel="noopener noreferrer">How a put option works</a>
<details><summary>Passages and scope</summary><p>Updated July 16, 2026. Put option definition and worked example. Strike and time to expiry both matter.</p></details>
</li>
<li id="source-S34">
<span class="source-meta">S34 · CNBC · Luke Fountain · Published: 2026-11-13 · Accessed: 2026-12-16</span>
<a href="https://www.cnbc.com/2026/11/13/howard-lutnick-nvidia-jensen-huang-china-cantor-fitzgerald.html" target="_blank" rel="noopener noreferrer">CNBC’s count of shares excluding options</a>
<details><summary>Passages and scope</summary><p>Updated November 16. Compares September 2025 and March 2026 and gives $479 million for year-end 2024. Cited in note 6.</p></details>
</li>
<li id="source-S35">
<span class="source-meta">S35 · U.S. Senate · Published: 2025-02-18 · Accessed: 2026-12-16</span>
<a href="https://www.senate.gov/legislative/LIS/roll_call_votes/vote1191/vote_119_1_00057.htm" target="_blank" rel="noopener noreferrer">Senate confirmation of Howard Lutnick</a>
<details><summary>Passages and scope</summary><p>Roll call 57 on February 18, 2025, for secretary of commerce.</p></details>
</li>
<li id="source-S36">
<span class="source-meta">S36 · SEC · SEC v. Archegos Capital Management et al. · Published: 2022-04-27 · Accessed: 2026-12-16</span>
<a href="https://www.sec.gov/files/litigation/complaints/2022/comp-pr2022-70.pdf" target="_blank" rel="noopener noreferrer">The client’s swap and the bank’s hedge</a>
<details><summary>Passages and scope</summary><p>SEC complaint, paragraphs 33 to 37, pages 8 and 9. Margin payments and hedging purchases in a separate case illustrate the mechanics. The filing does not identify any Cantor client in this story.</p></details>
</li>
<li id="source-S37">
<span class="source-meta">S37 · Cantor Fitzgerald · SEC · Published: 2026-02-17 · Accessed: 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/1024896/000092963826000651/xslForm13F_X02/informationtable.xml" target="_blank" rel="noopener noreferrer">Second restatement of the September quarter</a>
<details><summary>Passages and scope</summary><p>The table has 395 rows. The BitMine put retains its December value.</p></details>
</li>
<li id="source-S38">
<span class="source-meta">S38 · CF Secured · SEC · Published: 2026-03-02 · Accessed: 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/1688906/000168890626000001/CFSecuredBSOnly.pdf" target="_blank" rel="noopener noreferrer">CF Secured’s client business</a>
<details><summary>Passages and scope</summary><p>Note 1 to the 2025 financial statements describes the subsidiary’s prime brokerage and total return swap business in general.</p></details>
</li>
<li id="source-S39">
<span class="source-meta">S39 · Cantor Fitzgerald · Publication date not stated · Accessed: 2026-12-17</span>
<a href="https://www.cantor.com/media-center/?category=cantor-fact-sheet" target="_blank" rel="noopener noreferrer">Cantor’s explanation of its Nvidia hedges</a>
<details><summary>Passages and scope</summary><p>Cantor Fact Sheet, Nvidia section. The heading rounds to 99%. The text gives 99.17% and references the September 30, 2026 Form 13F. Cantor supplies neither the numerator nor the denominator here.</p></details>
</li>
<li id="source-S40">
<span class="source-meta">S40 · U.S. Department of Commerce · Federal Register · Published: 2026-11-25 · Accessed: 2026-12-16</span>
<a href="https://www.federalregister.gov/documents/2026/11/25/2026-23999/additions-to-the-entity-list" target="_blank" rel="noopener noreferrer">Commerce Department restrictions on Megaspeed</a>
<details><summary>Passages and scope</summary><p>Pages 76148 onward. Effective November 23. Majority vote for additions, presumption of denial and a savings clause for shipments already en route. The rule cites a risk of diversion.</p></details>
</li>
<li id="source-S41">
<span class="source-meta">S41 · Associated Press · Published: 2026-12-17 · Accessed: 2026-12-20</span>
<a href="https://apnews.com/article/84cbf14c570a3165ab23866abc760a57" target="_blank" rel="noopener noreferrer">Howard Lutnick’s response before the Senate Banking Committee</a>
<details><summary>Passages and scope</summary><p>Lutnick’s account of the role of several agencies in the timing of the Megaspeed decision. His testimony concerned export controls.</p></details>
</li>
<li id="source-S42">
<span class="source-meta">S42 · SEC · Office of Inspector General · Published: 2010-09-27 · Accessed: 2026-12-16</span>
<a href="https://www.sec.gov/oig/reportspubs/480.pdf" target="_blank" rel="noopener noreferrer">Inspector General’s report No. 480</a>
<details><summary>Passages and scope</summary><p>Executive summary and recommendation 3 on printed page 13. The findings describe controls in 2010.</p></details>
</li>
<li id="source-S43">
<span class="source-meta">S43 · SEC · EDGAR · Published: 2026-12-07 · Accessed: 2026-12-16</span>
<a href="https://www.sec.gov/files/edgar/filermanual/efmvol2-c8.pdf" target="_blank" rel="noopener noreferrer">Checks and warnings in the EDGAR Filer Manual</a>
<details><summary>Passages and scope</summary><p>Volume II, chapter 8, version 79, page 8-107, Form 13F Submission, Warning. The manual describes online submission. It provides no log for any individual filing.</p></details>
</li>
<li id="source-S44">
<span class="source-meta">S44 · SEC · EDGAR · Published: 2023-10-10 · Accessed: 2026-12-20</span>
<a href="https://www.sec.gov/submit-filings/filer-support-resources/how-do-i-guides/understand-messages-reported-edgar" target="_blank" rel="noopener noreferrer">EDGAR’s acceptance messages</a>
<details><summary>Passages and scope</summary><p>The SEC says that warnings can accompany an acceptance message. This explains the general workflow. It does not specify which rules applied to Cantor’s filing.</p></details>
</li>
<li id="source-S45">
<span class="source-meta">S45 · SEC · Publication date not stated · Accessed: 2026-12-20</span>
<a href="https://data.sec.gov/submissions/CIK0001024896.json" target="_blank" rel="noopener noreferrer">Cantor Fitzgerald filing history</a>
<details><summary>Passages and scope</summary><p>SEC submission history for Cantor Fitzgerald, L.P. (CIK 0001024896). Search 13F-HR and 13F-HR/A filings for the reporting periods ended June 30, 2025 and September 30, 2026.</p></details>
</li>
<li id="source-S46">
<span class="source-meta">S46 · Cantor Fitzgerald · SEC · Published: 2025-11-14 · Accessed: 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/1024896/000092963825004287/xslForm13F_X02/primary_doc.xml" target="_blank" rel="noopener noreferrer">Cantor’s summary total for September 2025</a>
<details><summary>Passages and scope</summary><p>Summary page of the original report with 396 entries. Compare the stated total with the sum of the information table.</p></details>
</li>
<li id="source-S47">
<span class="source-meta">S47 · Cantor Fitzgerald · SEC · Published: 2025-11-14 · Accessed: 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/1024896/000092963825004287/xslForm13F_X02/informationtable.xml" target="_blank" rel="noopener noreferrer">Cantor’s 396 entries before the amendment</a>
<details><summary>Passages and scope</summary><p>Sum of the VALUE column without netting. The Put entry under 09175A206 refers to BitMine.</p></details>
</li>
<li id="source-S48">
<span class="source-meta">S48 · Cantor Fitzgerald · SEC · Published: 2025-12-01 · Accessed: 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/1024896/000092963825004423/xslForm13F_X02/informationtable.xml" target="_blank" rel="noopener noreferrer">The first BitMine correction</a>
<details><summary>Passages and scope</summary><p>Compare the 09175A206 put with the November 14 version. The underlying share count stays the same.</p></details>
</li>
<li id="source-S49">
<span class="source-meta">S49 · Cantor Fitzgerald · SEC · Published: 2025-12-01 · Accessed: 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/1024896/000092963825004423/xslForm13F_X02/primary_doc.xml" target="_blank" rel="noopener noreferrer">Cantor’s revised total</a>
<details><summary>Passages and scope</summary><p>The 13F-HR/A restates the table. The summary still reports 396 entries.</p></details>
</li>
<li id="source-S50">
<span class="source-meta">S50 · Cantor Fitzgerald · SEC · Published: 2026-02-17 · Accessed: 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/1024896/000092963826000651/xslForm13F_X02/primary_doc.xml" target="_blank" rel="noopener noreferrer">Summary page of the second restatement</a>
<details><summary>Passages and scope</summary><p>Compare the stated total with the sum of all 395 entries in the replacement table.</p></details>
</li>
<li id="source-S51">
<span class="source-meta">S51 · Distill Markets · Publication date not stated · Accessed: 2026-12-17</span>
<a href="https://www.distillmarkets.com/manager/0001024896" target="_blank" rel="noopener noreferrer">Nvidia’s second-quarter valuation</a>
<details><summary>Passages and scope</summary><p>Indexed June table, $724.54 million and 3.6 million shares. Both figures are rounded. The live page covers September.</p></details>
</li>
<li id="source-S52">
<span class="source-meta">S52 · Fintel · Publication date not stated · Accessed: 2026-12-17</span>
<a href="https://fintel.io/so/us/nvda/cantor-fitzgerald" target="_blank" rel="noopener noreferrer">Two counts for one quarter</a>
<details><summary>Passages and scope</summary><p>Indexed excerpt for August 14 and 19, 2026. These are filing dates. When the figures first appeared online is unknown.</p></details>
</li>
<li id="source-S53">
<span class="source-meta">S53 · Value Investor · Publication date not stated · Accessed: 2026-12-17</span>
<a href="https://value-investor.io/funds/cantor-fitzgerald-l-p" target="_blank" rel="noopener noreferrer">Nvidia in the June portfolio</a>
<details><summary>Passages and scope</summary><p>Indexed June excerpt, 3,621,062 shares and a 104% increase. The live page has rolled forward to September.</p></details>
</li>
<li id="source-S54">
<span class="source-meta">S54 · BLARKAD · Publication date not stated · Accessed: 2026-12-17</span>
<a href="https://blarkad.com/manager/0001024896/cusip/67066G104" target="_blank" rel="noopener noreferrer">Cantor’s Nvidia share history</a>
<details><summary>Passages and scope</summary><p>March, June and September 2026 for the same filer and security.</p></details>
</li>
<li id="source-S55">
<span class="source-meta">S55 · 13Fholding · Publication date not stated · Accessed: 2026-12-17</span>
<a href="https://13fholding.com/fund/cantor-fitzgerald-l-p-1024896" target="_blank" rel="noopener noreferrer">June Nvidia shares excluding options</a>
<details><summary>Passages and scope</summary><p>June 30, 2026 NVDA entry, 1,810,531 shares.</p></details>
</li>
<li id="source-S56">
<span class="source-meta">S56 · SEC · Publication date not stated · Accessed: 2026-12-16</span>
<a href="https://www.sec.gov/about/oig/audit/2013/semimgmtmay13.pdf" target="_blank" rel="noopener noreferrer">The SEC’s spring 2013 follow-up</a>
<details><summary>Passages and scope</summary><p>May 2013 report covering the six months ended March 31. Table 2, page 5, item 480. Exact publication day unknown.</p></details>
</li>
<li id="source-S57">
<span class="source-meta">S57 · Anne Anderson &amp; Paul Brockman · Journal of Financial Research · Published: 2018-05-22 · Accessed: 2026-12-16</span>
<a href="https://doi.org/10.1111/jfir.12150" target="_blank" rel="noopener noreferrer">An Examination of 13F Filings</a>
<details><summary>Passages and scope</summary><p>Abstract and publication details, volume 41, pages 295 to 324. The authors examine bank holding companies and the accuracy of amendments. Their sample differs from ours.</p></details>
</li>
<li id="source-S58">
<span class="source-meta">S58 · Hutchinson Financial Advisors · SEC · Published: 2025-08-04 · Accessed: 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/2078477/000121465925011444/xslForm13F_X02/infotable.xml" target="_blank" rel="noopener noreferrer">Disney in Hutchinson’s first filing</a>
<details><summary>Passages and scope</summary><p>CUSIP 254687106. Compare the value, share count and voting authority fields.</p></details>
</li>
<li id="source-S59">
<span class="source-meta">S59 · Hutchinson Financial Advisors · SEC · Published: 2025-08-14 · Accessed: 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/2078477/000121465925012199/xslForm13F_X02/infotable.xml" target="_blank" rel="noopener noreferrer">Hutchinson’s restated Disney position</a>
<details><summary>Passages and scope</summary><p>Same quarter and security identifier. The voting authority figure is unchanged.</p></details>
</li>
<li id="source-S60">
<span class="source-meta">S60 · Discovery Capital Management · SEC · Published: 2025-08-14 · Accessed: 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/1389507/000091957425004839/xslForm13F_X02/infotable.xml" target="_blank" rel="noopener noreferrer">The put on the Russell 2000 ETF</a>
<details><summary>Passages and scope</summary><p>CUSIP 464287655, Put row. The majority implied price of $215.79 comes from the cross-filing comparison described in the article.</p></details>
</li>
<li id="source-S61">
<span class="source-meta">S61 · JPMorgan Chase · SEC · Published: 2026-05-13 · Accessed: 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/19617/000001961726000225/xslForm13F_X02/primary_doc.xml" target="_blank" rel="noopener noreferrer">JPMorgan’s restatement for March 2026</a>
<details><summary>Passages and scope</summary><p>This same-day amendment is excluded from the comparison of original filings. The SEC archive distinguishes the two submissions.</p></details>
</li>
<li id="source-S62">
<span class="source-meta">S62 · Goldman Sachs Group · SEC · Published: 2024-05-15 · Accessed: 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/886982/000076999324000259/xslForm13F_X02/primary_doc.xml" target="_blank" rel="noopener noreferrer">Goldman Sachs summary for March 2024</a>
<details><summary>Passages and scope</summary><p>The reported row count differs from the number of entries in the accompanying table.</p></details>
</li>
<li id="source-S63">
<span class="source-meta">S63 · Goldman Sachs Group · SEC · Published: 2024-05-15 · Accessed: 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/886982/000076999324000259/xslForm13F_X02/InfoTable_Updated1.xml" target="_blank" rel="noopener noreferrer">The entries in Goldman Sachs’ information table</a>
<details><summary>Passages and scope</summary><p>Counted in the XML table. The values sum to the amount on the summary page.</p></details>
</li>
<li id="source-S64">
<span class="source-meta">S64 · Cantor Fitzgerald · Published: 2025-02-18 · Accessed: 2026-12-16</span>
<a href="https://www.cantor.com/howard-lutnick-confirmed-as-41st-united-states-secretary-of-commerce-steps-down-from-his-positions-at-cantor-fitzgerald-l-p/" target="_blank" rel="noopener noreferrer">Cantor announces Howard Lutnick’s departure</a>
<details><summary>Passages and scope</summary><p>Company announcement covering the chairman and chief executive positions at Cantor Fitzgerald, L.P.</p></details>
</li>
<li id="source-S65">
<span class="source-meta">S65 · Cantor Fitzgerald · SEC · Published: 2025-02-14 · Accessed: 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/1024896/000092963825000760/xslForm13F_X02/primary_doc.xml" target="_blank" rel="noopener noreferrer">The reporting entities at year-end 2024</a>
<details><summary>Passages and scope</summary><p>The cover maps manager numbers 1, 3 and 4 to Cantor Fitzgerald &amp; Co., Cantor Fitzgerald Europe and CF Secured.</p></details>
</li>
<li id="source-S66">
<span class="source-meta">S66 · Morgan Stanley Finance · SEC · Published: 2025-02-20 · Accessed: 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/1666268/000183988225010042/ms6270_424b2-05213.htm" target="_blank" rel="noopener noreferrer">Nvidia’s closing price on the day the Senate confirmed Howard Lutnick</a>
<details><summary>Passages and scope</summary><p>The prospectus gives $139.40 for February 18, 2025, citing Bloomberg. Cantor’s share count that day is unknown.</p></details>
</li>
<li id="source-S67">
<span class="source-meta">S67 · CBS News · Isabel Vincent · Published: 2026-11-13 · Accessed: 2026-12-16</span>
<a href="https://www.cbsnews.com/news/lutnick-nvidia-ai-chips-china/" target="_blank" rel="noopener noreferrer">The story cited in footnote 2 of the letter</a>
<details><summary>Passages and scope</summary><p>Updated November 13. The paragraph on Cantor gives about $1.2 billion and links to the Financial Times. Version viewed on December 16.</p></details>
</li>
<li id="source-S68">
<span class="source-meta">S68 · John Lothian News · Published: 2025-01-29 · Accessed: 2026-12-16</span>
<a href="https://johnlothiannews.com/donald-trumps-commerce-nominee-howard-lutnick-accused-of-conflict-of-interest/" target="_blank" rel="noopener noreferrer">A January 2025 summary of the Financial Times story</a>
<details><summary>Passages and scope</summary><p>The summary already gave $1.2 billion. The full Financial Times article is behind a paywall. We could not establish the calculation.</p></details>
</li>
<li id="source-S69">
<span class="source-meta">S69 · Cantor Fitzgerald · SEC · Published: 2024-11-14 · Accessed: 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/1024896/000092963824003880/xslForm13F_X02/informationtable.xml" target="_blank" rel="noopener noreferrer">The five Nvidia rows on September 30, 2024</a>
<details><summary>Passages and scope</summary><p>Three common stock rows and two options rows. Available before the January news summary.</p></details>
</li>
<li id="source-S70">
<span class="source-meta">S70 · Cantor Fitzgerald Investment Advisors · SEC · Published: 2025-01-28 · Accessed: 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/1710477/000108514625000552/xslForm13F_X02/infotable.xml" target="_blank" rel="noopener noreferrer">Cantor Fitzgerald Investment Advisors’ separate return</a>
<details><summary>Passages and scope</summary><p>December 31, 2024, CUSIP 67066G104. File number 028-18098.</p></details>
</li>
<li id="source-S71">
<span class="source-meta">S71 · Smith Group Asset Management · SEC · Published: 2025-01-23 · Accessed: 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/1893134/000108514625000411/xslForm13F_X02/infotable.xml" target="_blank" rel="noopener noreferrer">Smith Group Asset Management’s separate return</a>
<details><summary>Passages and scope</summary><p>December 31, 2024, CUSIP 67066G104. File number 028-21401.</p></details>
</li>
<li id="source-S72">
<span class="source-meta">S72 · White House · Publication date not stated · Accessed: 2026-12-16</span>
<a href="https://www.whitehouse.gov/gallery/president-trump-attends-swearing-in-of-commerce-secretary-howard-lutnick/" target="_blank" rel="noopener noreferrer">The commerce secretary’s swearing-in</a>
<details><summary>Passages and scope</summary><p>Official captions date the ceremony to February 21, 2025. The gallery’s publication date is unclear.</p></details>
</li>
<li id="source-S73">
<span class="source-meta">S73 · Howard Lutnick · Office of Government Ethics · Published: 2025-11-05 · Accessed: 2026-12-16</span>
<a href="https://extapps2.oge.gov/201/Presiden.nsf/PAS%2BIndex/8C12E5475578E84385258D5C00345940/%24FILE/Howard-Lutnick-11.05.2025-278T.pdf" target="_blank" rel="noopener noreferrer">Howard Lutnick’s signed transaction report</a>
<details><summary>Passages and scope</summary><p>Signature date. Page 2, transaction 1 and corresponding endnote for Cantor Fitzgerald. Contract dated May 16 and sale completed October 6.</p></details>
</li>
<li id="source-S74">
<span class="source-meta">S74 · White House · David A. Warrington · Published: 2025-07-08 · Accessed: 2026-12-16</span>
<a href="https://www.whitehouse.gov/wp-content/uploads/2025/07/Howard-W.-Lutnick-Limited-Waiver-Pursuant-to-18-U.S.C.-208b1.pdf" target="_blank" rel="noopener noreferrer">Economic rights pending the Cantor sale</a>
<details><summary>Passages and scope</summary><p>July 8 memorandum, pages 1, 2 and 5. Fixed price, allocation of gains and losses at signing according to the White House, limits of the waiver.</p></details>
</li>
</ol>
