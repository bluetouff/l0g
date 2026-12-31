import type { GlossaryAtlasEnEntry } from './glossary-atlas-en.ts';

// The slug also identifies the French entry. Each reading link points to its English edition.
export const shortDefinitionsEn: GlossaryAtlasEnEntry[] = [
  {
    slug: 'arbitrage-de-fusion', sigle: 'Merger arbitrage', nom: 'Trading the spread on an announced deal',
    def: 'A strategy that seeks to earn the difference between the purchase price of target shares and the value offered by the bidder. If a cash bid fails, the result depends on the price at which the holder can sell the shares.',
    sectionTitle: 'Private credit & markets', accent: 'var(--color-accent)', atlas: {},
    guide: '/en/guides/calculate-merger-arbitrage-return/',
  },
  {
    slug: 'rendement-annualise', sigle: 'Annualized return', nom: 'Return expressed on a yearly basis',
    def: 'A holding-period return expressed as an equivalent one-year rate. On a 365-day compound basis, raise one plus the holding-period return to the power of 365 divided by the number of days, then subtract one.',
    sectionTitle: 'Private credit & markets', accent: 'var(--color-accent)', atlas: {},
    guide: '/en/guides/calculate-merger-delay-annualized-return/',
  },
  {
    slug: 'frais-d-emprunt-de-titres', sigle: 'Stock borrow fee', nom: 'Fee for borrowing securities',
    def: 'The charge for borrowing securities over time, typically based on a daily fee rate and a collateral value. Payments in lieu of dividends and interest on cash borrowing are separate cash flows.',
    sectionTitle: 'Private credit & markets', accent: 'var(--color-accent)', atlas: {},
    guide: '/en/guides/calculate-net-merger-arbitrage-return/',
  },
  {
    slug: 'vente-a-decouvert', sigle: 'Short selling', nom: 'Selling borrowed shares',
    def: 'Selling borrowed shares creates an obligation to return the same number of shares to the lender. The short seller can buy them back in the market or deliver shares received in a completed stock-for-stock merger.',
    sectionTitle: 'Private credit & markets', accent: 'var(--color-accent)', atlas: {},
    guide: '/en/guides/hedge-stock-for-stock-merger-arbitrage/',
  },
  {
    slug: 'parite-d-echange', sigle: 'Exchange ratio', nom: 'Buyer shares per target share',
    def: 'Number of buyer shares offered in exchange for one eligible target share. With a fixed ratio, the implied stock consideration moves with the buyer’s share price.',
    sectionTitle: 'Private credit & markets', accent: 'var(--color-accent)', atlas: {},
    guide: '/en/guides/calculate-value-of-an-all-stock-takeover-offer/',
  },
  {
    slug: 'autocall', sigle: 'Autocall', nom: 'Automatic early redemption',
    def: 'A feature that ends an investment early when the underlying meets a contractual condition on a specified observation date. Separate terms govern coupon eligibility and repayment if the note reaches maturity.',
    sectionTitle: 'Private credit & markets', accent: 'var(--color-accent)', atlas: {},
    guide: '/en/guides/calculate-autocall-payoff-at-the-protection-barrier/',
  },
  {
    slug: 'h-8', sigle: 'H.8', nom: 'US commercial bank balance sheets',
    def: 'The Federal Reserve’s weekly release on commercial bank assets and liabilities. Outstanding loan balances include amounts drawn on previously approved lines.',
    sectionTitle: 'Banking & balance-sheet management', accent: 'var(--color-topic-blue)', atlas: {},
    guide: '/en/guides/read-us-bank-lending-h8-sloos/',
  },
  {
    slug: 'sloos', sigle: 'SLOOS', nom: 'Senior Loan Officer Opinion Survey',
    def: 'A Federal Reserve survey on bank lending standards, loan terms and demand. Net tightening is the share of banks tightening standards less the share easing them.',
    sectionTitle: 'Banking & balance-sheet management', accent: 'var(--color-topic-blue)', atlas: {},
    guide: '/en/guides/read-us-bank-lending-h8-sloos/',
  },
  {
    slug: 'beta-des-depots', sigle: 'Deposit beta', nom: 'Pass-through to deposit costs',
    def: 'The change in the average rate paid on deposits divided by the change in a benchmark rate over the same period. Including zero-interest accounts changes the deposit base.',
    sectionTitle: 'Banking & balance-sheet management', accent: 'var(--color-topic-blue)', atlas: {},
    guide: '/en/guides/calculate-bank-deposit-beta/',
  },
  {
    "slug": "cpi",
    "sigle": "CPI",
    "nom": "Consumer Price Index",
    "def": "The US Bureau of Labor Statistics tracks prices for a basket of goods and services bought by urban households each month. Markets follow the CPI closely. The Federal Reserve sets its inflation target in terms of the PCE price index.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-cpi-inflation-us/"
  },
  {
    "slug": "ipc",
    "sigle": "IPC",
    "nom": "French consumer price index",
    "def": "France’s counterpart to the US CPI measures changes in the prices households pay for goods and services.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "core-cpi",
    "sigle": "Core CPI",
    "nom": "Consumer prices excluding food and energy",
    "def": "Removing two particularly volatile categories makes it easier to spot persistent inflation.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-cpi-inflation-us/"
  },
  {
    "slug": "supercore",
    "sigle": "Supercore",
    "nom": "Core services excluding housing",
    "def": "A measure of inflation in services outside energy and housing. Wages account for much of the cost of providing these services. The Fed highlighted their persistence in 2022 and 2023.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-cpi-inflation-us/"
  },
  {
    "slug": "oer",
    "sigle": "OER",
    "nom": "Owners’ equivalent rent",
    "def": "An estimate of the rent homeowners would pay to live in their own homes. It accounts for roughly 26% of the US CPI and tends to lag changes in market rents.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-cpi-inflation-us/"
  },
  {
    "slug": "cpi-w",
    "sigle": "CPI-W",
    "nom": "Consumer Price Index for Urban Wage Earners and Clerical Workers",
    "def": "This index covers households representing about 30% of the US population. It determines annual adjustments to Social Security benefits.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-cpi-inflation-us/"
  },
  {
    "slug": "c-cpi-u",
    "sigle": "C-CPI-U",
    "nom": "Chained Consumer Price Index for All Urban Consumers",
    "def": "This version of CPI accounts for consumers switching between categories as relative prices change. It generally rises more slowly than conventional CPI. Preliminary figures undergo quarterly revisions.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-cpi-inflation-us/"
  },
  {
    "slug": "cola",
    "sigle": "COLA",
    "nom": "Cost-of-living adjustment",
    "def": "The annual adjustment to US Social Security benefits based on the CPI-W. It links inflation directly to the income of millions of retirees.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-cpi-inflation-us/"
  },
  {
    "slug": "m1",
    "sigle": "M1",
    "nom": "Narrow money",
    "def": "The Fed’s measure of readily spendable money includes currency, demand deposits and, since May 2020, other liquid deposits such as savings accounts. M1 forms part of M2.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "m2",
    "sigle": "M2",
    "nom": "Broad money",
    "def": "The Fed adds small time deposits and retail money market fund balances to M1. Its H.6 release tracks this stock of money and near-money held outside the banking sector.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-m2-money-supply-risk-on/"
  },
  {
    "slug": "mmf",
    "sigle": "MMF",
    "nom": "Money market fund",
    "def": "A fund that invests in liquid, short-term securities. Retail fund balances count towards US M2. A surge in balances can reflect investors seeking safety.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-money-market-funds/"
  },
  {
    "slug": "velocite",
    "sigle": "Velocity",
    "nom": "Velocity of money",
    "def": "Nominal income divided by the money stock. It measures how often money changes hands. If velocity falls, faster M2 growth may have little impact on inflation or markets.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "ptf",
    "sigle": "TFP",
    "nom": "Total factor productivity",
    "def": "The part of output growth left after accounting for changes in labour and capital inputs. It captures gains from technology and organisation, among other factors. Daron Acemoglu puts the upper bound on AI’s ten-year contribution at roughly 0.5% to 0.66%.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "paradoxe-de-solow",
    "sigle": "Solow paradox",
    "nom": "The productivity puzzle",
    "def": "In 1987 Robert Solow observed that computers were everywhere yet barely visible in productivity statistics. Generative AI has revived the puzzle of why faster individual tasks can take years to lift economy-wide output.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "fabless",
    "sigle": "Fabless",
    "nom": "Chip design without in-house fabrication",
    "def": "A fabless firm designs chips and hires a foundry to manufacture them. It can concentrate on intellectual property and software while the foundry builds and runs the factories.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "rmp",
    "sigle": "RMP",
    "nom": "Reserve management purchases",
    "def": "A central bank buys short-term securities to supply the reserves banks need to settle payments. The Fed sizes purchases to meet reserve demand and steer overnight rates. Quantitative easing targets longer-term financing conditions.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/analysis/sovereign-default-who-pays/"
  },
  {
    "slug": "tail",
    "sigle": "Auction tail",
    "nom": "Yield surprise at a Treasury auction",
    "def": "The auction yield minus the when-issued yield just before bidding closes. A positive tail means investors demanded more yield than expected. Even a fraction of a basis point can draw market attention.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-us-treasuries-market/"
  },
  {
    "slug": "when-issued",
    "sigle": "When-issued trading",
    "nom": "Trading before a security is issued",
    "def": "Treasury securities can change hands for future delivery between announcement and issuance. Traders compare the yield in this market with the auction result to gauge demand.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-us-treasuries-market/"
  },
  {
    "slug": "baseline-budgetaire",
    "sigle": "Budget baseline",
    "nom": "The CBO’s current-law projection",
    "def": "A ten-year benchmark for US revenue, spending and deficits. The Congressional Budget Office assumes expiring laws lapse as scheduled and applies indexation rules to discretionary spending. Actual policy can differ considerably.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-cbo-budget-outlook/"
  },
  {
    "slug": "deficit-primaire",
    "sigle": "Primary deficit",
    "nom": "Government borrowing before interest",
    "def": "The gap when government spending excluding interest exceeds revenue. It separates current fiscal policy from the cost of servicing past borrowing.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-cbo-budget-outlook/"
  },
  {
    "slug": "defaut-souverain",
    "sigle": "Sovereign default",
    "nom": "Failure to honour government debt",
    "def": "A government misses a promised payment or imposes a debt exchange that materially reduces creditors’ claims. Default can affect only one maturity, class of bonds or currency.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/analysis/sovereign-default-who-pays/"
  },
  {
    "slug": "restructuration-souveraine",
    "sigle": "Sovereign restructuring",
    "nom": "Renegotiating government debt",
    "def": "A government changes the terms of its debt before or after a formal default. Creditors may accept lower principal, reduced interest, later repayment or a grace period.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/analysis/sovereign-default-who-pays/"
  },
  {
    "slug": "decote-souveraine",
    "sigle": "Sovereign haircut",
    "nom": "Creditors’ loss in a restructuring",
    "def": "The reduction in value when a creditor exchanges an old claim for a new payment stream. In a repo, a haircut instead sets how much can be borrowed against collateral.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/analysis/sovereign-default-who-pays/"
  },
  {
    "slug": "cac",
    "sigle": "CAC",
    "nom": "Collective action clause",
    "def": "A clause allowing a specified majority of sovereign bondholders to approve a restructuring that binds all affected holders. It limits the ability of a minority to block an agreement.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/analysis/sovereign-default-who-pays/"
  },
  {
    "slug": "vix",
    "sigle": "VIX",
    "nom": "Cboe Volatility Index",
    "def": "The annualised volatility implied by S&P 500 options over the next 30 days. Its long-run average is around 19 to 20. Readings below 15 often suggest calm and readings above 30 stress.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-vix-move-volatility/"
  },
  {
    "slug": "vvix",
    "sigle": "VVIX",
    "nom": "Volatility of the VIX",
    "def": "Cboe uses VIX options to measure how much the VIX itself might move. A high VVIX alongside a low VIX can signal demand for protection against a sudden reversal.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-vix-move-volatility/"
  },
  {
    "slug": "demande-privee-interieure",
    "sigle": "Private domestic demand",
    "nom": "Real final sales to private domestic purchasers",
    "def": "The US Bureau of Economic Analysis adds inflation-adjusted consumer spending and private fixed investment. Stripping out inventories, government spending and net exports helps isolate domestic private demand.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/analysis/us-gdp-private-demand-q2-2026/"
  },
  {
    "slug": "involution",
    "sigle": "Involution",
    "nom": "Destructive competition in China",
    "def": "The Chinese term neijuan describes a market in which excess capacity forces producers to keep cutting prices. Margins shrink, but factories stay open and the surplus can flow into exports. Beijing made curbing this cycle a priority in 2025.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "lgfv",
    "sigle": "LGFV",
    "nom": "Local government financing vehicle",
    "def": "A company that borrows on behalf of a Chinese local authority, often against public land. Falling land sales have weakened its ability to repay. Estimates of total debt vary from 14.8 trillion to 58 trillion yuan depending on coverage.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "trois-lignes-rouges",
    "sigle": "Three red lines",
    "nom": "China’s property developer borrowing limits",
    "def": "In 2020 Beijing tied developers’ access to borrowing to three ratios covering liabilities relative to assets, net debt relative to equity and cash relative to short-term debt. The restrictions helped trigger a wave of defaults.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "bce",
    "sigle": "ECB",
    "nom": "European Central Bank",
    "def": "The central bank responsible for monetary policy in the euro area. It sets policy rates to maintain price stability.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-ecb-balance-sheet-target2/"
  },
  {
    "slug": "psp",
    "sigle": "PSP",
    "nom": "Payment service provider",
    "def": "A regulated provider such as a bank, payment institution or electronic money institution. Under the digital euro proposal, providers would verify customers’ identities, manage accounts and interfaces, distribute digital euros and handle support.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "eurosysteme",
    "sigle": "Eurosystem",
    "nom": "The ECB and euro area national central banks",
    "def": "Together they implement monetary policy and hold securities bought under the asset purchase programmes. The Eurosystem publishes a consolidated financial statement each week.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-ecb-balance-sheet-target2/"
  },
  {
    "slug": "cle-de-capital",
    "sigle": "Capital key",
    "nom": "National shares in ECB capital",
    "def": "Population and GDP determine each national central bank’s share. The key helps allocate asset purchases, income and risks within the Eurosystem.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-ecb-balance-sheet-target2/"
  },
  {
    "slug": "target2",
    "sigle": "TARGET2",
    "nom": "Euro area wholesale payments and settlement",
    "def": "The Eurosystem settles large payments individually in real time. Cross-border flows accumulate as national central banks’ claims on or liabilities to the ECB. The Bundesbank’s claim has exceeded €1 trillion.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-ecb-balance-sheet-target2/"
  },
  {
    "slug": "app",
    "sigle": "APP",
    "nom": "Asset Purchase Programme",
    "def": "The Eurosystem’s main pre-pandemic quantitative easing programme began in 2014 and 2015. Since 2023 the portfolio has been shrinking as securities mature without reinvestment.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-ecb-balance-sheet-target2/"
  },
  {
    "slug": "pspp",
    "sigle": "PSPP",
    "nom": "Public Sector Purchase Programme",
    "def": "Under this part of the APP, the ECB and national central banks bought public debt in the secondary market. The capital key guided purchases. Individual governments remained responsible for their own bonds.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/analysis/sovereign-default-who-pays/"
  },
  {
    "slug": "pepp",
    "sigle": "PEPP",
    "nom": "Pandemic Emergency Purchase Programme",
    "def": "The ECB launched this programme in March 2020 with considerable flexibility to shift purchases between countries. Reinvestment ended in late 2024, allowing the portfolio to run down.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-ecb-balance-sheet-target2/"
  },
  {
    "slug": "estr",
    "sigle": "€STR",
    "nom": "Euro short-term rate",
    "def": "The ECB calculates this overnight benchmark from actual unsecured money market transactions. It tends to stay close to the deposit facility rate when banks have ample excess liquidity.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-ecb-balance-sheet-target2/"
  },
  {
    "slug": "effets-de-second-tour",
    "sigle": "Second-round effects",
    "nom": "How an initial price shock spreads",
    "def": "A jump in energy prices can feed into wages and domestic prices, prolonging inflation. Central banks may tighten policy after an imported supply shock to limit this spillover.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "smp",
    "sigle": "SMP",
    "nom": "Securities Markets Programme",
    "def": "The ECB began buying sovereign bonds under this programme in 2010 and stepped in again as Italian and Spanish spreads rose in summer 2011. It absorbed the liquidity it created. Later interventions used different safeguards.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "ngeu",
    "sigle": "NGEU",
    "nom": "NextGenerationEU",
    "def": "The EU’s post-pandemic recovery plan provided for up to €806.9 billion of common borrowing at current prices. The EU budget is scheduled to repay the grant portion between 2028 and 2058.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-european-sovereign-debt/"
  },
  {
    "slug": "safe",
    "sigle": "SAFE",
    "nom": "Security Action for Europe",
    "def": "A €150 billion EU loan programme approved in May 2025. The European Commission borrows on the market and lends the proceeds to member states for joint defence procurement.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "siu",
    "sigle": "SIU",
    "nom": "Savings and Investments Union",
    "def": "The European Commission’s strategy of 19 March 2025 aims to channel more household savings into investment. It builds on the capital markets union through reforms to pensions, savings accounts, securitisation and supervision.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "umc",
    "sigle": "CMU",
    "nom": "Capital Markets Union",
    "def": "An EU initiative launched in 2015 to make it easier for businesses to raise capital across borders and rely less heavily on bank loans. In 2025 the project became part of the Savings and Investments Union.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "ressources-propres",
    "sigle": "Own resources",
    "nom": "EU budget revenue",
    "def": "Customs duties, a share of VAT and national contributions based on gross national income fund the EU budget. New revenue streams to service common borrowing require unanimous agreement.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "cfp",
    "sigle": "MFF",
    "nom": "Multiannual financial framework",
    "def": "EU governments negotiate a seven-year budget framework by unanimous agreement. The proposal for 2028 to 2034 totals nearly €2 trillion at current prices, including €168 billion for NextGenerationEU debt service.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "rtgs",
    "sigle": "RTGS",
    "nom": "Real-time gross settlement",
    "def": "Each large payment settles immediately and individually in central bank money. Examples include TARGET in the euro area and BOK-Wire+ in South Korea.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-ecb-balance-sheet-target2/"
  },
  {
    "slug": "unicite-de-la-monnaie",
    "sigle": "Singleness of money",
    "nom": "One euro across different forms of money",
    "def": "A euro in a bank account exchanges at face value for a euro in cash. Central bank money anchors that equivalence. Maintaining it is a key challenge for tokenised deposits.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "intervention-de-change",
    "sigle": "FX intervention",
    "nom": "Official purchases or sales of currencies",
    "def": "Authorities trade currencies to influence exchange rates. In Japan the finance ministry decides and the Bank of Japan executes. Intervention can interrupt speculation more easily than it can reverse a trend driven by interest rate differences.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-dollar-dxy-cross-currency-basis/"
  },
  {
    "slug": "ycc",
    "sigle": "YCC",
    "nom": "Yield curve control",
    "def": "A central bank announces a target or range for the yield on bonds of a given maturity and trades to keep yields near it. Japan used this approach from 2016 to 2024.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/analysis/sovereign-default-who-pays/"
  },
  {
    "slug": "gpif",
    "sigle": "GPIF",
    "nom": "Government Pension Investment Fund",
    "def": "Japan’s public pension fund is one of the world’s largest institutional investors. Its allocation decisions affect demand for both domestic and foreign securities.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "honebuto",
    "sigle": "Honebuto",
    "nom": "Japan’s annual economic and fiscal policy guidelines",
    "def": "The Japanese cabinet sets out its economic priorities and the broad direction of the next budget in these annual guidelines.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "repression-financiere",
    "sigle": "Financial repression",
    "nom": "Channelling savings to the government",
    "def": "Authorities use measures such as interest rate controls or investment requirements to secure cheap domestic funding. Savers may earn less than inflation.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "fmi",
    "sigle": "IMF",
    "nom": "International Monetary Fund",
    "def": "A multilateral institution that monitors the international monetary system and lends to countries struggling to meet their external payment obligations.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "dts-fmi",
    "sigle": "SDR",
    "nom": "Special drawing right",
    "def": "An international reserve asset and the IMF’s unit of account. Its value reflects a basket of major currencies.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "quote-part-fmi",
    "sigle": "IMF quota",
    "nom": "A member country’s financial stake",
    "def": "Each member’s contribution, expressed in SDRs, helps determine voting power, SDR allocations and borrowing limits. Borrowing beyond normal limits triggers the IMF’s exceptional access process.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "gra",
    "sigle": "GRA",
    "nom": "General Resources Account",
    "def": "The IMF makes its ordinary, non-concessional loans through this account. Interest charges and, in some cases, surcharges apply.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "surcommissions-fmi",
    "sigle": "IMF surcharges",
    "nom": "Additional borrowing charges",
    "def": "The IMF charges extra on large outstanding loans or when borrowing stays high for a long time. It revised the thresholds and charges in 2024.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "bis",
    "sigle": "BIS",
    "nom": "Bank for International Settlements",
    "def": "Based in Basel, the BIS provides banking services to central banks, fosters cooperation and publishes international banking and financial statistics.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "adb",
    "sigle": "ADB",
    "nom": "Asian Development Bank",
    "def": "A multilateral development bank based in Manila. Its economic outlook and regional statistics cover developing economies across Asia and the Pacific.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "oati",
    "sigle": "OATi",
    "nom": "French inflation-linked government bond",
    "def": "The principal adjusts with French consumer prices excluding tobacco. Interest payments reflect the adjusted principal.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/analysis/what-frances-livret-a-really-finances/"
  },
  {
    "slug": "livret-a",
    "sigle": "Livret A",
    "nom": "French regulated savings account",
    "def": "A liquid, tax-exempt bank deposit backed by the French state. The government sets its interest rate under a regulated framework.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/analysis/what-frances-livret-a-really-finances/"
  },
  {
    "slug": "fonds-d-epargne",
    "sigle": "Fonds d’épargne",
    "nom": "France’s public savings fund",
    "def": "The Caisse des Dépôts manages a pool of regulated savings deposits to finance long-term projects including social housing.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/analysis/what-frances-livret-a-really-finances/"
  },
  {
    "slug": "centralisation",
    "sigle": "Centralisation",
    "nom": "Pooling regulated savings in France",
    "def": "Banks transfer part of the deposits in Livret A, LDDS and LEP accounts to the Fonds d’épargne. They retain the rest under rules governing its use.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/analysis/what-frances-livret-a-really-finances/"
  },
  {
    "slug": "gilt",
    "sigle": "Gilt",
    "nom": "UK government bond",
    "def": "The UK government issues gilts to borrow money. Their yields influence financing costs and the value of pension funds’ long-term liabilities.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-european-sovereign-debt/"
  },
  {
    "slug": "bund",
    "sigle": "Bund",
    "nom": "German federal bond",
    "def": "A benchmark for euro area borrowing costs. The gap between another government’s yield and the Bund yield at the same maturity is its spread over Germany.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-european-sovereign-debt/"
  },
  {
    "slug": "btp",
    "sigle": "BTP",
    "nom": "Buono del Tesoro Poliennale",
    "def": "A medium or long-term Italian government bond. Investors often track the yield difference between BTPs and German Bunds.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-european-sovereign-debt/"
  },
  {
    "slug": "risque-de-redenomination",
    "sigle": "Redenomination risk",
    "nom": "The risk of repayment in a different currency",
    "def": "A country leaving a currency union could convert debts into a new domestic currency. Creditors would lose purchasing power if that currency depreciated.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-european-sovereign-debt/"
  },
  {
    "slug": "frein-a-la-dette",
    "sigle": "Debt brake",
    "nom": "Germany’s Schuldenbremse",
    "def": "Germany’s constitutional borrowing rule generally limits the federal structural deficit to 0.35% of GDP. A March 2025 reform introduced exemptions for certain spending and a €500 billion infrastructure fund.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-european-sovereign-debt/"
  },
  {
    "slug": "insee",
    "sigle": "INSEE",
    "nom": "French National Institute of Statistics and Economic Studies",
    "def": "France’s official producer of economic and demographic statistics, including consumer prices, national accounts and population data.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "eia",
    "sigle": "EIA",
    "nom": "US Energy Information Administration",
    "def": "The statistical agency of the US Department of Energy publishes data on production, consumption, stocks and prices in energy markets.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "iea",
    "sigle": "IEA",
    "nom": "International Energy Agency",
    "def": "Based in Paris, the agency analyses energy markets, publishes projections and coordinates emergency oil stock releases among members.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "regle-des-90-jours",
    "sigle": "90-day rule",
    "nom": "IEA emergency oil stocks",
    "def": "IEA members must hold emergency stocks equivalent to at least 90 days of net oil imports. A net exporter can satisfy this rule even with a small strategic reserve.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "fomc",
    "sigle": "FOMC",
    "nom": "Federal Open Market Committee",
    "def": "The Federal Reserve committee that sets the target range for overnight federal funds rates and decides on monetary policy operations.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-dot-plot-sep/"
  },
  {
    "slug": "sep",
    "sigle": "SEP",
    "nom": "Summary of Economic Projections",
    "def": "A quarterly collection of Fed policymakers’ individual projections for growth, unemployment, inflation and the appropriate path of interest rates.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-dot-plot-sep/"
  },
  {
    "slug": "dot-plot",
    "sigle": "Dot plot",
    "nom": "Fed policymakers’ rate projections",
    "def": "Each dot in the Fed’s projections represents one participant’s view of the appropriate policy rate at a particular horizon. The committee makes its decisions separately.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-dot-plot-sep/"
  },
  {
    "slug": "tendance-centrale",
    "sigle": "Central tendency",
    "nom": "The middle range of Fed projections",
    "def": "The Fed removes the three highest and three lowest projections for a variable. The remaining range shows how closely most policymakers’ views cluster.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-dot-plot-sep/"
  },
  {
    "slug": "ffr",
    "sigle": "FFR",
    "nom": "Federal funds rate",
    "def": "The overnight rate on unsecured loans of reserve balances in the US. The FOMC sets a target range, and actual transactions determine the effective rate.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "nfp",
    "sigle": "NFP",
    "nom": "Nonfarm payrolls",
    "def": "The monthly change in US payroll jobs outside farming, estimated from the Bureau of Labor Statistics survey of employers. Subsequent reports revise the initial estimate.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-us-employment-report-nfp/"
  },
  {
    "slug": "u6",
    "sigle": "U-6",
    "nom": "Broad measure of labour underutilisation",
    "def": "The US measure includes unemployed people, those marginally attached to the labour force and people working part-time because they cannot find enough hours.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-us-employment-report-nfp/"
  },
  {
    "slug": "taux-de-participation",
    "sigle": "Participation rate",
    "nom": "Labour force participation rate",
    "def": "The share of the working-age population in work or actively seeking it. A drop in participation can lower the unemployment rate even if hiring stalls.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-us-employment-report-nfp/"
  },
  {
    "slug": "modele-birth-death",
    "sigle": "Birth-death model",
    "nom": "Estimating employment at new and closing firms",
    "def": "US employment statisticians estimate the net contribution of businesses opening and closing before those changes appear fully in the payroll survey.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-us-employment-report-nfp/"
  },
  {
    "slug": "revision-de-reference",
    "sigle": "Benchmark revision",
    "nom": "Annual payroll adjustment",
    "def": "The Bureau of Labor Statistics aligns payroll survey estimates with more complete employment records, principally from unemployment insurance filings.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-us-employment-report-nfp/"
  },
  {
    "slug": "jolts",
    "sigle": "JOLTS",
    "nom": "Job Openings and Labor Turnover Survey",
    "def": "A monthly US survey of vacancies, hires, quits, layoffs and other separations. It shows the flows behind changes in total employment.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-jolts-report/"
  },
  {
    "slug": "taux-de-demission",
    "sigle": "Quits rate",
    "nom": "Voluntary departures as a share of employment",
    "def": "The JOLTS quits rate often rises when workers feel confident they can find a better job.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-jolts-report/"
  },
  {
    "slug": "ratio-postes-vacants-chomeurs",
    "sigle": "Vacancies per jobseeker",
    "nom": "Job openings per unemployed person",
    "def": "Divide the number of job vacancies by the number of unemployed people. A high ratio suggests employers are competing for a relatively small pool of available workers.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-jolts-report/"
  },
  {
    "slug": "courbe-de-beveridge",
    "sigle": "Beveridge curve",
    "nom": "Job vacancies and unemployment",
    "def": "Vacancy rates usually rise as unemployment falls. A shift in the curve can indicate a change in how efficiently employers and jobseekers find one another.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-jolts-report/"
  },
  {
    "slug": "h-4-1",
    "sigle": "H.4.1",
    "nom": "Factors Affecting Reserve Balances",
    "def": "The Fed’s weekly balance sheet release details securities holdings, lending, bank reserves and other factors affecting the supply of reserves.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "reserves-bancaires",
    "sigle": "Bank reserves",
    "nom": "Deposits at Federal Reserve Banks",
    "def": "Banks use balances held at the Fed to settle payments with one another and meet liquidity needs. The Fed pays interest on eligible balances.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-h41-fed-balance-sheet/"
  },
  {
    "slug": "qt",
    "sigle": "QT",
    "nom": "Quantitative tightening",
    "def": "A central bank shrinks its securities portfolio by allowing holdings to mature without full reinvestment or by selling assets.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "liquidite-nette",
    "sigle": "Net liquidity",
    "nom": "A market proxy for available liquidity",
    "def": "Traders subtract the Treasury’s cash balance and the Fed’s overnight reverse repo balances from total Fed assets. The result is a rough indicator of liquidity conditions.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-net-liquidity-tga-rrp/"
  },
  {
    "slug": "rrp",
    "sigle": "ON RRP",
    "nom": "Overnight reverse repurchase facility",
    "def": "Eligible counterparties place cash overnight with the Fed against securities. The offered rate helps put a floor under short-term money market rates.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "dts",
    "sigle": "DTS",
    "nom": "Daily Treasury Statement",
    "def": "The US Treasury’s daily account of federal cash receipts, payments and financing activity. It shows how the government’s cash balance changes.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "velocite-du-collateral",
    "sigle": "Collateral velocity",
    "nom": "How often collateral is reused",
    "def": "Total collateral received by intermediaries divided by the original collateral supplied. Manmohan Singh of the IMF developed the measure to track reuse across transactions.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "slar",
    "sigle": "SLAR",
    "nom": "Short-term liquid assets ratio",
    "def": "Fed researchers divide cash and equivalents, US Treasury bills and US repos of up to 90 days, and US short-term investment vehicles by a fund’s net assets. This research measure uses Form N-PORT filings.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "stiv",
    "sigle": "STIV",
    "nom": "Short-term investment vehicle",
    "def": "A Form N-PORT category covering money market funds, liquidity pools and similar vehicles. Investors must convert their holdings into bank money before spending it.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "t-bill",
    "sigle": "T-bill",
    "nom": "US Treasury bill",
    "def": "US government debt maturing in one year or less. Investors generally buy bills at a discount and receive their face value at maturity.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/map-genius-act-stablecoin-regulators/"
  },
  {
    "slug": "2a-7",
    "sigle": "Rule 2a-7",
    "nom": "US money market fund requirements",
    "def": "The SEC sets credit quality, diversification and liquidity requirements, including a 60-day weighted average maturity limit. The 2023 reforms raised daily and weekly liquid asset thresholds to 25% and 50% respectively for funds subject to both.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-money-market-funds/"
  },
  {
    "slug": "fonds-prime",
    "sigle": "Prime fund",
    "nom": "Prime money market fund",
    "def": "A money market fund that can hold short-term private debt such as commercial paper. Exposure to corporate and bank funding markets mattered during the runs of 2008 and 2020.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-money-market-funds/"
  },
  {
    "slug": "billet-de-tresorerie",
    "sigle": "Commercial paper",
    "nom": "Short-term corporate borrowing",
    "def": "A company or bank issues short-term debt to finance day-to-day needs. An issuer that depends on rolling it over is vulnerable when buyers withdraw.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-money-market-funds/"
  },
  {
    "slug": "break-the-buck",
    "sigle": "Breaking the buck",
    "nom": "A stable-value fund falls below $1",
    "def": "A money market fund fails to maintain its $1 share price. In 2008 the Reserve Primary Fund marked its shares down to $0.97.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-money-market-funds/"
  },
  {
    "slug": "srf",
    "sigle": "SRF",
    "nom": "Standing Repo Facility",
    "def": "Eligible institutions can borrow cash from the Fed against Treasury and agency securities. The facility helps limit spikes in overnight rates.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "iorb",
    "sigle": "IORB",
    "nom": "Interest on reserve balances",
    "def": "The rate the Fed pays eligible banks on balances held at Federal Reserve Banks. It helps steer overnight lending rates.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "effr",
    "sigle": "EFFR",
    "nom": "Effective federal funds rate",
    "def": "The volume-weighted median rate on reported overnight federal funds trades. It shows where the market traded relative to the Fed’s target range.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "embi",
    "sigle": "EMBI",
    "nom": "Emerging Markets Bond Index",
    "def": "J.P. Morgan’s benchmark for emerging market government debt. The spread over US Treasuries measures the extra yield investors demand.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "peche-originel",
    "sigle": "Original sin",
    "nom": "Dependence on foreign currency borrowing",
    "def": "Countries that struggle to borrow abroad in their own currency face a heavier domestic debt burden when their currency depreciates.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "cofer",
    "sigle": "COFER",
    "nom": "Currency Composition of Official Foreign Exchange Reserves",
    "def": "The IMF’s quarterly database tracks the shares of different currencies in official foreign exchange reserves. Exchange rates can move those shares even without a single trade.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "dedollarisation",
    "sigle": "De-dollarisation",
    "nom": "Reducing reliance on the dollar",
    "def": "A gradual shift towards other currencies for reserves, trade invoicing, payments or borrowing. The pace varies across these uses.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "effet-de-valorisation",
    "sigle": "Valuation effect",
    "nom": "Changes in value without a transaction",
    "def": "Prices and exchange rates can change a portfolio’s reported value even if the owner buys or sells nothing.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "position-exterieure-nette",
    "sigle": "NIIP",
    "nom": "Net international investment position",
    "def": "A country’s financial assets abroad minus foreign investors’ claims on its residents. Cross-border flows and valuation changes both move the balance.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "privilege-exorbitant",
    "sigle": "Exorbitant privilege",
    "nom": "Advantages of issuing a reserve currency",
    "def": "The United States can borrow internationally in dollars and has often earned higher returns on its foreign assets than it pays on its liabilities.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "debasement-trade",
    "sigle": "Debasement trade",
    "nom": "Investing against currency depreciation",
    "def": "Investors buy assets such as gold when they expect money or government debt to lose purchasing power.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "immunite-souveraine",
    "sigle": "Sovereign immunity",
    "nom": "Legal protection for state property",
    "def": "International law restricts when courts in one country can exercise jurisdiction over another state or seize its assets. The rules depend on the asset and its use.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "tic",
    "sigle": "TIC",
    "nom": "Treasury International Capital",
    "def": "A US Treasury reporting system tracking cross-border securities holdings and financial flows. The location of a custodian can obscure the ultimate investor.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-tic-data-us-debt/"
  },
  {
    "slug": "hs",
    "sigle": "HS code",
    "nom": "Harmonized System",
    "def": "The World Customs Organization’s international classification of goods. The first six digits identify product categories used in customs and trade statistics.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/analysis/eu-aluminium-scrap-export-restrictions-recycling/"
  },
  {
    "slug": "mfh",
    "sigle": "MFH",
    "nom": "Major Foreign Holders of Treasury Securities",
    "def": "The Treasury’s monthly table ranks foreign holdings of US government securities by country of record. A country can appear prominently because it hosts custodians.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-tic-data-us-debt/"
  },
  {
    "slug": "biais-de-conservation",
    "sigle": "Custodial bias",
    "nom": "When custody obscures ownership",
    "def": "A security may be attributed to the country where an intermediary holds it rather than where the final investor lives. This complicates comparisons of international holdings.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-tic-data-us-debt/"
  },
  {
    "slug": "eurodollar",
    "sigle": "Eurodollar",
    "nom": "US dollar funding outside the United States",
    "def": "A dollar deposit or loan booked outside the US banking system. The name dates from the offshore dollar market’s early development in Europe.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "cip",
    "sigle": "CIP",
    "nom": "Covered interest parity",
    "def": "Once an investor locks in a forward exchange rate, borrowing in one currency and swapping into another should cost the same as borrowing the second currency directly.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-dollar-dxy-cross-currency-basis/"
  },
  {
    "slug": "cross-currency-basis",
    "sigle": "Cross-currency basis",
    "nom": "The extra cost of funding through a swap",
    "def": "The spread needed to reconcile actual swap pricing with covered interest parity. A large basis can indicate strong demand for funding in one currency or limited dealer capacity.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-dollar-dxy-cross-currency-basis/"
  },
  {
    "slug": "dxy",
    "sigle": "DXY",
    "nom": "US Dollar Index",
    "def": "The dollar’s value against six currencies. The euro accounts for about 58% of the basket. The index starts at 100 in 1973.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-dollar-dxy-cross-currency-basis/"
  },
  {
    "slug": "ligne-de-swap",
    "sigle": "Swap line",
    "nom": "Central bank liquidity swap",
    "def": "The Fed supplies dollars to a foreign central bank in exchange for its currency. That central bank then lends the dollars to institutions in its own jurisdiction.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-dollar-dxy-cross-currency-basis/"
  },
  {
    "slug": "swap-de-change",
    "sigle": "FX swap",
    "nom": "Foreign exchange swap",
    "def": "Two parties exchange currencies at the spot rate and agree to reverse the exchange on a future date at a rate set today.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "pce",
    "sigle": "PCE",
    "nom": "Personal consumption expenditures price index",
    "def": "The US Bureau of Economic Analysis measures prices for goods and services bought by or on behalf of households. The Fed defines its 2% inflation goal using this index.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-pce-inflation-fed/"
  },
  {
    "slug": "core-pce",
    "sigle": "Core PCE",
    "nom": "PCE inflation excluding food and energy",
    "def": "A measure of underlying price pressure closely watched by the Fed. Its 2% target applies to the full PCE index.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-pce-inflation-fed/"
  },
  {
    "slug": "trimmed-mean-pce",
    "sigle": "Trimmed mean PCE",
    "nom": "Dallas Fed measure of underlying inflation",
    "def": "Each month the Dallas Fed removes the most extreme price changes at both ends of the distribution before averaging the rest.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-pce-inflation-fed/"
  },
  {
    "slug": "pce-market-based",
    "sigle": "Market-based PCE",
    "nom": "Consumer prices based on market transactions",
    "def": "This subset of the PCE index leaves out most categories whose prices have to be estimated indirectly.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/guides/read-pce-inflation-fed/"
  },
  {
    "slug": "btfp",
    "sigle": "BTFP",
    "nom": "Bank Term Funding Program",
    "def": "The Fed introduced this emergency facility on 12 March 2023. Banks could borrow against eligible securities valued at par. New lending ended on 11 March 2024.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "guichet-de-l-escompte",
    "sigle": "Discount window",
    "nom": "Direct lending from the Federal Reserve",
    "def": "Banks can borrow from a Federal Reserve Bank against eligible collateral to cover liquidity needs.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "pertes-latentes",
    "sigle": "Unrealised losses",
    "nom": "Losses on assets still held",
    "def": "A fall in a security’s market value can leave it worth less than its book value. Selling to meet withdrawals can force a bank to recognise that loss.",
    "sectionTitle": "Macro & central banks",
    "accent": "var(--color-signal)",
    "atlas": {}
  },
  {
    "slug": "trade-finance",
    "sigle": "Trade finance",
    "nom": "Funding trade between buyers and sellers",
    "def": "Loans, bank commitments and guarantees bridge the time between ordering, shipping and paying for goods. They can also shift payment risk from a trading partner to a bank.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {},
    "guide": "/en/analysis/banking-on-oil-1-cargo-trade-finance/"
  },
  {
    "slug": "connaissement",
    "sigle": "Bill of lading",
    "nom": "Shipping document",
    "def": "A carrier acknowledges receipt of goods and records the terms of carriage. Depending on its form, the document can also control who may take delivery.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {},
    "guide": "/en/analysis/banking-on-oil-1-cargo-trade-finance/"
  },
  {
    "slug": "mro",
    "sigle": "MRO",
    "nom": "Maintenance, repair and overhaul",
    "def": "Work that keeps aircraft, engines and components in service or restores them to working order. Turnaround time includes waiting for a slot and for parts.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {},
    "guide": "/en/analysis/aircraft-engine-shortage-maintenance-leasing/"
  },
  {
    "slug": "gmv",
    "sigle": "GMV",
    "nom": "Gross merchandise volume",
    "def": "The value of transactions processed through a marketplace. A platform generally retains only part of that amount as revenue.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {},
    "guide": "/en/analysis/the-golden-age-of-buy-now-pay-later/"
  },
  {
    "slug": "dpe",
    "sigle": "DPE",
    "nom": "France’s energy performance certificate",
    "def": "French homes receive a rating from A to G based on energy use and greenhouse gas emissions. The rating can affect rental eligibility and renovation costs.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {},
    "guide": "/en/analysis/energy-rating-enters-bank-balance-sheet/"
  },
  {
    "slug": "message-d-ordre",
    "sigle": "Order message",
    "nom": "Electronic trading instruction",
    "def": "A message to a trading venue can submit, amend or cancel an order. Message counts therefore tell a different story from trade counts.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {},
    "guide": "/en/analysis/jpmorgan-market-beyond-screen-order-surveillance/"
  },
  {
    "slug": "spoofing",
    "sigle": "Spoofing",
    "nom": "Orders placed with intent to cancel",
    "def": "A trader enters bids or offers intending to cancel them before execution to create a misleading impression of supply or demand. Intent matters when assessing a cancellation.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {},
    "guide": "/en/analysis/jpmorgan-market-beyond-screen-order-surveillance/"
  },
  {
    "slug": "acces-sponsorise",
    "sigle": "Sponsored access",
    "nom": "Trading under a member’s market identity",
    "def": "A customer trades on a venue using a member firm’s credentials. Responsibility for pre-trade checks, clearing and surveillance depends on the rules and contract.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {},
    "guide": "/en/analysis/jpmorgan-market-surveillance-black-box/"
  },
  {
    "slug": "surveillance-des-marches",
    "sigle": "Market surveillance",
    "nom": "Monitoring trading activity",
    "def": "Surveillance teams reconstruct the sequence of orders, amendments, cancellations and trades to identify suspicious behaviour and investigate alerts.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {},
    "guide": "/en/analysis/jpmorgan-market-surveillance-black-box/"
  },
  {
    "slug": "verrouillage-de-la-clientele",
    "sigle": "Customer foreclosure",
    "nom": "Restricting rivals’ access to buyers",
    "def": "A vertically integrated firm can steer purchases to its own suppliers, depriving rival suppliers of customers. Competition authorities examine alternative outlets, costs and the effect on buyers.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {},
    "guide": "/en/analysis/banking-on-oil-5-vitol-refineries-terminals-engen/"
  },
  {
    "slug": "ltv",
    "sigle": "LTV",
    "nom": "Loan-to-value ratio",
    "def": "The outstanding loan divided by the current value of the collateral. A fall in collateral value raises the ratio even when the borrower takes on no additional debt.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {},
    "guide": "/en/analysis/when-gold-rises-so-does-debt/"
  },
  {
    "slug": "ligne-de-souscription",
    "sigle": "Subscription line",
    "nom": "Borrowing against investor commitments",
    "def": "A fund takes out a short-term loan backed by capital investors have promised but have yet to pay in. Delaying capital calls can lift the reported internal rate of return.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "dpi",
    "sigle": "DPI",
    "nom": "Distributions to paid-in capital",
    "def": "Cash and other distributions returned to investors divided by the capital they have paid into the fund. It measures how much investors have actually received.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "naic",
    "sigle": "NAIC",
    "nom": "National Association of Insurance Commissioners",
    "def": "The body through which US state insurance regulators coordinate supervision, develop model rules and share reporting standards.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "lp",
    "sigle": "LP",
    "nom": "Limited partner",
    "def": "An investor such as a pension fund or insurer that commits capital to a private fund. The general partner manages the investments and calls that capital as needed.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "per",
    "sigle": "P/E",
    "nom": "Price-to-earnings ratio",
    "def": "A share price divided by earnings per share. Compare multiples on the same basis, using either reported earnings or forecasts for the same period.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "derating",
    "sigle": "De-rating",
    "nom": "A fall in the valuation multiple",
    "def": "Investors become willing to pay less for each unit of earnings. A stock can therefore fall even as the business earns more.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "sox",
    "sigle": "SOX",
    "nom": "Philadelphia Semiconductor Index",
    "def": "An equity index tracking roughly thirty companies involved in designing, making or selling semiconductors and related equipment.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "cape",
    "sigle": "CAPE",
    "nom": "Cyclically adjusted price-to-earnings ratio",
    "def": "Robert Shiller’s valuation measure divides the inflation-adjusted price of a market index by ten years of average real earnings to smooth the business cycle.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "carry-trade",
    "sigle": "Carry trade",
    "nom": "Investing with borrowed money",
    "def": "An investor borrows in a low-yielding currency to buy a higher-yielding asset. A strengthening funding currency can wipe out the interest advantage.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {},
    "guide": "/en/guides/read-the-carry-trade/"
  },
  {
    "slug": "devise-de-financement",
    "sigle": "Funding currency",
    "nom": "Currency borrowed to finance a trade",
    "def": "Investors often borrow in a currency with low interest rates. Closing positions can require buying it back, reinforcing a rise in its exchange rate.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {},
    "guide": "/en/guides/read-the-carry-trade/"
  },
  {
    "slug": "lme-metals",
    "sigle": "LME metals",
    "nom": "London Metal Exchange contracts",
    "def": "The exchange’s industrial metal contracts provide price benchmarks for producers, merchants and buyers. Delivery dates and warehouse stocks can affect the spread between contracts.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "icsg",
    "sigle": "ICSG",
    "nom": "International Copper Study Group",
    "def": "An intergovernmental organisation that tracks copper mining, refining, consumption and the global supply balance.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "sx-ew",
    "sigle": "SX-EW",
    "nom": "Solvent extraction and electrowinning",
    "def": "A process that recovers copper from a solution and deposits the metal on cathodes using electricity. It bypasses conventional concentrate smelting.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "lbma",
    "sigle": "LBMA",
    "nom": "London Bullion Market Association",
    "def": "A trade association that sets standards for the London over-the-counter bullion market, including the Good Delivery requirements for bars.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {},
    "guide": "/en/guides/read-gold-market/"
  },
  {
    "slug": "comex",
    "sigle": "COMEX",
    "nom": "Commodity Exchange",
    "def": "The New York futures market for metals including gold, silver and copper. Contract rules determine which grades and delivery locations qualify.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {},
    "guide": "/en/guides/read-gold-market/"
  },
  {
    "slug": "london-metal-exchange",
    "sigle": "London Metal Exchange",
    "nom": "Base metal price benchmarks",
    "def": "The London exchange brings together trading, hedging and physical delivery through approved warehouses. Its prices serve as international references for base metals.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {},
    "guide": "/en/guides/read-copper-market/"
  },
  {
    "slug": "dr-copper",
    "sigle": "Dr Copper",
    "nom": "Copper as an economic indicator",
    "def": "Copper’s use across construction, manufacturing and electrical infrastructure makes its price a popular gauge of activity. Supply disruptions can complicate that reading.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {},
    "guide": "/en/guides/read-copper-market/"
  },
  {
    "slug": "tc-rc",
    "sigle": "TC/RC",
    "nom": "Treatment and refining charges",
    "def": "Fees smelters charge miners to turn copper concentrate into refined metal. Competition for scarce concentrate can drive charges sharply lower.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {},
    "guide": "/en/guides/read-copper-market/"
  },
  {
    "slug": "section-232",
    "sigle": "Section 232",
    "nom": "US Trade Expansion Act",
    "def": "US law authorising action on imports deemed to threaten national security following a Commerce Department investigation.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {},
    "guide": "/en/guides/read-copper-market/"
  },
  {
    "slug": "efp",
    "sigle": "EFP",
    "nom": "Exchange for physical",
    "def": "Two parties swap a futures position for a corresponding position in the physical market. Differences in price can reflect location, delivery and financing costs.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {},
    "guide": "/en/guides/read-gold-market/"
  },
  {
    "slug": "taux-de-pret-de-l-or",
    "sigle": "Gold lease rate",
    "nom": "The cost of borrowing bullion",
    "def": "The implied return from lending physical gold. A rising lease rate can signal that immediately available metal is becoming scarce.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {},
    "guide": "/en/guides/read-gold-market/"
  },
  {
    "slug": "financement-circulaire",
    "sigle": "Circular financing",
    "nom": "When suppliers help finance their customers",
    "def": "A supplier finances a buyer whose purchases can then generate revenue for that supplier. Support can take the form of equity, credit or a guarantee. Investments, purchase commitments and revenue are recorded at different times. Tracing end-user payments and the support tied to their purchases helps measure independent demand.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "guide": "/en/analysis/ai-circular-funding-customer-demand/",
    "atlas": {}
  },
  {
    "slug": "ipo",
    "sigle": "IPO",
    "nom": "Initial public offering",
    "def": "The first public sale of a company’s shares. New shares raise capital for the company, while sales of existing shares pay the selling investors.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "ndfi",
    "sigle": "NDFI",
    "nom": "Non-depository financial institution",
    "def": "An institution such as a credit fund that provides finance without funding itself through traditional bank deposits. Banks can lend to these institutions.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "nbfi",
    "sigle": "NBFI",
    "nom": "Non-bank financial intermediation",
    "def": "Credit and other financial services provided outside traditional banking. Funds, insurers and finance companies can still depend heavily on bank funding.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "fct",
    "sigle": "FCT",
    "nom": "Fonds commun de titrisation",
    "def": "A French securitisation vehicle without separate legal personality. It acquires claims and finances them by issuing units or debt securities.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "rmbs",
    "sigle": "RMBS",
    "nom": "Residential mortgage-backed securities",
    "def": "Securities backed by a pool of home loans. Mortgage payments fund interest and principal payments to investors.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "servicing",
    "sigle": "Servicing",
    "nom": "Administering outstanding loans",
    "def": "A servicer collects payments, keeps records, passes money on to investors and handles arrears or defaults.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "arbitrage-reglementaire",
    "sigle": "Regulatory arbitrage",
    "nom": "Moving activity to benefit from different rules",
    "def": "Firms can change the legal form or location of an activity to reduce capital requirements or supervisory costs while retaining much of the economic risk.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "subprime",
    "sigle": "Subprime",
    "nom": "Lending to higher-risk borrowers",
    "def": "Credit extended to borrowers with weaker credit histories or limited repayment capacity. Higher rates compensate lenders for some of the additional default risk.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "negative-equity",
    "sigle": "Negative equity",
    "nom": "Owing more than an asset is worth",
    "def": "A car worth $20,000 with $25,000 left on the loan has $5,000 of negative equity. Selling it at that price leaves a balance to repay.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "bnpl",
    "sigle": "BNPL",
    "nom": "Buy now, pay later",
    "def": "A provider pays the merchant and lets the customer pay in instalments. Several small purchases can add up to a sizeable repayment commitment.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "economie-en-k",
    "sigle": "K-shaped economy",
    "nom": "Diverging economic fortunes",
    "def": "Some households, businesses or sectors recover while others fall further behind. Aggregate growth can conceal the divergence.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "aima",
    "sigle": "AIMA",
    "nom": "Alternative Investment Management Association",
    "def": "A global trade association representing alternative investment managers. Its research and policy positions reflect the perspective of its members.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "hyperscaler",
    "sigle": "Hyperscaler",
    "nom": "Large-scale cloud provider",
    "def": "A company operating vast networks of data centres to deliver computing, storage and other services. Its spending decisions shape demand for chips and electricity.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "semi-conducteur",
    "sigle": "Semiconductor",
    "nom": "Electronic chip",
    "def": "A component made from a material whose electrical conductivity can be controlled. Chips perform tasks ranging from computation and memory storage to power management.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "eda",
    "sigle": "EDA",
    "nom": "Electronic design automation",
    "def": "Software engineers use to design, simulate and verify integrated circuits before manufacturing them.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "base-cds-obligataire",
    "sigle": "CDS-bond basis",
    "nom": "Credit protection versus cash bonds",
    "def": "The price of credit default swap protection minus the credit spread on a comparable bond. Funding costs and differences in liquidity can keep the two apart.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "spread-de-credit",
    "sigle": "Credit spread",
    "nom": "Extra yield for taking credit risk",
    "def": "The yield difference between a borrower’s bond and a benchmark of similar maturity. Default risk and the ease of selling the bond both affect it.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {},
    "guide": "/en/guides/read-credit-spreads-oas/"
  },
  {
    "slug": "oas",
    "sigle": "OAS",
    "nom": "Option-adjusted spread",
    "def": "A bond’s yield spread over a benchmark curve after accounting for embedded options such as an issuer’s right to repay early.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {},
    "guide": "/en/guides/read-credit-spreads-oas/"
  },
  {
    "slug": "high-yield",
    "sigle": "High yield",
    "nom": "Below-investment-grade debt",
    "def": "Bonds rated below BBB− or its equivalent. Investors generally demand a higher yield to compensate for a greater risk of default.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "cdx",
    "sigle": "CDX",
    "nom": "Credit default swap index",
    "def": "A standardised basket of credit default swaps. Investors use the index to trade or hedge exposure to a group of borrowers.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "nrsro",
    "sigle": "NRSRO",
    "nom": "Nationally Recognized Statistical Rating Organization",
    "def": "A credit rating agency registered with the US Securities and Exchange Commission under the federal framework for rating agencies.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {},
    "guide": "/en/guides/read-credit-ratings/"
  },
  {
    "slug": "matrice-de-transition",
    "sigle": "Transition matrix",
    "nom": "How credit ratings change",
    "def": "For each starting rating, the table shows the share of borrowers ending a given period at each possible rating or in default.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {},
    "guide": "/en/guides/read-credit-ratings/"
  },
  {
    "slug": "ratio-de-detresse",
    "sigle": "Distress ratio",
    "nom": "Share of high-yield bonds under severe pressure",
    "def": "The share of bonds in a high-yield universe trading at spreads of at least 1,000 basis points over the reference yield. It signals stress before some borrowers default.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "fsb",
    "sigle": "FSB",
    "nom": "Financial Stability Board",
    "def": "An international body that coordinates financial authorities and standard setters to monitor risks and strengthen financial stability.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "pmr",
    "sigle": "PMR",
    "nom": "Privately monitored rating",
    "def": "Fitch’s private monitoring of larger leveraged buyout borrowers. The narrower and riskier mix of companies helps explain why its default rate can exceed the broader PCDR measure.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "lme",
    "sigle": "LME",
    "nom": "Liability management exercise",
    "def": "An out-of-court change to a borrower’s debt, such as a debt exchange or a change in creditor priority. A deal can relieve immediate funding pressure while shifting losses between creditors.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {},
    "guide": "/en/guides/read-clos-and-leveraged-loans/"
  },
  {
    "slug": "lbo",
    "sigle": "LBO",
    "nom": "Leveraged buyout",
    "def": "An acquisition financed largely with debt. Cash generated by the acquired business is expected to service that debt.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "pret-a-effet-de-levier",
    "sigle": "Leveraged loan",
    "nom": "Syndicated lending to indebted companies",
    "def": "A group of lenders finances a company that already carries substantial debt, often at a floating interest rate.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {},
    "guide": "/en/guides/read-clos-and-leveraged-loans/"
  },
  {
    "slug": "cov-lite",
    "sigle": "Cov-lite",
    "nom": "Covenant-lite loan",
    "def": "A loan with few ongoing financial tests. Lenders may have fewer opportunities to intervene as the borrower’s finances deteriorate.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {},
    "guide": "/en/guides/read-clos-and-leveraged-loans/"
  },
  {
    "slug": "tranche",
    "sigle": "Tranche",
    "nom": "A layer of a securitisation",
    "def": "A group of securities sharing the same place in the payment order. Junior tranches typically absorb losses before senior investors.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {},
    "guide": "/en/guides/read-clos-and-leveraged-loans/"
  },
  {
    "slug": "pml",
    "sigle": "PML",
    "nom": "Probable maximum loss",
    "def": "An estimate of the largest loss a severe but plausible event could cause within a defined scope. Insurers use it to size cover. The result depends on assumptions about how losses spread.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {},
    "guide": "/en/analysis/when-meta-data-center-too-big-insurance-sopaipilla/"
  },
  {
    "slug": "titrisation",
    "sigle": "Securitisation",
    "nom": "Funding loans through securities",
    "def": "A vehicle pools claims such as mortgages and issues securities backed by the payments. Different tranches allocate income and losses among investors.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {},
    "guide": "/en/guides/read-clos-and-leveraged-loans/"
  },
  {
    "slug": "escrow",
    "sigle": "Escrow",
    "nom": "Mortgage escrow account",
    "def": "In the US, a mortgage servicer can collect part of a homeowner’s tax and insurance bills with each payment and pay those bills when due.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {},
    "guide": "/en/analysis/us-mortgages-face-the-insurance-bill/"
  },
  {
    "slug": "abf",
    "sigle": "ABF",
    "nom": "Asset-based finance",
    "def": "Lending against assets such as receivables, leases or loans. Repayment depends heavily on the cash those assets generate and their recovery value.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "financement-d-entrepot",
    "sigle": "Warehouse financing",
    "nom": "Temporary funding for a pool of assets",
    "def": "A credit line finances loans or receivables while a lender builds a pool large enough to sell or securitise.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "surdimensionnement",
    "sigle": "Overcollateralisation",
    "nom": "Collateral in excess of debt issued",
    "def": "The underlying asset pool is worth more than the securities it backs. The difference gives investors a cushion against losses.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "excess-spread",
    "sigle": "Excess spread",
    "nom": "Income left after funding and servicing costs",
    "def": "Interest on a pool of loans less interest paid to investors and associated fees. The surplus can absorb losses before they reach investors.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "cln",
    "sigle": "CLN",
    "nom": "Credit-linked note",
    "def": "A security whose repayment depends on the credit performance of selected borrowers. Investors receive a premium in exchange for taking some of the default risk.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "fhlb",
    "sigle": "FHLB",
    "nom": "Federal Home Loan Bank",
    "def": "The network of eleven US government-sponsored banks lends to member institutions against collateral. These secured loans are known as advances.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "gse",
    "sigle": "GSE",
    "nom": "Government-sponsored enterprise",
    "def": "A federally chartered business with a public policy mission. Its relationship with the government can influence investors’ expectations of support.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "conservatorship",
    "sigle": "Conservatorship",
    "nom": "Federal control of a troubled institution",
    "def": "A regulator takes over management to preserve an institution’s assets and operations. Fannie Mae and Freddie Mac entered federal conservatorship in September 2008.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {},
    "guide": "/en/analysis/the-guarantee-nobody-signed/"
  },
  {
    "slug": "spspa",
    "sigle": "SPSPA",
    "nom": "Senior Preferred Stock Purchase Agreement",
    "def": "Under the September 2008 agreements, the US Treasury committed capital support to Fannie Mae and Freddie Mac in exchange for senior preferred shares and warrants for 79.9% of common stock. The support concerns their solvency.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {},
    "guide": "/en/analysis/the-guarantee-nobody-signed/"
  },
  {
    "slug": "net-worth-sweep",
    "sigle": "Net worth sweep",
    "nom": "Dividends linked to net worth",
    "def": "The 2012 amendment to the Treasury agreements redirected most of Fannie Mae’s and Freddie Mac’s net worth above a buffer to Treasury. Later changes allowed them to retain more capital.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {},
    "guide": "/en/analysis/the-guarantee-nobody-signed/"
  },
  {
    "slug": "ercf",
    "sigle": "ERCF",
    "nom": "Enterprise Regulatory Capital Framework",
    "def": "The Federal Housing Finance Agency’s framework for determining how much capital Fannie Mae and Freddie Mac must hold against their risks.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {},
    "guide": "/en/analysis/the-guarantee-nobody-signed/"
  },
  {
    "slug": "mbs-d-agence",
    "sigle": "Agency MBS",
    "nom": "Agency mortgage-backed security",
    "def": "A security backed by US mortgages with a payment guarantee from Fannie Mae, Freddie Mac or Ginnie Mae. The legal backing varies by guarantor.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {},
    "guide": "/en/analysis/the-guarantee-nobody-signed/"
  },
  {
    "slug": "ginnie-mae",
    "sigle": "Ginnie Mae",
    "nom": "Government National Mortgage Association",
    "def": "A US government agency that guarantees timely payments on qualifying mortgage-backed securities. Its guarantee carries the full faith and credit of the United States.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "g-fee",
    "sigle": "G-fee",
    "nom": "Guarantee fee",
    "def": "The price a mortgage guarantor charges for taking credit risk on loans bundled into securities. It forms part of the cost borrowers pay.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {},
    "guide": "/en/analysis/the-guarantee-nobody-signed/"
  },
  {
    "slug": "super-lien",
    "sigle": "FHLB super-lien",
    "nom": "Priority over pledged collateral",
    "def": "Federal Home Loan Banks enjoy strong statutory priority over assets pledged by a failed member. This can leave less for other creditors, including the deposit insurer.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "htm",
    "sigle": "HTM",
    "nom": "Held to maturity",
    "def": "A bank classifies securities it intends and is able to hold to maturity at amortised cost. Market losses may therefore appear in the notes without reducing the securities’ carrying amount.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "afs",
    "sigle": "AFS",
    "nom": "Available for sale",
    "def": "A bank records these securities at fair value. Unrealised changes generally flow through other comprehensive income, with the regulatory capital effect depending on the rules that apply.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "baas",
    "sigle": "BaaS",
    "nom": "Banking as a service",
    "def": "A licensed bank supplies accounts or payment services that another company offers under its own brand. Customers may have to deal with several firms to resolve an account problem.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "compte-fbo",
    "sigle": "FBO account",
    "nom": "For-benefit-of account",
    "def": "A custodian or intermediary opens a bank account for the benefit of clients. Its records must show how much of the pooled balance belongs to each person.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "assurance-pass-through",
    "sigle": "Pass-through insurance",
    "nom": "Deposit cover for beneficial owners",
    "def": "When ownership and record-keeping requirements are met, a deposit guarantee can cover individual customers whose money an intermediary holds in a pooled account. Other deposits at the same bank count towards each customer’s limit.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "cre",
    "sigle": "CRE",
    "nom": "Commercial real estate",
    "def": "Property such as office buildings, shops, hotels and warehouses. Rental income and refinancing costs are central to an owner’s ability to service the debt.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "cmbs",
    "sigle": "CMBS",
    "nom": "Commercial mortgage-backed securities",
    "def": "Bonds backed by loans on commercial properties. Borrowers’ payments flow through to different classes of investors in a defined order.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "extend-and-pretend",
    "sigle": "Extend and pretend",
    "nom": "Postponing recognition of a troubled loan",
    "def": "A lender extends a loan instead of confronting a lasting shortfall in the borrower’s income or collateral. The extension delays the point at which the loss becomes visible.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {},
    "guide": "/en/guides/read-bank-health/"
  },
  {
    "slug": "mur-de-maturites",
    "sigle": "Maturity wall",
    "nom": "Many debts falling due together",
    "def": "A concentration of repayments over a short period. Borrowers competing for refinancing at the same time may face higher rates or tighter terms.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "cdo",
    "sigle": "CDO",
    "nom": "Collateralised debt obligation",
    "def": "A vehicle pools debt instruments and issues securities with different priorities. Some pre-2008 CDOs held tranches of mortgage securities, concentrating exposure to the same housing market.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {},
    "guide": "/en/guides/read-clos-and-leveraged-loans/"
  },
  {
    "slug": "neocloud",
    "sigle": "Neocloud",
    "nom": "Specialist GPU cloud provider",
    "def": "Companies such as CoreWeave rent out computing power for AI. They can borrow against chips and customer contracts, leaving repayments sensitive to utilisation and equipment resale values.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "loan-to-cost",
    "sigle": "Loan-to-cost",
    "nom": "Share of project costs financed by debt",
    "def": "Divide the loan by the cost of buying or building an asset. A 90% ratio means the lender advances nine tenths of the project cost.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {},
    "guide": "/en/analysis/collateral-that-cannot-leave-the-building/"
  },
  {
    "slug": "valeur-residuelle",
    "sigle": "Residual value",
    "nom": "Expected value at the end of use",
    "def": "The estimated resale value of an asset when a lease or financing period ends. An overestimate can leave a shortfall when the asset is sold.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {},
    "guide": "/en/analysis/car-leasing-residual-value-payments/"
  },
  {
    "slug": "ucc-article-9",
    "sigle": "UCC Article 9",
    "nom": "US secured transactions law",
    "def": "Article 9 governs security interests in personal property. After default, sections 9-609 and 9-610 address repossession and disposal. A sale must be commercially reasonable, which can be difficult to assess in a thin resale market.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {},
    "guide": "/en/analysis/collateral-that-cannot-leave-the-building/"
  },
  {
    "slug": "dct",
    "sigle": "CSD",
    "nom": "Central securities depository",
    "def": "A market infrastructure that records securities and settles transfers between participants, often against payment. Its books may show intermediaries holding assets for many clients.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "icsd",
    "sigle": "ICSD",
    "nom": "International central securities depository",
    "def": "A depository specialising in cross-border securities and settlement across several markets. Euroclear Bank and Clearstream are prominent European examples.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "compte-omnibus",
    "sigle": "Omnibus account",
    "nom": "Pooled client holdings",
    "def": "An intermediary holds assets for several customers in one account. Its own records show each customer’s share. Pooling can reduce costs, but a custodian further up the chain may see only the intermediary’s name.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "csdr",
    "sigle": "CSDR",
    "nom": "Central Securities Depositories Regulation",
    "def": "EU Regulation 909/2014 sets common rules for securities settlement and for the central depositories that operate the infrastructure.",
    "sectionTitle": "Private credit & markets",
    "accent": "var(--color-accent)",
    "atlas": {}
  },
  {
    "slug": "btc",
    "sigle": "BTC",
    "nom": "Bitcoin",
    "def": "The native asset of the Bitcoin network. The protocol limits issuance to about 21 million coins and records transfers on a public ledger.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {}
  },
  {
    "slug": "eth",
    "sigle": "ETH",
    "nom": "Ether",
    "def": "The native asset of Ethereum. Users spend it on transaction fees and validators stake it to help secure the network.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {}
  },
  {
    "slug": "on-chain",
    "sigle": "On-chain data",
    "nom": "Activity recorded on a blockchain",
    "def": "Public records of transfers, balances and contract activity. They reveal movements between addresses more readily than the identities behind them.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {},
    "guide": "/en/guides/read-on-chain-data/"
  },
  {
    "slug": "utxo",
    "sigle": "UTXO",
    "nom": "Unspent transaction output",
    "def": "An amount received in a Bitcoin transaction that remains available to spend. A later transaction can consume it and create new outputs, including change.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {},
    "guide": "/en/guides/read-on-chain-data/"
  },
  {
    "slug": "adresses-actives",
    "sigle": "Active addresses",
    "nom": "Addresses sending or receiving assets",
    "def": "The number of distinct addresses involved in transfers during a period. One user can control many addresses, while an exchange address can serve many users.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {},
    "guide": "/en/guides/read-on-chain-data/"
  },
  {
    "slug": "capitalisation-realisee",
    "sigle": "Realised cap",
    "nom": "Valuing coins at their last movement",
    "def": "Each coin is valued at the market price when it last moved on the blockchain. The total approximates an aggregate cost basis, though a transfer may have involved no sale.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {},
    "guide": "/en/guides/read-on-chain-data/"
  },
  {
    "slug": "mvrv",
    "sigle": "MVRV",
    "nom": "Market value to realised value",
    "def": "Market capitalisation divided by realised capitalisation. A ratio below 1 means the market values the supply below the prices recorded when the coins last moved, in aggregate.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {},
    "guide": "/en/guides/read-on-chain-data/"
  },
  {
    "slug": "sopr",
    "sigle": "SOPR",
    "nom": "Spent output profit ratio",
    "def": "The value of spent outputs at the time of spending divided by their value when created. A reading above 1 suggests gains on the coins that moved.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {},
    "guide": "/en/guides/read-on-chain-data/"
  },
  {
    "slug": "nvt",
    "sigle": "NVT",
    "nom": "Network value to transactions",
    "def": "Market capitalisation divided by the value transferred on a network over a specified period. The result depends on how internal transfers and other non-economic activity are filtered.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {},
    "guide": "/en/guides/read-on-chain-data/"
  },
  {
    "slug": "exchange-reserve",
    "sigle": "Exchange reserves",
    "nom": "Cryptoassets held at exchanges",
    "def": "Balances in wallets attributed to exchanges. Estimates depend on which addresses the data provider can identify and how the exchange manages custody.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {},
    "guide": "/en/guides/read-on-chain-data/"
  },
  {
    "slug": "offre-illiquide",
    "sigle": "Illiquid supply",
    "nom": "Coins held by infrequent sellers",
    "def": "An estimate of supply held by entities that historically spend little of what they receive. It depends on how the analyst groups addresses and defines illiquidity.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {},
    "guide": "/en/guides/read-on-chain-data/"
  },
  {
    "slug": "dat",
    "sigle": "DAT",
    "nom": "Digital asset treasury company",
    "def": "A company that makes accumulating cryptoassets a central part of its financial strategy. It can issue shares or borrow to fund purchases.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {}
  },
  {
    "slug": "mnav",
    "sigle": "mNAV",
    "nom": "Market value relative to crypto holdings",
    "def": "Here, the company’s equity market value divided by the market value of its cryptoassets. Issuing shares above a ratio of 1 can increase crypto holdings per share if the proceeds buy more coins.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {}
  },
  {
    "slug": "btc-yield",
    "sigle": "BTC Yield",
    "nom": "Strategy’s bitcoin-per-share metric",
    "def": "The percentage change over a period in Strategy’s bitcoin holdings per assumed diluted share. It measures accumulation per share, independently of the return earned by a shareholder.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {}
  },
  {
    "slug": "ethereum",
    "sigle": "Ethereum",
    "nom": "Programmable blockchain",
    "def": "A public network that executes smart contracts and settles transactions. Other networks can use Ethereum to publish data or verify their own results.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {},
    "guide": "/en/analysis/ethereum-tradfi-infrastructure/"
  },
  {
    "slug": "evm",
    "sigle": "EVM",
    "nom": "Ethereum Virtual Machine",
    "def": "The execution environment in which Ethereum processes smart contracts. Nodes running the same instructions can independently verify the resulting state.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {},
    "guide": "/en/analysis/ethereum-tradfi-infrastructure/"
  },
  {
    "slug": "smart-contract",
    "sigle": "Smart contract",
    "nom": "Code deployed on a blockchain",
    "def": "A program that performs specified operations when called. Its behaviour depends on the code, the inputs it receives and any rights to change it.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {},
    "guide": "/en/analysis/ethereum-tradfi-infrastructure/"
  },
  {
    "slug": "rollup",
    "sigle": "Rollup",
    "nom": "Batching transactions on a second layer",
    "def": "A network executes transactions outside the base chain and posts data and results back to it. Verification may use proofs or a period during which others can challenge a result.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {},
    "guide": "/en/analysis/ethereum-tradfi-infrastructure/"
  },
  {
    "slug": "l2",
    "sigle": "L2",
    "nom": "Layer 2",
    "def": "A network built on top of a base blockchain to handle more transactions at lower cost. The degree to which it relies on the base chain for security varies by design.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {},
    "guide": "/en/analysis/ethereum-tradfi-infrastructure/"
  },
  {
    "slug": "blob",
    "sigle": "Blob",
    "nom": "Temporary data storage for rollups",
    "def": "A packet of data introduced by Ethereum’s EIP-4844. Rollups can publish transaction data for a limited time without storing all of it permanently in the execution layer.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {},
    "guide": "/en/analysis/ethereum-tradfi-infrastructure/"
  },
  {
    "slug": "eip-4844",
    "sigle": "EIP-4844",
    "nom": "Proto-danksharding",
    "def": "The Ethereum change activated in the Dencun upgrade that introduced blobs and a separate fee market for their use. It reduced the cost of publishing rollup data.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {},
    "guide": "/en/analysis/ethereum-tradfi-infrastructure/"
  },
  {
    "slug": "data-availability",
    "sigle": "Data availability",
    "nom": "Access to the data needed for verification",
    "def": "Participants must be able to obtain enough transaction data to reconstruct a network’s state and verify that the published result is valid.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {},
    "guide": "/en/analysis/ethereum-tradfi-infrastructure/"
  },
  {
    "slug": "sequenceur",
    "sigle": "Sequencer",
    "nom": "Ordering rollup transactions",
    "def": "The operator that receives and orders transactions before submitting batches. Its position can give it influence over timing, inclusion and execution order.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {},
    "guide": "/en/analysis/ethereum-tradfi-infrastructure/"
  },
  {
    "slug": "account-abstraction",
    "sigle": "Account abstraction",
    "nom": "Programmable blockchain accounts",
    "def": "Mechanisms that let accounts use custom rules for authorisation, recovery and fee payment. A wallet can, for example, require more than one approval.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {},
    "guide": "/en/analysis/ethereum-tradfi-infrastructure/"
  },
  {
    "slug": "pbs",
    "sigle": "PBS",
    "nom": "Proposer-builder separation",
    "def": "A block builder selects and orders transactions. A separate proposer chooses which block to put forward. The arrangement changes how participants compete for transaction revenue.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {},
    "guide": "/en/analysis/ethereum-tradfi-infrastructure/"
  },
  {
    "slug": "mev",
    "sigle": "MEV",
    "nom": "Maximal extractable value",
    "def": "The extra value available to a party that can choose which transactions enter a block and in what order. Arbitrage is one source of that value.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {},
    "guide": "/en/analysis/ethereum-tradfi-infrastructure/"
  },
  {
    "slug": "wlfi",
    "sigle": "WLFI",
    "nom": "World Liberty Financial",
    "def": "A crypto platform linked to the Trump family. Its products include the USD1 stablecoin and a governance token called WLFI. A Trump-affiliated entity has a financial interest in token sales.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {}
  },
  {
    "slug": "memecoin",
    "sigle": "Memecoin",
    "nom": "A token driven by online attention",
    "def": "A cryptoasset whose appeal depends heavily on a meme, personality or community. Prices can move sharply when attention shifts.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {}
  },
  {
    "slug": "depin",
    "sigle": "DePIN",
    "nom": "Decentralised physical infrastructure network",
    "def": "A network that rewards participants with tokens for supplying physical resources such as connectivity, storage or computing capacity.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {}
  },
  {
    "slug": "zkml",
    "sigle": "zkML",
    "nom": "Zero-knowledge machine learning",
    "def": "Cryptographic proofs can let someone verify that a model performed a specified computation without disclosing all the inputs or model details.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {}
  },
  {
    "slug": "agent-autonome",
    "sigle": "AI agent",
    "nom": "Software that can act on a user’s behalf",
    "def": "An AI system that selects actions and uses tools to pursue a goal. Its access rights determine which decisions it can put into effect.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {}
  },
  {
    "slug": "x402",
    "sigle": "x402",
    "nom": "HTTP payment protocol",
    "def": "An open protocol that uses the HTTP 402 Payment Required response to tell software how to pay for a resource and retry the request with payment information.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {}
  },
  {
    "slug": "commerce-agentique",
    "sigle": "Agentic commerce",
    "nom": "Shopping through an AI agent",
    "def": "An AI agent helps a customer discover, compare or buy products. A central question is which actions the customer authorised and who can verify that consent.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {}
  },
  {
    "slug": "rlusd",
    "sigle": "RLUSD",
    "nom": "Ripple USD",
    "def": "A dollar stablecoin issued by Ripple. Its reserve arrangements and redemption terms determine how holders can convert tokens back into dollars.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {}
  },
  {
    "slug": "tvl",
    "sigle": "TVL",
    "nom": "Total value locked",
    "def": "The market value of assets deposited in a decentralised finance protocol. Price changes and reuse of the same assets across protocols can affect the total.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {},
    "guide": "/en/guides/read-on-chain-data/"
  },
  {
    "slug": "dao",
    "sigle": "DAO",
    "nom": "Decentralised autonomous organisation",
    "def": "An organisation that uses smart contracts and voting rules to coordinate decisions. Voting power can be concentrated among a small group of token holders.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {}
  },
  {
    "slug": "dex",
    "sigle": "DEX",
    "nom": "Decentralised exchange",
    "def": "A trading venue that uses smart contracts to exchange cryptoassets. Some match buyers and sellers through pools of liquidity supplied by other users.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {}
  },
  {
    "slug": "perp",
    "sigle": "Perpetual future",
    "nom": "Derivative with no expiry date",
    "def": "A contract that tracks an underlying asset without a fixed settlement date. Periodic funding payments help keep the contract price close to the spot price.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {}
  },
  {
    "slug": "buyback-de-token",
    "sigle": "Token buyback",
    "nom": "A protocol repurchases its tokens",
    "def": "A project spends revenue or treasury assets to buy its own token. The effect on supply depends on whether it destroys, holds or redistributes the tokens.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {}
  },
  {
    "slug": "mica",
    "sigle": "MiCA",
    "nom": "Markets in Crypto-Assets Regulation",
    "def": "EU Regulation 2023/1114 establishes common rules for covered cryptoassets, issuers and service providers across the European Union.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {},
    "guide": "/en/guides/decode-mica-crypto-regulation/"
  },
  {
    "slug": "casp",
    "sigle": "CASP",
    "nom": "Crypto-asset service provider",
    "def": "A business providing services such as custody, trading or exchange of cryptoassets under the EU’s MiCA framework.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {}
  },
  {
    "slug": "esma",
    "sigle": "ESMA",
    "nom": "European Securities and Markets Authority",
    "def": "The EU securities regulator develops common standards, coordinates national supervisors and directly oversees certain market participants.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {}
  },
  {
    "slug": "esrb",
    "sigle": "ESRB",
    "nom": "European Systemic Risk Board",
    "def": "An EU body that identifies threats to the financial system as a whole and issues warnings and recommendations.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {}
  },
  {
    "slug": "aifmd",
    "sigle": "AIFMD",
    "nom": "Alternative Investment Fund Managers Directive",
    "def": "EU rules governing managers of alternative investment funds, including requirements on risk management, reporting and oversight.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {}
  },
  {
    "slug": "ucits",
    "sigle": "UCITS",
    "nom": "Undertakings for Collective Investment in Transferable Securities",
    "def": "An EU fund framework with rules on eligible investments, diversification, liquidity and investor protection. Qualifying funds can be marketed across member states.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {}
  },
  {
    "slug": "eba",
    "sigle": "EBA",
    "nom": "European Banking Authority",
    "def": "The EU authority that develops common banking rules and promotes consistent supervision. It also has responsibilities for certain stablecoin issuers.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {}
  },
  {
    "slug": "nca",
    "sigle": "NCA",
    "nom": "National competent authority",
    "def": "The domestic regulator responsible for applying a particular body of EU rules. The authority varies by country and activity.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {}
  },
  {
    "slug": "mcp",
    "sigle": "MCP",
    "nom": "Model Context Protocol",
    "def": "An open standard introduced by Anthropic in November 2024 for connecting AI applications to tools and data sources through a common interface.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {}
  },
  {
    "slug": "a2a",
    "sigle": "A2A",
    "nom": "Agent2Agent protocol",
    "def": "An open protocol introduced by Google in 2025 that lets software agents discover one another’s capabilities, delegate tasks and exchange results.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {}
  },
  {
    "slug": "ap2",
    "sigle": "AP2",
    "nom": "Agent Payments Protocol",
    "def": "Google’s open protocol for payments made by agents. Version 0.2 distinguishes checkout and payment mandates. Signed records establish what the customer authorised, while product selection happens separately.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {}
  },
  {
    "slug": "acp",
    "sigle": "ACP",
    "nom": "Agentic Commerce Protocol",
    "def": "An open protocol developed by OpenAI and Stripe for shopping through AI applications. It lets an agent coordinate checkout with a merchant.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {}
  },
  {
    "slug": "cbdc",
    "sigle": "CBDC",
    "nom": "Central bank digital currency",
    "def": "Digital money issued as a direct liability of a central bank. Retail designs serve households and businesses, while wholesale designs focus on financial institutions.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {}
  },
  {
    "slug": "wcbdc",
    "sigle": "wCBDC",
    "nom": "Wholesale central bank digital currency",
    "def": "A digital form of central bank money designed for financial institutions to settle transactions, including trades in tokenised assets.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {}
  },
  {
    "slug": "euro-numerique",
    "sigle": "Digital euro",
    "nom": "Proposed retail central bank money",
    "def": "The Eurosystem’s proposed digital payment instrument for the public. Banks and other payment providers would distribute it, and users would hold a direct claim on the central bank.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {}
  },
  {
    "slug": "attestation",
    "sigle": "Attestation",
    "nom": "Signed evidence of integrity",
    "def": "A remote service can check claims about an app, its operating environment or the protection of a key. The result depends on the trust anchor and verification rules. It says little about who owns the device.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {},
    "guide": "/en/analysis/your-identity-in-your-phone-7-a-sovereign-identity-on-an-american-phone/"
  },
  {
    "slug": "plafond-de-detention",
    "sigle": "Holding limit",
    "nom": "Cap on digital euro balances",
    "def": "A proposed ceiling on how much digital currency an individual can hold. The ECB has explored levels from €500 to €3,000. Excess funds could automatically flow into a linked bank account.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {}
  },
  {
    "slug": "cours-legal",
    "sigle": "Legal tender",
    "nom": "Legal status of a means of payment",
    "def": "A creditor generally has to accept legal tender at face value to settle a monetary debt, subject to the exceptions in the applicable law.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {}
  },
  {
    "slug": "monnaie-programmable",
    "sigle": "Programmable money",
    "nom": "Restrictions built into money",
    "def": "Rules embedded in money can limit where, when or on what it may be spent. A conditional payment instead controls when a transfer takes place.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {}
  },
  {
    "slug": "grand-livre-unifie",
    "sigle": "Unified ledger",
    "nom": "Shared settlement infrastructure",
    "def": "A BIS proposal from 2023 to place tokenised central bank money, commercial bank deposits and other assets on a common platform so transactions can settle together.",
    "sectionTitle": "Crypto & stablecoins",
    "accent": "var(--color-amber)",
    "atlas": {}
  },
  {
    "slug": "adequation-electrique",
    "sigle": "Resource adequacy",
    "nom": "Ability to meet electricity demand",
    "def": "A power system needs enough available generation, storage, imports and demand flexibility to cover consumption under a range of conditions.",
    "sectionTitle": "Energy & geopolitics",
    "accent": "var(--color-amber)",
    "atlas": {},
    "guide": "/en/analysis/model-pump-price-of-adequacy/"
  },
  {
    "slug": "lole",
    "sigle": "LOLE",
    "nom": "Loss of load expectation",
    "def": "The expected number of hours in a study period when available resources may fall short of demand. Actual outage hours can differ substantially.",
    "sectionTitle": "Energy & geopolitics",
    "accent": "var(--color-amber)",
    "atlas": {},
    "guide": "/en/analysis/model-pump-price-of-adequacy/"
  },
  {
    "slug": "lolp",
    "sigle": "LOLP",
    "nom": "Loss of load probability",
    "def": "The modelled probability of a shortfall during a specified interval. It says how likely a gap is, leaving its size and local effects to other measures.",
    "sectionTitle": "Energy & geopolitics",
    "accent": "var(--color-amber)",
    "atlas": {},
    "guide": "/en/analysis/model-pump-price-of-adequacy/"
  },
  {
    "slug": "eens",
    "sigle": "EENS",
    "nom": "Expected energy not served",
    "def": "The average volume of electricity a system would be unable to supply across the scenarios studied, usually expressed in megawatt-hours.",
    "sectionTitle": "Energy & geopolitics",
    "accent": "var(--color-amber)",
    "atlas": {},
    "guide": "/en/analysis/model-pump-price-of-adequacy/"
  },
  {
    "slug": "megawatt-humide",
    "sigle": "Water-dependent capacity",
    "nom": "The “wet megawatt”",
    "def": "An analytical category l0g uses for generating, storage or cooling capacity that depends on water levels, flows or temperatures. It identifies exposure rather than predicting outages.",
    "sectionTitle": "Energy & geopolitics",
    "accent": "var(--color-amber)",
    "atlas": {},
    "guide": "/en/analysis/wet-megawatt-europe-water-electricity/"
  },
  {
    "slug": "rejet-thermique",
    "sigle": "Thermal discharge",
    "nom": "Returning heated water",
    "def": "A plant releases cooling water into a river, estuary or the sea at a higher temperature. Environmental limits can constrain output when the receiving water is already warm.",
    "sectionTitle": "Energy & geopolitics",
    "accent": "var(--color-amber)",
    "atlas": {},
    "guide": "/en/analysis/the-extra-degree-thermal-discharges-nuclear/"
  },
  {
    "slug": "cce",
    "sigle": "CCE",
    "nom": "Exceptional weather conditions in France",
    "def": "Some French nuclear sites have a second set of standing thermal limits for situations in which normal limits cannot be met and grid operator RTE needs minimum output. Temporary decisions under Article R. 593-40 follow a separate procedure.",
    "sectionTitle": "Energy & geopolitics",
    "accent": "var(--color-amber)",
    "atlas": {},
    "guide": "/en/analysis/the-extra-degree-thermal-discharges-nuclear/"
  },
  {
    "slug": "prelevement-d-eau",
    "sigle": "Water withdrawal",
    "nom": "Water taken from a source",
    "def": "The total volume drawn from a river, lake, aquifer or other source, including water later returned. Cooling systems can withdraw large volumes while consuming relatively little.",
    "sectionTitle": "Energy & geopolitics",
    "accent": "var(--color-amber)",
    "atlas": {},
    "guide": "/en/analysis/wet-megawatt-europe-water-electricity/"
  },
  {
    "slug": "consommation-d-eau",
    "sigle": "Water consumption",
    "nom": "Water unavailable for immediate reuse",
    "def": "The portion of withdrawn water that does not return promptly to the source, for example because it evaporates.",
    "sectionTitle": "Energy & geopolitics",
    "accent": "var(--color-amber)",
    "atlas": {},
    "guide": "/en/analysis/wet-megawatt-europe-water-electricity/"
  },
  {
    "slug": "refroidissement-en-circuit-ouvert",
    "sigle": "Once-through cooling",
    "nom": "Cooling with a single pass of water",
    "def": "A plant draws water, runs it through a heat exchanger and returns it warmer. Output can depend on both river flow and permitted discharge temperatures.",
    "sectionTitle": "Energy & geopolitics",
    "accent": "var(--color-amber)",
    "atlas": {},
    "guide": "/en/analysis/wet-megawatt-europe-water-electricity/"
  },
  {
    "slug": "refroidissement-sec",
    "sigle": "Dry cooling",
    "nom": "Releasing heat into the air",
    "def": "Air carries heat away through heat exchangers. The system needs less water than wet cooling, but high air temperatures can reduce its efficiency.",
    "sectionTitle": "Energy & geopolitics",
    "accent": "var(--color-amber)",
    "atlas": {},
    "guide": "/en/analysis/price-of-cooling-water-electricity/"
  },
  {
    "slug": "tour-aerorefrigerante",
    "sigle": "Cooling tower",
    "nom": "Removing heat from circulating water",
    "def": "A tower releases heat into the atmosphere. Wet towers rely on evaporation and need replacement water to keep operating.",
    "sectionTitle": "Energy & geopolitics",
    "accent": "var(--color-amber)",
    "atlas": {},
    "guide": "/en/analysis/the-extra-degree-thermal-discharges-nuclear/"
  },
  {
    "slug": "step",
    "sigle": "Pumped storage",
    "nom": "Storing electricity with water",
    "def": "A plant uses electricity to pump water uphill. Releasing it through turbines later generates electricity when demand or prices rise.",
    "sectionTitle": "Energy & geopolitics",
    "accent": "var(--color-amber)",
    "atlas": {},
    "guide": "/en/analysis/wet-megawatt-europe-water-electricity/"
  },
  {
    "slug": "reserve-hydroelectrique",
    "sigle": "Hydropower reserve",
    "nom": "Water held for future electricity needs",
    "def": "Operators keep a specified amount of energy available in reservoirs for a defined period. They are paid for making it available if the grid comes under strain.",
    "sectionTitle": "Energy & geopolitics",
    "accent": "var(--color-amber)",
    "atlas": {},
    "guide": "/en/analysis/the-dam-that-chooses-not-to-generate/"
  },
  {
    "slug": "valeur-d-usage-de-l-eau",
    "sigle": "Water value",
    "nom": "Opportunity cost of using stored water",
    "def": "Generating electricity now leaves less water available later. Operators estimate the value of keeping it in the reservoir to decide when to run the turbines.",
    "sectionTitle": "Energy & geopolitics",
    "accent": "var(--color-amber)",
    "atlas": {},
    "guide": "/en/analysis/the-dam-that-chooses-not-to-generate/"
  },
  {
    "slug": "energie-de-tete",
    "sigle": "First-stage energy",
    "nom": "Output from the first plant in a hydro cascade",
    "def": "The electricity a reservoir can generate at the power station directly attached to it. Plants further downstream may generate additional electricity from the same water.",
    "sectionTitle": "Energy & geopolitics",
    "accent": "var(--color-amber)",
    "atlas": {},
    "guide": "/en/analysis/the-dam-that-chooses-not-to-generate/"
  },
  {
    "slug": "hsfo",
    "sigle": "HSFO",
    "nom": "High-sulphur fuel oil",
    "def": "A heavy residual fuel with a high sulphur content. Its value depends partly on demand from refineries and ships equipped to meet emissions rules.",
    "sectionTitle": "Energy & geopolitics",
    "accent": "var(--color-amber)",
    "atlas": {},
    "guide": "/en/analysis/banking-on-oil-4-trafigura-platts-fuel-oil-benchmark/"
  },
  {
    "slug": "moc",
    "sigle": "MOC",
    "nom": "Market on Close",
    "def": "A price assessment process that uses bids, offers and trades around the end of the trading window to establish a market benchmark.",
    "sectionTitle": "Energy & geopolitics",
    "accent": "var(--color-amber)",
    "atlas": {},
    "guide": "/en/analysis/banking-on-oil-4-trafigura-platts-fuel-oil-benchmark/"
  },
  {
    "slug": "cushing",
    "sigle": "Cushing",
    "nom": "Oklahoma oil storage hub",
    "def": "A major pipeline and storage hub in the US and the physical delivery point for WTI crude futures. The amount of usable spare storage matters as contracts approach expiry.",
    "sectionTitle": "Energy & geopolitics",
    "accent": "var(--color-amber)",
    "atlas": {},
    "guide": "/en/guides/read-oil-market/"
  },
  {
    "slug": "contango",
    "sigle": "Contango",
    "nom": "An upward-sloping futures curve",
    "def": "Contracts for later delivery trade above nearby prices. The difference can pay for storage and financing if it is wide enough.",
    "sectionTitle": "Energy & geopolitics",
    "accent": "var(--color-amber)",
    "atlas": {},
    "guide": "/en/guides/read-oil-market/"
  },
  {
    "slug": "gnl",
    "sigle": "LNG",
    "nom": "Liquefied natural gas",
    "def": "Natural gas cooled to a liquid so it can travel by ship. Import terminals turn it back into gas for delivery through pipelines.",
    "sectionTitle": "Energy & geopolitics",
    "accent": "var(--color-amber)",
    "atlas": {}
  },
  {
    "slug": "gpl",
    "sigle": "LPG",
    "nom": "Liquefied petroleum gas",
    "def": "Propane, butane or a blend of the two, stored as a liquid under pressure. LPG and liquefied natural gas require different handling and supply infrastructure.",
    "sectionTitle": "Energy & geopolitics",
    "accent": "var(--color-amber)",
    "atlas": {}
  },
  {
    "slug": "henry-hub",
    "sigle": "Henry Hub",
    "nom": "US natural gas benchmark",
    "def": "A pipeline hub in Louisiana and the delivery point for benchmark US natural gas futures. Regional prices can differ when pipelines are congested.",
    "sectionTitle": "Energy & geopolitics",
    "accent": "var(--color-amber)",
    "atlas": {},
    "guide": "/en/guides/read-gas-lng-market/"
  },
  {
    "slug": "jkm",
    "sigle": "JKM",
    "nom": "Japan Korea Marker",
    "def": "A benchmark for spot cargoes of liquefied natural gas delivered to Northeast Asia. It helps traders compare the value of shipping gas to Asia and Europe.",
    "sectionTitle": "Energy & geopolitics",
    "accent": "var(--color-amber)",
    "atlas": {},
    "guide": "/en/guides/read-gas-lng-market/"
  },
  {
    "slug": "mmbtu",
    "sigle": "MMBtu",
    "nom": "Million British thermal units",
    "def": "A unit of energy commonly used to quote natural gas prices. One MMBtu equals about 293 kWh, or 0.293 MWh.",
    "sectionTitle": "Energy & geopolitics",
    "accent": "var(--color-amber)",
    "atlas": {}
  },
  {
    "slug": "vlsfo",
    "sigle": "VLSFO",
    "nom": "Very low sulphur fuel oil",
    "def": "Marine fuel formulated to meet the global 0.5% sulphur limit introduced in 2020. Changes in its price feed into the cost of shipping.",
    "sectionTitle": "Energy & geopolitics",
    "accent": "var(--color-amber)",
    "atlas": {}
  },
  {
    "slug": "vlcc",
    "sigle": "VLCC",
    "nom": "Very large crude carrier",
    "def": "A tanker that can carry roughly two million barrels of crude oil. The time it spends loading, sailing or waiting affects how much shipping capacity is available.",
    "sectionTitle": "Energy & geopolitics",
    "accent": "var(--color-amber)",
    "atlas": {},
    "guide": "/en/guides/read-oil-market/"
  },
  {
    "slug": "surestaries",
    "sigle": "Demurrage",
    "nom": "Payment for extra time in port",
    "def": "A charterer pays the shipowner an agreed daily rate when loading or unloading takes longer than the time allowed under the charter.",
    "sectionTitle": "Energy & geopolitics",
    "accent": "var(--color-amber)",
    "atlas": {}
  },
  {
    "slug": "war-risk",
    "sigle": "War risk insurance",
    "nom": "Cover for shipping in conflict areas",
    "def": "Cover for war risks at sea. Insurers can charge an additional voyage premium based on a ship’s insured value. The charter determines who bears that cost and how discounts are treated. Cargo insurance covers the goods separately.",
    "guide": "/en/analysis/hormuz-war-insurance-delivered-oil-price/",
    "sectionTitle": "Energy & geopolitics",
    "accent": "var(--color-amber)",
    "atlas": {}
  },
  {
    "slug": "jwc",
    "sigle": "JWC",
    "nom": "Joint War Committee",
    "def": "A London marine insurance market committee that identifies areas of elevated war risk. Individual insurers decide how to price and cover a voyage.",
    "sectionTitle": "Energy & geopolitics",
    "accent": "var(--color-amber)",
    "atlas": {}
  },
  {
    "slug": "stockage-flottant",
    "sigle": "Floating storage",
    "nom": "Oil held aboard tankers",
    "def": "Oil may wait offshore for a buyer, a discharge slot or a better price. Ships tied up as storage are unavailable to move other cargoes.",
    "sectionTitle": "Energy & geopolitics",
    "accent": "var(--color-amber)",
    "atlas": {},
    "guide": "/en/guides/read-oil-market/"
  },
  {
    "slug": "irgc",
    "sigle": "IRGC",
    "nom": "Islamic Revolutionary Guard Corps",
    "def": "An Iranian institution with major economic interests. Its role in shipping and trade is relevant when assessing sanctions exposure.",
    "sectionTitle": "Energy & geopolitics",
    "accent": "var(--color-amber)",
    "atlas": {}
  },
  {
    "slug": "mou",
    "sigle": "MoU",
    "nom": "Memorandum of understanding",
    "def": "A written record of agreed intentions or commitments. The wording and legal context determine which provisions, if any, are binding.",
    "sectionTitle": "Energy & geopolitics",
    "accent": "var(--color-amber)",
    "atlas": {}
  },
  {
    "slug": "fao",
    "sigle": "FAO",
    "nom": "Food and Agriculture Organization",
    "def": "The UN agency that tracks agriculture, food production, commodity prices and food security worldwide.",
    "sectionTitle": "Energy & geopolitics",
    "accent": "var(--color-amber)",
    "atlas": {}
  },
  {
    "slug": "wfp",
    "sigle": "WFP",
    "nom": "World Food Programme",
    "def": "The UN agency that provides emergency food assistance. Its assessments cover hunger, access to food and the logistical costs of reaching affected populations.",
    "sectionTitle": "Energy & geopolitics",
    "accent": "var(--color-amber)",
    "atlas": {}
  },
  {
    "slug": "pnud",
    "sigle": "UNDP",
    "nom": "United Nations Development Programme",
    "def": "The UN development agency supports national development programmes and publishes research on poverty, inequality and human development.",
    "sectionTitle": "Energy & geopolitics",
    "accent": "var(--color-amber)",
    "atlas": {}
  },
  {
    "slug": "sec",
    "sigle": "SEC",
    "nom": "US Securities and Exchange Commission",
    "def": "The federal regulator overseeing US securities markets, public company disclosures, investment advisers and other market participants.",
    "sectionTitle": "US institutions & regulation",
    "accent": "var(--color-topic-blue)",
    "atlas": {}
  },
  {
    "slug": "swap-de-taux",
    "sigle": "Interest rate swap",
    "nom": "Exchanging interest payments",
    "def": "Two parties exchange interest payments calculated on an agreed principal amount. One usually pays a fixed rate and the other a floating rate.",
    "sectionTitle": "US institutions & regulation",
    "accent": "var(--color-topic-blue)",
    "atlas": {},
    "guide": "/en/guides/read-interest-rate-swaps/"
  },
  {
    "slug": "ois",
    "sigle": "OIS",
    "nom": "Overnight index swap",
    "def": "An interest rate swap whose floating payments reflect a compounded overnight rate. Market prices offer clues about the expected path of short-term rates.",
    "sectionTitle": "US institutions & regulation",
    "accent": "var(--color-topic-blue)",
    "atlas": {},
    "guide": "/en/guides/read-interest-rate-swaps/"
  },
  {
    "slug": "libor",
    "sigle": "LIBOR",
    "nom": "London Interbank Offered Rate",
    "def": "A former benchmark for unsecured bank borrowing used in loans and derivatives. Markets have largely moved to overnight reference rates such as SOFR.",
    "sectionTitle": "US institutions & regulation",
    "accent": "var(--color-topic-blue)",
    "atlas": {},
    "guide": "/en/guides/read-interest-rate-swaps/"
  },
  {
    "slug": "ficc",
    "sigle": "FICC",
    "nom": "Fixed Income Clearing Corporation",
    "def": "A US clearing house for government securities and mortgage-backed securities. It nets obligations between participants and manages counterparty risk.",
    "sectionTitle": "US institutions & regulation",
    "accent": "var(--color-topic-blue)",
    "atlas": {}
  },
  {
    "slug": "open-interest",
    "sigle": "Open interest",
    "nom": "Outstanding derivatives contracts",
    "def": "The number of contracts still open, counting each matched buyer and seller once. Trading volume counts transactions over a period instead.",
    "sectionTitle": "US institutions & regulation",
    "accent": "var(--color-topic-blue)",
    "atlas": {}
  },
  {
    "slug": "option",
    "sigle": "Option",
    "nom": "Right to buy or sell",
    "def": "A call gives its holder the right to buy an asset at the strike price. A put gives the right to sell. The holder pays a premium for that choice.",
    "sectionTitle": "US institutions & regulation",
    "accent": "var(--color-topic-blue)",
    "atlas": {},
    "guide": "/en/guides/read-dealer-gamma/"
  },
  {
    "slug": "delta",
    "sigle": "Delta",
    "nom": "An option’s sensitivity to its underlying asset",
    "def": "A delta of 0.5 means a $1 rise in the underlying would initially add about $0.50 to the option price, other things being equal.",
    "sectionTitle": "US institutions & regulation",
    "accent": "var(--color-topic-blue)",
    "atlas": {},
    "guide": "/en/guides/read-dealer-gamma/"
  },
  {
    "slug": "gamma",
    "sigle": "Gamma",
    "nom": "How quickly delta changes",
    "def": "Gamma measures the change in an option’s delta as the underlying price moves. It can be particularly high near the strike price close to expiry.",
    "sectionTitle": "US institutions & regulation",
    "accent": "var(--color-topic-blue)",
    "atlas": {},
    "guide": "/en/guides/read-dealer-gamma/"
  },
  {
    "slug": "gex",
    "sigle": "GEX",
    "nom": "Gamma exposure",
    "def": "An estimate of dealers’ net exposure to changes in option deltas. The direction of their hedging trades depends on which side of the options they hold.",
    "sectionTitle": "US institutions & regulation",
    "accent": "var(--color-topic-blue)",
    "atlas": {},
    "guide": "/en/guides/read-dealer-gamma/"
  },
  {
    "slug": "0dte",
    "sigle": "0DTE",
    "nom": "Zero days to expiration",
    "def": "Options that expire on the day they are traded. Close to the strike, a small move in the underlying can change the required hedge very quickly.",
    "sectionTitle": "US institutions & regulation",
    "accent": "var(--color-topic-blue)",
    "atlas": {},
    "guide": "/en/guides/read-dealer-gamma/"
  },
  {
    "slug": "put-call-ratio",
    "sigle": "Put/call ratio",
    "nom": "Put activity relative to calls",
    "def": "Put volume divided by call volume, or the equivalent ratio using open interest. A reading above 1 means puts outnumber calls on the chosen measure.",
    "sectionTitle": "US institutions & regulation",
    "accent": "var(--color-topic-blue)",
    "atlas": {},
    "guide": "/en/guides/read-dealer-gamma/"
  },
  {
    "slug": "gamma-squeeze",
    "sigle": "Gamma squeeze",
    "nom": "Hedging that amplifies a rally",
    "def": "Dealers who have sold calls may need to buy more of the underlying as its price rises. Their buying can push prices higher and trigger more hedging.",
    "sectionTitle": "US institutions & regulation",
    "accent": "var(--color-topic-blue)",
    "atlas": {},
    "guide": "/en/guides/read-dealer-gamma/"
  },
  {
    "slug": "cftc",
    "sigle": "CFTC",
    "nom": "Commodity Futures Trading Commission",
    "def": "The US federal regulator for futures, options on futures and much of the swaps market. It publishes the Commitments of Traders reports.",
    "sectionTitle": "US institutions & regulation",
    "accent": "var(--color-topic-blue)",
    "atlas": {}
  },
  {
    "slug": "mnpi",
    "sigle": "MNPI",
    "nom": "Material non-public information",
    "def": "Information unavailable to the public that a reasonable investor would consider important. Trading on it can breach securities law depending on how it was obtained and used.",
    "sectionTitle": "US institutions & regulation",
    "accent": "var(--color-topic-blue)",
    "atlas": {}
  },
  {
    "slug": "course-a-la-latence",
    "sigle": "Latency race",
    "nom": "Competition to react first",
    "def": "Trading firms invest in faster market data, communications and servers near exchanges to act on price-sensitive information ahead of competitors.",
    "sectionTitle": "US institutions & regulation",
    "accent": "var(--color-topic-blue)",
    "atlas": {}
  },
  {
    "slug": "sdn-list",
    "sigle": "SDN List",
    "nom": "Specially Designated Nationals and Blocked Persons List",
    "def": "The US Treasury’s Office of Foreign Assets Control lists sanctioned individuals and entities whose property is generally blocked within US jurisdiction.",
    "sectionTitle": "US institutions & regulation",
    "accent": "var(--color-topic-blue)",
    "atlas": {},
    "guide": "/en/guides/read-ofac-sdn-list/"
  },
  {
    "slug": "13f",
    "sigle": "Form 13F",
    "nom": "Institutional investment holdings",
    "def": "Managers meeting the $100 million threshold for covered securities report specified holdings quarterly, generally within 45 days of quarter-end. Readers see a dated snapshot of part of the portfolio.",
    "sectionTitle": "US institutions & regulation",
    "accent": "var(--color-topic-blue)",
    "atlas": {},
    "guide": "/en/guides/how-to-analyze-sec-13f-filings/"
  },
  {
    "slug": "form-4",
    "sigle": "Form 4",
    "nom": "Statement of changes in beneficial ownership",
    "def": "Directors, officers and certain holders of more than 10% of a class of equity securities generally report covered transactions to the SEC within two business days. Code P means an open-market or private purchase. D and I distinguish direct from indirect ownership.",
    "sectionTitle": "US institutions & regulation",
    "accent": "var(--color-topic-blue)",
    "atlas": {},
    "guide": "/en/guides/how-to-read-sec-form-4/"
  },
  {
    "slug": "13d",
    "sigle": "Schedule 13D",
    "nom": "Reporting a major beneficial ownership stake",
    "def": "Investors who acquire more than 5% of a covered equity class generally disclose their holdings, financing and intentions on this form unless they qualify for another reporting route.",
    "sectionTitle": "US institutions & regulation",
    "accent": "var(--color-topic-blue)",
    "atlas": {},
    "guide": "/en/guides/read-schedule-13d-13g-sec/"
  },
  {
    "slug": "13g",
    "sigle": "Schedule 13G",
    "nom": "Short-form ownership disclosure",
    "def": "Eligible institutional, passive and exempt investors can report holdings above 5% on a shorter form. Eligibility and deadlines depend on the investor’s status.",
    "sectionTitle": "US institutions & regulation",
    "accent": "var(--color-topic-blue)",
    "atlas": {},
    "guide": "/en/guides/read-schedule-13d-13g-sec/"
  },
  {
    "slug": "10-k",
    "sigle": "Form 10-K",
    "nom": "Annual report filed with the SEC",
    "def": "A detailed account of a company’s business, risks, management discussion and audited financial statements. The notes explain many of the figures in the accounts.",
    "sectionTitle": "US institutions & regulation",
    "accent": "var(--color-topic-blue)",
    "atlas": {},
    "guide": "/en/guides/how-to-read-10-k-sec/"
  },
  {
    "slug": "edgar",
    "sigle": "EDGAR",
    "nom": "Electronic Data Gathering, Analysis, and Retrieval",
    "def": "The SEC’s public filing system. Investors can find corporate accounts, registration statements, insider transactions and institutional holdings there.",
    "sectionTitle": "US institutions & regulation",
    "accent": "var(--color-topic-blue)",
    "atlas": {}
  },
  {
    "slug": "bls",
    "sigle": "BLS",
    "nom": "Bureau of Labor Statistics",
    "def": "The US statistical agency responsible for major employment, wage, inflation and productivity releases.",
    "sectionTitle": "US institutions & regulation",
    "accent": "var(--color-topic-blue)",
    "atlas": {}
  },
  {
    "slug": "nasaa",
    "sigle": "NASAA",
    "nom": "North American Securities Administrators Association",
    "def": "An association representing state, provincial and other securities regulators in the United States, Canada and Mexico.",
    "sectionTitle": "US institutions & regulation",
    "accent": "var(--color-topic-blue)",
    "atlas": {}
  },
  {
    "slug": "usaid",
    "sigle": "USAID",
    "nom": "US Agency for International Development",
    "def": "The US agency historically responsible for administering civilian foreign assistance, including development programmes and humanitarian aid.",
    "sectionTitle": "US institutions & regulation",
    "accent": "var(--color-topic-blue)",
    "atlas": {}
  },
  {
    "slug": "cips",
    "sigle": "CIPS",
    "nom": "Cross-Border Interbank Payment System",
    "def": "China’s infrastructure for clearing and settling international payments in renminbi. It links direct participants and institutions that use them as intermediaries.",
    "sectionTitle": "US institutions & regulation",
    "accent": "var(--color-topic-blue)",
    "atlas": {},
    "guide": "/en/analysis/renminbi-monetary-zone-asia/"
  },
  {
    "slug": "fsoc",
    "sigle": "FSOC",
    "nom": "Financial Stability Oversight Council",
    "def": "A council of US financial regulators that identifies threats to financial stability and coordinates responses across agencies.",
    "sectionTitle": "US institutions & regulation",
    "accent": "var(--color-topic-blue)",
    "atlas": {}
  },
  {
    "slug": "fhfa",
    "sigle": "FHFA",
    "nom": "Federal Housing Finance Agency",
    "def": "The US regulator overseeing the Federal Home Loan Banks, Fannie Mae and Freddie Mac. It has acted as conservator of Fannie Mae and Freddie Mac since 2008.",
    "sectionTitle": "US institutions & regulation",
    "accent": "var(--color-topic-blue)",
    "atlas": {},
    "guide": "/en/analysis/the-guarantee-nobody-signed/"
  },
  {
    "slug": "ofr",
    "sigle": "OFR",
    "nom": "Office of Financial Research",
    "def": "A US Treasury office that collects financial data and develops measures of systemic risk to support the Financial Stability Oversight Council.",
    "sectionTitle": "US institutions & regulation",
    "accent": "var(--color-topic-blue)",
    "atlas": {}
  },
  {
    "slug": "dfast",
    "sigle": "DFAST",
    "nom": "Dodd-Frank Act stress test",
    "def": "A quantitative assessment of how banks’ losses, earnings and capital ratios might change in a severe economic downturn.",
    "sectionTitle": "US institutions & regulation",
    "accent": "var(--color-topic-blue)",
    "atlas": {},
    "guide": "/en/guides/read-bank-stress-tests/"
  },
  {
    "slug": "ccar",
    "sigle": "CCAR",
    "nom": "Comprehensive Capital Analysis and Review",
    "def": "The Federal Reserve’s assessment of large banks’ capital planning, including their ability to absorb stress and continue operating after planned distributions.",
    "sectionTitle": "US institutions & regulation",
    "accent": "var(--color-topic-blue)",
    "atlas": {},
    "guide": "/en/guides/read-bank-stress-tests/"
  },
  {
    "slug": "scb",
    "sigle": "SCB",
    "nom": "Stress capital buffer",
    "def": "A US bank capital requirement based on the projected decline in its common equity Tier 1 ratio under stress, plus an add-on for planned dividends relative to risk-weighted assets. The minimum buffer is 2.5%.",
    "sectionTitle": "US institutions & regulation",
    "accent": "var(--color-topic-blue)",
    "atlas": {},
    "guide": "/en/guides/read-bank-stress-tests/"
  },
  {
    "slug": "ppnr",
    "sigle": "PPNR",
    "nom": "Pre-provision net revenue",
    "def": "A bank’s net interest income plus non-interest income less non-interest expenses. It measures earnings available to absorb credit provisions before tax.",
    "sectionTitle": "US institutions & regulation",
    "accent": "var(--color-topic-blue)",
    "atlas": {},
    "guide": "/en/guides/read-bank-stress-tests/"
  },
  {
    "slug": "lcr",
    "sigle": "LCR",
    "nom": "Liquidity coverage ratio",
    "def": "High-quality liquid assets divided by projected net cash outflows over 30 days of stress. A ratio of 100% means the buffer covers the modelled outflows.",
    "sectionTitle": "US institutions & regulation",
    "accent": "var(--color-topic-blue)",
    "atlas": {},
    "guide": "/en/guides/read-bank-health/"
  },
  {
    "slug": "hqla",
    "sigle": "HQLA",
    "nom": "High-quality liquid assets",
    "def": "Cash, central bank reserves and qualifying securities that banks can turn into cash quickly during stress. Eligibility rules and valuation discounts determine how much counts.",
    "sectionTitle": "US institutions & regulation",
    "accent": "var(--color-topic-blue)",
    "atlas": {},
    "guide": "/en/guides/read-bank-health/"
  },
  {
    "slug": "nsfr",
    "sigle": "NSFR",
    "nom": "Net stable funding ratio",
    "def": "Available stable funding divided by the stable funding required over a one-year horizon. The Basel standard calls for a ratio of at least 100%.",
    "sectionTitle": "US institutions & regulation",
    "accent": "var(--color-topic-blue)",
    "atlas": {},
    "guide": "/en/guides/read-bank-health/"
  },
  {
    "slug": "bale-iii",
    "sigle": "Basel III",
    "nom": "International banking standards",
    "def": "Post-2008 reforms raised capital and liquidity requirements, introduced buffers and limited leverage. National authorities implement the standards through domestic rules.",
    "sectionTitle": "US institutions & regulation",
    "accent": "var(--color-topic-blue)",
    "atlas": {},
    "guide": "/en/guides/read-bank-health/"
  },
  {
    "slug": "apr",
    "sigle": "RWA",
    "nom": "Risk-weighted assets",
    "def": "Exposures weighted by their assessed risk. Riskier assets generally count more heavily in the denominator of capital ratios such as common equity Tier 1.",
    "sectionTitle": "US institutions & regulation",
    "accent": "var(--color-topic-blue)",
    "atlas": {},
    "guide": "/en/guides/read-bank-health/"
  },
  {
    "slug": "aoci",
    "sigle": "AOCI",
    "nom": "Accumulated other comprehensive income",
    "def": "An equity account that includes unrealised gains and losses on available-for-sale securities. The treatment of these amounts in regulatory capital varies across banks.",
    "sectionTitle": "US institutions & regulation",
    "accent": "var(--color-topic-blue)",
    "atlas": {},
    "guide": "/en/guides/read-bank-health/"
  },
  {
    "slug": "htm-afs",
    "sigle": "HTM and AFS",
    "nom": "Held to maturity and available for sale",
    "def": "Two accounting categories for debt securities. HTM holdings generally appear at amortised cost, while AFS holdings reflect fair value. The classification affects where investors see market losses.",
    "sectionTitle": "US institutions & regulation",
    "accent": "var(--color-topic-blue)",
    "atlas": {},
    "guide": "/en/guides/read-bank-health/"
  },
  {
    "slug": "mni",
    "sigle": "NIM",
    "nom": "Net interest margin",
    "def": "Interest income less interest expense, divided by average interest-earning assets. It measures how much a bank earns on those assets after funding costs.",
    "sectionTitle": "US institutions & regulation",
    "accent": "var(--color-topic-blue)",
    "atlas": {},
    "guide": "/en/guides/read-bank-health/"
  },
  {
    "slug": "fdic",
    "sigle": "FDIC",
    "nom": "Federal Deposit Insurance Corporation",
    "def": "The US agency that insures eligible bank deposits, generally up to $250,000 per depositor, per insured bank and per ownership category. It also handles failed banks.",
    "sectionTitle": "US institutions & regulation",
    "accent": "var(--color-topic-blue)",
    "atlas": {},
    "guide": "/en/analysis/fdic-valorisations-faillites-banques-2023/"
  },
  {
    "slug": "occ",
    "sigle": "OCC",
    "nom": "Office of the Comptroller of the Currency",
    "def": "The US federal regulator that charters and supervises national banks and federal savings associations.",
    "sectionTitle": "US institutions & regulation",
    "accent": "var(--color-topic-blue)",
    "atlas": {},
    "guide": "/en/guides/map-genius-act-stablecoin-regulators/"
  },
  {
    "slug": "ncua",
    "sigle": "NCUA",
    "nom": "National Credit Union Administration",
    "def": "The US agency that charters and supervises federal credit unions and administers federal insurance for qualifying credit union deposits.",
    "sectionTitle": "US institutions & regulation",
    "accent": "var(--color-topic-blue)",
    "atlas": {}
  },
  {
    "slug": "fincen",
    "sigle": "FinCEN",
    "nom": "Financial Crimes Enforcement Network",
    "def": "The US Treasury’s financial intelligence unit. It receives and analyses reports from financial institutions and administers Bank Secrecy Act rules.",
    "sectionTitle": "US institutions & regulation",
    "accent": "var(--color-topic-blue)",
    "atlas": {},
    "guide": "/en/guides/map-genius-act-stablecoin-regulators/"
  },
  {
    "slug": "bsa",
    "sigle": "BSA",
    "nom": "Bank Secrecy Act",
    "def": "A 1970 US law underpinning anti-money laundering requirements. It requires covered institutions to keep records and report certain transactions.",
    "sectionTitle": "US institutions & regulation",
    "accent": "var(--color-topic-blue)",
    "atlas": {},
    "guide": "/en/guides/map-genius-act-stablecoin-regulators/"
  },
  {
    "slug": "aml",
    "sigle": "AML",
    "nom": "Anti-money laundering",
    "def": "Rules and controls for identifying customers, monitoring transactions and reporting suspicious activity to prevent illicit funds entering the financial system.",
    "sectionTitle": "US institutions & regulation",
    "accent": "var(--color-topic-blue)",
    "atlas": {}
  },
  {
    "slug": "sar",
    "sigle": "SAR",
    "nom": "Suspicious activity report",
    "def": "A confidential filing in which a financial institution alerts the authorities to suspicious activity. Investigators must assess the conduct behind the report.",
    "sectionTitle": "US institutions & regulation",
    "accent": "var(--color-topic-blue)",
    "atlas": {}
  },
  {
    "slug": "dns",
    "sigle": "DNS",
    "nom": "Domain Name System",
    "def": "A distributed directory that associates domain names with records such as server IP addresses. A resolver looks up the records an application needs to connect.",
    "sectionTitle": "Digital economy & data",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/analysis/quad9-france-bein-dns-blocking/"
  },
  {
    "slug": "blocage-dynamique",
    "sigle": "Dynamic blocking",
    "nom": "Court orders that cover additional services",
    "def": "A court can provide for new targets to be added after the initial ruling. Under French sports law, Arcom can notify intermediaries of additional services during the period covered by the order.",
    "sectionTitle": "Digital economy & data",
    "accent": "var(--color-signal)",
    "atlas": {},
    "guide": "/en/analysis/quad9-france-bein-dns-blocking/"
  },
];
