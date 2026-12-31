---
title: "How to Read TIC Data: who really finances U.S. debt"
seoTitle: "How to read US TIC data: foreign Treasury holdings | l0g"
ogTitle: "Who really finances U.S. debt? Read the TIC data"
description: "Use U.S. Treasury TIC flows and holdings without misreading custody bias. Track Japan, China, the UK, Belgium, the Caymans and foreign demand."
summary: "TIC data are the U.S. Treasury's cross-border securities data. They show foreign holdings and flows into U.S. assets, including Treasuries. They are indispensable for reading who finances U.S. debt, but they are custody-based: securities are assigned to the country of the custodian, not necessarily to the final owner."
pubDate: 2026-06-30T11:00:00+02:00
updatedDate: 2026-12-31T16:24:00+01:00
sourceGuide: "lire-les-donnees-tic"
sourceUpdatedDate: 2026-12-31T16:24:00+01:00
tags: ["macro", "debt", "dedollarization"]
category: fed
draft: false
---

*The question returns at every [Treasury auction](/en/glossary/adjudication/) and every yield spike: if foreigners step back from U.S. debt, who buys, and at what yield? The reference source is the Treasury International Capital system. It tells how many Treasuries non-residents hold and where they are recorded. But it speaks in a language that must be learned: custody accounting, where Belgium can matter more than Saudi Arabia and a Cayman hedge fund can disappear into a domestic line.*

## The scope of TIC reporting

Treasury International Capital is the set of reports maintained by the U.S. Treasury, with the New York Fed as agent, tracking portfolio capital movements between U.S. residents and non-residents. Two pieces matter for U.S. debt: monthly net purchases and sales of long-term U.S. securities by foreigners, and holdings data, especially the Major Foreign Holders table for Treasuries.

At the end of 2025 non-residents held [roughly **$9.27 trillion** of Treasuries](https://ticdata.treasury.gov/Publish/mfhhis01.txt). For a separate measure of scale, the Congressional Research Service put foreign holdings at [**30%** of federal debt held by the public in December **2024**](https://www.congress.gov/crs-product/RS22331). The stock and the share refer to different year-ends. Foreign holders are a major source of financing alongside domestic investors.

The [Treasury’s historical MFH table](https://ticdata.treasury.gov/Publish/mfhhis01.txt) lists **$1,185.5 billion** for Japan, **$863.2 billion** for the United Kingdom and **$684.4 billion** for mainland China in December 2025. Belgium, Luxembourg, the Cayman Islands and Ireland also rank among the main holders. The reported country can reflect the place of custody or fund domicile.

## Custody bias: the core problem

The Treasury says it explicitly: the monthly table is collected on a custody basis and cannot assign ownership with perfect accuracy. A Treasury bought by an investor in one country but held through a custodian in another is attributed to the custodian's country.

Belgium is large because Euroclear is there. Luxembourg and Ireland are large because investment funds are registered there. The UK is inflated by London's custody role. The Cayman Islands line captures hedge funds, including vehicles involved in the Treasury [basis trade](/en/glossary/basis-trade/).

That last point matters for stability. [Federal Reserve research](https://www.federalreserve.gov/econres/notes/feds-notes/the-cross-border-trail-of-the-treasury-basis-trade-20251015.html) estimated that Cayman hedge-fund Treasury positions were undercounted by about **$1.4 trillion** at the end of 2024, with some exposure classified as domestic. Read naïvely, TIC can turn a leveraged arbitrage into “American savings.”

<figure class="infographic" style="padding-bottom:1.75rem">
<svg viewBox="0 0 360 176" role="img" aria-label="Treasuries by reported holder location. December 2025 · approximate USD billions. Custody centres can appear in the country table even when the ultimate holder lives elsewhere." xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;max-width:480px;display:block;margin:auto;font-family:system-ui,sans-serif">
<text x="12" y="21" text-anchor="start" font-size="13" font-weight="550" fill="currentColor">Treasuries by reported holder location</text>
<text x="12" y="40" text-anchor="start" font-size="10.5" font-weight="400" fill="currentColor">December 2025 · approximate USD billions</text>
<path d="M12 52H348" stroke="currentColor" stroke-width="0.75" opacity="0.22" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M130 64V160" stroke="currentColor" stroke-width="0.8" opacity="0.42" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<text x="12" y="77" text-anchor="start" font-size="10.5" font-weight="400" fill="currentColor">Japan</text>
<path d="M130 73H275" stroke="currentColor" stroke-width="1" opacity="0.15" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M130 73H275.0" stroke="var(--color-signal)" stroke-width="5" opacity="0.88" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<text x="347" y="77" text-anchor="end" font-size="11" font-weight="500" fill="currentColor">1,190</text>
<text x="12" y="113" text-anchor="start" font-size="10.5" font-weight="400" fill="currentColor">United Kingdom</text>
<path d="M130 109H275" stroke="currentColor" stroke-width="1" opacity="0.15" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M130 109H235.16" stroke="var(--color-accent)" stroke-width="5" opacity="0.88" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<text x="347" y="113" text-anchor="end" font-size="11" font-weight="500" fill="currentColor">863</text>
<text x="12" y="149" text-anchor="start" font-size="10.5" font-weight="400" fill="currentColor">China</text>
<path d="M130 145H275" stroke="currentColor" stroke-width="1" opacity="0.15" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M130 145H213.34" stroke="currentColor" stroke-width="5" opacity="0.88" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<text x="347" y="149" text-anchor="end" font-size="11" font-weight="500" fill="currentColor">684</text>
</svg>
<figcaption>Custody centres can appear in the country table even when the ultimate holder lives elsewhere. Source · US Treasury, TIC historical table.</figcaption>
</figure>

## Holdings, flows and price effects

Do not mix stock and flow. The holdings table gives a market-value stock at a date. Monthly flows show net purchases and sales. The two can diverge sharply because Treasury holdings are valued at market prices. If yields rise, bond prices fall and a country's reported holdings can decline even if it sold nothing.

The [March 2026 Treasury release, published May 18](https://home.treasury.gov/news/press-releases/sb0499), illustrates the different measures. Total net TIC inflows of **$150.7 billion** (line 30) combine long-term securities, short-term positions and banking flows. For Treasury notes and bonds, combine net private purchases of **$51.5 billion** (line 5) with net official sales of **$37.9 billion** (line 10) to get net purchases of **$13.6 billion**. Reported holdings of Treasury bills fell **$16.8 billion** (line 23). The published figures are not seasonally adjusted.

Compare stocks and flows for the same instrument and month. Moves between custodians can shift the holdings attributed to a country. The Treasury also explains that [flows by country](https://home.treasury.gov/data/treasury-international-capital-tic-system-home-page/frequently-asked-questions-regarding/ticfaq2) can reflect where an intermediary executed the transaction for a customer based elsewhere.

<figure class="infographic" style="padding-bottom:1.75rem">
<svg viewBox="0 0 360 176" role="img" aria-label="Private buying and official selling. March 2026 · net purchases of Treasury notes and bonds. Combining private purchases with official sales yields $13.6 billion of net buying. Treasury bills are a separate category." xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;max-width:480px;display:block;margin:auto;font-family:system-ui,sans-serif">
<text x="12" y="21" text-anchor="start" font-size="13" font-weight="550" fill="currentColor">Private buying and official selling</text>
<text x="12" y="40" text-anchor="start" font-size="10.5" font-weight="400" fill="currentColor">March 2026 · net purchases of Treasury notes and bonds</text>
<path d="M12 52H348" stroke="currentColor" stroke-width="0.75" opacity="0.22" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M190 60V163" stroke="currentColor" stroke-width="0.7" opacity="0.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<text x="190" y="71" text-anchor="middle" font-size="10" font-weight="400" fill="currentColor">0</text>
<path d="M190 88H326" stroke="var(--color-signal)" stroke-width="6" opacity="1" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<text x="180" y="92" text-anchor="end" font-size="11" font-weight="400" fill="currentColor">Private  +$51.5bn</text>
<path d="M90 119H190" stroke="var(--color-accent)" stroke-width="6" opacity="1" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<text x="200" y="123" text-anchor="start" font-size="11" font-weight="400" fill="currentColor">Official  −$37.9bn</text>
<path d="M190 150H226" stroke="var(--color-signal)" stroke-width="6" opacity="1" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<text x="180" y="154" text-anchor="end" font-size="11" font-weight="400" fill="currentColor">Net  +$13.6bn</text>
</svg>
<figcaption>Combining private purchases with official sales yields $13.6 billion of net buying. Treasury bills are a separate category. Source · US Treasury, 18 May 2026 TIC release, lines 5 and 10.</figcaption>
</figure>

## China, the UK and the shift away from official buyers

Over the long run the [Treasury's historical table](https://ticdata.treasury.gov/Publish/mfhhis01.txt) tells two stories. The first is China's decline. China held more than **$1.3 trillion** of Treasuries in the mid-2010s and was below **$700 billion** at the end of 2025. Some Chinese holdings are booked elsewhere, but the direction is real.

The second is the rise of custody centers and private buyers. In the [official and private totals published by Treasury](https://ticdata.treasury.gov/Publish/mfhhis01.txt), the share of foreign holdings owned by official institutions, central banks and sovereign funds, fell from above **53%** at the end of 2021 to roughly **42%** at the end of 2025, as the total stock of foreign holdings grew. Private holdings therefore increased over the period. This change in composition does not by itself establish which investors bought a particular new issue or how they would react to a yield shock.

<figure class="infographic" style="padding-bottom:1.75rem">
<svg viewBox="0 0 360 176" role="img" aria-label="Official investors’ share fell. Share of foreign Treasury holdings · December readings. The official share fell as total foreign holdings grew. A smaller share alone gives no measure of official sales." xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;max-width:480px;display:block;margin:auto;font-family:system-ui,sans-serif">
<text x="12" y="21" text-anchor="start" font-size="13" font-weight="550" fill="currentColor">Official investors’ share fell</text>
<text x="12" y="40" text-anchor="start" font-size="10.5" font-weight="400" fill="currentColor">Share of foreign Treasury holdings · December readings</text>
<path d="M12 52H348" stroke="currentColor" stroke-width="0.75" opacity="0.22" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<text x="12" y="81" text-anchor="start" font-size="11" font-weight="400" fill="currentColor">2021</text>
<text x="12" y="126" text-anchor="start" font-size="11" font-weight="400" fill="currentColor">2025</text>
<path d="M74 77H318M74 122H318" stroke="currentColor" stroke-width="1" opacity="0.35" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M74 77H203m-4 -4l4 4 -4 4" stroke="var(--color-signal)" stroke-width="2" opacity="1" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="176.5" cy="122" r="4" fill="var(--color-accent)"/>
<text x="216" y="81" text-anchor="start" font-size="11" font-weight="400" fill="currentColor">Over 53%</text>
<text x="189" y="126" text-anchor="start" font-size="11" font-weight="400" fill="currentColor">About 42%</text>
<text x="74" y="153" text-anchor="middle" font-size="10" font-weight="400" fill="currentColor">0%</text>
<text x="318" y="153" text-anchor="middle" font-size="10" font-weight="400" fill="currentColor">100%</text>
</svg>
<figcaption>The official share fell as total foreign holdings grew. A smaller share alone gives no measure of official sales. Source · US Treasury, TIC historical table.</figcaption>
</figure>

## How to read TIC in practice

The useful sequence is simple. Separate flows from holdings. Correct mentally for custody centers: Belgium, Luxembourg, Ireland, the Caymans and part of the UK are not straightforward national demand. Beware of valuation effects when yields move. Use the [annual benchmark survey](https://home.treasury.gov/data/treasury-international-capital-tic-system/us-liabilities-to-foreigners-from-holdings-of-us-securities) for its security-level reporting. Custody bias can persist when a foreign intermediary holds securities for a resident of another country. TIC classifies investors by residency rather than nationality.

TIC should be read with the domestic side of debt ownership: the [Fed balance sheet](/en/guides/read-h41-fed-balance-sheet/), money-market funds, banks and now [stablecoin issuers buying T-bills](/en/guides/read-stablecoins-genius-act/). TIC gives the foreign window; it is not the full financing map.

The lesson is broader: transparency is not legibility. TIC gives precise numbers, but arranged according to the grammar of custody. Read well, it is one of the best windows on U.S. external financing. Read badly, it makes Belgium speak for Beijing and hides leverage inside a country label.

---

**Main sources:**

- [U.S. Treasury, Treasury International Capital system](https://home.treasury.gov/data/treasury-international-capital-tic-system): reporting architecture, custody basis and annual benchmark surveys.
- [U.S. Treasury, Major Foreign Holders historical table](https://ticdata.treasury.gov/Publish/mfhhis01.txt): holdings by country, official and private totals, and the monthly history.
- [U.S. Treasury, March 2026 TIC release](https://home.treasury.gov/news/press-releases/sb0499): lines 5, 10, 23 and 30 of the cross-border flows table, in billions of dollars, not seasonally adjusted.
- [Congressional Research Service, *Foreign Holdings of Federal Debt*](https://www.congress.gov/crs-product/RS22331): foreign share of federal debt and the limits of assigning holdings by nationality.
- [Federal Reserve, *The Cross-Border Trail of the Treasury Basis Trade*](https://www.federalreserve.gov/econres/notes/feds-notes/the-cross-border-trail-of-the-treasury-basis-trade-20251015.html): the estimated $1.4 trillion undercount of Cayman hedge-fund Treasury positions at the end of 2024.
