---
title: "How to assess a bank’s financial health"
description: "Silicon Valley Bank failed in 48 hours. Learn how to compare capital and liquidity ratios, spot unrealized losses and assess the risks of uninsured deposits."
summary: "A bank can fail if its capital cannot absorb losses or if it runs out of cash to meet withdrawals. Silicon Valley Bank faced both risks in 2023. Compare CET1 and leverage ratios with liquidity measures such as the LCR and NSFR. Then check unrealized losses on bonds and how much funding comes from uninsured deposits."
pubDate: 2026-07-10T14:00:00+02:00
updatedDate: 2026-07-10T14:00:00+02:00
sourceGuide: "lire-la-solidite-d-une-banque"
sourceUpdatedDate: 2026-07-10T14:00:00+02:00
tags: ["banks", "regulation", "liquidity", "risk", "markets"]
category: fed
draft: false
---

*In March 2023, Silicon Valley Bank went from “well capitalized” under regulatory rules to receivership in two days. How could a bank with apparently ample capital run short of cash so quickly? The answer lies in the losses on its bond portfolio and the speed at which its depositors could move their money.*

## Solvency and liquidity

Solvency depends on how much equity the bank has to absorb losses before depositors’ money is at risk. Liquidity is about timing. If customers demand their money today, can the bank pay them without selling assets at a steep discount?

A bank may own assets worth more than its liabilities and still fail during a run. Some assets take time to sell. Depositors can withdraw their funds in hours, forcing the bank to accept lower prices. Selling at a loss then eats into capital and a liquidity crisis can turn into a solvency crisis.

## Capital: how much loss a bank can absorb

Capital is the loss-absorption cushion. The headline measure is the [CET1](/en/glossary/cet1/) ratio, for Common Equity Tier 1: the highest quality capital, essentially common shares and retained earnings, divided by [risk-weighted assets](/en/glossary/apr/). That weighting is crucial: a loan to a fragile company counts for more than a government bond deemed risk-free, so two banks with the same balance-sheet size can face very different capital needs.

The [Basel III](/en/glossary/bale-iii/) framework stacks several requirements. The CET1 minimum is 4.5% of risk-weighted assets, to which a 2.5% conservation buffer is added, lifting the effective floor to 7%. Systemically important banks ([G-SIBs](/en/glossary/g-sib/)) carry an additional surcharge of 1 to 3.5 points, and large banks hold a management buffer above that in practice.

<figure class="infographic" style="padding-bottom:1.75rem">
<svg viewBox="0 0 720 320" role="img" aria-label="CET1 capital requirement levels under Basel III" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:ui-monospace,monospace">
  <rect width="720" height="320" fill="#0c0d10"></rect>
  <text x="32" y="38" fill="#f5f6f8" font-size="17" font-weight="700">The capital ladder, as a share of risk-weighted assets</text>
  <text x="32" y="59" fill="#8b909b" font-size="12">CET1 requirements under Basel III, from the minimum to the level actually held.</text>
  <text x="40" y="88" fill="#d6d9df" font-size="12">CET1 minimum</text>
  <rect x="40" y="98" width="600" height="20" fill="#2a2c33"></rect>
  <rect x="40" y="98" width="193" height="20" fill="#5eead4" opacity="0.9"></rect>
  <text x="241" y="113" fill="#5eead4" font-size="11" font-weight="700">4.5%</text>
  <text x="40" y="136" fill="#d6d9df" font-size="12">+ conservation buffer</text>
  <rect x="40" y="146" width="600" height="20" fill="#2a2c33"></rect>
  <rect x="40" y="146" width="300" height="20" fill="#7aa2f7" opacity="0.9"></rect>
  <text x="348" y="161" fill="#7aa2f7" font-size="11" font-weight="700">7.0%</text>
  <text x="40" y="184" fill="#d6d9df" font-size="12">+ systemic surcharge (G-SIB)</text>
  <rect x="40" y="194" width="600" height="20" fill="#2a2c33"></rect>
  <rect x="40" y="194" width="450" height="20" fill="#f5b13d" opacity="0.9"></rect>
  <text x="498" y="209" fill="#f5b13d" font-size="11" font-weight="700">up to ~10.5%</text>
  <text x="40" y="232" fill="#d6d9df" font-size="12">Level held by large banks</text>
  <rect x="40" y="242" width="600" height="20" fill="#2a2c33"></rect>
  <rect x="40" y="242" width="536" height="20" fill="#8b909b" opacity="0.7"></rect>
  <text x="584" y="257" fill="#8b909b" font-size="11" font-weight="700">~12-13%</text>
  <text x="32" y="300" fill="#8b909b" font-size="11">Sources: Basel Committee, Federal Reserve. G-SIB surcharge of 1 to 3.5 points per bank.</text>
</svg>
<figcaption>From the <strong>4.5%</strong> minimum to the <strong>7%</strong> effective floor once the conservation buffer is added, up to <strong>10.5%</strong> for systemic banks. Large banks hold an extra cushion in practice. Sources: Basel Committee, Fed.</figcaption>
</figure>

A second safeguard is the [leverage ratio](/en/glossary/ratio-de-levier/). It divides equity by total exposures without weighting them by risk, which stops a bank from looking sound by holding only assets the models deem "risk-free." A bank that scores well on CET1 but poorly on leverage holds little capital relative to its gross size: the dual view is essential.

## Liquidity: surviving a run

Capital is useless if the bank cannot pay its depositors tomorrow morning. That is the purpose of the liquidity ratios, also from Basel III. The [LCR](/en/glossary/lcr/), or Liquidity Coverage Ratio, requires a bank to hold enough [high-quality liquid assets](/en/glossary/hqla/), central-bank reserves and Treasuries first, to cover its net cash outflows in a 30-day stress scenario. It must stay above 100%. The [NSFR](/en/glossary/nsfr/) extends the logic over a year: it checks that illiquid assets are backed by stable resources, not by wholesale funding that can evaporate.

These ratios have a limit, exposed in 2023: they assume a 30-day stress and outflow rates calibrated before the age of banking apps. A digital run, where billions leave in a few hours at the swipe of a finger, moves faster than the LCR anticipated. Regulators drew the lessons, as we detailed in our article on [the regional-bank liquidity reform](/en/analysis/us-regional-banks-liquidity-lcr/).

## The trap of unrealized losses: HTM, AFS and AOCI

When a bank buys bonds and interest rates rise, the market value of those bonds falls. But whether that fall appears in its accounts depends on an accounting choice. Securities classified "available-for-sale" ([AFS](/en/glossary/htm-afs/)) are marked to market, and their losses flow through an equity line called [AOCI](/en/glossary/aoci/). Securities classified "held-to-maturity" ([HTM](/en/glossary/htm-afs/)) stay recorded at purchase cost: their unrealized loss appears nowhere on the balance sheet, as long as the bank does not sell them.

<figure class="infographic" style="padding-bottom:1.75rem">
<svg viewBox="0 0 720 300" role="img" aria-label="Unrealized losses hidden in a held-to-maturity portfolio" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:ui-monospace,monospace">
  <rect width="720" height="300" fill="#0c0d10"></rect>
  <text x="32" y="38" fill="#f5f6f8" font-size="17" font-weight="700">The losses you cannot see</text>
  <text x="32" y="59" fill="#8b909b" font-size="12">A bank's bond holdings after rates rise. The SVB case, end-2022.</text>
  <rect x="150" y="95" width="130" height="150" fill="#5eead4" opacity="0.85"></rect>
  <text x="215" y="264" fill="#d6d9df" font-size="12" text-anchor="middle">Book value</text>
  <text x="215" y="280" fill="#8b909b" font-size="11" text-anchor="middle">(HTM, at cost)</text>
  <rect x="440" y="145" width="130" height="100" fill="#f5b13d" opacity="0.85"></rect>
  <text x="505" y="264" fill="#d6d9df" font-size="12" text-anchor="middle">Market value</text>
  <text x="505" y="280" fill="#8b909b" font-size="11" text-anchor="middle">(real price of the bonds)</text>
  <line x1="290" y1="95" x2="430" y2="95" stroke="#ff4d87" stroke-width="1.5" stroke-dasharray="4 3"></line>
  <line x1="290" y1="145" x2="430" y2="145" stroke="#ff4d87" stroke-width="1.5" stroke-dasharray="4 3"></line>
  <text x="360" y="128" fill="#ff4d87" font-size="12" font-weight="700" text-anchor="middle">unrealized loss</text>
  <text x="360" y="200" fill="#8b909b" font-size="11" text-anchor="middle">~$15bn</text>
  <text x="360" y="216" fill="#8b909b" font-size="11" text-anchor="middle">close to</text>
  <text x="360" y="232" fill="#8b909b" font-size="11" text-anchor="middle">its equity</text>
  <text x="32" y="294" fill="#8b909b" font-size="11" textLength="682" lengthAdjust="spacingAndGlyphs">In HTM, the gap stays invisible on the balance sheet, until a forced sale reveals it. Source: Federal Reserve.</text>
</svg>
<figcaption>The portfolio stays recorded at its <strong>book value</strong>, well above its <strong>market value</strong>. The gap, the unrealized loss, hits equity only when the bank sells. At SVB it was around <strong>$15 billion</strong>, roughly the size of its equity. Source: Federal Reserve.</figcaption>
</figure>

A bank can report a comfortable CET1 ratio while carrying unrealized losses that, once realized, would wipe out much of its equity. A U.S. exemption also let mid-sized banks exclude AOCI from their CET1, inflating their apparent solvency. The "Basel III endgame" reform, re-proposed in March 2026, corrects exactly this by requiring more banks to include AOCI, with a five-year transition. When you read a bank, the question is not only "what is its CET1," but "what would its CET1 be if all its securities were marked to market."

## The liability side: where the money comes from, and how fast it leaves

After reviewing the loans and securities a bank owns, look at how it funds them. Not all deposits are equal. A deposit covered by federal insurance, under the $250,000 cap, is stable: its holder has no reason to flee, since they are protected even in a failure. An uninsured deposit, above that cap, is volatile: at the first doubt, its holder has every incentive to be first out.

The share of uninsured deposits is therefore a first-order fragility indicator, as is their concentration. A bank whose depositors are few, connected and alike, as SVB's start-ups and venture funds were, faces a herd-run risk: they hear the same rumour, draw the same conclusion and flee at the same instant. A retail bank with millions of small insured depositors, by contrast, has far stickier funding. Reading the liability side means measuring not only how much the bank owes, but how fast that money can leave.

## The textbook case: Silicon Valley Bank

Silicon Valley Bank met the regulatory definition of “well capitalized”. Yet unrealized losses on bonds held to maturity amounted to about $15 billion, nearly as much as its equity. Roughly 94% of deposits were uninsured. Many depositors were technology start-ups or venture capital funds that shared information in real time.

<figure class="infographic" style="padding-bottom:1.75rem">
<svg viewBox="0 0 720 300" role="img" aria-label="Silicon Valley Bank's fatal metrics in March 2023" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:ui-monospace,monospace">
  <rect width="720" height="300" fill="#0c0d10"></rect>
  <text x="32" y="38" fill="#f5f6f8" font-size="17" font-weight="700">Silicon Valley Bank: the fatal metrics</text>
  <text x="32" y="59" fill="#8b909b" font-size="12">A bank "well capitalized" on paper, dead in 48 hours. March 2023.</text>
  <line x1="40" y1="78" x2="680" y2="78" stroke="#2a2c33" stroke-width="1"></line>
  <text x="40" y="108" fill="#d6d9df" font-size="12.5">Uninsured deposits</text>
  <text x="300" y="112" fill="#ff4d87" font-size="20" font-weight="700">~94%</text>
  <text x="430" y="108" fill="#8b909b" font-size="11.5">a liability base ready to flee</text>
  <line x1="40" y1="126" x2="680" y2="126" stroke="#2a2c33" stroke-width="1"></line>
  <text x="40" y="156" fill="#d6d9df" font-size="12.5">Unrealized losses (HTM)</text>
  <text x="300" y="160" fill="#f5b13d" font-size="20" font-weight="700">~$15bn</text>
  <text x="430" y="156" fill="#8b909b" font-size="11.5">the size of its equity</text>
  <line x1="40" y1="174" x2="680" y2="174" stroke="#2a2c33" stroke-width="1"></line>
  <text x="40" y="204" fill="#d6d9df" font-size="12.5">Withdrawals sought on 9 March</text>
  <text x="300" y="208" fill="#ff4d87" font-size="20" font-weight="700">&gt; $40bn</text>
  <text x="430" y="204" fill="#8b909b" font-size="11.5">and ~$100bn the next day</text>
  <line x1="40" y1="222" x2="680" y2="222" stroke="#2a2c33" stroke-width="1"></line>
  <text x="40" y="252" fill="#d6d9df" font-size="12.5">Regulatory capital</text>
  <text x="300" y="256" fill="#7aa2f7" font-size="15" font-weight="700">compliant</text>
  <text x="430" y="252" fill="#8b909b" font-size="11.5">"well capitalized" on paper</text>
  <text x="32" y="288" fill="#8b909b" font-size="11">Source: Federal Reserve, supervision review (Barr), 28 April 2023.</text>
</svg>
<figcaption>Compliant regulatory capital stopped nothing: <strong>94%</strong> uninsured deposits, <strong>$15 billion</strong> of hidden losses and <strong>over $40 billion</strong> of withdrawals in one day were enough. Solvency did not save liquidity. Source: Federal Reserve.</figcaption>
</figure>

The sequence was blinding. To meet the first withdrawals, SVB had to sell securities, realizing its unrealized losses and confirming the doubt about its solvency. The news spread within hours in a hyper-connected community, and on 9 March 2023 customers sought to withdraw more than $40 billion in a single day, with some $100 billion more expected the next day. No bank survives that. SVB fell on 10 March, a victim not of a credit default but of a liquidity crisis triggered by a solvency flaw its balance sheet masked. The Fed responded with the [BTFP](/en/glossary/btfp/), a facility lending against securities valued at par to neutralize precisely those unrealized losses.

## Checking a bank’s accounts

Compare the reported CET1 ratio with the losses the bank might face if it had to sell bonds held to maturity. The leverage ratio gives a second perspective because it ignores the risk weights assigned to assets. Use the LCR and NSFR to assess funding pressures, bearing in mind how quickly customers can move money online. A high share of uninsured deposits from a small group of connected customers can leave even a well-capitalized bank vulnerable to sudden withdrawals.

None of these numbers is enough on its own. A bank can be solvent and illiquid, well capitalized in the regulatory sense yet fragile because its losses are off balance sheet and its depositors nervous. A bank's soundness is not a number, it is the coherence between these dials. And the last one, the hardest to quantify, remains trust: it appears in no ratio, but it is always the first to leave.

## Sources and further reading

- [Federal Reserve, "Review of the Federal Reserve's Supervision and Regulation of Silicon Valley Bank," 28 April 2023](https://www.federalreserve.gov/publications/files/svb-review-20230428.pdf): the Barr report, uninsured-deposit share (~94%) and withdrawal figures.
- [Basel Committee on Banking Supervision, the Basel III framework](https://www.bis.org/bcbs/basel3.htm): capital minimums, LCR and NSFR.
- [Basel Committee, report on the 2023 banking turmoil](https://www.bis.org/bcbs/publ/d555.pdf): lessons from the 2023 failures.
- Federal Reserve, OCC and FDIC, "Basel III endgame" re-proposal, March 2026: broader inclusion of AOCI in CET1.
- l0g, [U.S. regional banks: from the 2023 panic to the liquidity reform](/en/analysis/us-regional-banks-liquidity-lcr/).
- Related guides: [Reading net liquidity: reserves, TGA, RRP](/en/guides/read-net-liquidity-tga-rrp/) and [Reading the Fed's H.4.1 balance sheet](/en/guides/read-h41-fed-balance-sheet/).
</content>
