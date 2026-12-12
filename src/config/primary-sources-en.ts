import { primaryInstitutions, type PrimarySourceInstitution } from './primary-sources.ts';

type SourceText = Omit<PrimarySourceInstitution, 'slug' | 'url' | 'accent' | 'datasets'> & {
  datasets: Omit<PrimarySourceInstitution['datasets'][number], 'url'>[];
};

const descriptions: Record<string, SourceText> = {
  "doj-justice-americaine": {
    "name": "US Department of Justice and federal prosecutors",
    "shortName": "DOJ",
    "category": "Sanctions and financial crime",
    "description": "Federal prosecutors publish statements and court filings that describe alleged offences and the legal action they are seeking.",
    "why": "Start with the filing. It identifies the sums involved, the legal grounds and the precise order the prosecutor wants the court to make.",
    "readFor": [
      "Read the complaint attached to the announcement.",
      "Distinguish an asset freeze from seizure, a forfeiture request and a final judgment."
    ],
    "datasets": [
      {
        "name": "Southern District of New York, Iranian oil sales and USDT",
        "role": "Filing of a civil complaint involving roughly $61 million in USDT.",
        "cadence": "Event-driven",
        "delay": "Published 14 September 2026"
      },
      {
        "name": "Complaint 1:26-cv-08010, document 1",
        "role": "The 25-page complaint describes a proposed seizure, the alleged network, transfers, balances and freeze dates.",
        "cadence": "Court filing",
        "delay": "Filed 14 September 2026"
      }
    ],
    "limits": [
      "A complaint sets out one party’s allegations.",
      "A proposed seizure procedure may never have been carried out."
    ],
    "verification": [
      "Record the case number, date, page and paragraph.",
      "Seek responses from the parties.",
      "Check the docket for subsequent orders before reporting a final forfeiture."
    ],
    "related": [
      {
        "label": "Iranian oil and USDT",
        "href": "/en/analysis/iranian-oil-usdt-tether-seizure/"
      }
    ]
  },
  "gafi-fatf": {
    "name": "Financial Action Task Force",
    "shortName": "FATF",
    "category": "Financial crime and digital assets",
    "description": "FATF reports assess money laundering and terrorist financing risks and recommend safeguards for governments and businesses.",
    "why": "Look here for the risks that arise when people move digital assets through intermediaries or directly between wallets.",
    "readFor": [
      "Examine how stablecoin issuers control transfers and govern their systems.",
      "Compare international standards and good practice with local law."
    ],
    "datasets": [
      {
        "name": "Stablecoins and Unhosted Wallets",
        "role": "A study of stablecoins, self-hosted wallets and peer-to-peer transactions.",
        "cadence": "Special report",
        "delay": "Published 3 March 2026"
      }
    ],
    "limits": [
      "National law determines which obligations apply.",
      "Some figures come from private data providers whose methods and attribution matter."
    ],
    "verification": [
      "Check the date and distinguish recommendations from case studies.",
      "Track statistics back to the original study.",
      "Verify the rules in the jurisdiction concerned."
    ],
    "related": [
      {
        "label": "Glossary · stablecoin",
        "href": "/en/glossary/stablecoin/"
      },
      {
        "label": "Iranian oil and USDT",
        "href": "/en/analysis/iranian-oil-usdt-tether-seizure/"
      }
    ]
  },
  "sec-edgar": {
    "name": "SEC EDGAR",
    "shortName": "SEC",
    "category": "US securities disclosures",
    "description": "Search the US Securities and Exchange Commission’s archive for company reports, institutional holdings, insider trades and IPO filings.",
    "why": "The filing shows precisely what an issuer or investor disclosed, down to the footnotes and amendments.",
    "readFor": [
      "Compare company statements with market commentary.",
      "Read Form 13F and Form 4 directly.",
      "Find the document behind a quotation, capital raise or risk warning."
    ],
    "datasets": [
      {
        "name": "13F-HR",
        "role": "Institutional managers’ long positions at quarter-end.",
        "cadence": "Quarterly",
        "delay": "Up to 45 days after quarter-end"
      },
      {
        "name": "Form 4",
        "role": "Transactions disclosed by officers, directors and shareholders with stakes above 10%.",
        "cadence": "As filed",
        "delay": "Normally two business days"
      },
      {
        "name": "10-K / 10-Q / 8-K",
        "role": "Company reports, financial statements, risk factors and material events.",
        "cadence": "By filing requirement",
        "delay": "Varies by form"
      },
      {
        "name": "company_tickers.json",
        "role": "Matches SEC identifiers (CIKs) with issuers and ticker symbols.",
        "cadence": "SEC updates",
        "delay": "Variable"
      },
      {
        "name": "Investor.gov",
        "role": "SEC educational bulletins on financial products and their risks.",
        "cadence": "As published",
        "delay": "Check the bulletin date"
      }
    ],
    "limits": [
      "Form 13F omits short positions and many derivatives and foreign holdings.",
      "Filings can arrive late or be amended.",
      "Holdings alone rarely explain the investor’s strategy."
    ],
    "verification": [
      "Keep the form type, filing date and Central Index Key (CIK).",
      "Compare amendments with the original.",
      "Check figures copied by commercial databases against EDGAR."
    ],
    "related": [
      {
        "label": "13FLOW",
        "href": "/en/methodology/13flow/"
      },
      {
        "label": "Guide to Form 13F",
        "href": "/en/guides/how-to-analyze-sec-13f-filings/"
      },
      {
        "label": "Guide to Form 4",
        "href": "/en/guides/how-to-read-sec-form-4/"
      },
      {
        "label": "Guide to Form 10-K",
        "href": "/en/guides/how-to-read-10-k-sec/"
      }
    ]
  },
  "federal-reserve-fred": {
    "name": "Federal Reserve and FRED",
    "shortName": "Fed / FRED",
    "category": "US macroeconomics and liquidity",
    "description": "Federal Reserve releases and the St. Louis Fed’s FRED database cover interest rates, employment, inflation, bank reserves and credit.",
    "why": "FRED brings many official series together. The original producer determines how each observation is defined and measured.",
    "readFor": [
      "Follow changes in the US economy over time.",
      "Compare rates and balance sheet data with jobs, credit and prices.",
      "Check dashboard scores against the underlying series."
    ],
    "datasets": [
      {
        "name": "FRED series",
        "role": "Economic activity, employment, rates, inflation and financial conditions.",
        "cadence": "By series",
        "delay": "Depends on the original release"
      },
      {
        "name": "Federal Reserve statistical releases",
        "role": "Official balance sheet, monetary statistics and releases.",
        "cadence": "Daily to monthly",
        "delay": "Variable"
      },
      {
        "name": "Liberty Street Economics",
        "role": "New York Fed research on repo markets, money markets and financial stability.",
        "cadence": "As published",
        "delay": "Publication date"
      }
    ],
    "limits": [
      "FRED often republishes other institutions’ data.",
      "Revisions matter in historical tests.",
      "Monthly figures can miss a shock that unfolds in hours."
    ],
    "verification": [
      "Record the series identifier and observation date.",
      "Check units, frequency and seasonal adjustment.",
      "Reconstruct the vintage available at the time when testing a past decision."
    ],
    "related": [
      {
        "label": "US Macro",
        "href": "/en/methodology/us-macro/"
      },
      {
        "label": "Liquidity",
        "href": "/en/guides/read-net-liquidity-tga-rrp/"
      },
      {
        "label": "Glossary · FFR",
        "href": "/en/glossary/ffr/"
      },
      {
        "label": "Glossary · SOFR",
        "href": "/en/glossary/sofr/"
      }
    ]
  },
  "bis": {
    "name": "Bank for International Settlements",
    "shortName": "BIS",
    "category": "Global financial stability",
    "description": "The BIS publishes international statistics on banking, debt, derivatives and payments, alongside research on monetary policy and financial stability.",
    "why": "Its cross-border data help trace how dollar funding, leverage and non-bank finance connect markets in different countries.",
    "readFor": [
      "Look for balance sheet risks that prices may miss.",
      "Compare lending, debt and derivatives exposures.",
      "Read central bank research alongside market reports."
    ],
    "datasets": [
      {
        "name": "BIS statistics",
        "role": "International banking, debt, derivatives and payment statistics.",
        "cadence": "Quarterly to annual",
        "delay": "Variable"
      },
      {
        "name": "BIS Quarterly Review",
        "role": "Analysis of financial markets and sources of vulnerability worldwide.",
        "cadence": "Quarterly",
        "delay": "Publication date"
      },
      {
        "name": "Working Papers",
        "role": "Research on financial stability, monetary policy, credit and market infrastructure.",
        "cadence": "As published",
        "delay": "Publication date"
      }
    ],
    "limits": [
      "Aggregate tables can conceal individual exposures.",
      "Reporting lags limit their usefulness during a fast-moving crisis.",
      "Pair the structural picture with recent market data."
    ],
    "verification": [
      "Identify the table and period.",
      "Distinguish official statistics from research papers and commentary.",
      "Check orders of magnitude against IMF, FSB or national figures."
    ],
    "related": [
      {
        "label": "Private credit",
        "href": "/en/guides/read-private-credit-risk/"
      },
      {
        "label": "Glossary · BIS",
        "href": "/en/glossary/bis/"
      },
      {
        "label": "Glossary · basis trade",
        "href": "/en/glossary/basis-trade/"
      }
    ]
  },
  "imf": {
    "name": "International Monetary Fund",
    "shortName": "IMF",
    "category": "Global economy and debt",
    "description": "The IMF publishes national and international data on debt, reserves, external balances and growth, alongside country assessments and financial stability reports.",
    "why": "Use consistent definitions to compare the constraints facing countries with different currencies and funding needs.",
    "readFor": [
      "Compare sovereign debt and reserves.",
      "Examine the balance of payments and forecasts.",
      "Test geopolitical claims against measurable economic constraints."
    ],
    "datasets": [
      {
        "name": "IMF Data",
        "role": "International economic and financial time series.",
        "cadence": "By database",
        "delay": "Variable"
      },
      {
        "name": "Global Financial Stability Report",
        "role": "Assessment of risks to global financial stability.",
        "cadence": "Twice a year",
        "delay": "Publication date"
      },
      {
        "name": "World Economic Outlook",
        "role": "Economic forecasts and country scenarios.",
        "cadence": "Twice a year",
        "delay": "Publication date"
      }
    ],
    "limits": [
      "National submissions can change after revisions.",
      "Projections depend on assumptions.",
      "Countries may report different sectors or accounting boundaries."
    ],
    "verification": [
      "Name the database, edition and period.",
      "Label observations, projections and commentary separately.",
      "Check sensitive figures with central banks, finance ministries or the BIS."
    ],
    "related": [
      {
        "label": "Glossary · IMF",
        "href": "/en/glossary/fmi/"
      },
      {
        "label": "De-dollarisation",
        "href": "/en/analysis/de-dollarisation-narrative-vs-numbers/"
      },
      {
        "label": "Private credit",
        "href": "/en/guides/read-private-credit-risk/"
      }
    ]
  },
  "fsb-ofr": {
    "name": "Financial Stability Board and Office of Financial Research",
    "shortName": "FSB / OFR",
    "category": "Systemic risk and non-bank finance",
    "description": "The FSB and the US Office of Financial Research track leverage and links between banks, funds, insurers and markets.",
    "why": "Their work helps identify how losses in one part of the financial system could reach another.",
    "readFor": [
      "Investigate private credit and non-bank lending.",
      "Identify shared counterparties or funding pressures.",
      "Compare a suspected risk with institutional monitoring."
    ],
    "datasets": [
      {
        "name": "FSB publications",
        "role": "Research on non-bank finance, stability and international regulation.",
        "cadence": "As published",
        "delay": "Publication date"
      },
      {
        "name": "OFR data & monitors",
        "role": "US financial risk indicators and monitoring tools.",
        "cadence": "Varies",
        "delay": "Variable"
      },
      {
        "name": "Annual reports",
        "role": "Institutional assessments of vulnerabilities across the financial system.",
        "cadence": "Annual",
        "delay": "Publication date"
      }
    ],
    "limits": [
      "Published reports rarely disclose every position.",
      "Data often lag market developments.",
      "Global totals can obscure local vulnerabilities."
    ],
    "verification": [
      "Cite the report and publication date.",
      "Separate quantitative findings from policy recommendations.",
      "Compare with BIS, IMF, SEC or domestic data."
    ],
    "related": [
      {
        "label": "Private credit",
        "href": "/en/guides/read-private-credit-risk/"
      },
      {
        "label": "Glossary · FSB",
        "href": "/en/glossary/fsb/"
      },
      {
        "label": "Glossary · OFR",
        "href": "/en/glossary/ofr/"
      }
    ]
  },
  "ecb-eurostat": {
    "name": "ECB Data Portal and Eurostat",
    "shortName": "ECB / Eurostat",
    "category": "Euro area economy",
    "description": "The ECB tracks financial conditions, while Eurostat measures prices, production, jobs and spending across Europe.",
    "why": "Reading the two together shows whether a change in financial markets has reached households or businesses.",
    "readFor": [
      "Follow rates, spreads, money, credit and the ECB’s financial stress indicator.",
      "Examine inflation, production, employment, retail sales and sentiment.",
      "Allow for different release schedules."
    ],
    "datasets": [
      {
        "name": "ECB Data Portal",
        "role": "Policy rates, €STR, the composite indicator of systemic stress, money, credit and sovereign yields.",
        "cadence": "By series",
        "delay": "Variable"
      },
      {
        "name": "Eurostat",
        "role": "Harmonised inflation, industrial output, retail sales, unemployment, business failures and confidence.",
        "cadence": "Monthly to quarterly",
        "delay": "By release"
      },
      {
        "name": "ECB reference exchange rates",
        "role": "Reference exchange rates, including rates used to calculate the dollar-yen cross rate.",
        "cadence": "Business days",
        "delay": "Same business day"
      }
    ],
    "limits": [
      "Economic data arrive later and may be revised.",
      "Euro area averages can hide differences between countries.",
      "Market indicators respond faster than official statistics."
    ],
    "verification": [
      "Keep the series code and frequency.",
      "Check seasonal adjustment.",
      "Review revisions before comparing snapshots."
    ],
    "related": [
      {
        "label": "Euro Macro",
        "href": "/en/methodology/euro-macro/"
      },
      {
        "label": "Yen Carry",
        "href": "/en/methodology/yen-carry/"
      },
      {
        "label": "Glossary · ECB",
        "href": "/en/glossary/bce/"
      }
    ]
  },
  "cftc": {
    "name": "Commodity Futures Trading Commission",
    "shortName": "CFTC",
    "category": "Futures positioning",
    "description": "The CFTC’s Commitments of Traders reports show how different groups of traders position themselves in currency, energy and other futures markets.",
    "why": "When many traders take the same side of a market, a sharp move can force them to unwind positions together.",
    "readFor": [
      "Identify crowded speculative trades.",
      "Compare positioning with rates and prices for the yen, oil or gas.",
      "Consider who might have to exit a trade."
    ],
    "datasets": [
      {
        "name": "Commitments of Traders",
        "role": "Futures positions grouped by participant category.",
        "cadence": "Weekly",
        "delay": "Several days"
      },
      {
        "name": "Historical compressed files",
        "role": "Downloadable historical files for long series and backtesting.",
        "cadence": "Weekly",
        "delay": "Several days"
      }
    ],
    "limits": [
      "Coverage excludes much over-the-counter activity and bank exposure.",
      "Weekly figures arrive with a lag.",
      "A reporting category tells you little about a particular investor’s motives."
    ],
    "verification": [
      "Check the contract, market, reporting date and report format.",
      "Avoid double-counting micro and standard contracts.",
      "Compare positioning with price and volatility."
    ],
    "related": [
      {
        "label": "Yen Carry",
        "href": "/en/methodology/yen-carry/"
      },
      {
        "label": "Energy",
        "href": "/en/methodology/energie/"
      },
      {
        "label": "Glossary · CFTC",
        "href": "/en/glossary/cftc/"
      }
    ]
  },
  "dgfip-legifrance": {
    "name": "DGFiP and Légifrance",
    "shortName": "DGFiP / Légifrance",
    "category": "French tax and law",
    "description": "The French tax authority publishes practical guidance. Légifrance provides legislation, regulations, court decisions and the official gazette.",
    "why": "Compare the instructions taxpayers receive with the law in force on the date that matters.",
    "readFor": [
      "Check deadlines, forms and tax procedures.",
      "Retrieve a dated version of a law, decree or order.",
      "Read official statements alongside the provisions they describe."
    ],
    "datasets": [
      {
        "name": "DGFiP guidance",
        "role": "Tax services, official guides, registers and forms for individuals and businesses.",
        "cadence": "As published",
        "delay": "By document"
      },
      {
        "name": "Légifrance",
        "role": "Consolidated codes, legislation, court decisions and the official gazette.",
        "cadence": "As published",
        "delay": "Official publication"
      }
    ],
    "limits": [
      "Guidance explains the procedure. The legal text determines the rule.",
      "Consolidated texts change over time.",
      "A public register can confirm status while revealing little about ownership, volumes or technical dependencies."
    ],
    "verification": [
      "Record the access date and legal version.",
      "Identify whether the source is guidance, a register or a legal provision.",
      "Check dates on downloadable files, especially when the register changes regularly."
    ],
    "related": [
      {
        "label": "The cost of electronic invoicing, part 1",
        "href": "/en/analysis/the-great-e-invoicing-toll-1-the-severed-public-portal/"
      },
      {
        "label": "The cost of electronic invoicing, part 2",
        "href": "/en/analysis/the-great-e-invoicing-toll-2-147-platforms-how-many-pipes/"
      },
      {
        "label": "Primary sources",
        "href": "/en/sources/"
      }
    ]
  },
  "eia-energy": {
    "name": "US Energy Information Administration",
    "shortName": "EIA",
    "category": "Energy",
    "description": "US public statistics cover oil and gas inventories, production, consumption and prices, with short-term forecasts of supply and demand.",
    "why": "These series help distinguish rising prices from physical shortages or a drawdown in stocks.",
    "readFor": [
      "Follow oil and gas production and inventories.",
      "Compare forecast prices and supply with subsequent developments.",
      "Look for changes in physical availability."
    ],
    "datasets": [
      {
        "name": "Petroleum & other liquids",
        "role": "Oil inventories, production, consumption and prices.",
        "cadence": "Weekly to monthly",
        "delay": "Variable"
      },
      {
        "name": "Natural gas",
        "role": "Gas production, storage, consumption and prices.",
        "cadence": "Weekly to monthly",
        "delay": "Variable"
      },
      {
        "name": "Short-Term Energy Outlook",
        "role": "Short-term scenarios for energy prices, supply and demand.",
        "cadence": "Monthly",
        "delay": "Publication date"
      }
    ],
    "limits": [
      "International markets require additional sources.",
      "Physical data follow their own release and revision schedules.",
      "The Short-Term Energy Outlook contains projections."
    ],
    "verification": [
      "Identify the exact series or report.",
      "Separate market observations, inventory estimates and forecasts.",
      "Compare international events with IEA, GIE, Kpler or national data where available."
    ],
    "related": [
      {
        "label": "Energy",
        "href": "/en/methodology/energie/"
      },
      {
        "label": "Glossary · EIA",
        "href": "/en/glossary/eia/"
      },
      {
        "label": "Glossary · WTI",
        "href": "/en/glossary/wti/"
      }
    ]
  },
  "treasury-tic": {
    "name": "Treasury International Capital",
    "shortName": "TIC",
    "category": "Cross-border flows and US debt",
    "description": "US Treasury reports track foreign holdings and international purchases and sales of US securities.",
    "why": "These data help test claims about foreign demand for Treasuries, the dollar’s international role and shifts in capital flows.",
    "readFor": [
      "Compare holdings with recent purchases.",
      "Check geopolitical claims against recorded flows.",
      "Investigate overseas demand for dollar assets."
    ],
    "datasets": [
      {
        "name": "Major foreign holders",
        "role": "Foreign holdings of US Treasury securities by country.",
        "cadence": "Monthly",
        "delay": "Variable"
      },
      {
        "name": "TIC flows",
        "role": "Cross-border purchases and sales of US securities.",
        "cadence": "Monthly",
        "delay": "Variable"
      },
      {
        "name": "Treasury TIC system",
        "role": "Official documentation for Treasury International Capital statistics.",
        "cadence": "Documentation",
        "delay": "Treasury publication date"
      }
    ],
    "limits": [
      "The recorded country can be the custodian’s location.",
      "Monthly totals can hide trades within the month.",
      "Financial centres can obscure the final investor’s identity."
    ],
    "verification": [
      "Specify whether you are citing a balance or a flow.",
      "Check how holdings are attributed.",
      "Compare with Fed data, IMF reserve figures and market evidence."
    ],
    "related": [
      {
        "label": "De-dollarisation",
        "href": "/en/analysis/de-dollarisation-narrative-vs-numbers/"
      },
      {
        "label": "Liquidity",
        "href": "/en/guides/read-net-liquidity-tga-rrp/"
      },
      {
        "label": "Glossary · DTS",
        "href": "/en/glossary/dts/"
      }
    ]
  },
  "bls-bea": {
    "name": "Bureau of Labor Statistics and Bureau of Economic Analysis",
    "shortName": "BLS / BEA",
    "category": "US prices, employment and GDP",
    "description": "BLS and BEA releases cover inflation, payrolls, wages, productivity, household income, spending and the national accounts.",
    "why": "The detailed tables help distinguish an increase in prices from a change in real demand or income.",
    "readFor": [
      "Check CPI, jobs, wages and productivity.",
      "Read GDP and PCE tables directly.",
      "Compare components to identify the source of a change."
    ],
    "datasets": [
      {
        "name": "BLS CPI / Employment",
        "role": "Consumer prices, payrolls, unemployment, pay and productivity.",
        "cadence": "Monthly to quarterly",
        "delay": "Official calendar"
      },
      {
        "name": "BEA NIPA / PCE / GDP",
        "role": "National accounts, GDP, consumer prices, income and spending.",
        "cadence": "Monthly to quarterly",
        "delay": "Official calendar"
      }
    ],
    "limits": [
      "Revisions can be substantial.",
      "Changes in the mix of workers or products can move averages.",
      "Headline figures need context."
    ],
    "verification": [
      "Identify the table or series.",
      "Distinguish initial estimates and revisions.",
      "Check the components and seasonal adjustments."
    ],
    "related": [
      {
        "label": "US Macro",
        "href": "/en/methodology/us-macro/"
      },
      {
        "label": "Glossary · BLS",
        "href": "/en/glossary/bls/"
      },
      {
        "label": "Glossary · CPI",
        "href": "/en/glossary/cpi/"
      },
      {
        "label": "Glossary · PCE",
        "href": "/en/glossary/pce/"
      }
    ]
  },
  "bank-of-japan-mof": {
    "name": "Bank of Japan and Japan’s Ministry of Finance",
    "shortName": "BoJ / MOF",
    "category": "Yen and foreign exchange intervention",
    "description": "Japanese official sources document monetary policy, central bank operations, yen markets and foreign exchange intervention.",
    "why": "Currency movements alone cannot tell you whether the Japanese authorities acted. Look for an official record of the transaction.",
    "readFor": [
      "Read policy decisions and supporting statements.",
      "Check intervention records.",
      "Compare positioning and rates with the risk of investors unwinding yen-funded trades."
    ],
    "datasets": [
      {
        "name": "BoJ monetary policy",
        "role": "Policy decisions, statements, minutes and outlook reports.",
        "cadence": "Bank of Japan calendar",
        "delay": "Official publication"
      },
      {
        "name": "BoJ statistics",
        "role": "Rates, operations, the balance sheet, money markets and financial statistics.",
        "cadence": "Daily to monthly",
        "delay": "By series"
      },
      {
        "name": "Foreign exchange intervention operations",
        "role": "Finance ministry records of Japanese foreign exchange intervention.",
        "cadence": "Monthly or by operation",
        "delay": "Ministry release date"
      }
    ],
    "limits": [
      "The finance ministry decides on intervention and the central bank acts on its behalf.",
      "Detailed figures can arrive later.",
      "Officials sometimes signal an intention before taking action."
    ],
    "verification": [
      "Cite policy statements, central bank data and ministry figures separately.",
      "Check both operation and release dates.",
      "Compare CFTC positions, rates and USD/JPY before attributing a move to forced selling."
    ],
    "related": [
      {
        "label": "Yen Carry",
        "href": "/en/methodology/yen-carry/"
      },
      {
        "label": "Glossary · BoJ",
        "href": "/en/glossary/boj/"
      },
      {
        "label": "Glossary · MOF",
        "href": "/en/glossary/mof/"
      }
    ]
  },
  "treasury-fiscal-data": {
    "name": "US Treasury Fiscal Data",
    "shortName": "Treasury Fiscal Data",
    "category": "Federal cash, borrowing and debt",
    "description": "The Treasury publishes daily cash balances, debt outstanding, receipts, spending and auction data.",
    "why": "Fiscal Data shows the Treasury’s own accounts. Read it alongside TIC reports on international demand for US securities.",
    "readFor": [
      "Track the Treasury General Account and daily receipts and payments.",
      "Verify issuance and debt figures.",
      "Examine how Treasury cash flows interact with bank reserves."
    ],
    "datasets": [
      {
        "name": "Daily Treasury Statement",
        "role": "Treasury balances, receipts, spending and daily operations.",
        "cadence": "Business days",
        "delay": "Official publication"
      },
      {
        "name": "Debt to the Penny",
        "role": "Outstanding US federal debt.",
        "cadence": "Business days",
        "delay": "Official publication"
      },
      {
        "name": "Treasury securities auctions",
        "role": "Auction dates, results and security terms.",
        "cadence": "By auction",
        "delay": "Official publication"
      }
    ],
    "limits": [
      "Daily balances fluctuate sharply.",
      "Treasury figures alone cannot measure bank reserves.",
      "Issuance schedules matter alongside market conditions and Fed policy."
    ],
    "verification": [
      "Identify the dataset, reporting date and units.",
      "Distinguish cash balances, gross debt and budget flows.",
      "Compare with the Fed’s H.4.1 release, reverse repos and reserves."
    ],
    "related": [
      {
        "label": "Liquidity",
        "href": "/en/guides/read-net-liquidity-tga-rrp/"
      },
      {
        "label": "Glossary · TGA",
        "href": "/en/glossary/tga/"
      },
      {
        "label": "Glossary · DTS",
        "href": "/en/glossary/dts/"
      }
    ]
  },
  "congress-govinfo-cbo": {
    "name": "Congress.gov, GovInfo and the Congressional Budget Office",
    "shortName": "Congress / CBO",
    "category": "US legislation and public finances",
    "description": "Congressional records, official government publications and budget estimates document how a policy proposal changes on its way to becoming law.",
    "why": "Read the exact bill, check its progress through Congress and compare political claims with the CBO’s estimate of the cost.",
    "readFor": [
      "Retrieve the relevant text and amendments.",
      "Check the Congressional Record or Federal Register.",
      "Find the estimated effect on the budget."
    ],
    "datasets": [
      {
        "name": "Congress.gov legislation",
        "role": "Bills, amendments, sponsors, legislative status and action history.",
        "cadence": "As proceedings unfold",
        "delay": "Official publication"
      },
      {
        "name": "GovInfo",
        "role": "Federal Register, Congressional Record, public laws and government documents.",
        "cadence": "As published",
        "delay": "Official publication"
      },
      {
        "name": "CBO cost estimates",
        "role": "Budget estimates and economic analysis of legislation.",
        "cadence": "As estimates appear",
        "delay": "Variable"
      }
    ],
    "limits": [
      "Versions can change between votes.",
      "The CBO’s estimate may appear after the debate.",
      "Introduction, passage and implementation are distinct events."
    ],
    "verification": [
      "Record the bill number, chamber, version and date.",
      "Distinguish a procedural vote, enacted legislation and final regulations.",
      "Check deficit, revenue and spending claims against CBO estimates."
    ],
    "related": [
      {
        "label": "US politics",
        "href": "/en/subjects/politique-us/"
      },
      {
        "label": "CLARITY Act",
        "href": "/en/analysis/the-clarity-act-us-crypto-regulation/"
      },
      {
        "label": "GENIUS Act",
        "href": "/en/guides/read-stablecoins-genius-act/"
      }
    ]
  },
  "usgs-blm-gsa": {
    "name": "US Geological Survey, BLM and GSA",
    "shortName": "USGS / BLM",
    "category": "Minerals and federal assets",
    "description": "US agencies publish mineral production estimates and records of the former Federal Helium System’s assets and sale.",
    "why": "The USGS explains how it estimates production. The Bureau of Land Management and General Services Administration document the assets and their transfer.",
    "readFor": [
      "Check annual production by country and worldwide.",
      "Separate reserves, storage and deliverable volumes.",
      "Reconstruct the sale timeline and identify the assets involved."
    ],
    "datasets": [
      {
        "name": "Mineral Commodity Summaries, Helium",
        "role": "Annual helium production and reserve estimates, with market context.",
        "cadence": "Annual",
        "delay": "The year after the period covered"
      },
      {
        "name": "Federal Helium System sale",
        "role": "The Bureau of Land Management’s announcement of the sale to Messer.",
        "cadence": "Event-driven",
        "delay": "Official publication"
      },
      {
        "name": "Federal Helium System assets",
        "role": "The General Services Administration’s description of the reservoir, plant, pipeline and other assets offered for sale.",
        "cadence": "Event-driven",
        "delay": "Official publication"
      }
    ],
    "limits": [
      "Rounding and revisions affect USGS estimates.",
      "Sale records cannot establish the volume available for sale at a later date.",
      "Geological resources, stored gas and deliveries measure different things."
    ],
    "verification": [
      "Keep the reference year, publication year, units and physical state.",
      "Distinguish production, capacity, exports, reserves and stocks.",
      "Cite the specific BLM or GSA record for each transaction or asset."
    ],
    "related": [
      {
        "label": "The helium investigation",
        "href": "/en/analysis/helium-geopolitics-birthday-balloon/"
      },
      {
        "label": "Geopolitics and energy",
        "href": "/en/subjects/geopolitique-energie/"
      },
      {
        "label": "Primary sources",
        "href": "/en/sources/"
      }
    ]
  },
  "world-bank-oecd": {
    "name": "World Bank and OECD",
    "shortName": "World Bank / OECD",
    "category": "International comparisons and development",
    "description": "The World Bank and OECD publish country data on output, income, trade, productivity, debt, development and energy.",
    "why": "Their historical series complement IMF and BIS figures and help check whether one country’s experience is typical.",
    "readFor": [
      "Compare countries over long periods.",
      "Check development, productivity, trade and debt indicators.",
      "Test national findings against international data."
    ],
    "datasets": [
      {
        "name": "World Bank Open Data",
        "role": "Economic, development, trade, debt and energy indicators by country.",
        "cadence": "By indicator",
        "delay": "Variable"
      },
      {
        "name": "World Development Indicators",
        "role": "Country time series and development statistics.",
        "cadence": "Varies",
        "delay": "Variable"
      },
      {
        "name": "Financial Intermediary Funds, TFFF",
        "role": "The Tropical Forests Forever Facility and the World Bank’s role as trustee, distinct from the TFIF investment fund.",
        "cadence": "Institutional updates",
        "delay": "Record the access date"
      },
      {
        "name": "OECD Data Explorer",
        "role": "Productivity, national accounts, employment, prices, trade and debt.",
        "cadence": "By series",
        "delay": "Variable"
      }
    ],
    "limits": [
      "Revisions and changes in national methods can break a series.",
      "Some releases lag by years.",
      "Check the base year, units and purchasing power adjustments.",
      "A fund description explains the trustee’s role without guaranteeing future payments or returns."
    ],
    "verification": [
      "Record the indicator code, country, period and unit.",
      "Label observations, estimates and projections.",
      "Cross-check with the IMF, central banks or national statistics offices."
    ],
    "related": [
      {
        "label": "De-dollarisation",
        "href": "/en/analysis/de-dollarisation-narrative-vs-numbers/"
      },
      {
        "label": "Macroeconomics and central banks",
        "href": "/en/subjects/macro-banques-centrales/"
      },
      {
        "label": "Primary sources",
        "href": "/en/sources/"
      }
    ]
  }
};

export const primaryInstitutionsEn: PrimarySourceInstitution[] = primaryInstitutions.map(source => {
  const copy = descriptions[source.slug];
  if (!copy || copy.datasets.length !== source.datasets.length || copy.related.length !== source.related.length) {
    throw new Error(`Incomplete English source guide: ${source.slug}`);
  }
  return {
    ...source, ...copy,
    datasets: copy.datasets.map((dataset, index) => ({ ...dataset, url: source.datasets[index].url })),
  };
});

export const primarySourceUrlEn = (slug: string) => `/en/sources/${slug}/`;
