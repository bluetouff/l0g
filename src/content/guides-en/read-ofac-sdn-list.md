---
title: "OFAC and the SDN List: can sanctions target code?"
description: "Check an OFAC listing, apply the 50 Percent Rule to multiple owners and follow the decisions concerning Tornado Cash and its immutable smart contracts."
summary: "OFAC administers US sanctions. An unlisted company can be blocked if one or more blocked persons own at least 50% in aggregate, directly or indirectly."
pubDate: 2026-06-21T17:00:00+02:00
updatedDate: 2026-12-31T14:55:13+01:00
sourceGuide: "ofac-sdn-list"
sourceUpdatedDate: 2026-12-31T14:55:13+01:00
tags: ["geopolitics", "sanctions", "crypto", "regulation", "methodology"]
category: crypto
draft: false
---

*Two shareholders each own a quarter of a company. Both are blocked under US sanctions. A search for the company’s name returns no results. Can a bank clear the payment on that basis?*

The US Treasury’s Office of Foreign Assets Control (OFAC) maintains the Specially Designated Nationals and Blocked Persons List, or SDN List. Check the [official listing](https://sanctionssearch.ofac.treas.gov/), then examine the ownership structure and the relevant sanctions programme.

## How the SDN List works

Property and interests in property of a blocked person must be [frozen](https://ofac.treasury.gov/faqs/9) when in the United States or in the possession or control of a US person. Blocking restricts transfers while ownership stays with the original holder.

[US persons](https://ofac.treasury.gov/faqs/11) include US citizens and permanent residents wherever located, people in the United States and US-incorporated entities including their foreign branches. Transactions with a blocked person are generally prohibited. Check the [applicable exemptions and authorisations](https://ofac.treasury.gov/faqs/4) under the specific programme.

A bank reviewing a payment needs to identify the parties, the owners and the jurisdiction of the transaction. A name match is only the first step.

## The trap: the 50 percent rule

In [OFAC’s example in FAQ 399](https://ofac.treasury.gov/faqs/399), the two stakes count together even if the owners are blocked under different sanctions programmes. **25% + 25% = 50%**. The company is therefore blocked under the rule even if its own name is absent from the list.

Stakes of 25% and 24% add up to 49%, below the threshold. Trace [indirect holdings](https://ofac.treasury.gov/faqs/401) as well. [Control alone](https://ofac.treasury.gov/faqs/398) does not automatically trigger the ownership rule.

## Beyond the SDN List

The SDN List is not OFAC's only instrument. Sectoral sanctions restrict certain activities without fully blocking an entity. Other non-SDN lists impose narrower restrictions. Secondary sanctions can target non-U.S. actors that deal with certain sanctioned parties by threatening their own access to the U.S. system.

The SDN List remains the sharpest tool: full blocking.

## The SDN List in the crypto era

A wallet address can be an [identifier linked to a blocked person](https://ofac.treasury.gov/faqs/562). OFAC cautions that the addresses it lists are not exhaustive. [Sanctions obligations](https://ofac.treasury.gov/faqs/560) apply to digital and traditional currency transactions alike.

A centralised [stablecoin](/en/guides/read-stablecoins-genius-act/) issuer may have the technical ability to freeze tokens such as [USDT](/en/glossary/usdt/). These [chokepoints](/en/glossary/chokepoint/) matter for enforcement. The legal duty of each participant depends on the applicable rules and facts.

## Tornado Cash: can OFAC sanction code?

OFAC listed the Ethereum mixer Tornado Cash on [August 8, 2022](https://ofac.treasury.gov/recent-actions/20220808) and [revised the designation on November 8](https://ofac.treasury.gov/recent-actions/20221108). Users challenged Treasury’s power to block the protocol’s immutable smart contracts.

On [November 26, 2024, in *Van Loon*](https://www.ca5.uscourts.gov/Opinions/pub/23/23-50669-CV0.pdf#page=2), the Fifth Circuit held that the immutable smart contracts at issue could not be owned. They fell outside the property that Treasury could block under the International Emergency Economic Powers Act (IEEPA). The court sent the case back to the district court.

On **March 21, 2025**, OFAC [removed Tornado Cash from the list](https://ofac.treasury.gov/recent-actions/20250321). In its [announcement that day](https://home.treasury.gov/news/press-releases/sb0057), Treasury described the removal as an exercise of its discretion.

On [April 28, 2025](https://app.midpage.ai/document/joseph-van-loon-v-department-1000437791608), the district court held that the case remained live despite the removal and granted the plaintiffs partial summary judgment on their Administrative Procedure Act claim. The court addressed the challenged designation on the facts before it.

<span id="what-this-changes-for-compliance-risk"></span>

## Checking counterparties after a delisting

For a later payment, check the status of the counterparty and its owners on the transaction date. The ruling concerned contracts whose operation no one could change. A service run by a company or controlled through administrator keys raises a different question.

## How to verify, step by step

Open [OFAC’s search tool](https://sanctionssearch.ofac.treas.gov/). For a wallet address, use the *ID #* field. [FAQ 594](https://ofac.treasury.gov/faqs/594) explains that this field requires an exact match. Record the date, identifiers, ownership findings and programme before deciding how to handle the payment.

A sanctions check reduces legal risk. It does not replace real risk analysis.

## Methodology

For historical transactions, use the dated records of designations and removals. The current entry shows present status. Read the court decisions separately to establish the scope of a ruling.

---

**Sources.** [OFAC’s 50 Percent Rule](https://ofac.treasury.gov/faqs/399), [Fifth Circuit opinion](https://www.ca5.uscourts.gov/Opinions/pub/23/23-50669-CV0.pdf#page=2), [March 21, 2025 removal](https://home.treasury.gov/news/press-releases/sb0057) and [April 28, 2025 district court order, reproduced text](https://app.midpage.ai/document/joseph-van-loon-v-department-1000437791608).
