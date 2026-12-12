import { topics, type Topic } from './topics.ts';
import { monitoringForTopic, type TopicMonitoring } from './topic-monitoring.ts';

type EnglishSubject = {
  label: string;
  blurb: string;
  question: string;
  watch: string[];
  counterSignals: string[];
  checkpoints: [label: string, cadence: string, detail: string][];
};

// The French and English subject pages share the same source URLs and the
// same article selection, including any title-specific editorial choices.
const copy: Record<string, EnglishSubject> = {
  'credit-prive': {
    label: 'Private credit and private equity',
    blurb: 'A fund can report a steady net asset value while its investors struggle to get their money back. We look at how funds price private assets and when they can restrict withdrawals.',
    question: 'For loans that rarely trade, how much of the yield compensates investors for credit risk, borrowing and the wait for their money?',
    watch: [
      'Compare the values funds report with recent trades and the prices they actually get when they sell.',
      'Look for borrowers adding interest to their debt, renegotiating loan terms or missing payments on some obligations.',
      'Check whether funds can meet redemption requests and when they can impose withdrawal limits.',
    ],
    counterSignals: [
      'Borrowers can refinance consistently without having to make bigger concessions to lenders.',
      'Funds sell assets at prices close to their most recent valuations.',
    ],
    checkpoints: [
      ['Business development companies and listed fund managers', 'Quarterly and after major events', 'Forms 10-Q, 10-K and 8-K disclose portfolios, loans no longer accruing interest, valuations, leverage and liquidity.'],
      ['Lending outside the banking system', 'As published', 'The Financial Stability Board examines borrowing and financial connections across private markets.'],
    ],
  },
  'liquidite-repo': {
    label: 'Liquidity, repo and collateral',
    blurb: 'The US Treasury can move cash out of the banking system even as the Federal Reserve leaves rates unchanged. Follow bank reserves, the Treasury’s cash account and rates on secured overnight loans.',
    question: 'Who has the cash, which securities back the loans and how can a funding squeeze spread to other markets?',
    watch: [
      'Compare bank reserves with movements in the Treasury General Account and changes in the Fed’s balance sheet.',
      'Track repo rates against policy rates and check how much room dealers have to finance new positions.',
      'Which securities do lenders accept as collateral, and how easily can borrowers obtain them?',
    ],
    counterSignals: [
      'Repo rates stay close to the rates the Fed sets, even on busy settlement dates.',
      'The market absorbs new Treasury borrowing with little impact on bank reserves.',
    ],
    checkpoints: [
      ['Federal Reserve balance sheet (H.4.1)', 'Every Thursday', 'Fed assets, bank reserves, overnight reverse repos and other sources and uses of cash.'],
      ['Daily Treasury Statement', 'Each business day', 'The Treasury’s cash balance, receipts, payments and financing activity.'],
      ['Secured Overnight Financing Rate (SOFR)', 'Each business day', 'Rates and trading volumes in the dollar repo market.'],
    ],
  },
  'ormuz-petrole': {
    label: 'The Strait of Hormuz and oil markets',
    blurb: 'A threat to shipping through Hormuz can push up oil prices before a cargo goes missing. Follow the shipments of crude and liquefied natural gas, freight bills and the cost to importing countries.',
    question: 'How much of a price shock comes from lost supply, higher freight and insurance bills or the premium buyers pay for risk?',
    watch: [
      'Check which shipments have actually stopped and how much oil they carried.',
      'Track freight rates, war risk insurance premiums and the availability of ships.',
      'Look at commercial inventories, spare refining capacity and releases from strategic stocks.',
    ],
    counterSignals: [
      'Export volumes hold up even as traders charge a higher risk premium.',
      'Freight and insurance costs ease as the oil futures market also shows less pressure on prompt supply.',
    ],
    checkpoints: [
      ['Weekly Petroleum Status Report', 'Weekly', 'US inventories, production, refinery activity and imports.'],
      ['Monthly Oil Market Report', 'Monthly', 'OPEC’s assessment of world oil supply, demand and production capacity.'],
    ],
  },
  'regulation-crypto-us': {
    label: 'The CLARITY Act and US crypto regulation',
    blurb: 'Which US regulator oversees a digital asset? We compare drafts of the CLARITY Act, look for conflicts of interest and examine how the legislation fits with the rules for stablecoins.',
    question: 'Which version is before Congress, how far has it progressed and where might regulators’ powers overlap?',
    watch: [
      'Read the latest public text and compare the House and Senate versions.',
      'Check how the bill divides responsibilities among the SEC, the CFTC, banking regulators and the states.',
      'If the bill passes, follow the implementing rules, deadlines and exemptions.',
    ],
    counterSignals: [
      'There is no agreed text yet, or the congressional calendar leaves too little time for the advertised timetable.',
      'Committees or regulators still disagree on how the rules should work.',
    ],
    checkpoints: [
      ['Bills, amendments and legislative action', 'At each legislative step', 'Check the official text of each version and its progress through Congress.'],
      ['Proposed and final rules', 'Each business day', 'Federal agencies publish requests for comment and rules implementing legislation.'],
    ],
  },
  'macro-banques-centrales': {
    label: 'Macroeconomics and central banks',
    blurb: 'Read the inflation figures that inform decisions at the Fed and the ECB. We compare US consumer prices and personal consumption expenditure data with Europe’s harmonised price index, then look at rates and central bank balance sheets.',
    question: 'Do the latest releases support the prevailing market view on inflation, interest rates and central bank asset holdings?',
    watch: [
      'Which price rises persist, and how far does headline inflation differ from market expectations?',
      'Track how financial conditions affect jobs, lending and economic activity.',
      'Follow central bank asset holdings and the reserves available to commercial banks.',
    ],
    counterSignals: [
      'Several measures show inflation slowing across a broad range of goods and services.',
      'Credit conditions ease while inflation stays under control.',
    ],
    checkpoints: [
      ['Federal Open Market Committee meetings', 'Official schedule', 'Rate decisions, projections, press conferences and meeting minutes.'],
      ['US prices and employment', 'Monthly', 'Consumer and producer prices, payrolls, job openings and labour turnover.'],
      ['GDP, consumer spending and national accounts', 'Monthly and quarterly', 'US income, spending, output and the personal consumption expenditures price index.'],
    ],
  },
  'geopolitique-energie': {
    label: 'Geopolitics and energy',
    blurb: 'How does a conflict over Iran or a disruption in the Strait of Hormuz affect the price of a barrel? Follow oil and gas through the trade routes and infrastructure that carry them.',
    question: 'Which events change the quantity of energy that can be produced or shipped, and at what cost?',
    watch: [
      'Identify changes to shipment volumes, infrastructure and trade routes.',
      'Check when sanctions take effect, which exemptions apply and whether trade continues through other channels.',
      'Track the effects on the cost of oil, gas, freight and electricity.',
    ],
    counterSignals: [
      'Shipments keep flowing at odds with persistent reports of disruption.',
      'Inventory releases or alternative routes quickly make up for the lost supply.',
    ],
    checkpoints: [
      ['Weekly oil market data', 'Weekly', 'US inventories, production, refining and trade flows.'],
      ['US sanctions and designations', 'As published', 'The Treasury lists the entities, vessels and jurisdictions affected and gives its reasons.'],
    ],
  },
  crypto: {
    label: 'Crypto and stablecoins',
    blurb: 'We cover Bitcoin separately from stablecoins and decentralised finance. Each raises different questions about the records on a blockchain, the promises behind a token and the law that applies.',
    question: 'Which transactions can readers verify on the blockchain, and where must they rely on an intermediary?',
    watch: [
      'Check how much can be traded at the quoted price and how much business depends on a few counterparties.',
      'Examine stablecoin reserves, holders’ redemption rights and the role of banks.',
      'Separate transactions recorded on the blockchain from financial exposures held elsewhere.',
    ],
    counterSignals: [
      'Trading grows without greater reliance on a single intermediary or undisclosed borrowing.',
      'Reserves can be verified and holders redeem their tokens at face value during a period of stress.',
    ],
    checkpoints: [
      ['Prices, volumes and market capitalisation', 'Continuous', 'Compare CoinGecko’s figures with the exchanges’ own data.'],
      ['Decentralised finance and stablecoins', 'Continuous', 'DefiLlama estimates the value locked in protocols. Coverage varies by blockchain and protocol.'],
      ['US regulatory action', 'As published', 'SEC rules, consultations and decisions affecting digital assets.'],
    ],
  },
  'marches-valorisations': {
    label: 'Markets and valuations',
    blurb: 'From initial public offerings to bets on the biggest AI companies, SEC filings show how businesses fund growth and where institutional investors and corporate insiders have money at stake.',
    question: 'How much future growth do today’s valuations already assume, and does the evidence in regulatory filings support it?',
    watch: [
      'Compare earnings growth and valuation multiples with the company’s cost of capital.',
      'Read insider transaction reports alongside changes in the holdings that institutions disclose.',
      'Look for off-balance-sheet financing, guarantees and debt tied to capital spending.',
    ],
    counterSignals: [
      'Revised earnings forecasts could justify current valuations under reasonable assumptions.',
      'Management’s account of the business, reported cash flow and insiders’ transactions tell a consistent story.',
    ],
    checkpoints: [
      ['Forms 10-Q, 10-K, 8-K, 4 and 13F', 'Daily, quarterly and after major events', 'Financial statements, risk factors, insider transactions and institutional holdings.'],
      ['Commitments of Traders', 'Weekly', 'Reported positions in major futures markets.'],
    ],
  },
  'politique-us': {
    label: 'US politics and the economy',
    blurb: 'Markets can move as soon as a president makes a promise. We follow the legislation, agency decisions and spending that determine whether it takes effect.',
    question: 'Which decision has a measurable economic impact, who can implement it and when?',
    watch: [
      'Compare public statements with the text of the bill, order or rule.',
      'Identify the procedural steps already taken and the authorities responsible for enforcement.',
      'Check how much the policy will cost, where the money will come from and when spending can begin.',
    ],
    counterSignals: [
      'Supporters lack the votes, a common text or the appropriations to carry out the plan.',
      'The published rule differs from the president’s announcement.',
    ],
    checkpoints: [
      ['Bills and congressional action', 'At each legislative step', 'Votes, committee reports and the official text of each version.'],
      ['Federal rules, orders and notices', 'Each business day', 'Check the applicable text, the agency responsible and the public comment period.'],
      ['Cost estimates and budget outlooks', 'As published', 'Projected costs, baseline scenarios and constraints on federal spending.'],
    ],
  },
  'financement-ia': {
    label: 'AI financing',
    blurb: 'Chip suppliers are financing their own customers. Follow Nvidia, Anthropic and OpenAI through data centre loans and guarantees, and see how banks, funds and insurers share the risk.',
    question: 'Who provides the money, which revenues will repay it and how do guarantees connect the companies involved?',
    watch: [], counterSignals: [], checkpoints: [],
  },
};

const references: Record<string, [label: string, detail: string]> = {
  '/guides/analyser-credit-prive/': ['Assessing private credit risk', 'Valuation, liquidity, leverage and loan covenants.'],
  '/glossaire/credit-prive/': ['Private credit', 'A definition, related terms and further reading.'],
  '/methodologie/debt-risk-radar/': ['Debt Risk Radar', 'How debt, credit spreads and liquidity enter the calculations.'],
  '/guides/liquidite-tresor-dts-tga-rrp/': ['Tracking net liquidity', 'Bank reserves, the Treasury General Account, reverse repos and the limits of this estimate.'],
  '/guides/lire-le-marche-du-repo-sofr/': ['Repo markets and SOFR', 'How collateral secures short-term loans and where to spot funding stress.'],
  '/glossaire/repo/': ['Repurchase agreements', 'How repos work and why they matter in a cash squeeze.'],
  '/guides/lire-le-marche-petrolier/': ['Reading the oil market', 'Inventories, futures prices, refining, OPEC+ and benchmark crudes.'],
  '/glossaire/chokepoint/': ['Shipping chokepoints', 'How trouble at a narrow passage spreads through trade networks.'],
  '/methodologie/energie/': ['Energie Monitor', 'Measuring pressure in oil, gas and power markets and tracking trading positions.'],
  '/guides/qui-applique-le-genius-act/': ['Who enforces the GENIUS Act?', 'The roles of federal and state regulators in supervising stablecoins.'],
  '/guides/stablecoins-genius-act/': ['Stablecoins and the GENIUS Act', 'Reserves, redemption at face value and the link to the Treasury market.'],
  '/glossaire/clarity/': ['The CLARITY Act', 'How the market structure bill differs from the GENIUS Act.'],
  '/guides/lire-h41-bilan-fed/': ['Reading the Fed’s balance sheet', 'Find the Fed’s assets, liabilities and bank reserves in the weekly H.4.1 release.'],
  '/methodologie/us-macro/': ['US Macro Dashboard', 'How the dashboard assesses US economic conditions.'],
  '/guides/lire-la-donnee-on-chain/': ['Interpreting blockchain data', 'Unspent outputs, flows and exchange reserves, with the limits of each measure.'],
  '/guides/analyser-13f-sec/': ['Reading a 13F filing', 'Which institutional holdings must be reported and which comparisons are useful.'],
  '/methodologie/13flow/': ['13FLOW', 'Comparing institutional holdings in 13F filings with insider transactions on Form 4.'],
  '/guides/lire-les-previsions-du-cbo/': ['Reading CBO forecasts', 'How assumptions and baseline scenarios shape budget projections.'],
  '/guides/lire-la-dette-d-une-entreprise/': ['Corporate borrowing', 'Debt maturities, available cash, collateral and loan covenants.'],
  '/guides/du-benefice-au-cash-bfr-investissements/': ['From earnings to cash', 'Operating cash flow, capital spending and financing needs.'],
  '/guides/lire-une-notation-de-credit/': ['Reading a credit rating', 'Identify the borrower, the rating scale and any guarantees included in the assessment.'],
};

function translateReference(entry: Topic['entryPoints'][number], guides: Map<string, string>) {
  const [label, detail] = references[entry.href];
  if (entry.kind === 'guide') {
    const href = guides.get(entry.href);
    if (!href) throw new Error(`Missing English guide for ${entry.href}`);
    return { label, detail, href, kind: 'Guide' };
  }
  return entry.kind === 'glossaire'
    ? { label, detail, href: entry.href.replace('/glossaire/', '/en/glossary/'), kind: 'Glossary' }
    : { label, detail, href: entry.href.replace('/methodologie/', '/en/methodology/'), kind: 'Methodology' };
}

export function subjectMonitoring(slug: string): TopicMonitoring {
  const original = monitoringForTopic(slug);
  const { watch, counterSignals, checkpoints } = copy[slug];
  if (original.checkpoints.length !== checkpoints.length) throw new Error(`Review the sources for ${slug}`);
  return {
    watch, counterSignals, relatedSignals: original.relatedSignals,
    checkpoints: original.checkpoints.map(({ source, href }, index) => {
      const [label, cadence, detail] = checkpoints[index];
      return { label, cadence, detail, source, href };
    }),
  };
}

export function englishSubjectLink(topic: Topic) {
  return {
    label: copy[topic.slug].label,
    href: topic.href ? '/en/topics/ai-financing/' : `/en/subjects/${topic.slug}/`,
  };
}

export function englishSubjects(guides: Array<{id: string; data: {sourceGuide: string; draft?: boolean}}>) {
  const links = new Map(guides.filter(guide => !guide.data.draft).map(guide => [`/guides/${guide.data.sourceGuide}/`, `/en/guides/${guide.id}/`]));
  return topics.map(topic => {
    const { label, blurb, question } = copy[topic.slug];
    return {
      ...topic, label, blurb, question,
      href: topic.href ? '/en/topics/ai-financing/' : `/en/subjects/${topic.slug}/`,
      entryPoints: topic.entryPoints.map(entry => translateReference(entry, links)),
    };
  });
}
