---
title: "Reading a life insurer's soundness: capital, reinsurance and opaque assets"
description: "A reference guide to judging a life insurer's soundness: the regulatory capital ratio (RBC) and its NAIC action levels, reading the statutory balance sheet (Schedule D versus Schedule BA), reinsurance ceded to Bermuda, the share of affiliated and illiquid assets, NAIC designations and private ratings, the fragility of an annuity liability, and why a well-rated insurer can hide a risk moved out of sight. With the collapse of 777 Re as the case study."
summary: "Judging a life insurer's soundness means cross-checking several dials: its regulatory capital (the RBC ratio and the NAIC action levels), the composition of its assets (bonds and equities in Schedule D, alternative and affiliated assets in Schedule BA), the leverage and destination of its reinsurance (often ceded to an affiliate in Bermuda), the quality of the ratings that carry its capital (public or private), and the nature of its liability (annuities with a long but surrenderable liability). An insurer can post a comfortable capital ratio while having moved the risk into a less-regulated compartment. The collapse of 777 Re in 2024 shows where the thread snaps."
pubDate: 2026-07-16T18:00:00+02:00
updatedDate: 2026-07-16T18:00:00+02:00
sourceGuide: "lire-la-solidite-d-un-assureur-vie"
sourceUpdatedDate: 2026-07-16T18:00:00+02:00
tags: ["insurance", "private credit", "regulation", "risk", "markets"]
category: marches
draft: false
---

*A life insurer promises to pay in ten, twenty or forty years. Its soundness is therefore not judged by its quarterly profit, but by the certainty that the assets it holds today will still be worth, when the time comes, what its commitments are worth. That certainty has blurred. Since a growing share of American annuities is backed by [private credit](/en/glossary/credit-prive/), housed in Bermuda-affiliated reinsurers and rated by private agencies, reading an insurer means looking beyond the headline capital ratio. This guide lays out the dials to watch, from RBC to the liability, with 777 Re as the thread, and extends our article on [retirement savings in private credit](/en/analysis/life-insurers-retirement-savings-private-credit-bermuda/).*

## Regulatory capital: the RBC ratio and its levels

The first measure is capital, and its yardstick in the United States is RBC, for Risk-Based Capital. It is the insurance equivalent of bank CET1: a minimum capital calculated not on the gross size of the balance sheet, but on the risk of the assets and commitments. A portfolio loaded with equities or speculative credit requires more capital than a portfolio of government bonds.

The RBC ratio divides the insurer’s total adjusted capital by Authorized Control Level RBC. For life insurers, the NAIC instructions apply a trend test when the ratio is at least 200% and below 300%. If the test triggers Company Action Level, the insurer must submit an RBC plan to its domiciliary state regulator. That obligation also applies at ratios of at least 150% and below 200%. From 100% to below 150%, the regulator examines the situation and prescribes corrective action; from 70% to below 100%, it may place the company under regulatory control. Below 70%, regulatory control becomes mandatory under the applicable law. The 300% boundary belongs to this capital alert framework. [NAIC, life instructions LR034–LR035 adopted in 2025](https://content.naic.org/sites/default/files/inline-files/2025-07-CA_0.pdf).

<figure class="infographic" style="padding-bottom:1.75rem">
<svg viewBox="0 0 720 340" role="img" aria-label="NAIC regulatory action levels by an insurer's RBC ratio" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:ui-monospace,monospace">
  <rect width="720" height="340" fill="#0c0d10"></rect>
  <text x="32" y="38" fill="#f5f6f8" font-size="17" font-weight="700">An insurer's capital alert ladder</text>
  <text x="32" y="59" fill="#8b909b" font-size="12">NAIC actions by RBC ratio (total adjusted capital / authorized control level).</text>
  <rect x="40" y="84" width="640" height="30" fill="#5eead4" opacity="0.22"></rect>
  <text x="52" y="104" fill="#5eead4" font-size="12.5" font-weight="700">≥ 300%</text>
  <text x="200" y="104" fill="#d6d9df" font-size="12">above the trend-test threshold</text>
  <rect x="40" y="120" width="640" height="30" fill="#f5b13d" opacity="0.22"></rect>
  <text x="52" y="140" fill="#f5b13d" font-size="12.5" font-weight="700">200 to &lt; 300%</text>
  <text x="200" y="140" fill="#d6d9df" font-size="12">RBC plan if the trend test triggers</text>
  <rect x="40" y="156" width="640" height="30" fill="#f5b13d" opacity="0.35"></rect>
  <text x="52" y="176" fill="#f5b13d" font-size="12.5" font-weight="700">150 - 200%</text>
  <text x="200" y="176" fill="#d6d9df" font-size="12">recovery plan required</text>
  <rect x="40" y="192" width="640" height="30" fill="#ff4d87" opacity="0.35"></rect>
  <text x="52" y="212" fill="#ff4d87" font-size="12.5" font-weight="700">100 - 150%</text>
  <text x="200" y="212" fill="#d6d9df" font-size="12">corrective plan imposed</text>
  <rect x="40" y="228" width="640" height="30" fill="#ff4d87" opacity="0.6"></rect>
  <text x="52" y="248" fill="#ff4d87" font-size="12.5" font-weight="700">70 - 100%</text>
  <text x="200" y="248" fill="#f5f6f8" font-size="12">control possible</text>
  <rect x="40" y="264" width="640" height="30" fill="#ff4d87" opacity="0.85"></rect>
  <text x="52" y="284" fill="#0c0d10" font-size="12.5" font-weight="700">&lt; 70%</text>
  <text x="200" y="284" fill="#0c0d10" font-size="12">mandatory control, liquidation</text>
  <text x="32" y="318" fill="#8b909b" font-size="11">A 600% ratio is not necessarily sounder than a 400% ratio. Source: NAIC.</text>
</svg>
<figcaption>The RBC ratio is an alert tool, not a ranking. Above the thresholds, comparing two high ratios is meaningless; it is below them that the figure speaks. Source: NAIC.</figcaption>
</figure>

One caveat applies, which the NAIC underlines itself: RBC is a detection tool, not a league table. An insurer at 600% is not mechanically sounder than one at 400%. Above the thresholds, the ratio stops discriminating; it becomes informative only near the levels. Reading RBC therefore means watching the distance to the threshold, not admiring a big number.

## The statutory balance sheet: where the risk hides

RBC is only worth as much as the quality of the assets it weights, and that is where reading becomes technical. The American insurer publishes statutory accounts, distinct from GAAP, of which two schedules concentrate most of the information. Schedule D lists bonds and equities, the classic core of the portfolio. Schedule BA, titled "other long-term invested assets", houses the rest: private credit funds, holdings, joint ventures, and above all affiliated and alternative assets. It is Schedule BA that should be opened first when looking for displaced risk.

Two signals read there. The share of illiquid assets, first, harder to sell under stress. The IMF, in its April 2026 financial stability report, notes that insurers backed by private-equity firms hold nearly twice as many illiquid assets as the others. The share of affiliated assets, next: when an insurer invests in the own funds of the group that controls it, the valuation and soundness of those assets become circular. It is this concentration in affiliated assets that precipitated the fall of 777 Re.

## NAIC designations and private ratings

Each security in the portfolio receives an NAIC designation, from 1 to 6, that sets its capital treatment: 1 and 2 correspond roughly to investment grade, 3 to 6 to rising risk up to default. The better the designation, the less capital the insurer must set aside. Insurers thus have a financial incentive to secure the most favourable designation possible for riskier holdings.

That is the function of rated feeder notes: a feeder vehicle invests in a private credit fund and issues debt securities carrying a rating, most often a private one, disclosed only to the subscriber. The economic exposure is that of a fund interest; the capital treatment is that of a rated bond. The problem is the quality of those grades. The research relayed by the specialist press shows that, when a security moves from the in-house assessment of the NAIC's securities valuation office to a private rating, it is upgraded more than four times as often as it is downgraded, while the same move to a public rating produces as many upgrades as downgrades. The choice of rating channel then looks like an optimisation of capital, more than a measure of risk. To judge what a rating is worth, our guide dedicated to [reading a credit rating](/en/guides/read-credit-ratings/) details the difference between a public and a private grade.

## Reinsurance: reading the leverage and the destination

The third dial is the most specific to insurance. An insurer can cede part of its commitments to a reinsurer, which takes them on in exchange for a commission and reinvests the corresponding assets. This asset-intensive reinsurance is legitimate in itself, but two parameters change its reach: the reinsurance leverage, the share of commitments ceded relative to capital, and the destination of the cession.

The destination has become the subject. According to Bloomberg's investigation of the sector, US life insurers ceded $2.4 trillion of reserves in 2024, of which more than $1.1 trillion went to offshore jurisdictions, Bermuda first, where the prudential and accounting regime is more accommodating. When the Bermuda reinsurer belongs to the same group as the ceding insurer, the cession does not really transfer the risk: it moves it onto a less-regulated balance sheet, under the same shareholder's control. Reading an insurer therefore means checking not only how much it cedes, but to whom.

<figure class="infographic" style="padding-bottom:1.75rem">
<svg viewBox="0 0 720 300" role="img" aria-label="US life-insurance reserves ceded to reinsurance in 2024 and offshore share" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:ui-monospace,monospace">
  <rect width="720" height="300" fill="#0c0d10"></rect>
  <text x="32" y="38" fill="#f5f6f8" font-size="17" font-weight="700">Reinsurance, and where it goes</text>
  <text x="32" y="59" fill="#8b909b" font-size="12">US life-insurance reserves ceded in 2024, in billions of dollars.</text>
  <text x="40" y="104" fill="#d6d9df" font-size="12">Total ceded to reinsurance</text>
  <rect x="40" y="114" width="600" height="28" fill="#2a2c33"></rect>
  <rect x="40" y="114" width="600" height="28" fill="#5eead4" opacity="0.45"></rect>
  <text x="632" y="133" fill="#d6d9df" font-size="12" font-weight="700" text-anchor="end">~2,400</text>
  <text x="40" y="178" fill="#d6d9df" font-size="12">of which offshore (Bermuda first)</text>
  <rect x="40" y="188" width="600" height="28" fill="#2a2c33"></rect>
  <rect x="40" y="188" width="275" height="28" fill="#ff4d87" opacity="0.9"></rect>
  <text x="325" y="207" fill="#ff4d87" font-size="12" font-weight="700">&gt; 1,100</text>
  <text x="40" y="252" fill="#f5b13d" font-size="12">The risk is not transferred if it goes to a same-group reinsurer.</text>
  <text x="32" y="284" fill="#8b909b" font-size="11">Source: Bloomberg (2025 investigation into US life insurance).</text>
</svg>
<figcaption>Nearly half of ceded reserves go offshore. When the reinsurer is affiliated, the cession moves the risk without taking it out of the group's perimeter. Source: Bloomberg.</figcaption>
</figure>

## The liability: the long-liability test

The first four dials are on the asset side; the fifth is on the liability side, and it is the model's defence. An annuity is not a bank deposit: the liability is long, predictable, and early surrenders are curbed by contractual and tax penalties. A holder of twenty-year commitments is therefore, in principle, best placed to carry illiquid assets, far better than a semi-liquid fund open to quarterly redemptions, whose [repeated gating](/en/analysis/private-credit-record-default-liquidity-closing/) we have documented.

The strength of that argument depends on one condition: that the liability stays genuinely long. And it does so only as long as surrenders remain discouraged. A sharp rise in rates, which makes old annuities uncompetitive against new ones, can accelerate exits at the precise moment illiquid assets are hardest to sell. The IMF described this run scenario as early as its 2023 work on private equity and life insurers. Reading the liability therefore means estimating the sensitivity of surrenders to a rate shock, and comparing this potential liability liquidity with the real liquidity of the assets.

## 777 Re, the case study

All these dials read together in a concrete case. 777 Re, the Bermuda reinsurer of the 777 Partners group, had accumulated on its balance sheet affiliated assets, invested in its shareholder's own businesses. On 8 October 2024, the Bermuda Monetary Authority cancelled its registration, finding an excess of affiliated assets, deficient governance and insufficient capital contributions. Upstream, the American insurer A-CAP, which had ceded $1.7 billion of reserves to it, saw its rating cut by AM Best in February 2024, the agency citing high reinsurance leverage and the deteriorating quality of its counterparties.

The pattern condenses the guide's signals: reinsurance ceded offshore, to an affiliate, loaded with illiquid assets tied to the shareholder, discovered by the regulator from the end of the chain. The difference between 777 Re and the sector's large players is one of scale and asset quality, not of structure. That is why reading these dials one by one, on a sound insurer as on a fragile one, is the only way to tell a robust model from one that has simply been lucky.

## Five questions about a life insurer’s financial health

How far does the risk-based capital ratio sit above its thresholds, and is that margin growing or shrinking? How much does Schedule BA show in illiquid assets or investments in affiliates? Does the insurer rely mainly on public or private ratings to determine its capital requirements? How heavily does it use reinsurance, and how much goes to offshore affiliates? Finally, if rates jump, how many policyholders might surrender their policies, and could the insurer meet the payments?

The insurer’s headline financial strength rating leaves these details out. To see how the risks interact, compare the capital available with the assets backing the policies, the ratings on those assets, the reinsurance arrangements and the promises made to policyholders. The experience of 777 Re shows how trouble in one area can expose weaknesses elsewhere.

## Sources

- NAIC, "Risk-Based Capital" (RBC definition, regulatory action levels, caveat on comparing high ratios): https://content.naic.org/insurance-topics/risk-based-capital
- NAIC, Schedule BA and the bond-definition project (reclassification of assets not qualifying as bonds, share of affiliated assets in "other long-term invested assets"): https://content.naic.org/insurance-topics/private-credit
- IMF, Global Financial Stability Report, April 2026 (private credit ~35% of North American insurers' portfolios; private-equity-backed insurers ~2x more illiquid assets): https://www.imf.org/en/publications/gfsr/issues/2026/04/14/global-financial-stability-report-april-2026
- Bloomberg, "Apollo and Wall Street Private Equity Firms Bet on America's Life Insurance" ($2.4tn of reserves ceded in 2024, of which more than $1.1tn offshore): https://www.bloomberg.com/graphics/2025-america-insurance-part-1/
- American Academy of Actuaries, "Asset-Intensive Reinsurance Ceded Offshore" (reinsurance leverage, affiliated assets, risks of offshore cession): https://actuary.org/wp-content/uploads/2024/02/risk-brief-bermuda-reinsurance_0.pdf
- Alternative Credit Investor, "Insurers and private credit: Ratings under the microscope" (asymmetry of revisions: more than four upgrades per downgrade on moving to a private rating), December 2025: https://alternativecreditinvestor.com/2025/12/04/ratings-under-the-microscope/
- Bermuda Monetary Authority, notice of cancellation of 777 Re Ltd's registration, 8 October 2024: https://www.bma.bm/viewPDF/documents/2024-10-08-12-44-33-Notice---Cancellation-of-Registration---777-Re-Ltd.pdf
- Retirement Income Journal, "Double Trouble in the Bermuda Triangle" (A-CAP: $1.7bn of reserves ceded to 777 Re, rating cut by AM Best): https://retirementincomejournal.com/article/double-trouble-in-the-bermuda-triangle/

*This guide is educational analysis and does not constitute investment advice. Regulatory data is cited as of the date of its sources.*
