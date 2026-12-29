import { createHash } from 'node:crypto';

// Keep the copy, diagrams and link destinations specific to each field report.
// Bump the renderer revision if the visual template changes.
const revision = 'fieldwork-v1';
const definitions = [
  ['index', '01–04', 'teal',
    ['TERRAIN', ['La politique', 'à l’épreuve', 'du terrain'], ['Des propositions aux pièces.', 'Des pièces aux coûts.'], ['PROPOSITION', 'PREUVES', 'COÛTS'], 'Quatre enquêtes de terrain reliant les propositions politiques aux documents et aux coûts.'],
    ['FIELDWORK', ['Public policy', 'on the', 'ground'], ['From proposals to evidence.', 'From evidence to costs.'], ['PROPOSAL', 'EVIDENCE', 'COSTS'], 'Four field reports connecting policy proposals, evidence and costs.']],
  ['ozans', '01', 'teal',
    ['OZANS · INDRE', ['Qui financera', 'le trajet de', 'la chaleur ?'], ['Du serveur à la serre.', 'Une convention reste à établir.'], ['CAMPUS', 'HORS SITE', 'ACCORD À ÉTABLIR'], 'Chaleur fatale à Ozans : schéma du transfert envisagé du campus vers une serre, au-delà de la limite du site.'],
    ['OZANS · FRANCE', ['Who funds', 'the route for', 'waste heat?'], ['From server to greenhouse.', 'An agreement is still needed.'], ['CAMPUS', 'OFF SITE', 'AGREEMENT NEEDED'], 'Waste heat at Ozans: schematic of proposed delivery from the campus to a greenhouse beyond its boundary.']],
  ['plan-de-campagne', '02', 'amber',
    ['PLAN DE CAMPAGNE', ['Qui paiera', 'la capacité', 'inutilisée ?'], ['Le coût du réseau si les', 'demandes ne se concrétisent pas.'], ['DEMANDES IDENTIFIÉES', 'DEUX PALIERS ENVISAGÉS', '170 MW À ATTRIBUER*'], 'Plan de Campagne : 380 MW de demandes identifiées, 550 MW envisagés ; 170 MW resteraient à attribuer dans cette simulation.'],
    ['PLAN DE CAMPAGNE', ['Who pays for', 'unused grid', 'capacity?'], ['The cost of grid capacity', 'if demand does not materialise.'], ['DEMAND IDENTIFIED', 'TWO PLANNED STAGES', '170 MW TO ALLOCATE*'], 'Plan de Campagne: 380 MW of identified demand, 550 MW planned capacity; 170 MW remain to allocate in the model.']],
  ['datasud', '03', 'rose',
    ['DATASUD · PACA', ['Du contrat', 'au service', 'rendu'], ['Qui exécute la prestation ?', 'Et qui reçoit le paiement ?'], ['ATTRIBUTION', 'SERVICE', 'PAIEMENT'], 'DataSud : schéma de la chaîne de preuve entre attribution du marché, prestation et paiement.'],
    ['DATASUD · FRANCE', ['From contract', 'to service', 'delivery'], ['Who actually provides the service?', 'And who receives the payment?'], ['AWARD', 'SERVICE', 'PAYMENT'], 'DataSud: evidence chain from contract award to delivery and payment.']],
  ['voiture-electrique', '04', 'amber',
    ['MOBILITÉ · FRANCE', ['Une électrique', 'à 10 000 € :', 'qui paie ?'], ['Du prix promis au prix réel.', 'Le CEE occasion en question.'], ['OBJECTIF', 'TWINGO EVOLUTION', 'PROJET : FIN DU CEE OCCASION'], 'Voiture électrique : objectif de campagne de 10 000 €, prix catalogue de 19 490 € pour la Twingo Evolution et projet de suppression du CEE occasion.'],
    ['MOBILITY · FRANCE', ['A €10,000', 'electric car:', 'who pays?'], ['From promised to actual price.', 'Used-car support under review.'], ['PRICE TARGET', 'TWINGO EVOLUTION', 'DRAFT: END USED-EV CEE'], 'Electric car: €10,000 campaign target, €19,490 list price for the Twingo Evolution and a proposal to remove the used-car certificate.']],
];

export const fieldworkSocialCards = definitions.flatMap(([site, number, accent, fr, en]) =>
  [['fr', fr], ['en', en]].map(([language, [label, titleLines, subtitleLines, tags, alt]]) => {
    if (typeof alt !== 'string' || !alt.trim()) throw new Error('Missing fieldwork image alt text: ' + language + '/' + site);
    const path = (language === 'fr' ? '/terrain/' : '/en/fieldwork/') + (site === 'index' ? '' : site + '/');
    const card = { site, language, number, accent, label, titleLines, subtitleLines, tags, alt, path };
    const hash = createHash('sha256').update(JSON.stringify([revision, card])).digest('hex').slice(0, 12);
    return Object.freeze({ ...card, image: '/og/terrain/' + language + '/' + site + '-' + hash + '.png' });
  })
);

export function getFieldworkSocial(language, site) {
  const card = fieldworkSocialCards.find(c => c.language === language && c.site === (site ?? 'index'));
  if (!card) throw new Error('Missing fieldwork sharing card: ' + language + '/' + site);
  return card;
}
