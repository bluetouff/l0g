---
title: "MiCA, acronym by acronym: decoding Europe's crypto rulebook"
description: "How MiCA classifies ARTs, EMTs and service providers, which authority supervises each and how to test the two thresholds for suspending issuance."
summary: "MiCA uses different tests for the size of a service provider, the significance of a token and its use for payments. Each has its own measurement period and thresholds."
pubDate: 2026-06-21T18:00:00+02:00
updatedDate: 2026-12-31T13:24:00+01:00
sourceGuide: "mica-sigle-par-sigle"
sourceUpdatedDate: 2026-12-31T13:24:00+01:00
tags: ["crypto", "regulation", "stablecoins", "europe", "methodology"]
category: crypto
draft: false
---

*Suppose a [stablecoin](/en/glossary/stablecoin/) is used for 1.2 million payments a day. Whether the issuer must pause issuance also depends on the value of those payments, the currency area and the period being measured.*

The EU’s [Markets in Crypto-Assets Regulation](https://eur-lex.europa.eu/eli/reg/2023/1114/2024-01-09) classifies tokens and sets out requirements for firms providing services. Start by identifying the token, then the service provider.

## The three asset categories

Everything begins with classification. MiCA divides crypto-assets into three groups.

The first group is **e-money tokens**, or EMTs: tokens that reference one official currency. The second is **asset-referenced tokens**, or ARTs: tokens that reference a basket of currencies, commodities such as gold, other crypto-assets, or a combination of assets. The third is the residual category of “other crypto-assets,” including many utility tokens.

One detail matters: the word “stablecoin” is not the legal category. In MiCA, stablecoins are mostly captured through EMTs and ARTs. Financial instruments already covered by MiFID are outside the regime, and non-fungible tokens are in principle excluded unless they are issued in a way that makes them functionally interchangeable.

## EMTs and ARTs: the two MiCA stablecoins

An **EMT** tracks a single official currency. Under [Article 49](https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-49-issuance-and-redeemability-e), holders can redeem at par at any time.

An **ART** can reference a basket of assets. [Article 39](https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-39-right-redemption) provides for payment at the market value of the referenced assets or delivery of those assets. That distinction matters when the reserve portfolio differs from the reference basket.

## CASP: the licence to operate

A **CASP** provides crypto-asset services such as trading or custody. [Articles 59 and 60 of MiCA](https://eur-lex.europa.eu/eli/reg/2023/1114/2024-01-09) distinguish authorisation from the notification procedure available to certain financial institutions for specific services.

Under [Article 85](https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-85-identification-significant-crypto), a provider is significant if it averages **at least 15 million active users in the EU**. Add the daily active user counts for the previous calendar year and divide by the number of days in that year. An average of exactly 15 million qualifies. A single day at that level tells you little about the annual average.

## Responsibilities of national authorities, the EBA and ESMA

Supervision is divided, which is a common source of confusion.

The national competent authority, or **NCA**, authorises CASPs and ART issuers in its jurisdiction and grants the European passport. The **European Banking Authority**, or EBA, directly supervises issuers of significant stablecoins and sets prudential standards for reserves and capital. The **European Securities and Markets Authority**, or ESMA, covers market conduct, non-stable tokens, CASPs and market abuse. ESMA also maintains the central registers of white papers, authorised service providers and non-compliant entities.

In practice, ESMA's register is the starting point for verification.

## When payment volumes require a pause in issuance

[Article 23](https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-23-restrictions-issuance-asset) covers ARTs. [Article 58(3)](https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-58-specific-additional-obligations) extends it to EMTs denominated in a currency that is not an official currency of any EU member state, such as the US dollar. For a given token, isolate transactions that use it as a means of exchange within a single currency area. Estimate the average daily transaction count and average daily aggregate value over the quarter.

The averages must exceed **both one million transactions and €200 million per day**. With daily averages of 1.2 million payments and €180 million in total value, only the count exceeds its threshold. At €220 million for the same daily count, both thresholds are exceeded. The issuer must stop issuing the token and submit a plan to the competent authority within **40 working days** of crossing the thresholds.

The ordinary [Article 43](https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-43-classification-asset-referenced) procedure for classifying an ART as significant requires **at least three criteria** during the first reporting period after authorisation or white paper approval, or over at least two consecutive reporting periods. More than 10 million holders and a market capitalisation above €5 billion together meet just two criteria.

## End of national transition periods

The ART and EMT provisions have applied since June 30, 2024, and most other provisions since December 30, 2024. National transitional arrangements for existing providers ended [by July 1, 2026](https://www.esma.europa.eu/sites/default/files/2026-06/ESMA75-113276571-1710_Public_Statement_MiCA_transitional_period_ends.pdf). Check the [ESMA register](https://www.esma.europa.eu/esmas-activities/digital-finance-and-innovation/markets-crypto-assets-regulation-mica) for the firm and the services it can offer.

## MiCA and GENIUS: two regulatory philosophies

The US [GENIUS Act](/en/guides/read-stablecoins-genius-act/) uses consolidated outstanding issuance to determine the supervisory regime for certain issuers. Article 23 of MiCA measures payments. The same tokens can change hands several times a day.

## Blind spots

MiCA does not solve everything. Truly decentralised finance with no identifiable intermediary is mostly outside the framework for now, and the Commission still needs to design a dedicated regime. Calling a token an NFT does not automatically remove it from MiCA if it is issued in a large interchangeable series. Transition periods differ by member state, creating uneven protection and potential regulatory arbitrage. The overlap with payment services law also complicates EMT issuance.

Classification is not credit analysis. MiCA tells you where an asset sits in the regulatory grid; it does not tell you whether the issuer is sound.

## How to read it in practice

Start with the asset category: EMT, ART or other crypto-asset. Then check the ESMA register to verify whether the issuer or service provider is authorised and by which national authority. For a stablecoin, check whether EBA significance thresholds apply and whether the Article 23 payment thresholds apply. Finally, separate regulatory status from issuer risk: the quality of the reserve still needs its own analysis.

The European passport improves access. It does not replace due diligence.

## Methodology

This guide is based on primary sources: Regulation (EU) 2023/1114 on markets in crypto-assets, ESMA registers and implementation statements, EBA technical standards for ART and EMT issuers, and official application and transition calendars. Thresholds, dates and categories were checked against those sources. Practical MiCA analysis on l0g starts with the ESMA register, identifies the asset class, checks authorisation and competent authority, and separates regulatory status from issuer quality.

---

**Main sources:** Regulation (EU) 2023/1114 on markets in crypto-assets (MiCA), Titles II to VII; ESMA MiCA pages and registers; EBA technical standards for significant ART and EMT issuers; official implementation calendar, including stablecoin rules from June 30, 2024, full regime from December 30, 2024, and Article 143 transition cliff no later than July 1, 2026.
