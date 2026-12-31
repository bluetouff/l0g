import type { AtlasLanguage } from './atlas-ui.ts';
import type { AtlasGlyph } from '../lib/atlas-art.ts';
import type { AtlasDataset } from '../lib/engagement-atlas.ts';

interface Circuit {
  title: string;
  context: string;
  period: string;
  art: AtlasGlyph;
  actors: [AtlasGlyph, string, string][];
  steps: {
    id: string;
    date: string;
    label: string;
    amount: string;
    unit: string;
    title: string;
    summary: string;
    note: string;
    source: string;
    sourceId: string;
  }[];
}
export function featuredCircuit(dataset: AtlasDataset, language: AtlasLanguage) {
  const t = (fr: string, en: string) => (language === 'en' ? en : fr);
  const catalog: Record<string, Circuit> = {
    'financement-ia': {
      title: t('Que garantit Broadcom ?', 'What does Broadcom guarantee?'),
      context: t('Broadcom et les loyers d’Anthropic', 'Broadcom and Anthropic’s lease payments'),
      period: t('Oct. à déc. 2026', 'Oct to Dec 2026'),
      art: 'rack',
      actors: [
        ['chip', 'Broadcom', t('Fournisseur et garant', 'Supplier and guarantor')],
        ['rack', t('Véhicule dédié', 'Special purpose entity'), t('Bailleur des équipements', 'Equipment lessor')],
        ['office', 'Anthropic', t('Locataire prévu', 'Prospective lessee')],
      ],
      steps: [
        {
          id: 'broadcom-spv-residual-support',
          sourceId: 'avgo-10k-20261216',
          date: '2026-12-16',
          label: t('Garantie', 'Guarantee'),
          amount: t('43 Md$', '$43bn'),
          unit: t('de garantie au maximum', 'maximum guarantee'),
          title: t('Garantie de valeur résiduelle', 'Residual value guarantee'),
          summary: t(
            'En cas de défaut, Broadcom couvre la différence positive entre 72,5 % des loyers restants et le produit de la revente ou de la remise en location du matériel.',
            'If the tenant defaults, Broadcom covers any shortfall between 72.5% of remaining rent and the proceeds from selling or leasing the equipment again.',
          ),
          note: t(
            'Au 1ᵉʳ novembre 2026, Broadcom indique qu’aucun équipement n’a été déployé. Aucun passif lié à cette garantie ne figure au bilan.',
            'As of November 1, 2026, Broadcom reported no equipment deployed and no liability recognized under this guarantee.',
          ),
          source: t('Broadcom · Rapport annuel, note 14', 'Broadcom · Annual report, Note 14'),
        },
        {
          id: 'broadcom-spv-anthropic-lease',
          sourceId: 'broadcom-spv-20261026',
          date: '2026-10-26',
          label: t('Montage', 'Financing'),
          amount: t('63 Md$', '$63bn'),
          unit: t('de financement annoncé', 'in announced financing'),
          title: t('Achat et location de matériel', 'Equipment purchase and lease'),
          summary: t(
            'Un véhicule dédié doit acheter les équipements Broadcom pour les louer à Anthropic. Bank of America, Citi et Morgan Stanley organisent la dette de premier rang.',
            'A dedicated entity plans to buy Broadcom equipment and lease it to Anthropic. Bank of America, Citi and Morgan Stanley are arranging the senior debt.',
          ),
          note: t(
            'Le communiqué prévoit des livraisons à partir de 2027. Les versements individuels restent inconnus.',
            'The announcement anticipates deliveries from 2027. Individual disbursements remain unknown.',
          ),
          source: t('Blackstone · Communiqué du 26 octobre', 'Blackstone · October 26 announcement'),
        },
        {
          id: 'broadcom-anthropic-rent-facility',
          sourceId: 'avgo-10k-20261216',
          date: '2026-12-16',
          label: t('Loyers', 'Rent'),
          amount: t('42 Md$', '$42bn'),
          unit: t('de billets convertibles au maximum', 'maximum in convertible notes'),
          title: t('Financement des loyers', 'Financing rent payments'),
          summary: t(
            'Les billets servent exclusivement à régler les loyers éligibles, par compensation ou par paiement au bailleur.',
            'The notes can only settle eligible rent, through an offset or a payment to the lessor.',
          ),
          note: t(
            'Au 1ᵉʳ novembre 2026, Broadcom n’avait reçu aucun billet. La mise en service des équipements conditionne le financement.',
            'As of November 1, 2026, Broadcom had received no notes. Funding depends on equipment deployment.',
          ),
          source: t('Broadcom · Rapport annuel, note 14', 'Broadcom · Annual report, Note 14'),
        },
      ],
    },
    'credit-prive': {
      title: t('Qui porte le risque des prêts d’Ares ?', 'Who bears the risk on Ares loans?'),
      context: t('Ares Capital et la titrisation CLO 11', 'Ares Capital and the CLO 11 securitization'),
      period: t('10 déc. 2026', '10 Dec 2026'),
      art: 'bank',
      actors: [
        ['bank', 'Ares Capital', t('Société de crédit', 'Lender')],
        ['papers', 'CLO 11', t('Filiale de titrisation', 'Securitization vehicle')],
        ['office', t('Investisseurs', 'Investors'), t('Acheteurs tiers', 'Third-party buyers')],
      ],
      steps: [
        {
          id: 'arcc-clo11-contribution',
          sourceId: 'arcc-clo11-8k-20261215',
          date: '2026-12-15',
          label: t('Prêts', 'Loans'),
          amount: t('283,755 M$', '$283.755m'),
          unit: t('de titres subordonnés conservés', 'in subordinated notes retained'),
          title: t('La tranche conservée par Ares', 'The tranche Ares retains'),
          summary: t(
            'Ares Capital apporte à sa filiale des prêts de premier rang et conserve la totalité des titres subordonnés.',
            'Ares Capital contributes senior loans to its subsidiary and keeps all the subordinated notes.',
          ),
          note: t(
            'Ares consolide la filiale. Les titres conservés sont éliminés à la consolidation.',
            'Ares consolidates the subsidiary and eliminates the retained notes on consolidation.',
          ),
          source: 'Ares Capital · 8-K',
        },
        {
          id: 'investors-arcc-clo11',
          sourceId: 'arcc-clo11-8k-20261215',
          date: '2026-12-15',
          label: t('Titres', 'Notes'),
          amount: t('595 M$', '$595m'),
          unit: t('de nominal placé auprès de tiers', 'in principal placed with third parties'),
          title: t('Les titres placés', 'Notes sold to investors'),
          summary: t(
            'Les investisseurs souscrivent les tranches garanties A-1, A-2 et B. Les prêts des entreprises servent de garantie aux titres.',
            'Investors buy the A-1, A-2 and B classes of secured notes. Corporate loans back those notes.',
          ),
          note: t(
            'Le contrat indique le nominal. Le produit net et l’identité des acheteurs restent à établir.',
            'The indenture gives the face amount. Net proceeds and the identity of the buyers remain unconfirmed.',
          ),
          source: 'Ares Capital · 8-K',
        },
      ],
    },
    'financement-petrole': {
      title: t('Où vont les recettes du brut tchadien ?', 'Where do Chad’s oil revenues go?'),
      context: t('Tchad · Des ventes de brut au Trésor', 'Chad · From oil sales to the Treasury'),
      period: t('Exercice 2023', 'Fiscal year 2023'),
      art: 'tank',
      actors: [
        ['tank', 'Glencore', t('Acheteur du brut', 'Crude oil buyer')],
        ['bank', t('Compte séquestre', 'Escrow account'), t('SHT chez Citibank', 'SHT at Citibank')],
        ['office', t('Créanciers', 'Creditors'), t('Service de la dette', 'Debt service')],
        ['bank', t('Trésor tchadien', 'Chadian Treasury'), t('Excédent éventuel', 'Any surplus')],
      ],
      steps: [
        {
          id: 'glencore-escrow-receipts',
          sourceId: 'chad-eiti-2023',
          date: '2025-12-30',
          label: t('Recettes', 'Proceeds'),
          amount: 'Citibank',
          unit: t('tient le compte séquestre de la SHT', 'holds SHT’s escrow account'),
          title: t('Les recettes des ventes', 'Oil sale proceeds'),
          summary: t(
            'Glencore achète du brut commercialisé par la Société des hydrocarbures du Tchad. Selon l’ITIE, les recettes de ces ventes alimentent le compte séquestre.',
            'Glencore buys crude from Société des hydrocarbures du Tchad. The EITI report traces the proceeds of these sales to the escrow account.',
          ),
          note: t(
            'Les relevés bancaires manquent pour vérifier chaque encaissement. Le rapport porte sur l’exercice 2023.',
            'Bank statements were unavailable to verify individual receipts. The report covers 2023.',
          ),
          source: t('ITIE Tchad · Rapport 2023', 'Chad EITI · 2023 report'),
        },
        {
          id: 'escrow-creditors-service',
          sourceId: 'chad-eiti-2023',
          date: '2025-12-30',
          label: t('Dette', 'Debt'),
          amount: t('Dette', 'Debt'),
          unit: t('après les coûts pétroliers et de transport', 'after production and transport costs'),
          title: t('L’ordre des prélèvements', 'Payment priorities'),
          summary: t(
            'Le compte sert d’abord à régler les coûts pétroliers et le transport. Le service de la dette intervient ensuite.',
            'Oil and transportation costs come first. Debt service comes next.',
          ),
          note: t(
            'Les montants déclarés n’ont pas été rapprochés avec Glencore.',
            'The reported amounts were not reconciled with Glencore.',
          ),
          source: t('ITIE Tchad · Rapport 2023', 'Chad EITI · 2023 report'),
        },
        {
          id: 'escrow-treasury-balance',
          sourceId: 'chad-eiti-2023',
          date: '2025-12-30',
          label: t('Budget', 'Budget'),
          amount: t('Excédent', 'Surplus'),
          unit: t('transférable au Trésor', 'available for the Treasury'),
          title: t('La part disponible pour le budget', 'Funds available for the budget'),
          summary: t(
            'Le Trésor peut recevoir le solde disponible après le règlement des coûts prioritaires et du service de la dette.',
            'The Treasury can receive any balance remaining after priority expenses and debt service.',
          ),
          note: t(
            'Ce circuit concerne une partie des ventes de 2023. Les transferts effectifs restent à documenter.',
            'This route covers a subset of 2023 sales. Actual transfers remain unverified.',
          ),
          source: t('ITIE Tchad · Rapport 2023', 'Chad EITI · 2023 report'),
        },
      ],
    },
  };
  const circuit = catalog[dataset.id];
  // A new observation must not silently inherit an older synopsis.
  const steps = circuit.steps.map((step) => {
    const observation = dataset.relations.find((r) => r.id === step.id)?.observations.at(-1);
    if (
      !observation ||
      observation.review !== 'reviewed' ||
      observation.publishedOn !== step.date ||
      observation.sources[0] !== step.sourceId
    )
      throw Error('Atlas: review featured circuit ' + step.id);
    const source = dataset.sources.find((s) => s.id === observation.sources[0])!;
    return { ...step, url: source.url };
  });
  return { ...circuit, steps };
}
