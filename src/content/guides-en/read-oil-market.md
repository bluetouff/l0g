---
title: "Reading the oil market: price, curve, supply and data"
description: "A reference guide to the oil market: Brent versus WTI and why two benchmark prices coexist, how price is formed between paper and physical markets, what contango and backwardation say about the balance, the role of OPEC+ and spare capacity, strategic stocks, and the data calendar to follow."
summary: "The oil market is read through benchmark prices such as Brent and WTI, futures curves, physical differentials, OPEC+ supply, U.S. shale, spare capacity and inventories. The key data calendar includes API estimates on Tuesday, EIA inventories on Wednesday, Baker Hughes rigs on Friday, and monthly reports from the IEA, OPEC and EIA."
pubDate: 2026-07-04T21:00:00+02:00
updatedDate: 2027-01-01
sourceGuide: "lire-le-marche-petrolier"
sourceUpdatedDate: 2027-01-01
tags: ["oil", "commodities", "macro"]
category: marches
draft: false
---

*Oil has a price everyone quotes and almost nobody reads properly. A headline says “the barrel” is at a given level. Which barrel? [Brent](/en/glossary/brent/) or [WTI](/en/glossary/wti/)? Spot or a future contract? The useful information is often not the level, but the spread, the curve and the direction of inventories. This guide explains oil-market mechanics from price formation to the data calendar. The [2026 Hormuz shock](https://www.iea.org/reports/oil-market-report-june-2026) illustrates the gap between production targets and available crude.*

## Two prices for one market

There is no single oil price. There are benchmark prices tied to qualities of crude and delivery locations.

Two dominate global discussion. **Brent**, from the North Sea, is a light sweet crude delivered by sea. It is the global maritime benchmark and directly or indirectly anchors a large share of internationally traded crude. **WTI**, West Texas Intermediate, is also light and sweet but delivered at Cushing, Oklahoma, an inland pipeline hub. It is the U.S. marker.

The **Brent–WTI spread** is the Brent price minus the WTI price. It moves with transport costs, crude quality and the availability of cargoes in each market. To track the spread during the 2026 Hormuz shock, use the EIA’s monthly spot price averages for [Brent in Europe](https://www.eia.gov/dnav/pet/hist/LeafHandler.ashx?f=M&n=PET&s=RBRTE) and [WTI at Cushing](https://www.eia.gov/dnav/pet/hist/LeafHandler.ashx?f=M&n=PET&s=RWTC). In March, the difference was **$103.13 − $91.38 = $11.75 per barrel**. In June, it was **$85.40 − $84.81 = $0.59 per barrel**.

Both observations are monthly averages. A comparison of futures prices needs matching delivery months. The [EIA’s account of the shock](https://www.eia.gov/TODAYinenergy/detail.php?id=67544) explains why prices for prompt delivery could pull away from futures.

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
  <figcaption>Quality, transport and local supply can move a cargo price away from its benchmark. The monthly spot spread narrowed from <strong>$11.75 in March to $0.59 in June 2026</strong> per barrel. Sources · EIA, <a href="https://www.eia.gov/dnav/pet/hist/LeafHandler.ashx?f=M&n=PET&s=RBRTE">Brent</a> and <a href="https://www.eia.gov/dnav/pet/hist/LeafHandler.ashx?f=M&n=PET&s=RWTC">WTI</a>.</figcaption>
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

First, check the production targets set by **[OPEC+](/en/glossary/opep-2/)**, which brings together OPEC and partner producers. On [March 1, 2026](https://www.opec.org/pr-detail/593-1-march-2026.html), eight members agreed to raise their combined production target for April by **206,000 barrels per day**. Check monthly production data to see how much crude they actually pumped. A higher quota is of little use if a producer cannot ship the oil.

The second is U.S. shale. Shale made the United States the world's largest producer and acts as a flexible supply response: wells start and decline quickly, so production reacts faster to price than conventional projects.

Third, **effective spare capacity** measures the additional output producers can sustain. The [International Energy Agency (IEA)](https://www.iea.org/reports/oil-market-report-june-2026) uses a **90-day** window to bring capacity online. The [U.S. Energy Information Administration (EIA)](https://www.eia.gov/TodayinEnergy/detail.php?id=66904) explains how disruptions reduce available capacity. A field shut in because its export route is blocked gives producers less flexibility than one operating below capacity by choice.

Open the [IEA’s June 2026 report](https://www.iea.org/reports/oil-market-report-june-2026) and find the “Eff Spare Cap vs May” column in the “OPEC+ crude oil production” table. In **May 2026**, OPEC had 0.05 million barrels per day of spare capacity and its partners had 0.13 million. The total was **0.05 + 0.13 = 0.18 million, or 180,000 barrels per day**.

Why does subtracting output from capacity give a much larger number? The table shows capacity of 43.7 million barrels per day and output of 30.3 million. The 13.4 million gap includes barrels made unavailable by disruptions around the Strait of Hormuz. The last column isolates effective spare capacity.

## Demand: where the barrel goes

Transport, petrochemicals and industry account for much of the demand for oil. A country can also buy crude to fill its storage tanks. Compare changes in imports with changes in inventories before drawing conclusions about consumption.

Match the release month and forecast horizon when comparing IEA, OPEC and EIA reports. In its [June 2026 edition](https://www.iea.org/reports/oil-market-report-june-2026), the IEA forecast that world oil demand would average **1.1 million barrels per day less** in 2026 than in 2025. It attributed the downward revision to high fuel prices and supply disruptions.

## Inventories: cushion and signal

Net oil importers in the IEA must hold at least **90 days of net oil imports**, based on the previous calendar year’s daily average. A country that imported one million barrels per day on a net basis would need 90 million barrels of eligible stocks. [Net exporters are exempt from the minimum](https://www.iea.org/data-and-statistics/data-tools/oil-stocks-of-iea-countries). [IEA rules](https://www.iea.org/reports/oil-security-policy) allow a mix of government, agency and industry stocks.

When comparing strategic reserves, first identify who holds the barrels. For **December 2025**, the [EIA](https://www.eia.gov/TodayinEnergy/detail.php?id=67504) estimated Chinese government crude stocks at about **360 million barrels**. The U.S. Strategic Petroleum Reserve (SPR) held nearly **414 million**. On a government-only basis, the United States held roughly **54 million more barrels**.

The EIA’s broader estimate for China includes about a billion barrels of commercial crude that the agency also treats as strategic. That takes the Chinese total to nearly **1.4 billion barrels**. Comparing this figure with the U.S. SPR alone would reverse the ranking by counting commercial stocks on just one side.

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

In May 2026, the [IEA](https://www.iea.org/reports/oil-market-report-june-2026) recorded a 143 million barrel decline in observed global inventories. Over 31 days, the draw averaged **143 ÷ 31 ≈ 4.6 million barrels per day**. That gives the same units as spare capacity. The coverage still differs. The inventory draw is global, while the capacity calculation above covers OPEC+ crude. For the impact of fuel prices on consumers, see the [U.S. CPI guide](/en/guides/read-cpi-inflation-us/).

Oil is one of macroeconomics' main transmission belts.

---

## Sources

- [US EIA, Weekly Petroleum Status Report](https://www.eia.gov/petroleum/supply/weekly/)
- [US EIA, Short-Term Energy Outlook](https://www.eia.gov/outlooks/steo/report/global_oil.php)
- [IEA, June 2026 Oil Market Report](https://www.iea.org/reports/oil-market-report-june-2026), OPEC+ crude production table, effective spare capacity in May, demand forecast and inventory changes.
- EIA monthly spot prices in dollars per barrel for [Brent in Europe](https://www.eia.gov/dnav/pet/hist/LeafHandler.ashx?f=M&n=PET&s=RBRTE) and [WTI at Cushing](https://www.eia.gov/dnav/pet/hist/LeafHandler.ashx?f=M&n=PET&s=RWTC).
- [EIA, the gap between Brent spot and futures prices in 2026](https://www.eia.gov/TODAYinenergy/detail.php?id=67544).
- [Charles Schwab, WTI and Brent benchmarks](https://www.schwab.com/learn/story/energy-investing-basics-wti-vs-brent-crude-oil)
- [OPEC, March 1 decision for April 2026](https://www.opec.org/pr-detail/593-1-march-2026.html) and [EIA, definitions of production capacity](https://www.eia.gov/TodayinEnergy/detail.php?id=66904).
- IEA, [stockholding minimum and exemptions](https://www.iea.org/data-and-statistics/data-tools/oil-stocks-of-iea-countries) and [eligible stockholders](https://www.iea.org/reports/oil-security-policy).
- [EIA, government and commercial inventories in China and the United States in December 2025](https://www.eia.gov/TodayinEnergy/detail.php?id=67504).
- [CME Group, API and EIA release calendar](https://www.cmegroup.com/education/courses/learn-about-key-economic-events/understanding-the-oil-data-report)
