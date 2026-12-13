---
title: "If Bitcoin splits, who gets to choose for BlackRock’s investors?"
seoTitle: "Bitcoin’s quantum upgrade and BlackRock’s IBIT dilemma | l0g"
ogTitle: "Who picks Bitcoin for BlackRock’s investors?"
description: "Two proposals aim to protect Bitcoin. If the network ever splits, one clause in the IBIT trust agreement could decide which coins investors keep."
pubDate: "2026-12-13T18:43:00+01:00"
sourceArticle: "bitcoin-postquantique-qui-decide"
sourceUpdatedDate: "2026-12-13T18:43:00+01:00"
tags: ["Bitcoin", "Post-quantum cryptography", "BlackRock", "ETFs", "Governance", "Hashcover", "SHRINCS"]
draft: false
ogImage: "/illustrations/news/bitcoin-shrincs-hashcover-2026-12-13.jpg"
ogLayout: "immersive"
quickTake:
  fact: "If incompatible versions of Bitcoin coexist, the sponsor of BlackRock’s IBIT has the authority to pick the network the trust will recognise."
  importance: "Even on a single chain, a transfer delay could open a gap between the share price and the value of the bitcoin backing it."
  uncertainty: "Both designs are up for debate. The risk of a lasting split would depend on the rules users ultimately adopt."
---

On page 25 of the agreement behind BlackRock’s bitcoin fund, a few lines settle a question Bitcoin users could spend years fighting over. If two incompatible networks survive a split, which one gets to keep the name Bitcoin? Anyone who bought shares in the iShares Bitcoin Trust ETF (IBIT) has already handed that decision to someone else. [S01](#source-S01)

That someone is iShares Delaware Trust Sponsor LLC, the BlackRock company that sponsors the trust. Its job would be to judge in good faith which network people generally accept as Bitcoin. It could weigh the views of miners, developers, businesses and users. **It could also pick the losing side.** The trust warns in its annual report that the asset it keeps might ultimately be worth less. Under the policy set out in that same report, it would permanently give up its rights to the other asset. Investors could watch the more valuable coin rally without seeing a penny of that gain. [S01](#source-S01) [S02](#source-S02) [S03](#source-S03)

In 2017 the Bitcoin community went to war over how much data a block could hold. [S07](#source-S07) Two proposals published on December 7 and 11 raise a more personal question. Could someone lose the use of a perfectly good key because a stranger, somewhere in the world, managed to forge a signature for a different one? [S14](#source-S14) [S19](#source-S19)

Both teams want to upgrade Bitcoin while keeping everyone on one ledger. A lasting split is the extreme case the lawyers have planned for. Investors could feel the strain much sooner, when custodians and their customers all want to move coins and each is waiting for the other to go first. [S02](#source-S02) [S04](#source-S04) [S23](#source-S23)

## The 50 bitcoin that still have a secret

On December 20, 2009, a miner earned 50 BTC for producing block 30,692. For almost seventeen years, anyone could read the public key needed to check a signature against that reward. At 04:27 UTC on December 3 this year, someone spent the reward along with four tiny amounts. The transaction bundled the proceeds, less fees, into a single new output. [S11](#source-S11) [S12](#source-S12)

We went back to the transaction in [our investigation into Bitcoin’s oldest keys](/en/analysis/bitcoin-old-keys-migration/). On December 13 the output was still unspent. Where the public key once sat in plain sight, an observer now sees the digital fingerprint of a small program. When someone comes to spend the money, the network will check the program they present against that fingerprint. The transaction itself keeps the instructions out of sight. Which safeguards did the owner choose? The most interesting detail is the one the ledger leaves out. [S12](#source-S12) [S13](#source-S13) [S28](#source-S28)

Keeping a key out of view buys time. Eventually someone will have to meet the conditions attached to that [unspent output](/en/glossary/utxo/). If a public key comes into view then, the strength of the signature still matters. The December 3 transfer tells us as little about the signer’s motives as it does about their identity. [S13](#source-S13) [S15](#source-S15)

## An AI warning speeds up work on quantum security

That evening, nine Bitcoin developers made [post-quantum signatures](/en/glossary/cryptographie-postquantique/) their top priority. They aim to have drafts ready by the end of January 2027. They signed as individuals and left adoption to users. They cited a US government warning as a reason to speed up. Any connection with the movement of the mining reward is speculation. [S04](#source-S04) [S12](#source-S12)

On December 5, Anthropic and OpenAI said they had independently found mathematical weaknesses in some of the cryptography that protects the internet while testing unreleased models. Both labs said the findings posed no immediate threat to the public and left NIST’s post-quantum standards unaffected. Their statement gives no cost estimate for an attack on Bitcoin. It never names secp256k1, the elliptic curve behind Bitcoin signatures. [S09](#source-S09)

So why prepare for a quantum computer in response to an AI discovery? On December 12, cryptographer Tim Ruffing made the case for taking a breakthrough on ordinary computers seriously. Even if the first attack proved extremely expensive, part of the work might carry over to other keys. How much is unknown. That makes it hard to draw a line below which a wallet would be too small to interest an attacker. [S10](#source-S10)

The [Crypto Flash video](https://www.youtube.com/watch?v=XH0ZD4EH0RQ) that prompted this investigation sets two plans against each other. Reading the designs side by side narrows the dispute. Both groups want Bitcoin to have another way to check a payment. They disagree over who should get to keep using older methods. [S08](#source-S08) [S14](#source-S14) [S19](#source-S19)

## The backup a wallet might never get around to building

Imagine a wallet preparing an address to receive a payment. It could lay out two ways to spend the proceeds. For everyday use, the owner would sign on the device they carry around. If something went wrong, they could fall back on a more cumbersome procedure. The sender would see just one address. It would commit to both options from the start, much like a contract with two clauses, either of which would release the money. [S14](#source-S14) [S15](#source-S15)

In the design Antoine Poinsot and nine fellow developers published on December 7, everyday payments would use P-521. This larger elliptic curve keeps signatures relatively small. It also preserves useful features such as letting a server generate fresh receiving addresses without giving it any private keys. A powerful enough quantum computer could still break it. [S14](#source-S14) [S16](#source-S16)

The other route uses a signature scheme called SHRINCS. To check a signature, software recomputes digital fingerprints with SHA-256, a function Bitcoin already uses. The idea is to keep payments working even if the mathematics behind elliptic curves gives way. Responding to early objections, the authors revised the design on December 8 to let users require a signature on today’s curve alongside P-521. A signature on today’s curve alone would never suffice in the new format. [S14](#source-S14) [S18](#source-S18) [S21](#source-S21)

Then comes the controversial clause. The developers envisage a special P-521 public key constructed so that nobody should know its private counterpart. If anyone managed to sign for that key and get the test spend recorded on the chain, every output of this new type would lose its curve-only spending options. Routes that require SHRINCS would stay open, even those that also require a conventional signature. [S14](#source-S14) [S17](#source-S17) [S18](#source-S18)

<figure class="infographic" id="figure-01" style="width:100%;max-width:436px;margin:2.1rem auto 2.45rem;padding-bottom:.35rem">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 253" style="display:block;width:100%;height:auto" role="img" aria-labelledby="pq-1-en-title pq-1-en-desc">
<title id="pq-1-en-title">One test spend could close a route</title>
<desc id="pq-1-en-desc">After Tripwire, only the route requiring SHRINCS remains available in this example.</desc>
<rect x="1" y="1" width="398" height="251" rx="15" fill="var(--color-surface)" stroke="var(--color-line-strong)"/>
<g font-family="var(--font-read,system-ui,sans-serif)" font-weight="400" stroke-linecap="round" stroke-linejoin="round">
<text x="18" y="28" text-anchor="start" font-size="15.5" fill="var(--color-bright)">One test spend could close a route</text>
<text x="18" y="50" text-anchor="start" font-size="13.1" fill="var(--color-muted)">December 7, 2026 design · after the trigger</text>
<path d="M70 137H94Q108 137 108 123V104Q108 90 122 90H214" fill="none" stroke="var(--color-amber)" stroke-width="1.5"/>
<path d="M70 137H94Q108 137 108 151V170Q108 184 122 184H320" fill="none" stroke="var(--color-signal)" stroke-width="1.6"/>
<path d="M252 90H308Q322 90 326 95" fill="none" stroke="var(--color-muted)" stroke-width="1.1" stroke-dasharray="3 5"/>
<circle cx="49" cy="137" r="21" fill="var(--color-surface)" stroke="var(--color-topic-blue)" stroke-width="1.25"/>
<circle cx="49" cy="137" r="16" fill="var(--color-surface)" stroke="var(--color-topic-blue)" stroke-width="1.25"/>
<path d="M44 127v20m-3 -18h10c9 0 9 8 0 8h-7h9c9 0 9 8 0 8H41m6 -19v3m5 -3v3m-5 16v3m5 -3v3" fill="none" stroke="var(--color-topic-blue)" stroke-width="1.35"/>
<text x="49" y="177" text-anchor="middle" font-size="13.3" fill="var(--color-paper)">Deposit</text>
<text x="165" y="79" text-anchor="middle" font-size="13" fill="var(--color-amber)">P-521 alone</text>
<path d="M216 90l29 -17" fill="none" stroke="var(--color-accent)" stroke-width="1.8"/>
<circle cx="216" cy="90" r="3" fill="var(--color-surface)" stroke="var(--color-accent)" stroke-width="1.25"/>
<circle cx="249" cy="90" r="3" fill="var(--color-surface)" stroke="var(--color-accent)" stroke-width="1.25"/>
<path d="M228 96l9 9m-9 0 9 -9" fill="none" stroke="var(--color-accent)" stroke-width="1.4"/>
<text x="297" y="78" text-anchor="middle" font-size="13" fill="var(--color-accent)">Closed</text>
<path d="M232 113v8m-8 9h16m-8 -8l-8 8 8 8 8 -8Z" fill="none" stroke="var(--color-accent)" stroke-width="1.1"/>
<text x="212" y="135" text-anchor="end" font-size="13.2" fill="var(--color-paper)">Tripwire</text>
<text x="166" y="173" text-anchor="middle" font-size="13" fill="var(--color-signal)">SHRINCS</text>
<circle cx="233" cy="184" r="9" fill="var(--color-surface)" stroke="var(--color-signal)" stroke-width="1.25"/>
<path d="M229 184l3 3 6 -7" fill="none" stroke="var(--color-signal)" stroke-width="1.4"/>
<path d="M302 184H320Q330 184 330 174V158m-5 6 5 -6 5 6" fill="none" stroke="var(--color-signal)" stroke-width="1.5"/>
<rect x="310" y="121" width="40" height="32" rx="7" fill="var(--color-signal)" opacity="0.09"/>
<path d="M316 121h28q6 0 6 6v20q0 6 -6 6h-28q-6 0 -6 -6v-20q0 -6 6 -6ZM310 130h40m-33 15h8m12 0h6" fill="none" stroke="var(--color-signal)" stroke-width="1.3"/>
<text x="331" y="111" text-anchor="middle" font-size="13.2" fill="var(--color-paper)">Payment</text>
<path d="M18 208H382" fill="none" stroke="var(--color-line-strong)" stroke-width="1"/>
<text x="200" y="233" text-anchor="middle" font-size="13.3" fill="var(--color-signal)">The fallback must be built in at deposit.</text>
</g>
</svg>
<figcaption style="font-size:.875rem;line-height:1.55">Simplified Poinsot design. The cutoff would apply to curve-only branches in the new format. Earlier addresses would be outside its scope. <a href="#source-S14">S14</a> <a href="#source-S16">S16</a> <a href="#source-S18">S18</a></figcaption>
</figure>

An owner whose wallet had failed to set up a usable backup could be locked out, their own key still in hand. Pieter Wuille, one of the designers of this mechanism, called Tripwire, doubts that the first person to find a way through the mathematics would be kind enough to sound the alarm. [S16](#source-S16)

His real audience is wallet developers. As long as they can put off building a fallback, the most convenient option could stick for years. Writing the possibility of a shutdown into the rules gives them a powerful reason to test recovery **before the first deposit**. If the danger became acute, users could also adopt new rules to disable those routes before anyone spent the test coins. [S16](#source-S16) [S17](#source-S17)

## Hashcover leaves the choice to the wallet

On December 11, James O’Beirne and four collaborators proposed leaving out both P-521 and the automatic cutoff. Their plan, **Hashcover**, draws on a proposed Bitcoin rule change known as BIP 360. Its new format, P2MR, removes the option Taproot offers to spend directly with a key visible from the moment the coins arrive. The spender has to satisfy one of the conditions in a tree of scripts. [S15](#source-S15) [S19](#source-S19)

An entire security policy can turn on a single word. Require today’s signature **and** SHRINCS, and anyone who can forge the first still needs the second. Accept one **or** the other to leave a way back in, and a thief who can forge the first will simply use it. Both wallets could advertise support for post-quantum signatures. Only one would require the thief to produce one. [S19](#source-S19) [S20](#source-S20)

A revision to the Hashcover specification on December 13 illustrates how much work lies between a simple idea and a payment that goes through. The smallest SHRINCS signature overshoots the 520-byte limit on a single data item in the relevant scripting language by 28 bytes. The proposal raises that limit to 6,000 bytes for scripts that use the new instructions. Computers passing payments along to their neighbours also have to agree to forward them. The prototype changes that separate rule too. The authors leave the activation date open. [S20](#source-S20) [S21](#source-S21)

## The cancelled payment a backup knows nothing about

Consider a problem raised by developer Ava Chow. A device signs a payment. The owner changes their mind and never sends it. The device breaks. The owner recovers the wallet from a list of words and finds every last bitcoin accounted for. How could the replacement device possibly know its predecessor had already signed? [S21](#source-S21) [S22](#source-S22)

The compact form of SHRINCS uses up a one-time signing key each time it signs. Using one twice for different messages could allow a forgery. The device has to record its progress before it even hands the signature back to the user. The blockchain knows nothing about a transaction tucked away in a drawer. [S21](#source-S21)

The designers anticipated this. Whenever the counter is in doubt, the specification requires another way of signing under the same SHRINCS public key. It works without the counter and takes up 5,777 bytes. [S21](#source-S21) [S29](#source-S29)

<figure class="infographic" id="figure-02" style="width:100%;max-width:436px;margin:2.1rem auto 2.45rem;padding-bottom:.35rem">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 285" style="display:block;width:100%;height:auto" role="img" aria-labelledby="pq-2-en-title pq-2-en-desc">
<title id="pq-2-en-title">SHRINCS after a restore</title>
<desc id="pq-2-en-desc">548 to 4,619 bytes with a counter and 5,777 without one.</desc>
<rect x="1" y="1" width="398" height="283" rx="15" fill="var(--color-surface)" stroke="var(--color-line-strong)"/>
<g font-family="var(--font-read,system-ui,sans-serif)" font-weight="400" stroke-linecap="round" stroke-linejoin="round">
<text x="18" y="28" text-anchor="start" font-size="15.5" fill="var(--color-bright)">SHRINCS after a restore</text>
<text x="18" y="50" text-anchor="start" font-size="13.1" fill="var(--color-muted)">Signature only, in bytes · December 10, 2026 draft</text>
<path d="M21.0 70V208" fill="none" stroke="var(--color-line-strong)" stroke-width="0.75" stroke-dasharray="2 5"/>
<text x="21.0" y="227" text-anchor="middle" font-size="13.3" fill="var(--color-muted)">0</text>
<path d="M80.4 70V208" fill="none" stroke="var(--color-line-strong)" stroke-width="0.75" stroke-dasharray="2 5"/>
<text x="80.4" y="227" text-anchor="middle" font-size="13.3" fill="var(--color-muted)">1000</text>
<path d="M139.8 70V208" fill="none" stroke="var(--color-line-strong)" stroke-width="0.75" stroke-dasharray="2 5"/>
<text x="139.8" y="227" text-anchor="middle" font-size="13.3" fill="var(--color-muted)">2000</text>
<path d="M199.2 70V208" fill="none" stroke="var(--color-line-strong)" stroke-width="0.75" stroke-dasharray="2 5"/>
<text x="199.2" y="227" text-anchor="middle" font-size="13.3" fill="var(--color-muted)">3000</text>
<path d="M258.6 70V208" fill="none" stroke="var(--color-line-strong)" stroke-width="0.75" stroke-dasharray="2 5"/>
<text x="258.6" y="227" text-anchor="middle" font-size="13.3" fill="var(--color-muted)">4000</text>
<path d="M318.0 70V208" fill="none" stroke="var(--color-line-strong)" stroke-width="0.75" stroke-dasharray="2 5"/>
<text x="318.0" y="227" text-anchor="middle" font-size="13.3" fill="var(--color-muted)">5000</text>
<path d="M377.4 70V208" fill="none" stroke="var(--color-line-strong)" stroke-width="0.75" stroke-dasharray="2 5"/>
<text x="377.4" y="227" text-anchor="middle" font-size="13.3" fill="var(--color-muted)">6000</text>
<rect x="20" y="68" width="248" height="20" rx="2" fill="var(--color-surface)" opacity="1"/>
<rect x="313" y="68" width="67" height="20" rx="2" fill="var(--color-surface)" opacity="1"/>
<text x="21" y="84" text-anchor="start" font-size="13" fill="var(--color-paper)">With counter · minimum</text>
<text x="379" y="84" text-anchor="end" font-size="14" fill="var(--color-signal)">548</text>
<rect x="21" y="93" width="356.4" height="9" rx="2" fill="var(--color-signal)" opacity="0.08"/>
<rect x="21" y="93" width="32.55" height="9" rx="2" fill="var(--color-signal)" opacity="0.92"/>
<rect x="20" y="116" width="248" height="20" rx="2" fill="var(--color-surface)" opacity="1"/>
<rect x="313" y="116" width="67" height="20" rx="2" fill="var(--color-surface)" opacity="1"/>
<text x="21" y="132" text-anchor="start" font-size="13" fill="var(--color-paper)">With counter · maximum</text>
<text x="379" y="132" text-anchor="end" font-size="14" fill="var(--color-topic-blue)">4,619</text>
<rect x="21" y="141" width="356.4" height="9" rx="2" fill="var(--color-topic-blue)" opacity="0.08"/>
<rect x="21" y="141" width="274.37" height="9" rx="2" fill="var(--color-topic-blue)" opacity="0.92"/>
<rect x="20" y="164" width="248" height="20" rx="2" fill="var(--color-surface)" opacity="1"/>
<rect x="313" y="164" width="67" height="20" rx="2" fill="var(--color-surface)" opacity="1"/>
<text x="21" y="180" text-anchor="start" font-size="13" fill="var(--color-paper)">Without a counter</text>
<text x="379" y="180" text-anchor="end" font-size="14" fill="var(--color-amber)">5,777</text>
<rect x="21" y="189" width="356.4" height="9" rx="2" fill="var(--color-amber)" opacity="0.08"/>
<rect x="21" y="189" width="343.15" height="9" rx="2" fill="var(--color-amber)" opacity="0.92"/>
<path d="M21 208H377" fill="none" stroke="var(--color-line-strong)" stroke-width="1"/>
<path d="M18 240H382" fill="none" stroke="var(--color-line-strong)" stroke-width="1"/>
<path d="M26 257v-4a6 6 0 0 1 12 0v4m-15 0h18v13H23Zm9 5v3" fill="none" stroke="var(--color-signal)" stroke-width="1.2"/>
<text x="53" y="265" text-anchor="start" font-size="12.5" fill="var(--color-paper)">Both modes use the same public key.</text>
</g>
</svg>
<figcaption style="font-size:.875rem;line-height:1.55">An uncertain counter after a restore requires stateless signing. Sizes exclude the public key and all other transaction data. <a href="#source-S21">S21</a> <a href="#source-S22">S22</a></figcaption>
</figure>

Chow worries that individuals who want the freedom to restore a wallet could end up paying for larger signatures while custodians able to customise their equipment get to use smaller ones. Even a custodian would have to make sure two recovery sites could never resume signing at the same counter value. Keeping that record reliably could become a competitive advantage in the business of holding other people’s keys. [S21](#source-S21) [S22](#source-S22)

Gregory Maxwell raised the opposite concern on December 12. If large exchanges all preferred the counter-free option for routine withdrawals, they would eat into the space everyone else needed to move coins to safety. He favours keeping a larger curve available and objects to a compulsory tripwire. One company’s choice imposes costs on strangers, a twist on the [transaction weight](/en/glossary/poids-de-transaction/) problem behind [our October estimate of the block space a migration would take](/en/analysis/bitcoin-quantum-cost-changing-keys/). [S13](#source-S13) [S23](#source-S23)

## BlackRock can pay for tests. Who will accept the payments?

On December 7, the Bitcoin Security Consortium, whose members include BlackRock, Coinbase, Fidelity Digital Assets and Strategy, endorsed the developers’ December 3 commitment. Members offered to fund work, review proposals and get their systems ready with their vendors. The object of that pledge matters. They backed the work on signatures. Hashcover would appear four days later. [S04](#source-S04) [S05](#source-S05) [S19](#source-S19)

Their interests can diverge. [Strategy holds bitcoin on its own balance sheet](/en/analysis/strategy-saylor-bitcoin-bet/). IBIT’s custodian safeguards keys for the trust. Anyone selling an IBIT share on Nasdaq would like a price close to the value of the coins behind it. Each has good reason to want a quick upgrade. Whoever tries it first with real money bears the cost of discovering defects that everyone else can then avoid. [S02](#source-S02) [S03](#source-S03) [S05](#source-S05) [S30](#source-S30)

The size of a bitcoin holding is a poor measure of that institution’s influence. A custodian can delay a format for its clients while it tests recovery procedures. An exchange could make the same format commonplace by offering it as the default on every withdrawal. That influence extends as far as the computer on the other end. Each node checks blocks against the rules its operator chose to run. [S06](#source-S06) [S16](#source-S16) [S24](#source-S24)

In November 2017, the backers of SegWit2x called off a planned doubling of the base block size for lack of broad agreement. [The block size war](/en/analysis/bitcoin-old-keys-migration/) left corporate boards with an awkward lesson. They can set a deadline for their own staff to be ready. They can’t set a date for the rest of the world to accept their payments. [S07](#source-S07)

## All it takes is a hesitant broker

Keep Bitcoin on a single chain for a moment, with signatures as secure as ever and investors looking to sell. When IBIT trades far enough below the value of its bitcoin, a broker can buy the discounted shares, assemble **40,000** into a basket and take it to the trust for redemption. This privilege belongs to [authorised participants](/en/glossary/participant-autorise/), brokers under contract. They can receive bitcoin or the proceeds of its sale. Their purchases on the exchange help close the discount. [S02](#source-S02) [S03](#source-S03)

Now suppose the custodian delays transfers during a software change. The broker knows the price of the shares it can buy right now. How long it will take to get paid is another matter. It might demand a wider discount for taking that risk or walk away. An investor who needs to sell today could get less for the shares. **Every key still works in this example.** [S02](#source-S02)

The annual report lists network disruptions and fee spikes among the obstacles that could put traders off this arbitrage. Formally suspending redemptions requires specific circumstances. One is a finding by the sponsor that it is no longer reasonably practicable to deliver, sell or value the bitcoin. Brokers can step back and the gap can widen well before any announcement. Selling a share to another investor and redeeming a basket with the trust are separate trades. [S02](#source-S02) [S03](#source-S03)

## If both bitcoins find buyers

Now take the scenario to its extreme. Incompatible rules leave two lasting chains. Hashcover envisions a change that older software can live with, a *soft fork*. A network that adopted Tripwire would be enforcing a previously agreed rule if it ever triggered. It would take a much deeper rupture to bring the split defined in the trust agreement into play. [S01](#source-S01) [S06](#source-S06) [S14](#source-S14) [S20](#source-S20)

Who owns the coins while the sponsor makes up its mind? IBIT’s annual report allows for a period when the trust holds both assets. The clause on page 25 binds the sponsor to the tax provisions of the agreement. Yet the trust warns that giving up the second asset may prove ineffective for US federal tax purposes. That leaves a US investor facing the possibility of a tax bill on a coin they may never see a cent from. [S01](#source-S01) [S02](#source-S02)

Three decisions could then go different ways. The sponsor picks the asset for IBIT. Coinbase Custody, which holds the keys, may temporarily suspend services in a fork and choose which branches to support, subject to a commitment to support at least the original asset. For the index used to value the fund’s bitcoin, CME CF policy identifies the original asset by the trading symbol the constituent exchanges keep using. [S01](#source-S01) [S02](#source-S02) [S24](#source-S24) [S25](#source-S25)

<figure class="infographic" id="figure-03" style="width:100%;max-width:436px;margin:2.1rem auto 2.45rem;padding-bottom:.35rem">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 264" style="display:block;width:100%;height:auto" role="img" aria-labelledby="pq-3-en-title pq-3-en-desc">
<title id="pq-3-en-title">Two chains, one asset in IBIT</title>
<desc id="pq-3-en-desc">Hypothetical split. The sponsor chooses A and exchanges keep BTC for B.</desc>
<rect x="1" y="1" width="398" height="262" rx="15" fill="var(--color-surface)" stroke="var(--color-line-strong)"/>
<g font-family="var(--font-read,system-ui,sans-serif)" font-weight="400" stroke-linecap="round" stroke-linejoin="round">
<text x="18" y="28" text-anchor="start" font-size="15.5" fill="var(--color-bright)">Two chains, one asset in IBIT</text>
<text x="18" y="50" text-anchor="start" font-size="13.1" fill="var(--color-muted)">Possible disagreement · terms on December 13, 2026</text>
<path d="M24 128H93Q105 128 105 116V99Q105 87 117 87H166" fill="none" stroke="var(--color-signal)" stroke-width="1.4"/>
<path d="M80 128H93Q105 128 105 140V157Q105 169 117 169H166" fill="none" stroke="var(--color-topic-blue)" stroke-width="1.4"/>
<rect x="21" y="119" width="18" height="18" rx="3" fill="var(--color-surface)" opacity="1"/><path d="M24 120h12q2 0 2 2v12q0 2 -2 2h-12q-2 0 -2 -2v-12q0 -2 2 -2Zm2 5h8m-8 5h5" fill="none" stroke="var(--color-paper)" stroke-width="1.15"/>
<rect x="48" y="119" width="18" height="18" rx="3" fill="var(--color-surface)" opacity="1"/><path d="M51 120h12q2 0 2 2v12q0 2 -2 2h-12q-2 0 -2 -2v-12q0 -2 2 -2Zm2 5h8m-8 5h5" fill="none" stroke="var(--color-paper)" stroke-width="1.15"/>
<rect x="75" y="119" width="18" height="18" rx="3" fill="var(--color-surface)" opacity="1"/><path d="M78 120h12q2 0 2 2v12q0 2 -2 2h-12q-2 0 -2 -2v-12q0 -2 2 -2Zm2 5h8m-8 5h5" fill="none" stroke="var(--color-paper)" stroke-width="1.15"/>
<rect x="122" y="78" width="18" height="18" rx="3" fill="var(--color-surface)" opacity="1"/><path d="M125 79h12q2 0 2 2v12q0 2 -2 2h-12q-2 0 -2 -2v-12q0 -2 2 -2Zm2 5h8m-8 5h5" fill="none" stroke="var(--color-signal)" stroke-width="1.15"/>
<rect x="122" y="160" width="18" height="18" rx="3" fill="var(--color-surface)" opacity="1"/><path d="M125 161h12q2 0 2 2v12q0 2 -2 2h-12q-2 0 -2 -2v-12q0 -2 2 -2Zm2 5h8m-8 5h5" fill="none" stroke="var(--color-topic-blue)" stroke-width="1.15"/>
<circle cx="163" cy="87" r="12" fill="var(--color-surface)" stroke="var(--color-signal)" stroke-width="1.25"/>
<circle cx="163" cy="169" r="12" fill="var(--color-surface)" stroke="var(--color-topic-blue)" stroke-width="1.25"/>
<text x="163" y="92" text-anchor="middle" font-size="13" fill="var(--color-signal)">A</text>
<text x="163" y="174" text-anchor="middle" font-size="13" fill="var(--color-topic-blue)">B</text>
<text x="57" y="156" text-anchor="middle" font-size="13.2" fill="var(--color-muted)">Shared</text>
<text x="57" y="171" text-anchor="middle" font-size="13.2" fill="var(--color-muted)">ledger</text>
<path d="M176 87H200m-5 -4 5 4 -5 4" fill="none" stroke="var(--color-signal)" stroke-width="1.2"/>
<path d="M176 169H200m-5 -4 5 4 -5 4" fill="none" stroke="var(--color-topic-blue)" stroke-width="1.2"/>
<text x="211" y="82" text-anchor="start" font-size="13.5" fill="var(--color-signal)">Sponsor’s choice</text>
<text x="211" y="100" text-anchor="start" font-size="13.2" fill="var(--color-paper)">Asset held by IBIT</text>
<text x="211" y="164" text-anchor="start" font-size="13.5" fill="var(--color-topic-blue)">BTC ticker retained</text>
<text x="211" y="182" text-anchor="start" font-size="13.2" fill="var(--color-paper)">Asset priced by the index</text>
<path d="M369 73h9v39q0 16 -14 16h-16m21 59h9v-43q0 -16 -14 -16" fill="none" stroke="var(--color-muted)" stroke-width="1.1"/>
<text x="336" y="135" text-anchor="middle" font-size="16" fill="var(--color-accent)">≠</text>
<path d="M18 202H382" fill="none" stroke="var(--color-line-strong)" stroke-width="1"/>
<text x="200" y="224" text-anchor="middle" font-size="13.3" fill="var(--color-paper)">If the sponsor finds the index unreliable,</text>
<text x="200" y="242" text-anchor="middle" font-size="13.3" fill="var(--color-paper)">the trust can temporarily use fair value.</text>
</g>
</svg>
<figcaption style="font-size:.875rem;line-height:1.55">Illustrative case. An accurate quote for B could misrepresent a holding of A. Custody terms separately govern service on each branch. <a href="#source-S01">S01</a> <a href="#source-S02">S02</a> <a href="#source-S03">S03</a> <a href="#source-S24">S24</a> <a href="#source-S25">S25</a></figcaption>
</figure>

Suppose exchanges keep the BTC ticker on one branch while the sponsor thinks the community has rallied behind the other. The index could give a perfectly accurate price for the asset the trust just gave up. IBIT has a fallback. If the CME CF Bitcoin Reference Rate for New York becomes unavailable or the sponsor judges it unreliable, the trust can temporarily use fair value procedures approved by its trustee, BlackRock Fund Advisors. A broker would still need a counterparty willing to deliver the chosen asset at that price. [S02](#source-S02) [S03](#source-S03) [S25](#source-S25)

A second custodian appears in the accounts. In the quarterly filing dated November 6, the sponsor said it had no plans at the time to move any bitcoin to Anchorage Digital Bank. The appointment gives the trust an option. Its value in a crisis would depend on how quickly the transfer could happen and which branch Anchorage would support. [S02](#source-S02) [S03](#source-S03)

## Other people’s keys are an investor’s problem too

Coinbase’s quantum advisory board devoted a report to the fate of abandoned coins, exploring compromises between freezing them and keeping the existing rules. The December proposals offer new destinations to people who can still sign. Restrictions on old signatures and a recovery process are the subject of a separate draft, BIP 361. Whoever controlled the 2009 mining reward was able to move the funds. For coins that stay put, the ledger looks exactly the same whether the owner is waiting or the key is gone. [S11](#source-S11) [S12](#source-S12) [S14](#source-S14) [S19](#source-S19) [S26](#source-S26) [S27](#source-S27)

IBIT’s quarterly filing spells out the risk that survives even a flawless migration. Large-scale theft elsewhere could undermine confidence in Bitcoin and drive down the share price with every coin in the trust intact. That gives institutions a reason to pay for software that will also protect strangers who will never be their customers. [S03](#source-S03) [S05](#source-S05)

To judge how ready they are, I’d like to see the results of a drill. Nasdaq opens and a broker presents a basket for redemption. The custodian has just restored its signing system from a backup. The index publishes a price. **Which bitcoin does the broker get, and when?** That is where the ability to sign a transaction meets the obligation to settle a trade.

## Limits

Documents reviewed through December 13, 2026. The mining reward spend, signature sizes and IBIT terms can be checked directly. The recovery drill, delayed transfers and chain split are scenarios. The documents leave custodians’ internal migration procedures and final activation terms open. IBIT’s arrangements are specific to this US product. Signature sizes exclude the rest of the transaction. Fees will also depend on demand for block space.

## Sources

<ol class="sources-list" role="list">
<li id="source-S01">
<span class="source-meta">S01 · iShares Bitcoin Trust ETF · Published: 2025-07-02 · Accessed: 2026-12-13</span>
<a href="https://www.sec.gov/Archives/edgar/data/1980994/000143774925022009/ex_835747.htm" target="_blank" rel="noopener noreferrer">The sponsor’s authority to choose a network</a>
<details><summary>Passages and scope</summary><p>June 27 agreement filed July 2. Definition of fork, § 4.10, p. 23, and § 5.3 (c) and (e), p. 25. Compare contractual powers with the policy in S02.</p></details>
</li>
<li id="source-S02">
<span class="source-meta">S02 · iShares Bitcoin Trust ETF · Published: 2026-02-27 · Accessed: 2026-12-13</span>
<a href="https://www.sec.gov/Archives/edgar/data/1980994/000143774926006058/bit20251231_10k.htm" target="_blank" rel="noopener noreferrer">2025 Form 10-K, custody and fork risk</a>
<details><summary>Passages and scope</summary><p>Items 1 and 1A. See “Redemptions may be suspended only”, “disagree with Shareholders” and “irrevocably abandon”. Covers disagreement, arbitrage and the risk of picking the less valuable asset. The tax discussion covers temporary ownership of both assets and uncertainty over abandonment.</p></details>
</li>
<li id="source-S03">
<span class="source-meta">S03 · iShares Bitcoin Trust ETF · Published: 2026-11-06 · Accessed: 2026-12-13</span>
<a href="https://www.sec.gov/Archives/edgar/data/1980994/000143774926035539/ibit20260930_10q.htm" target="_blank" rel="noopener noreferrer">Third-quarter 2026 Form 10-Q</a>
<details><summary>Passages and scope</summary><p>Notes, baskets and valuation. Risk factors, pp. 20 and 21, describe how theft from other holders could affect the trust.</p></details>
</li>
<li id="source-S04">
<span class="source-meta">S04 · Pieter Wuille et al. · Published: 2026-12-03 · Accessed: 2026-12-13</span>
<a href="https://delvingbitcoin.org/t/joint-statement-on-post-quantum-signature-prioritization/3166" target="_blank" rel="noopener noreferrer">Nine developers set a drafting target</a>
<details><summary>Passages and scope</summary><p>Opening post and signatures. The January target covers drafts for public review.</p></details>
</li>
<li id="source-S05">
<span class="source-meta">S05 · Bitcoin Magazine · Published: 2026-12-07 · Accessed: 2026-12-13</span>
<a href="https://bitcoinmagazine.com/news/blackrock-coinbase-strategy-back-quantum" target="_blank" rel="noopener noreferrer">The Bitcoin Security Consortium pledge</a>
<details><summary>Passages and scope</summary><p>December 7 statement reproduced in the article. The rollout pledge is conditional on consensus.</p></details>
</li>
<li id="source-S06">
<span class="source-meta">S06 · Bitcoin Developer Guide · Published: not specified · Accessed: 2026-12-13</span>
<a href="https://developer.bitcoin.org/devguide/block_chain.html" target="_blank" rel="noopener noreferrer">Block validation and changes to consensus rules</a>
<details><summary>Passages and scope</summary><p>Introduction and Consensus Rule Changes. Distinguishes block compatibility from an actual split.</p></details>
</li>
<li id="source-S07">
<span class="source-meta">S07 · Mike Belshe · Published: 2017-11-08 · Accessed: 2026-12-13</span>
<a href="https://www.learnbitcoin.com/archive/lists/segwit2x/t/2017/segwit2x-final-steps" target="_blank" rel="noopener noreferrer">The message suspending SegWit2x</a>
<details><summary>Passages and scope</summary><p>Opening email on the archived list. The organisers explain why they called off the increase.</p></details>
</li>
<li id="source-S08">
<span class="source-meta">S08 · Crypto Flash · Published: 2026-12-13 · Accessed: 2026-12-13</span>
<a href="https://www.youtube.com/watch?v=XH0ZD4EH0RQ" target="_blank" rel="noopener noreferrer">The debate over the two designs</a>
<details><summary>Passages and scope</summary><p>French automatic transcript, 07:51 to 16:08. A reporting lead. Designs checked against the original proposals.</p></details>
</li>
<li id="source-S09">
<span class="source-meta">S09 · Anthropic &amp; OpenAI · Published: 2026-12-05 · Accessed: 2026-12-13</span>
<a href="https://www.anthropic.com/news/joint-statement-cryptography" target="_blank" rel="noopener noreferrer">Joint statement on cryptographic advances</a>
<details><summary>Passages and scope</summary><p>First three paragraphs. Scope of the claims, disclosure and distinction from lattice research.</p></details>
</li>
<li id="source-S10">
<span class="source-meta">S10 · Tim Ruffing · Published: 2026-12-12 · Accessed: 2026-12-13</span>
<a href="https://delvingbitcoin.org/t/why-bitcoin-needs-to-move-off-secp256k1-quickly/3588" target="_blank" rel="noopener noreferrer">The uncertain cost of attacking multiple keys</a>
<details><summary>Passages and scope</summary><p>Opening post. The author’s reasoning about marginal cost and classical computing.</p></details>
</li>
<li id="source-S11">
<span class="source-meta">S11 · mempool.space · Published: 2009-12-20 · Accessed: 2026-12-13</span>
<a href="https://mempool.space/tx/4beb350b2563175427d36c6924bea4faa5fc2f1b251f3ae53e7ba60b3fdc679b" target="_blank" rel="noopener noreferrer">Block 30,692 reward</a>
<details><summary>Passages and scope</summary><p>UTC block date. First coinbase output, 50 BTC in P2PK format.</p></details>
</li>
<li id="source-S12">
<span class="source-meta">S12 · mempool.space · Published: 2026-12-03 · Accessed: 2026-12-13</span>
<a href="https://mempool.space/tx/c123066c94dab16ce63f845ab05623b98543fa2a8882c013a6ee9c37e7813efb" target="_blank" rel="noopener noreferrer">Five inputs in block 978,573</a>
<details><summary>Passages and scope</summary><p>UTC block time. The third input spends the reward. A single P2WSH output.</p></details>
</li>
<li id="source-S13">
<span class="source-meta">S13 · BIP 141 · Published: not specified · Accessed: 2026-12-13</span>
<a href="https://github.com/bitcoin/bips/blob/master/bip-0141.mediawiki" target="_blank" rel="noopener noreferrer">Witness script hash and block weight</a>
<details><summary>Passages and scope</summary><p>P2WSH and Block size. The witness script is supplied at spending time.</p></details>
</li>
<li id="source-S14">
<span class="source-meta">S14 · Antoine Poinsot et al. · Published: 2026-12-07 · Accessed: 2026-12-13</span>
<a href="https://delvingbitcoin.org/t/design-for-a-bitcoin-cryptography-upgrade/3338" target="_blank" rel="noopener noreferrer">The P-521 and SHRINCS design</a>
<details><summary>Passages and scope</summary><p>Details, Rationale and December 8 edit. Distinguishes hybrids requiring SHRINCS from curve-only branches.</p></details>
</li>
<li id="source-S15">
<span class="source-meta">S15 · BIP 360 · Published: not specified · Accessed: 2026-12-13</span>
<a href="https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki" target="_blank" rel="noopener noreferrer">P2MR, removing the direct key path</a>
<details><summary>Passages and scope</summary><p>Abstract and Motivation. Draft addressing long exposure and Taproot’s direct key path.</p></details>
</li>
<li id="source-S16">
<span class="source-meta">S16 · Pieter Wuille · Published: 2026-12-10 · Accessed: 2026-12-13</span>
<a href="https://delvingbitcoin.org/t/the-need-for-an-expectation-of-ecc-disabling-in-new-output-types/3485" target="_blank" rel="noopener noreferrer">Why plan for a cutoff from the start</a>
<details><summary>Passages and scope</summary><p>Opening post. The author’s argument on wallet incentives and the possibility of a later rule change.</p></details>
</li>
<li id="source-S17">
<span class="source-meta">S17 · Pieter Wuille · Published: 2026-06-25 · Accessed: 2026-12-13</span>
<a href="https://groups.google.com/g/bitcoindev/c/aWYtPLVPZ3U/m/htpzI5r3AgAJ" target="_blank" rel="noopener noreferrer">The original test spend proposal</a>
<details><summary>Passages and scope</summary><p>Tripwire in the first message. Original concept of an on-chain trigger. See S14 and S18 for P-521.</p></details>
</li>
<li id="source-S18">
<span class="source-meta">S18 · Bitcoin Optech · Published: 2026-12-11 · Accessed: 2026-12-13</span>
<a href="https://bitcoinops.org/en/newsletters/2026/12/11/" target="_blank" rel="noopener noreferrer">Newsletter 435, design and objections</a>
<details><summary>Passages and scope</summary><p>First news item. P-521 test key, revisions and objections. Technical summary.</p></details>
</li>
<li id="source-S19">
<span class="source-meta">S19 · James O’Beirne et al. · Published: 2026-12-11 · Accessed: 2026-12-13</span>
<a href="https://delvingbitcoin.org/t/hashcover-safeguard-ecc-break-with-mimimal-change/3559" target="_blank" rel="noopener noreferrer">Introducing Hashcover</a>
<details><summary>Passages and scope</summary><p>Philosophy, Details and Roadmap. P2MR and optional SHRINCS verification without P-521 or Tripwire.</p></details>
</li>
<li id="source-S20">
<span class="source-meta">S20 · Brandon Black · Hashcover · Published: 2026-12-13 · Accessed: 2026-12-13</span>
<a href="https://github.com/bitcoin-hashcover/bips/blob/8eb651586306b0163b248c2e5adea75c4aa34e00/bip-checkshrincs.md" target="_blank" rel="noopener noreferrer">Verification and relay rules</a>
<details><summary>Passages and scope</summary><p>December 13 revision. Abstract, Motivation, Backward compatibility and Deployment. The gap is 548 minus 520. Relay and validation limits differ.</p></details>
</li>
<li id="source-S21">
<span class="source-meta">S21 · SHRINCS · Published: 2026-12-10 · Accessed: 2026-12-13</span>
<a href="https://github.com/SHRINCS/bips/blob/7bfbd444c4dd8b3899413509b4c0fec5a5c3a1de/bip-XXXX.md" target="_blank" rel="noopener noreferrer">Signing and recovery in version 0.2.0</a>
<details><summary>Passages and scope</summary><p>Overview, size table and On Managing State. Signatures alone. Parameters differ from standard SLH-DSA. The security proof is work in progress.</p></details>
</li>
<li id="source-S22">
<span class="source-meta">S22 · Ava Chow · Published: 2026-12-09 · Accessed: 2026-12-13</span>
<a href="https://delvingbitcoin.org/t/design-for-a-bitcoin-cryptography-upgrade/3338/113" target="_blank" rel="noopener noreferrer">The self-custody objection</a>
<details><summary>Passages and scope</summary><p>Post 113. Detecting restores and possible advantages for specialised hardware. The cancelled payment is our illustration.</p></details>
</li>
<li id="source-S23">
<span class="source-meta">S23 · Gregory Maxwell · Published: 2026-12-12 · Accessed: 2026-12-13</span>
<a href="https://delvingbitcoin.org/t/hashcover-safeguard-ecc-break-with-mimimal-change/3559/12" target="_blank" rel="noopener noreferrer">Exchange withdrawals during migration</a>
<details><summary>Passages and scope</summary><p>Post 12. Competition for block space and the case for an optional larger curve.</p></details>
</li>
<li id="source-S24">
<span class="source-meta">S24 · Coinbase · iShares · Published: 2024-08-08 · Accessed: 2026-12-13</span>
<a href="https://www.sec.gov/Archives/edgar/data/1980994/000143774924025406/ex_709945.htm" target="_blank" rel="noopener noreferrer">The Coinbase prime broker agreement</a>
<details><summary>Passages and scope</summary><p>Exhibit 10.1 filed August 8. § 18.1 and Exhibit A, § 2.3. Suspension and withdrawal instructions cross-checked against S02.</p></details>
</li>
<li id="source-S25">
<span class="source-meta">S25 · CF Benchmarks · Published: 2024-11-04 · Accessed: 2026-12-13</span>
<a href="https://docs.cfbenchmarks.com/CME%20CF%20Hard%20Fork%20Policy.pdf" target="_blank" rel="noopener noreferrer">CME CF and the original ticker</a>
<details><summary>Passages and scope</summary><p>Version 7.3, pp. 4 and 5. Fork criteria and original token definition. A separate index can track the new asset.</p></details>
</li>
<li id="source-S26">
<span class="source-meta">S26 · BIP 361 · Published: not specified · Accessed: 2026-12-13</span>
<a href="https://github.com/bitcoin/bips/blob/master/bip-0361.mediawiki" target="_blank" rel="noopener noreferrer">Legacy signature sunset</a>
<details><summary>Passages and scope</summary><p>Abstract, phases A and B. Informational draft contingent on a post-quantum output type.</p></details>
</li>
<li id="source-S27">
<span class="source-meta">S27 · Coinbase Independent Advisory Board · Published: not specified · Accessed: 2026-12-13</span>
<a href="https://assets.ctfassets.net/sygt3q11s4a9/7j0jOXvCOdiLJrSms8XGZX/efa76ca97fd696fd90e9cef7ec8cb1aa/Quantum_Migration_Abandoned_Coins_V5_8June2026.pdf" target="_blank" rel="noopener noreferrer">Post-Quantum Migration and Abandoned Coins</a>
<details><summary>Passages and scope</summary><p>2026 paper, pp. 2 and 8. The board distinguishes the technical transition from the governance decision and examines compromises.</p></details>
</li>
<li id="source-S28">
<span class="source-meta">S28 · mempool.space · Published: not specified · Accessed: 2026-12-13</span>
<a href="https://mempool.space/api/tx/c123066c94dab16ce63f845ab05623b98543fa2a8882c013a6ee9c37e7813efb/outspend/0" target="_blank" rel="noopener noreferrer">Status of the new output</a>
<details><summary>Passages and scope</summary><p>Live reading on December 13 at about 17:39 UTC. The spent field was false. It can change.</p></details>
</li>
<li id="source-S29">
<span class="source-meta">S29 · Bitcoin BIPs · Published: 2026-12-10 · Accessed: 2026-12-13</span>
<a href="https://github.com/bitcoin/bips/pull/2407" target="_blank" rel="noopener noreferrer">SHRINCS submitted for review</a>
<details><summary>Passages and scope</summary><p>Pull request 2407, open at review time. The number identifies the GitHub request.</p></details>
</li>
<li id="source-S30">
<span class="source-meta">S30 · Strategy · Published: 2026-12-07 · Accessed: 2026-12-13</span>
<a href="https://www.sec.gov/Archives/edgar/data/1050446/000119312526488929/mstr-20261207.htm" target="_blank" rel="noopener noreferrer">Strategy’s bitcoin purchase</a>
<details><summary>Passages and scope</summary><p>December 7 Form 8-K announcement. Purchase by the company for its own account.</p></details>
</li>
</ol>
