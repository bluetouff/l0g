---
title: "Who decides the fate of Bitcoin’s old coins?"
seoTitle: "Bitcoin’s old coins, quantum risk and the December selloff | l0g"
ogTitle: "Bitcoin’s oldest keys"
description: "Early mining rewards are moving. Bitcoin’s block size war shows who gets a say over the coins left behind."
pubDate: "2026-12-04T19:15:00+01:00"
updatedDate: "2026-12-04T19:15:00+01:00"
sourceArticle: "bitcoin-anciennes-cles-migration"
sourceUpdatedDate: "2026-12-04T19:15:00+01:00"
tags: ["Bitcoin", "Cryptography", "Post-quantum", "Markets"]
draft: false
ogImage: "/illustrations/news/bitcoin-old-keys-2026-12-04.jpg"
ogLayout: "immersive"
---

On December 20, 2009, a miner earned 50 bitcoin for adding block 30,692 to the chain. The reward contained the miner’s public key, the information the network would use to check a signature when someone spent it. That signature finally appeared in block 978,573, stamped 04:27 UTC on December 3, 2026. The payment went into an output that records a fingerprint of a spending script. For almost seventeen years the public key for the old reward had been there for anyone to read. The new output publishes the fingerprint and leaves its script undisclosed in the transaction. The ledger records the two ways of holding the funds, seventeen years apart. The identity of the person who signed and their reason for acting that morning remain open. [S01](#source-S01) [S25](#source-S25)

Later that day, nine Bitcoin developers said they would make [post-quantum signatures](/en/glossary/cryptographie-postquantique/) their top priority. They plan to draft proposals by the end of January 2027, citing, among other events, the US government's cryptography warning. The person who spent the old reward could act under the rules available that morning. The signatories can write proposals for new rules. The owner who has lost access, or who hears about the change too late, is the one the network has yet to account for. [S04](#source-S04) [S05](#source-S05)

## The trail left by a mining reward

On December 3, 27 untouched mining rewards moved in two batches. Sixteen, worth 800 BTC in original subsidy, were spent between 04:27 and 09:03 UTC. Eleven more, worth 550 BTC, followed between 15:56 and 18:28 UTC. Unchained had also counted 27 by its 19:26 UTC cutoff. We used a published list of candidate transactions and traced each one back to its original mining reward in the block data. In all 27, a 50 BTC output that published the key itself, a format called P2PK, was spent into a transaction that produced a single new output containing a hash of the spending script, known as P2WSH. Our opening transaction also spent four smaller inputs and made one output of 50.00000511 BTC after fees. The 1,350 BTC tally refers to the original mining rewards. [S01](#source-S01) [S02](#source-S02) [S25](#source-S25) [S26](#source-S26) [S29](#source-S29) [S30](#source-S30)

The next day, the same narrow check found 68 more untouched rewards, or 3,400 BTC of original subsidy. Those transactions appeared between 01:13 and 14:39 UTC in blocks up to 978,759. Across both days, the checked cohort adds up to **95 separate rewards totaling 4,750 BTC**. Fifty-five were mined in 2009, the other forty in 2010. The 95 new outputs were still unspent when we finished checking at 18:12 UTC on December 4. We checked the published candidates against the chain. A complete inventory of all old coins that moved would require a wider scan. [S01](#source-S01) [S29](#source-S29) [S30](#source-S30) [S31](#source-S31)

<figure class="infographic l0g-btc-migration-figure" style="width:100%;max-width:500px;margin:2.1rem auto 2.45rem;padding-bottom:.35rem;overflow:visible">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 432 231" role="img" aria-labelledby="btc-migration-1-en-title btc-migration-1-en-desc" style="display:block;width:100%;height:auto">
<title id="btc-migration-1-en-title">A mining reward changes format</title>
<desc id="btc-migration-1-en-desc">Fifty bitcoin were mined on December 20, 2009 in a P2PK output that publishes the key. On December 3, 2026 at 04:27 UTC the output was spent in a transaction with a new P2WSH output. It records a fingerprint of a script, which is revealed when the output is spent.</desc>
<defs><linearGradient id="btc-migration-1-en-paper" x2="1" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#142228"/><stop offset="1" stop-color="#0b1217"/></linearGradient></defs>
<rect x=".6" y=".6" width="430.8" height="229.8" rx="10" fill="url(#btc-migration-1-en-paper)" stroke="#344950" stroke-width="1.2"/>
<g aria-hidden="true">
<line x1="21" y1="21" x2="40" y2="21" stroke="#5eead4" stroke-width="1.25" stroke-linecap="round"/>
<text x="21" y="42" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="17" font-weight="500" fill="#edf0f3">A mining reward changes format</text>
<rect x="21" y="58" width="177" height="152" rx="8" fill="#121d23" stroke="#394a50"/>
<rect x="234" y="58" width="177" height="152" rx="8" fill="#102027" stroke="#385358"/>
<text x="109.5" y="80" text-anchor="middle" font-family="var(--font-read,system-ui,sans-serif)" font-size="15" font-weight="400" fill="#edf0f3">20 Dec 2009</text>
<text x="322.5" y="80" text-anchor="middle" font-family="var(--font-read,system-ui,sans-serif)" font-size="15" font-weight="400" fill="#edf0f3">3 Dec 2026</text>
<text x="109.5" y="100" text-anchor="middle" font-family="var(--font-mono,ui-monospace),monospace" font-size="14" font-weight="400" fill="#bdcbd0">50 BTC mined</text>
<text x="322.5" y="100" text-anchor="middle" font-family="var(--font-mono,ui-monospace),monospace" font-size="14" font-weight="400" fill="#bdcbd0">04:27 UTC</text>
<line x1="202" y1="130" x2="228" y2="130" stroke="#5eead4" stroke-width="1.2" stroke-linecap="round"/>
<polyline points="224 126 228 130 224 134" fill="none" stroke="#5eead4" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
<g stroke="#f3ca86" fill="none" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><circle cx="82" cy="127" r="13.5" fill="#202626" stroke="#5d503e"/><circle cx="79" cy="126" r="3.15"/><path d="M81.7 127.6 88 131m-3.1-1.7 1.35-2.2m.35 3.2 1.2-2"/></g>
<g stroke="#5eead4" fill="none" stroke-width="1.15" stroke-linecap="round"><circle cx="291" cy="127" r="13.5" fill="#122c2e" stroke="#3b535a"/><path d="m291 121-2 12m6-12-2 12m-7-8h12m-13 4h12"/></g>
<text x="102" y="132" text-anchor="start" font-family="var(--font-mono,ui-monospace),monospace" font-size="14" font-weight="400" fill="#f3ca86">P2PK</text>
<text x="311" y="132" text-anchor="start" font-family="var(--font-mono,ui-monospace),monospace" font-size="14" font-weight="400" fill="#5eead4">P2WSH</text>
<line x1="36" y1="152" x2="183" y2="152" stroke="#344950" stroke-width="1" stroke-linecap="round"/>
<line x1="249" y1="152" x2="396" y2="152" stroke="#344950" stroke-width="1" stroke-linecap="round"/>
<text x="109.5" y="176" text-anchor="middle" font-family="var(--font-read,system-ui,sans-serif)" font-size="16" font-weight="400" fill="#f3ca86">Public key</text>
<text x="322.5" y="176" text-anchor="middle" font-family="var(--font-read,system-ui,sans-serif)" font-size="16" font-weight="400" fill="#5eead4">Script hash</text>
<text x="109.5" y="196" text-anchor="middle" font-family="var(--font-read,system-ui,sans-serif)" font-size="14" font-weight="400" fill="#bdcbd0">visible in the block</text>
<text x="322.5" y="196" text-anchor="middle" font-family="var(--font-read,system-ui,sans-serif)" font-size="14" font-weight="400" fill="#bdcbd0">script shown on spend</text>
</g>
</svg>
<figcaption style="margin:.75rem 0 0;font:400 .86rem/1.6 var(--font-read,system-ui,sans-serif);color:var(--color-muted)">The reward from block 30,692 is one of the inputs to the December 3 transaction. The new output records a fingerprint of the spending script on the ledger. The script still has to be revealed to spend that output. The 50 BTC refers to the original mining reward alone. <a href="#source-S01">[S01]</a></figcaption>
</figure>

A separate 3,700 BTC transaction shows why the cutoff and the source of the funds matter. It was confirmed shortly after midnight UTC on December 4. Its input was created in April 2026 in an output that records a key hash. The destination used a newer form that also records a key hash. Some ancestors may trace back to early mining, but the input was already a later output. We left it out of the reward cohort. A label such as “Satoshi-era” tells us when earlier coins were mined. Identifying their owner requires evidence about control of the keys. Establishing a sale calls for separate evidence, starting with where the funds went next. [S26](#source-S26) [S27](#source-S27) [S28](#source-S28)

The change in exposure is visible. The old output made its public key visible for as long as it remained unspent. The new output publishes an imprint of a script, so someone looking only at the destination sees less information about how it can be spent. That matters if a future attack needs a public key first. The script can become public when funds are spent, and the same script may already have been revealed elsewhere. An output that commits to a script can still depend on the kind of signature Bitcoin uses today. A transfer can reduce exposure while the coins sit still without giving the owner post-quantum signatures. [S01](#source-S01) [S07](#source-S07)

## How much still sits behind exposed information

The ledger’s history changes the answer. A payment format may hide the key or script when it receives money, yet a past spend elsewhere may already have made the same information public. A November census by a researcher using the name duncan0k looked for those links. At block 975,019, it counted **7.16 million BTC, or 35.6% of the value then recorded in unspent outputs**, where the public key or script was already on the chain under its rules. About 1.94 million BTC were in output types that publish key material by design. Most of the rest entered the count because the researcher could match a fingerprint to a key or script published elsewhere. P2PK, the format in our first transaction, accounted for about 1.71 million BTC in 44,972 outputs. [S06](#source-S06) [S09](#source-S09)

Spending authority can depend on additional conditions, and an exposed script may still ask for multiple signatures or other evidence. The inventory includes modern outputs as well as very old ones. It records public information while leaving the availability of each holder and their backup unknown. Any estimate of a migration deadline has to start from the number and type of outputs that would need to move. A transaction spending one old output can use less space than a transaction gathering many small ones. The amount of bitcoin alone tells us little about how long a queue for block space would take to clear. [S06](#source-S06) · [Our October investigation into the cost of changing keys](/en/analysis/bitcoin-quantum-cost-changing-keys/)

## A deadline for drafts

The public US statement on December 2 says AI developers disclosed discoveries that affect some cryptography in use. It leaves the systems and methods unspecified. The government’s assessment concerns the privately reported findings. The public Anthropic research discussed separately by cryptographers examined a different class of techniques, with computational requirements far beyond practical use for the parameters assessed. The nine Bitcoin signatories said they were aware of no concrete attacks and had no non-public information. Those distinctions matter when turning warnings into a schedule. [S04](#source-S04) [S05](#source-S05) [S10](#source-S10)

The January target covers a signature design, the way Bitcoin’s transaction language would check it and at least one new output type. Developers can write and test the code. A new condition becomes meaningful when software implements it and network participants start enforcing it. Wallets and custodians then need to support the new format, and people with accessible old funds need to be able to move them. Every stage depends on different people being ready. Even a rapid release of a specification leaves most of that work ahead. [S05](#source-S05) [S07](#source-S07) [S08](#source-S08)

## The block size war and the power of nodes

In May 2017, companies meeting in New York proposed a two-part scaling deal. They wanted to activate Segregated Witness, a change to the way Bitcoin counts and handles signature data, and double the base block limit within six months through a change incompatible with older validation rules. The agreement’s promoters listed 58 companies and said the businesses involved represented about 83% of mining hash power. Those figures describe the support the organizers claimed for their agreement. Accepting a larger block would still require people to run software that accepted it. [S16](#source-S16) [S22](#source-S22)

A competing route, BIP 148, specified that nodes running its rules would reject blocks that failed to signal for SegWit during a defined period starting on August 1. Those users were announcing in advance which blocks they would regard as valid. Miners faced the prospect of producing blocks that part of the network would reject, while users faced the prospect of following incompatible chains. A separate proposal, BIP 91, provided a path for miners to enforce SegWit signalling. On August 1 Bitcoin Cash split off with its own rules. On August 24 SegWit activated on Bitcoin at block 481,824. That chronology shows several forms of pressure operating together. How much weight each one carried remains disputed. [S15](#source-S15) [S18](#source-S18) [S19](#source-S19) [S21](#source-S21)

In November the SegWit2x organizers suspended their planned fork and acknowledged that broad consensus for the block size increase had eluded them. The political lesson is more precise than saying the users won a vote. Companies can make deals and coordinate payments. Miners can signal readiness and decide which valid transactions to include. Developers maintain implementations and submit proposals for review. Node operators decide which rules their software checks, while services and their customers decide which chain they accept. In 2017 those decisions did not line up behind the full deal. A post-quantum migration would add a job the 2017 fight did not have: making sure holders can authorize new transactions before old spending routes are restricted. [S15](#source-S15) [S17](#source-S17) [S22](#source-S22)

<figure class="infographic l0g-btc-migration-figure" style="width:100%;max-width:500px;margin:2.1rem auto 2.45rem;padding-bottom:.35rem;overflow:visible">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 432 231" role="img" aria-labelledby="btc-migration-3-en-title btc-migration-3-en-desc" style="display:block;width:100%;height:auto">
<title id="btc-migration-3-en-title">2017 · SegWit and the limit of 2x</title>
<desc id="btc-migration-3-en-desc">The New York Agreement is announced on May 23. BIP 148 set August 1 as its start date. Bitcoin Cash branched onto a separate chain that day. SegWit activates on Bitcoin on August 24. The 2x rule change is called off on November 8.</desc>
<defs><linearGradient id="btc-migration-3-en-paper" x2="1" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#142228"/><stop offset="1" stop-color="#0b1217"/></linearGradient></defs>
<rect x=".6" y=".6" width="430.8" height="229.8" rx="10" fill="url(#btc-migration-3-en-paper)" stroke="#344950" stroke-width="1.2"/>
<g aria-hidden="true">
<line x1="21" y1="21" x2="40" y2="21" stroke="#5eead4" stroke-width="1.25" stroke-linecap="round"/>
<text x="21" y="42" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="17" font-weight="500" fill="#edf0f3">2017 · SegWit and the limit of 2x</text>
<text x="54" y="66" text-anchor="middle" font-family="var(--font-mono,ui-monospace),monospace" font-size="13" font-weight="400" fill="#bdcbd0">23 May</text>
<line x1="54" y1="74" x2="54" y2="155" stroke="#293e46" stroke-width="1" stroke-linecap="round"/>
<text x="152" y="66" text-anchor="middle" font-family="var(--font-mono,ui-monospace),monospace" font-size="13" font-weight="400" fill="#bdcbd0">1 Aug</text>
<line x1="152" y1="74" x2="152" y2="155" stroke="#293e46" stroke-width="1" stroke-linecap="round"/>
<text x="270" y="66" text-anchor="middle" font-family="var(--font-mono,ui-monospace),monospace" font-size="13" font-weight="400" fill="#bdcbd0">24 Aug</text>
<line x1="270" y1="74" x2="270" y2="155" stroke="#293e46" stroke-width="1" stroke-linecap="round"/>
<text x="371" y="66" text-anchor="middle" font-family="var(--font-mono,ui-monospace),monospace" font-size="13" font-weight="400" fill="#bdcbd0">8 Nov</text>
<line x1="371" y1="74" x2="371" y2="155" stroke="#293e46" stroke-width="1" stroke-linecap="round"/>
<line x1="54" y1="102" x2="371" y2="102" stroke="#f3ca86" stroke-width="1.25" stroke-dasharray="4 4"/>
<circle cx="54" cy="102" r="3" fill="#f3ca86"/>
<path d="m368 99 6 6m0-6-6 6" fill="none" stroke="#f3ca86" stroke-width="1.3" stroke-linecap="round"/>
<text x="36" y="92" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="14" font-weight="400" fill="#f3ca86">New York Agreement</text>
<text x="396" y="92" text-anchor="end" font-family="var(--font-read,system-ui,sans-serif)" font-size="14" font-weight="400" fill="#f3ca86">2x called off</text>
<path d="M37 127h359 M392 123l4 4-4 4" fill="none" stroke="#5eead4" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M152 128v26q0 17 17 17h227 M392 167l4 4-4 4" fill="none" stroke="#f39ab3" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="152" cy="127" r="3" fill="#5eead4"/>
<circle cx="270" cy="127" r="3" fill="#5eead4"/>
<text x="36" y="149" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="14" font-weight="400" fill="#5eead4">Bitcoin</text>
<text x="164" y="149" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="14" font-weight="400" fill="#5eead4">BIP 148</text>
<text x="270" y="149" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="14" font-weight="400" fill="#5eead4">SegWit active</text>
<text x="176" y="195" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="14" font-weight="400" fill="#f39ab3">Bitcoin Cash</text>
<text x="396" y="195" text-anchor="end" font-family="var(--font-read,system-ui,sans-serif)" font-size="14" font-weight="400" fill="#bdcbd0">Separate chain</text>
</g>
</svg>
<figcaption style="margin:.75rem 0 0;font:400 .86rem/1.6 var(--font-read,system-ui,sans-serif);color:var(--color-muted)">The New York Agreement signatories proposed SegWit followed by a doubling of the limit. BIP 91 and BIP 148 helped shape coordination around SegWit. Bitcoin Cash followed separate rules, while the backers of 2x called off their planned change. Intervals are schematic. <a href="#source-S15">[S15]</a> <a href="#source-S16">[S16]</a> <a href="#source-S17">[S17]</a> <a href="#source-S18">[S18]</a> <a href="#source-S19">[S19]</a> <a href="#source-S21">[S21]</a></figcaption>
</figure>

## The right to spend an old coin

BIP 360 would introduce a format that can keep more spending information out of public view while a coin is unspent. The addition of post-quantum signatures is separate work. BIP 361 goes to the question of what happens to existing funds. It proposes a run-up in which people can migrate to a post-quantum format, followed by restrictions that would make some old signatures insufficient on their own. Its later stage depends on a recovery scheme and the availability of a new output format. Both are drafts. January’s proposals are an engineering milestone; any retirement of existing signatures has its own choices to settle. [S05](#source-S05) [S07](#source-S07) [S08](#source-S08)

The owner of an old output might be able to establish a stronger claim by proving knowledge of information an attacker does not have. In a November discussion, developer Tadge Dryja sketched possible recovery rules adapted to what a holder could prove. A modern wallet may have a separate secret from which its keys were generated. Someone who kept a single early key has a different starting point. The proof a modern wallet can supply may never have existed for an early mining reward. If the signature for that reward has become forgeable, a rule strong enough to reject an impostor can also reject a genuine owner who saved only the material needed under the original rules. [S08](#source-S08) [S09](#source-S09)

Keeping the old rules preserves a legitimate holder’s ability to return years after a deadline. If those signatures become forgeable, it also keeps the same spending route open to an attacker. Restricting them would close that route at the cost of freezing funds whose owners cannot meet the new condition. There are proposals for more gradual treatment, including limits on the rate at which exposed legacy funds could be spent. In each case, the network would have to decide how to treat people who do nothing. Some may have lost their keys. Others may be deliberately holding the coins offline and still expect to spend them in the future. Their coins look equally quiet on the ledger. [S08](#source-S08) [S09](#source-S09)

## A market that moves in hours

On CoinGecko’s UTC closes for December 2 and 3, bitcoin went from $58,890 to $52,886, down **10.2%**. Ether fell **1.9%** and Solana **2.4%** on the same dates. Quantum Resistant Ledger, a smaller network that uses a hash-based signature scheme for its wallets, rose **48.3%**. CoinGecko lists three markets for QRL and vastly less trading volume than for bitcoin. The moves show a relative selloff in BTC and a sharp rise in one token marketed around cryptographic resilience. Larger alternatives fell too, although by less over this particular comparison. [S11](#source-S11) [S12](#source-S12) [S13](#source-S13) [S14](#source-S14) [S23](#source-S23)

<figure class="infographic l0g-btc-migration-figure" style="width:100%;max-width:500px;margin:2.1rem auto 2.45rem;padding-bottom:.35rem;overflow:visible">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 432 231" role="img" aria-labelledby="btc-migration-2-en-title btc-migration-2-en-desc" style="display:block;width:100%;height:auto">
<title id="btc-migration-2-en-title">Bitcoin falls as QRL rallies</title>
<desc id="btc-migration-2-en-desc">Between the two US dollar closes Bitcoin fell 10.2%, Ether 1.9% and Solana 2.4%. QRL rose 48.3%. CoinGecko dates both closes in UTC.</desc>
<defs><linearGradient id="btc-migration-2-en-paper" x2="1" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#142228"/><stop offset="1" stop-color="#0b1217"/></linearGradient></defs>
<rect x=".6" y=".6" width="430.8" height="229.8" rx="10" fill="url(#btc-migration-2-en-paper)" stroke="#344950" stroke-width="1.2"/>
<g aria-hidden="true">
<line x1="21" y1="21" x2="40" y2="21" stroke="#5eead4" stroke-width="1.25" stroke-linecap="round"/>
<text x="21" y="42" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="17" font-weight="500" fill="#edf0f3">Bitcoin falls as QRL rallies</text>
<text x="21" y="63" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="14" font-weight="400" fill="#bdcbd0">USD closes · 2 and 3 Dec 2026 UTC</text>
<line x1="77" y1="92" x2="77" y2="210" stroke="#2b3d45" stroke-width="1" stroke-linecap="round"/>
<text x="77" y="86" text-anchor="middle" font-family="var(--font-mono,ui-monospace),monospace" font-size="13" font-weight="400" fill="#bdcbd0">−50</text>
<line x1="144.5" y1="92" x2="144.5" y2="210" stroke="#2b3d45" stroke-width="1" stroke-linecap="round"/>
<text x="144.5" y="86" text-anchor="middle" font-family="var(--font-mono,ui-monospace),monospace" font-size="13" font-weight="400" fill="#bdcbd0">−25</text>
<line x1="212" y1="92" x2="212" y2="210" stroke="#8a9ba1" stroke-width="1.35" stroke-linecap="round"/>
<text x="212" y="86" text-anchor="middle" font-family="var(--font-mono,ui-monospace),monospace" font-size="13" font-weight="400" fill="#bdcbd0">0</text>
<line x1="279.5" y1="92" x2="279.5" y2="210" stroke="#2b3d45" stroke-width="1" stroke-linecap="round"/>
<text x="279.5" y="86" text-anchor="middle" font-family="var(--font-mono,ui-monospace),monospace" font-size="13" font-weight="400" fill="#bdcbd0">+25</text>
<line x1="347" y1="92" x2="347" y2="210" stroke="#2b3d45" stroke-width="1" stroke-linecap="round"/>
<text x="347" y="86" text-anchor="middle" font-family="var(--font-mono,ui-monospace),monospace" font-size="13" font-weight="400" fill="#bdcbd0">+50</text>
<text x="409" y="86" text-anchor="end" font-family="var(--font-mono,ui-monospace),monospace" font-size="13" font-weight="400" fill="#bdcbd0">%</text>
<text x="21" y="113" text-anchor="start" font-family="var(--font-mono,ui-monospace),monospace" font-size="15" font-weight="400" fill="#edf0f3">BTC</text>
<line x1="77" y1="108" x2="347" y2="108" stroke="#26383f" stroke-width="1" stroke-linecap="round"/>
<rect x="184.47" y="103.5" width="27.53" height="9" rx="1.6" fill="#f39ab3"/>
<circle cx="184.47" cy="108" r="2.15" fill="#edf0f3"/>
<text x="410" y="113" text-anchor="end" font-family="var(--font-mono,ui-monospace),monospace" font-size="15" font-weight="400" fill="#f39ab3">−10.2</text>
<text x="21" y="143" text-anchor="start" font-family="var(--font-mono,ui-monospace),monospace" font-size="15" font-weight="400" fill="#edf0f3">ETH</text>
<line x1="77" y1="138" x2="347" y2="138" stroke="#26383f" stroke-width="1" stroke-linecap="round"/>
<rect x="206.93" y="133.5" width="5.07" height="9" rx="1.6" fill="#f39ab3"/>
<circle cx="206.93" cy="138" r="2.15" fill="#edf0f3"/>
<text x="410" y="143" text-anchor="end" font-family="var(--font-mono,ui-monospace),monospace" font-size="15" font-weight="400" fill="#f39ab3">−1.9</text>
<text x="21" y="173" text-anchor="start" font-family="var(--font-mono,ui-monospace),monospace" font-size="15" font-weight="400" fill="#edf0f3">SOL</text>
<line x1="77" y1="168" x2="347" y2="168" stroke="#26383f" stroke-width="1" stroke-linecap="round"/>
<rect x="205.60" y="163.5" width="6.40" height="9" rx="1.6" fill="#f39ab3"/>
<circle cx="205.60" cy="168" r="2.15" fill="#edf0f3"/>
<text x="410" y="173" text-anchor="end" font-family="var(--font-mono,ui-monospace),monospace" font-size="15" font-weight="400" fill="#f39ab3">−2.4</text>
<text x="21" y="203" text-anchor="start" font-family="var(--font-mono,ui-monospace),monospace" font-size="15" font-weight="400" fill="#edf0f3">QRL</text>
<line x1="77" y1="198" x2="347" y2="198" stroke="#26383f" stroke-width="1" stroke-linecap="round"/>
<rect x="212.00" y="193.5" width="130.47" height="9" rx="1.6" fill="#5eead4"/>
<circle cx="342.47" cy="198" r="2.15" fill="#edf0f3"/>
<text x="410" y="203" text-anchor="end" font-family="var(--font-mono,ui-monospace),monospace" font-size="15" font-weight="400" fill="#5eead4">+48.3</text>
</g>
</svg>
<figcaption style="margin:.75rem 0 0;font:400 .86rem/1.6 var(--font-read,system-ui,sans-serif);color:var(--color-muted)">Percentage change in CoinGecko’s USD Close column from December 2 to 3, 2026, rounded to one decimal place. These assets trade in markets with very different depth. <a href="#source-S11">[S11]</a> <a href="#source-S12">[S12]</a> <a href="#source-S13">[S13]</a> <a href="#source-S14">[S14]</a></figcaption>
</figure>

A daily close can show that divergence, but the window combines the warning, fresh reports, trades and the feedback from a fall in the price itself. CoinDesk reported more than $1.4 billion in crypto derivatives liquidations during the selloff. When leveraged positions are forced to close, the selling can deepen without each new trade expressing a view on whether Bitcoin can replace its signatures. The sequence also gives a check against easy explanations. Some older rewards had moved before the developers published their statement. Their recorded destinations tell us about the transactions; they do not let us pin a market move on the people behind them. [S01](#source-S01) [S02](#source-S02) [S05](#source-S05) [S20](#source-S20)

The idea that traders are pricing in the difficulty of coordinating a change is plausible. A holder can discount an asset if they expect the people who maintain, exchange and custody it to take longer to respond to a threat than their counterparts elsewhere. That hypothesis would gain weight if prices reacted repeatedly to concrete adoption or deployment news and the pattern survived a comparison with other assets and with leverage. A single day’s move gives it an opening to investigate. [S05](#source-S05) [S11](#source-S11) [S12](#source-S12) [S20](#source-S20)

## The coins that stay put

There will be a public milestone when a draft appears. The stronger evidence will come when people can test how much space a new signature requires, what hardware and custody software can handle, and how much normal demand a wave of migration would compete with. A credible transition plan also has to describe which older holders can recover their funds, what they must prove and how long they have. Those details determine whether an individual has a way to act before a rule changes. [S05](#source-S05) [S08](#source-S08) [S09](#source-S09)

The miner’s old reward makes the question concrete. Moving it took one confirmed transaction. A proposal can make future transactions safer. Someone still has to sign each one. The hardest part of a migration starts where the chain stops showing movement. [S01](#source-S01) [S05](#source-S05) [S08](#source-S08)

## Sources and scope

The transaction and block timestamps refer to UTC. We checked original reward inputs, destination types and unspent status transaction by transaction for the published candidate list. The total is gross original subsidy, not total output volume or a count of owners. The market comparison uses the Close column for the same two dates from one provider, with percentage changes calculated from the published US dollar values. The unspent-output census is a historical snapshot under its author’s classification. The publicly documented transfers, price changes and engineering proposals answer different questions. Individual motives remain unknown.

<ol class="sources-list" role="list">
<li id="source-S01">
<span class="source-meta">S01 · Bitcoin ledger via mempool.space · Published: not stated · Accessed: 2026-12-04</span>
<a href="https://mempool.space/tx/c123066c94dab16ce63f845ab05623b98543fa2a8882c013a6ee9c37e7813efb" target="_blank" rel="noopener noreferrer">December 3 transaction spending the old mining reward</a>
<details><summary>Passages and scope</summary><p>Transaction in block 978,573, confirmed December 3, 2026 at 04:27 UTC by block timestamp. The 50 BTC old reward and four smaller inputs fund a single 50.00000511 BTC P2WSH output after fees.</p></details>
</li>
<li id="source-S02">
<span class="source-meta">S02 · Unchained · Published: 2026-12-03 · Accessed: 2026-12-04</span>
<a href="https://unchainedcrypto.com/owners-of-satoshi-era-bitcoin-rewards-move-69-million-out-of-old-public-key-format/" target="_blank" rel="noopener noreferrer">Twenty-seven early mining rewards move out of the old public-key format</a>
<details><summary>Passages and scope</summary><p>Unchained’s count as of 19:26 UTC. The 1,350 BTC total is the value of the 27 old mining rewards, each 50 BTC. The article documents the P2WSH destinations and links examples.</p></details>
</li>
<li id="source-S04">
<span class="source-meta">S04 · ONCD, NSA and CISA · Published: 2026-12-02 · Accessed: 2026-12-04</span>
<a href="https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662453/joint-statement-from-oncd-nsa-and-cisa-on-recent-advances-in-cryptographic-and/" target="_blank" rel="noopener noreferrer">Joint statement on recent advances in cryptography</a>
<details><summary>Passages and scope</summary><p>Official assessment and call to accelerate the migration. The agencies do not identify the systems involved or publish a concrete attack on Bitcoin.</p></details>
</li>
<li id="source-S05">
<span class="source-meta">S05 · Nine Bitcoin developers, writing individually · Published: 2026-12-03 · Accessed: 2026-12-04</span>
<a href="https://delvingbitcoin.org/t/joint-statement-on-post-quantum-signature-prioritization/3166" target="_blank" rel="noopener noreferrer">Joint statement on post-quantum signature prioritization</a>
<details><summary>Passages and scope</summary><p>Original post on Delving Bitcoin. The signatories describe a target for proposals covering a new signature scheme, Bitcoin Script and an output type. Adoption and activation are separate.</p></details>
</li>
<li id="source-S06">
<span class="source-meta">S06 · duncan0k · Published: 2026-11-18 · Accessed: 2026-12-04</span>
<a href="https://delvingbitcoin.org/t/how-much-btc-sits-behind-keys-or-scripts-already-on-chain-block-975-019/3088" target="_blank" rel="noopener noreferrer">Census of unspent outputs with public keys or scripts on chain</a>
<details><summary>Passages and scope</summary><p>The block 975,019 snapshot and its classification by output type. It compares current outputs with keys and scripts already exposed on chain, including via reuse. The exposure count differs from the formal classes in the draft BIP 362 proposal.</p></details>
</li>
<li id="source-S07">
<span class="source-meta">S07 · Bitcoin Improvement Proposals repository · Published: not stated · Accessed: 2026-12-04</span>
<a href="https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki" target="_blank" rel="noopener noreferrer">BIP 360 · Pay-to-Merkle-Root</a>
<details><summary>Passages and scope</summary><p>Draft specification. It removes the direct key spending path in a proposed type derived from Taproot and discusses the different risks with long and short exposure.</p></details>
</li>
<li id="source-S08">
<span class="source-meta">S08 · Bitcoin Improvement Proposals repository · Published: not stated · Accessed: 2026-12-04</span>
<a href="https://github.com/bitcoin/bips/blob/master/bip-0361.mediawiki" target="_blank" rel="noopener noreferrer">BIP 361 · Post-Quantum Migration and Legacy Signature Sunset</a>
<details><summary>Passages and scope</summary><p>Informational draft, especially the introduction, phased specification and discussion of recovery and Hourglass. Phase timings are relative to a hypothetical activation.</p></details>
</li>
<li id="source-S09">
<span class="source-meta">S09 · Tadge Dryja · Published: 2026-11-20 · Accessed: 2026-12-04</span>
<a href="https://delvingbitcoin.org/t/post-quantum-recovery-framework/3099" target="_blank" rel="noopener noreferrer">Post-quantum recovery framework</a>
<details><summary>Passages and scope</summary><p>Discussion of possible new spending conditions for existing outputs. It explains the possible limits of applying proofs from modern wallet backups to early outputs.</p></details>
</li>
<li id="source-S10">
<span class="source-meta">S10 · Cryptography Incident Review Group · Published: 2026-11-30 · Accessed: 2026-12-04</span>
<a href="https://cirg.org/statements/1/" target="_blank" rel="noopener noreferrer">Initial assessment of Anthropic’s lattice-cryptography findings</a>
<details><summary>Passages and scope</summary><p>Assessment of the theoretical research for structured lattices, with a specific comparison for the NIST ML-KEM and ML-DSA parameters. This is separate from the US statement.</p></details>
</li>
<li id="source-S11">
<span class="source-meta">S11 · CoinGecko · Published: not stated · Accessed: 2026-12-04</span>
<a href="https://www.coingecko.com/en/coins/bitcoin/historical_data" target="_blank" rel="noopener noreferrer">Bitcoin historical USD prices</a>
<details><summary>Passages and scope</summary><p>Close values on December 2 and 3, UTC, of $58,890 and $52,886. The table aggregates market data.</p></details>
</li>
<li id="source-S12">
<span class="source-meta">S12 · CoinGecko · Published: not stated · Accessed: 2026-12-04</span>
<a href="https://www.coingecko.com/en/coins/ethereum/historical_data" target="_blank" rel="noopener noreferrer">Ether historical USD prices</a>
<details><summary>Passages and scope</summary><p>Close values on December 2 and 3, UTC, of $1,645.41 and $1,614.50.</p></details>
</li>
<li id="source-S13">
<span class="source-meta">S13 · CoinGecko · Published: not stated · Accessed: 2026-12-04</span>
<a href="https://www.coingecko.com/en/coins/solana/historical_data" target="_blank" rel="noopener noreferrer">Solana historical USD prices</a>
<details><summary>Passages and scope</summary><p>Close values on December 2 and 3, UTC, of $70.46 and $68.79.</p></details>
</li>
<li id="source-S14">
<span class="source-meta">S14 · CoinGecko · Published: not stated · Accessed: 2026-12-04</span>
<a href="https://www.coingecko.com/en/coins/quantum-resistant-ledger/historical_data" target="_blank" rel="noopener noreferrer">Quantum Resistant Ledger historical USD prices</a>
<details><summary>Passages and scope</summary><p>Close values on December 2 and 3, UTC, of $1.072 and $1.59. The provider lists three markets and three exchanges; reported volume is not order-book depth.</p></details>
</li>
<li id="source-S15">
<span class="source-meta">S15 · Bitcoin Improvement Proposals repository · Published: not stated · Accessed: 2026-12-04</span>
<a href="https://github.com/bitcoin/bips/blob/master/bip-0148.mediawiki" target="_blank" rel="noopener noreferrer">BIP 148 · Mandatory activation of SegWit deployment</a>
<details><summary>Passages and scope</summary><p>Specification of a time-bounded rule under which participating nodes would reject blocks failing to signal for SegWit.</p></details>
</li>
<li id="source-S16">
<span class="source-meta">S16 · Digital Currency Group · Published: 2017-05-23 · Accessed: 2026-12-04</span>
<a href="https://dcgco.medium.com/bitcoin-scaling-agreement-at-consensus-2017-133521fe9a77" target="_blank" rel="noopener noreferrer">New York Agreement text</a>
<details><summary>Passages and scope</summary><p>The corporate organizers describe the parallel upgrades. The version of the post lists 58 participating companies and claims 83.28% of hashing power as of May 25.</p></details>
</li>
<li id="source-S17">
<span class="source-meta">S17 · SegWit2x organizers via LearnBitcoin archive · Published: 2017-11-08 · Accessed: 2026-12-04</span>
<a href="https://www.learnbitcoin.com/archive/lists/segwit2x/t/2017/segwit2x-final-steps" target="_blank" rel="noopener noreferrer">The note suspending the SegWit2x fork</a>
<details><summary>Passages and scope</summary><p>Archived mailing-list post signed by organizers. It cites insufficient consensus for the proposed block-size increase.</p></details>
</li>
<li id="source-S18">
<span class="source-meta">S18 · Bitcoin ledger via Blockchain.com · Published: not stated · Accessed: 2026-12-04</span>
<a href="https://www.blockchain.com/en/explorer/blocks/btc/0000000000000000001c8018d9cb3b742ef25114f27563e3fc4a1902167f9893" target="_blank" rel="noopener noreferrer">Bitcoin block 481,824 at the SegWit activation height</a>
<details><summary>Passages and scope</summary><p>Block header timestamp on August 24, 2017 and block height. The data establish the date and height without attributing the outcome to any group.</p></details>
</li>
<li id="source-S19">
<span class="source-meta">S19 · US Internal Revenue Service · Published: 2021-04-09 · Accessed: 2026-12-04</span>
<a href="https://www.irs.gov/pub/irs-wd/202114020.pdf" target="_blank" rel="noopener noreferrer">Chief Counsel advice on the Bitcoin Cash fork</a>
<details><summary>Passages and scope</summary><p>The background records the August 1, 2017 split. It also distinguishes holders’ access in some hosted wallets from their balances on the new chain.</p></details>
</li>
<li id="source-S20">
<span class="source-meta">S20 · CoinDesk · Published: 2026-12-03 · Accessed: 2026-12-04</span>
<a href="https://www.coindesk.com/markets/2026/12/03/live-updates-bitcoin-nosedives-below-usd53-000-as-quantum-fears-grip-crypto" target="_blank" rel="noopener noreferrer">Crypto market selloff and reported leveraged liquidations</a>
<details><summary>Passages and scope</summary><p>Contemporaneous coverage reports more than $1.4 billion in leveraged bets liquidated across crypto markets in the episode. This is broader than BTC alone.</p></details>
</li>
<li id="source-S21">
<span class="source-meta">S21 · Bitcoin Improvement Proposals repository · Published: not stated · Accessed: 2026-12-04</span>
<a href="https://github.com/bitcoin/bips/blob/master/bip-0091.mediawiki" target="_blank" rel="noopener noreferrer">BIP 91 · Reduced threshold SegWit MASF</a>
<details><summary>Passages and scope</summary><p>Miner-signalled deployment with rules requiring SegWit signalling. The specification clarifies how it differed from BIP 148.</p></details>
</li>
<li id="source-S22">
<span class="source-meta">S22 · Bitcoin Core project · Published: 2017-08-18 · Accessed: 2026-12-04</span>
<a href="https://bitcoincore.org/en/2017/08/18/btc1-misleading-statements/" target="_blank" rel="noopener noreferrer">Bitcoin Core project statement on the btc1 implementation</a>
<details><summary>Passages and scope</summary><p>Primary evidence of the project’s position and its objection to treating SegWit2x as an upgrade endorsed by Bitcoin Core.</p></details>
</li>
<li id="source-S23">
<span class="source-meta">S23 · Quantum Resistant Ledger project · Published: not stated · Accessed: 2026-12-04</span>
<a href="https://docs.theqrl.org/use/wallet/overview/" target="_blank" rel="noopener noreferrer">QRL wallet signature scheme documentation</a>
<details><summary>Passages and scope</summary><p>Project documentation identifies XMSS, a hash-based signature scheme. The project is the source for its own design and does not provide an independent economic comparison.</p></details>
</li>
<li id="source-S25">
<span class="source-meta">S25 · Bitcoin ledger via mempool.space · Published: not stated · Accessed: 2026-12-04</span>
<a href="https://mempool.space/tx/4beb350b2563175427d36c6924bea4faa5fc2f1b251f3ae53e7ba60b3fdc679b" target="_blank" rel="noopener noreferrer">Original 50 BTC mining reward in block 30,692</a>
<details><summary>Passages and scope</summary><p>Coinbase transaction recorded December 20, 2009. The original P2PK output is the old input spent by S01.</p></details>
</li>
<li id="source-S26">
<span class="source-meta">S26 · Bitcoin Improvement Proposals repository · Published: not stated · Accessed: 2026-12-04</span>
<a href="https://github.com/bitcoin/bips/blob/master/bip-0141.mediawiki" target="_blank" rel="noopener noreferrer">BIP 141 · Segregated Witness consensus layer</a>
<details><summary>Passages and scope</summary><p>Specifications for the P2WPKH and P2WSH witness programs. They identify what the new output contains and what is supplied at spending.</p></details>
</li>
<li id="source-S27">
<span class="source-meta">S27 · Bitcoin ledger via mempool.space · Published: not stated · Accessed: 2026-12-04</span>
<a href="https://mempool.space/tx/c6696bc5426ae723a204c4fd935a0f9a4a8b01d68b0de20296027ee8b6f8fdfb" target="_blank" rel="noopener noreferrer">The separate 3,700 BTC transaction on December 4</a>
<details><summary>Passages and scope</summary><p>Block 978,678, 00:16 UTC. The transaction moved funds from a P2PKH output to a P2WPKH output.</p></details>
</li>
<li id="source-S28">
<span class="source-meta">S28 · Bitcoin ledger via mempool.space · Published: not stated · Accessed: 2026-12-04</span>
<a href="https://mempool.space/tx/f2aa2acd9a5254bce142cb1c34dc23484c81c2ccd32b6aa1a6b654c4c73da8c9" target="_blank" rel="noopener noreferrer">The April 2026 output spent by S27</a>
<details><summary>Passages and scope</summary><p>Creation of the input spent in the 3,700 BTC transaction in April 2026, distinct from an untouched block reward from 2009 or 2010.</p></details>
</li>
<li id="source-S29">
<span class="source-meta">S29 · Find Satoshi · Published: 2026-12-03 · Accessed: 2026-12-04</span>
<a href="https://findsatoshi.work/cases/early-coins-on-the-move" target="_blank" rel="noopener noreferrer">Public candidate lists for transfers of early mining rewards</a>
<details><summary>Passages and scope</summary><p>Candidate tables for the two days. The counts in the investigation come from checking transaction inputs, the original coinbase outputs, new output types and unspent status.</p></details>
</li>
<li id="source-S30">
<span class="source-meta">S30 · Bitcoin ledger via mempool.space · Published: not stated · Accessed: 2026-12-04</span>
<a href="https://mempool.space/tx/6f892458c3145509e5ac1a4f29355b3dddcca42ef102f027b362b47afe8fc430" target="_blank" rel="noopener noreferrer">Last checked reward transfer on December 3</a>
<details><summary>Passages and scope</summary><p>The end of the second reviewed batch, block 978,656, stamped 18:28 UTC.</p></details>
</li>
<li id="source-S31">
<span class="source-meta">S31 · Bitcoin ledger via mempool.space · Published: not stated · Accessed: 2026-12-04</span>
<a href="https://mempool.space/tx/8d160262a65455582e2b5c081f9be38f6018de12bc58ae298c271c9e3cfeb1b8" target="_blank" rel="noopener noreferrer">Last checked reward transfer on December 4</a>
<details><summary>Passages and scope</summary><p>The endpoint of the reviewed set at block 978,759, stamped 14:39 UTC.</p></details>
</li>
</ol>
