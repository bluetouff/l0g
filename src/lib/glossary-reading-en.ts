import type { GlossaryReferencePage } from '../config/glossary-reference-fr.ts';

const fedLiquidity = 'https://www.federalreserve.gov/econres/notes/feds-notes/measuring-mutual-fund-liquidity-with-n-port-20260508.html';
const eeaWater = 'https://www.eea.europa.eu/en/analysis/indicators/water-abstraction-by-source-and';
const waterValue = 'https://www.nve.no/reguleringsmyndigheten/slik-fungerer-kraftsystemet/hva-er-vannverdi/';

type Reading = GlossaryReferencePage & { heading: string };

export const glossaryReadingEn: Record<string, Reading | undefined> = {
  slar: {
    heading: 'How bond funds meet withdrawals',
    updatedIso: '2026-09-02',
    standfirst: 'When investors ask for their money back, how much can a US corporate bond fund pay out before it has to sell bonds? Federal Reserve researchers use Form N-PORT filings to estimate the liquid assets a fund can draw on first.',
    relatedSlugs: ['mmf', '2a-7', 'fonds-prime', 'repo', 't-bill', 'break-the-buck'],
    datedFact: {
      label: 'Federal Reserve study published on 8 May 2026',
      text: 'The researchers collected 5,458 quarterly observations for 369 funds from the fourth quarter of 2019 to the third quarter of 2025. In that final quarter the funds held $450.635 billion in net assets.',
      sourceHref: fedLiquidity,
    },
    sections: [
      {
        title: 'The four assets in the buffer',
        paragraphs: [
          'Start with cash and cash equivalents. Add US Treasury bills and US repurchase agreements, or repos, with 90 days or less to maturity. Finally, include holdings in US short-term investment vehicles (STIVs). Divide the total by the fund’s net assets. A ratio of 5% means that $5 out of every $100 in net assets meets this definition. Some of the remaining $95 could also be easy to sell.',
          'Count cash alone and you miss most of the buffer. In most periods, STIVs made up more than half of the sample’s liquid assets, equivalent to about 3.2% of net assets. Repos accounted for roughly 1.5% and cash for 0.4%. Short-dated Treasury bills made up a small share. So bond funds rely heavily on non-bank money markets that usually trade smoothly but can come under pressure themselves.',
        ],
      },
      {
        title: 'A falling ratio can tell two stories',
        paragraphs: [
          'Across the study period the mean ratio was 4.7% and the median was 3.4%. The middle half of funds ranged from about 1.5% to 7.2%. Even funds with identical ratios can own very different bonds and face very different patterns of withdrawals. Credit lines and internal rules for managing liquidity also fall outside the calculation.',
          'During the rush to redeem in the first quarter of 2020, the asset-weighted average fell from 6.5% to 4.9%. Funds then rebuilt their buffers. Following another bout of heavy withdrawals in 2025, the ratio fell from 5.1% in the second quarter to 4.3% in the third. A decline can mean that the buffer did its job. A fund facing a forced sale might also show a falling ratio. The trend in withdrawals helps distinguish the two.',
        ],
      },
      {
        title: 'Reconstructing liquidity from public filings',
        paragraphs: [
          'Registered funds report monthly holdings on Form N-PORT. Public records identify the asset type, issuer, domicile, maturity and value. The regulatory liquidity classification for each holding, reported under item C.7, stays confidential. The researchers therefore used observable features of the assets and matched the reports with annual N-CEN filings to identify US open-end funds investing in long-term corporate debt.',
          'Funds in the sample had a weighted average maturity of at least three years and held at least 55% of net assets in US-issued corporate debt. The authors excluded exchange-traded funds (ETFs). Studying European funds, loan funds, bond ETFs or global strategies would require revisiting those choices.',
        ],
      },
      {
        title: 'Checking how quickly the fund can raise cash',
        paragraphs: [
          'Look at net flows and how much of the fund a few investors hold. Check the quality of its bonds, the depth of the market, margin calls, credit lines and settlement dates. Accessing a dollar held in cash, a repo or a STIV can take different steps. Short maturities limit exposure to interest rate changes while leaving some market and counterparty risk.',
          'Compare the same fund over time and funds with similar strategies on the same date. Keep track of changes in the mix of liquid assets. A persistent decline deserves closer attention when investors keep pulling money out, bonds are hard to sell and money markets are under strain.',
        ],
      },
    ],
    limitation: 'The SLAR is a research measure. Funds remain subject to the liquidity classifications in SEC Rule 22e-4 and, where applicable, their own minimum holdings of highly liquid investments. The study ends in the third quarter of 2025 and relies on public data. It sets no universal floor of 5% or 10%.',
    analyses: [
      {
        label: 'The hidden liquidity buffer in bond funds',
        href: '/en/analysis/cash-that-is-not-cash-bond-fund-liquidity-buffer/',
        detail: 'How cash, repos and money market funds absorb withdrawals, and where public filings leave gaps.',
      },
    ],
    instruments: [],
    primarySources: [
      {
        label: 'Federal Reserve Board · Measuring Mutual Fund Liquidity with N-PORT',
        href: fedLiquidity,
        detail: 'Definition, sample, findings and limits of the ratio, 8 May 2026.',
      },
      {
        label: 'SEC · Form N-PORT data sets',
        href: 'https://www.sec.gov/data-research/sec-markets-data/form-n-port-data-sets',
        detail: 'Public filings used to reconstruct fund holdings.',
      },
    ],
  },
  'megawatt-humide': {
    heading: 'Where power plants depend on water',
    updatedIso: '2026-09-02',
    standfirst: 'At l0g we use “wet megawatt” to describe capacity that depends directly on water for generation, storage or cooling. To judge how much output is at risk, start with the individual generating unit and the water it needs.',
    relatedSlugs: ['prelevement-d-eau', 'consommation-d-eau', 'refroidissement-en-circuit-ouvert', 'rejet-thermique', 'step', 'valeur-d-usage-de-l-eau'],
    datedFact: {
      label: 'EU freshwater withdrawals, 2020 to 2023',
      text: 'In the European Environment Agency figures used for the original investigation, power plant cooling accounted for about 62 billion cubic metres of freshwater withdrawals a year, or 33% of the total across EU economic sectors.',
      sourceHref: eeaWater,
    },
    sections: [
      {
        title: 'One resource, several ways to lose power',
        paragraphs: [
          'A hydroelectric plant draws on a river or a reservoir. Nuclear and other thermal plants need somewhere to release waste heat. Pumped storage moves water between two basins. Each depends on water in a different way. Which water source supplies a given unit? How does the water circulate? At what point must the operator cut output, and by how much?',
          'A useful record for each unit would link available capacity to its water source, cooling technology, open- or closed-loop storage design, flow and temperature limits, and recorded cuts in output. That would help separate a low reservoir from a restriction on withdrawals, a legal limit on heated discharges, lower efficiency in hot weather or an unrelated outage.',
        ],
      },
      {
        title: 'Why the European records are hard to match',
        paragraphs: [
          'ENTSO-E reports capacity, technology, generation and outages. PRIS tracks nuclear reactors. Eurostat compiles national capacity figures, the European Environment Agency totals withdrawals by sector and the European Industrial Emissions Portal describes individual sites. A reader still needs a consistent way to connect each unit to its water source, cooling system, operating limits and the megawatts lost when it crosses a threshold.',
          'The European Commission’s Joint Research Centre made a start with JRC-PPDB-OPEN. Its database includes fields for water type, cooling, withdrawals and consumption. The catalogue describes it as an incomplete first attempt. The public release and its revision both date from July 2019, and updates are irregular. It shows how the records could fit together, though present-day conditions at a plant may differ.',
        ],
      },
      {
        title: 'Water withdrawn, water consumed and electricity lost',
        paragraphs: [
          'A once-through system draws a large volume of water through a condenser and returns most of it warmer. A wet cooling tower draws less and recirculates it, but loses more to evaporation. Dry cooling cuts water demand sharply. It requires extra equipment and auxiliary power, and hot air can reduce output. Each design changes the relationship between the volume withdrawn, the amount consumed and the electricity a plant can produce.',
          'The EEA figures used in the September 2026 analysis put annual withdrawals for cooling at roughly 90 billion cubic metres in the 2000s and 62 billion in 2020 to 2023. The decline of about 30% partly reflects changes in the generation mix. Those EU totals span several technologies and seasons and count the water a plant returns. To identify units at risk during a particular week of drought, you need local records.',
        ],
      },
      {
        title: 'Linking a threshold to a cut in output',
        paragraphs: [
          'A falling river gauge tells you little on its own about how much of a 1,000 MW plant will remain available. At a hydro plant, check the flow, stored water, vertical drop and competing uses. At a thermal plant, check the flow and temperature of the cooling water, permits for withdrawals and discharges, cooling design, minimum operating load and any exemptions.',
          'For each event, record the unit, time, reason the operator gave, capacity before and after the event, water readings and applicable rule. This lets you distinguish all capacity that depends on water from the subset exposed to a particular threshold and the output actually lost. It also makes comparisons across river basins and technologies possible.',
          'Each field needs a date and a source. The cooling design might come from an engineering database, the limit from a local permit and the lost capacity from an outage notice. A stable unit identifier and a history of changes let the next reader check that all three records refer to the same equipment at the same time.',
        ],
      },
    ],
    limitation: 'The wet megawatt is an l0g category. It neither changes the physical unit nor measures how much European capacity could fail at once. Keep separate labels for conventional hydropower, nuclear plants, other water-cooled thermal units and pumped storage. The 62 billion cubic metres measure gross annual withdrawals. Net consumption, local scarcity and lost generation each require their own data.',
    analyses: [
      {
        label: 'The wet megawatt Europe cannot count',
        href: '/en/analysis/wet-megawatt-europe-water-electricity/',
        detail: 'The missing links between European power plant records and water data.',
      },
    ],
    instruments: [
      {
        label: 'Wet megawatt counter',
        href: '/en/tools/wet-megawatt-counter/',
        detail: 'See how the total changes with your estimate of the share of thermal plants cooled by water.',
      },
      {
        label: 'Cooling adaptation cost estimate',
        href: '/en/tools/cooling-adaptation-quote/',
        detail: 'Compare engineering options for coping with heat or a shortage of water.',
      },
    ],
    primarySources: [
      {
        label: 'EEA · Water abstraction by source and economic sector',
        href: eeaWater,
        detail: 'The original analysis used the 2000 to 2023 series. The agency has since extended the period to 2024.',
      },
      {
        label: 'JRC · Open Power Plants Database',
        href: 'https://data.jrc.ec.europa.eu/dataset/9810feeb-f062-49cd-8e76-8d8cfd488a05',
        detail: 'Unit-level European data, first published in 2019 and described as incomplete.',
      },
      {
        label: 'JRC · Energy and Industry Geography Lab documentation',
        href: 'https://joint-research-centre.ec.europa.eu/system/files/2023-11/Data%20documentation%20EIGL%20v1_6.pdf',
        detail: 'Water and cooling fields in the JRC_OPEN_UNITS table, page 5.',
      },
      {
        label: 'ENTSO-E Transparency Platform',
        href: 'https://transparency.entsoe.eu/',
        detail: 'Capacity, generation and outages across the European power system.',
      },
    ],
  },
  'valeur-d-usage-de-l-eau': {
    heading: 'When a dam operator saves water for later',
    updatedIso: '2026-09-02',
    standfirst: 'Each time a dam operator releases water through the turbines, the reservoir loses the option to generate with that water later. Water value puts a figure on that opportunity cost, subject to safety rules, environmental limits and competing demands for water.',
    relatedSlugs: ['reserve-hydroelectrique', 'energie-de-tete', 'step', 'adequation-electrique', 'megawatt-humide', 'eens'],
    datedFact: {
      label: 'Norwegian regulator’s guidance updated on 27 March 2026',
      text: 'Hydropower supplies nearly 90% of Norway’s electricity. With more than 1,000 reservoirs able to store water, estimates of water value, or vannverdi, matter to the whole power system.',
      sourceHref: waterValue,
    },
    sections: [
      {
        title: 'The option to generate later',
        paragraphs: [
          'Water left in a reservoir can meet a peak in demand, replace expensive thermal generation, cover a dry spell or help when the grid is under strain. Its value reflects the expected future earnings from those uses, adjusted for losses, likely inflows and constraints that could prevent generation.',
          'If the net proceeds from generating now exceed the value of keeping the water, it pays to run the turbines. Otherwise it pays to wait. Each release changes the amount left in storage, and plants downstream may use the same water again. Forecasts for rainfall, snow, temperature, demand and prices change throughout the season.',
        ],
      },
      {
        title: 'The cost of getting the estimate wrong',
        paragraphs: [
          'Norway’s regulator describes two ways to get it wrong. Set the value too low and operators generate too soon. Reservoirs can run low before winter ends, just when demand is high and little water flows in. Prices can soar. Imports may be limited and severe shortages could force rationing. Set the value too high and operators hold back, making electricity more expensive today.',
          'Waiting also carries a physical risk. If the reservoir is still full when the snow melts or heavy rain arrives, some water may have to spill past the turbines. The chance to generate with it disappears. Operators have to make an uncertain supply last through the season, even if that means selling some electricity before prices peak.',
        ],
      },
      {
        title: 'From a few hours to a full year',
        paragraphs: [
          'France’s grid operator RTE classifies hydro plants by the time it takes to fill their reservoirs. Large storage plants take more than 400 hours and typically plan releases over a year. Plants with smaller ponds take 2 to 400 hours to refill and usually schedule generation over a day or a week. Run-of-river plants have less than two hours of storage. Their output largely follows the river flow.',
          'Pumped storage introduces another calculation. The plant buys electricity to pump water uphill and generates electricity later as the water flows back down. Its return depends on the price difference between those hours and the energy lost in the round trip. A comparison of water values needs to account for the type of plant and how long it can postpone generation.',
        ],
      },
      {
        title: 'Other claims on the reservoir',
        paragraphs: [
          'Water law and operating rules constrain how much the producer can release and when. Operators must consider minimum river flows, drinking water, irrigation, dam safety, navigation, tourism and ecosystems. A strategic reserve may require them to hold water back even when selling power looks attractive.',
          'Read the methodology before comparing two reservoir figures in gigawatt-hours. One country may count only the energy available at the plant attached to the reservoir. Another may include every plant downstream. Some totals also include pumped storage. Check the date, which plants are covered, how much water is unavailable or reserved for other uses and how volumes are converted into energy.',
        ],
      },
      {
        title: 'Reading changes in hydropower output',
        paragraphs: [
          'A drop in generation can be a deliberate choice. Cheap imports may let operators conserve domestic reserves. Even when the hourly electricity price is positive, waiting could be worth more. Compare the current price with the trend in storage, expected inflows, the time of year and the capacity available to generate later.',
          'A simple model can compare the proceeds from selling today with the future value of the water still available to generate power. The result is a scenario. Operators use much more detailed hydrological forecasts, operating data and constraints specific to each valley. To see how robust a decision is, check the assumptions and units, then vary inflows, prices and the minimum reserve.',
        ],
      },
    ],
    limitation: 'Water value depends on the reservoir, downstream plants, time horizon, expected inflows, efficiency, future prices and uses outside the power sector. It differs from the price of water itself and from the tariffs other users pay. The figure of nearly 90% describes hydropower’s share of Norwegian generation. It tells us little about the value of an extra unit of water at a particular dam in France.',
    analyses: [
      {
        label: 'The dam that chooses not to generate',
        href: '/en/analysis/the-dam-that-chooses-not-to-generate/',
        detail: 'Switzerland’s reserve, Norway’s vannverdi and the different ways Europe measures stored energy.',
      },
    ],
    instruments: [
      {
        label: 'Reservoir arbitrator',
        href: '/en/tools/reservoir-arbitrator/',
        detail: 'Compare selling now with waiting, allowing for reserves and the energy available to generate.',
      },
    ],
    primarySources: [
      {
        label: 'RTE · Hydropower generation',
        href: 'https://analysesetdonnees.rte-france.com/production/hydraulique',
        detail: 'Plant types, scheduling horizons, total output and storage in France.',
      },
      {
        label: 'Norwegian Energy Regulatory Authority · Water value',
        href: waterValue,
        detail: 'The regulator’s definition and the consequences of setting the value too high or too low.',
      },
      {
        label: 'NVE · Reservoir statistics methodology',
        href: 'https://www.nve.no/energi/analyser-og-statistikk/om-magasinstatistikken/',
        detail: 'Converting stored water to energy and accounting for plants downstream.',
      },
      {
        label: 'ENTSO-E · Aggregate reservoir and hydro storage levels, article 16.1.D',
        href: 'https://transparencyplatform.zendesk.com/hc/en-us/articles/16648275841684-Aggregate-Filling-Rate-of-Water-Reservoirs-and-Hydro-Storage-Plants-16-1-D',
        detail: 'The totals include reservoirs and pumped storage. The calculation method varies by country.',
      },
    ],
  },
};
