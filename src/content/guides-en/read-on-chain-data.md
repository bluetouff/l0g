---
title: "Reading blockchain data and its blind spots"
description: "A reference guide to on-chain data: public permanent ledgers versus delayed regulatory filings, how to read activity (active addresses, exchange flows), valuation metrics (realised cap, MVRV, SOPR, NVT), DeFi TVL and its double-counting traps, and the blind spots that make interpretation hard."
summary: "On-chain data is the set of transactions and balances publicly recorded on a blockchain. It is radically transparent and near real-time, but it requires metrics and labelling heuristics: active addresses, exchange flows, MVRV, SOPR and TVL are useful only if one remembers that an address is not an identity and most trading still occurs off-chain."
pubDate: 2026-06-29T19:30:00+02:00
updatedDate: 2026-12-31T19:26:38+01:00
sourceGuide: "lire-la-donnee-on-chain"
sourceUpdatedDate: 2026-12-31T19:26:38+01:00
tags: ["crypto", "on-chain", "data"]
category: crypto
draft: false
---

*Portfolios disclosed to the SEC provide a snapshot at a given date. A public blockchain records activity as successive blocks are added. The ledger lets you follow transfers between addresses. Identifying who controls those addresses and interpreting the transfers takes another step.*

## The public permanent ledger

A public blockchain records validated transfers, including amounts, addresses and timing. A [Form 13F](/en/guides/how-to-analyze-sec-13f-filings/) provides a different kind of evidence. [Institutional investment managers that meet the SEC’s filing criteria](https://www.sec.gov/rules-regulations/staff-guidance/frequently-asked-questions-about-form-13f) report their quarter-end holdings in Section 13(f) securities. The filing describes positions at a particular date. The blockchain records individual transfers as they occur.

Two accounting models matter. Bitcoin uses UTXOs, unspent transaction outputs: a balance is the sum of fragments received and not yet spent. Ethereum uses an account model, closer to a balance ledger and better suited to smart contracts. This difference shapes which metrics are native and which are approximate.

The promise is powerful: an open, permissionless audit trail. The problem is interpretation. Complete data is not interpreted data.

## Reading activity: addresses, transactions, flows

The most cited activity metric is active addresses: addresses that sent or received a transaction over a period. It approximates network use, but it is not a user count. One person can control hundreds of addresses, while an exchange can aggregate millions of users behind a cluster of addresses.

Transaction count and volume have the same problem. A Bitcoin transaction can return change to the sender. Exchange internal transfers can inflate activity without representing economic usage. That is why data providers publish adjusted versions, removing transfers between addresses controlled by the same entity or very short-lived outputs. Without adjustment, you are measuring noise.

An exchange reserve is the sum of balances the provider assigns to that exchange. [Glassnode](https://research.glassnode.com/exchange-metrics/) explains how it identifies and clusters addresses. Adding addresses or revising labels can change the published balance, including the historical series. A transfer to a custodian, for example to hold assets for an ETF, can move a balance from one address group to another. Use the same series and wallet coverage to compare two dates. To interpret an outflow, check the destination and who controls the two addresses.

## Valuation: realised cap, MVRV, SOPR, NVT

On-chain data makes possible a kind of valuation that does not exist in traditional markets: an estimate of the market's cost basis.

Realised capitalisation values each coin at the price when it last moved on-chain, not at today's price. Dividing market capitalisation by realised capitalisation gives **MVRV**, a proxy for the market's average unrealised profit or loss. Introduced by Murad Mahmudov and David Puell in 2018, it is a regime indicator. Above roughly **3.5**, Bitcoin has historically been in euphoric territory; below **1**, the average holder is underwater, a zone often associated with capitulation and accumulation.

SOPR, the spent output profit ratio, asks whether coins moved on a given day were spent in profit or loss. A value above **1** means coins moved at a profit; below **1**, at a loss. NVT compares market capitalisation to on-chain transaction volume, roughly like a price-to-activity multiple.

None of these ratios should be read alone or across assets without context. Bitcoin and Ethereum do not play the same role, and the same level can mean different things on different networks.

<figure class="guide-figure">
  <div class="gf-title">Bitcoin’s market value relative to cost</div>
  <div class="gf-unit">MVRV = market capitalisation ÷ realised capitalisation</div>
  <dl class="gf-roster">
    <div><dt>Below cost</dt><dd>&lt; 1×</dd></div>
    <div><dt>At cost</dt><dd>1×</dd></div>
    <div><dt>Historical exuberance</dt><dd>≈ 3.5×</dd></div>
  </dl>
  <figcaption>A ratio of one puts market value at realised cost. Higher historical readings are reference points, not trading rules. Source · Glassnode and Newhedge.</figcaption>
</figure>

## DeFi: TVL and double counting

Total value locked (TVL) is an estimate, in dollars, of tokens deposited in protocols. [DefiLlama’s definitions](https://docs.llama.fi/analysts/data-definitions) explain how its aggregates handle receipt tokens redeposited into another protocol. Keep the chain coverage and **Doublecount** setting fixed when comparing dates.

Consider **100 tokens** deposited at **$10** each. If their price rises to **$12**, TVL rises from **$1,000 to $1,200** even though nobody adds a token. If another protocol takes the corresponding receipt tokens as collateral, the double-count setting determines whether their value also appears in the aggregate. [Stablecoin](/en/glossary/stablecoin/) market capitalization measures the value of the outstanding supply, which covers a different set of balances.

## The limits of public transaction records

This is the core issue. A blockchain shows all transactions, but it does not show identity.

An address is not a person. Address clustering depends on probabilistic heuristics. Exchange clusters can contain tens of millions of addresses and grow constantly. Entity labels are not facts; they are provider inferences. A token balance also does not prove that the off-chain asset or legal title exists: the [RealT liquidation case](/en/analysis/realt-liquidation-token-without-the-deed/) shows why the legal bridge must be checked separately.

Most trading also remains off-chain. A spot trade inside a centralised exchange updates an internal ledger, not the public blockchain. The chain sees deposits and withdrawals, not the internal order book. Reading only on-chain data is like watching a building's entrances and exits without seeing what happens inside.

Labels are also revised. Glassnode warns that exchange-balance series can change as labels improve. Two providers can publish different exchange reserve numbers for the same day.

Wrapped assets, bridges, layer-2s and lost coins add more distortion. Stablecoin supply issued by an issuer is not always active circulating supply. The data is exhaustive, but interpretation never is.

## Reading on-chain data in practice

Use block explorers for raw truth. Use Glassnode, CryptoQuant, DefiLlama, Dune, Nansen or Arkham for interpreted views, knowing each provider has assumptions. For continuous monitoring, l0g aggregates signals in its [dashboards](/en/dashboards/).

The method is simple: seek convergence, not one metric. Falling exchange reserves, low MVRV and SOPR below **1** together tell a stronger story than any single line. Always compare a metric to the same asset's own history. And cross on-chain data with macro liquidity, because crypto remains highly sensitive to global liquidity conditions.

## The core lesson

The blockchain made public what traditional finance often hides: balances, transactions and flows. But it did not abolish opacity. It moved opacity into labelling heuristics, off-chain settlement and calculation conventions. Reading on-chain data means knowing exactly where the data stops and interpretation begins.

---

## Sources

- [Glassnode research on exchange metrics and address clustering](https://research.glassnode.com/exchange-metrics/)
- [Glassnode documentation for active addresses, MVRV, SOPR, NVT and realised price](https://docs.glassnode.com/basic-api/endpoints/indicators)
- [Newhedge on the MVRV ratio and its origin](https://newhedge.io/bitcoin/mvrv)

- [DefiLlama, TVL definitions and the Doublecount setting](https://docs.llama.fi/analysts/data-definitions).

- [Bitget Academy on exchange reserves and interpretation limits](https://www.bitget.com/academy/btc-exchange-reserve)
