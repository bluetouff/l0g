---
title: "Reading the oil market: price, curve, supply and data"
description: "A reference guide to the oil market: Brent versus WTI and why two benchmark prices coexist, how price is formed between paper and physical markets, what contango and backwardation say about the balance, the role of OPEC+ and spare capacity, strategic stocks, and the data calendar to follow."
summary: "The oil market is read through benchmark prices such as Brent and WTI, futures curves, physical differentials, OPEC+ supply, U.S. shale, spare capacity and inventories. The key data calendar includes API estimates on Tuesday, EIA inventories on Wednesday, Baker Hughes rigs on Friday, and monthly reports from the IEA, OPEC and EIA."
pubDate: 2026-07-04T21:00:00+02:00
updatedDate: 2026-12-31
sourceGuide: "lire-le-marche-petrolier"
sourceUpdatedDate: 2026-12-31
tags: ["oil", "commodities", "macro"]
category: marches
draft: false
---

*Oil has a price everyone quotes and almost nobody reads properly. A headline says “the barrel” is at a given level. Which barrel? [Brent](/en/glossary/brent/) or [WTI](/en/glossary/wti/)? Spot or a future contract? The useful information is often not the level, but the spread, the curve and the direction of inventories. This guide explains oil-market mechanics from price formation to the data calendar. The 2026 Hormuz shock is the case study.*

## Two prices for one market

There is no single oil price. There are benchmark prices tied to qualities of crude and delivery locations.

Two dominate global discussion. **Brent**, from the North Sea, is a light sweet crude delivered by sea. It is the global maritime benchmark and directly or indirectly anchors a large share of internationally traded crude. **WTI**, West Texas Intermediate, is also light and sweet but delivered at Cushing, Oklahoma, an inland pipeline hub. It is the U.S. marker.

This geography explains why the two prices differ. The **Brent-WTI spread** reflects transport costs, quality differences and regional imbalances. Since 2015, Brent has usually traded **$2 to $8** above WTI. During the March 2026 Hormuz stress, the spread was around **$4.70**; by late June, after the risk premium faded, it had fallen below **$3**. A spread often says more than the outright price.

Asia has another reference: **Dubai/Oman**, a heavier, sourer crude used for Gulf cargoes to the East. [OPEC](/en/glossary/opep/) also publishes its own reference basket. Reading a quote means first asking which benchmark you are looking at.

Access to buyers and payment channels is another part of physical availability. Our [analysis of US sanctions on Iran](/en/analysis/iran-how-far-can-bessent-close-the-dollar/) distinguishes legal powers, actual designations and the pressure on foreign counterparties.

<figure class="guide-figure">
  <div class="gf-title">From benchmark to physical cargo</div>
  <div class="gf-unit">Pricing conventions · schematic</div>
  <dl class="gf-roster">
    <div><dt>Brent</dt><dd>Seaborne crude</dd></div>
    <div><dt>WTI</dt><dd>Cushing delivery</dd></div>
    <div><dt>Benchmark ± differential</dt><dd>Cargo price</dd></div>
  </dl>
  <figcaption>Quality, transport and local supply can move a cargo price away from its benchmark. Source · EIA and Schwab.</figcaption>
</figure>

## Paper price and physical barrels

The price on screens is not the price of a barrel changing hands on a dock. It is formed first in futures markets: Brent on ICE in London, WTI on NYMEX/CME in New York. Paper volume vastly exceeds physical delivery, and that is where liquidity, hedging and speculative positioning concentrate.

Physical cargoes then price off benchmarks through **differentials**: a specific crude trades at “Dated Brent minus $1.20” or at a premium. The differential captures quality, sulphur, density, location, shipping and refinery demand.

This structure means price moves can reflect either physical scarcity or financial positioning. The positioning side is visible in the [CFTC COT report](/en/guides/read-cftc-cot-report/), which breaks down futures positions by trader category.

## Contango and backwardation: reading the curve

Each maturity has its own price. In **backwardation**, near-dated prices are higher than prices for later delivery. The [EIA’s April 2026 analysis of Brent](https://www.eia.gov/TodayinEnergy/detail.php?id=67544) links the spot premium over futures to buyers seeking prompt replacement barrels during the closure of Hormuz.

In **contango**, deferred prices are higher. Buying today and selling forward can pay for storage when the spread covers storage, funding, losses and delivery costs. With a hypothetical purchase at **$70** a barrel, a forward sale at **$73** and **$2** of costs, the trade earns **$1** a barrel. If costs reach $4, the trade loses $1.

On **April 20, 2020**, the front WTI contract closed at [**−$37.63 per barrel**](https://www.eia.gov/todayinenergy/detail.php?id=43495). The EIA points to limited available storage in Cushing and thin liquidity close to expiry. That price applied to the specific contract and its delivery terms.

<figure class="guide-figure">
  <div class="gf-title">Two shapes of the oil futures curve</div>
  <div class="gf-unit">Relative price per barrel, schematic maturity profiles</div>
  <div class="gf-series"><span style="--gf-series-color:var(--color-amber)">Contango</span><span style="--gf-series-color:var(--color-signal)">Backwardation</span></div>
  <svg class="gf-plot" viewBox="0 0 360 112" role="img" aria-label="Two shapes of the oil futures curve" style="width:100%;height:auto">
    <path d="M14 14V98H346" fill="none" stroke="var(--color-line-strong)"/>
    <path d="M19 54H336" stroke="var(--color-line-strong)" stroke-dasharray="4 4"/>
    <path d="M19 54Q170 18 337 17" fill="none" stroke="var(--color-amber)" stroke-width="2.5"/>
    <path d="M19 54Q170 89 337 92" fill="none" stroke="var(--color-signal)" stroke-width="2.5"/>
    <circle cx="19" cy="54" r="3" fill="currentColor"/>
  </svg>
  <div class="gf-scale"><span>Spot</span><span>Later delivery</span></div>
  <figcaption>A rising curve puts future delivery above spot. A falling curve puts a premium on immediate supply. Source · l0g illustration of the pricing conventions in this guide.</figcaption>
</figure>

## Supply: OPEC+, shale and spare capacity

On the supply side, three forces matter.

The first is **[OPEC+](/en/glossary/opep-2/)**, the OPEC group plus non-OPEC producers led by Russia. The group manages a decisive share of global supply through quotas and voluntary cuts. In 2026 it began unwinding cuts, adding roughly **600,000 barrels per day** between April and June and **188,000** more in July.

The second is U.S. shale. Shale made the United States the world's largest producer and acts as a flexible supply response: wells start and decline quickly, so production reacts faster to price than conventional projects.

The third is **spare capacity**, the volume that can be brought online within roughly thirty days. It is the global cushion. In mid-2026, OPEC+ spare capacity was around **5 million barrels per day**, with roughly **3 million** in Saudi Arabia alone. As the group reopens supply, that cushion shrinks. A market with little spare capacity is one crisis away from a price spike.

## Demand: where the barrel goes

Global oil demand is around **103 to 104 million barrels per day**. It is concentrated in transport, petrochemicals and industry, with growth shifting toward Asia. China, the world's largest crude importer, acts as a swing buyer: it can buy aggressively when oil is cheap and draw on stocks when oil is expensive.

Real-time demand is difficult to measure. That is why the IEA, OPEC and the U.S. EIA publish monthly estimates that often disagree. The IEA tends to reflect consuming-country concerns; OPEC often takes a more optimistic view of demand; the EIA provides an independent U.S. statistical view.

Reading oil means comparing all three rather than treating one report as truth.

## Inventories: cushion and signal

Inventories absorb the gap between supply and demand. Commercial stocks are held by refiners and traders. Strategic petroleum reserves are held by governments. IEA members are required to hold the equivalent of **90 days** of net imports.

Strategic stocks are geopolitical. China's strategic reserve, estimated around **1.24 billion barrels** in early 2026, may have become the world's largest. The U.S. Strategic Petroleum Reserve, around **409 million barrels** in spring 2026 versus a peak of **727 million** in 2009, has been heavily drawn down since 2022. Filling a reserve supports demand; drawing it down suppresses prices temporarily but reduces protection against the next shock.

Weekly commercial inventories move prices. A surprise build is bearish; a surprise draw is bullish. Cushing matters especially for WTI: when Cushing fills, WTI weakens versus Brent.

<aside class="guide-signal" aria-label="l0g indicator">
  <span>l0g indicator</span>
  <strong>How broad is an oil shock?</strong>
  <p>The l0g index also tracks gas and electricity. Compare the latest reading with earlier periods of stress across energy markets.</p>
  <a href="/en/series/indice-tension-energie/">Explore the energy stress index <span aria-hidden="true">↗</span></a>
</aside>

## The data calendar

Oil has a rich, mostly free data calendar.

- **API, Tuesday 16:30 ET.** The American Petroleum Institute publishes a private estimate of U.S. inventories. Less authoritative, but watched as a preview.
- **EIA, Wednesday 10:30 ET.** The Weekly Petroleum Status Report is the key short-term release: crude and product inventories, Cushing, refinery utilisation and U.S. production.
- **Baker Hughes, Friday 13:00 ET.** The U.S. rig count is a leading indicator of shale activity.
- **Monthly reports.** The IEA Oil Market Report, OPEC Monthly Oil Market Report and EIA Short-Term Energy Outlook each provide a different read on global supply-demand balance.

## Reading oil in practice

The route from energy costs to food imports needs its own evidence. Our investigation of [wheat between Hormuz and the Bosphorus](/en/analysis/wheat-between-hormuz-and-the-bosphorus/) separates grain availability, fertilizer costs, freight and currency exposure.

Oil is not one number. The price level gives mood. Brent-WTI gives geography. The futures curve gives tightness or surplus. Spare capacity gives fragility. Inventories give near-term direction. Together, they say what the headline does not.

The 2026 Hormuz shock shows the system. Brent moved toward **$80**, with stress scenarios above **$100** if the Strait remained closed, while the curve shifted into backwardation. De-escalation and OPEC+ supply then pulled the barrel toward **$71** by early July. The energy shock also fed directly into U.S. inflation, as explained in the [CPI guide](/en/guides/read-cpi-inflation-us/).

Oil is one of macroeconomics' main transmission belts.

---

## Sources

- [US EIA, Weekly Petroleum Status Report](https://www.eia.gov/petroleum/supply/weekly/)
- [US EIA, Short-Term Energy Outlook](https://www.eia.gov/outlooks/steo/report/global_oil.php)
- [IEA, Oil Market Report for June 2026](https://www.iea.org/reports/oil-market-report-june-2026)
- [RBN Energy, Brent and WTI spread](https://rbnenergy.com/market-data/brent-vs-wti-spread)
- [Charles Schwab, WTI and Brent benchmarks](https://www.schwab.com/learn/story/energy-investing-basics-wti-vs-brent-crude-oil)
- [OilPrice, OPEC+ spare capacity](https://oilprice.com/Energy/Crude-Oil/OPEC-Nears-Its-Limit-Leaving-Prices-One-Crisis-Away-from-a-Spike.html)
- [US EIA, strategic oil stocks in China](https://www.eia.gov/todayinenergy/detail.php?id=66319)
- [US EIA, Strategic Petroleum Reserve series](https://www.eia.gov/dnav/pet/hist/LeafHandler.ashx?n=PET&s=WCSSTUS1&f=W)
- [CME Group, API and EIA release calendar](https://www.cmegroup.com/education/courses/learn-about-key-economic-events/understanding-the-oil-data-report)
