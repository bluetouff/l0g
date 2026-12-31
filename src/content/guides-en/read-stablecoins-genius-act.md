---
title: "Stablecoins and the GENIUS Act: reading the promise of the digital dollar"
description: "A reference guide to stablecoins and the GENIUS Act: how a token holds its peg, what the July 2025 U.S. law actually requires, why an attestation is not an audit, how to read a reserve report, and why this $320 billion market has become a buyer of U.S. Treasury bills."
summary: "A payment stablecoin is a digital token backed one-for-one by a currency, usually the dollar, and redeemable at par. Its value depends on its reserves. The GENIUS Act, signed in July 2025, sets the U.S. federal framework for that promise."
pubDate: 2026-06-21T13:00:00+02:00
updatedDate: 2026-12-31T13:24:00+01:00
sourceGuide: "stablecoins-genius-act"
sourceUpdatedDate: 2026-12-31T13:24:00+01:00
tags: ["crypto", "stablecoins", "regulation", "macro", "methodology"]
category: crypto
draft: false
---

*When a dollar [stablecoin](/en/glossary/stablecoin/) trades below par, who can redeem it and how quickly can the issuer raise cash? The [GENIUS Act](/en/glossary/genius/) sets the US framework for that promise.*

In a simple model, the issuer receives one dollar, issues a token and holds the dollar or a liquid asset in reserve. The choice of assets matters most when many customers ask for their money back at once.

## How a stablecoin holds its peg

Consider a **hypothetical trade**. An investor eligible to redeem at par buys 1,000 tokens at $0.99 for $990. Collecting $1,000 from the issuer leaves **$10 before costs**. Fees, settlement delays and the risk of a failed redemption can erase that margin.

That is why reserve-backed stablecoins such as Tether's [USDT](/en/glossary/usdt/) or Circle's [USDC](/en/glossary/usdc/) differ radically from purely algorithmic models. Reserve-backed tokens depend on collateral. Algorithmic stablecoins tried to hold the peg through incentives and auxiliary tokens rather than equivalent reserves. TerraUSD's collapse in May 2022 showed what happens when that loop breaks.

The GENIUS Act draws the lesson: payment stablecoins require full reserves, effectively closing the door to a purely algorithmic payment-stablecoin model.

## Reserve and oversight requirements under the GENIUS Act

The [GENIUS Act, signed on July 18, 2025](https://www.govinfo.gov/content/pkg/PLAW-119publ27/html/PLAW-119publ27.htm), recognises three main routes. A subsidiary of an insured depository institution, a federally qualified issuer and a state-qualified issuer may answer to [different regulators](/en/guides/map-genius-act-stablecoin-regulators/).
[Section 4(a)](https://www.govinfo.gov/content/pkg/PLAW-119publ27/html/PLAW-119publ27.htm) requires **at least one-to-one** reserve coverage. Eligible assets include dollars, qualifying demand deposits and Treasury securities with an original or remaining maturity of **93 days or less**. Paragraph (2) generally prohibits pledging or reusing reserves, with limited exceptions for margin on qualifying transactions, standard custody services and liquidity needed to meet redemptions.

Issuers publish their reserve composition monthly. A registered public accounting firm examines the monthly report and management certifies its accuracy. [Section 4(a)(10)](https://www.govinfo.gov/content/pkg/PLAW-119publ27/html/PLAW-119publ27.htm) requires audited annual financial statements from issuers with **more than $50 billion** in consolidated outstanding issuance that are not already subject to reporting under Section 13(a) or 15(d) of the Exchange Act.

### The $10 billion supervision threshold

[Section 4(d) of the GENIUS Act](https://www.govinfo.gov/content/pkg/PLAW-119publ27/html/PLAW-119publ27.htm) applies when a state-qualified issuer’s consolidated outstanding issuance of the stablecoin **exceeds $10 billion**. Exactly $10 billion does not trigger the provision. At $10.1 billion, the relevant primary federal regulator may grant a waiver allowing state-only supervision. Without a waiver, the issuer has two options.

- Transition to the federal framework within **360 days** of crossing the threshold.
- Stop issuing immediately and wait until outstanding issuance falls **below** $10 billion before resuming.

If a **state-chartered depository institution** transitions, its state regulator and its own primary federal payment stablecoin regulator administer the framework jointly. For **other state-qualified issuers**, the state regulator coordinates with the OCC.

The [Act](https://www.govinfo.gov/content/pkg/PLAW-119publ27/html/PLAW-119publ27.htm) bars issuers from paying interest or yield solely for holding the token. On [October 21, 2026, the OCC announced its final rule](https://www.occ.treas.gov/news-issuances/news-releases/2026/nr-occ-2026-92.html) and confirmed that both that rule and the Act take effect on **January 18, 2027**.

## The evidentiary limits of reserve attestations

This is the point most commentary skips. A monthly reserve report is usually an attestation, not a full audit.

An attestation checks a specific fact at a specific date. It can confirm that declared reserves existed at that snapshot. It does not necessarily express an opinion on internal controls, continuous solvency, counterparty quality, or what happens between two reporting dates.

On [August 13, 2026, Tether announced](https://tether.io/news/tether-completes-the-largest-inaugural-financial-audit-in-history/) that KPMG US had completed an audit of Tether International’s financial statements for the year ended December 31, 2025. When comparing that audit with a reserve attestation, check the entity, the period and the scope of the accountant’s opinion.

## How to read a reserve

A reserve report must be read line by line. Not all “dollar” reserves are equal.

Short Treasury bills are liquid and close to risk-free. Bank deposits carry counterparty risk. [Repo](/en/glossary/repo/) exposure depends on collateral, tenor and counterparty. Money market funds add another layer of structure. Maturity matters because a reserve can be solvent on paper and still be hard to liquidate instantly.

In March 2023, [Circle disclosed](https://www.circle.com/pressroom/3-3-billion-of-usdc-reserve-risk-removed-dollar-de-peg-closes) that **$3.3 billion** of USDC reserves were held at Silicon Valley Bank. The bank’s closure put immediate access to those funds in doubt. Even with 100% backing, token holders can face liquidity risk.

## The mechanics of depeg risk

A depeg happens when the market doubts redemption at par. There are three main triggers.

The first is insufficient or illiquid reserves. The second is counterparty failure. The third is an algorithmic spiral, where the mechanism meant to support the token collapses as confidence disappears. In every case, the immediate mechanism is a run: too many holders try to exit at once and the reserve cannot meet the demand cleanly.

The analogy with banking is obvious, except that stablecoin holders do not automatically receive deposit insurance or central-bank lender-of-last-resort protection.

## The macro angle: stablecoins as Treasury buyers

At **December 31, 2025**, [Tether reported](https://tether.io/news/tether-delivers-10b-profits-in-2025-6-3b-in-excess-reserves-and-record-141-billion-exposure-in-u-s-treasury-holdings/) more than **$122 billion** in direct US Treasury holdings. Its total exposure of over **$141 billion** also included indirect positions such as overnight reverse repos. Adding those two figures would count the direct holdings twice.

A [BIS working paper](https://www.bis.org/publications/working-paper-1270-stablecoins-and-safe-asset-prices) using daily data from January 2021 to March 2026 links stablecoin inflows to lower yields on three-month Treasury bills. The authors find the effect is concentrated at short maturities.

The same logic also creates a risk. If stablecoins become a buyer of Treasury bills when they grow, a large redemption wave can turn them into a forced seller of Treasury bills at the worst possible moment. The stability of payment tokens and the liquidity of the Treasury bill market are now connected.

## GENIUS and MiCA: two regulatory models

The European Union's [MiCA framework](/en/guides/decode-mica-crypto-regulation/) also imposes reserve and redemption requirements for e-money tokens and asset-referenced tokens. Both regimes ban interest paid directly to stablecoin holders.

Under [Article 23](https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-23-restrictions-issuance-asset) and [Article 58(3)](https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-58-specific-additional-obligations), MiCA uses two payment measures for ARTs and certain EMTs. Both the transaction count and aggregate value must exceed the specified thresholds for the restriction on new issuance to apply.

## How to read the risk in practice

Start with the monthly reserve report: composition, Treasury bill share, deposit share, repo share, maturity and counterparties. Then check whether the report is an attestation or an audit, and which firm performed it. Verify the issuer's regulatory status under the GENIUS Act and MiCA. Check market history: capitalisation, peg deviations, redemption depth and chain concentration. Finally, be suspicious of yield promises: the GENIUS Act bans issuer interest to holders, so any yield offered by an intermediary means the risk has moved, not disappeared.

## Methodology

Reserve figures refer to the dates stated and are attributed to the issuers. Match the reporting dates and separate direct holdings from indirect exposures before comparing portfolios.

---

**Sources.** [US statute](https://www.govinfo.gov/content/pkg/PLAW-119publ27/html/PLAW-119publ27.htm), [EU regulation](https://eur-lex.europa.eu/eli/reg/2023/1114/2024-01-09), [Tether report](https://tether.io/news/tether-delivers-10b-profits-in-2025-6-3b-in-excess-reserves-and-record-141-billion-exposure-in-u-s-treasury-holdings/), [Circle statement](https://www.circle.com/pressroom/3-3-billion-of-usdc-reserve-risk-removed-dollar-de-peg-closes) and [BIS working paper](https://www.bis.org/publications/working-paper-1270-stablecoins-and-safe-asset-prices).
