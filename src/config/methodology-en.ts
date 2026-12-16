import { methodologyPages, methodologyUpdatedIso, type MethodologyPage } from './methodology.ts';

type EnglishMethod = Pick<MethodologyPage,
  'eyebrow' | 'title' | 'description' | 'question' | 'quickRead' | 'calculation' | 'formula' |
  'interpretation' | 'limits' | 'useFor' | 'notFor' | 'reproducibility'
> & {
  sources: [name: string, role: string, cadence: string, delay: string][];
};

// Share the original source URLs, dates, dashboards and repositories. The
// calculation notes below describe each method as of its stated revision.
const methods: Record<string, EnglishMethod> = {
  '13flow': {
    eyebrow: '// 13F and Form 4 filings',
    title: 'How 13FLOW compares fund holdings with insider purchases',
    description: '13FLOW compares quarterly holdings reported on Form 13F with recent purchases by corporate insiders on Form 4. Both sets of filings come from SEC EDGAR.',
    question: 'Which stocks have recently attracted insider buying as well as increased investment by the funds we track?',
    quickRead: [
      'Form 13F covers a broad range of long positions held by large investment managers. Filings can arrive up to 45 days after the quarter ends.',
      'Form 4 covers a narrower group of investors. Corporate insiders usually have two business days to report a trade.',
      '13FLOW looks for the relatively rare occasions when the two groups buy the same stock.',
    ],
    sources: [
      ['SEC EDGAR · 13F-HR', 'Long positions held at quarter-end by the institutional managers in our sample.', 'Quarterly', 'Up to 45 days after quarter-end'],
      ['SEC EDGAR · Form 4', 'Purchases and sales by officers, directors and shareholders with stakes above 10%.', 'As filed', 'Normally two business days'],
      ['SEC company_tickers.json', 'Helps identify issuers and match security identifiers (CUSIPs) with company names and tickers.', 'When the SEC updates the file', 'Varies'],
      ['OpenFIGI', 'An optional way to identify securities by CUSIP, subject to the free usage limits.', 'On request', 'API response time'],
    ],
    calculation: [
      'For each fund, 13FLOW compares its 13F filings across consecutive quarters and identifies new positions, increases, reductions and exits.',
      'To match a CUSIP to a ticker, it checks for a manual override, then tries OpenFIGI, the CUSIP prefix and SEC records, in that order. It records the source and confidence of each match and flags unresolved cases.',
      'Transaction codes distinguish open-market purchases from grants, routine option exercises and tax withholding. Only the purchases count towards the insider score.',
      'The score reflects how many institutions bought the stock, the strength of insider buying, the dollars committed, how recently insiders bought and how closely the two groups agree.',
    ],
    formula: [
      'score = breadth of 13F buying + insider conviction + dollars committed + agreement',
      'Recency weight for insider purchases halves roughly every 30 days.',
      'Purchases by several insiders in a short period strengthen the signal.',
      'The quadrant describes the pattern. The score measures its strength.',
    ].join('\n'),
    interpretation: [
      'Heavy trading can produce a high score even when funds and insiders are moving in opposite directions.',
      'Read the quadrant alongside the score. It distinguishes agreement, divergence, buying led by institutions and buying led by insiders.',
      'A stock further down the table may deserve attention if several funds have increased their holdings and insiders have bought recently.',
    ],
    limits: [
      'Form 13F covers eligible long holdings. Short positions, complex derivatives, cash and private investments can all fall outside the picture.',
      'By the time a manager files, the portfolio may have changed.',
      'Coverage depends on which funds we follow and which securities we can identify with enough confidence.',
      'An insider may have personal or tax reasons for a trade that the filing leaves unexplained.',
      '13FLOW measures the strength of an equity trading pattern. The macro, yen and energy indicators use different scales.',
    ],
    useFor: [
      'Identify companies worth analysing in more depth.',
      'Compare the timing of insider trades with the slower reporting cycle for funds.',
      'Build a watchlist you can check against public filings.',
    ],
    notFor: [
      'Calculating a fund’s net exposure.',
      'Buying a stock on the strength of its score alone.',
      'Skipping the 10-K, balance sheet, risk disclosures or valuation work.',
    ],
    reproducibility: [
      'The code is available under the AGPL-3.0-or-later licence.',
      'The underlying data come from SEC EDGAR and are in the US public domain.',
      'The repository includes offline tests for reading filings, identifying securities, database operations, valuations, alerts, security and accounts.',
    ],
  },
  'yen-carry': {
    eyebrow: '// yen carry trade',
    title: 'Measuring the risk of a sudden reversal in the yen carry trade',
    description: 'Yen Carry Monitor combines futures positions reported to the CFTC, movements in USD/JPY and the interest rate gap between the US and Japan.',
    question: 'Are funds still heavily short the yen, and is the risk of a rapid exit growing?',
    quickRead: [
      'Investors borrow yen to earn a higher return elsewhere. A wide interest rate gap works in their favour as long as the yen holds steady or weakens.',
      'A rise in the yen and a narrower rate gap make the trade more vulnerable, particularly when many investors have bet against the currency.',
      'The score measures the risk of investors unwinding their positions. The future exchange rate remains an open question.',
    ],
    sources: [
      ['CFTC · Commitments of Traders', 'Net non-commercial positions in CME yen futures (Legacy). TFF positions are shown separately.', 'Wednesday and Friday at 3:30 pm New York time since December 16, 2026', 'Monday and Wednesday positions respectively, subject to calendar exceptions'],
      ['ECB reference exchange rates', 'Daily USD/JPY cross rate derived from official reference rates.', 'Daily', 'On business days'],
      ['FRED · Federal Reserve policy rate', 'The US rate used to calculate the interest rate gap.', 'After Fed decisions', 'Short delay'],
      ['Bank of Japan policy rate setting', 'We update the Japanese rate in the configuration after each Bank of Japan decision.', 'After Bank of Japan decisions', 'Manual update'],
    ],
    calculation: [
      'The system creates a snapshot from public data and retains the last known reading if a source goes offline.',
      'The calculation uses every report over the last 170 calendar weeks for the standard CME yen contract 097741. It excludes the micro contract.',
      'The score combines the concentration of short positions, recent yen appreciation and the narrowing of the gap between Fed and Bank of Japan policy rates.',
      'The browser reads a snapshot from the same site. The server handles requests to data providers.',
    ],
    formula: [
      'risk = 0.45 × short position crowding',
      '     + 0.35 × yen appreciation over four weeks',
      '     + 0.20 × narrowing of the interest rate gap',
      '',
      'In order: <30 low · <55 moderate · <78 high · otherwise critical',
    ].join('\n'),
    interpretation: [
      'Low. The rate advantage still rewards the trade and there is little pressure to buy back yen.',
      'Moderate. The trade is becoming more fragile, particularly if CFTC data already show a large net short position.',
      'High or critical. Even a small shock could force investors to buy back yen, pushing the currency higher and prompting more buying.',
    ],
    limits: [
      'The CFTC report covers reportable futures. It leaves out much of the over-the-counter market and banks’ internal positions.',
      'An error in the manually entered Japanese policy rate can temporarily distort the rate gap.',
      'An event outside the model can trigger a rush to exit.',
      'The monitor does not measure intraday currency market liquidity.',
      'The 0–100 scale applies only to the yen carry trade. The macro and energy scores measure other risks.',
    ],
    useFor: [
      'Track how crowded a widely held trade has become.',
      'Read changes in the yen alongside positioning and interest rates.',
      'Decide when a rapid rise in the score warrants a closer look at equity and interest rate markets.',
    ],
    notFor: [
      'Setting a target for USD/JPY.',
      'Timing a short-term currency trade.',
      'Measuring every investment financed by borrowing yen.',
    ],
    reproducibility: [
      'The browser reads a static file without trackers or third-party requests.',
      'The public repository documents the Python script that produces the file.',
      'Official sources take precedence over aggregators.',
    ],
  },
  energie: {
    eyebrow: '// energy market stress',
    title: 'How Energie Monitor measures pressure on energy markets',
    description: 'The index tracks oil, gas and power markets, speculative positions and the EUR/USD exchange rate to gauge how quickly market conditions are changing.',
    question: 'How unusual is the pressure on oil, gas and electricity markets compared with their recent history?',
    quickRead: [
      'The index measures both the distance from recent norms and the pace of change.',
      'A geopolitical shock enters the index only through its effects on the data we track.',
      'As a crisis recedes, prices can stay high while the index falls because the pressure has started to ease.',
    ],
    sources: [
      ['EIA', 'Energy prices and inventories, particularly oil prices and US stocks.', 'Varies by series', 'Varies'],
      ['GIE AGSI', 'How full European gas storage facilities are.', 'Daily', 'Short delay'],
      ['ENTSO-E', 'European electricity data when API access is enabled.', 'Intraday to daily', 'Varies'],
      ['CFTC', 'Speculative positions in West Texas Intermediate crude and natural gas.', 'Weekly', 'A few days'],
      ['ODRE and public energy data', 'Additional French and German electricity figures where available.', 'Varies', 'Varies'],
    ],
    calculation: [
      'Each indicator is compared with its own recent history. The calculation sets the sign so that higher readings mean more pressure.',
      'Oil, gas, electricity, trader positioning and market context each have their own subindex.',
      'The composite is a weighted average of available subindices. When data become stale the weights are recalculated.',
      'If a source is unavailable, the system retains the last known value, marks it as stale and continues processing the other series.',
    ],
    formula: [
      'indicator stress = deviation from normal + momentum in the direction of risk',
      'subindex = average of components that are still current',
      'composite = weighted average of available subindices, limited to 0–100',
    ].join('\n'),
    interpretation: [
      'Calm. The series show little sign of unusual pressure.',
      'Normal. Prices can still be volatile, but the readings are typical of recent conditions.',
      'Strained. Several indicators are moving away from their recent patterns at the same time.',
      'Crisis. Pressure is widespread, building quickly or concentrated in a critical component.',
    ],
    limits: [
      'Assessing the politics behind a market move requires separate research.',
      'Free data feeds can have gaps, delays or changes in format.',
      'Reliable free API access to European TTF gas prices is hard to obtain.',
      'The weights capture broad market conditions and can miss local shocks.',
      'The 0–100 score measures stress relative to these series’ own history. It cannot be read as a crisis probability or compared directly with another dashboard.',
    ],
    useFor: [
      'Check whether an energy shock is affecting the markets we track.',
      'Distinguish persistently high prices from an acceleration in market stress.',
      'Identify whether oil, gas, power or speculative positions account for most of the pressure.',
    ],
    notFor: [
      'Quantifying military or diplomatic risk itself.',
      'Forecasting Brent crude, gas or electricity prices.',
      'Comparing local markets without accounting for differences in their structure.',
    ],
    reproducibility: [
      'The Python script uses only the standard library.',
      'The server replaces the snapshot in a single operation so readers always receive a complete file.',
      'Any API keys stay on the server and never reach the browser.',
    ],
  },
  'debt-risk-radar': {
    eyebrow: '// sovereign debt and credit spreads',
    title: 'How Debt Risk Radar tracks pressure on US borrowers',
    description: 'The radar uses public data and free APIs to track US government debt, private credit, interest rates and spreads. It presents long-term budget projections separately.',
    question: 'Where is pressure building in US debt markets, and how does the picture today compare with long-term budget projections?',
    quickRead: [
      'The dashboard tracks several sources of financial pressure that can reinforce one another.',
      'Official figures on debt, deficits, interest costs, private credit and debt service show how the underlying position changes over time.',
      'Version 2.0 uses 31 current US indicators, including rates, the yield curve and credit spreads from FRED. It drops nine exchange-traded fund indicators and reports four Congressional Budget Office projections separately.',
    ],
    sources: [
      ['US Treasury Fiscal Data', 'Daily federal debt figures, including Debt to the Penny.', 'Daily', 'Short delay, subject to Treasury release times'],
      ['FRED · Federal Reserve Bank of St. Louis', 'Debt relative to GDP, debt held by the public, deficits, interest costs, rates, the yield curve and investment-grade and high-yield spreads.', 'Varies by series', 'Varies'],
      ['BIS Data Portal', 'The credit-to-GDP gap and debt service ratios help track private borrowing and repayment burdens.', 'Quarterly to annual, depending on the series', 'Varies'],
      ['CBO Open Data', 'Long-term projections for debt held by the public, gross debt, deficits and interest costs.', 'On the CBO release schedule', 'On official publication'],
      ['World Bank Open Data', 'Annual US figures for debt, interest as a share of revenue, growth and inflation.', 'Annual', 'Varies by country and indicator'],
    ],
    calculation: [
      'l0g takes the current stress score directly from https://debt.l0g.fr/latest.json. The browser has no preset value.',
      'The radar uses zscore_latest() to standardise readings, risk_points_from_z() or risk_points_from_level() to score them, bucket_scores() to group them and overall_score() to combine the groups.',
      'Standard z-scores use five years of FRED and Treasury data, or ten years for World Bank series and BIS ratios. The BIS credit gap and Treasury debt growth have their own formulas based on levels. The CBO assessment combines the projected path with minimum scores based on levels.',
      'Seven groups enter the current score. They cover fiscal solvency, rates and credit, private leverage, liquidity, Treasury debt, US indicators from the World Bank and US credit data from the BIS.',
      'The effective weights are 22/86 for fiscal solvency, 18/86 for rates and credit, 12/86 for private leverage, 10/86 for liquidity, 10/86 for Treasury debt, 4/86 for World Bank indicators and 10/86 for BIS credit.',
      'The CBO projections tell a separate story about long-term vulnerability. They no longer affect the current score displayed on l0g.',
      'All 31 current indicators must be valid. A missing, invalid or stale input suspends the score. The system leaves the gap unfilled and the weights unchanged. It checks the four CBO projections separately.',
      'Under freshness policy 3, a delayed quarterly FRED release can still qualify if recent metadata confirm that it covers the latest period. The last update must be within 120 days and the quarter must have ended no more than six months plus 30 days ago. The target refresh interval is six hours for both observations and metadata. Reuse stops 48 hours after the original retrieval. Readers see the period and the official delay. The score expires when the supporting data do.',
      'Refresh intervals and maximum reuse periods differ. For FRED and the Treasury they are 6 and 48 hours respectively. For the World Bank and BIS they are 24 hours and 7 days, and for the selected CBO release, 24 hours and 30 days. Reused responses retain their original dates and age limits and carry a cache flag. An invalid response cannot displace an earlier one that remains eligible.',
      'Removing the nine ETF indicators in version 2.0 left weights totalling 0.86. The radar divides by that total to restore the scale. Earlier readings retain their original method, so direct comparisons across the change would be misleading.',
    ],
    formula: [
      'z = (value - window mean) / window standard deviation for standard series',
      'signed_z = z when a rise increases risk, -z when a fall increases risk',
      'series_score = clip(50 + signed_z × 15, 0, 100)',
      'group_score = weighted average if every required indicator qualifies',
      'structural_cbo_score = group score for the CBO projections',
      'current_score = sum(group_score × weight) / 0.86 with full coverage, otherwise null',
      'Debt Risk Radar thresholds: 50 elevated, 65 watch, 80 stress',
    ].join('\n'),
    interpretation: [
      'A low score means the series are close to their recent norms or moving in a less risky direction.',
      'An intermediate reading points to pressure in particular areas while others remain relatively stable.',
      'Above the watch or stress thresholds, check which groups explain the reading. The key may be public finances, market prices, private credit, liquidity or the indicators from international institutions.',
      'Compare readings calculated with the same method. A change in the formula alone can move the score.',
    ],
    limits: [
      'Fiscal and budget figures update slowly, can arrive late and are subject to revision.',
      'CBO projections depend on assumptions about law, economic conditions and fiscal policy. Treat them separately from market expectations and current stress.',
      'The weights reflect monitoring choices. They have no calibration to a probability of crisis. An unavailable reading leaves the level of risk unknown.',
      'The BIS and World Bank data here cover the US and arrive with a lag.',
      'Free API access does not confer redistribution rights. Third-party FRED series, including ICE BofA data, retain their restrictions. The change in methodology grants no commercial rights.',
      'The 0–100 scale belongs to Debt Risk Radar. A score of the same size on the US macro, yen carry or energy dashboard has a different meaning.',
    ],
    useFor: [
      'Identify whether pressure comes mainly from government finances, rates, private credit or market conditions.',
      'Compare long-term fiscal vulnerability in the CBO projections with faster movements in spreads, rates and Treasury figures.',
      'Decide which underlying series and detailed budget reports to examine first.',
    ],
    notFor: [
      'Predicting the date of a sovereign default or rating downgrade.',
      'Replacing analysis of individual countries, duration, currency, maturity or who holds the debt.',
      'Making buy or sell decisions on bonds, ETFs, banks or currencies.',
    ],
    reproducibility: [
      'The code is in a public GitHub repository.',
      'The main institutional sources are free and documented.',
      'FRED requires a free server-side key. Version 2.0 no longer fetches data from Massive and the configured APIs require no paid subscription.',
      'Scheduled collection uses a persistent cache and respects pauses set by data providers. Visits to the public site never trigger data collection.',
      'The JSON includes methodology.version, source_sha, generated_at, valid_until and coverage. See METHODOLOGY.md and API.md in the repository for the full formulas and date tolerances.',
      'Streamlit runs locally behind Apache under a dedicated systemd service. The application port is private.',
    ],
  },
  'euro-macro': {
    eyebrow: '// euro area economy',
    title: 'Measuring economic stress across the euro area',
    description: 'The EU Macro Dashboard compares ECB and Eurostat figures with five years of history, distinguishes leading indicators and combines the readings on a 0–100 scale.',
    question: 'Which indicators suggest that economic conditions in the euro area are deteriorating?',
    quickRead: [
      'The dashboard compares each series with its own performance over the previous five years.',
      'The colour of a tile shows how far a reading has moved from its norm and whether the move signals greater risk.',
      'The headline score gives a broad view. The components show where pressure is building.',
    ],
    sources: [
      ['ECB Data Portal', 'Interest rates, the euro short-term rate (€STR), the composite indicator of systemic stress (CISS), sovereign yields, money, credit and other financial data.', 'Varies by series', 'Varies'],
      ['Eurostat', 'Harmonised consumer prices, industrial production, retail sales, confidence, the Economic Sentiment Indicator and bankruptcies.', 'Monthly to quarterly', 'Varies by release'],
      ['CEPR', 'Dates of euro area recessions for historical comparisons.', 'Occasional', 'Retrospective'],
    ],
    calculation: [
      'Roughly 30 indicators come from free official sources that require no API key.',
      'For each series, a rolling five-year z-score measures the distance from its average in standard deviations. The sign is set so that larger readings mean more stress.',
      'The combined score ranges from 0 to 100. Where data permit, the dashboard reconstructs the series back to 2008.',
      'Leading indicators such as the slope of the yield curve, money supply and employment expectations are shown separately from measures of current activity.',
    ],
    formula: [
      'z = (value - five-year mean) / five-year standard deviation',
      'stress = z with the sign set so that higher values indicate greater risk',
      'overall score = combined available stress readings, limited to 0–100',
    ].join('\n'),
    interpretation: [
      'Below 45. The economy is expanding or showing little stress.',
      '45 to 55. The combined reading is broadly neutral.',
      '55 to 70. Several series are starting to show strain.',
      'Above 70. Economic stress is widespread or intense.',
    ],
    limits: [
      'European data often arrive with a lag, especially figures on economic activity.',
      'Statistical revisions can change the historical picture.',
      'After several years of persistent pressure, a five-year average can make that pressure look normal.',
      'The aggregate can obscure large differences between euro area countries.',
      'A score on this 0–100 scale has no direct statistical equivalent on the US macro, yen carry or energy dashboard.',
    ],
    useFor: [
      'Get a quick reading on euro area economic conditions.',
      'Identify the main source of pressure among credit, rates, activity, sentiment and financial markets.',
      'Consider European conditions alongside US economic data, energy prices and liquidity.',
    ],
    notFor: [
      'Predicting the date of a recession.',
      'Describing the economy of each euro area country.',
      'Replacing ECB and Eurostat releases or national analysis.',
    ],
    reproducibility: [
      'A Python script creates a data snapshot for the static web page.',
      'The main sources need neither API keys nor other credentials.',
      'The dashboard uses the free official Economic Sentiment Indicator (ESI) in place of the proprietary Purchasing Managers’ Index (PMI).',
    ],
  },
  'us-macro': {
    eyebrow: '// US economy',
    title: 'How US Macro Dashboard measures economic stress',
    description: 'The dashboard combines 47 FRED series into a single score. Read how it limits extreme values, calibrates the model and reconstructs earlier readings.',
    question: 'Where do growth, inflation, employment and financial conditions point to rising risk in the US economy?',
    quickRead: [
      'US Macro Dashboard groups 47 series from the Federal Reserve Bank of St. Louis database, FRED, into eight categories of economic stress.',
      'The source score combines a signed z-score, a longer-term shift from an earlier average and recent momentum. It provides no estimate of the probability or timing of a recession.',
      'Each component is limited to the equivalent of five standard deviations in either direction to reduce the influence of a single extreme reading.',
    ],
    sources: [
      ['FRED · Federal Reserve Bank of St. Louis', 'The main source of data on rates, prices, activity, employment and financial conditions.', 'Varies by series', 'Varies'],
      ['NBER', 'US recession dates for calibration and historical comparisons.', 'Occasional', 'Retrospective'],
    ],
    calculation: [
      'The calculation sets the sign of each series so that a positive reading indicates more stress. For series without a stable statistical level, it first calculates the change from the same period a calendar year earlier.',
      'A rolling five-year z-score gets 50% of the weight. The gap from the 2015–2019 average gets 25%, and momentum over three and twelve months gets the remaining 25%, where these components apply.',
      'The calculation limits each component to ±5 z-score equivalents. When the method deliberately omits one component, the remaining weights are rescaled.',
      'Calibration examines the same composite score 3, 6 and 12 months before four recessions dated by the National Bureau of Economic Research (NBER). It penalises crossings of the watch threshold outside recessions.',
      'Each group score and the overall score use weighted averages of valid series. The system rejects incomplete or expired snapshots, non-finite numbers and files whose checksums fail to match.',
      'For the l0g API, the source z-score is converted to a 0–100 scale that preserves the dashboard’s alert thresholds.',
    ],
    formula: [
      'bounded component = clip(component signed for risk, -5, +5)',
      'series score = weighted mean of applicable components (z 50%, drift 25%, momentum 25%)',
      'source z = sum(series score × empirical weight) / sum(empirical weights)',
      'l0g conversion:',
      '0   -> 30',
      '1.5 -> 55',
      '2.5 -> 75',
      'linear interpolation, limited to 0–100',
    ].join('\n'),
    interpretation: [
      'A low score suggests less pressure on the economy. Financial risks can still be present.',
      'Around the alert thresholds, check which groups of indicators are driving the move.',
      'A rapid increase can be more informative than a single high reading.',
    ],
    limits: [
      'Release schedules, revisions and definitions vary across the series in FRED.',
      'The NBER dates recessions after the event. Those dates would have been unavailable at the time.',
      'Calibration uses just four recessions and tests the score against the same sample. Penalising false alarms gives no evidence of performance on a fresh sample.',
      'The reconstruction uses today’s versions of FRED data. It excludes later observation dates but, unlike an ALFRED reconstruction, it does not recreate publication delays or earlier releases before revisions.',
      'A weighted average and limits on extreme readings reduce the influence of any one component. The choice of periods, thresholds and weights remains a modelling assumption.',
      'Markets can react to a shock before monthly economic data capture it.',
      'l0g converts the dashboard’s original score to a 0–100 scale for display.',
      'A shared display scale does not make US risk statistically equivalent to the risks shown by the other indicators.',
      'Version 2 went live on 3 August 2026. The displayed score moved from 41 to 31 because the formula changed. Reading that as a one-day improvement in the economy would be misleading.',
      'The earlier readings remain available. Calculate changes within a single version of the method and stop at the break in the series.',
    ],
    useFor: [
      'Get a quick overview of conditions in the US economy.',
      'Track which groups of indicators are showing signs of stress.',
      'Follow US risk alongside developments in the euro area, the yen carry trade and energy markets, keeping each scale separate.',
    ],
    notFor: [
      'Predicting the next Federal Reserve decision.',
      'Replacing releases from the BLS, BEA, Federal Reserve or NBER.',
      'Generating buy or sell signals.',
    ],
    reproducibility: [
      'The repository tracks versions of the series catalogue, calculation engine, methodology, tests and snapshot specification.',
      'A separate process produces the data files and includes the exact Git revision of the calculator. The public service holds no FRED key.',
      'The manifest records the method version, coverage, source dates and SHA-256 checksums. The server rejects any mismatch.',
    ],
  },
};

const date = new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' });

export const methodologyPagesEn: MethodologyPage[] = methodologyPages.map(original => {
  const page = methods[original.slug];
  if (!page || original.sources.length !== page.sources.length) {
    throw new Error(`Review the English methodology for ${original.slug}`);
  }
  const updatedIso = original.updatedIso ?? (/^\d{4}-\d{2}-\d{2}$/.test(original.updated) ? original.updated : methodologyUpdatedIso);
  return {
    ...original,
    ...page,
    shortLabel: original.slug === 'energie' ? 'Energy' : original.shortLabel,
    updatedIso,
    updated: date.format(new Date(updatedIso)),
    sources: original.sources.map(({ url }, index) => {
      const [name, role, cadence, delay] = page.sources[index];
      return { name, role, cadence, delay, url };
    }),
  };
});
