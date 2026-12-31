---
title: "How to Read Liquidity: Reserves, TGA, RRP and the Net-Liquidity Proxy"
description: "A reference guide to financial-system liquidity: the three taps of bank reserves, the Treasury General Account and reverse repos, the net-liquidity formula markets follow and its limits, how to read the plumbing from primary sources, and the 2026 regime after the end of quantitative tightening."
pubDate: 2026-07-08T18:00:00+02:00
updatedDate: 2026-12-31T14:55:13+01:00
sourceGuide: "liquidite-tresor-dts-tga-rrp"
sourceUpdatedDate: 2026-12-31T14:55:13+01:00
tags: ["macro", "central banks", "liquidity", "treasury", "methodology"]
category: fed
summary: "Net liquidity is a market-followed indicator built from the Federal Reserve balance sheet minus the U.S. Treasury General Account and reverse repos. It is a useful proxy for available liquidity, provided its limits are explicit."
draft: false
---

*Market liquidity is not a mood. It is plumbing. Three accounts, sitting around the Federal Reserve and the U.S. Treasury, push cash into and out of the system: bank reserves, the Treasury General Account and reverse repos. A popular formula combines them into a “net liquidity” indicator that thousands of traders watch as a risk-asset barometer. This guide explains the real mechanics, shows how to read the primary sources, and marks exactly where the proxy misleads.*

The formula comes first because it is the one everyone quotes. Net liquidity is most often calculated as the Federal Reserve balance sheet minus the balance of the Treasury General Account and the amounts placed in the overnight reverse [repo](/en/glossary/repo/) facility. When the Treasury account or reverse repos fall, cash returns to the system and net liquidity rises. When they swell, the reverse happens. Everything else follows from understanding these three taps.

## The three taps

The first tap is the stock of bank reserves: deposits that banks hold at the Federal Reserve. They are the ultimate settlement liquidity, the fuel banks use to settle with each other. When the Fed buys securities, it credits reserves and injects liquidity; when it lets securities mature without reinvestment, it withdraws it. That is the mechanism behind [QE](/en/glossary/qe/) and [QT](/en/glossary/qt/).

The second tap is the Treasury General Account, or [TGA](/en/glossary/tga/): the federal government’s checking account at the Fed. Its mechanics are counterintuitive but decisive. When Treasury issues debt and builds cash, that cash leaves the banking system and sits in the TGA, draining reserves. When Treasury spends, it reinjects cash. A TGA rebuild after a debt-ceiling standoff is therefore a powerful liquidity drain, often underestimated.

The third tap is the overnight reverse repo facility, or RRP, where money-market funds place excess cash with the Fed against securities. While it was full, RRP acted as a buffer: it absorbed excess cash and protected bank reserves from shocks. Once drained, it no longer plays that role, and every stress lands more directly on reserves.

## The net-liquidity formula, and its limits

The attraction of the formula is real. Over long periods, the net-liquidity proxy has often moved in the same direction as risk assets, making it a popular macro lens among money-market analysts. When liquidity flows in, it tends to look for return. When liquidity flows out, the most liquidity-sensitive assets usually suffer first.

Honesty requires stating the limits, because this is where the tool becomes a trap. Net liquidity is a proxy, not a law. Its correlation with markets is loose, unstable and regime-dependent. The formula itself varies by author: some start from the total balance sheet, others from reserves only, changing the level. It ignores money velocity, [private credit](/en/glossary/credit-prive/), foreign flows and off-balance-sheet leverage, channels that can dominate in the short run. Above all, it can fail at turning points, when markets anticipate the plumbing rather than passively absorb it. Net liquidity illuminates a background regime. It is not an entry signal.

## Reading the plumbing from primary sources

The good news is that all of this is public, free and daily or weekly. Three sources are enough to rebuild net liquidity yourself, without an intermediary.

Follow daily closing cash balances in the [Daily Treasury Statement](https://fiscaldata.treasury.gov/datasets/daily-treasury-statement/operating-cash-balance). To calculate the net liquidity proxy, match Wednesday observations on FRED. Fed assets ([WALCL](https://fred.stlouisfed.org/series/WALCL)) and the Treasury General Account ([WDTGAL](https://fred.stlouisfed.org/series/WDTGAL)) are in millions of dollars. Overnight reverse repos ([RRPONTSYD](https://fred.stlouisfed.org/series/RRPONTSYD)) are reported daily in billions. In billions of dollars, use **(WALCL − WDTGAL) ÷ 1,000 − RRPONTSYD**. Select the same Wednesday for the daily series. The Fed’s balance sheet total for reverse repos includes other counterparties too.

## From peak ON RRP usage to bank reserves

The [New York Fed](https://www.newyorkfed.org/medialibrary/media/markets/omo/omo2022-pdf.pdf#page=32) puts peak overnight reverse repo (ON RRP) usage at **$2.55 trillion in late December 2022**. When money funds buy Treasury bills by drawing down cash parked at the Fed, a rise in the TGA can coincide with a fall in ON RRP balances. As that buffer shrinks, a Treasury cash rebuild can draw more heavily on bank reserves. The [FOMC](https://www.federalreserve.gov/newsevents/pressreleases/monetary20251029a.htm) ended the runoff of its securities portfolio on **December 1, 2025**.

To scale reserves to the economy, use the last column of the [October 1, 2026 H.4.1 release](https://www.federalreserve.gov/releases/h41/20261001/), on the “Reserve balances with Federal Reserve Banks” line. On **September 30, 2026**, balances stood at $2,881,686 million, or $2,881.686 billion. [BEA nominal GDP for the third quarter, available on FRED](https://fred.stlouisfed.org/data/GDP), was $33,067.806 billion at a seasonally adjusted annual rate.

**2,881.686 ÷ 33,067.806 × 100 = 8.71%**. This compares a quarter-end stock with an annualized flow. The ratio describes that particular date. The Fed also monitors money market rates for signs of reserve scarcity.

## When the plumbing clogs: stress signals

In [September 2019](https://www.federalreserve.gov/econres/notes/feds-notes/what-happened-in-money-markets-in-september-2019-20200227.html), corporate tax payments and Treasury settlements coincided with a jump in secured borrowing costs. Distinguish the rate paid from the amount borrowed. For example, on **October 31, 2025**, [RPONTSYD](https://fred.stlouisfed.org/series/RPONTSYD) recorded **$29.4 billion** in overnight repos backed by Treasury securities. This is the volume for that collateral category on that date.

[Figure 3 of the Fed’s January 14, 2026 note](https://www.federalreserve.gov/econres/notes/feds-notes/the-central-bank-balance-sheet-trilemma-20260114.html) examines how repo rates respond to Treasury cash flows. As reserves fall relative to Treasury debt, the spread between the Tri-Party General Collateral Rate (TGCR) and the ON RRP rate becomes more sensitive to TGA movements. The same rise in Treasury cash can therefore have different effects depending on the starting level of reserves.

## Why markets care

When the Treasury rebuilds its cash balance or sharply increases issuance, the cost of borrowing against collateral can change first. That can affect how much risk investors take elsewhere. Demand for bills also comes from [stablecoin](/en/guides/read-stablecoins-genius-act/) issuers. Keep the debt ceiling, tax dates and quarter-ends on your calendar. A jump in funding costs around one of those dates can easily look like a shift in monetary policy.

## Reading the risk, step by step

A few habits are enough. Follow the TGA daily through the Daily Treasury Statement and anticipate rebuilds after debt-ceiling deals. Read RRP and reserves in the weekly H.4.1 to locate the remaining buffer. Watch the gap between repo rates and the reserve rate, as well as effective fed funds, as scarcity thermometers. Mark quarter-ends and major tax dates, classic stress windows. And keep the net-liquidity formula for what it is: a trend compass, never a trading trigger. The [FOMC](/en/glossary/fomc/) steers rates, but the plumbing is read in these three accounts.

## Methodology

Keep both series in the same units. Use the Wednesday balance in H.4.1, since the first column reports a weekly average. Record the GDP denominator as well because the BEA may revise it.

---

**Sources.** [Federal Reserve balance sheet](https://www.federalreserve.gov/releases/h41/20261001/), [Treasury operating cash balance](https://fiscaldata.treasury.gov/datasets/daily-treasury-statement/operating-cash-balance) and [Fed analysis of repo rates](https://www.federalreserve.gov/econres/notes/feds-notes/the-central-bank-balance-sheet-trilemma-20260114.html).
