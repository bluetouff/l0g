---
title: "Cryptographic debt: how much will banks pay for the post-quantum migration?"
seoTitle: "Banks and the cost of post-quantum migration | l0g"
ogTitle: "Banks’ cryptographic debt"
description: "Boston Consulting Group puts banks’ post-quantum migration at $12bn or $25bn depending on the pace. A trial on T2 shows where the work lies."
pubDate: "2027-01-02T00:00:00+01:00"
tags: ["banks", "payments", "cybersecurity", "cryptography", "quantum", "BIS"]
draft: false
ogImage: "/illustrations/news/dette-cryptographique-banques-2027-01-02.jpg"
ogLayout: "immersive"
sourceArticle: "dette-cryptographique-banques"
sourceUpdatedDate: "2027-01-02T00:00:00+01:00"
---

**The signature passed. The money stayed put. In a trial on the Eurosystem’s T2 payment system, a liquidity transfer signed with post-quantum cryptography cleared a gateway check. The matching certificate was absent from T2’s reference data. As expected in that test, the instruction stopped short of settlement.** [S01](#source-S01)

The distance between an accepted message and a completed payment helps explain the cost of the upgrade. Boston Consulting Group (BCG) puts the global banking bill at **about $12 billion for an orderly transition and $25 billion for a faster one**, according to the *Financial Times*. Those two scenarios cover banks. The wider cost across finance, including the operators of shared market infrastructure, remains unquantified in the sources reviewed here. [S02](#source-S02) [S03](#source-S03)

## A payment instruction travels with its proof

An encrypted connection starts with the two ends establishing the secrets they need to protect communications. A digital signature serves a different purpose. A recipient uses a recognised verification key to check where a payment instruction came from and whether it has changed. A certificate helps tie the key to an identity. Settlement comes once the system’s checks have been satisfied and funds move between participants’ accounts. [Post-quantum cryptography](/en/glossary/cryptographie-postquantique/) supplies replacements for some of the mechanisms behind those protections. The new methods run on conventional computers and are designed to withstand known quantum threats. [S01](#source-S01) [S04](#source-S04) [S05](#source-S05)

<figure style="max-width:450px;margin:1.55rem auto 1.65rem;padding-bottom:0.35rem;">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 390 260" style="width:100%;height:auto;display:block;" role="img" aria-labelledby="pqc-transfer-title pqc-transfer-desc">
<title id="pqc-transfer-title">One instruction, two protections</title>
<desc id="pqc-transfer-desc">A bank signs a payment instruction. An encrypted channel carries it to a gateway, which checks the signature. The payment system settles the transfer once it has carried out its own checks. Software, key modules and certificates have to move with the payment chain.</desc>
<rect x="1" y="1" width="388" height="258" rx="13" fill="var(--color-surface)" stroke="var(--color-line-strong)"/>
<g font-family="system-ui, sans-serif" font-weight="400" fill="var(--color-bright)">
<text x="19" y="32" font-size="19">One instruction, two protections</text>
<path d="M19 48H371" fill="none" stroke="var(--color-line)"/>
<g text-anchor="middle" font-size="17">
<text x="66" y="72">Bank</text>
<text x="195" y="72">Gateway</text>
<text x="324" y="72">Operator</text>
</g>
<rect x="62" y="94" width="136" height="57" rx="18" fill="var(--color-topic-blue)" fill-opacity=".08" stroke="var(--color-topic-blue)" stroke-opacity=".53"/>
<path d="M89 110H171M218 110H301" stroke="var(--color-signal)" fill="none" stroke-width="1.7" stroke-linecap="round"/>
<path d="m164 105 6 5-6 5m130-10 6 5-6 5" stroke="var(--color-signal)" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
<g fill="var(--color-surface)" stroke="var(--color-line-strong)">
<circle cx="66" cy="111" r="22"/><circle cx="195" cy="111" r="22"/><circle cx="324" cy="111" r="22"/>
</g>
<g fill="none" stroke="var(--color-signal)" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round">
<path d="M58 121h12l5-5v-15H58z M70 121v-5h5m-13-10h8m-8 5h8"/>
<path d="M188 103h14v16h-14z m-3 4v-7h6m8 0h6v7m0 8v7h-6m-8 0h-6v-7m6-4 3 3 5-6"/>
<path d="M313 107l11-6 11 6zm2 3h18m-15 0v9m6-9v9m6-9v9m-17 2h22"/>
<path d="M122 103h18v13h-18zm0 1 9 6 9-6"/>
</g>
<text x="132" y="141" text-anchor="middle" fill="var(--color-topic-blue)" font-size="16">Encrypted link</text>
<g text-anchor="middle" fill="var(--color-muted)" font-size="16">
<text x="66" y="172">Signs the order</text>
<text x="195" y="172">Checks signature</text>
<text x="324" y="172">Settles transfer</text>
</g>
<path d="M66 180v22m129-22v22m129-22v22" stroke="var(--color-amber)" stroke-opacity=".7" stroke-dasharray="2 3" fill="none"/>
<rect x="11" y="204" width="368" height="43" rx="9" fill="var(--color-amber)" fill-opacity=".065" stroke="var(--color-amber)" stroke-opacity=".54"/>
<path d="M129 206v39m132-39v39" stroke="var(--color-amber)" stroke-opacity=".31" fill="none"/>
<g text-anchor="middle" font-size="16" fill="var(--color-bright)">
<text x="66" y="231">Key module</text>
<text x="195" y="231">Verifier</text>
<text x="324" y="231">Certificates</text>
</g>
<text x="195" y="196" text-anchor="middle" fill="var(--color-amber)" font-size="15.5" stroke="var(--color-surface)" stroke-width="5" paint-order="stroke">Shared upgrades</text>
</g>
</svg>
<figcaption>A schematic interbank transfer based on Project Leap, phases 1 and 2. <a href="#source-S04">S04</a> <a href="#source-S01">S01</a></figcaption>
</figure>

That division of work shaped Project Leap. In 2023, the Bank for International Settlements’ Innovation Hub tested the confidentiality of messages between two central banks. Its second phase, published in December 2025, focused on signatures in an existing T2 test environment. The Bank of France, Bank of Italy, Deutsche Bundesbank, Nexi-Colt and Swift worked on the trial, which involved participant interfaces, network providers and the payment system’s gateway. A test of interoperability between different software libraries succeeded. The missing certificate in T2’s reference data showed how much still had to line up before settlement. [S01](#source-S01) [S04](#source-S04)

The test also put two numbers on signature verification. It took **28.1 milliseconds on average with the conventional method and 209.9 milliseconds with the post-quantum method tested**. The experiment used software-generated keys. The researchers called for more testing with hardware that protects cryptographic keys and with different payment flows. An operator sizing a live service still needs to see how this step behaves alongside the other checks under peak load. [S01](#source-S01)

## A bank’s schedule is also its suppliers’ schedule

A bank may know every application it runs and still have to wait for a supplier to ship a compatible product. If the network, signing software and receiving system upgrade on different schedules, the bank must account for the period when old and new systems coexist and demonstrate that messages still get through. The Leap team found that supporting hybrid signatures, which combine two generations of protection, would require substantial changes to the system it tested. A supplier can ship its component before the participants are ready to switch. [S01](#source-S01) [S06](#source-S06)

The European Banking Authority received responses from **85 European banks** in August and September 2026. It reported that **66%** were aiming for 2030 for critical or high-risk uses. At the time of the survey, **8%** said their roadmap was already operational, and **73%** had at most informal knowledge of their suppliers’ schedules. These are banks’ own descriptions of their preparations. The stage of the work tells a supervisor more than a target date alone. [S07](#source-S07)

Recovery is part of the test for a payments operator. If a switchover interrupts the chain, the institution needs to establish which instructions were accepted, which settled and which can safely be sent again. Close to a payment deadline, a queue can delay funds that other participants were counting on for payments of their own. The timing and availability of settlement matter even when the money is there, as our [analysis of a cyber bank run](/en/analysis/cyber-bank-run/) explains. [S06](#source-S06) [S08](#source-S08)

Securities markets have another timing dependency. In a delivery-versus-payment transaction, the Eurosystem’s T2S platform makes delivery of the securities conditional on payment, and vice versa. A migration rehearsal has to cover both legs and the participants that feed them. That follows from the design of T2S. The Leap measurements came from a separate system, T2. [S01](#source-S01) [S15](#source-S15)

## An orderly upgrade can use the replacement cycle

Routine equipment and contract renewals give institutions a window to migrate. A bank can use a planned gateway replacement to qualify the new connection and test it with other participants. On a tighter timetable it may have to retire equipment early, put more teams on the job at once or keep an interim arrangement running while a supplier catches up. Even an easy software update can require a joint recovery exercise and time reserved with several operators. These are ways the same migration can become more expensive when the timetable shrinks. [S01](#source-S01) [S06](#source-S06) [S09](#source-S09)

The bill is also divided between institutions. A payment system operator has to fund upgrades to the shared infrastructure and coordinate tests with its members. Each bank has to adapt its own connection. A vendor can ship one release to many clients, while each client still has to test its interfaces on its own timetable. Pricing the programme means separating shared work from local integration and identifying the upgrades already due under routine replacement plans. [S01](#source-S01) [S06](#source-S06)

The **$12 billion and $25 billion** estimates come from the same consultancy. The public documents reviewed here give neither a detailed timetable for each banking scenario nor a breakdown of the work that would have gone ahead anyway. In a separate publication, BCG put the cost of a one-off, multiyear migration at **2.5% to 5% of one year’s IT spending** for a company. That provides context for the consultancy’s estimate. Actual annual spending by banks and the cost of shared infrastructure still need separate evidence. [S02](#source-S02) [S03](#source-S03) [S09](#source-S09)

The US federal government offers a comparison from a different kind of buyer. In July 2024, the Office of Management and Budget and the Office of the National Cyber Director estimated that migrating priority federal systems over **2025–2035** would cost **$7.1 billion in 2024 dollars**, with national security systems to be costed separately. The report flagged uncertainty in the asset inventory and the difficulty of counting equipment that would need replacement. Our [investigation into the US federal migration](/en/analysis/america-digital-secrets-post-quantum-migration/) explains where that figure comes from. Adding it to the banking estimates would mix federal government spending and a global industry projection. [S10](#source-S10)

## The deadline depends on the system

The G7 Cyber Expert Group points to **2030–2032** as an indicative window for the most critical financial systems and cites **2035** as a broad planning benchmark. In Europe, technical rules under [DORA](/en/glossary/dora/) require entities in scope to lay out how they will update cryptography as risks change, adopt mitigating measures and monitor systems when an update is unavailable, and manage keys throughout their lifetime. Those requirements sit alongside the G7’s planning horizons. On 9 December 2026, Frank Elderson said the ECB had started talking with banks to assess their preparations and plan supervisory follow-up. [S06](#source-S06) [S08](#source-S08) [S11](#source-S11)

In the US, NIST issued its first three final standards in August 2024. Its revised schedule now plans to generally disallow the affected public-key mechanisms after the end of **2032**, with earlier milestones for some uses and exceptions for certain operations on previously protected data. On **30 December 2026**, the NSA and four other federal bodies reiterated their call to accelerate migration for sensitive information and systems. The NSA’s CNSA 2.0 programme addresses US national security systems. An international bank has to reconcile the rules that apply to the systems it runs with the dates its counterparties can deliver. [S05](#source-S05) [S12](#source-S12) [S13](#source-S13) [S14](#source-S14)

Money spent on [cryptographic agility](/en/glossary/agilite-cryptographique/) can make the next change cheaper. It pays for the ability to replace a protection while keeping the systems that use it. A bank can test that ability with its counterparties by following an instruction all the way to settlement and rehearsing recovery. A certificate, piece of equipment or contract without a reliable path to replacement leaves part of the bill for later. [S01](#source-S01) [S06](#source-S06) [S11](#source-S11)

## Sources

<ol class="sources-list" role="list">
<li id="source-S01"><span class="source-meta">S01 · BIS Innovation Hub · Published : 2025-12-11 · Accessed : 2027-01-02</span><a href="https://www.bis.org/publications/project-leap-phase-2-quantum-proofing-payment-systems.pdf" target="_blank" rel="noopener noreferrer">Project Leap, phase 2 · Signatures in a payment system</a><details><summary>Passages and scope</summary><p>Sections 3–5 and Graph 5. T2 test setup, message processing, missing certificate in the reference data, verification times and benchmark limits.</p></details></li>
<li id="source-S02"><span class="source-meta">S02 · Financial Times · Published : 2026-12-03 · Accessed : 2027-01-02</span><a href="https://www.ft.com/content/be0d5e23-34eb-475b-aa24-fe9092d4145b" target="_blank" rel="noopener noreferrer">The banking bill for accelerating the security overhaul</a><details><summary>Passages and scope</summary><p>Both estimates are attributed to BCG. Subscription article. The relevant numerical passages were also read in a syndication and cross-checked against S03.</p></details></li>
<li id="source-S03"><span class="source-meta">S03 · S&amp;P Global Market Intelligence · Published : 2026-12-14 · Accessed : 2027-01-02</span><a href="https://www.spglobal.com/market-intelligence/en/news-insights/articles/2026/12/banks-timely-preparation-for-quantum-risk-is-critical-ing-ciso-110589132" target="_blank" rel="noopener noreferrer">Banks’ readiness and BCG’s two cost scenarios</a><details><summary>Passages and scope</summary><p>Passage on the cost and pace of the switch. S&amp;P Global reports the same BCG estimate cited by the Financial Times.</p></details></li>
<li id="source-S04"><span class="source-meta">S04 · BIS Innovation Hub · Published : 2023-06-05 · Accessed : 2027-01-02</span><a href="https://www.bis.org/publications/project-leap-phase-1-quantum-proofing-financial-system" target="_blank" rel="noopener noreferrer">Project Leap, phase 1 · Securing the channel</a><details><summary>Passages and scope</summary><p>Experiment on keeping messages between two central banks confidential. Phase 2 addresses signatures.</p></details></li>
<li id="source-S05"><span class="source-meta">S05 · NIST · Published : 2024-08-13 · Accessed : 2027-01-02</span><a href="https://csrc.nist.gov/projects/post-quantum-cryptography" target="_blank" rel="noopener noreferrer">The post-quantum project and standards FIPS 203, 204 and 205</a><details><summary>Passages and scope</summary><p>Date of the three final standards. The revised transition schedule is in S12.</p></details></li>
<li id="source-S06"><span class="source-meta">S06 · G7 Cyber Expert Group · Published : 2026-01-12 · Accessed : 2027-01-02</span><a href="https://home.treasury.gov/system/files/136/G7-CEG-Quantum-Roadmap.pdf" target="_blank" rel="noopener noreferrer">Financial sector transition roadmap</a><details><summary>Passages and scope</summary><p>Coordination and testing phases. Page 4 describes the indicative 2030–2032 window for the most critical systems and the broader 2035 benchmark.</p></details></li>
<li id="source-S07"><span class="source-meta">S07 · European Banking Authority · Published : 2026-11 · Accessed : 2027-01-02</span><a href="https://eba.europa.eu/sites/default/files/2026-11/828f300c-6a34-45c0-bbad-82ea626bf8fa/Risk%20Assessment%20Report%20-%20Autumn%202026_0.pdf" target="_blank" rel="noopener noreferrer">Risk assessment report · Post-quantum readiness</a><details><summary>Passages and scope</summary><p>Report dated November. Pages 41–43, Figures 36–40 and accompanying text. Page 77 gives the survey dates and sample. The percentages follow the EBA’s reported aggregates.</p></details></li>
<li id="source-S08"><span class="source-meta">S08 · European Union · Published : 2024-06-25 · Accessed : 2027-01-02</span><a href="https://eur-lex.europa.eu/eli/reg_del/2024/1774/oj/eng" target="_blank" rel="noopener noreferrer">DORA · Delegated regulation on ICT risk management</a><details><summary>Passages and scope</summary><p>Articles 6 and 7 cover cryptographic controls and the key lifecycle. Article 17 covers change management and fallback procedures.</p></details></li>
<li id="source-S09"><span class="source-meta">S09 · Boston Consulting Group · Published : 2026-12-15 · Accessed : 2027-01-02</span><a href="https://www.bcg.com/publications/2026/ai-accelerates-post-quantum-cryptography-migration" target="_blank" rel="noopener noreferrer">Company-wide cost estimate and migration dependencies</a><details><summary>Passages and scope</summary><p>The 2.5% to 5% benchmark uses one year’s IT spending and draws on comparable technology migrations. It is a one-off, multiyear investment. The publication does not set out the banking model reported in S02.</p></details></li>
<li id="source-S10"><span class="source-meta">S10 · OMB and ONCD · Published : 2024-07 · Accessed : 2027-01-02</span><a href="https://bidenwhitehouse.archives.gov/wp-content/uploads/2024/07/REF_PQC-Report_FINAL_Send.pdf" target="_blank" rel="noopener noreferrer">Report to Congress on the cost of the federal migration</a><details><summary>Passages and scope</summary><p>Pages 10–12. Initial estimate in 2024 dollars for priority federal systems, uncertainty over hardware replacement and separate budget estimates for national security systems.</p></details></li>
<li id="source-S11"><span class="source-meta">S11 · ECB · Published : 2026-12-09 · Accessed : 2027-01-02</span><a href="https://www.bankingsupervision.europa.eu/press/speeches/date/2026/html/ssm.sp261209~f9285d8a10.en.html" target="_blank" rel="noopener noreferrer">Frank Elderson on bank resilience and the transition</a><details><summary>Passages and scope</summary><p>Remarks at the Grand Continent Summit. Passages on supervisory discussions with banks, cryptographic agility and multiyear investment.</p></details></li>
<li id="source-S12"><span class="source-meta">S12 · NIST · Published : not specified · Accessed : 2027-01-02</span><a href="https://csrc.nist.gov/projects/crypto-transitions/timelines" target="_blank" rel="noopener noreferrer">Revised timetable for retiring cryptographic mechanisms</a><details><summary>Passages and scope</summary><p>Timetable by mechanism and use. It distinguishes disallowing new protection from deprecation and legacy use on already-protected information.</p></details></li>
<li id="source-S13"><span class="source-meta">S13 · ODNI, ONCD, NSA, CISA and NIST · Published : 2026-12-30 · Accessed : 2027-01-02</span><a href="https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4687735/usg-follow-up-joint-statement-on-post-quantum-cryptography/" target="_blank" rel="noopener noreferrer">Joint follow-up statement on accelerating migration</a><details><summary>Passages and scope</summary><p>Prioritisation guidance for sensitive data and systems, with separate treatment of national security systems.</p></details></li>
<li id="source-S14"><span class="source-meta">S14 · NSA · Published : 2026-10-13 · Accessed : 2027-01-02</span><a href="https://www.nsa.gov/Cybersecurity/Cybersecurity-Advisories-Guidance/quantum-computing-cybersecurity-preparedness/" target="_blank" rel="noopener noreferrer">CNSA 2.0 resources for national security systems</a><details><summary>Passages and scope</summary><p>The NSA’s directory includes the October 2026 CNSA 2.0 FAQ. Its schedule applies to the US national security perimeter.</p></details></li>
<li id="source-S15"><span class="source-meta">S15 · ECB · Published : 2026-12 · Accessed : 2027-01-02</span><a href="https://www.ecb.europa.eu/press/intro/publications/pdf/ecb.discl202612.en.pdf" target="_blank" rel="noopener noreferrer">Financial market infrastructure assessment of T2, TIPS and T2S</a><details><summary>Passages and scope</summary><p>Principle 12, T2S section. The ECB describes settlement of the linked cash and securities legs of a delivery-versus-payment transaction.</p></details></li>
</ol>
