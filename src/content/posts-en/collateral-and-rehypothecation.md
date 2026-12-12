---
title: "How a single Treasury bond can back several loans"
seoTitle: "Rehypothecation: how collateral chains multiply | l0g"
description: "Rehypothecation lets dealers reuse collateral in repo markets. Follow a Treasury from one loan to the next and see how a default can freeze funding."
pubDate: 2026-07-13T14:52:00+02:00
updatedDate: 2026-07-13T14:52:00+02:00
tags: ["macro", "markets", "liquidity", "central banks"]
quickTake:
  fact: "Rehypothecation means reusing a security received as collateral to secure another obligation. It connects several funding transactions to the same original security."
  importance: "Reuse supports funding but creates dependencies between counterparties. An intermediary’s failure can freeze or call into question the collateral others expect to receive."
  uncertainty: "Available statistics do not reconstruct the entire chain of reuse. A stock of securities viewed in isolation reveals little about the number of obligations it supports."
draft: false
sourceArticle: "collateral-rehypothecation-cle-de-voute"
sourceUpdatedDate: 2026-06-27
---
*How many loans can a single Treasury bond support? [Repo](/en/analysis/repo-the-liquidity-factory/), the [basis trade](/en/glossary/basis-trade/), [shadow banking](/en/analysis/shadow-banking-nonbank-intermediation/), [eurodollars](/en/analysis/eurodollars-the-offshore-dollar/) and the [cross-currency basis](/en/analysis/the-cross-currency-basis/) all depend in part on the ability to reuse collateral. When the contract permits, the institution receiving a Treasury can pledge it again to borrow elsewhere. This practice, known as rehypothecation, helps explain how a limited stock of securities can support a much larger volume of lending.*

[Rehypothecation](https://www.federalreserve.gov/econres/notes/feds-notes/ins-and-outs-of-collateral-re-use-20181221.html) can start with a hedge fund borrowing from its broker against a Treasury bond. The broker then uses the same bond to borrow from a money market fund. Depending on the terms, that fund may also be able to reuse it. The hedge fund retains its economic exposure to the bond, which now backs several claims. Chains like this arise in [repo](/en/glossary/repo/) and securities lending.

## Collateral velocity

Manmohan Singh at the IMF borrowed an idea from monetary economics to measure how often a security changes hands. He divided the total value of collateral received by major intermediaries by the value originally supplied by hedge funds, pension funds, insurers and official institutions. At the end of 2007, ten to fifteen large banks received close to $10 trillion in collateral. The resulting ratio, known as collateral velocity, was about **3**. Each unit of collateral backed three obligations on average. The Fed developed a similar measure called the collateral multiplier.

<figure class="infographic">
<svg viewBox="0 0 720 300" role="img" aria-label="Rehypothecation chain: the same security backs several successive loans" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:ui-monospace,monospace">
  <rect width="720" height="300" fill="#0c0d10"></rect>
  <text x="32" y="38" fill="#f5f6f8" font-size="17" font-weight="700">A rehypothecation chain</text>
  <text x="32" y="59" fill="#8b909b" font-size="12">The same Treasury security backs several successive loans.</text>
  <rect x="40" y="110" width="150" height="70" rx="8" fill="none" stroke="#5eead4" stroke-width="1.5"></rect>
  <text x="115" y="140" fill="#f5f6f8" font-size="12" text-anchor="middle">Hedge fund</text>
  <text x="115" y="160" fill="#8b909b" font-size="10" text-anchor="middle">holds the security</text>
  <rect x="285" y="110" width="150" height="70" rx="8" fill="none" stroke="#f5b13d" stroke-width="1.5"></rect>
  <text x="360" y="140" fill="#f5f6f8" font-size="12" text-anchor="middle">Dealer</text>
  <text x="360" y="160" fill="#8b909b" font-size="10" text-anchor="middle">reuses the security</text>
  <rect x="530" y="110" width="150" height="70" rx="8" fill="none" stroke="#ff4d87" stroke-width="1.5"></rect>
  <text x="605" y="140" fill="#f5f6f8" font-size="12" text-anchor="middle">Money market fund</text>
  <text x="605" y="160" fill="#8b909b" font-size="10" text-anchor="middle">re-pledges it</text>
  <line x1="190" y1="145" x2="283" y2="145" stroke="#d6d9df" stroke-width="1.6" marker-end="url(#c1)"></line>
  <line x1="435" y1="145" x2="528" y2="145" stroke="#d6d9df" stroke-width="1.6" marker-end="url(#c1)"></line>
  <text x="237" y="135" fill="#8b909b" font-size="10" text-anchor="middle">loan 1</text>
  <text x="482" y="135" fill="#8b909b" font-size="10" text-anchor="middle">loan 2</text>
  <text x="360" y="232" fill="#d6d9df" font-size="12" text-anchor="middle">One source security, several claims secured in cascade.</text>
  <text x="360" y="260" fill="#ff4d87" font-size="12" text-anchor="middle" font-weight="700">velocity ≈ secured obligations / source collateral</text>
  <text x="360" y="284" fill="#8b909b" font-size="11" text-anchor="middle">End 2007: about $10 trillion received, velocity on the order of 3.</text>
  <defs><marker id="c1" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="#d6d9df"></path></marker></defs>
</svg>
<figcaption>The same security, pledged then re-pledged along a chain, backs several loans at once. Collateral velocity relates secured obligations to original collateral. Sources: IMF (Manmohan Singh), Federal Reserve.</figcaption>
</figure>

## When collateral stops circulating

After Lehman collapsed, investors supplied less collateral and dealers reused it less often. The IMF estimates that the two effects together took $4 to $5 trillion in collateral out of circulation. As tighter rules forced large banks to cut leverage and hold more capital, dealers had less room on their balance sheets to finance these trades.

Reuse picked up again as central banks reduced their holdings and dealers regained some of that capacity. The amount of business dealers can take on also affects repo rates, the basis trade and the cost of borrowing dollars through currency swaps.

<figure class="infographic">
<svg viewBox="0 0 720 290" role="img" aria-label="Collateral velocity by regime: before 2008, after Lehman, after balance-sheet tightening" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:ui-monospace,monospace">
  <rect width="720" height="290" fill="#0c0d10"></rect>
  <text x="32" y="38" fill="#f5f6f8" font-size="17" font-weight="700">The lubrication, by regime</text>
  <text x="32" y="59" fill="#8b909b" font-size="12">Intensity of collateral reuse. Qualitative markers. Source: IMF.</text>
  <text x="32" y="104" fill="#5eead4" font-size="12">BEFORE 2008</text>
  <rect x="270" y="92" width="380" height="24" fill="#5eead4" opacity="0.85"></rect>
  <text x="270" y="138" fill="#8b909b" font-size="11">high velocity, comparable to the circulation of money</text>
  <text x="32" y="168" fill="#ff4d87" font-size="12">AFTER LEHMAN</text>
  <rect x="270" y="156" width="210" height="24" fill="#ff4d87" opacity="0.85"></rect>
  <text x="270" y="202" fill="#8b909b" font-size="11">source collateral and velocity fall, about $4 to $5 trillion less</text>
  <text x="32" y="232" fill="#f5b13d" font-size="12">AFTER THE BALANCE-SHEET TIGHTENING</text>
  <rect x="270" y="220" width="300" height="24" fill="#f5b13d" opacity="0.8"></rect>
  <text x="270" y="266" fill="#8b909b" font-size="11">rebound, as dealer balance-sheet space frees up</text>
</svg>
<figcaption>Collateral reuse fell after 2008 under regulatory balance-sheet constraints, then turned back up as central banks reduced their footprint. Source: IMF (Singh), work on collateral velocity.</figcaption>
</figure>

## Who can claim the bond after a default?

A default anywhere along the chain can leave several firms waiting for the same bond. In 2008, clients of a failed broker lost access to collateral the broker had pledged elsewhere while the bankruptcy proceedings ran their course. In 2011, another broker collapsed after reusing client assets. Each extra link that makes borrowing easier in normal times gives a default another route to spread.

Regulators face a counting problem. A single bond can appear on several firms’ books, while financial stability statistics often omit information on who pledged it and who reused it. That makes it hard to reconstruct the full extent of borrowing against the bond.

## Why dealers matter across markets

A repo lets a dealer borrow against a Treasury. A hedge fund can use that financing to build up a large basis trade with little capital of its own. The same financing supports non-bank lenders and reaches offshore dollar markets. When access to dollars tightens, the effects can show up in the cross-currency basis. To judge how much funding the Treasury market can support, it helps to know how often dealers can put each bond back to work.

---

**Primary sources:** International Monetary Fund, Manmohan Singh, "Velocity of Pledged Collateral: Analysis and Implications" (Working Paper 11/256, 2011), "Collateral Reuse and Balance Sheet Space" (WP 17/113, 2017), "Collateral and Financial Plumbing" (Risk Books) and, with Goel, "The Pledged Collateral Market's Role in Transmission to Short-Term Market Rates" (2019); Singh and Aitken, "The Sizable Role of Rehypothecation in the Shadow Banking System" (2010); Federal Reserve, FEDS Notes, "The Ins and Outs of Collateral Re-use" (2018, Infante, Press, Strauss); Pozsar and Singh, "The Nonbank-Bank Nexus and the Shadow Banking System". Figures and markers verified one by one.
