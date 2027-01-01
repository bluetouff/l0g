---
title: "Could a cyberattack trigger the next bank run?"
seoTitle: "Cyber bank run: why a solvent bank can still stop paying | l0g"
ogTitle: "Can a cyberattack trigger a bank run?"
description: "A cyberattack can stop payments at a solvent bank. Follow the money through three banking crises and see how a payment freeze could turn into a run."
pubDate: "2027-01-01"
tags: ["banks", "liquidity", "cybersecurity", "payments", "ECB", "FDIC"]
draft: false
ogImage: "/illustrations/news/bank-run-informatique-2027-01-01.jpg"
ogLayout: "immersive"
sourceArticle: "prochain-bank-run-informatique"
sourceUpdatedDate: "2027-01-01"
---

**Payroll is due. The company can still see the right balance on its screen, and its bank has the money to make the transfer. Yet the bank puts the payment on hold. After a breach, it needs to establish which balances it can trust and whether it has already sent the instruction. Once payments resume, customers may use their first chance to move their deposits. An IT incident can then become a liquidity crisis.**

That is a scenario. In December 2026, the European Systemic Risk Board ranked cyber risk as the biggest systemic threat to the EU financial system. The Federal Reserve had already identified a reason for customers to move their money even when a bank is financially sound: fear that they might lose access to their own accounts. A run starts as that decision spreads and withdrawals accelerate. If the affected payment channel is shut completely, instructions can pile up while funds stay put. [S01](#source-S01) [S02](#source-S02)

## From a balance on screen to money in another account

A deposit is money the bank owes its customer. Among the bank’s assets are loans, securities and balances held at the central bank. **Solvency** depends on the value of those assets relative to everything the bank owes. **Liquidity** is the funding it can raise in time to make a payment. Timing matters: a loan due in ten years can be worth a great deal today and still be difficult to turn into cash this morning. Our [guide to reading a bank’s balance sheet](/en/guides/read-bank-health/) explains the distinction. [S03](#source-S03) [S04](#source-S04)

Follow a transfer to see where [**operational availability**](/en/glossary/disponibilite-de-service/) comes in. The bank needs to authenticate its customer, rely on a sound record of the account and send the instruction. Settlement is the movement of funds that discharges the obligation between the two banks. The receiving bank needs to credit the right account. The customer’s screen may show the last known balance while more recent entries are still being checked. As service returns, one question is just as urgent as establishing the balance: which transfers submitted before the shutdown reached their destination? Replaying an instruction before checking its status could pay it twice. [S05](#source-S05) [S06](#source-S06) [S07](#source-S07)

## Three shocks hit the same batch of transfers

Start with a fictional bank. It has €120 million in assets, €100 million in liabilities and €20 million in immediately available funds that count towards its assets. Customers ask to transfer a combined €15 million. The simulation stops at the first payment deadline, before any outside intervention. [S03](#source-S03) [S04](#source-S04) [S05](#source-S05)

<figure class="bank-run-figure" style="margin:1.55rem 0 1.75rem;padding-bottom:0.35rem;">
<svg class="bank-run-desktop" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 304" role="img" aria-labelledby="bank-simulation-title bank-simulation-desc" style="width:100%;height:auto;max-width:540px;margin-inline:auto;border-radius:12px;">
<title id="bank-simulation-title">The same €15m batch of transfers</title>
<desc id="bank-simulation-desc">In this fictional simulation, a loan loss leaves negative equity but all €15m can technically settle. After earlier outflows the bank stays solvent and settles €8m. After a cyberattack it stays solvent with €20m available, but settles nothing through the suspended channel.</desc>
<rect x="1" y="1" width="478" height="302" rx="11" fill="var(--color-surface)" stroke="var(--color-line-strong)"/>
<g font-family="system-ui, sans-serif" font-weight="400">
<text x="17" y="29" text-anchor="start" font-size="20" fill="var(--color-bright)">The same €15m batch of transfers</text>
<path d="M17 44H463" fill="none" stroke="var(--color-line)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<text x="17" y="67" text-anchor="start" font-size="16" fill="var(--color-muted)">Shock</text>
<text x="198" y="67" text-anchor="start" font-size="16" fill="var(--color-muted)">Capacity</text>
<text x="342" y="67" text-anchor="start" font-size="16" fill="var(--color-muted)">At the deadline</text>
<path d="M17 81H463" fill="none" stroke="var(--color-line)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="31" cy="112" r="14" fill="var(--color-surface)" stroke="var(--color-accent)" stroke-width="1.25"/>
<g transform="translate(31 112)"><path d="M-9 5h18M-8 1v-9h16v7M-6-3l4 4 3-4 5 5m-4 2h6" fill="none" stroke="var(--color-accent)" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></g>
<text x="53" y="108" text-anchor="start" font-size="17" fill="var(--color-bright)">Loan losses</text>
<text x="53" y="130" text-anchor="start" font-size="15" fill="var(--color-accent)">Equity −€10m</text>
<path d="M178 115h9m-4-4 4 4-4 4" fill="none" stroke="var(--color-line-strong)" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
<text x="198" y="108" text-anchor="start" font-size="17" fill="var(--color-bright)">€20m ready</text>
<text x="198" y="130" text-anchor="start" font-size="15" fill="var(--color-muted)">Payments open</text>
<path d="M323 115h9m-4-4 4 4-4 4" fill="none" stroke="var(--color-line-strong)" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
<text x="342" y="102" text-anchor="start" font-size="17" fill="var(--color-signal)">€15m paid</text>
<rect x="343" y="110" width="115" height="8" rx="5" fill="none" stroke="var(--color-line-strong)"/>
<rect x="343" y="110" width="115.0" height="8" rx="5" fill="var(--color-signal)"/>
<text x="342" y="138" text-anchor="start" font-size="15" fill="var(--color-muted)">€0m held</text>
<path d="M17 157H463" fill="none" stroke="var(--color-line)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="31" cy="188" r="14" fill="var(--color-surface)" stroke="var(--color-amber)" stroke-width="1.25"/>
<g transform="translate(31 188)"><path d="M-8-7h14v14H-8zM-5-3h8m-8 3h7m3-4 4 4-4 4" fill="none" stroke="var(--color-amber)" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></g>
<text x="53" y="184" text-anchor="start" font-size="17" fill="var(--color-bright)">Earlier outflows</text>
<text x="53" y="206" text-anchor="start" font-size="15" fill="var(--color-amber)">Equity +€20m</text>
<path d="M178 191h9m-4-4 4 4-4 4" fill="none" stroke="var(--color-line-strong)" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
<text x="198" y="184" text-anchor="start" font-size="17" fill="var(--color-bright)">€8m ready</text>
<text x="198" y="206" text-anchor="start" font-size="15" fill="var(--color-muted)">Payments open</text>
<path d="M323 191h9m-4-4 4 4-4 4" fill="none" stroke="var(--color-line-strong)" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
<text x="342" y="178" text-anchor="start" font-size="17" fill="var(--color-signal)">€8m paid</text>
<rect x="343" y="186" width="115" height="8" rx="5" fill="none" stroke="var(--color-line-strong)"/>
<rect x="343" y="186" width="61.33" height="8" rx="5" fill="var(--color-signal)"/>
<text x="342" y="214" text-anchor="start" font-size="15" fill="var(--color-muted)">€7m held</text>
<path d="M17 233H463" fill="none" stroke="var(--color-line)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="31" cy="264" r="14" fill="var(--color-surface)" stroke="var(--color-topic-blue)" stroke-width="1.25"/>
<g transform="translate(31 264)"><path d="M-7 0h-4m22 0H7M-8-4v8m16-8v8M-5 5l4-10m1 10 4-10" fill="none" stroke="var(--color-topic-blue)" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></g>
<text x="53" y="260" text-anchor="start" font-size="17" fill="var(--color-bright)">Cyberattack</text>
<text x="53" y="282" text-anchor="start" font-size="15" fill="var(--color-topic-blue)">Equity +€20m</text>
<path d="M178 267h9m-4-4 4 4-4 4" fill="none" stroke="var(--color-line-strong)" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
<text x="198" y="260" text-anchor="start" font-size="17" fill="var(--color-bright)">€20m ready</text>
<text x="198" y="282" text-anchor="start" font-size="15" fill="var(--color-muted)">Payments paused</text>
<path d="M323 267h9m-4-4 4 4-4 4" fill="none" stroke="var(--color-topic-blue)" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2 2"/>
<text x="342" y="254" text-anchor="start" font-size="17" fill="var(--color-bright)">€0m paid</text>
<rect x="343" y="262" width="115" height="8" rx="5" fill="none" stroke="var(--color-line-strong)"/>
<text x="342" y="290" text-anchor="start" font-size="15" fill="var(--color-muted)">€15m held</text>
</g>
</svg>
<svg class="bank-run-mobile" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 282" role="img" aria-labelledby="bank-simulation-mobile-title bank-simulation-mobile-desc" style="width:100%;height:auto;max-width:390px;margin-inline:auto;border-radius:12px;">
<title id="bank-simulation-mobile-title">The same €15m batch of transfers</title>
<desc id="bank-simulation-mobile-desc">In this fictional simulation, a loan loss leaves negative equity but all €15m can technically settle. After earlier outflows the bank stays solvent and settles €8m. After a cyberattack it stays solvent with €20m available, but settles nothing through the suspended channel.</desc>
<rect x="1" y="1" width="298" height="280" rx="11" fill="var(--color-surface)" stroke="var(--color-line-strong)"/>
<g font-family="system-ui, sans-serif" font-weight="400">
<text x="12" y="26" text-anchor="start" font-size="17" fill="var(--color-bright)">€15m in transfers</text>
<path d="M12 37H288" fill="none" stroke="var(--color-line)" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
<text x="12" y="56" text-anchor="start" font-size="13" fill="var(--color-muted)">Shock</text>
<text x="179" y="56" text-anchor="start" font-size="13" fill="var(--color-muted)">At the deadline</text>
<path d="M12 65H288" fill="none" stroke="var(--color-line)" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="24" cy="96" r="11" fill="var(--color-surface)" stroke="var(--color-accent)" stroke-width="1.25"/>
<g transform="translate(24 96)"><path d="M-6 5H6M-6 1v-8H6v6M-5-3l3 3 2-3 5 5" fill="none" stroke="var(--color-accent)" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"/></g>
<text x="42" y="85" text-anchor="start" font-size="14" fill="var(--color-bright)">Loan losses</text>
<text x="42" y="104" text-anchor="start" font-size="13" fill="var(--color-accent)">Equity −€10m</text>
<text x="42" y="122" text-anchor="start" font-size="13" fill="var(--color-muted)">€20m ready</text>
<path d="M162 96h9m-4-4 4 4-4 4" fill="none" stroke="var(--color-line-strong)" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
<text x="179" y="85" text-anchor="start" font-size="14" fill="var(--color-signal)">€15m paid</text>
<rect x="180" y="94" width="103" height="7" rx="3" fill="none" stroke="var(--color-line-strong)"/>
<rect x="180" y="94" width="103.0" height="7" rx="3" fill="var(--color-signal)"/>
<text x="179" y="122" text-anchor="start" font-size="13" fill="var(--color-muted)">€0m held</text>
<path d="M12 135H288" fill="none" stroke="var(--color-line)" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="24" cy="166" r="11" fill="var(--color-surface)" stroke="var(--color-amber)" stroke-width="1.25"/>
<g transform="translate(24 166)"><path d="M-6-5h10v10H-6zM-4-2h6m-6 3h4m4-3 3 3-3 3" fill="none" stroke="var(--color-amber)" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"/></g>
<text x="42" y="155" text-anchor="start" font-size="14" fill="var(--color-bright)">Earlier outflows</text>
<text x="42" y="174" text-anchor="start" font-size="13" fill="var(--color-amber)">Equity +€20m</text>
<text x="42" y="192" text-anchor="start" font-size="13" fill="var(--color-muted)">€8m ready</text>
<path d="M162 166h9m-4-4 4 4-4 4" fill="none" stroke="var(--color-line-strong)" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
<text x="179" y="155" text-anchor="start" font-size="14" fill="var(--color-signal)">€8m paid</text>
<rect x="180" y="164" width="103" height="7" rx="3" fill="none" stroke="var(--color-line-strong)"/>
<rect x="180" y="164" width="54.93" height="7" rx="3" fill="var(--color-signal)"/>
<text x="179" y="192" text-anchor="start" font-size="13" fill="var(--color-muted)">€7m held</text>
<path d="M12 205H288" fill="none" stroke="var(--color-line)" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="24" cy="236" r="11" fill="var(--color-surface)" stroke="var(--color-topic-blue)" stroke-width="1.25"/>
<g transform="translate(24 236)"><path d="M-8 0h4m8 0h4M-5-3v6m10-6v6M-2 4l4-8" fill="none" stroke="var(--color-topic-blue)" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"/></g>
<text x="42" y="225" text-anchor="start" font-size="14" fill="var(--color-bright)">Cyberattack</text>
<text x="42" y="244" text-anchor="start" font-size="13" fill="var(--color-topic-blue)">Equity +€20m</text>
<text x="42" y="262" text-anchor="start" font-size="13" fill="var(--color-muted)">Channel paused</text>
<path d="M162 236h9m-4-4 4 4-4 4" fill="none" stroke="var(--color-topic-blue)" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
<text x="179" y="225" text-anchor="start" font-size="14" fill="var(--color-bright)">€0m paid</text>
<rect x="180" y="234" width="103" height="7" rx="3" fill="none" stroke="var(--color-line-strong)"/>
<text x="179" y="262" text-anchor="start" font-size="13" fill="var(--color-muted)">€15m held</text>
</g>
</svg>
<figcaption style="max-width:540px;margin-inline:auto;">Fictional bank at the first payment deadline. Amounts in millions of euros. The solid portion of each bar shows transfers settled out of the same €15 million batch.</figcaption>
</figure>

In the first scenario, a €30 million loss on loans leaves €90 million in assets against €100 million in liabilities. The bank still has the reserves and systems needed to send the €15 million at that instant. The loss remains. The model shows the bank’s capacity to pay at that point. The authorities would then decide how the bank could proceed. [S03](#source-S03)

In the second, earlier withdrawals have consumed €12 million in reserves and reduced liabilities by the same amount. Assets of €108 million still exceed liabilities of €88 million by €20 million. The bank can make only €8 million of payments at the deadline. The other €7 million will have to wait unless funding arrives in time. In the third scenario, the bank suspends the entire channel because it cannot yet trust the records. It still has €20 million available to fund payments. The whole batch remains unsettled. [S03](#source-S03) [S04](#source-S04) [S05](#source-S05)

## When money leaves and when it fails to arrive

Silicon Valley Bank lost **$42 billion in deposits in one day**, on 9 March 2023. It had sold securities at a loss and announced plans to raise capital. Customers moved their money out. The Fed says a further **$100 billion or so** in withdrawals was scheduled or expected for the following day. That was the pressure facing the bank as it was shut on 10 March. Interest-rate exposure and liquidity management feature prominently in the Fed and FDIC accounts. Our analysis of the [US regional banking crisis](/en/analysis/us-regional-banks-liquidity-lcr/) follows that strain from the balance sheet into the bank’s funding. [S03](#source-S03) [S08](#source-S08)

Economists Antonis Kotidis and Stacey Schreft studied an episode in which money was held up on its way out. A cyberattack lasting several days at a technology provider disrupted some client banks’ ability to send payments over Fedwire, the Federal Reserve’s wholesale settlement system. The authors estimate that during the disruption, reserve balances at the banks using the affected service were roughly **18% higher** than they would otherwise have been, based on a comparison with other banks. Funds remained with some senders while their counterparties received less than expected. To make their own payments, receiving banks used their reserves or borrowed. The authors found that these adjustments contained the spillover beyond the first group of receiving banks. [S09](#source-S09)

<figure class="bank-run-figure" style="margin:1.55rem 0 1.75rem;padding-bottom:0.35rem;">
<svg class="bank-run-desktop" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 220" role="img" aria-labelledby="bank-fedwire-title bank-fedwire-desc" style="width:100%;height:auto;max-width:540px;margin-inline:auto;border-radius:12px;">
<title id="bank-fedwire-title">A missed payment shifts the funding need</title>
<desc id="bank-fedwire-desc">Payments from banks relying on the attacked provider slow down. Receiving banks make up for missing inflows with reserves or fresh borrowing, keeping their own payments moving.</desc>
<rect x="1" y="1" width="478" height="218" rx="11" fill="var(--color-surface)" stroke="var(--color-line-strong)"/>
<g font-family="system-ui, sans-serif" font-weight="400">
<text x="17" y="29" text-anchor="start" font-size="20" fill="var(--color-bright)">Missing funds, further down the chain</text>
<path d="M17 43H463" fill="none" stroke="var(--color-line)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M98 88h61m14 0h36m-5-4 5 4-5 4" fill="none" stroke="var(--color-amber)" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M264 88h114m-5-4 5 4-5 4" fill="none" stroke="var(--color-signal)" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M163 94l7-12" fill="none" stroke="var(--color-amber)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M156 172V119Q156 109 166 109H222m-5-4 5 4-5 4" fill="none" stroke="var(--color-signal)" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="74" cy="88" r="22" fill="var(--color-surface)" stroke="var(--color-amber)" stroke-width="1.25"/>
<g transform="translate(74 88)"><path d="M-12 8h24m-22-3h20m-17-1v-10m7 10v-10m7 10v-10m-19-2 12-6 12 6z" fill="none" stroke="var(--color-amber)" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></g>
<circle cx="240" cy="88" r="22" fill="var(--color-surface)" stroke="var(--color-topic-blue)" stroke-width="1.25"/>
<g transform="translate(240 88)"><path d="M-11-8h22v16h-22zM-7-3h14m-14 5h6m4 0h4" fill="none" stroke="var(--color-topic-blue)" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></g>
<circle cx="405" cy="88" r="22" fill="var(--color-surface)" stroke="var(--color-signal)" stroke-width="1.25"/>
<g transform="translate(405 88)"><path d="M-12 8h24m-22-3h20m-17-1v-10m7 10v-10m7 10v-10m-19-2 12-6 12 6z" fill="none" stroke="var(--color-signal)" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></g>
<text x="74" y="133" text-anchor="middle" font-size="17" fill="var(--color-bright)">Sender</text>
<text x="74" y="153" text-anchor="middle" font-size="15" fill="var(--color-muted)">Outflows slowed</text>
<text x="240" y="133" text-anchor="middle" font-size="17" fill="var(--color-bright)">Receiver</text>
<text x="240" y="153" text-anchor="middle" font-size="15" fill="var(--color-muted)">Inflows missed</text>
<text x="405" y="133" text-anchor="middle" font-size="17" fill="var(--color-bright)">Next bank</text>
<text x="405" y="153" text-anchor="middle" font-size="15" fill="var(--color-muted)">Payments sent</text>
<rect x="137" y="172" width="206" height="34" rx="5" fill="var(--color-surface)" stroke="var(--color-signal)" stroke-width="1"/>
<text x="240" y="194" text-anchor="middle" font-size="16" fill="var(--color-signal)">Reserves or borrowing</text>
</g>
</svg>
<svg class="bank-run-mobile" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 191" role="img" aria-labelledby="bank-fedwire-mobile-title bank-fedwire-mobile-desc" style="width:100%;height:auto;max-width:390px;margin-inline:auto;border-radius:12px;">
<title id="bank-fedwire-mobile-title">A missed payment shifts the funding need</title>
<desc id="bank-fedwire-mobile-desc">Payments from banks relying on the attacked provider slow down. Receiving banks make up for missing inflows with reserves or fresh borrowing, keeping their own payments moving.</desc>
<rect x="1" y="1" width="298" height="189" rx="11" fill="var(--color-surface)" stroke="var(--color-line-strong)"/>
<g font-family="system-ui, sans-serif" font-weight="400">
<text x="12" y="26" text-anchor="start" font-size="17" fill="var(--color-bright)">The funding need moves</text>
<path d="M12 38H288" fill="none" stroke="var(--color-line)" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M67 71H91m12 0h25m-4-4 4 4-4 4M95 76l5-10" fill="none" stroke="var(--color-amber)" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M167 71h66m-4-4 4 4-4 4" fill="none" stroke="var(--color-signal)" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M94 150v-56q0-9 9-9h35m-4-4 4 4-4 4" fill="none" stroke="var(--color-signal)" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="50" cy="71" r="16" fill="var(--color-surface)" stroke="var(--color-amber)" stroke-width="1.25"/>
<g transform="translate(50 71)"><path d="M-10 7h20M-8 4h16m-12-1v-9m4 9v-9m4 9v-9m-14-1 10-5 10 5Z" fill="none" stroke="var(--color-amber)" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"/></g>
<circle cx="150" cy="71" r="16" fill="var(--color-surface)" stroke="var(--color-topic-blue)" stroke-width="1.25"/>
<g transform="translate(150 71)"><path d="M-9-6h18v12H-9zM-6-2H6m-12 4h5m3 0h4" fill="none" stroke="var(--color-topic-blue)" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"/></g>
<circle cx="251" cy="71" r="16" fill="var(--color-surface)" stroke="var(--color-signal)" stroke-width="1.25"/>
<g transform="translate(251 71)"><path d="M-10 7h20M-8 4h16m-12-1v-9m4 9v-9m4 9v-9m-14-1 10-5 10 5Z" fill="none" stroke="var(--color-signal)" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"/></g>
<text x="50" y="111" text-anchor="middle" font-size="13" fill="var(--color-bright)">Sender</text>
<text x="50" y="128" text-anchor="middle" font-size="13" fill="var(--color-muted)">Sent less</text>
<text x="150" y="111" text-anchor="middle" font-size="13" fill="var(--color-bright)">Receiver</text>
<text x="150" y="128" text-anchor="middle" font-size="13" fill="var(--color-muted)">Received less</text>
<text x="251" y="111" text-anchor="middle" font-size="13" fill="var(--color-bright)">Next bank</text>
<text x="251" y="128" text-anchor="middle" font-size="13" fill="var(--color-muted)">Paid</text>
<rect x="46" y="150" width="208" height="29" rx="5" fill="var(--color-surface)" stroke="var(--color-signal)"/>
<text x="150" y="169" text-anchor="middle" font-size="14" fill="var(--color-signal)">Reserves or borrowing</text>
</g>
</svg>
<figcaption style="max-width:540px;margin-inline:auto;">Fedwire during the multi-day incident studied by Kotidis and Schreft (2022). The arrows show the direction of the payment flows. The lower branch shows how affected recipients funded their own outgoing payments. <a href="#source-S09">S09</a></figcaption>
</figure>

For households, the Synapse case shows why restoring a screen is only part of restoring access. After the firm, which linked financial apps to American banks, filed for bankruptcy in April 2024, some customers went weeks or months without access to their funds. The Consumer Financial Protection Bureau alleged that Synapse had failed to keep adequate records. Partner banks found that the funds they actually held fell short of the total in the records Synapse supplied. The intermediary’s bankruptcy illustrates how difficult it can be to reconcile records when there is also a shortfall. In the solvent-bank scenario, the funds are still there. [S10](#source-S10)

## A restart can bring the rush forward

A company that nearly missed payroll might switch banks as soon as its transfers work again, even if it expects to recover every dollar of its deposit. It wants to be able to make the next payroll. If enough customers make the same choice, the bank must fund the backlog alongside new transfers. Outflows can start sooner if another channel is still open. The risk depends on how many customers can leave, how soon they need to pay and how much confidence they have in the bank’s recovery. [S02](#source-S02) [S06](#source-S06)

The bank needs to restore funding and restore the service that uses it. In the euro area, emergency liquidity assistance is designed for solvent institutions with temporary funding problems. It can support settlement once the payment channel is working and the applicable conditions are met. To reopen safely, the bank needs dependable records again. It must compare its own entries with confirmations from counterparties. The FSB distinguishes restoring systems from validating the recovery. In the EU, Article 12 of DORA sets requirements for backups, restoration and checks on data integrity, including reconciliation where needed during recovery. [S04](#source-S04) [S05](#source-S05) [S07](#source-S07)

In 2024 the ECB tested **109 banks under its direct supervision** against a fictional attack that severely affected core banking databases. All supplied documentation. A group of **28** also had to run an IT recovery test, produce evidence and receive a visit from supervisors. The ECB singled out critical dependencies and meeting recovery objectives as areas for further work. Its published findings describe the capabilities examined across the exercise. [S06](#source-S06)

Deposit insurance operates on a different timetable. France’s deposit guarantee fund, the FGDR, intervenes when the banking supervisor, the ACPR, formally determines that deposits are unavailable. Standard coverage is **€100,000 per customer per institution**, with a general deadline of **seven working days** from activation. In the US, the FDIC’s standard limit is **$250,000 per depositor, per insured bank, per ownership category** when an insured bank fails. These protections reduce the risk of losing a covered deposit. Today’s payroll still needs a [working payment service](/en/glossary/continuite-de-service/) or another way to reach employees. [S11](#source-S11) [S12](#source-S12)

The next run could start with a cyber incident. For it to become a run, customers must want to leave and have a way to move their money. A sound bank has to prepare for the moment those conditions meet: when its payments need to be reliable and its customers may be asking it to make more of them. [S02](#source-S02) [S05](#source-S05) [S09](#source-S09)

## Limits

The three scenarios isolate individual shocks at one deadline. The model omits liquidation, creditor priorities, incoming funds and changes in behaviour that would alter the outcome over time. The Fedwire study covers interbank payments during one attack and draws on confidential data. The sources document links in a chain of events. They leave open how often a breach of a solvent bank’s records might lead to a run by its depositors. [S02](#source-S02) [S06](#source-S06) [S09](#source-S09)

## Sources

<ol class="sources-list" role="list">
<li id="source-S01">
<span class="source-meta">S01 · ESRB · Published: 2026-12-03 · Accessed: 2027-01-01</span>
<a href="https://www.esrb.europa.eu/news/outcomes/html/esrb.gbm261203.en.html" target="_blank" rel="noopener noreferrer">Systemic risks facing the EU financial system</a>
<details><summary>Passages and scope</summary><p>Opening paragraphs of the 26 November General Board meeting outcomes. This is the Board’s ranking of risks to the EU financial system.</p></details>
</li>
<li id="source-S02">
<span class="source-meta">S02 · Federal Reserve · Published: 2021-11 · Accessed: 2027-01-01</span>
<a href="https://www.federalreserve.gov/publications/2021-november-financial-stability-report-near-term-risks.htm" target="_blank" rel="noopener noreferrer">How cyber risk can spread through the financial system</a>
<details><summary>Passages and scope</summary><p>Box Cyber Risk and Financial Stability. Sets out the possibility of withdrawals driven by fear of losing access to funds.</p></details>
</li>
<li id="source-S03">
<span class="source-meta">S03 · FDIC · Published: 2023-05-01 · Accessed: 2027-01-01</span>
<a href="https://archive.fdic.gov/view/fdic/14379/fdic_14379_DS1.pdf" target="_blank" rel="noopener noreferrer">Deposit insurance reform and bank runs</a>
<details><summary>Passages and scope</summary><p>Section 2, Background, pp. 6–7, and section 4, Objectives, pp. 25–27. Covers 9 March withdrawals and vulnerabilities in bank funding.</p></details>
</li>
<li id="source-S04">
<span class="source-meta">S04 · ECB · Published: 2024-09-27 · Accessed: 2027-01-01</span>
<a href="https://www.ecb.europa.eu/pub/pdf/other/ecb.agreementemergencyliquidityassistance202410~b8b78cd4f5.en.pdf" target="_blank" rel="noopener noreferrer">Agreement on emergency liquidity assistance</a>
<details><summary>Passages and scope</summary><p>Introduction and section 4. Purpose of ELA, national central banks’ responsibilities and solvency criteria.</p></details>
</li>
<li id="source-S05">
<span class="source-meta">S05 · FSB · Published: 2020-10-19 · Accessed: 2027-01-01</span>
<a href="https://www.fsb.org/2020/10/effective-practices-for-cyber-incident-response-and-recovery-final-report/" target="_blank" rel="noopener noreferrer">Effective practices for cyber incident response and recovery</a>
<details><summary>Passages and scope</summary><p>Introduction and Restoration and Recovery section of the final report, including practice 34. Covers preparation, restoration, validation and potential spillovers.</p></details>
</li>
<li id="source-S06">
<span class="source-meta">S06 · ECB · Published: 2024-07-26 · Accessed: 2027-01-01</span>
<a href="https://www.bankingsupervision.europa.eu/press/pr/date/2024/html/ssm.pr240726~06d5776a02.en.html" target="_blank" rel="noopener noreferrer">Results of the ECB cyber resilience stress test</a>
<details><summary>Passages and scope</summary><p>Release describing the scenario, scope and testing. The in-depth sample is a subset of the participating banks.</p></details>
</li>
<li id="source-S07">
<span class="source-meta">S07 · European Union · Published: 2022-12-27 · Accessed: 2027-01-01</span>
<a href="https://eur-lex.europa.eu/eli/reg/2022/2554/oj/eng" target="_blank" rel="noopener noreferrer">Digital Operational Resilience Act (DORA)</a>
<details><summary>Passages and scope</summary><p>Article 12, especially paragraphs 2 and 7. Recovery testing, checks and reconciliation to preserve data integrity.</p></details>
</li>
<li id="source-S08">
<span class="source-meta">S08 · Federal Reserve · Published: 2023-05 · Accessed: 2027-01-01</span>
<a href="https://www.federalreserve.gov/publications/2023-may-financial-stability-report-leverage.htm" target="_blank" rel="noopener noreferrer">Timeline of Silicon Valley Bank’s failure</a>
<details><summary>Passages and scope</summary><p>Box The Bank Stresses since March 2023 and note 3. Distinguishes 9 March withdrawals from withdrawals scheduled or expected on 10 March.</p></details>
</li>
<li id="source-S09">
<span class="source-meta">S09 · A. Kotidis and S. L. Schreft / FEDS · Published: 2022-05 · Accessed: 2027-01-01</span>
<a href="https://www.federalreserve.gov/econres/feds/cyberattacks-and-financial-stability-evidence-from-a-natural-experiment.htm" target="_blank" rel="noopener noreferrer">Evidence on how a cyberattack spread through Fedwire</a>
<details><summary>Passages and scope</summary><p>Sections 5 to 7 and Table 2, column 1. Estimates for end-of-day reserve balances at user banks and spillovers to counterparties. Detailed data and the exact dates of the incident are confidential.</p></details>
</li>
<li id="source-S10">
<span class="source-meta">S10 · CFPB · Published: undated · Accessed: 2027-01-01</span>
<a href="https://www.consumerfinance.gov/enforcement/actions/synapse-financial-technologies-inc/" target="_blank" rel="noopener noreferrer">Synapse Financial Technologies enforcement action</a>
<details><summary>Passages and scope</summary><p>Case summary and complaint filed on 21 August 2025, paragraphs 40 to 51. The court entered a stipulated judgment on 12 September 2025. Reconciliation problems occurred alongside a shortfall identified by the partner banks.</p></details>
</li>
<li id="source-S11">
<span class="source-meta">S11 · FGDR · Published: undated · Accessed: 2027-01-01</span>
<a href="https://garantiedesdepots.fr/fr/connaitre-la-procedure-dindemnisation/je-detiens-des-comptes-et-des-livrets-bancaires-une-procedure-dindemnisation-en-4-etapes" target="_blank" rel="noopener noreferrer">Trigger and timetable for French deposit insurance</a>
<details><summary>Passages and scope</summary><p>Introduction and first step. The timeline starts with the formal determination of unavailability. Some deposits are subject to special rules.</p></details>
</li>
<li id="source-S12">
<span class="source-meta">S12 · FDIC · Published: undated · Accessed: 2027-01-01</span>
<a href="https://www.fdic.gov/deposit-insurance/deposit-insurance-glance-brochure-english.pdf" target="_blank" rel="noopener noreferrer">Scope and standard limit of FDIC deposit insurance</a>
<details><summary>Passages and scope</summary><p>Sections Deposit Insurance Coverage and If a Bank Fails. Covers the standard limit by ownership category and the trigger for insurance.</p></details>
</li>
</ol>
