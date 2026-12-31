---
title: "How to Read the U.S. Jobs Report: NFP and Its Traps"
description: "Read the BLS Employment Situation report. Compare its payroll and household surveys, work out the NFP confidence interval and reproduce the March and April revisions from the May 2026 release."
summary: "The U.S. jobs report, or Employment Situation, published by the BLS on the first Friday of the month, rests on two separate surveys: the establishment survey produces NFP, nonfarm payroll employment, while the household survey produces the unemployment rate. The headline is heavily traded but fragile: wide confidence interval, large revisions, and two measures that often disagree."
pubDate: 2026-07-08T16:30:00+02:00
updatedDate: 2026-12-31T19:30:37+01:00
sourceGuide: "lire-le-rapport-emploi-nfp"
sourceUpdatedDate: 2026-12-31T19:30:37+01:00
tags: ["macro", "employment", "central banks"]
category: macro
draft: false
---

*On the first Friday of the month, at 8:30 a.m. Eastern time, one number can move rates, the dollar and equities in a second: NFP, U.S. nonfarm payroll jobs created. It is the most traded macro data point, and one of the most poorly read. People treat it as a hard fact, when it comes from an incomplete survey, carries a margin of error almost nobody cites, and is revised the following month. Worse, two surveys coexist inside the same report and often contradict each other. This guide shows how to move from the Friday headline to a reading that holds up.*

## Two surveys, two stories

The jobs report is not one number but two surveys the BLS publishes together. The establishment survey, known as CES, surveys roughly **119,000** businesses and government agencies each month, covering about 622,000 worksites and around **26%** of total payroll employment. It produces NFP, hours worked and wages. It counts jobs: one person holding two jobs is counted twice, while farmers and self-employed workers are excluded.

The household survey, known as CPS, surveys about **60,000** households and classifies every person aged 16 or older as employed, unemployed or not in the labor force. It produces the unemployment rate, participation rate and broader underemployment measures. It counts people, not jobs.

These two employment measures often diverge, and that is normal: one counts jobs, the other individuals. In May 2026, they fortunately pointed in the same direction, with **172,000** jobs created on the establishment side and **149,000** more employed people on the household side, while unemployment stayed at **4.3%**. But in a divergent month, knowing which measure carries the relevant signal avoids confusion: for hiring momentum, use NFP; for unemployment, use the household survey.

## Reading NFP, and its margin of error

NFP measures the net monthly change in nonfarm payroll employment. In May 2026, it came in at **172,000**, far above consensus near 80,000, and was read as a robust labor market that pushed rate-cut expectations further away. The number includes a statistical adjustment, the birth-death model, which estimates jobs created or destroyed by firms that are born or die before appearing in the sample.

The [BLS](https://www.bls.gov/news.release/archives/empsit_06052026.htm) gives a margin of about **±122,000 jobs** for the 90% confidence interval around the monthly change. For the May 2026 estimate of **+172,000**, the interval runs from roughly **+50,000 to +294,000**. With that margin, a change small in absolute terms, such as **−50,000**, yields an interval that includes zero. The first estimate can also change as more responses arrive.

<figure class="guide-figure">
  <div class="gf-title">Confidence interval for the NFP estimate</div>
  <div class="gf-unit">May 2026 NFP and its 90% confidence interval, in thousands of jobs.</div>
  <dl class="gf-grid">
    <div><dt>90% confidence interval</dt><dd>from +50,000 to +294,000</dd></div>
    <div><dt>Reported estimate</dt><dd>+172,000 reported</dd></div>
  </dl>
  <svg class="gf-plot" viewBox="0 0 320 33" role="img" aria-label="Confidence interval for the NFP estimate" style="width:100%;height:auto">
    <path d="M10 24H310" fill="none" stroke="var(--color-line-strong)"/>
    <rect x="60" y="13" width="244" height="9" rx="3" fill="var(--color-amber)" opacity=".8"/>
    <path d="M182 7V26" stroke="var(--color-signal)" stroke-width="2.5"/>
  </svg>
  <div class="gf-scale"><span>0</span><span>+100</span><span>+200</span><span>+300</span></div>
  <div class="gf-notes">
    <p>An interval that includes zero leaves the direction of change uncertain.</p>
  </div>
  <figcaption>Applying the approximate <strong>±122,000</strong> margin to the May 2026 estimate of <strong>+172,000</strong> jobs gives a 90% interval of <strong>+50,000 to +294,000</strong>. Source · BLS, May 2026 release, technical note.</figcaption>
</figure>

## Revisions, or why the first number often lies

Each month, the BLS revises its estimates for the previous two months as more responses arrive. In the [May 2026 release](https://www.bls.gov/news.release/archives/empsit_06052026.htm), March payroll growth went from **+185,000 to +214,000**, a revision of **+29,000**. April moved from **+115,000 to +179,000**, a revision of **+64,000**. Together, the two revisions added **93,000** jobs to estimated payroll growth over March and April.

Each year the BLS also benchmarks the establishment survey to unemployment-insurance records. Its [preliminary September 2025 estimate](https://www.bls.gov/news.release/archives/prebmk_09092025.htm) put the downward adjustment to the March 2025 employment level at **911,000 jobs**, before seasonal adjustment. The [February 2026 release](https://www.bls.gov/news.release/archives/empsit_02112026.htm) separately reported that total payroll growth in 2025 had been revised from **+584,000 to +181,000**. Dividing by twelve gives averages of about **49,000 and 15,000 jobs a month**.

<figure class="guide-figure">
  <div class="gf-title">When the revision erases the number</div>
  <div class="gf-unit">2025 job creation: average monthly pace, in thousands.</div>
  <ul class="gf-bars">
    <li class="gf-bar-row">
      <div class="gf-label"><span>Reported in real time</span><b>≈ 49 / month</b></div>
      <span class="gf-meter" aria-hidden="true"><span style="--gf-width:100%;--gf-fill:var(--color-signal)"></span></span>
    </li>
    <li class="gf-bar-row">
      <div class="gf-label"><span>After benchmark revision</span><b>≈ 15 / month</b></div>
      <span class="gf-meter" aria-hidden="true"><span style="--gf-width:31%;--gf-fill:var(--color-amber)"></span></span>
    </li>
  </ul>
  <div class="gf-notes">
    <p>2025 cut from +584,000 to +181,000 jobs, with preliminary March revision at −911,000. Source: BLS.</p>
  </div>
  <figcaption>The estimates for total payroll growth in 2025 translate to a monthly average of about <strong>49,000</strong> before the revision and <strong>15,000</strong> after it. Source · BLS, February 2026 release.</figcaption>
</figure>

## Unemployment: U3, U6 and the participation trap

The headline unemployment rate is U3: the number of unemployed people divided by the labor force. In May 2026, it was **4.3%**. But there is a broader measure, U6, which adds discouraged workers and people forced into part-time work because they cannot find full-time jobs; it stood at **8.1%**. The gap between the two says something about labor-market quality, not just volume.

The most counterintuitive trap concerns the participation rate, the labor force as a share of the total population, at **61.8%** in May. The unemployment rate can fall for two opposite reasons: because unemployed people find work, which is good news, or because discouraged people stop looking and disappear from the statistics, which is bad news. A falling unemployment rate driven by weaker participation is not a sign of health. Always read unemployment together with participation: one without the other is easy to misinterpret.

<figure class="guide-figure">
  <div class="gf-title">Two unemployment rates, two readings</div>
  <div class="gf-unit">May 2026, as a percentage of the labor force.</div>
  <ul class="gf-bars">
    <li class="gf-bar-row">
      <div class="gf-label"><span>U3, official</span><b>4.3%</b></div>
      <span class="gf-meter" aria-hidden="true"><span style="--gf-width:53.09%;--gf-fill:var(--color-signal)"></span></span>
    </li>
    <li class="gf-bar-row">
      <div class="gf-label"><span>U6, broad</span><b>8.1%</b></div>
      <span class="gf-meter" aria-hidden="true"><span style="--gf-width:100%;--gf-fill:var(--color-amber)"></span></span>
    </li>
  </ul>
  <div class="gf-notes">
    <p>U6 adds discouraged workers and involuntary part-time workers. Participation: 61.8%.</p>
    <p>Source: BLS household survey, May 2026.</p>
  </div>
  <figcaption>In May 2026, the official U3 unemployment rate was <strong>4.3%</strong>, but the broader U6 measure, which includes discouraged workers and involuntary part-time workers, reached <strong>8.1%</strong>. With participation at <strong>61.8%</strong>, the gap between the two measures says something about labor-market quality, not only its volume. Source: BLS household survey.</figcaption>
</figure>

Wages and hours remain, often neglected. In May, average hourly earnings rose **0.3%** on the month and **3.4%** year over year. But against **4.2%** inflation, that gain was negative in real terms: hourly purchasing power fell. The average workweek, stable at **34.3** hours, is a useful leading indicator because employers often adjust hours before headcount.

## Reading the report in practice

The BLS posts the report free of charge at 8:30 a.m. Eastern time, usually on the first Friday of the month. The June 2026 report is scheduled for July 2. Start with the margin of error for nonfarm payrolls and the revisions to the previous two months. Compare the results with the household survey, where the BLS flags statistically significant changes in a separate table. Read unemployment alongside labour force participation. Looking at several months together makes it easier to distinguish a change in trend from a single surprise that revisions may erase.

Two cautions on reliability. The October 2025 household survey could not be collected because of the partial federal government shutdown, a gap still visible in the series. And the institutional context has become tense: in summer 2025, after disappointing numbers and large downward revisions, BLS leadership was reshuffled, feeding debate about the independence of public statistics. None of this invalidates the data, but all of it argues for reading it as what it is: an imperfect estimate, not a verdict.

The jobs report should not be read alone. It cross-checks with inflation: the guide on [CPI and U.S. inflation](/en/guides/read-cpi-inflation-us/) shows why wages at 3.4% under inflation at 4.2% erode purchasing power. It weighs directly on the Fed, whose labor-market reading feeds the [dot plot and SEP](/en/guides/read-dot-plot-sep/): the resilience of employment helped shift the median rate path toward a hike in June 2026. And positioning before the release can be read through the [CFTC COT report](/en/guides/read-cftc-cot-report/). For the broader process, see the site’s [methodology](/en/methodology/); release dates should be checked directly with the BLS, listed on our [reference sites](/en/reference-sites/) page.

Read properly, the jobs report remains the best monthly X-ray of the U.S. labor market. Read badly, it becomes a weather vane: people overreact to a number whose margin of error makes it uncertain, whose next-month revision moves it, and whose benchmark revision can erase it. The signal is not in the Friday headline. It is in the trend, revisions and consistency between the two surveys. The rest is noise that markets trade anyway.

---

**Main sources:**

- [BLS, archived May 2026 employment release](https://www.bls.gov/news.release/archives/empsit_06052026.htm). See the monthly revisions, both survey tables and the technical note on confidence intervals.
- [BLS, Current Employment Statistics program](https://www.bls.gov/ces/): preliminary March 2025 benchmark revision of −911,000, or −0.6%, real average hourly earnings down 0.1% in May, publication schedule.
- [BLS, preliminary March 2025 benchmark estimate](https://www.bls.gov/news.release/archives/prebmk_09092025.htm).
- [BLS, employment release incorporating the 2025 benchmark revision](https://www.bls.gov/news.release/archives/empsit_02112026.htm).
- [CNBC, “Jobs report May 2026”](https://www.cnbc.com/2026/06/05/jobs-report-may-2026.html): print well above consensus, U6 slightly lower at 8.1%, household employment up 149,000, context around BLS leadership change in summer 2025.
