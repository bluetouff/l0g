---
title: "Satellite time and the cost of a backup"
seoTitle: "Satellite time and the cost of a backup | l0g"
ogTitle: "Satellite time"
description: "Mobile networks, power grids and markets rely on a time signal from space. How it reaches them, and what it takes to bring a backup down to Earth."
pubDate: "2026-12-25T15:40:00+01:00"
sourceArticle: "le-prix-de-nos-dependances-2-temps"
sourceUpdatedDate: "2026-12-25T15:40:00+01:00"
tags: ["The price of dependence", "Satellites", "Synchronisation", "Infrastructure", "Resilience"]
draft: false
ogImage: "/illustrations/news/dependances-02-heure-satellite-v1.jpg"
ogLayout: "immersive"
quickTake:
  fact: "In January 2016, fifteen GPS satellites broadcast incorrect UTC parameters, putting clocks that applied them about 13 microseconds off."
  importance: "A common time reference coordinates mobile antennas, makes electrical readings comparable and helps reconstruct the sequence of orders on financial markets."
  uncertainty: "The UK expects its terrestrial programme to reach initial operational capability in 2027. Continuity at each site will depend on its connections and its tolerance for timing error."
---

*The price of dependence · II. Time · 2/6. A six-part investigation into the infrastructure behind everyday life. [Read the first instalment, on emergency cash](/en/analysis/the-price-of-dependence-1-emergency-cash/).*

Overnight on 25–26 January 2016, GPS receivers monitored by the US National Institute of Standards and Technology (NIST) recorded the same anomaly. **Fifteen satellites** sent the wrong correction for converting GPS time to Coordinated Universal Time, or UTC. Clocks that applied the correction were off by around **13 microseconds**. They were still receiving a signal and could carry on distributing the wrong time. [S01](#source-S01)

A microsecond is one millionth of a second. Someone checking the time on a phone would never notice the discrepancy. It matters to machines that need to decide when to transmit, compare readings taken far apart or piece together an order’s passage through several systems. Part of the economic value of GPS comes from its ability to deliver a common reference to widely dispersed sites. [S02](#source-S02) [S03](#source-S03)

## Satellites carry the time

The International Bureau of Weights and Measures (BIPM) computes UTC from comparisons between laboratory clocks. Participating laboratories continuously maintain local versions, known as **UTC(k)**. The BIPM later publishes how far each was from UTC. The Paris Observatory’s version is called UTC(OP). [S04](#source-S04) [S05](#source-S05)

The US GPS system and Europe’s Galileo run on their own time scales and broadcast the information receivers need to estimate UTC from them. At the receiving end, equipment accounts for the time the signal took to arrive and provides a reference to a local clock. The device recording an event or starting a transmission may be a further step away. The path from the receiver to that device can introduce error of its own. [S02](#source-S02) [S03](#source-S03) [S06](#source-S06)

<figure class="infographic" id="figure-01" style="width:100%;max-width:480px;margin:2rem auto 1.65rem;padding-bottom:.45rem">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 424 252" role="img" aria-labelledby="time-1-en-title time-1-en-desc" style="display:block;width:100%;height:auto">
<title id="time-1-en-title">From UTC to the equipment</title>
<desc id="time-1-en-desc">A laboratory reference can reach a site clock by satellite or through a terrestrial link. If the reference is lost, a local oscillator provides time for a limited period. The site distributes the resulting time to its equipment.</desc>
<rect x="1" y="1" width="422" height="250" rx="14" fill="var(--color-surface)" stroke="var(--color-line-strong)"/>
<g font-family="var(--font-read,system-ui,sans-serif)" font-weight="400" stroke-linejoin="round" stroke-linecap="round">
<text x="16" y="28" fill="var(--color-bright)" font-size="17">From UTC to the equipment</text>
<path d="M16 43H408M16 193H408" fill="none" stroke="var(--color-line-strong)" stroke-width="1"/>
<path d="M99 117h34V85h36M133 117v37h36M251 85h38v32h36M251 154h38v-37m31-4 5 4-5 4" fill="none" stroke="var(--color-line-strong)" stroke-width="1.25"/>
<path d="M364 145v50m-4-5 4 5 4-5M244 177h91m-5-4 5 4-5 4" fill="none" stroke="var(--color-signal)" stroke-width="1.2"/>
<circle cx="133" cy="117" r="2" fill="var(--color-muted)"/><circle cx="289" cy="117" r="2" fill="var(--color-muted)"/>
<g fill="none" stroke="var(--color-signal)" stroke-width="1.25">
<rect x="54" y="93" width="35" height="27" rx="4"/><circle cx="71.5" cy="106.5" r="8"/><path d="M71.5 101v6h4m-18 17h27"/>
<path d="M204 67l9 9m-15-3 9 9m-12-3 15-15 9 9-15 15z M193 76l-6-6 7-7 6 6m14 14 6 6 7-7-6-6"/>
<path d="M197 158h13l9-10m-9 10 7 6m-7-6 13-2m-5-7 4-3m-5 18 5 2m2-10h4"/>
<rect x="341" y="94" width="45" height="28" rx="4"/><path d="M347 108h5l4-6 4 12 4-9 3 3h7m5 0h1"/>
</g>
<text x="71" y="141" text-anchor="middle" fill="var(--color-paper)" font-size="14">UTC reference</text>
<text x="207" y="106" text-anchor="middle" fill="var(--color-paper)" font-size="14">Satellites</text>
<text x="208" y="139" text-anchor="middle" fill="var(--color-paper)" font-size="14">Terrestrial fibre</text>
<text x="364" y="141" text-anchor="middle" fill="var(--color-paper)" font-size="14">Site clock</text>
<text x="234" y="181" text-anchor="end" fill="var(--color-signal)" font-size="13">Local oscillator on standby</text>
<text x="16" y="217" text-anchor="start" fill="var(--color-muted)" font-size="13.5">Uses of the distributed time</text>
<text x="408" y="238" text-anchor="end" fill="var(--color-paper)" font-size="14">Mobile antennas · Grid sensors · Markets</text>
</g>
</svg>
<figcaption style="font-size:.82rem;line-height:1.45;margin-top:.55rem">Possible delivery paths. A backup fibre link must reach a reference independent of the local antenna. l0g diagram based on BIPM, NIST and REFIMEVE.</figcaption>
</figure>

Galileo suffered a different kind of disruption in July 2019. Its performance report describes an interruption to initial navigation and timing services, which began to return after about six days. Full restoration was announced on 22 July. The incident began in the ground segment during a period of reduced redundancy. A site able to receive several constellations has another option when one provider has that kind of problem. If the receiver uses a single antenna for all of them, that antenna remains a shared dependency. [S02](#source-S02) [S07](#source-S07)

## Three uses for a common reference

**Telecoms.** On some 5G frequencies, phones and base stations take turns transmitting in the same band. Neighbouring stations that follow the same schedule can avoid transmitting while another station is trying to hear a phone. In metropolitan France, the decision governing synchronisation in the **3.4 to 3.8 GHz** band sets a margin of **±1.5 microseconds** from UTC for transitions between transmission and reception under its reference frame. [S03](#source-S03) [S08](#source-S08)

**Power grids.** The French transmission operator RTE uses synchronised measurement units to observe oscillations between areas of the grid. Among other things, they report a voltage’s phase angle, its position in the cycle. On a **50 Hz** system, a relative timing error of **1 millisecond** between two readings creates an apparent phase difference of **18 degrees**, from 360 × 50 × 0.001. That error changes the comparison between sensors. The voltage itself still follows the physical behaviour of the grid. [S02](#source-S02) [S09](#source-S09)

**Markets.** A [timestamp](/en/glossary/horodatage/) helps reconstruct the sequence of orders, amendments and cancellations recorded by different systems. Under EU rules for business clocks applicable since **2 March 2026**, members, participants or users of trading venues that use high-frequency algorithmic trading must keep within **100 microseconds** of UTC and record time in steps of **0.1 microseconds** or finer. Those steps describe how finely the data record can express a time. It can carry several decimal places even when the clock behind it has drifted. The rules require traceability to UTC. They allow businesses to synchronise to a satellite signal if the offset from UTC is accounted for and removed from the timestamp. [S10](#source-S10)

## After signal loss, the margin shrinks

When a site loses its reference, equipment with *holdover* can keep time using a local oscillator. How long it can do so depends on the oscillator’s drift, the starting error and the service’s tolerance. In one example published by NIST, a rubidium clock previously disciplined by GPS remained within one microsecond of its reference for around **73 hours** after its antenna was disconnected. That figure describes the equipment and conditions of the test. [S02](#source-S02)

Given the same starting error and tolerance, slower drift buys more time to recover a reference. The chart uses **100 microseconds** to tie the comparison to the financial-market case. It models constant rates chosen for illustration and sets aside other errors along the chain. An incorrect signal creates a different problem. Before falling back on a local oscillator, the site has to recognise that the reference it is still receiving has become unreliable. [S01](#source-S01) [S02](#source-S02) [S10](#source-S10)

<figure class="infographic" id="figure-02" style="width:100%;max-width:480px;margin:2rem auto 1.65rem;padding-bottom:.45rem">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 424 277" role="img" aria-labelledby="time-2-en-title time-2-en-desc" style="display:block;width:100%;height:auto">
<title id="time-2-en-title">How long until the error reaches 100 µs?</title>
<desc id="time-2-en-desc">On two logarithmic axes, the constant-drift model assumes zero initial error. At 1 part per million, an error of 100 microseconds is reached at 100 seconds. At 0.01 parts per million it is reached at 10,000 seconds.</desc>
<rect x="1" y="1" width="422" height="275" rx="14" fill="var(--color-surface)" stroke="var(--color-line-strong)"/>
<g font-family="var(--font-read,system-ui,sans-serif)" font-weight="400" stroke-linejoin="round" stroke-linecap="round">
<text x="16" y="28" fill="var(--color-bright)" font-size="17">How long until the error reaches 100 µs?</text>
<path d="M16 42H408" fill="none" stroke="var(--color-line-strong)" stroke-width="1"/>
<path d="M18 60h16" stroke="var(--color-signal)" stroke-width="1.6"/><path d="M215 60h16" stroke="var(--color-amber)" stroke-width="1.6" stroke-dasharray="4 3"/>
<text x="42" y="65" text-anchor="start" fill="var(--color-paper)" font-size="13.2">1 ppm · 1 min 40 s</text>
<text x="239" y="65" text-anchor="start" fill="var(--color-paper)" font-size="13.2">0.01 ppm · 2 h 46 min 40 s</text>
<text x="16" y="90" text-anchor="start" fill="var(--color-muted)" font-size="13.2">Error (µs)</text>
<path d="M63 108H384M63 136H384M63 164H384M63 192H384M63 220H384M63 108V220M143 108V220M223 108V220M303 108V220M383 108V220" fill="none" stroke="var(--color-line-strong)" stroke-width=".75" opacity=".8"/>
<path d="M63 108H384" fill="none" stroke="var(--color-muted)" stroke-width="1.25" stroke-dasharray="3 4"/>
<path d="M223 108v112" fill="none" stroke="var(--color-signal)" stroke-width=".85" stroke-dasharray="2 4" opacity=".85"/>
<path d="M383 108v112" fill="none" stroke="var(--color-amber)" stroke-width=".85" stroke-dasharray="2 4" opacity=".85"/>
<path d="M63 164L223 108" fill="none" stroke="var(--color-signal)" stroke-width="2"/><circle cx="223" cy="108" r="3.6" fill="var(--color-signal)"/>
<path d="M63 220L383 108" fill="none" stroke="var(--color-amber)" stroke-width="2" stroke-dasharray="5 3"/><circle cx="383" cy="108" r="3.6" fill="var(--color-amber)"/>
<text x="53" y="112" text-anchor="end" fill="var(--color-muted)" font-size="13">100</text>
<text x="53" y="140" text-anchor="end" fill="var(--color-muted)" font-size="13">10</text>
<text x="53" y="168" text-anchor="end" fill="var(--color-muted)" font-size="13">1</text>
<text x="53" y="196" text-anchor="end" fill="var(--color-muted)" font-size="13">0.1</text>
<text x="53" y="224" text-anchor="end" fill="var(--color-muted)" font-size="13">0.01</text>
<text x="63" y="240" text-anchor="middle" fill="var(--color-muted)" font-size="13">1</text>
<text x="143" y="240" text-anchor="middle" fill="var(--color-muted)" font-size="13">10</text>
<text x="223" y="240" text-anchor="middle" fill="var(--color-muted)" font-size="13">100</text>
<text x="303" y="240" text-anchor="middle" fill="var(--color-muted)" font-size="13">1 000</text>
<text x="383" y="240" text-anchor="middle" fill="var(--color-muted)" font-size="13">10 000</text>
<text x="16" y="263" text-anchor="start" fill="var(--color-muted)" font-size="13">Elapsed time (s) · each tick multiplies by 10</text>
</g>
</svg>
<figcaption style="font-size:.82rem;line-height:1.45;margin-top:.55rem">l0g example with zero initial error and constant drift in parts per million (ppm). Error in microseconds equals elapsed seconds multiplied by drift in ppm. Both axes start at positive values.</figcaption>
</figure>

## A backup still has to reach the site

In March 2026 the UK government announced **£180 million** for the next phase of the National Timing Centre, led with the National Physical Laboratory. In November, minister Chris McDonald gave **2027** as the target for initial operational capability. The government plans to make the signal available free of charge over the air, online and by fibre. The funding pays for one phase of the national programme. Individual sites still face the cost of a connection or receiver and of verifying the signal all the way to the equipment that uses it. [S11](#source-S11) [S12](#source-S12)

In France, the research network REFIMEVE is working to deliver the Paris Observatory’s time over fibre. A September 2026 paper in *Physical Review Research* showed how optical links were used to compare the frequencies of seven optical clocks at laboratories in four countries. In October, *Le Monde* reported on REFIMEVE’s role in that research. Comparing frequencies is a matter of how fast the clocks run. Providing a common time continuously to distant equipment also means accounting for the delay that each connection introduces. [S05](#source-S05) [S13](#source-S13) [S14](#source-S14)

The UK also plans to distribute a reference by terrestrial radio. The science department’s accounts record **£71 million** for eLoran, alongside the National Timing Centre programme. The UK’s Maritime and Coastguard Agency puts the target for eLoran’s initial timing capability in **2028**. That is the timetable for this particular delivery route. [S15](#source-S15) [S16](#source-S16)

The cost of a backup therefore extends to the point where time is used. A fibre link can bring in another reference when an antenna falls silent, provided that the source at the far end is itself independent and the link remains available. A local oscillator offers a limited window. The practical tests for a service are the error at the equipment, how long it stays within tolerance and whether it can detect a plausible reading that has become wrong. [S01](#source-S01) [S02](#source-S02) [S05](#source-S05)

*Read part 3 of 6, [Who checks the identity verifiers?](/en/analysis/the-price-of-dependence-3-identity/).*

## Sources

<ol class="sources-list" role="list">
<li id="source-S01">
<span class="source-meta">S01 · NIST, Yao et al. · Published: 2017-01-31 · Accessed: 2026-12-25</span>
<a href="https://www.nist.gov/publications/effects-january-2016-utc-offset-anomaly-gps-clocks-monitored-nist" target="_blank" rel="noopener noreferrer">The January 2016 GPS UTC offset anomaly</a>
<details><summary>Passages and scope</summary><p>Measurements of the approximately −13 µs offset and identification of the fifteen satellites that broadcast the incorrect UTC parameters.</p></details>
</li>
<li id="source-S02">
<span class="source-meta">S02 · NIST, Michael A. Lombardi · Published: 2021-11-01 · Accessed: 2026-12-25</span>
<a href="https://www.nist.gov/publications/evaluation-dependencies-critical-infrastructure-timing-systems-global-positioning" target="_blank" rel="noopener noreferrer">Critical infrastructure dependence on GPS time</a>
<details><summary>Passages and scope</summary><p>Technical Note 2189 covers time transfer, holdover, the rubidium example in Figure 9 and applications in telecoms, finance and power grids. The US requirements discussed have their own scope.</p></details>
</li>
<li id="source-S03">
<span class="source-meta">S03 · EUSPA · Publication date not stated · Accessed: 2026-12-25</span>
<a href="https://www.euspa.europa.eu/gnss-timing-and-synchronisation" target="_blank" rel="noopener noreferrer">Satellite time measurement and dissemination</a>
<details><summary>Passages and scope</summary><p>A guide to applications, including mobile-network TDD coordination, and to Galileo system time and its relationship with UTC.</p></details>
</li>
<li id="source-S04">
<span class="source-meta">S04 · BIPM · Publication date not stated · Accessed: 2026-12-25</span>
<a href="https://www.bipm.org/en/time-department/utc" target="_blank" rel="noopener noreferrer">Computing UTC and maintaining local time scales</a>
<details><summary>Passages and scope</summary><p>The BIPM computes UTC from laboratory data. Circular T publishes differences between UTC and local realisations known as UTC(k).</p></details>
</li>
<li id="source-S05">
<span class="source-meta">S05 · REFIMEVE · Publication date not stated · Accessed: 2026-12-25</span>
<a href="https://www.refimeve.fr/refimeve/notre-expertise/transfert-de-temps-et-de-frequence-par-white-rabbit/" target="_blank" rel="noopener noreferrer">Distributing Paris Observatory time by fibre</a>
<details><summary>Passages and scope</summary><p>A description of the work and distribution objective for UTC(OP) using White Rabbit, a synchronisation protocol running over fibre.</p></details>
</li>
<li id="source-S06">
<span class="source-meta">S06 · NIST · Publication date not stated · Accessed: 2026-12-25</span>
<a href="https://www.nist.gov/pml/time-and-frequency-division/time-services/one-way-gnss-time-transfer" target="_blank" rel="noopener noreferrer">Signal propagation and one-way time transfer</a>
<details><summary>Passages and scope</summary><p>A guide to one-way satellite time transfer and the delays that a measurement must account for.</p></details>
</li>
<li id="source-S07">
<span class="source-meta">S07 · European GNSS Service Centre · Publication date not stated · Accessed: 2026-12-25</span>
<a href="https://www.gsc-europa.eu/sites/default/files/sites/all/files/Galileo-IS-OS-Quarterly-Performance_Report-Q3-2019.pdf#page=37" target="_blank" rel="noopener noreferrer">Galileo’s third-quarter 2019 performance report</a>
<details><summary>Passages and scope</summary><p>Annex A documents the July incident and the six-day recovery of initial services. Table 6 distinguishes the resumption with possible instability from the later notice announcing full restoration.</p></details>
</li>
<li id="source-S08">
<span class="source-meta">S08 · Arcep · Published: 2019-08-01 · Accessed: 2026-12-25</span>
<a href="https://www.arcep.fr/uploads/tx_gsavis/19-0862.pdf" target="_blank" rel="noopener noreferrer">France’s synchronisation reference for the 3.4–3.8 GHz band</a>
<details><summary>Passages and scope</summary><p>Decision of 2 July 2019, published in France’s official journal on 1 August. Article 1 and the annex set the reference frame and conditions for exceptions. The annex specifies ±1.5 µs at transitions.</p></details>
</li>
<li id="source-S09">
<span class="source-meta">S09 · RTE · Published: 2026-09-18 · Accessed: 2026-12-25</span>
<a href="https://assets.rte-france.com/prod/public/2026-11/2026-11-03-bilan-surete-2025.pdf#page=44" target="_blank" rel="noopener noreferrer">2025 security report for France’s electricity transmission grid</a>
<details><summary>Passages and scope</summary><p>The French report was published on 18 September. The system stability section describes monitoring inter-area oscillations with synchronised measurements. The worked example at 50 Hz is l0g’s calculation.</p></details>
</li>
<li id="source-S10">
<span class="source-meta">S10 · Commission européenne / European Commission · Published: 2025-11-03 · Accessed: 2026-12-25</span>
<a href="https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ:L_202501155" target="_blank" rel="noopener noreferrer">Commission Delegated Regulation (EU) 2025/1155 on market timestamps</a>
<details><summary>Passages and scope</summary><p>Articles 11 and 16 deal with UTC and traceability. Annex IV, Table 2 sets the parameters for high-frequency trading activity. Articles 11 to 16 apply from 2 March 2026.</p></details>
</li>
<li id="source-S11">
<span class="source-meta">S11 · GOV.UK, DSIT · Published: 2026-03-07 · Accessed: 2026-12-25</span>
<a href="https://www.gov.uk/government/news/cutting-edge-timing-technology-to-protect-vital-services" target="_blank" rel="noopener noreferrer">The National Timing Centre’s £180 million programme</a>
<details><summary>Passages and scope</summary><p>The funding announcement for the new phase with the National Physical Laboratory. Its remit includes resilience, technology development and training.</p></details>
</li>
<li id="source-S12">
<span class="source-meta">S12 · GOV.UK, Chris McDonald · Published: 2026-11-26 · Accessed: 2026-12-25</span>
<a href="https://www.gov.uk/government/speeches/science-minister-speech-at-royal-institute-of-navigation" target="_blank" rel="noopener noreferrer">The target for initial operational capability</a>
<details><summary>Passages and scope</summary><p>In a speech at the Royal Institute of Navigation, the minister says initial capability is expected in 2027 and restates the £180 million commitment.</p></details>
</li>
<li id="source-S13">
<span class="source-meta">S13 · Pizzocaro et al., Physical Review Research · Published: 2026-09-01 · Accessed: 2026-12-25</span>
<a href="https://doi.org/10.1103/l4bh-ryxs" target="_blank" rel="noopener noreferrer">Comparing seven optical clocks over Europe’s fibre network</a>
<details><summary>Passages and scope</summary><p>A research campaign across four national metrology institutes. The authors compare clock frequencies over optical links.</p></details>
</li>
<li id="source-S14">
<span class="source-meta">S14 · Le Monde · Published: 2026-10-12 · Accessed: 2026-12-25</span>
<a href="https://www.lemonde.fr/sciences/article/2026/10/12/la-folle-course-des-physiciens-pour-mesurer-le-temps-jusqu-a-envisager-une-redefinition-de-la-seconde_6792691_1650684.html" target="_blank" rel="noopener noreferrer">Reporting on optical clocks and the REFIMEVE fibre network</a>
<details><summary>Passages and scope</summary><p>Reporting on clock comparisons, the prospect of redefining the second and REFIMEVE’s optical links.</p></details>
</li>
<li id="source-S15">
<span class="source-meta">S15 · GOV.UK, DSIT · Published: 2026-07-14 · Accessed: 2026-12-25</span>
<a href="https://www.gov.uk/government/publications/dsit-annual-report-and-accounts-2025-to-2026/dsit-annual-report-and-accounts-2025-to-2026" target="_blank" rel="noopener noreferrer">The UK science department’s 2025–26 annual report and accounts</a>
<details><summary>Passages and scope</summary><p>The resilience section records £71 million for a UK eLoran programme, alongside the £180 million National Timing Centre programme.</p></details>
</li>
<li id="source-S16">
<span class="source-meta">S16 · GOV.UK, Maritime and Coastguard Agency · Published: 2026-10-01 · Accessed: 2026-12-25</span>
<a href="https://www.gov.uk/government/publications/mgn-719-mf-operating-in-gnss-denied-and-degraded-environments/mgn-719-mf-operating-in-gnss-denied-and-degraded-environments" target="_blank" rel="noopener noreferrer">UK eLoran deployment targets</a>
<details><summary>Passages and scope</summary><p>Section 6.1 gives separate targets for initial timing capability in 2028 and full positioning and navigation capability in 2030.</p></details>
</li>
</ol>
