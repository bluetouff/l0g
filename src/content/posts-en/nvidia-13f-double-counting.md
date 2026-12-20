---
title: "The phantom purchase of 59 million Nvidia shares"
seoTitle: "Nvidia and the American Century 13F double count | l0g"
ogTitle: "Nvidia’s 59 million phantom shares"
description: "American Century reported fewer Nvidia shares. Financial sites showed a 98% increase. We traced the double count all the way to a stock screener."
pubDate: "2026-12-20T19:03:24+01:00"
sourceArticle: "nvidia-doublons-13f"
sourceUpdatedDate: "2026-12-20T19:03:24+01:00"
tags: ["Markets", "Nvidia", "American Century", "13F", "SEC", "Financial data", "Quantitative investing", "United States"]
draft: false
ogImage: "/illustrations/news/13f-american-century-20261220.jpg"
ogLayout: "immersive"
quickTake:
  fact: "A manager filed seven additional entries. The table meant for additions also contained the entire original portfolio."
  importance: "Trade Filings showed increases for 715 positions whose share counts fell. The double count also affected which companies passed a stock screen."
  uncertainty: "Establishing whether a fund traded on these figures would require the exact data it received and a record of the decision it made at the time."
---

How many Nvidia shares did American Century buy over the summer? A reader looking at the US investment manager’s profile on InsiderFinance would have every reason to think it nearly doubled its stake. The site shows a **98.04% increase**. We pulled the two quarterly filings to see how many shares the firm had picked up. It reported **592,628 fewer shares** than in June. [S06](#source-S06) [S01](#source-S01) [S02](#source-S02)

The explanation lies in a third file, submitted to the US Securities and Exchange Commission on November 20, 2026. American Century added seven entries, including ice cream maker Magnum and brokerage platform eToro. Nvidia was already in the first filing. Its entry in the new one was identical, down to the last share. [S03](#source-S03) [S04](#source-S04)

## An entire portfolio in a file meant for additions

[Form 13F](/en/glossary/13f/) gives investors a glimpse of how big money managers invest. Each quarter, managers covered by the rule tell the SEC which reportable securities they held on the last day of the quarter. Tracking a position looks as easy as laying two statements side by side. American Century’s Nvidia holdings went from 60,626,286 shares on June 30 to 60,033,658 on September 30. [S01](#source-S01) [S02](#source-S02) [S05](#source-S05)

Then a second statement arrives for September. Managers can replace an earlier filing or supplement it. If they check the box for new holdings, the SEC asks them to list only the additions. That tells anyone writing software to process the filings to keep the first table and append the new rows. [S05](#source-S05)

American Century checked that box. Its new table included **every one of the 2,926 entries filed on November 12**, right down to the breakdown of voting rights, along with seven more. Follow the instructions and Nvidia now counts twice. The result is 120,067,316 shares, an apparent purchase of **59,441,030 shares** since June. [S02](#source-S02) [S03](#source-S03) [S04](#source-S04)

<figure class="infographic" id="figure-01" style="width:100%;max-width:436px;margin:2.1rem auto 2.45rem;padding-bottom:.35rem">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 281" style="display:block;width:100%;height:auto" role="img" aria-labelledby="dup-1-1-title dup-1-1-desc">
<title id="dup-1-1-title">Two filings for one portfolio</title>
<desc id="dup-1-1-desc">The second filing repeats 2,926 rows and adds seven. Combining the tables gives 5,859 rows instead of 2,933.</desc>
<rect x="1" y="1" width="398" height="279" rx="14" fill="var(--color-surface)" stroke="var(--color-line-strong)" opacity="1"/>
<g font-family="var(--font-read,system-ui,sans-serif)" font-weight="400" stroke-linecap="round" stroke-linejoin="round">
<text x="17" y="26" text-anchor="start" font-size="16.3" fill="var(--color-bright)">Two filings for one portfolio</text>
<text x="17" y="47" text-anchor="start" font-size="12.7" fill="var(--color-muted)">American Century · entries at Sept. 30, 2026</text>
<path d="M22 144 V68 Q22 64 26 64 H59 L72 77 V144 Q72 148 68 148 H26 Q22 148 22 144 M59 64 V77 H72" fill="none" stroke="var(--color-muted)" stroke-width="1.1" opacity="1"/>
<path d="M29 76 h18" fill="none" stroke="var(--color-topic-blue)" stroke-width="1.7" opacity="1"/>
<path d="M29 86 h12 M54 86 h10" fill="none" stroke="var(--color-muted)" stroke-width="1.25" opacity="0.65"/>
<path d="M29 94 h15 M54 94 h10" fill="none" stroke="var(--color-muted)" stroke-width="1.25" opacity="0.65"/>
<path d="M29 102 h18 M54 102 h10" fill="none" stroke="var(--color-topic-blue)" stroke-width="1.25" opacity="1"/>
<path d="M29 110 h12 M54 110 h10" fill="none" stroke="var(--color-muted)" stroke-width="1.25" opacity="0.65"/>
<path d="M29 118 h15 M54 118 h10" fill="none" stroke="var(--color-muted)" stroke-width="1.25" opacity="0.65"/>
<path d="M29 126 h18 M54 126 h10" fill="none" stroke="var(--color-muted)" stroke-width="1.25" opacity="0.65"/>
<path d="M218 144 V68 Q218 64 222 64 H255 L268 77 V144 Q268 148 264 148 H222 Q218 148 218 144 M255 64 V77 H268" fill="none" stroke="var(--color-muted)" stroke-width="1.1" opacity="1"/>
<path d="M225 76 h18" fill="none" stroke="var(--color-topic-blue)" stroke-width="1.7" opacity="1"/>
<path d="M225 86 h12 M250 86 h10" fill="none" stroke="var(--color-muted)" stroke-width="1.25" opacity="0.65"/>
<path d="M225 94 h15 M250 94 h10" fill="none" stroke="var(--color-muted)" stroke-width="1.25" opacity="0.65"/>
<path d="M225 102 h18 M250 102 h10" fill="none" stroke="var(--color-topic-blue)" stroke-width="1.25" opacity="1"/>
<path d="M225 110 h12 M250 110 h10" fill="none" stroke="var(--color-muted)" stroke-width="1.25" opacity="0.65"/>
<path d="M225 118 h15 M250 118 h10" fill="none" stroke="var(--color-muted)" stroke-width="1.25" opacity="0.65"/>
<path d="M225 126 h18 M250 126 h10" fill="none" stroke="var(--color-muted)" stroke-width="1.25" opacity="0.65"/>
<path d="M225 137 h19 M250 137 h10" fill="none" stroke="var(--color-signal)" stroke-width="2.1" opacity="1"/>
<path d="M76 102 H214" fill="none" stroke="var(--color-topic-blue)" stroke-width="1.1" opacity="0.95" stroke-dasharray="3 4"/>
<circle cx="76" cy="102" r="2.4" fill="var(--color-topic-blue)" stroke="var(--color-topic-blue)" stroke-width="1.5"/>
<circle cx="214" cy="102" r="2.4" fill="var(--color-topic-blue)" stroke="var(--color-topic-blue)" stroke-width="1.5"/>
<text x="145" y="84" text-anchor="middle" font-size="12.6" fill="var(--color-topic-blue)">Identical rows</text>
<text x="145" y="122" text-anchor="middle" font-size="15" fill="var(--color-bright)">2,926</text>
<text x="283" y="81" text-anchor="start" font-size="12.5" fill="var(--color-bright)">Filed as additions</text>
<text x="283" y="102" text-anchor="start" font-size="14.4" fill="var(--color-signal)">7 more rows</text>
<path d="M272 137 H279 Q286 137 286 130 V115" fill="none" stroke="var(--color-signal)" stroke-width="1.1" opacity="1"/>
<text x="46" y="166" text-anchor="middle" font-size="12.4" fill="var(--color-muted)">Nov. 12</text>
<text x="243" y="166" text-anchor="middle" font-size="12.4" fill="var(--color-muted)">Nov. 20</text>
<path d="M17 180 H383" fill="none" stroke="var(--color-line-strong)" stroke-width="1" opacity="1"/>
<text x="17" y="204" text-anchor="start" font-size="13.2" fill="var(--color-bright)">Counted once</text>
<text x="382" y="204" text-anchor="end" font-size="15" fill="var(--color-bright)">2,933</text>
<rect x="17" y="213" width="147" height="6" rx="2" fill="var(--color-topic-blue)" stroke="var(--color-topic-blue)" opacity="1"/>
<rect x="166" y="213" width="2" height="6" rx="1" fill="var(--color-signal)" stroke="var(--color-signal)" opacity="1"/>
<text x="17" y="245" text-anchor="start" font-size="13.2" fill="var(--color-bright)">Both tables added together</text>
<text x="382" y="245" text-anchor="end" font-size="15" fill="var(--color-accent)">5,859</text>
<rect x="17" y="254" width="147" height="6" rx="2" fill="var(--color-topic-blue)" stroke="var(--color-topic-blue)" opacity="1"/>
<rect x="166" y="254" width="147" height="6" rx="2" fill="var(--color-accent)" stroke="var(--color-accent)" opacity="1"/>
<rect x="315" y="254" width="2" height="6" rx="1" fill="var(--color-signal)" stroke="var(--color-signal)" opacity="1"/>
</g>
</svg>
<figcaption>The green mark highlights the seven new entries, enlarged for visibility. Trade Filings reports the lower bar’s total. <a href="#source-S02">S02</a> · <a href="#source-S04">S04</a> · <a href="#source-S08">S08</a></figcaption>
</figure>

We found the same total at [Tickerix](#source-S09) and [InsiderFinance](#source-S06). Trade Filings, a site that serves investors and software developers, let us go a step further. We requested the file a program receives when it asks for changes in American Century’s holdings. The Nvidia entry says *INCREASED* and gives the same 59,441,030 additional shares. [S07](#source-S07)

There’s a good reason the discrepancy is easy to miss. Nvidia accounts for just under 6% of the reported portfolio. Double the value of the stake and nearly everything else with it, and its weight barely moves. An investor looking at the allocation sees a familiar portfolio. Sort the stocks by shares added, though, and the manager looks like it went on a spectacular Nvidia buying spree. [S02](#source-S02) [S04](#source-S04) [S08](#source-S08) [S09](#source-S09)

## A $38 clue

We wanted to reproduce the portfolio total to the dollar. A tiny discrepancy gave us a way to distinguish between two calculations that would look identical on a screen displaying rounded figures. The amendment’s summary lists $229,213,319,689. Adding its rows gives an extra $38. We don’t know where that difference came from. [S03](#source-S03) [S04](#source-S04)

Adding every row in both tables gives **$458,149,885,498**. Trade Filings returns exactly that figure, including the extra $38. The row count matches too. This is the value the service assigns to the reported positions. How much the manager actually spent buying securities during the quarter is a different question. A quarter-end snapshot gives no trade-by-trade account. [S02](#source-S02) [S04](#source-S04) [S08](#source-S08)

How many other stocks had gone the way of Nvidia in just this one portfolio? For **715 securities**, Trade Filings shows an increase where the reported share count fell. In every case, both the September quantity and the dollar value in the data feed are exactly twice the figures in the filing. [S01](#source-S01) [S02](#source-S02) [S04](#source-S04) [S07](#source-S07) [S10](#source-S10) [S29](#source-S29)

That raised a harder question. Could a single repeated entry at one manager change the picture for an entire stock?

## One manager tips the balance at Repay

On the Repay Holdings page, Trade Filings shows the institutions it tracks collectively holding more shares than in June. The site labels the trend *Rising*. American Century seems to bear that out. It reported 7,027,197 shares in September, up from 6,121,018 in June. This time the position really did grow. [S11](#source-S11) [S01](#source-S01) [S04](#source-S04)

To see how much American Century contributed to that growth, we asked the service for its list of holders. Among the 110 names in September, American Century appears with **14,054,394 shares**. Drill down and there are two identical entries. Both cite the same SEC filing. We opened it again. It contains a single Repay entry. [S12](#source-S12) [S10](#source-S10) [S04](#source-S04)

Adding up the June and September lists separately gave us the same increase as the site, 5,751,158 shares. We left every other figure untouched and removed the second copy of American Century’s entry. **The group now held 1,276,039 fewer shares than in June.** The manager had increased its stake even as the group as a whole had cut back. [S12](#source-S12) [S13](#source-S13) [S14](#source-S14)

<figure class="infographic" id="figure-02" style="width:100%;max-width:436px;margin:2.1rem auto 2.45rem;padding-bottom:.35rem">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 284" style="display:block;width:100%;height:auto" role="img" aria-labelledby="dup-1-2-title dup-1-2-desc">
<title id="dup-1-2-title">How one row changes the total</title>
<desc id="dup-1-2-desc">Holdings go from 48.05 million to 53.80 million, or to 46.77 million when counted once.</desc>
<rect x="1" y="1" width="398" height="282" rx="14" fill="var(--color-surface)" stroke="var(--color-line-strong)" opacity="1"/>
<g font-family="var(--font-read,system-ui,sans-serif)" font-weight="400" stroke-linecap="round" stroke-linejoin="round">
<text x="17" y="26" text-anchor="start" font-size="16.3" fill="var(--color-bright)">How one row changes the total</text>
<text x="17" y="47" text-anchor="start" font-size="12.7" fill="var(--color-muted)">Repay · shares held from June to September 2026</text>
<text x="36" y="210" text-anchor="end" font-size="12.5" fill="var(--color-muted)">46</text>
<path d="M44 206 H273" fill="none" stroke="var(--color-line-strong)" stroke-width="0.75" opacity="0.77" stroke-dasharray="2 4"/>
<text x="36" y="178" text-anchor="end" font-size="12.5" fill="var(--color-muted)">48</text>
<path d="M44 174 H273" fill="none" stroke="var(--color-line-strong)" stroke-width="0.75" opacity="0.77" stroke-dasharray="2 4"/>
<text x="36" y="146" text-anchor="end" font-size="12.5" fill="var(--color-muted)">50</text>
<path d="M44 142 H273" fill="none" stroke="var(--color-line-strong)" stroke-width="0.75" opacity="0.77" stroke-dasharray="2 4"/>
<text x="36" y="114" text-anchor="end" font-size="12.5" fill="var(--color-muted)">52</text>
<path d="M44 110 H273" fill="none" stroke="var(--color-line-strong)" stroke-width="0.75" opacity="0.77" stroke-dasharray="2 4"/>
<text x="36" y="82" text-anchor="end" font-size="12.5" fill="var(--color-muted)">54</text>
<path d="M44 78 H273" fill="none" stroke="var(--color-line-strong)" stroke-width="0.75" opacity="0.77" stroke-dasharray="2 4"/>
<text x="16" y="69" text-anchor="start" font-size="12.1" fill="var(--color-muted)">Millions</text>
<path d="M75 173.24 L265 81.23" fill="none" stroke="var(--color-signal)" stroke-width="2" opacity="1"/>
<path d="M75 173.24 L265 193.66" fill="none" stroke="var(--color-accent)" stroke-width="2" opacity="1" stroke-dasharray="5 4"/>
<circle cx="75" cy="173.24" r="4" fill="var(--color-surface)" stroke="var(--color-bright)" stroke-width="1.5"/>
<circle cx="265" cy="81.23" r="4" fill="var(--color-signal)" stroke="var(--color-signal)" stroke-width="1.5"/>
<circle cx="265" cy="193.66" r="4" fill="var(--color-surface)" stroke="var(--color-accent)" stroke-width="1.5"/>
<text x="75" y="155" text-anchor="middle" font-size="14" fill="var(--color-bright)">48.05</text>
<path d="M276 81.23 h6 M279 81.23 V193.66 M276 193.66 h6" fill="none" stroke="var(--color-muted)" stroke-width="1" opacity="1"/>
<text x="292" y="76" text-anchor="start" font-size="15.2" fill="var(--color-signal)">53.80</text>
<text x="292" y="94" text-anchor="start" font-size="12.2" fill="var(--color-muted)">Reported</text>
<text x="292" y="133" text-anchor="start" font-size="12.3" fill="var(--color-muted)">Gap</text>
<text x="292" y="151" text-anchor="start" font-size="14" fill="var(--color-bright)">7.03 M</text>
<text x="292" y="193" text-anchor="start" font-size="15.2" fill="var(--color-accent)">46.77</text>
<text x="292" y="211" text-anchor="start" font-size="12.1" fill="var(--color-muted)">Counted once</text>
<text x="75" y="228" text-anchor="middle" font-size="12.3" fill="var(--color-muted)">June 30</text>
<text x="241" y="228" text-anchor="middle" font-size="12.3" fill="var(--color-muted)">Sept. 30</text>
<path d="M17 239 H383" fill="none" stroke="var(--color-line-strong)" stroke-width="1" opacity="1"/>
<text x="17" y="265" text-anchor="start" font-size="13" fill="var(--color-bright)">Change</text>
<text x="125" y="265" text-anchor="start" font-size="14" fill="var(--color-signal)">+5,751,158</text>
<path d="M216 260 H241 l-5 -4 M241 260 l-5 4" fill="none" stroke="var(--color-muted)" stroke-width="1.25" opacity="1"/>
<text x="381" y="265" text-anchor="end" font-size="14" fill="var(--color-accent)">−1,276,039</text>
</g>
</svg>
<figcaption>Holdings among managers tracked by Trade Filings. The dashed line shows our simulation. Lines connect two quarter-end observations. <a href="#source-S12">S12</a> · <a href="#source-S13">S13</a> · <a href="#source-S14">S14</a></figcaption>
</figure>

Trade Filings publishes the formula behind its label. It looks at changes in holder and share counts and the balance between new positions and exits. Repay had lost a net five holders. The apparent growth in shares alone was enough to push the result into positive territory. We reproduced the site’s *Rising* label. Count the entry once and the same formula yields *Falling*. We got the same reversal for OneWater Marine. [S15](#source-S15) [S16](#source-S16) [S17](#source-S17)

We then tried a search an investor might run to draw up a shortlist. We asked the [public stock screener](#source-S18) for companies with at least 50 tracked holders, a net loss of no more than five holders and at least one quarter of growth in aggregate shares held.

**Repay and OneWater both made the list.** Count American Century’s holdings once and both would drop out. By this point the double count was shaping which companies an investor would see. The [indicator](#source-S15) describes past changes in ownership. It makes no prediction about future returns.

## How a sale shows up three months later

An error can surface again the following quarter even when the new share count is right. Consider Assenagon’s Apple stake. The investment manager reported 15,411,716 shares in both filings for the end of June. By September 30, the figure was 19,313,956. Its position had grown by nearly four million shares. [S22](#source-S22) [S23](#source-S23) [S24](#source-S24)

Tickerix shows a cut of **11,509,476 shares**. Trade Filings supplies the missing piece of arithmetic. The September number is correct. The June figure it uses as a starting point is twice the reported holding. Checking the latest filing alone would leave a reader none the wiser. [S25](#source-S25) [S26](#source-S26)

Anyone testing an investment strategy against historical records faces a similar problem. In a [teaching example from QuantConnect](#source-S27), an algorithm buys Apple when investment manager Parnassus reports more shares and sells its position otherwise. The code explicitly selects original filings. Applied to American Century, that safeguard would sidestep the duplicate and miss all seven additions. The outcome of a backtest can depend on which copy of a portfolio reached the program.

## Ten years of amendments

When we investigated [Cantor Fitzgerald’s filings](/en/analysis/13f-errors-model-portfolios/), Tom Pickel, founder of [The 13F](#source-S28), and FilingExplorer explained how they had recognized a near-complete copy of the firm’s portfolio. We wanted to know how often data providers had to choose between the box a manager checked and the document it supplied. [S19](#source-S19)

For the most recent eight quarters, we verified **49 cases involving 41 filers** against the original documents. We then extended the search to 40 quarters from December 2016 through September 2026. We found examples in every quarter. In all, 243 first amendments carried over every original row and added new ones. Two straddle a change in the SEC’s reporting units. Setting them aside leaves 241 cases. [S19](#source-S19) [S20](#source-S20)

<figure class="infographic" id="figure-03" style="width:100%;max-width:436px;margin:2.1rem auto 2.45rem;padding-bottom:.35rem">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 267" style="display:block;width:100%;height:auto" role="img" aria-labelledby="dup-1-3-title dup-1-3-desc">
<title id="dup-1-3-title">Full repeats in every quarter</title>
<desc id="dup-1-3-desc">Across 40 quarters, 243 filings repeat all rows. The last eight quarters account for 49.</desc>
<rect x="1" y="1" width="398" height="265" rx="14" fill="var(--color-surface)" stroke="var(--color-line-strong)" opacity="1"/>
<g font-family="var(--font-read,system-ui,sans-serif)" font-weight="400" stroke-linecap="round" stroke-linejoin="round">
<text x="17" y="26" text-anchor="start" font-size="16.3" fill="var(--color-bright)">Full repeats in every quarter</text>
<text x="17" y="47" text-anchor="start" font-size="12.7" fill="var(--color-muted)">Number of filers · Q4 2016 to Q3 2026</text>
<text x="32" y="197" text-anchor="end" font-size="12" fill="var(--color-muted)">0</text>
<path d="M39 193 H384" fill="none" stroke="var(--color-line-strong)" stroke-width="0.8" opacity="1"/>
<text x="32" y="161" text-anchor="end" font-size="12" fill="var(--color-muted)">4</text>
<path d="M39 157 H384" fill="none" stroke="var(--color-line-strong)" stroke-width="0.8" opacity="1"/>
<text x="32" y="125" text-anchor="end" font-size="12" fill="var(--color-muted)">8</text>
<path d="M39 121 H384" fill="none" stroke="var(--color-line-strong)" stroke-width="0.8" opacity="1"/>
<text x="32" y="89" text-anchor="end" font-size="12" fill="var(--color-muted)">12</text>
<path d="M39 85 H384" fill="none" stroke="var(--color-line-strong)" stroke-width="0.8" opacity="1"/>
<rect x="42.0" y="121" width="4.7" height="72" rx="1.6" fill="var(--color-topic-blue)" stroke="var(--color-topic-blue)" opacity="0.95"/>
<text x="44.0" y="212" text-anchor="middle" font-size="12.2" fill="var(--color-muted)">2016</text>
<rect x="50.6" y="157" width="4.7" height="36" rx="1.6" fill="var(--color-topic-blue)" stroke="var(--color-topic-blue)" opacity="0.95"/>
<rect x="59.2" y="139" width="4.7" height="54" rx="1.6" fill="var(--color-topic-blue)" stroke="var(--color-topic-blue)" opacity="0.95"/>
<rect x="67.8" y="112" width="4.7" height="81" rx="1.6" fill="var(--color-topic-blue)" stroke="var(--color-topic-blue)" opacity="0.95"/>
<rect x="76.4" y="139" width="4.7" height="54" rx="1.6" fill="var(--color-topic-blue)" stroke="var(--color-topic-blue)" opacity="0.95"/>
<rect x="85.0" y="157" width="4.7" height="36" rx="1.6" fill="var(--color-topic-blue)" stroke="var(--color-topic-blue)" opacity="0.95"/>
<rect x="93.6" y="112" width="4.7" height="81" rx="1.6" fill="var(--color-topic-blue)" stroke="var(--color-topic-blue)" opacity="0.95"/>
<rect x="102.2" y="103" width="4.7" height="90" rx="1.6" fill="var(--color-topic-blue)" stroke="var(--color-topic-blue)" opacity="0.95"/>
<rect x="110.8" y="121" width="4.7" height="72" rx="1.6" fill="var(--color-topic-blue)" stroke="var(--color-topic-blue)" opacity="0.95"/>
<text x="112.8" y="212" text-anchor="middle" font-size="12.2" fill="var(--color-muted)">2018</text>
<rect x="119.4" y="139" width="4.7" height="54" rx="1.6" fill="var(--color-topic-blue)" stroke="var(--color-topic-blue)" opacity="0.95"/>
<rect x="128.0" y="139" width="4.7" height="54" rx="1.6" fill="var(--color-topic-blue)" stroke="var(--color-topic-blue)" opacity="0.95"/>
<rect x="136.6" y="166" width="4.7" height="27" rx="1.6" fill="var(--color-topic-blue)" stroke="var(--color-topic-blue)" opacity="0.95"/>
<rect x="145.2" y="148" width="4.7" height="45" rx="1.6" fill="var(--color-topic-blue)" stroke="var(--color-topic-blue)" opacity="0.95"/>
<rect x="153.8" y="130" width="4.7" height="63" rx="1.6" fill="var(--color-topic-blue)" stroke="var(--color-topic-blue)" opacity="0.95"/>
<rect x="162.4" y="139" width="4.7" height="54" rx="1.6" fill="var(--color-topic-blue)" stroke="var(--color-topic-blue)" opacity="0.95"/>
<rect x="171.0" y="175" width="4.7" height="18" rx="1.6" fill="var(--color-topic-blue)" stroke="var(--color-topic-blue)" opacity="0.95"/>
<rect x="179.6" y="139" width="4.7" height="54" rx="1.6" fill="var(--color-topic-blue)" stroke="var(--color-topic-blue)" opacity="0.95"/>
<text x="181.6" y="212" text-anchor="middle" font-size="12.2" fill="var(--color-muted)">2020</text>
<rect x="188.2" y="121" width="4.7" height="72" rx="1.6" fill="var(--color-topic-blue)" stroke="var(--color-topic-blue)" opacity="0.95"/>
<rect x="196.8" y="166" width="4.7" height="27" rx="1.6" fill="var(--color-topic-blue)" stroke="var(--color-topic-blue)" opacity="0.95"/>
<rect x="205.4" y="166" width="4.7" height="27" rx="1.6" fill="var(--color-topic-blue)" stroke="var(--color-topic-blue)" opacity="0.95"/>
<rect x="214.0" y="94" width="4.7" height="99" rx="1.6" fill="var(--color-topic-blue)" stroke="var(--color-topic-blue)" opacity="0.95"/>
<rect x="222.6" y="148" width="4.7" height="45" rx="1.6" fill="var(--color-topic-blue)" stroke="var(--color-topic-blue)" opacity="0.95"/>
<rect x="231.2" y="148" width="4.7" height="45" rx="1.6" fill="var(--color-topic-blue)" stroke="var(--color-topic-blue)" opacity="0.95"/>
<rect x="239.8" y="184" width="4.7" height="9" rx="1.6" fill="var(--color-topic-blue)" stroke="var(--color-topic-blue)" opacity="0.95"/>
<rect x="248.4" y="157" width="4.7" height="36" rx="1.6" fill="var(--color-topic-blue)" stroke="var(--color-topic-blue)" opacity="0.95"/>
<text x="250.4" y="212" text-anchor="middle" font-size="12.2" fill="var(--color-muted)">2022</text>
<rect x="257.0" y="139" width="4.7" height="54" rx="1.6" fill="var(--color-topic-blue)" stroke="var(--color-topic-blue)" opacity="0.95"/>
<rect x="265.6" y="157" width="4.7" height="36" rx="1.6" fill="var(--color-topic-blue)" stroke="var(--color-topic-blue)" opacity="0.95"/>
<rect x="274.2" y="121" width="4.7" height="72" rx="1.6" fill="var(--color-topic-blue)" stroke="var(--color-topic-blue)" opacity="0.95"/>
<rect x="282.8" y="85" width="4.7" height="108" rx="1.6" fill="var(--color-topic-blue)" stroke="var(--color-topic-blue)" opacity="0.95"/>
<rect x="291.4" y="139" width="4.7" height="54" rx="1.6" fill="var(--color-topic-blue)" stroke="var(--color-topic-blue)" opacity="0.95"/>
<rect x="300.0" y="130" width="4.7" height="63" rx="1.6" fill="var(--color-topic-blue)" stroke="var(--color-topic-blue)" opacity="0.95"/>
<rect x="308.6" y="139" width="4.7" height="54" rx="1.6" fill="var(--color-topic-blue)" stroke="var(--color-topic-blue)" opacity="0.95"/>
<rect x="317.2" y="130" width="4.7" height="63" rx="1.6" fill="var(--color-signal)" stroke="var(--color-signal)" opacity="0.95"/>
<text x="319.2" y="212" text-anchor="middle" font-size="12.2" fill="var(--color-muted)">2024</text>
<rect x="325.8" y="166" width="4.7" height="27" rx="1.6" fill="var(--color-signal)" stroke="var(--color-signal)" opacity="0.95"/>
<rect x="334.4" y="130" width="4.7" height="63" rx="1.6" fill="var(--color-signal)" stroke="var(--color-signal)" opacity="0.95"/>
<rect x="343.0" y="139" width="4.7" height="54" rx="1.6" fill="var(--color-signal)" stroke="var(--color-signal)" opacity="0.95"/>
<rect x="351.6" y="121" width="4.7" height="72" rx="1.6" fill="var(--color-signal)" stroke="var(--color-signal)" opacity="0.95"/>
<rect x="360.2" y="148" width="4.7" height="45" rx="1.6" fill="var(--color-signal)" stroke="var(--color-signal)" opacity="0.95"/>
<rect x="368.8" y="94" width="4.7" height="99" rx="1.6" fill="var(--color-signal)" stroke="var(--color-signal)" opacity="0.95"/>
<rect x="377.4" y="175" width="4.7" height="18" rx="1.6" fill="var(--color-signal)" stroke="var(--color-signal)" opacity="0.95"/>
<text x="382" y="212" text-anchor="end" font-size="12.2" fill="var(--color-muted)">2026</text>
<path d="M317 75 v-6 H382 v6" fill="none" stroke="var(--color-signal)" stroke-width="1.15" opacity="1"/>
<text x="349" y="63" text-anchor="middle" font-size="12" fill="var(--color-signal)">49 cases</text>
<path d="M17 225 H383" fill="none" stroke="var(--color-line-strong)" stroke-width="1" opacity="1"/>
<text x="17" y="250" text-anchor="start" font-size="14" fill="var(--color-bright)">243 full repeats</text>
<text x="383" y="250" text-anchor="end" font-size="12.7" fill="var(--color-muted)">184 distinct filers</text>
</g>
</svg>
<figcaption>One bar per reporting date. The last eight are green. Includes filings in SEC releases through November 30, 2026. <a href="#source-S19">S19</a> · <a href="#source-S20">S20</a></figcaption>
</figure>

What readers see depends on how each filing is handled. In nine of the recent cases, we could check both an individual security and the entire portfolio on Trade Filings. Four totals matched the sum of both tables, including American Century and Assenagon. For Cantor, the same service counts Nvidia just once. And [The 13F](#source-S28) shows American Century holding 7,027,197 shares of Repay. [S08](#source-S08) [S30](#source-S30)

Why do some managers’ holdings still count twice when the same provider avoids the problem elsewhere? All five cases where we found a single portfolio total carry revision timestamps for November 30 or December 1. None of the other four do. **Which figures changed in those revisions?** The public record gives a time, but the earlier version is missing. [S08](#source-S08) [S30](#source-S30) [S31](#source-S31)

In 2010, the SEC’s inspector general recommended automated checks for obvious errors. Today the agency cautions users that it cannot guarantee the accuracy of its archives. One question remains for [EDGAR](/en/glossary/edgar/), its filing system. When a manager files seven additions along with all 2,926 entries already on record, does the system flag the overlap before accepting the file? [S21](#source-S21) [S19](#source-S19) [S03](#source-S03) [S04](#source-S04)

An investor trying to check a trade made this fall can find a date and a reference number for every version filed with the SEC. The missing record is the equivalent on the data provider’s side. Tomorrow, Repay’s page might show the right figure. How would that investor recover the list of stocks the software turned up the day before?

## Methods and limitations

Our evidence reaches the stock screen. We chose the parameters and found both stocks in the response. Establishing that a fund traded on this information would require its dated inputs, the output of its own model and an execution record. We have none of those records.

Our [guide to reading 13Fs](/en/guides/how-to-analyze-sec-13f-filings/) explains how to separate shares from options. Our [analysis of Thiel Macro](/en/analysis/thiel-13flow-power-stocks-semiconductors/) illustrates why both the reporting and the filing dates matter.

<details class="filing-method"><summary>Reproducing the 715 reversals</summary><p>We matched SH entries excluding options by <a href="/en/glossary/cusip/">CUSIP</a>, a security identifier. For American Century, 2,746 unique rows kept the same identifier, issuer and class from June to September and appeared unchanged in the amendment. In 724 cases the June quantity fell between the September quantity and twice that amount. We excluded two flagged splits and seven inexact matches. For the remaining 715, we checked the displayed direction, share counts, difference and both dollar values. All matched. The September detail stops at 5,000 rows. The separate changes file returns 3,026 records. We compared reported quantities, without reconstructing trades or every corporate action. <a href="#source-S01">S01</a> <a href="#source-S02">S02</a> <a href="#source-S04">S04</a> <a href="#source-S07">S07</a> <a href="#source-S10">S10</a> <a href="#source-S29">S29</a></p></details>

<details class="filing-method"><summary>Recalculating both labels after removing one row</summary><p>For each stock we summed the June and September holder lists and matched managers by SEC identifier. Repay went from 115 to 110 holders, with 13 entries and 18 exits. The count rose from 48,047,235 to 53,798,393 shares. Removing 7,027,197 leaves 46,771,196. OneWater went from 83 to 78 holders, with five entries and ten exits. Its 10,717,139 shares in June became 12,518,707 in September, or 10,523,057 after subtracting 1,995,650. <a href="#source-S12">S12</a> <a href="#source-S13">S13</a> <a href="#source-S14">S14</a> <a href="#source-S17">S17</a></p><p>Relative changes in holders and shares each carry 40% weight after capping at ±30%. Net entries divided by ending holders carry 20%, capped at ±20%. The thresholds are +2% and −2%. Our calculations move from +2.14% to −3.71% for Repay and from +3.03% to −4.42% for OneWater. We selected these examples after screening 5,000 securities to illustrate reversals. They give no estimate of prevalence. <a href="#source-S15">S15</a> <a href="#source-S18">S18</a></p></details>

<details class="filing-method"><summary>Ten-year coverage and exclusions</summary><p>Across 41 SEC releases we examined 271,586 forms 13F-HR and 13F-HR/A for 40 quarter ends from December 31, 2016 to September 30, 2026. For each filer and reporting date we required a single nonempty original and a single amendment numbered 1 marked NEW HOLDINGS filed on a later day. Of 2,155 pairs with row counts, 653 reported a larger second table. We excluded 30 whose counts disagreed with the summary. Of the 623 remaining pairs, 181 had no rows in common and 199 had a partial overlap. We found 243 full repeats across 184 filers. Recent quarters have less time for late filings. <a href="#source-S19">S19</a></p><p>We preserved multiplicity within each table. For 150 of the 243 pairs we compared every SEC table field except the two technical identifiers. For the other 93 we matched XML leaf tags and values ignoring field order and surrounding whitespace. All 49 recent cases passed both tests. AWH Capital and Sanders Capital have filings straddling January 3, 2023, when reporting switched from thousands of dollars to dollars. Identical numbers may then represent different values. <a href="#source-S20">S20</a></p></details>

<details class="filing-method"><summary>The 49 EDGAR cases, repeated rows and additions</summary><p>The 49 recent cases cover 41 filers. Three subsequent filings are included. Each link opens an original EDGAR document. Counts refer to entries, including options, and measure repeated rows. <a href="#source-S19">S19</a></p><p><strong>2024-12-31</strong><br/>ACORN CAPITAL ADVISORS, LLC · 20 + 1 · <a href="https://www.sec.gov/Archives/edgar/data/2054410/000163658725000009/0001636587-25-000009.txt" target="_blank" rel="noopener noreferrer">2025-02-14</a> / <a href="https://www.sec.gov/Archives/edgar/data/2054410/000163658725000016/0001636587-25-000016.txt" target="_blank" rel="noopener noreferrer">2025-05-07</a> / <a href="https://www.sec.gov/Archives/edgar/data/2054410/000163658725000020/0001636587-25-000020.txt" target="_blank" rel="noopener noreferrer">2025-05-19</a><br/>Atlanta Consulting Group Advisors, LLC · 123 + 6 · <a href="https://www.sec.gov/Archives/edgar/data/2019038/000142050625000248/0001420506-25-000248.txt" target="_blank" rel="noopener noreferrer">2025-02-10</a> / <a href="https://www.sec.gov/Archives/edgar/data/2019038/000142050625001324/0001420506-25-001324.txt" target="_blank" rel="noopener noreferrer">2025-05-16</a><br/>BROOKFIELD Corp /ON/ · 114 + 1 · <a href="https://www.sec.gov/Archives/edgar/data/1001085/000095012325002670/0000950123-25-002670.txt" target="_blank" rel="noopener noreferrer">2025-02-14</a> / <a href="https://www.sec.gov/Archives/edgar/data/1001085/000095012325005989/0000950123-25-005989.txt" target="_blank" rel="noopener noreferrer">2025-06-10</a><br/>Miramar Fiduciary Corp · 4 + 1 · <a href="https://www.sec.gov/Archives/edgar/data/1587301/000157391325000003/0001573913-25-000003.txt" target="_blank" rel="noopener noreferrer">2025-02-13</a> / <a href="https://www.sec.gov/Archives/edgar/data/1587301/000158730125000004/0001587301-25-000004.txt" target="_blank" rel="noopener noreferrer">2025-05-14</a><br/>Regent Peak Wealth Advisors LLC · 178 + 2 · <a href="https://www.sec.gov/Archives/edgar/data/1803329/000180332925000002/0001803329-25-000002.txt" target="_blank" rel="noopener noreferrer">2025-01-07</a> / <a href="https://www.sec.gov/Archives/edgar/data/1803329/000180332925000004/0001803329-25-000004.txt" target="_blank" rel="noopener noreferrer">2025-01-16</a><br/>TORNO CAPITAL, LLC · 135 + 7 · <a href="https://www.sec.gov/Archives/edgar/data/1974312/000197431225000002/0001974312-25-000002.txt" target="_blank" rel="noopener noreferrer">2025-02-14</a> / <a href="https://www.sec.gov/Archives/edgar/data/1974312/000197431225000007/0001974312-25-000007.txt" target="_blank" rel="noopener noreferrer">2025-05-14</a><br/>a16z Perennial Management, L.P. · 46 + 5 · <a href="https://www.sec.gov/Archives/edgar/data/2009275/000200927525000002/0002009275-25-000002.txt" target="_blank" rel="noopener noreferrer">2025-01-28</a> / <a href="https://www.sec.gov/Archives/edgar/data/2009275/000200927525000003/0002009275-25-000003.txt" target="_blank" rel="noopener noreferrer">2025-02-06</a></p><p><strong>2025-03-31</strong><br/>Brookfield Corp /ON/ · 98 + 1 · <a href="https://www.sec.gov/Archives/edgar/data/1001085/000095012325005356/0000950123-25-005356.txt" target="_blank" rel="noopener noreferrer">2025-05-15</a> / <a href="https://www.sec.gov/Archives/edgar/data/1001085/000095012325005991/0000950123-25-005991.txt" target="_blank" rel="noopener noreferrer">2025-06-10</a> / <a href="https://www.sec.gov/Archives/edgar/data/1001085/000095012325008437/0000950123-25-008437.txt" target="_blank" rel="noopener noreferrer">2025-08-14</a><br/>CFC Planning Co LLC · 73 + 8 · <a href="https://www.sec.gov/Archives/edgar/data/1854428/000108514625002492/0001085146-25-002492.txt" target="_blank" rel="noopener noreferrer">2025-04-30</a> / <a href="https://www.sec.gov/Archives/edgar/data/1854428/000108514625005755/0001085146-25-005755.txt" target="_blank" rel="noopener noreferrer">2025-09-23</a><br/>Headwater Capital Co Ltd · 9 + 1 · <a href="https://www.sec.gov/Archives/edgar/data/2036346/000203634625000004/0002036346-25-000004.txt" target="_blank" rel="noopener noreferrer">2025-05-09</a> / <a href="https://www.sec.gov/Archives/edgar/data/2036346/000203634625000005/0002036346-25-000005.txt" target="_blank" rel="noopener noreferrer">2025-05-22</a></p><p><strong>2025-06-30</strong><br/>Migdal Insurance &amp; Financial Holdings Ltd. · 356 + 1 · <a href="https://www.sec.gov/Archives/edgar/data/1415912/000117891325002578/0001178913-25-002578.txt" target="_blank" rel="noopener noreferrer">2025-08-04</a> / <a href="https://www.sec.gov/Archives/edgar/data/1415912/000117891325003311/0001178913-25-003311.txt" target="_blank" rel="noopener noreferrer">2025-09-15</a><br/>NewGen Asset Management Ltd · 24 + 1 · <a href="https://www.sec.gov/Archives/edgar/data/1845012/000184501225000004/0001845012-25-000004.txt" target="_blank" rel="noopener noreferrer">2025-08-19</a> / <a href="https://www.sec.gov/Archives/edgar/data/1845012/000184501225000005/0001845012-25-000005.txt" target="_blank" rel="noopener noreferrer">2025-08-25</a><br/>OLD POINT TRUST &amp; FINANCIAL SERVICES N A · 128 + 229 · <a href="https://www.sec.gov/Archives/edgar/data/1102256/000110225625000004/0001102256-25-000004.txt" target="_blank" rel="noopener noreferrer">2025-07-18</a> / <a href="https://www.sec.gov/Archives/edgar/data/1102256/000110225625000007/0001102256-25-000007.txt" target="_blank" rel="noopener noreferrer">2025-07-30</a><br/>RAMSEY QUANTITATIVE SYSTEMS · 2 + 7 · <a href="https://www.sec.gov/Archives/edgar/data/1132897/000113289725000006/0001132897-25-000006.txt" target="_blank" rel="noopener noreferrer">2025-07-28</a> / <a href="https://www.sec.gov/Archives/edgar/data/1132897/000113289725000007/0001132897-25-000007.txt" target="_blank" rel="noopener noreferrer">2025-08-15</a><br/>REGENTS OF THE UNIVERSITY OF CALIFORNIA · 5 + 1 · <a href="https://www.sec.gov/Archives/edgar/data/315054/000114036125030605/0001140361-25-030605.txt" target="_blank" rel="noopener noreferrer">2025-08-12</a> / <a href="https://www.sec.gov/Archives/edgar/data/315054/000114036126023135/0001140361-26-023135.txt" target="_blank" rel="noopener noreferrer">2026-05-28</a><br/>TORNO CAPITAL, LLC · 60 + 3 · <a href="https://www.sec.gov/Archives/edgar/data/1974312/000197431225000010/0001974312-25-000010.txt" target="_blank" rel="noopener noreferrer">2025-08-14</a> / <a href="https://www.sec.gov/Archives/edgar/data/1974312/000197431226000008/0001974312-26-000008.txt" target="_blank" rel="noopener noreferrer">2026-08-14</a><br/>Whitebark Investors LP · 7 + 2 · <a href="https://www.sec.gov/Archives/edgar/data/2042091/000117266125002645/0001172661-25-002645.txt" target="_blank" rel="noopener noreferrer">2025-07-18</a> / <a href="https://www.sec.gov/Archives/edgar/data/2042091/000117266125003358/0001172661-25-003358.txt" target="_blank" rel="noopener noreferrer">2025-08-14</a></p><p><strong>2025-09-30</strong><br/>Cynosure Group, LLC · 370 + 1 · <a href="https://www.sec.gov/Archives/edgar/data/1763409/000117266125004367/0001172661-25-004367.txt" target="_blank" rel="noopener noreferrer">2025-10-22</a> / <a href="https://www.sec.gov/Archives/edgar/data/1763409/000117266125004766/0001172661-25-004766.txt" target="_blank" rel="noopener noreferrer">2025-11-13</a><br/>ENTRUST GLOBAL PARTNERS L L C · 6 + 1 · <a href="https://www.sec.gov/Archives/edgar/data/1080818/000114036125042368/0001140361-25-042368.txt" target="_blank" rel="noopener noreferrer">2025-11-14</a> / <a href="https://www.sec.gov/Archives/edgar/data/1080818/000114036126005809/0001140361-26-005809.txt" target="_blank" rel="noopener noreferrer">2026-02-17</a><br/>Ninety One North America, Inc. · 68 + 2 · <a href="https://www.sec.gov/Archives/edgar/data/1633343/000114036125038720/0001140361-25-038720.txt" target="_blank" rel="noopener noreferrer">2025-10-21</a> / <a href="https://www.sec.gov/Archives/edgar/data/1633343/000114036125041939/0001140361-25-041939.txt" target="_blank" rel="noopener noreferrer">2025-11-13</a><br/>REGENTS OF THE UNIVERSITY OF CALIFORNIA · 7 + 1 · <a href="https://www.sec.gov/Archives/edgar/data/315054/000114036125040633/0001140361-25-040633.txt" target="_blank" rel="noopener noreferrer">2025-11-06</a> / <a href="https://www.sec.gov/Archives/edgar/data/315054/000114036126023139/0001140361-26-023139.txt" target="_blank" rel="noopener noreferrer">2026-05-28</a><br/>Silvant Capital Management LLC · 406 + 60 · <a href="https://www.sec.gov/Archives/edgar/data/1738728/000162828025051922/0001628280-25-051922.txt" target="_blank" rel="noopener noreferrer">2025-11-13</a> / <a href="https://www.sec.gov/Archives/edgar/data/1738728/000162828025052950/0001628280-25-052950.txt" target="_blank" rel="noopener noreferrer">2025-11-18</a><br/>TORNO CAPITAL, LLC · 78 + 5 · <a href="https://www.sec.gov/Archives/edgar/data/1974312/000197431225000012/0001974312-25-000012.txt" target="_blank" rel="noopener noreferrer">2025-11-14</a> / <a href="https://www.sec.gov/Archives/edgar/data/1974312/000197431226000009/0001974312-26-000009.txt" target="_blank" rel="noopener noreferrer">2026-08-14</a></p><p><strong>2025-12-31</strong><br/>Eos Management, L.P. · 42 + 1 · <a href="https://www.sec.gov/Archives/edgar/data/1548882/000204825126000635/0002048251-26-000635.txt" target="_blank" rel="noopener noreferrer">2026-01-28</a> / <a href="https://www.sec.gov/Archives/edgar/data/1548882/000204825126001910/0002048251-26-001910.txt" target="_blank" rel="noopener noreferrer">2026-03-12</a><br/>FULLER &amp; THALER ASSET MANAGEMENT, INC. · 497 + 1 · <a href="https://www.sec.gov/Archives/edgar/data/1082327/000142050626000303/0001420506-26-000303.txt" target="_blank" rel="noopener noreferrer">2026-02-12</a> / <a href="https://www.sec.gov/Archives/edgar/data/1082327/000142050626000594/0001420506-26-000594.txt" target="_blank" rel="noopener noreferrer">2026-02-18</a><br/>HSBC HOLDINGS PLC · 11,613 + 685 · <a href="https://www.sec.gov/Archives/edgar/data/873630/000087363026000001/0000873630-26-000001.txt" target="_blank" rel="noopener noreferrer">2026-03-06</a> / <a href="https://www.sec.gov/Archives/edgar/data/873630/000087363026000002/0000873630-26-000002.txt" target="_blank" rel="noopener noreferrer">2026-03-20</a><br/>PEAK6 LLC · 2,826 + 1 · <a href="https://www.sec.gov/Archives/edgar/data/1389958/000138995826000003/0001389958-26-000003.txt" target="_blank" rel="noopener noreferrer">2026-02-13</a> / <a href="https://www.sec.gov/Archives/edgar/data/1389958/000138995826000008/0001389958-26-000008.txt" target="_blank" rel="noopener noreferrer">2026-03-12</a><br/>REGENTS OF THE UNIVERSITY OF CALIFORNIA · 9 + 1 · <a href="https://www.sec.gov/Archives/edgar/data/315054/000114036126004783/0001140361-26-004783.txt" target="_blank" rel="noopener noreferrer">2026-02-11</a> / <a href="https://www.sec.gov/Archives/edgar/data/315054/000114036126023130/0001140361-26-023130.txt" target="_blank" rel="noopener noreferrer">2026-05-28</a><br/>TEXAS TREASURY SAFEKEEPING TRUST CO · 2 + 1 · <a href="https://www.sec.gov/Archives/edgar/data/1176347/000117634726000001/0001176347-26-000001.txt" target="_blank" rel="noopener noreferrer">2026-02-13</a> / <a href="https://www.sec.gov/Archives/edgar/data/1176347/000117634726000007/0001176347-26-000007.txt" target="_blank" rel="noopener noreferrer">2026-07-24</a><br/>TORNO CAPITAL, LLC · 71 + 15 · <a href="https://www.sec.gov/Archives/edgar/data/1974312/000197431226000001/0001974312-26-000001.txt" target="_blank" rel="noopener noreferrer">2026-02-17</a> / <a href="https://www.sec.gov/Archives/edgar/data/1974312/000197431226000010/0001974312-26-000010.txt" target="_blank" rel="noopener noreferrer">2026-08-17</a><br/>United Capital Management of KS, Inc. · 106 + 1 · <a href="https://www.sec.gov/Archives/edgar/data/1753219/000194104026000121/0001941040-26-000121.txt" target="_blank" rel="noopener noreferrer">2026-02-13</a> / <a href="https://www.sec.gov/Archives/edgar/data/1753219/000194104026000186/0001941040-26-000186.txt" target="_blank" rel="noopener noreferrer">2026-02-17</a></p><p><strong>2026-03-31</strong><br/>OLP CAPITAL MANAGEMENT Ltd · 4 + 3 · <a href="https://www.sec.gov/Archives/edgar/data/1738126/000173812626000004/0001738126-26-000004.txt" target="_blank" rel="noopener noreferrer">2026-05-15</a> / <a href="https://www.sec.gov/Archives/edgar/data/1738126/000173812626000005/0001738126-26-000005.txt" target="_blank" rel="noopener noreferrer">2026-05-19</a><br/>STEMPOINT CAPITAL LP · 83 + 1 · <a href="https://www.sec.gov/Archives/edgar/data/1952142/000142050626001107/0001420506-26-001107.txt" target="_blank" rel="noopener noreferrer">2026-05-15</a> / <a href="https://www.sec.gov/Archives/edgar/data/1952142/000142050626001177/0001420506-26-001177.txt" target="_blank" rel="noopener noreferrer">2026-05-18</a><br/>TEXAS TREASURY SAFEKEEPING TRUST CO · 4 + 1 · <a href="https://www.sec.gov/Archives/edgar/data/1176347/000117634726000002/0001176347-26-000002.txt" target="_blank" rel="noopener noreferrer">2026-05-15</a> / <a href="https://www.sec.gov/Archives/edgar/data/1176347/000117634726000008/0001176347-26-000008.txt" target="_blank" rel="noopener noreferrer">2026-07-24</a><br/>TORNO CAPITAL, LLC · 45 + 7 · <a href="https://www.sec.gov/Archives/edgar/data/1974312/000197431226000004/0001974312-26-000004.txt" target="_blank" rel="noopener noreferrer">2026-05-15</a> / <a href="https://www.sec.gov/Archives/edgar/data/1974312/000197431226000011/0001974312-26-000011.txt" target="_blank" rel="noopener noreferrer">2026-08-17</a><br/>Van Berkom &amp; Associates Inc. · 70 + 2 · <a href="https://www.sec.gov/Archives/edgar/data/1524408/000152440826000007/0001524408-26-000007.txt" target="_blank" rel="noopener noreferrer">2026-05-07</a> / <a href="https://www.sec.gov/Archives/edgar/data/1524408/000152440826000009/0001524408-26-000009.txt" target="_blank" rel="noopener noreferrer">2026-05-14</a></p><p><strong>2026-06-30</strong><br/>1607 Capital Partners, LLC · 141 + 1 · <a href="https://www.sec.gov/Archives/edgar/data/1436866/000117266126003752/0001172661-26-003752.txt" target="_blank" rel="noopener noreferrer">2026-08-14</a> / <a href="https://www.sec.gov/Archives/edgar/data/1436866/000117266126004331/0001172661-26-004331.txt" target="_blank" rel="noopener noreferrer">2026-09-02</a> / <a href="https://www.sec.gov/Archives/edgar/data/1436866/000117266126004334/0001172661-26-004334.txt" target="_blank" rel="noopener noreferrer">2026-09-02</a><br/>ANCHOR CAPITAL ADVISORS LLC · 244 + 1 · <a href="https://www.sec.gov/Archives/edgar/data/813933/000117266126003075/0001172661-26-003075.txt" target="_blank" rel="noopener noreferrer">2026-08-05</a> / <a href="https://www.sec.gov/Archives/edgar/data/813933/000117266126004338/0001172661-26-004338.txt" target="_blank" rel="noopener noreferrer">2026-09-03</a><br/>AWH Capital, L.P. · 21 + 1 · <a href="https://www.sec.gov/Archives/edgar/data/1682475/000168247526000003/0001682475-26-000003.txt" target="_blank" rel="noopener noreferrer">2026-08-14</a> / <a href="https://www.sec.gov/Archives/edgar/data/1682475/000168247526000004/0001682475-26-000004.txt" target="_blank" rel="noopener noreferrer">2026-08-17</a><br/>Arini Capital Management Ltd · 27 + 1 · <a href="https://www.sec.gov/Archives/edgar/data/2056819/000117266126003320/0001172661-26-003320.txt" target="_blank" rel="noopener noreferrer">2026-08-12</a> / <a href="https://www.sec.gov/Archives/edgar/data/2056819/000117266126003819/0001172661-26-003819.txt" target="_blank" rel="noopener noreferrer">2026-08-14</a><br/>Assenagon Asset Management S.A. · 1,158 + 1 · <a href="https://www.sec.gov/Archives/edgar/data/1546007/000154600726000004/0001546007-26-000004.txt" target="_blank" rel="noopener noreferrer">2026-07-08</a> / <a href="https://www.sec.gov/Archives/edgar/data/1546007/000154600726000007/0001546007-26-000007.txt" target="_blank" rel="noopener noreferrer">2026-08-21</a><br/>CANTOR FITZGERALD, L. P. · 333 + 1 · <a href="https://www.sec.gov/Archives/edgar/data/1024896/000092963826003053/0000929638-26-003053.txt" target="_blank" rel="noopener noreferrer">2026-08-14</a> / <a href="https://www.sec.gov/Archives/edgar/data/1024896/000092963826003170/0000929638-26-003170.txt" target="_blank" rel="noopener noreferrer">2026-08-19</a><br/>First Eagle Investment Management, LLC · 614 + 2 · <a href="https://www.sec.gov/Archives/edgar/data/1325447/000132544726000020/0001325447-26-000020.txt" target="_blank" rel="noopener noreferrer">2026-08-05</a> / <a href="https://www.sec.gov/Archives/edgar/data/1325447/000132544726000033/0001325447-26-000033.txt" target="_blank" rel="noopener noreferrer">2026-08-24</a><br/>Nantahala Capital Management, LLC · 152 + 3 · <a href="https://www.sec.gov/Archives/edgar/data/1472322/000110465926097253/0001104659-26-097253.txt" target="_blank" rel="noopener noreferrer">2026-08-14</a> / <a href="https://www.sec.gov/Archives/edgar/data/1472322/000110465926098416/0001104659-26-098416.txt" target="_blank" rel="noopener noreferrer">2026-08-19</a><br/>Palogic Value Management, L.P. · 194 + 4 · <a href="https://www.sec.gov/Archives/edgar/data/1532943/000121465926010173/0001214659-26-010173.txt" target="_blank" rel="noopener noreferrer">2026-08-14</a> / <a href="https://www.sec.gov/Archives/edgar/data/1532943/000121465926011519/0001214659-26-011519.txt" target="_blank" rel="noopener noreferrer">2026-09-09</a><br/>Pembroke Management, LTD · 78 + 22 · <a href="https://www.sec.gov/Archives/edgar/data/1063497/000117266126002747/0001172661-26-002747.txt" target="_blank" rel="noopener noreferrer">2026-07-22</a> / <a href="https://www.sec.gov/Archives/edgar/data/1063497/000117266126003390/0001172661-26-003390.txt" target="_blank" rel="noopener noreferrer">2026-08-13</a><br/>RAFFLES ASSOCIATES LP · 47 + 1 · <a href="https://www.sec.gov/Archives/edgar/data/1169581/000106299326004433/0001062993-26-004433.txt" target="_blank" rel="noopener noreferrer">2026-08-14</a> / <a href="https://www.sec.gov/Archives/edgar/data/1169581/000106299326004449/0001062993-26-004449.txt" target="_blank" rel="noopener noreferrer">2026-08-17</a></p><p><strong>2026-09-30</strong><br/>AMERICAN CENTURY COMPANIES INC · 2,926 + 7 · <a href="https://www.sec.gov/Archives/edgar/data/748054/000074805426000008/0000748054-26-000008.txt" target="_blank" rel="noopener noreferrer">2026-11-12</a> / <a href="https://www.sec.gov/Archives/edgar/data/748054/000074805426000009/0000748054-26-000009.txt" target="_blank" rel="noopener noreferrer">2026-11-20</a><br/>JCSD Capital, LLC · 22 + 1 · <a href="https://www.sec.gov/Archives/edgar/data/1444055/000208585326001219/0002085853-26-001219.txt" target="_blank" rel="noopener noreferrer">2026-10-16</a> / <a href="https://www.sec.gov/Archives/edgar/data/1444055/000208585326001362/0002085853-26-001362.txt" target="_blank" rel="noopener noreferrer">2026-11-06</a></p></details>

<details class="filing-method"><summary>The nine checks at Trade Filings</summary><p>The directory matched the filer in 19 of the 49 cases. Ten change queries returned no records for the quarter. In the other nine we checked the quantity of one security and the dollar total of all rows. American Century, Assenagon, HSBC and PEAK6 matched the sum of both filings. Cantor, First Eagle, Anchor and Nantahala matched the amended table. For 1607 Capital the total matched a later restatement. This group is not representative of all users, managers or data services. <a href="#source-S08">S08</a> <a href="#source-S30">S30</a></p></details>

<details class="filing-method"><summary>Data and attribution</summary><p>Original filings from <a href="https://www.sec.gov/edgar/search/" target="_blank" rel="noopener noreferrer">SEC EDGAR</a>. Data compiled by <a href="https://tradefilings.com/" target="_blank" rel="noopener noreferrer">Trade Filings</a> (<a href="https://tradefilings.com/api/terms" target="_blank" rel="noopener noreferrer">terms</a>). Observations from December 20, 2026, subject to revision. <span lang="en">Research and information only, not investment advice. 13F data is reported up to 45 days after quarter end and shows only reportable U.S. long positions; totals are reported 13F values, not AUM. Records may be revised (see /api/v1/corrections). Republication requires carrying this disclaimer and the source attribution; see the API Terms.</span></p></details>

## Sources

<ol class="sources-list" role="list">
<li id="source-S01">
<span class="source-meta">S01 · American Century · SEC · Published: 2026-08-12 · Accessed: 2026-12-20</span>
<a href="https://www.sec.gov/Archives/edgar/data/748054/000074805426000005/xslForm13F_X02/infotable.xml" target="_blank" rel="noopener noreferrer">June 30, 2026 holdings</a>
<details><summary>Passages and scope</summary><p>Table 0000748054-26-000005. Nvidia 67066G104, Repay 76029L100 and OneWater 68280L101. Columns 4 and 5.</p></details>
</li>
<li id="source-S02">
<span class="source-meta">S02 · American Century · SEC · Published: 2026-11-12 · Accessed: 2026-12-20</span>
<a href="https://www.sec.gov/Archives/edgar/data/748054/000074805426000008/xslForm13F_X02/infotable.xml" target="_blank" rel="noopener noreferrer">The 2,926 original September entries</a>
<details><summary>Passages and scope</summary><p>Filing 0000748054-26-000008. Share counts and dollar values as of September 30.</p></details>
</li>
<li id="source-S03">
<span class="source-meta">S03 · American Century · SEC · Published: 2026-11-20 · Accessed: 2026-12-20</span>
<a href="https://www.sec.gov/Archives/edgar/data/748054/000074805426000009/xslForm13F_X02/primary_doc.xml" target="_blank" rel="noopener noreferrer">Amendment type and summary value</a>
<details><summary>Passages and scope</summary><p>Amendment No. 1. Box for additions, entry count and reported total on the summary page.</p></details>
</li>
<li id="source-S04">
<span class="source-meta">S04 · American Century · SEC · Published: 2026-11-20 · Accessed: 2026-12-20</span>
<a href="https://www.sec.gov/Archives/edgar/data/748054/000074805426000009/xslForm13F_X02/infotable.xml" target="_blank" rel="noopener noreferrer">The table attached to the amendment</a>
<details><summary>Passages and scope</summary><p>Filing 0000748054-26-000009, matched row by row to S02. Repay and OneWater each appear once.</p></details>
</li>
<li id="source-S05">
<span class="source-meta">S05 · SEC · Updated: 2026-09-28 · Accessed: 2026-12-20</span>
<a href="https://www.sec.gov/rules-regulations/staff-guidance/frequently-asked-questions-about-form-13f" target="_blank" rel="noopener noreferrer">How to supplement or restate a filing</a>
<details><summary>Passages and scope</summary><p>Questions 58b through 58d. Answer 58c directs managers to list only the securities being added.</p></details>
</li>
<li id="source-S06">
<span class="source-meta">S06 · InsiderFinance · Publication date not stated · Accessed: 2026-12-20</span>
<a href="https://www.insiderfinance.io/institutions/funds/american-century-companies-inc-748054" target="_blank" rel="noopener noreferrer">Nvidia on the American Century page</a>
<details><summary>Passages and scope</summary><p>Q3 2026 table, NVDA quantity and change. The displayed figures may be revised.</p></details>
</li>
<li id="source-S07">
<span class="source-meta">S07 · Trade Filings · Publication date not stated · Accessed: 2026-12-20</span>
<a href="https://tradefilings.com/api/v1/manager/american-century-companies-inc/changes?period=2026-09-30&amp;limit=5000" target="_blank" rel="noopener noreferrer">Quarterly changes for American Century</a>
<details><summary>Passages and scope</summary><p>September 2026 response. Share counts, values, changes and classification. All 3,026 records fit in the requested limit.</p></details>
</li>
<li id="source-S08">
<span class="source-meta">S08 · Trade Filings · Publication date not stated · Accessed: 2026-12-20</span>
<a href="https://tradefilings.com/api/v1/manager/american-century-companies-inc" target="_blank" rel="noopener noreferrer">Portfolio totals and source filings</a>
<details><summary>Passages and scope</summary><p>September 30 entries in stats_by_quarter and filings. The portfolio total differs from the summaries of individual filings.</p></details>
</li>
<li id="source-S09">
<span class="source-meta">S09 · Tickerix · Publication date not stated · Accessed: 2026-12-20</span>
<a href="https://tickerix.com/institutions/748054-american-century-companies-inc" target="_blank" rel="noopener noreferrer">Nvidia’s weight in American Century’s portfolio</a>
<details><summary>Passages and scope</summary><p>September 30 NVDA entry. The site shows a 5.99% weight and 120,067,316 shares.</p></details>
</li>
<li id="source-S10">
<span class="source-meta">S10 · Trade Filings · Publication date not stated · Accessed: 2026-12-20</span>
<a href="https://tradefilings.com/api/v1/manager/american-century-companies-inc/holdings?period=2026-09-30&amp;limit=5000" target="_blank" rel="noopener noreferrer">The two copies of the Repay row</a>
<details><summary>Passages and scope</summary><p>First 5,000 rows, including RPAY and ONEW. Compare shares and accession. The response is truncated. <a href="https://tradefilings.com/api/v1/manager/american-century-companies-inc/holdings?period=2026-06-30&amp;limit=5000" target="_blank" rel="noopener noreferrer">June table</a>.</p></details>
</li>
<li id="source-S11">
<span class="source-meta">S11 · Trade Filings · Publication date not stated · Accessed: 2026-12-20</span>
<a href="https://tradefilings.com/stock/RPAY" target="_blank" rel="noopener noreferrer">Repay Holdings on the stock page</a>
<details><summary>Passages and scope</summary><p>RPAY as observed for Q3 2026. The label covers tracked managers.</p></details>
</li>
<li id="source-S12">
<span class="source-meta">S12 · Trade Filings · Publication date not stated · Accessed: 2026-12-20</span>
<a href="https://tradefilings.com/api/v1/stock/RPAY/holders?period=2026-09-30&amp;limit=5000" target="_blank" rel="noopener noreferrer">Repay’s 110 September holders</a>
<details><summary>Passages and scope</summary><p>2026 quarterly records. Matched to the other Repay observations by manager identifier.</p></details>
</li>
<li id="source-S13">
<span class="source-meta">S13 · Trade Filings · Publication date not stated · Accessed: 2026-12-20</span>
<a href="https://tradefilings.com/api/v1/stock/RPAY/holders?period=2026-06-30&amp;limit=5000" target="_blank" rel="noopener noreferrer">Repay’s 115 June holders</a>
<details><summary>Passages and scope</summary><p>2026 quarterly records. Matched to the other Repay observations by manager identifier.</p></details>
</li>
<li id="source-S14">
<span class="source-meta">S14 · Trade Filings · Publication date not stated · Accessed: 2026-12-20</span>
<a href="https://tradefilings.com/api/v1/stock/RPAY/ownership" target="_blank" rel="noopener noreferrer">Aggregate changes for Repay</a>
<details><summary>Passages and scope</summary><p>2026 quarterly records. Matched to the other Repay observations by manager identifier.</p></details>
</li>
<li id="source-S15">
<span class="source-meta">S15 · Trade Filings · Publication date not stated · Accessed: 2026-12-20</span>
<a href="https://tradefilings.com/methodology/momentum" target="_blank" rel="noopener noreferrer">The momentum formula</a>
<details><summary>Passages and scope</summary><p>Weights, caps and thresholds. Results after removing a row are l0g simulations.</p></details>
</li>
<li id="source-S16">
<span class="source-meta">S16 · Trade Filings · Publication date not stated · Accessed: 2026-12-20</span>
<a href="https://tradefilings.com/stock/ONEW" target="_blank" rel="noopener noreferrer">OneWater Marine on the stock page</a>
<details><summary>Passages and scope</summary><p>ONEW for Q3 2026. Compare holder counts and changes in shares.</p></details>
</li>
<li id="source-S17">
<span class="source-meta">S17 · Trade Filings · Publication date not stated · Accessed: 2026-12-20</span>
<a href="https://tradefilings.com/api/v1/stock/ONEW/ownership" target="_blank" rel="noopener noreferrer">OneWater ownership and holder lists</a>
<details><summary>Passages and scope</summary><p>Manager identifiers matched across quarters. <a href="https://tradefilings.com/api/v1/stock/ONEW/holders?period=2026-06-30&amp;limit=5000" target="_blank" rel="noopener noreferrer">June</a> · <a href="https://tradefilings.com/api/v1/stock/ONEW/holders?period=2026-09-30&amp;limit=5000" target="_blank" rel="noopener noreferrer">September</a>.</p></details>
</li>
<li id="source-S18">
<span class="source-meta">S18 · Trade Filings · Publication date not stated · Accessed: 2026-12-20</span>
<a href="https://tradefilings.com/api/v1/screener?holders_min=50&amp;d_holders_min=-5&amp;streak_min=1&amp;limit=5000" target="_blank" rel="noopener noreferrer">The screen run on December 20</a>
<details><summary>Passages and scope</summary><p>Filters chosen by l0g. December 20 at 18:02 UTC, 2,894 results. This live query rolls forward each quarter.</p></details>
</li>
<li id="source-S19">
<span class="source-meta">S19 · SEC · Publication date not stated · Accessed: 2026-12-20</span>
<a href="https://www.sec.gov/data-research/sec-markets-data/form-13f-data-sets" target="_blank" rel="noopener noreferrer">Quarterly Form 13F data sets</a>
<details><summary>Passages and scope</summary><p>2016 Q4 through the release ending November 30, 2026. SUBMISSION, COVERPAGE, SUMMARYPAGE and INFOTABLE. See the SEC disclaimer.</p></details>
</li>
<li id="source-S20">
<span class="source-meta">S20 · SEC · Publication date not stated · Accessed: 2026-12-20</span>
<a href="https://www.sec.gov/files/form_13f_readme.pdf" target="_blank" rel="noopener noreferrer">Change in reporting units</a>
<details><summary>Passages and scope</summary><p>Data dictionary, VALUE field. Reports switched from thousands of dollars to dollars on January 3, 2023.</p></details>
</li>
<li id="source-S21">
<span class="source-meta">S21 · SEC · Office of Inspector General · Published: 2010-09-27 · Accessed: 2026-12-20</span>
<a href="https://www.sec.gov/oig/reportspubs/480.pdf" target="_blank" rel="noopener noreferrer">Report 480 on Form 13F oversight</a>
<details><summary>Passages and scope</summary><p>Recommendation 3, printed page 13. The historical findings do not establish which checks run today.</p></details>
</li>
<li id="source-S22">
<span class="source-meta">S22 · Assenagon · SEC · Published: 2026-07-08 · Accessed: 2026-12-20</span>
<a href="https://www.sec.gov/Archives/edgar/data/1546007/000154600726000004/0001546007-26-000004.txt" target="_blank" rel="noopener noreferrer">Assenagon as of June 30</a>
<details><summary>Passages and scope</summary><p>Raw submission. Apple, identifier 037833100. Share counts exclude options.</p></details>
</li>
<li id="source-S23">
<span class="source-meta">S23 · Assenagon · SEC · Published: 2026-08-21 · Accessed: 2026-12-20</span>
<a href="https://www.sec.gov/Archives/edgar/data/1546007/000154600726000007/0001546007-26-000007.txt" target="_blank" rel="noopener noreferrer">The amendment for June</a>
<details><summary>Passages and scope</summary><p>Raw submission. Apple, identifier 037833100. Share counts exclude options.</p></details>
</li>
<li id="source-S24">
<span class="source-meta">S24 · Assenagon · SEC · Published: 2026-10-15 · Accessed: 2026-12-20</span>
<a href="https://www.sec.gov/Archives/edgar/data/1546007/000154600726000008/0001546007-26-000008.txt" target="_blank" rel="noopener noreferrer">Assenagon as of September 30</a>
<details><summary>Passages and scope</summary><p>Raw submission. Apple, identifier 037833100. Share counts exclude options.</p></details>
</li>
<li id="source-S25">
<span class="source-meta">S25 · Trade Filings · Publication date not stated · Accessed: 2026-12-20</span>
<a href="https://tradefilings.com/api/v1/manager/assenagon-asset-management-s-a/changes?period=2026-09-30&amp;limit=5000" target="_blank" rel="noopener noreferrer">The June baseline for Apple</a>
<details><summary>Passages and scope</summary><p>AAPL row. Compare prev_shares, shares and d_shares with Assenagon’s three filings.</p></details>
</li>
<li id="source-S26">
<span class="source-meta">S26 · Tickerix · Publication date not stated · Accessed: 2026-12-20</span>
<a href="https://tickerix.com/institutions/1546007-assenagon-asset-management-s-a" target="_blank" rel="noopener noreferrer">The reported reduction in Apple</a>
<details><summary>Passages and scope</summary><p>Assenagon profile, Q3 2026 changes. The September holding agrees with S24.</p></details>
</li>
<li id="source-S27">
<span class="source-meta">S27 · QuantConnect · Publication date not stated · Accessed: 2026-12-20</span>
<a href="https://www.quantconnect.com/docs/v2/writing-algorithms/datasets/securities-and-exchange-commission/us-sec-13f-whales" target="_blank" rel="noopener noreferrer">A sample algorithm using Form 13F</a>
<details><summary>Passages and scope</summary><p>Apple and Parnassus example, form_type filter and share comparison. Independent of the services in our tests.</p></details>
</li>
<li id="source-S28">
<span class="source-meta">S28 · The 13F · Publication date not stated · Accessed: 2026-12-20</span>
<a href="https://the13f.com/filings/0000748054/q3-2026/part-2/" target="_blank" rel="noopener noreferrer">The 13F’s Repay entry</a>
<details><summary>Passages and scope</summary><p>American Century report for September 30, part two. The site describes the November 20 amendment as a restatement.</p></details>
</li>
<li id="source-S29">
<span class="source-meta">S29 · Trade Filings · Publication date not stated · Accessed: 2026-12-20</span>
<a href="https://tradefilings.com/methodology/change-classification" target="_blank" rel="noopener noreferrer">How increases and cuts are classified</a>
<details><summary>Passages and scope</summary><p>Aggregation by ticker, option exclusions and stock split treatment. <a href="https://tradefilings.com/methodology/data-pipeline" target="_blank" rel="noopener noreferrer">Data coverage</a>.</p></details>
</li>
<li id="source-S30">
<span class="source-meta">S30 · Trade Filings · Publication date not stated · Accessed: 2026-12-20</span>
<a href="https://tradefilings.com/api/v1/managers?limit=5000" target="_blank" rel="noopener noreferrer">Nine comparable portfolios</a>
<details><summary>Passages and scope</summary><p>Directory and manager records. Compare n_pos, value and revised_at at each reporting date with the SEC documents above. See S08 for American Century. <a href="https://tradefilings.com/api/v1/manager/hsbc-holdings-plc" target="_blank" rel="noopener noreferrer">HSBC</a> · <a href="https://tradefilings.com/api/v1/manager/peak6-llc" target="_blank" rel="noopener noreferrer">PEAK6</a> · <a href="https://tradefilings.com/api/v1/manager/1607-capital-partners-llc" target="_blank" rel="noopener noreferrer">1607 Capital</a> · <a href="https://tradefilings.com/api/v1/manager/anchor-capital-advisors-llc" target="_blank" rel="noopener noreferrer">Anchor</a> · <a href="https://tradefilings.com/api/v1/manager/assenagon-asset-management-s-a" target="_blank" rel="noopener noreferrer">Assenagon</a> · <a href="https://tradefilings.com/api/v1/manager/cantor-fitzgerald-l-p" target="_blank" rel="noopener noreferrer">Cantor</a> · <a href="https://tradefilings.com/api/v1/manager/first-eagle-investment-management-llc" target="_blank" rel="noopener noreferrer">First Eagle</a> · <a href="https://tradefilings.com/api/v1/manager/nantahala-capital-management-llc" target="_blank" rel="noopener noreferrer">Nantahala</a>.</p></details>
</li>
<li id="source-S31">
<span class="source-meta">S31 · Trade Filings · Publication date not stated · Accessed: 2026-12-20</span>
<a href="https://tradefilings.com/api/v1/corrections?since=2026-11-12T00:00:00Z&amp;limit=5000" target="_blank" rel="noopener noreferrer">Corrections log</a>
<details><summary>Passages and scope</summary><p>Query starts November 12. The December 20 response at 17:41 UTC reaches December 10 after 5,000 rows. It does not supply previous values.</p></details>
</li>
</ol>
