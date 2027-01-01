import type { GlossaryReferencePage } from './glossary-reference-fr.ts';
import {
  glossaryReferenceBySlug,
  glossaryReferenceCandidateSlugs,
} from './glossary-reference-fr.ts';

export interface GlossarySourceEntry { sigle: string; nom: string; def: string; guide?: string; }
export interface GlossarySourceSection { titre: string; accent: string; entries: GlossarySourceEntry[]; }
export type GlossaryGraphLinkKind = 'article' | 'guide' | 'dataset' | 'signal' | 'source' | 'methodology';
export interface GlossaryGraphLink {
  label: string;
  href: string;
  detail?: string;
  kind?: GlossaryGraphLinkKind;
}
export interface GlossaryKnowledgeGraph {
  intuition?: string;
  formula?: string;
  whyNow?: string;
  articles?: GlossaryGraphLink[];
  guides?: GlossaryGraphLink[];
  datasets?: GlossaryGraphLink[];
  signals?: GlossaryGraphLink[];
  sources?: GlossaryGraphLink[];
  related?: string[];
}

const rawGlossarySections: GlossarySourceSection[] = [
{
  titre: 'Banques & gestion du bilan',
  accent: 'var(--color-topic-blue)',
  entries: [
    { sigle: 'H.8', nom: 'Bilan agrégé des banques commerciales aux États-Unis', def: 'Relevé hebdomadaire de la Réserve fédérale. Les encours de crédit y intègrent les prêts effectivement tirés, y compris sur des lignes accordées précédemment.', guide: '/guides/lire-credit-bancaire-americain-h8-sloos/' },
    { sigle: 'SLOOS', nom: 'Enquête de la Fed sur les conditions de crédit', def: 'Enquête auprès des responsables du crédit sur les critères d’octroi, les conditions des prêts et la demande. Le solde net de durcissement soustrait la part des banques qui assouplissent leurs critères à celle des banques qui les durcissent.', guide: '/guides/lire-credit-bancaire-americain-h8-sloos/' },
    { sigle: 'Bêta des dépôts', nom: 'Transmission des taux au coût des dépôts', def: 'Variation du taux moyen payé sur les dépôts divisée par celle du taux de référence sur la même période. Le résultat dépend notamment de l’inclusion des comptes non rémunérés.', guide: '/guides/calculer-beta-depots-banque/' },
    {
      sigle: 'Point de retrait privatif', nom: 'Retrait réservé aux clients du réseau',
      def: 'Lieu où un commerçant ou un guichet partenaire remet des espèces aux clients du réseau qui lui a confié ce service. Dans le décompte français de 2025, le retrait se fait aux heures d’ouverture, sans obligation d’achat.',
      guide: '/posts/retrait-especes-quinze-minutes-voiture-chartres-dreux/',
    },
    { sigle: 'Syndication', nom: 'Organisation d’un prêt entre plusieurs prêteurs', def: 'Organisation d’un crédit accordé par plusieurs établissements à un même emprunteur. L’arrangeur prépare l’opération et rassemble les prêteurs. Le teneur de livre, ou bookrunner, coordonne les invitations et la diffusion d’informations aux participants. Chaque prêteur détient sa propre créance dans le cadre du contrat commun. Les engagements et les tirages suivent les conditions convenues.', guide: '/posts/nvidia-financement-garanties-pret-aolani/' },
    {"sigle": "EAD", "nom": "Exposure at default, exposition en cas de défaut", "guide": "/posts/banques-europeennes-ia-contrats-expositions/", "def": "Mesure prudentielle de l’exposition au risque de crédit en cas de défaut. Selon la méthode utilisée, elle inclut des positions au bilan et hors bilan, avec des facteurs de conversion et la prise en compte des protections. La date, le périmètre et les ajustements publiés permettent de rapprocher deux montants. L’EAD se distingue d’un encours de prêts tirés et d’une perte attendue."},
    {"sigle": "Test de moindre coût", "nom": "Comparaison des coûts de résolution pour le fonds de garantie américain", "def": "Dans le cadre ordinaire américain, comparaison des solutions de résolution d’une banque assurée visant à retenir la moins coûteuse pour le Deposit Insurance Fund. Le calcul tient compte des engagements futurs et conditionnels, avec actualisation des flux, justification des hypothèses et conservation des pièces. L’exception légale de risque systémique permet de déroger à cette exigence selon une procédure définie.", "guide": "/posts/fdic-valorisations-faillites-banques-2023/"},
    {"sigle": "Refinancement ciblé", "nom": "Ressource bancaire affectée à des prêts éligibles", "def": "Financement fourni par une banque centrale à des établissements pour soutenir des catégories de prêts définies. Le dispositif fixe les bénéficiaires, les usages et les modalités de refinancement. Dans le programme chinois de rachat d’actions, les banques prêtent aux clients puis sollicitent le refinancement des prêts éligibles. Elles conservent le risque de crédit sur leurs emprunteurs.", "guide": "/posts/chine-credit-1-pourcent-rachats-actions/"},
    {"sigle": "CRS", "nom": "Common Reporting Standard, échange fiscal de renseignements de comptes", "def": "Norme d’échange automatique de renseignements sur des comptes financiers à des fins fiscales. Les établissements déclarants identifient les comptes concernés selon la résidence fiscale et la classification des titulaires, ainsi que les personnes détenant le contrôle de certaines entités. Les informations passent par les autorités compétentes selon les relations d’échange applicables. Les mouvements d’argent suivent leur propre circuit de paiement. L’identification d’une fraude dépend des diligences, de la qualité des données et de leur exploitation.", "guide": "/posts/dubai-papers-intermediaires-opacite/"},
    {"sigle": "Trust", "nom": "Actifs administrés au bénéfice de personnes désignées", "def": "Structure juridique dans laquelle un trustee détient et administre des actifs au bénéfice de personnes désignées. Les pouvoirs du trustee et les droits des bénéficiaires dépendent de l’acte et du droit applicable. Être bénéficiaire, administrer la structure et posséder directement les actifs correspondent à des rôles distincts.", "guide": "/posts/lutnick-tether-credit-cession-familiale/"},
    {"sigle": "Dette convertible", "nom": "Créance pouvant devenir des titres de capital", "def": "Créance pouvant être transformée en titres de capital selon les conditions prévues au contrat. La conversion peut relever du détenteur, de l’émetteur ou de clauses particulières. Avant conversion, les droits contractuels et le risque de crédit se distinguent des droits d’un actionnaire. Il faut lire l’instrument pour identifier les conditions réellement applicables.", "guide": "/posts/lutnick-tether-credit-cession-familiale/"},
    {"sigle": "Dépôt de détail", "nom": "Dépôt bancaire d’un particulier", "def": "Dépôt bancaire effectué par un particulier. Dans le cadre du ratio de liquidité LCR, les règles distinguent des fractions stables et moins stables selon la garantie, la relation avec la banque et les modalités du compte. Certains financements de petites entreprises reçoivent un traitement comparable sous conditions. La stabilité d’un compte s’apprécie à partir de ses caractéristiques.", "guide": "/posts/stablecoins-depots-circle-tether-banques/"},
    {"sigle": "Dépôt de gros", "nom": "Dépôt bancaire d’une entreprise ou d’une institution", "def": "Dépôt bancaire provenant d’une entreprise, d’un établissement financier ou d’un autre client institutionnel. Son traitement prudentiel dépend du déposant, de la garantie, de l’échéance et d’un éventuel besoin opérationnel. Des montants concentrés peuvent se déplacer rapidement. Un émetteur de stablecoins peut ainsi concentrer la propriété des dépôts, selon la destination des fonds reçus.", "guide": "/posts/stablecoins-depots-circle-tether-banques/"},
    { sigle: 'Prix plancher', nom: 'Seuil contractuel de protection des revenus', def: 'Seuil de prix servant de référence à un mécanisme de protection. Dans un contrat de garantie de revenus, une référence de prix inférieure au seuil peut ouvrir droit à un complément calculé sur des volumes définis. L’accord fixe les produits, la moyenne retenue, la durée et les conditions du paiement. Cette protection transfère au garant une partie du risque de baisse du prix.', guide: '/posts/intel-mp-materials-portefeuille-trump/' },
    {
      sigle: 'Rappel de virement', nom: 'Demande de retour d’un virement exécuté',
      def: 'Demande du prestataire de services de paiement du payeur visant le retour d’un virement déjà exécuté. Pour les virements de l’espace unique de paiement en euros (SEPA), la restitution dépend notamment des fonds disponibles, du droit applicable et, selon le cas, de l’autorisation du bénéficiaire.',
      guide: '/posts/arkea-bloquer-tracer-recuperer/',
    },
    {"sigle": "Règlement par compensation", "nom": "Extinction d’obligations selon un mécanisme convenu", "def": "Mode de règlement par imputation d’obligations selon les conditions du contrat, avec un transfert d’espèces réduit ou remplacé. Dans l’accord Anthropic–Broadcom de mars 2026, une note convertible peut servir à régler des obligations de services puis des loyers éligibles. L’extinction d’une échéance s’accompagne alors d’une nouvelle créance sur l’émetteur de la note.", "guide": "/posts/broadcom-anthropic-blackstone-risque-63-milliards/"},
    {"sigle": "Parc installé", "nom": "Équipements déjà livrés et en service", "def": "Ensemble d’équipements déjà déployés chez les clients. Son activité commerciale peut associer maintenance, pièces, assistance et mises à niveau. Les revenus dépendent des contrats, de l’utilisation et du calendrier des interventions. Le nombre de machines et leur longévité renseignent sur une base potentielle de services, dont chaque prestation suit ses propres conditions.", "guide": "/posts/asml-seconde-vie-financiere-machines-puces/"},
    {"sigle": "ACV", "nom": "Valeur contractuelle annuelle", "def": "Valeur d’un engagement commercial exprimée sur une année selon la méthode de l’éditeur. Une nouvelle ACV mesure les nouveaux engagements comptés sur une période. La reconnaissance du chiffre d’affaires dépend de la prestation livrée et des règles comptables.", "guide": "/posts/ia-saas-licences-marges-economie-agents/"},
    {"sigle": "ARR", "nom": "Revenu récurrent annualisé", "def": "Indicateur qui ramène à une année les revenus ou engagements récurrents compris dans le périmètre défini par l’éditeur à une date donnée. Les comparaisons dépendent des règles d’inclusion, notamment après un changement de définition ou une acquisition.", "guide": "/posts/ia-saas-licences-marges-economie-agents/"},
    {"sigle": "Marge sur coûts variables", "nom": "Part des ventes disponible pour les charges fixes et le bénéfice", "def": "Chiffre d’affaires diminué des coûts qui varient avec les ventes. Pour évaluer une commande perdue, on retranche du prix les dépenses réellement évitées. Une commande de 10 € dont l’annulation économise 4 € fait perdre 6 € de marge.", "guide": "/posts/prix-heure-sans-internet/"},
    {"sigle": "Profit brut", "nom": "Revenus après coût des ventes", "def": "Différence entre le chiffre d’affaires et les coûts classés en coût des ventes. La marge brute rapporte ce montant au chiffre d’affaires. Les frais de recherche, de vente, d’administration, de financement et l’impôt doivent encore être pris en compte pour les résultats correspondants. La comparaison exige un référentiel comptable, une période et un périmètre identiques.", "guide": "/posts/asml-seconde-vie-financiere-machines-puces/"},
    {"sigle": "Financement mixte", "nom": "Association de capitaux concessionnels et commerciaux", "def": "Montage associant des capitaux publics ou philanthropiques à des investisseurs commerciaux pour financer un objectif de développement. Dans le cadre AIE–Convergence, les premiers acceptent des conditions concessionnelles afin d’absorber, de partager ou de réduire certains risques. Le rang des créances, les garanties et la rémunération déterminent la répartition effective des risques et des revenus.", "guide": "/posts/transition-energetique-premiere-perte-finance-mixte/"},
    {"sigle": "Première perte", "nom": "Tranche absorbant les pertes avant les autres", "def": "Position contractuelle qui absorbe les premières pertes d’un investissement ou d’un portefeuille, jusqu’au montant prévu, avant les tranches de rang supérieur. Elle protège les autres apporteurs dans les limites et selon les événements définis par le contrat. Le montant exposé, la perte réalisée et le coût attendu d’un soutien correspondent à des mesures distinctes.", "guide": "/posts/transition-energetique-premiere-perte-finance-mixte/"},
    {"sigle": "Concessionnalité", "nom": "Avantage financier par rapport à un prix de référence", "def": "Degré auquel les conditions d’un financement sont plus favorables que celles d’une référence commerciale comparable. L’avantage peut venir d’un taux réduit, d’un différé, d’une maturité plus longue ou d’une protection du risque. Son estimation exige un prix de référence et un dénominateur explicites. La part de capital public et le montant d’une tranche de première perte suivent d’autres calculs.", "guide": "/posts/transition-energetique-premiere-perte-finance-mixte/"},
    {"sigle": "Additionnalité financière", "nom": "Financement rendu possible ou amélioré par une intervention", "def": "Contribution d’une intervention qui permet un financement autrement indisponible, insuffisant ou offert à des conditions empêchant un investissement viable. Son évaluation compare les modalités obtenues à une situation crédible sans cette intervention. Le volume de capitaux associés au soutien décrit une structure de financement ; établir la différence produite demande des éléments supplémentaires sur les solutions disponibles.", "guide": "/posts/transition-energetique-premiere-perte-finance-mixte/"},
    {"sigle": "Finance lease (US GAAP)", "nom": "Location-financement dans les comptes du preneur américain", "def": "Catégorie de location du preneur selon les normes comptables américaines, fondée sur des critères comme le transfert de propriété, l’option d’achat, la durée et la valeur des paiements. Un droit d’usage et un passif sont reconnus au commencement. Les charges comprennent amortissement et intérêts. Le remboursement du principal relève des flux de financement ; les intérêts payés relèvent généralement de l’exploitation. Le CapEx communiqué dépend de la définition retenue par l’entreprise.", "guide": "/posts/microsoft-profit-ia-segments-capex-tresorerie/"},
    {"sigle": "Operating lease (US GAAP)", "nom": "Location-exploitation dans les comptes du preneur américain", "def": "Catégorie de location du preneur selon les normes comptables américaines, retenue lorsque les critères d’une finance lease ne sont pas remplis. Un droit d’usage et un passif sont généralement reconnus au commencement, avec une exemption possible pour les locations de courte durée. La charge locative est généralement étalée sur la durée du contrat. Les paiements relèvent en principe des flux d’exploitation, avec des exceptions pour certains coûts incorporés à un autre actif. Le périmètre du CapEx communiqué dépend de sa définition.", "guide": "/posts/microsoft-profit-ia-segments-capex-tresorerie/"},
    {"sigle": "Proposition de rectification", "nom": "Modification d’imposition soumise au contradictoire", "def": "Document motivé par lequel l’administration fiscale expose les modifications d’imposition qu’elle envisage et leurs raisons de fait et de droit. Dans la procédure contradictoire, le contribuable peut les accepter ou présenter ses observations dans le délai prévu. Les propositions peuvent être modifiées ou abandonnées à la suite de cet échange ; leur montant se distingue des sommes finalement mises en recouvrement et encaissées.", "guide": "/posts/cumcum-02-alertes-chronologie/"},
    {
      "sigle": "Retenue à la source",
      "nom": "Impôt collecté lors du paiement du revenu",
      "def": "Impôt prélevé lors du paiement d’un revenu et reversé au fisc par l’intervenant chargé de sa collecte. Pour un dividende transfrontalier, son application et son taux dépendent notamment du bénéficiaire, du droit interne et de la convention fiscale applicable. Un traité peut prévoir une réduction ou une exonération sous conditions.",
      "guide": "/posts/cumcum-01-dividende-mecanisme/"
    },
    {
      "sigle": "Prêt de titres",
      "nom": "Transfert temporaire de titres avec restitution convenue",
      "def": "Opération dans laquelle un prêteur transfère temporairement des actions ou obligations à un emprunteur, qui s’engage à lui restituer des titres équivalents. L’emprunteur fournit généralement un collatéral et paie une rémunération. Le prêt peut servir à une livraison, à la tenue de marché ou à une couverture ; les garanties et les paiements liés aux revenus dépendent du contrat.",
      "guide": "/posts/cumcum-01-dividende-mecanisme/"
    },
    {
      "sigle": "Bénéficiaire effectif",
      "nom": "Qualité fiscale liée à la jouissance du revenu",
      "def": "Dans le contexte fiscal des dividendes, personne qui a le droit d’utiliser le revenu et d’en jouir, sans obligation juridique ou contractuelle de le retransmettre. Cette qualité s’apprécie à partir des engagements et de la situation effective, selon les conditions de la convention fiscale concernée. La détention juridique du titre et l’exposition à sa performance constituent des questions distinctes.",
      "guide": "/posts/cumcum-01-dividende-mecanisme/"
    },
    {
      "sigle": "CJIP",
      "nom": "Convention judiciaire d’intérêt public",
      "def": "Convention conclue entre le procureur et une personne morale dans les cas prévus par le droit français, puis soumise à validation judiciaire. Elle peut prévoir une amende d’intérêt public et d’autres obligations. Sa validation n’emporte pas déclaration de culpabilité et ne vaut pas condamnation ; l’exécution des obligations prévues éteint l’action publique pour les faits couverts.",
      "guide": "/posts/cumcum-01-dividende-mecanisme/"
    },
    {
      sigle: 'Provision comptable', nom: 'Passif au montant ou à l’échéance incertain',
      def: 'Au sens d’IAS 37, passif dont le montant ou l’échéance est incertain. Sa comptabilisation suppose une obligation actuelle issue d’un événement passé, une sortie probable de ressources et une estimation fiable du montant. La charge et le paiement peuvent intervenir à des dates différentes. Les indemnités de cessation d’emploi relèvent d’IAS 19.',
      guide: '/posts/barclays-ia-preuves-suppressions-postes/',
    },
    {
      sigle: 'Coefficient d’exploitation', nom: 'Charges rapportées aux revenus d’une banque',
      def: 'Rapport des charges retenues aux revenus d’une banque sur une même période. Barclays le calcule en divisant les dépenses totales d’exploitation par le revenu total. Les périmètres et ajustements peuvent varier selon les établissements. Le ratio peut baisser lorsque les revenus progressent plus vite que les dépenses, même si celles-ci augmentent.',
      guide: '/posts/barclays-ia-preuves-suppressions-postes/',
    },
    {"sigle": "Financement sans recours", "nom": "Non-recourse project finance", "def": "Financement dont le remboursement repose principalement ou exclusivement sur les flux et les actifs du projet, avec un recours limité à ce périmètre plutôt qu’au patrimoine général des actionnaires. Les garanties, exceptions et engagements des sponsors doivent être vérifiés dans les contrats et le droit applicable. La qualification sans recours laisse aux prêteurs un risque économique sur le projet.", "guide": "/posts/aimants-terres-rares-gm-vac-usine-contrat/"},
    {"sigle": "Forbearance", "nom": "Suspension temporaire de certains recours des prêteurs", "def": "Accord par lequel des prêteurs acceptent temporairement de suspendre l’exercice de certains recours pour des manquements identifiés, sous les conditions convenues. Dans le cas e-VAC, l’accord de septembre 2026 porte sur des événements de défaut précis, sans prolonger l’échéance du prêt ni modifier son principal. Sa portée dépend des clauses et de la durée de suspension.", "guide": "/posts/aimants-terres-rares-gm-vac-usine-contrat/"},
    { sigle: 'ALM', nom: 'Gestion actif-passif', def: 'Gestion coordonnée des placements et des engagements d’un établissement. Pour un assureur, elle rapproche les montants, échéances, devises et sensibilités des actifs de ceux des prestations promises, tout en prévoyant les besoins de liquidité. Les rachats des assurés et les autres options des contrats peuvent modifier les flux attendus.', guide: '/guides/lire-la-solidite-d-un-assureur-vie/' },
    { sigle: 'TRS', nom: 'Total return swap, swap de rendement total', def: 'Contrat dérivé transférant le rendement économique total d’un actif de référence, y compris ses revenus, ses variations de prix et ses pertes de crédit, en échange d’une rémunération de financement selon les termes convenus. L’exposition peut changer de mains tandis que la propriété juridique de l’actif reste inchangée. La protection dépend de l’exécution des paiements promis.', guide: '/posts/barclays-credit-prive-trs-risque/' },
    { sigle: 'Risque de contrepartie', nom: 'Risque de crédit de contrepartie', def: 'Risque qu’une contrepartie fasse défaut avant le règlement définitif des flux d’une transaction. Une perte peut survenir lorsque les contrats ont une valeur économique positive pour l’autre partie au moment du défaut. L’exposition varie avec les marchés ; les garanties et la compensation influencent la perte résiduelle.', guide: '/posts/barclays-credit-prive-trs-risque/' },
    { sigle: 'Ensemble de compensation', nom: 'Netting set', def: 'Dans le cadre de Bâle, groupe de transactions avec une même contrepartie relevant d’un accord de compensation bilatérale juridiquement exécutoire et reconnu pour le calcul du capital réglementaire. Une transaction sans accord reconnu constitue son propre ensemble. Des contrats opposés conclus avec des contreparties distinctes relèvent d’ensembles distincts.', guide: '/posts/barclays-credit-prive-trs-risque/' },
    { sigle: 'Crédit renouvelable', nom: 'Revolving credit facility ou revolver', def: 'Facilité permettant de tirer des fonds, de les rembourser puis de les réemprunter pendant une période définie, dans les limites et sous les conditions du contrat. Elle peut financer le décalage entre les dépenses de production et les encaissements. Son plafond engagé se distingue du montant effectivement tiré et de la trésorerie disponible.', guide: '/posts/jpmorgan-capital-strategique/' },
    { sigle: 'Prêt senior garanti', nom: 'Senior secured loan', def: 'Prêt assorti de sûretés sur des actifs et d’un rang prioritaire par rapport à certaines autres créances. Le contrat et le droit applicable déterminent la priorité et les droits sur les actifs. Cette protection ne garantit ni un remboursement intégral ni une prise en charge automatique des pertes par un État.', guide: '/posts/jpmorgan-capital-strategique/' },
    { sigle: 'Covenant', nom: 'Engagement contractuel de l’emprunteur', def: 'Clause d’un financement imposant à l’emprunteur une obligation, une restriction ou un seuil financier, comme un minimum de liquidité. Les définitions, dates de contrôle, exceptions et délais de remède du contrat déterminent son application et les conséquences d’un manquement. Le calcul de la marge disponible exige les modalités précises de cette clause.', guide: '/posts/nebius-citi-credit-364-jours-gpu/' },
    {"sigle": "Garantie de prêt", "nom": "Engagement d’un garant envers les prêteurs", "def": "Engagement d’un garant envers les prêteurs, couvrant le risque de défaut dans le périmètre fixé par le contrat. Les banques avancent les fonds lors du tirage ; l’emprunteur reste tenu de rembourser. Le paiement du garant dépend des conditions d’appel. Une garantie publique crée un engagement éventuel, distinct d’un décaissement de l’État.", "guide": "/posts/apres-cyberattaque-07-etat-financement-crise/"},
    {"sigle": "Responsabilité maximale", "nom": "Mesure d’exposition UKEF, intérêts compris", "def": "Dans le glossaire d’UKEF, montant maximal des sommes payables au titre d’un produit, intérêts compris. UKEF utilise cette mesure pour l’exposition avant émission de la couverture. Elle se distingue du principal du prêt, du montant tiré et d’une perte réalisée. Rattacher une ligne publiée à une facilité précise exige d’examiner le contrat et les références de l’opération.", "guide": "/posts/apres-cyberattaque-07-etat-financement-crise/"},
    { sigle: 'IRRBB', nom: 'Risque de taux du portefeuille bancaire', def: 'Risque que des variations défavorables des taux affectent le capital ou les revenus du portefeuille bancaire. Sa mesure rapproche la valeur économique des positions et les revenus attendus, avec leurs horizons et hypothèses propres.', guide: '/posts/banques-europeennes-dette-souveraine-choc-obligataire/' },
    { sigle: 'EVE', nom: 'Valeur économique des fonds propres', def: 'Valeur actualisée nette des flux des actifs, passifs et positions hors bilan dans une mesure de risque de taux. Sa variation sous scénario porte sur la vie résiduelle des positions ; elle se distingue du résultat comptable et du cours de l’action.', guide: '/posts/banques-europeennes-dette-souveraine-choc-obligataire/' },
    { sigle: 'NII', nom: 'Revenu net d’intérêts', def: 'Produits d’intérêts diminués des charges d’intérêts pendant une période, en tenant compte des couvertures. Une sensibilité NII dépend de l’horizon et des hypothèses du scénario. Elle ne désigne ni le bénéfice net total ni la valeur économique des fonds propres.', guide: '/posts/banques-europeennes-dette-souveraine-choc-obligataire/' },
  ],
},
{
  "titre": "Industrie & santé",
  "accent": "var(--color-signal)",
  "entries": [
    {"sigle": "WMT", "nom": "Tonne métrique humide", "def": "Unité de masse du minerai comprenant son humidité, abrégée wmt dans les rapports miniers. Le passage à une masse sèche utilise la teneur en eau du produit. Une comparaison entre un coût par tonne humide et un prix par tonne sèche exige donc une conversion cohérente et la vérification des postes de coût inclus.", "guide": "/posts/minerai-fer-prix-attente-fortescue-cmrg/"},
    {"sigle": "DMT", "nom": "Tonne métrique sèche", "def": "Unité de masse du minerai après exclusion de son humidité, abrégée dmt. Le prix par tonne sèche porte sur cette masse. La conversion depuis une quantité humide dépend de la teneur en eau du produit ; une tonne sèche de minerai contient du fer et les autres constituants secs du minerai.", "guide": "/posts/minerai-fer-prix-attente-fortescue-cmrg/"},
    { sigle: 'Urée', nom: 'Engrais azoté à 46 % d’azote', def: 'Engrais azoté commercialisé notamment sous forme de billes ou de granulés. Le produit courant contient 46 % d’azote en masse : 100 tonnes d’urée apportent donc 46 tonnes d’azote. Cette teneur ne mesure ni la quantité absorbée par la plante ni le rendement obtenu, qui dépendent notamment des conditions d’application et du sol.', guide: '/posts/ormuz-engrais-pari-cinq-navires/' },
    { sigle: 'DAP', nom: 'Phosphate diammonique', def: 'Engrais associant azote et phosphore, fabriqué à partir d’ammoniac et d’acide phosphorique. Son grade courant 18-46-0 contient 18 % d’azote et 46 % de phosphate disponible exprimé en équivalent P₂O₅. Ce second chiffre ne représente pas une teneur en phosphore élémentaire ni la part automatiquement absorbée par la culture.', guide: '/posts/ormuz-engrais-pari-cinq-navires/' },
    { sigle: 'Capitation', nom: 'Paiement forfaitaire par patient et par période', def: 'Mode de rémunération dans lequel un médecin ou un groupe de médecins reçoit un montant fixé par patient et par période, généralement mensuelle, pour un ensemble défini de services et de frais, indépendamment du nombre de prestations réalisées. Le périmètre couvert et les protections contractuelles déterminent le risque de dépenses porté par le prestataire. Ce paiement ne mesure pas la qualité des soins.', guide: '/posts/humana-blackrock-promesse-cliniques/' },
    {
      "sigle": "Cyclotron",
      "nom": "Accélérateur de particules pour la production de radionucléides",
      "guide": "/posts/ge-healthcare-achete-du-temps/",
      "def": "Accélérateur de particules chargées. En médecine nucléaire, l’irradiation d’une cible peut produire des radionucléides utilisés pour fabriquer des radiopharmaceutiques. Le médicament destiné au patient nécessite encore des étapes de préparation et de contrôle."
    },
    {
      "sigle": "TEP",
      "nom": "Tomographie par émission de positons",
      "guide": "/posts/ge-healthcare-achete-du-temps/",
      "def": "Technique d’imagerie utilisant un traceur radioactif émetteur de positons pour observer des processus biologiques. Le scanner détecte les photons issus de leur annihilation. L’information obtenue dépend du traceur employé. L’acronyme anglais est PET."
    },
    {
      "sigle": "Demi-vie",
      "nom": "Demi-vie physique radioactive",
      "guide": "/posts/ge-healthcare-achete-du-temps/",
      "def": "Durée nécessaire pour que l’activité d’un radionucléide diminue de moitié par décroissance nucléaire. La demi-vie physique se distingue de la durée de conservation d’un médicament et ne fixe pas, à elle seule, son délai maximal de transport."
    },
    {
      "sigle": "CMO",
      "nom": "Contract Manufacturing Organization",
      "guide": "/posts/ge-healthcare-achete-du-temps/",
      "def": "Entreprise qui réalise des opérations de fabrication sous contrat pour un tiers. Le périmètre confié dépend du contrat. Dans le médicament, l’externalisation ne dispense pas les parties des exigences de qualité applicables."
    },
    {
      "sigle": "CDMO",
      "nom": "Contract Development and Manufacturing Organization",
      "guide": "/posts/ge-healthcare-achete-du-temps/",
      "def": "Prestataire de développement et de fabrication sous contrat. Son intervention peut réunir la mise au point ou le transfert d’un procédé et la production. Les activités confiées restent définies par le contrat ; le sigle ne constate pas l’approbation d’un médicament."
    },
    {
      "sigle": "Théranostique",
      "nom": "Association du diagnostic et du traitement ciblé",
      "guide": "/posts/ge-healthcare-achete-du-temps/",
      "def": "Démarche associant diagnostic et traitement ciblé. En médecine nucléaire, des molécules apparentées visant la même cible peuvent porter des radionucléides différents pour l’imagerie et la thérapie. Un traceur diagnostique ne constitue pas, à lui seul, un traitement."
    }
  ]
},
  {
    titre: 'Macro & banques centrales',
    accent: 'var(--color-signal)',
    entries: [
      {
        sigle: 'Ticket modérateur',
        nom: 'Part du tarif laissée à l’assuré après remboursement public',
        def: 'Fraction du tarif de référence d’un soin qui reste à couvrir après intervention de l’Assurance maladie. Le taux varie selon le soin et les exonérations. Les garanties des contrats responsables couvrent cette part pour les soins courants concernés, dans les limites prévues par le code de la sécurité sociale.',
        guide: '/posts/securite-sociale-complementaires-sante/',
      },
      {
        sigle: 'Reste à charge',
        nom: 'Somme payée directement par le patient après remboursement',
        def: 'Dépense médicale laissée au patient après les remboursements de l’Assurance maladie et de sa complémentaire, s’il en a une. Elle peut comprendre une franchise, un dépassement ou un soin hors remboursement. Les cotisations d’assurance relèvent d’un autre poste du budget.',
        guide: '/posts/securite-sociale-complementaires-sante/',
      },
      {"sigle": "Commissionnaire de transport", "nom": "Organisateur de transport pour le compte d’un client", "def": "En droit français, opérateur qui organise et fait exécuter un transport sous sa responsabilité et en son propre nom pour le compte d’un client. Il peut acheter des prestations à d’autres transporteurs. Dans l’analyse économique du transit, les montants facturés et les services achetés doivent être distingués pour comprendre la rémunération conservée, avant les charges propres de l’organisateur.", "guide": "/posts/cma-cgm-maritime-logistique-marges/"},
      {"sigle": "Qualification industrielle", "nom": "Évaluation d’une technologie dans son usage de production", "def": "Démarche d’essais et d’évaluation visant à apprécier une technologie dans un usage industriel défini. Pour les semi-conducteurs, elle peut examiner la régularité d’un procédé, sa compatibilité avec les autres étapes et ses effets sur la qualité des produits. Les résultats alimentent une décision selon les exigences du client. Les conditions de vente et la commande relèvent ensuite de l’accord commercial.", "guide": "/posts/sk-hynix-preuve-industrielle/"},
      {"sigle": "Externalisation", "nom": "Activité confiée à un prestataire extérieur", "def": "Recours à un prestataire extérieur pour réaliser une activité de l’entreprise. Le travail peut rester dans le même pays ou être effectué à l’étranger. Le changement porte sur l’organisation qui exécute l’activité.", "guide": "/posts/licenciements-ia-delocalisations-qantas-ai-washing/"},
      {"sigle": "Délocalisation", "nom": "Transfert d’une activité vers un autre pays", "def": "Transfert total ou partiel d’une activité vers un autre pays. Elle peut rester dans le même groupe ou être confiée à une entreprise extérieure. Une délocalisation avec prestataire étranger combine changement de pays et externalisation.", "guide": "/posts/licenciements-ia-delocalisations-qantas-ai-washing/"},
      {"sigle": "Glissement annuel", "nom": "Variation par rapport au même mois de l’année précédente", "def": "Évolution d’un indice entre un mois et le même mois de l’année précédente. Elle se calcule en divisant le niveau courant par celui d’il y a douze mois, puis en retranchant un et en multipliant par cent. Elle doit être distinguée de la variation mensuelle, de la moyenne annuelle et d’une variation cumulée sur neuf mois.", "guide": "/posts/inflation-budget/"},
      {"sigle": "Pondération de consommation", "nom": "Part d’un poste dans un panier de dépenses", "def": "Poids attribué à un poste selon la part des dépenses qu’il représente dans la consommation couverte. Dans l’IPC, les pondérations sont actualisées chaque année et les indices sont chaînés annuellement. Pour un exemple de panier individuel à période fixe, le poids d’un poste correspond à son montant de départ divisé par le total. Le regroupement des produits conserve des différences de composition à l’intérieur de chaque catégorie.", "guide": "/posts/inflation-budget/"},
      {"sigle": "Taux d’effort en logement", "nom": "Dépenses de résidence principale rapportées aux revenus", "def": "Rapport entre les dépenses de résidence principale et les revenus, exprimé en pourcentage. Le taux net retranche les aides au logement des dépenses. Dans les tableaux de l’enquête Logement début 2024, le ratio rapporte les sommes des dépenses et des revenus de chaque groupe ; les revenus précèdent les impôts directs et excluent les aides au logement. Les dépenses des accédants incluent le capital remboursé. Ces conventions doivent accompagner toute comparaison des statuts d’occupation.", "guide": "/posts/inflation-budget/"},
      {"sigle": "Dépenses pré-engagées", "nom": "Dépenses liées à des contrats difficiles à renégocier rapidement", "def": "Catégorie statistique de dépenses réalisées dans le cadre de contrats difficiles à renégocier à court terme. Elle comprend le logement et les charges associées, certains abonnements, les assurances hors assurance-vie et des services financiers. Le périmètre des comptes nationaux inclut des loyers imputés aux propriétaires occupants et certains services financiers estimés. Un achat indispensable, comme l’alimentation, peut rester hors de cette catégorie.", "guide": "/posts/inflation-budget/"},
      {"sigle": "IOSS", "nom": "Guichet unique de TVA à l’importation", "def": "Régime facultatif de TVA pour les ventes à distance de biens importés dans l’Union européenne, en envois de valeur intrinsèque inférieure ou égale à 150 euros, hors produits soumis à accise. La TVA est collectée lors du paiement de la commande et déclarée via un guichet unique. Une importation correctement déclarée sous ce régime est exonérée de TVA à cette étape. Les droits de douane et frais de traitement suivent leurs règles propres.", "guide": "/posts/petits-colis-frais/"},
      {"sigle": "Article douanier", "nom": "Unité de marchandises dans une déclaration", "def": "Une ou plusieurs marchandises d’un même envoi partageant le classement tarifaire, la description et, lorsque les données exigées le prévoient, l’origine. Des objets identiques peuvent être regroupés sur une ligne si ces critères sont respectés ; le nombre de lignes dépend de la déclaration correctement établie. Cette unité douanière se distingue du colis physique et du nombre d’objets achetés.", "guide": "/posts/petits-colis-frais/"},
      {"sigle": "Valeur intrinsèque", "nom": "Prix des marchandises pour apprécier un seuil douanier", "def": "Pour des marchandises commerciales, prix des biens eux-mêmes lorsqu’ils sont vendus pour être exportés vers l’Union européenne. Les frais de transport et d’assurance sont exclus lorsqu’ils sont indiqués séparément ; les autres taxes et impositions identifiables sont également exclues. Des frais de livraison inclus dans le prix et non isolés restent dans cette valeur. Le montant total payé et la valeur utilisée pour apprécier un seuil douanier peuvent donc différer.", "guide": "/posts/petits-colis-frais/"},
      {"sigle": "Wafer", "nom": "Plaquette support des circuits intégrés", "def": "Plaquette mince sur laquelle sont fabriqués les circuits intégrés. Les wafers de silicium sont découpés dans un lingot cristallin, puis leur surface est préparée pour la fabrication. Plusieurs circuits sont formés sur la même plaquette avant leur séparation en puces individuelles.", "guide": "/posts/helium-geopolitique-sous-les-puces/"},
      {"sigle": "ESC", "nom": "Support électrostatique de plaquette", "def": "Support qui maintient une plaquette pendant certaines opérations de fabrication par une force électrostatique. Un gaz de refroidissement arrière peut faciliter l’échange thermique entre la plaquette et ce support. La pression du gaz, la courbure de la plaquette et l’uniformité du maintien influencent le fonctionnement de cette interface.", "guide": "/posts/helium-geopolitique-sous-les-puces/"},
      {"sigle": "Conductivité thermique", "nom": "Transport de chaleur sous un gradient de température", "def": "Propriété reliant le flux de chaleur par conduction au gradient de température dans un matériau. Elle s’exprime en watts par mètre-kelvin, W·m⁻¹·K⁻¹. Comparer des gaz exige de préciser la température et les conditions de pression ; une valeur à la limite des gaz dilués caractérise le gaz dans ce régime.", "guide": "/posts/helium-geopolitique-sous-les-puces/"},
      { sigle: 'CES', nom: 'Consumer Expectations Survey de la BCE', def: 'Enquête mensuelle en ligne de la BCE auprès d’adultes des pays participants de la zone euro. Elle recueille leurs perceptions, anticipations et intentions concernant les prix, les revenus, les dépenses et les conditions économiques. Les résultats sont pondérés selon la population. Ils décrivent les réponses des consommateurs ; ils se distinguent des projections économiques de la BCE.', guide: '/posts/bce-menages-facture-plus-lourde/' },
      { sigle: 'Winsorisation', nom: 'Traitement des valeurs extrêmes aux bornes retenues', def: 'Traitement statistique qui ramène les valeurs situées au-delà de seuils choisis à ces seuils, en conservant les observations concernées. Dans les indicateurs quantitatifs de la CES, les bornes sont les 2e et 98e percentiles de la distribution pondérée, calculés par pays et vague. Le traitement limite l’influence des réponses extrêmes sur la moyenne.', guide: '/posts/bce-menages-facture-plus-lourde/' },
      { sigle: 'Quintile de revenu', nom: 'Groupe classé dans la distribution des revenus', def: 'L’un des cinq groupes obtenus en classant une population selon le revenu, chacun représentant environ un cinquième de son poids. Dans la CES, les seuils reposent sur le revenu disponible du ménage et sont calculés par pays, vague et module, avec les pondérations de l’enquête. Le premier quintile regroupe les revenus les plus faibles ; le cinquième, les plus élevés. Ces groupes décrivent le revenu, distinct du patrimoine.', guide: '/posts/bce-menages-facture-plus-lourde/' },
    {"sigle": "Crédit d’impôt transférable", "nom": "Cession d’un crédit fiscal contre du numéraire", "def": "Aux États-Unis, le régime de la section 6418 permet à un contribuable éligible de céder tout ou partie de certains crédits d’impôt, dont le crédit 48C, à un tiers non lié contre un paiement exclusivement en numéraire. Le crédit attribué, le prix brut de cession et la trésorerie nette après frais sont des montants distincts. Les conditions fiscales et les obligations de conformité continuent de s’appliquer.", "guide": "/posts/aimants-terres-rares-gm-vac-usine-contrat/"},
      { sigle: 'Niveau de vie', nom: 'Revenu disponible par unité de consommation', def: 'Revenu disponible du ménage divisé par son nombre d’unités de consommation, pour tenir compte de sa taille et de sa composition. L’échelle de l’OCDE modifiée attribue une unité au premier adulte, une demi-unité aux autres personnes de quatorze ans ou plus et trois dixièmes aux enfants plus jeunes. Chaque membre d’un même ménage reçoit ainsi le même niveau de vie statistique.', guide: '/posts/budget-2027-repartition-effort-risque/' },
      { sigle: 'Propension marginale à consommer', nom: 'Réponse de la consommation à une variation de revenu', def: 'Part d’une variation du revenu disponible qui se traduit par une variation de consommation, sur un horizon défini. Sa mesure dépend du type de choc, de son anticipation et des liquidités du ménage. Le rapport entre consommation totale et revenu total mesure, lui, une propension moyenne.', guide: '/posts/budget-2027-repartition-effort-risque/' },
      { sigle: 'Multiplicateur budgétaire', nom: 'Réponse du PIB à une mesure budgétaire', def: 'Rapport entre la variation du PIB attribuée à une mesure budgétaire discrétionnaire et la variation de dépense publique ou de prélèvement qui l’a déclenchée, relativement à un scénario de référence. Le signe, l’horizon et les conventions de calcul doivent être précisés. Sa valeur dépend notamment de l’instrument, de la conjoncture et des conditions monétaires.', guide: '/posts/budget-2027-repartition-effort-risque/' },
      {
        "sigle": "Valeur ajoutée",
        "nom": "Contribution productive après déduction des consommations intermédiaires",
        "def": "Valeur de la production d’une activité diminuée des biens et services consommés pour la réaliser. La valeur ajoutée brute conserve la consommation de capital fixe. Le PIB correspond à la somme des valeurs ajoutées brutes des producteurs résidents, augmentée des impôts sur les produits et diminuée des subventions sur les produits. Le chiffre d’affaires d’une chaîne entière additionne aussi les achats entre ses étapes.",
        "guide": "/posts/apres-cyberattaque-04-jlr-empreinte-pib/"
      },
      {
        "sigle": "Effet de base",
        "nom": "Influence du niveau de comparaison sur un taux de variation",
        "def": "Influence du niveau de départ sur une variation exprimée en pourcentage. À niveau final identique, une base de comparaison plus faible donne une hausse plus élevée. Un rebond mesuré par rapport à une période perturbée renseigne le rythme d’activité ; établir le rattrapage d’une production reportée demande aussi de suivre les volumes cumulés et les commandes.",
        "guide": "/posts/apres-cyberattaque-04-jlr-empreinte-pib/"
      },

      { sigle: 'Rente d’innovation', nom: 'Revenu d’une avance technique', def: 'Revenu tiré d’une avance technique au-delà des coûts courants de production. Il peut contribuer à couvrir les dépenses de recherche. Son montant et sa durée dépendent notamment de la concurrence, de l’imitation, de l’obsolescence et des droits permettant de conserver cet avantage. Une rente anticipée dans un modèle constitue une hypothèse distincte d’un bénéfice observé.', guide: '/posts/ia-debouches-rentabilite-innovation/' },
      { sigle: 'TiVA', nom: 'Commerce en valeur ajoutée', def: 'Indicateurs de l’OCDE qui attribuent aux pays et aux secteurs la valeur ajoutée incorporée dans les échanges et la demande finale, à partir de tableaux internationaux entrées-sorties. Ils distinguent notamment le contenu intérieur et étranger des exportations brutes. Leur périmètre et leur période doivent être précisés ; ils ne recensent pas les entreprises acheteuses finales.', guide: '/posts/commerce-mondial-rythme-commandes-ia/' },
      { sigle: 'Effet fouet', nom: 'Amplification des commandes dans une chaîne d’approvisionnement', def: 'Mécanisme par lequel les commandes transmises aux fournisseurs fluctuent davantage que la demande en aval. Les révisions de prévisions et les ajustements de stocks peuvent amplifier le mouvement à plusieurs étapes. Son ampleur dépend des délais, des contrats et des pratiques de commande ; une simulation de déstockage ne mesure pas un coefficient applicable à une filière réelle.', guide: '/posts/commerce-mondial-rythme-commandes-ia/' },
      {
        "sigle": "Option extérieure",
        "nom": "Solution de repli dans une négociation",
        "def": "Alternative disponible lorsqu’une relation ou une négociation s’arrête. Pour un salarié, elle dépend notamment des autres emplois accessibles et des conditions pour les obtenir ; pour une entreprise, des possibilités de remplacement ou de réorganisation. Son effet sur le partage dépend de la crédibilité de ces alternatives et du cadre de négociation.",
        "guide": "/posts/ia-salaires-pouvoir-partir/"
      },
      {
        "sigle": "Part du travail",
        "nom": "Rémunération du travail rapportée à la valeur ajoutée",
        "def": "Part de la valeur ajoutée attribuée à la rémunération du travail. La compensation des salariés comprend les salaires et les cotisations employeur ; certaines mesures agrégées imputent aussi le revenu du travail des indépendants. Le secteur, le traitement des impôts et la convention de valeur ajoutée doivent être précisés. Cette part peut baisser alors que les rémunérations augmentent.",
        "guide": "/posts/ia-salaires-pouvoir-partir/"
      },
      {
        "sigle": "Wage tracker BCE",
        "nom": "Suivi des salaires négociés à partir des accords",
        "def": "Ensemble d’indicateurs de l’Eurosystème construits à partir des accords collectifs actifs des pays participants. Leur composante prospective exploite les clauses déjà connues et reste conditionnelle et révisable. Elle ne constitue pas une prévision de tous les salaires. La couverture statistique mesure les salariés présents dans les données, pas l’ensemble des salariés couverts par la négociation collective.",
        "guide": "/posts/ia-salaires-pouvoir-partir/"
      },
      { sigle: 'Couverture de change', nom: 'Protection d’une exposition en devise', def: 'Opération visant à réduire le risque de variation du change sur un montant et une échéance définis, notamment avec un contrat à terme ou un swap de devises. Protéger le montant prévu ne fixe ni le prix de la marchandise ni les devises supplémentaires nécessaires si la dépense augmente.', guide: '/posts/dollar-facture-energie/' },
      { sigle: 'Termes de l’échange', nom: 'Prix des exportations rapportés aux prix des importations', def: 'Rapport entre l’indice des prix d’exportation et celui des prix d’importation d’une économie. Une hausse indique que les mêmes exportations peuvent acheter davantage d’importations. Cet indicateur de prix se distingue du solde commercial, qui dépend aussi des quantités échangées.', guide: '/posts/dollar-facture-energie/' },
{
  "sigle": "APD",
  "nom": "Aide publique au développement",
  "def": "Mesure des efforts publics consacrés principalement au développement économique et au bien-être des pays admissibles selon les règles du Comité d’aide au développement de l’OCDE. Le total de référence repose sur l’équivalent-don. Certaines dépenses réalisées dans le pays donneur sont admissibles : le total ne représente donc pas uniquement des versements reçus par les pays partenaires.",
  "guide": "/posts/aide-internationale-retrait-deborde-budgets/"
},
{
  "sigle": "Équivalent-don",
  "nom": "Mesure statistique de l’effort du donneur",
  "def": "Valeur monétaire de la part de générosité d’un financement selon les conventions du CAD de l’OCDE. Pour un prêt, elle dépend des conditions de remboursement et du taux d’actualisation retenu. Elle se distingue du principal prêté et des flux nets de décaissements et remboursements observés pendant l’année.",
  "guide": "/posts/aide-internationale-retrait-deborde-budgets/"
},
{
  "sigle": "IDA",
  "nom": "Association internationale de développement",
  "def": "Institution du Groupe de la Banque mondiale qui fournit principalement des crédits concessionnels et des dons aux pays admissibles. Son financement combine contributions des donneurs, remboursements antérieurs et mobilisation du bilan, notamment sur les marchés. Une enveloppe de reconstitution, un engagement et un décaissement reçu sont des étapes distinctes.",
  "guide": "/posts/aide-internationale-retrait-deborde-budgets/"
},
      { sigle: 'Collatéral', nom: 'Actif remis en garantie', def: 'Actif mobilisé pour garantir une dette, par nantissement ou transfert de propriété selon le montage. Le prêteur peut le réaliser si l’emprunteur ne respecte pas ses obligations, selon le contrat et le droit applicable. Dans les opérations de l’Eurosystème, l’actif doit être admissible et sa valeur retenue tient compte des décotes et des autres mesures de contrôle du risque. Une garantie apporte une capacité de financement, sans créer de fonds propres.', guide: '/posts/bce-garanties-banques-credit-novembre-2026/' },
      { sigle: 'Décote de garantie', nom: 'Valuation haircut', def: 'Réduction appliquée à la valeur d’un actif remis en garantie pour protéger le prêteur contre une perte lors de sa réalisation. À valeur inchangée, une décote plus élevée réduit la couverture disponible et impose davantage de garanties pour couvrir la même dette. Elle se distingue du taux d’intérêt payé sur le financement et d’une perte comptable sur l’actif.', guide: '/posts/bce-garanties-banques-credit-novembre-2026/' },
      { sigle: 'ECAF', nom: 'Eurosystem Credit Assessment Framework', def: 'Cadre d’évaluation du crédit de l’Eurosystème. Il définit les procédures et les systèmes acceptés pour apprécier la qualité des actifs proposés en garantie, de leurs émetteurs, débiteurs ou garants. Les évaluations sont rapprochées d’une échelle harmonisée de qualité. Les agences externes constituent une source parmi plusieurs ; satisfaire au critère de crédit ne suffit pas à remplir toutes les conditions d’admissibilité.', guide: '/posts/bce-garanties-banques-credit-novembre-2026/' },
      {"sigle": "Transmission des prix", "nom": "Répercussion des coûts dans les prix de vente", "def": "Ajustement du prix de vente après une variation d’un coût ou d’un prix en amont. Il se mesure avec un produit, une devise, un périmètre et un délai définis. Un rapport entre deux variations hebdomadaires ne suffit pas à estimer la transmission : les calendriers, les taxes et les autres coûts peuvent différer.", "guide": "/posts/reserves-petrolieres-transmission-prix-pompe/"},
      {"sigle": "Contrefactuel", "nom": "Résultat estimé en l’absence d’une intervention", "def": "Trajectoire estimée qui aurait prévalu sans une intervention, les autres conditions pertinentes étant prises en compte. Elle permet de comparer le résultat observé à un scénario sans l’opération. Elle dépend du modèle et de ses hypothèses ; une baisse observée après une annonce ne suffit pas à lui attribuer cette baisse.", "guide": "/posts/reserves-petrolieres-transmission-prix-pompe/"},
      {"sigle": "VAN", "nom": "Valeur actuelle nette", "def": "Somme des flux de trésorerie futurs actualisés, diminuée de la dépense initiale. Elle dépend du montant et du calendrier des flux ainsi que du taux d’actualisation choisi. Une VAN positive indique que les flux supposés dépassent la mise initiale en valeur actuelle ; elle ne garantit pas la réalisation des revenus.", "guide": "/posts/deficit-commercial-americain-importations-aout-2026/"},
      {"sigle": "Bonification d’intérêt", "nom": "Prise en charge d’une partie des intérêts par un tiers", "def": "Soutien par lequel un tiers, par exemple le budget public, finance une partie des intérêts dus sur un prêt éligible. Le coût payé par l’emprunteur baisse selon l’assiette, le taux et la durée prévus ; le capital reste à rembourser. L’aide peut diminuer avec le capital restant dû et prendre fin avant le prêt.", "guide": "/posts/chine-credit-immobilier-bonification-mensualites/"},
      {"sigle": "PSL", "nom": "Pledged Supplementary Lending", "def": "Facilité de financement collatéralisée de la Banque populaire de Chine destinée aux banques de développement et de politique publique. Elle fournit des ressources pour les domaines autorisés par la banque centrale. Son taux et son périmètre déterminent ce canal de financement ; une bonification budgétaire des intérêts des ménages suit un autre circuit.", "guide": "/posts/chine-credit-immobilier-bonification-mensualites/"},
      { sigle: 'Repricing obligataire', nom: 'Réévaluation des prix et des rendements obligataires', def: 'Ajustement des prix et des rendements des obligations lorsque les conditions de financement ou les anticipations changent. Pour un titre à flux fixes, une hausse du rendement demandé réduit son prix. La réaction du prix de marché est immédiate ; la transmission aux intérêts de l’émetteur dépend des nouvelles émissions, des échéances et des clauses de taux.', guide: '/posts/le-monde-redecouvre-le-prix-de-l-argent/' },
      { sigle: 'OFZ', nom: 'Obligations fédérales russes', def: 'Titres de dette émis par l’État fédéral russe. Ils apportent un financement contre des paiements futurs selon les clauses de chaque émission. À paiements futurs identiques, un prix d’adjudication plus bas donne un rendement plus élevé. Un coupon variable évolue avec son taux de référence. Une opération de repo peut procurer de la liquidité au détenteur d’un titre éligible, sous conditions et avec décote.', guide: '/posts/budget-russe-2027-defense-dette-banques-credit/' },
{
  "sigle": "Offtake",
  "nom": "Contrat d’achat d’une production future",
  "def": "Engagement d’acheter une production à venir suivant des volumes, des prix et des conditions convenus. Pour un projet carbone, cet accord sécurise un débouché et peut faciliter la recherche de financement. Les échéances de paiement, les avances et les conséquences d’un retard de livraison dépendent des clauses du contrat.",
  "guide": "/posts/google-mckinsey-carbone-paturages/"
},
{
  "sigle": "Silvopastoralisme",
  "nom": "Association d’arbres, de pâturages et d’animaux",
  "def": "Système agroforestier qui associe des arbres, une ressource fourragère et des animaux sur une même surface. Les effets sur la production et le stockage de carbone dépendent notamment des essences, de la densité, du climat et de la gestion. Évaluer un bénéfice climatique exige une comparaison avec une trajectoire sans le projet.",
  "guide": "/posts/google-mckinsey-carbone-paturages/"
},
{
  "sigle": "Permanence du carbone",
  "nom": "Maintien dans le temps du stockage crédité",
  "def": "Maintien dans le temps d’un stock de carbone auquel un bénéfice climatique est attribué. Un incendie, la mortalité des arbres ou un changement d’usage peuvent provoquer une perte. La durée des obligations, le suivi et le traitement des pertes doivent être précisés par les règles du programme et les engagements du projet.",
  "guide": "/posts/google-mckinsey-carbone-paturages/"
},
{
  "sigle": "Crédit carbone",
  "nom": "Unité de réduction ou d’absorption de gaz à effet de serre",
  "def": "Unité correspondant généralement à une tonne d’équivalent CO₂ de réduction ou d’absorption attribuée à un projet selon une méthode et un programme. Sa qualité dépend notamment de l’additionnalité, du scénario de référence, de la durée du stockage et de la prévention du double comptage. Son retrait dans un registre empêche sa réutilisation ; il ne diminue pas le bilan de cycle de vie du produit auquel l’acheteur l’associe.",
  "guide": "/posts/neutralite-carbone-credits-produit-promesse/"
},
{
  "sigle": "Additionnalité",
  "nom": "Bénéfice climatique dépendant du financement carbone",
  "def": "Condition selon laquelle une réduction ou une absorption de gaz à effet de serre n’aurait pas eu lieu sans l’incitation créée par les recettes des crédits carbone. Elle nécessite une comparaison avec une trajectoire crédible sans ce financement. L’existence du projet et sa conformité à une méthode ne suffisent pas à établir l’ampleur du bénéfice supplémentaire.",
  "guide": "/posts/neutralite-carbone-credits-produit-promesse/"
},
      { sigle: 'Price walking', nom: 'Hausse tarifaire liée à l’ancienneté', def: 'Pratique consistant à augmenter le prix au fil des renouvellements en fonction de la propension du client à rester ou à accepter une hausse, indépendamment de l’évolution du risque assuré ou du coût du service. En assurance, elle peut pénaliser les clients qui comparent peu. Une hausse liée au coût des sinistres relève d’un autre mécanisme.', guide: '/posts/assurance-prix-fidelite/' },
      { sigle: 'Tarification algorithmique', nom: 'Algorithmic pricing', def: 'Utilisation de règles informatiques pour recommander ou fixer un prix à partir de données, par exemple les coûts, la demande ou les prix des concurrents. Elle peut reposer sur des règles fixes ou sur un apprentissage. Elle ne suppose ni personnalisation selon le client ni entente entre vendeurs ; ses effets dépendent du marché et du fonctionnement des outils.', guide: '/posts/prix-automatiques-concurrence-algorithmes/' },
      { sigle: 'SIEG', nom: 'Service d’intérêt économique général', def: 'Activité économique à laquelle une autorité publique impose des obligations de service public. Une compensation peut financer les coûts nets de ces obligations dans le cadre des règles européennes applicables. Son autorisation ne constate ni son versement ni la réalisation des engagements industriels.', guide: '/posts/penuries-medicaments-prix-disponibilite/' },
      { sigle: 'Principe actif', nom: 'Active pharmaceutical ingredient', def: 'Substance responsable de l’effet du médicament. Elle doit encore être transformée et conditionnée pour obtenir le produit destiné au patient. Un stock de principe actif et un stock de médicaments prêts à délivrer protègent donc des étapes différentes de l’approvisionnement.', guide: '/posts/penuries-medicaments-prix-disponibilite/' },
      { sigle: 'Reverse Yankee', nom: 'Obligation américaine en devise étrangère', def: "Obligation émise par une entreprise américaine dans une devise étrangère, notamment l’euro. Son coût dépend du taux de référence, de la prime de crédit et, le cas échéant, de la couverture du change. Un coupon plus faible dans une autre monnaie ne suffit donc pas à établir une économie de financement.", guide: '/posts/dette-ia-concurrence-etats-taux-credit/' },
      { sigle: 'Incidence fiscale', nom: 'Tax incidence', def: "Répartition économique finale de la charge d’un impôt entre les agents. Elle peut différer de l’identité du redevable légal qui verse la taxe. Pour un droit de douane, les ajustements de prix et de marges peuvent répartir la charge entre fournisseurs, importateurs et clients. Cette répartition dépend des conditions du marché et doit être estimée.", guide: '/posts/trump-5000-dollars-dividende-promesse-dette/' },
      {
        sigle: 'XBRL',
        nom: 'eXtensible Business Reporting Language',
        def: 'Langage qui associe les chiffres d’un rapport financier à des étiquettes lisibles par les logiciels. Elles indiquent notamment la nature du montant, la période et l’unité. Dans un rapport en ligne, une instruction peut transformer le nombre 35 affiché en millions en une valeur de 35 000 000 pour le logiciel.',
        guide: '/posts/impots-multinationales-six-zeros/',
      },
      {
        sigle: 'Prix de transfert',
        nom: 'Prix des échanges entre sociétés liées',
        def: 'Montant convenu entre deux entreprises liées situées dans des pays différents pour un bien, un service ou le droit d’utiliser une technologie. Une redevance plus élevée réduit le bénéfice de la société qui la paie et augmente celui de la société qui la reçoit, à coûts constants. Le fisc peut comparer les conditions retenues à celles que des entreprises indépendantes auraient acceptées.',
        guide: '/posts/google-impots-france-irlande/',
      },
      {
        sigle: 'Taxe sur les services numériques',
        nom: 'TSN, prélèvement sur certaines recettes numériques',
        def: 'Prélèvement calculé sur les recettes de services numériques définis par la loi. En France, la TSN concerne certaines prestations d’intermédiation et de publicité ciblée. Le taux s’applique aux recettes taxables rattachées à la France après franchissement des seuils mondial et national.',
        guide: '/posts/taxe-numerique-ue-facture/',
      },
      { sigle: 'Stérilisation monétaire', nom: 'Monetary sterilisation', def: "Opération par laquelle une banque centrale compense l’effet d’une intervention sur la liquidité bancaire. Après un achat de devises ou d’or payé en monnaie locale, elle peut retirer la liquidité créée, notamment en émettant des titres rémunérés. Les intérêts versés constituent un coût distinct du résultat de l’achat initial.", guide: '/posts/ghana-or-cedi-goldbod-cout-devises/' },
      { sigle: 'Activité quasi budgétaire', nom: 'Quasi-fiscal activity', def: "Intervention d’une banque centrale ou d’un organisme public qui produit des effets comparables à une dépense, une subvention ou une recette de l’État, tout en étant comptabilisée hors du budget de l’administration centrale. Transférer cette activité au budget rend son coût plus visible sans le supprimer automatiquement.", guide: '/posts/ghana-or-cedi-goldbod-cout-devises/' },
      { sigle: 'Équivalent-subvention', nom: 'Grant equivalent', def: "Valeur monétaire de l’avantage accordé par une aide, notamment un prêt à taux favorable ou une garantie sous-tarifée. Pour un prêt, elle dépend de l’écart avec des conditions de financement comparables et de l’actualisation des flux. Elle se distingue du capital prêté, du risque couvert et de la perte finalement supportée par le prêteur.", guide: '/posts/aides-entreprises-211-milliards-chiffre-trompeur/' },
      { sigle: 'Dépense fiscale', nom: 'Tax expenditure', def: "Disposition qui réduit les recettes fiscales par rapport à une norme de référence. Son chiffrage dépend de cette norme et des données disponibles. Le gain budgétaire d’une suppression peut différer du coût affiché, car les bénéficiaires adaptent leur comportement et les dispositifs interagissent.", guide: '/posts/aides-entreprises-211-milliards-chiffre-trompeur/' },
      { sigle: 'Pacte Dutreil', nom: 'Allégement fiscal des transmissions d’entreprise', def: 'Régime français d’exonération partielle des droits de donation ou de succession sur une entreprise éligible. Il retire 75 % de la valeur éligible de l’assiette, sous conditions d’activité, de conservation et de direction ou de poursuite de l’exploitation. Une réduction distincte de 50 % des droits s’applique à certaines donations en pleine propriété avant les 70 ans du donateur.', guide: '/posts/dutreil-transmission-fortunes-familiales/' },
      { sigle: 'Soulte', nom: 'Paiement d’équilibrage entre lots', def: 'Somme due par la personne qui reçoit, lors d’un partage, un lot d’une valeur supérieure à ses droits, afin de rééquilibrer les lots. Dans une donation-partage d’entreprise, elle peut compenser les enfants qui ne reçoivent pas les titres. Son financement et son traitement fiscal dépendent de l’opération.', guide: '/posts/dutreil-transmission-fortunes-familiales/' },
      { sigle: 'FIMA', nom: 'Foreign and International Monetary Authorities Repo Facility', def: "Facilité de la Fed permettant aux autorités monétaires étrangères et internationales agréées d’obtenir temporairement des dollars contre leurs Treasuries conservés à la Fed de New York. La pension livrée dure une nuit ou sept jours calendaires : les dollars et intérêts doivent être remboursés pour reprendre les titres. Ce financement de réserves publiques reste distinct des emprunts privés en devises.", guide: '/posts/bessent-yen-dette-americaine-fima-rachats/' },
      { sigle: 'TFFF', nom: 'Tropical Forest Forever Facility', def: "Dispositif destiné à rémunérer la conservation des forêts tropicales. Son fonds d’investissement distinct, le TFIF, doit placer les capitaux et lui transférer les ressources distribuables. La charte adoptée le 22 juillet 2026 conditionne les paiements forestiers aux ressources disponibles et réserve au moins 20 % de l’allocation de chaque pays aux peuples autochtones et communautés locales.", guide: '/posts/tfff-forets-bresil-fonds-obligations-risques/' },
      { sigle: 'CPI', nom: 'Consumer Price Index', def: "Indice des prix à la consommation américain, publié chaque mois par le BLS. Mesure la variation d'un panier fixe de biens et services des ménages urbains. Le plus suivi des marchés, mais la Fed cible le PCE. Équivalent de l'IPC français.", guide: 'lire-le-cpi-inflation-us' },
      { sigle: 'IPC', nom: 'Indice des prix à la consommation', def: "Mesure française et européenne de l'inflation vécue par les ménages. Pendant du CPI américain." },
      { sigle: 'Core CPI', nom: 'Inflation sous-jacente', def: "CPI hors alimentation et énergie, les deux postes les plus volatils. Isole la tendance de fond des prix, suivie de près par la Fed et les marchés pour juger de la persistance de l'inflation.", guide: 'lire-le-cpi-inflation-us' },
      { sigle: 'Supercore', nom: 'Services hors logement', def: "Services hors énergie et hors logement, brique d'inflation la plus liée aux salaires et la plus collante. Mise en avant par la Fed pendant le resserrement de 2022-2023. Le BLS publie l'agrégat proche « services hors loyers du logement »." , guide: 'lire-le-cpi-inflation-us' },
      { sigle: 'OER', nom: 'Loyer imputé aux propriétaires', def: "Owners' equivalent rent : loyer que les propriétaires devraient payer pour habiter leur propre logement. Plus gros poste du CPI, environ 26 %. Mesuré par équivalence locative depuis 1987, il réagit avec retard aux loyers de marché.", guide: 'lire-le-cpi-inflation-us' },
      { sigle: 'CPI-W', nom: 'CPI for Urban Wage Earners', def: "Variante du CPI restreinte aux ménages d'ouvriers et d'employés, environ 30 % de la population. Sert de base légale à l'indexation des prestations de la Sécurité sociale (COLA).", guide: 'lire-le-cpi-inflation-us' },
      { sigle: 'C-CPI-U', nom: 'Chained CPI', def: "Version chaînée du CPI qui intègre les substitutions des consommateurs entre catégories. Croît un peu moins vite que le CPI classique. Publiée en provisoire puis révisée trimestriellement.", guide: 'lire-le-cpi-inflation-us' },
      { sigle: 'COLA', nom: 'Cost-of-Living Adjustment', def: "Revalorisation annuelle des prestations de la Sécurité sociale américaine, indexée sur le CPI-W. Relie directement la mesure de l'inflation au revenu de dizaines de millions de retraités.", guide: 'lire-le-cpi-inflation-us' },
      { sigle: 'M1', nom: 'Agrégat monétaire étroit', def: "Mesure la plus liquide de la monnaie selon la Fed : monnaie fiduciaire, dépôts à vue et, depuis mai 2020, les autres dépôts liquides dont l'épargne. Incluse dans la M2." },
      { sigle: 'M2', nom: 'Agrégat monétaire large', def: "Agrégat de la Fed (communiqué H.6) égal à la M1 plus les dépôts à terme de petit montant et les fonds monétaires de détail. Mesure le stock de monnaie et de quasi-monnaie détenu par le public non bancaire. Souvent lu comme baromètre de liquidité.", guide: 'm2-masse-monetaire-risk-on' },
      { sigle: 'MMF', nom: 'Money market fund', def: "Fonds monétaire : placement collectif en titres courts et liquides. Les parts de fonds monétaires de détail entrent dans la M2. Leur gonflement peut traduire un repli vers la sécurité plutôt qu'un appétit pour le risque.", guide: '/guides/lire-les-fonds-monetaires/' },
      { sigle: 'Vélocité', nom: 'Vélocité de la monnaie', def: "Vitesse à laquelle une unité de monnaie change de mains, soit le revenu nominal rapporté à la masse monétaire. Si la vélocité baisse, une hausse de la M2 peut ne nourrir ni l'inflation ni les marchés." },
      { sigle: 'PTF', nom: 'Productivité totale des facteurs', def: "Part de la croissance qui ne s'explique ni par plus de travail ni par plus de capital, mais par une meilleure efficacité (technologie, organisation). Mesure résiduelle et centrale du progrès technique. L'estimation d'Acemoglu chiffre l'apport de l'IA à au plus 0,5 à 0,66 % de PTF sur dix ans." },
      { sigle: 'Paradoxe de Solow', nom: 'Solow paradox', def: "Constat de Robert Solow en 1987, « on voit l'âge informatique partout sauf dans les statistiques de productivité » : le décalage entre des gains technologiques visibles au niveau des tâches et un effet longtemps introuvable dans la productivité agrégée. Réapparu avec l'IA générative." },
      { sigle: 'GPU', nom: 'Graphics Processing Unit', def: "Processeur capable d’exécuter de nombreux calculs en parallèle, utilisé notamment pour le rendu graphique et l’intelligence artificielle. Dans un service de calcul, ses performances dépendent aussi de la mémoire, des interconnexions et du logiciel ; sa capacité technique ne suffit pas à mesurer les recettes qu’il peut générer." },
      { sigle: 'EUV', nom: 'Extreme ultraviolet lithography', def: "Lithographie à ultraviolets extrêmes, utilisée pour imprimer les couches les plus complexes des puces avancées avec une lumière de 13,5 nm. Goulet industriel majeur car elle combine optique, vide, métrologie, logiciels et chaîne de fournisseurs spécialisée." },
      {"sigle": "DRAM", "nom": "Dynamic Random Access Memory", "def": "Famille de mémoire vive volatile qui conserve temporairement les données de travail d’un système et exige un rafraîchissement périodique de ses cellules. Elle perd ces données lorsque l’alimentation est coupée. Les mémoires DDR et HBM appartiennent à cette famille ; la mémoire flash NAND conserve les données sans alimentation et remplit une fonction de stockage.", "guide": "/posts/ia-memoire-prix-ordinateurs/"},
      {"sigle": "ASP", "nom": "Average Selling Price, prix de vente moyen", "def": "Indicateur commercial rapportant les revenus d’un ensemble de produits aux unités correspondantes vendues, sur une même période et dans un même périmètre. Sa variation peut combiner les changements de tarifs, de devises et de composition des ventes. Une moyenne plus élevée peut donc provenir d’une plus grande part de modèles chers ; elle se distingue d’un indice de prix à qualité comparable.", "guide": "/posts/ia-memoire-prix-ordinateurs/"},
      { sigle: 'Fonderie', nom: 'Fabrication de circuits intégrés pour des clients', def: 'Entreprise qui fabrique pour ses clients les circuits intégrés qu’ils ont conçus. Elle produit les puces sur des plaques de silicium, les wafers, avec les procédés et les capacités de ses usines.', guide: '/posts/tsmc-puces-data-centers-risque-electrique/' },
      {"sigle": "NAND", "nom": "Mémoire flash NAND", "def": "Famille de mémoire flash qui conserve les données sans alimentation électrique. Elle sert notamment au stockage dans les SSD. Dans la NAND tridimensionnelle, les cellules sont disposées sur plusieurs couches ; la mémoire de stockage et la mémoire de travail HBM remplissent des fonctions différentes.", "guide": "/posts/sk-hynix-dalian-usine-americaine-financement/"},
      {"sigle": "SSD", "nom": "Solid-state drive", "def": "Support de stockage électronique associant une mémoire non volatile, généralement NAND, à un contrôleur et à un micrologiciel pour gérer les données et les échanges avec le système. Les puces NAND sont des composants du SSD ; le produit fini comprend aussi ces fonctions de contrôle.", "guide": "/posts/sk-hynix-dalian-usine-americaine-financement/"},
      { sigle: 'HBM', nom: 'High Bandwidth Memory', def: "Mémoire DRAM empilée à très large bande passante, placée près d'un accélérateur pour nourrir le calcul en données. Dans l'IA, elle transforme la mémoire en goulet de packaging et d'approvisionnement.", guide: '/posts/sk-hynix-dalian-usine-americaine-financement/' },
      { sigle: 'Cache KV', nom: 'Cache de clés et valeurs', def: 'Mémoire de travail qui conserve les clés et valeurs déjà calculées pour les tokens précédents. Le modèle relit cet état lors de la génération. Des contextes plus longs et davantage de requêtes simultanées augmentent la mémoire nécessaire.', guide: '/posts/economie-token-cout-inference-ia/' },
      { sigle: 'Packaging avancé', nom: 'Advanced packaging', def: "Ensemble des techniques d'assemblage qui rapprochent plusieurs puces, mémoires et interconnexions dans un même module. Il devient critique quand la performance dépend autant du déplacement des données que du calcul brut.", guide: '/posts/sk-hynix-dalian-usine-americaine-financement/' },
      { sigle: 'Fabless', nom: 'Concepteur sans usine', def: "Modèle d'entreprise qui conçoit des puces mais confie leur fabrication à une fonderie. Il sépare la propriété intellectuelle et le logiciel de la charge industrielle des fabs." },
      { sigle: 'Prime de terme', nom: 'Term premium', def: "Écart entre le rendement d'une obligation longue et celui attendu d'une succession de placements courts sur le même horizon. Cette rémunération du risque de taux est estimée par des modèles, notamment ACM et Kim–Wright, dont les résultats peuvent différer et être révisés. Elle peut être négative si l'obligation offre une protection recherchée. La pente de la courbe ne la mesure pas directement.", guide: '/guides/lire-le-marche-des-treasuries/' },
      { sigle: 'Duration', nom: 'Sensibilité aux taux', def: "Mesure de la sensibilité du prix d'une obligation à une variation de taux. Plus la duration est élevée, plus une hausse de rendement détruit de valeur de marché. Elle transforme une tension sur les taux longs en risque de bilan pour les porteurs de dette longue.", guide: '/guides/lire-le-marche-des-treasuries/' },
      { sigle: 'Treasury buyback', nom: 'Rachat de dette par le Trésor américain', def: "Opération par laquelle le Trésor rachète sur le marché secondaire des titres déjà émis. Un rachat de soutien à la liquidité vise surtout d’anciennes souches moins négociées ; un rachat de gestion de trésorerie sert à lisser l’encaisse et les émissions. Le titre racheté est retiré, mais la dette nette ne baisse pas automatiquement puisque le décaissement doit être financé. Ce n’est pas un QE de la Réserve fédérale.", guide: '/posts/bessent-put-treasury-buybacks-taux-longs/' },
      { sigle: 'RMP', nom: 'Reserve management purchases', def: "Achats de titres courts par une banque centrale pour fournir les réserves nécessaires au règlement interbancaire et piloter les taux au jour le jour. À la Fed, ces achats sont dimensionnés selon la demande de réserves et ne visent pas à réduire les taux longs : ils se distinguent donc du QE.", guide: '/posts/defaut-souverain-qui-paie-vraiment/' },
      {"sigle": "Réouverture obligataire", "nom": "Émission supplémentaire d’une référence existante", "def": "Émission supplémentaire d’une obligation déjà en circulation. Une note du Trésor américain à taux fixe conserve le CUSIP, le coupon et l’échéance de la référence initiale, avec une date d’émission et un prix propres à la réouverture. Pour une OAT française, les tranches assimilées gardent le même ISIN, le coupon et l’échéance. Le prix d’adjudication est exprimé hors intérêts courus, pris en compte au règlement.", "guide": "/posts/dette-americaine-sept-ans-reouvertures-liquidite/"},
      {"sigle": "Off-the-run", "nom": "Ancienne souche de Treasury", "def": "Titre du Trésor américain remplacé par une émission plus récente comme référence de sa maturité. Le titre courant est dit on-the-run. Les références anciennes circulent dans un marché où les volumes et les coûts de transaction peuvent différer. Leur activité dépend aussi de leurs usages, notamment de leur rôle dans la livraison des contrats à terme.", "guide": "/posts/bessent-put-treasury-buybacks-taux-longs/"},
      { sigle: 'Profondeur de marché', nom: 'Quantités disponibles aux prix proposés', def: 'Quantités offertes à l’achat et à la vente aux différents prix d’un carnet, à un instant donné. La profondeur au meilleur prix ne décrit qu’un niveau. Elle se distingue du stock total de titres et du volume déjà échangé ; les cotations peuvent être retirées ou renouvelées.', guide: '/posts/dette-etats-06-prix-sortie/' },
      {"sigle": "Décote d’émission", "nom": "Prix d’émission inférieur au pair", "def": "Écart entre la valeur nominale d’une obligation et son prix d’émission lorsque celui-ci est inférieur au pair. L’émetteur reçoit alors moins de trésorerie que le principal créé. Le coupon contractuel reste fixé ; l’écart de prix participe au rendement de l’acheteur. Les traitements de trésorerie, de dépense budgétaire et d’étalement en droits constatés répondent à des conventions distinctes.", "guide": "/posts/dette-francaise-refinancement-calendrier-taux/"},
      {"sigle": "Prime d’émission", "nom": "Prix d’émission supérieur au pair", "def": "Excédent du prix d’émission d’une obligation sur sa valeur nominale. L’émetteur reçoit plus de trésorerie que le principal créé, en contrepartie de l’ensemble des paiements contractuels, dont les coupons. La prime participe au calcul du rendement et s’étale dans les comptes en droits constatés sur la vie du titre. Elle se distingue de la prime de terme, qui rémunère un risque de taux estimé.", "guide": "/posts/dette-francaise-refinancement-calendrier-taux/"},
      { sigle: 'Coupon obligataire', nom: 'Versement contractuel d’une obligation', def: 'Paiement d’intérêts prévu par les clauses d’une obligation. Pour un titre à taux fixe, son montant dépend du nominal et du taux contractuel, selon la fréquence prévue. Le rendement de l’acheteur dépend aussi du prix payé et des autres flux ; une revente ne modifie pas le coupon de l’émetteur.', guide: '/posts/dette-etats-06-prix-sortie/' },
      { sigle: 'Adjudication', nom: 'Vente de titres aux enchères', def: "Procédure par laquelle un émetteur attribue des titres à partir des offres reçues. Pour les OAT françaises, chaque offre retenue est servie au prix proposé. Aux États-Unis, les offres retenues reçoivent un prix uniforme correspondant au rendement limite, au taux limite ou à la marge limite. Les quantités demandées, attribuées et finalement réglées décrivent des étapes distinctes.", guide: '/posts/dette-etats-01-premier-acheteur/' },
      { sigle: 'Bid-to-cover', nom: 'Ratio de couverture', def: "Rapport entre les montants nominaux demandés et attribués dans le périmètre défini pour une adjudication. Il mesure un volume d'offres à des conditions de prix différentes. Son interprétation exige de comparer des titres et des règles comparables, puis d'examiner les prix et les allocations ; aucun seuil universel ne suffit à qualifier la demande.", guide: '/posts/dette-etats-01-premier-acheteur/' },
      { sigle: 'Tail', nom: "Queue d'adjudication", def: "Écart entre le rendement qui solde une adjudication et le rendement anticipé juste avant sur le marché « When Issued ». Un tail positif signale que le Trésor a dû concéder un rendement plus élevé que prévu pour écouler son papier, donc une demande plus molle qu'espéré. Quelques dixièmes de point de base suffisent à alerter les marchés.", guide: '/guides/lire-le-marche-des-treasuries/' },
      { sigle: 'When Issued', nom: 'Marché « quand émis »', def: "Marché à terme informel où une obligation du Trésor se négocie entre son annonce et son émission effective. Son rendement sert de référence pour juger le résultat de l'enchère : l'écart avec le taux adjugé donne le tail.", guide: '/guides/lire-le-marche-des-treasuries/' },
      { sigle: 'Soumissionnaires indirects', nom: 'Indirect bidders', def: "Dans les résultats d'adjudication du Trésor américain, clients déposant une offre compétitive par un primary dealer ou un autre soumissionnaire direct. Cette catégorie inclut les autorités monétaires étrangères passant par la Fed de New York, ainsi que des investisseurs américains et étrangers. Elle indique un canal de participation, sans mesurer la part étrangère.", guide: '/posts/dette-etats-01-premier-acheteur/' },
      { sigle: 'Primary dealer', nom: 'Intermédiaire agréé par la Fed de New York', def: "Contrepartie de marché de la Fed de New York, dont celle-ci attend une participation proportionnelle aux adjudications du Trésor à des prix raisonnablement compétitifs. Dans les résultats, sa catégorie recense les offres pour compte propre. Ses attributions dépendent des prix soumis et des offres concurrentes ; leur part seule ne mesure ni ses achats pour clients ni la solidité de la demande.", guide: '/posts/dette-etats-01-premier-acheteur/' },
      { sigle: 'Courbe des taux', nom: 'Yield curve', def: "Ensemble des rendements des titres d'État selon leur maturité. Normalement croissante ; son inversion, taux courts au-dessus des taux longs, a précédé chacune des huit dernières récessions américaines. Sa pente informe autant que son niveau.", guide: '/guides/lire-le-marche-des-treasuries/' },
      { sigle: 'CBO', nom: 'Congressional Budget Office', def: "Agence budgétaire indépendante et non partisane du Congrès américain, créée en 1974. Elle ne recommande aucune politique mais en chiffre les conséquences. Ses projections servent de référence commune, sous l'hypothèse du droit en vigueur.", guide: '/guides/lire-les-previsions-du-cbo/' },
      { sigle: 'Baseline budgétaire', nom: 'Budget baseline', def: "Projection du CBO des recettes, dépenses et déficits sur dix ans sous l'hypothèse que le droit en vigueur ne change pas. Repère, et non prévision : ses conventions (dispositions expirantes supposées expirer, dépenses discrétionnaires indexées) produisent des effets contre-intuitifs.", guide: '/guides/lire-les-previsions-du-cbo/' },
      { sigle: 'Déficit primaire', nom: 'Primary deficit', def: "Déficit budgétaire hors charge d'intérêt de la dette. Il distingue la dépense courante en excès du coût de la dette passée : un déficit tiré par les intérêts signale un problème de stock, un déficit primaire un problème de politique budgétaire courante.", guide: '/guides/lire-les-previsions-du-cbo/' },
      { sigle: 'Dominance fiscale', nom: 'Fiscal dominance', def: "Situation où le poids de la dette publique contraint la politique monétaire : la banque centrale hésite à monter ou à maintenir des taux élevés de peur de rendre la dette insoutenable, laissant l'inflation en éroder la valeur. L'inverse d'une banque centrale libre de ses choix." },
      { sigle: 'Défaut souverain', nom: 'Sovereign default', def: "Situation dans laquelle un État ne paie pas sa dette selon les conditions promises, ou impose un échange qui réduit matériellement la créance. Le défaut peut viser une échéance, une catégorie de titres ou une devise sans englober toute la dette publique.", guide: '/posts/defaut-souverain-qui-paie-vraiment/' },
      { sigle: 'Restructuration souveraine', nom: 'Sovereign debt restructuring', def: "Modification négociée ou imposée des conditions d'une dette publique : baisse du principal, coupon réduit, maturité allongée, période de grâce ou combinaison de ces leviers. Elle peut intervenir avant ou après un défaut formel.", guide: '/posts/defaut-souverain-qui-paie-vraiment/' },
      { sigle: 'Décote souveraine', nom: 'Sovereign haircut', def: "Perte économique subie par le créancier lors d'une restructuration de dette publique, calculée en comparant la valeur de l'ancienne créance aux paiements attendus sur la nouvelle. Elle ne se confond pas avec le haircut de collatéral appliqué dans un repo.", guide: '/posts/defaut-souverain-qui-paie-vraiment/' },
      { sigle: 'CAC', nom: "Clause d'action collective", def: "Clause d'une obligation souveraine permettant à une majorité qualifiée de créanciers d'accepter une restructuration qui s'impose ensuite à tous les porteurs concernés. Elle réduit le pouvoir de blocage des créanciers minoritaires sans créer un tribunal international des faillites.", guide: '/posts/defaut-souverain-qui-paie-vraiment/' },
      { sigle: 'MOVE', nom: 'Merrill Lynch Option Volatility Estimate', def: "Indice de la volatilité implicite du marché des obligations d'État américaines, l'équivalent obligataire du VIX actions. Exprimé en points de base ; sous 80, marché calme, au-dessus de 120, tension. Un MOVE élevé signale du stress sur les taux et sert d'approximation de la prime de terme.", guide: '/guides/lire-la-volatilite-vix-move/' },
      { sigle: 'VIX', nom: 'CBOE Volatility Index', def: "Indice de la volatilité implicite attendue du S&P 500 sur 30 jours, calculé par le Cboe à partir des options, exprimé en pourcentage annualisé. Surnommé « indice de la peur » : il bondit dans les chutes de marché. Moyenne de long terme autour de 19-20 ; sous 15, complaisance ; au-delà de 30, tension.", guide: '/guides/lire-la-volatilite-vix-move/' },
      { sigle: 'VVIX', nom: 'Volatilité de la volatilité', def: "Indice mesurant la volatilité implicite des options sur le VIX lui-même. Un VVIX élevé alors que le VIX est bas révèle une nervosité tapie sous la surface, des investisseurs qui se couvrent contre un retournement soudain.", guide: '/guides/lire-la-volatilite-vix-move/' },
      {"sigle": "PIB", "nom": "Produit intérieur brut", "def": "Valeur des biens et services finaux produits sur un territoire pendant une période. Le calcul par les dépenses additionne consommation, investissement et dépenses publiques, puis les exportations et retranche les importations déjà comprises dans ces achats. Une hausse des importations ne suffit donc pas à mesurer son effet total sur la production.", "guide": "/posts/deficit-commercial-americain-importations-aout-2026/"},
      { sigle: 'Demande privée intérieure', nom: 'Real final sales to private domestic purchasers', def: "Agrégat du BEA égal aux dépenses de consommation plus l'investissement privé fixe, après correction des prix. Il exclut les variations de stocks, les dépenses publiques et le solde commercial. Moins volatil que le PIB agrégé, il aide à isoler le moteur domestique privé sans mesurer sa répartition entre ménages.", guide: '/posts/pib-americain-demande-privee-t2-2026/' },
      { sigle: 'Involution', nom: 'Neijuan, la concurrence auto-destructrice', def: "Terme chinois (neijuan) désignant la concurrence excessive où la surcapacité force chaque producteur à baisser ses prix pour écouler des volumes, détruisant les marges de tous sans éliminer personne. Ennemi officiel de la politique économique chinoise depuis 2025 : loi sur les prix interdisant la vente à perte, plans de réduction de capacité pour dix industries. Tant que la capacité survit, le trop-plein se déverse à l'export." },
      { sigle: 'LGFV', nom: 'Local Government Financing Vehicle', def: "Véhicule de financement des collectivités locales chinoises : société ad hoc qui emprunte en gageant des terrains publics et se rembourse grâce aux cessions foncières. Pilier du financement local pendant deux décennies, fragilisé par l'effondrement immobilier qui a tari les recettes foncières. Sa dette, en partie hors bilan, est estimée entre 14 800 et 58 000 milliards de yuans selon les sources." },
      { sigle: 'Trois lignes rouges', nom: 'Three red lines', def: "Dispositif prudentiel imposé par Pékin en 2020 pour brider l'endettement des promoteurs immobiliers, via trois ratios financiers plafonnés (dette sur actifs, dette nette sur fonds propres, trésorerie sur dette à court terme). Déclencheur assumé du dégonflement de la bulle et de la vague de défauts qui a suivi." },
      { sigle: 'BCE', nom: 'Banque centrale européenne', def: "Institution qui conduit la politique monétaire de la zone euro : fixation des taux directeurs, contrôle de l'inflation.", guide: 'lire-le-bilan-bce-target2' },
      { sigle: 'PSP', nom: 'Prestataire de services de paiement', def: "Acteur réglementé qui fournit des services de paiement, par exemple une banque, un établissement de paiement ou un établissement de monnaie électronique. Dans le projet d'euro numérique, les PSP distribueraient la monnaie, identifieraient les clients, géreraient les comptes et interfaces et assureraient l'assistance de premier niveau." },
      { sigle: 'Eurosystème', nom: 'Eurosystem', def: "Ensemble formé par la BCE et les banques centrales nationales des pays de la zone euro. C'est lui, et non la seule BCE, qui porte les portefeuilles de titres et exécute la politique monétaire ; ses comptes consolidés paraissent chaque semaine.", guide: 'lire-le-bilan-bce-target2' },
      { sigle: 'Clé de capital', nom: 'Capital key', def: "Quote-part de chaque banque centrale nationale dans le capital de la BCE, calculée sur la population et le PIB du pays (environ 26 % pour l'Allemagne, 20 % pour la France). Elle répartit les achats d'actifs, les risques et les revenus au sein de l'Eurosystème.", guide: 'lire-le-bilan-bce-target2' },
      { sigle: 'Target2', nom: 'Système de paiement T2 de la zone euro', def: "Système de règlement brut en temps réel des paiements de gros montant de la zone euro. Les soldes Target2, créances et dettes des banques centrales nationales envers la BCE, cumulent les flux transfrontières : plus de 1 000 milliards d'euros de créance pour la Bundesbank. Un thermomètre de flux, pas un prêt caché.", guide: 'lire-le-bilan-bce-target2' },
      { sigle: 'APP', nom: 'Asset Purchase Programme', def: "Programme d'achats d'actifs de l'Eurosystème lancé en 2014-2015, principal véhicule du QE européen d'avant-pandémie. En extinction passive depuis 2023 : les titres arrivant à échéance ne sont plus réinvestis.", guide: 'lire-le-bilan-bce-target2' },
      { sigle: 'PSPP', nom: 'Public Sector Purchase Programme', def: "Volet de l'APP consacré aux titres publics achetés sur le marché secondaire par la BCE et les banques centrales nationales. Sa répartition s'appuie sur la clé de capital et son architecture ne transforme pas les obligations nationales en dette fédérale commune.", guide: '/posts/defaut-souverain-qui-paie-vraiment/' },
      { sigle: 'PEPP', nom: 'Pandemic Emergency Purchase Programme', def: "Programme d'achats d'urgence lancé en mars 2020 face à la pandémie, doté d'une flexibilité inédite entre pays. Ses réinvestissements ont cessé fin 2024, et son extinction passive nourrit le resserrement quantitatif européen.", guide: 'lire-le-bilan-bce-target2' },
      { sigle: 'Réserves obligatoires', nom: 'Minimum reserve requirements', def: "Solde moyen minimal qu’un établissement assujetti conserve auprès de sa banque centrale nationale pendant une période de constitution. Le coefficient positif, appliqué à certains dépôts et titres de dette, est de 1 % au 19 novembre 2026. Un abattement de 100 000 euros s’applique au montant à constituer. La tranche obligatoire rapporte 0 % depuis le 20 septembre 2023.", guide: 'lire-le-bilan-bce-target2' },
      { sigle: 'Liquidité excédentaire', nom: 'Excess liquidity', def: "Dans la mesure quotidienne de la BCE, somme des comptes courants des banques auprès de l’Eurosystème et de la facilité de dépôt, diminuée des réserves obligatoires et du recours au prêt marginal. Une hausse du minimum réduit cette mesure à soldes inchangés.", guide: 'lire-le-bilan-bce-target2' },
      { sigle: 'ESTR', nom: '€STR, euro short-term rate', def: "Taux au jour le jour de référence de la zone euro, publié par la BCE à partir des transactions réelles du marché monétaire. Pendant européen du SOFR américain, il se colle à la facilité de dépôt tant que la liquidité excédentaire reste abondante.", guide: 'lire-le-bilan-bce-target2' },
      { sigle: 'Effets de second tour', nom: 'Second-round effects', def: "Contagion d'un choc de prix initial, typiquement l'énergie, aux salaires et aux prix intérieurs, transformant une poussée temporaire en inflation durable. Prévenir ces effets est l'argument classique des banques centrales pour resserrer face à un choc d'offre importé : celui de Trichet en 2011 comme celui de la BCE en 2026." },
      { sigle: 'SMP', nom: 'Securities Markets Programme', def: "Programme d'achats de dette souveraine lancé par la BCE en 2010 et réactivé en urgence à l'été 2011 face à l'envolée des spreads italien et espagnol. Ancêtre de l'OMT puis du TPI : stérilisé, discrétionnaire et sans conditionnalité claire, il a montré les limites d'un filet improvisé." },
      {
        sigle: 'FRR', nom: 'Facilité pour la reprise et la résilience',
        def: 'Instrument temporaire de NextGenerationEU qui finance des réformes et investissements des États membres par des subventions et des prêts sur 2021-2026. Après un éventuel préfinancement, les paiements ordinaires dépendent de la réalisation satisfaisante des jalons et cibles convenus dans les plans nationaux. En 2026, les échéances sont le 31 août pour les jalons et cibles, le 30 septembre pour les dernières demandes de paiement et le 31 décembre pour les paiements de la Commission.',
        guide: '/posts/souverainete-numerique-europe-financement-2026/',
      },
      { sigle: 'NGEU', nom: 'NextGenerationEU', def: "Plan de relance post-pandémie financé par un emprunt commun de l'UE pouvant atteindre 806,9 milliards d'euros en prix courants. Premier saut d'échelle de la dette commune européenne, remboursable de 2028 à 2058 par le budget de l'Union, sans apparaître dans la dette d'aucun État membre.", guide: 'lire-la-dette-souveraine-europeenne' },
      { sigle: 'SAFE', nom: 'Security Action for Europe', def: "Instrument européen de 150 milliards d'euros de prêts défense adopté en mai 2025 : la Commission emprunte sur les marchés et re-prête aux États pour des achats d'armement conjoints. Premiers engagements début 2026, la Pologne en tête des allocations." },
      { sigle: 'SIU', nom: 'Savings and Investments Union', def: "Union de l'épargne et de l'investissement, stratégie présentée par la Commission le 19 mars 2025. Successeur rebaptisé de l'union des marchés de capitaux (UMC, 2015-2025), elle vise à orienter les quelque 10 000 milliards d'euros de dépôts des ménages vers le financement de la défense, de la transition et des entreprises, via titrisation, comptes d'épargne-investissement, réforme des retraites et supervision plus intégrée." },
      { sigle: 'UMC', nom: 'Union des marchés de capitaux', def: "Chantier lancé en 2015 pour bâtir un marché unique du capital dans l'UE et réduire la dépendance au crédit bancaire. Deux plans d'action (2015, 2020) plus tard, la fragmentation nationale a résisté ; le projet a été relancé et rebaptisé Savings and Investments Union en 2025. Voir SIU." },
      { sigle: 'Ressources propres', nom: 'Own resources', def: "Recettes du budget européen : droits de douane, quote-part de TVA et surtout contributions nationales assises sur le revenu national brut. Les « nouvelles ressources propres » censées rembourser NGEU (carbone aux frontières, ETS, contribution des entreprises) exigent l'unanimité et n'ont toujours pas été adoptées." },
      { sigle: 'CFP', nom: 'Cadre financier pluriannuel (MFF)', def: "Budget de long terme de l'UE, négocié pour sept ans à l'unanimité. La proposition 2028-2034 avoisine 2 000 milliards d'euros courants, dont 168 milliards réservés au remboursement de la dette NGEU : le premier cadre à porter la facture de l'emprunt commun." },
      { sigle: 'Headroom', nom: 'Marge de manœuvre budgétaire', def: "Différence entre le plafond annuel des ressources propres de l'UE pour les paiements et les ressources nécessaires au financement du budget. Elle permet de garantir les obligations financières et les engagements conditionnels de l'Union dans les limites juridiques applicables. Un appel de garantie peut mobiliser des contributions des États membres ; cette marge ne constitue pas une trésorerie déjà disponible.", guide: '/posts/ukraine-interets-reparations/' },
      { sigle: 'Prêt à recours limité', nom: 'Limited-recourse loan', def: "Prêt dont les possibilités de recouvrement sont limitées par les clauses convenues. Pour le prêt de soutien à l'Ukraine de 2026–2027, le règlement lie l'exigibilité du principal à des événements déterminés, dont la réception de réparations russes. Il prévoit aussi des exceptions en cas de violation des conditions démocratiques ou de fraude, corruption ou autre activité illégale établie dans la gestion du prêt et portant atteinte aux intérêts financiers de l'Union.", guide: '/posts/ukraine-interets-reparations/' },
      { sigle: 'ERA', nom: 'Extraordinary Revenue Acceleration Loans for Ukraine', def: "Initiative du G7 lancée en 2024 pour avancer à l'Ukraine des prêts dont le service et le remboursement sont soutenus par les revenus exceptionnels futurs tirés de l'immobilisation d'actifs souverains russes. Dans l'UE, le mécanisme de coopération pour les prêts à l'Ukraine affecte les ressources disponibles aux prêts admissibles. Ces revenus sont distincts du capital russe immobilisé.", guide: '/posts/ukraine-interets-reparations/' },
      {"sigle": "Pertes d’exploitation", "nom": "Conséquences financières d’une interruption d’activité", "def": "Conséquences financières d’une interruption ou d’une réduction d’activité. Une garantie peut couvrir la marge définie au contrat et certains frais supplémentaires, selon les événements garantis, la période d’indemnisation, les plafonds et les franchises. La marge assurée, le chiffre d’affaires et les encaissements demandent des périmètres distincts.", "guide": "/posts/guerre-machines-05-stocks-assurance-tresorerie/"},
      {"sigle": "Subrogation", "nom": "Transmission des droits après indemnisation", "def": "Dans l’assurance de dommages en droit français, l’assureur qui a payé l’indemnité reprend, à concurrence du paiement, les droits et actions de l’assuré contre le tiers ayant causé le dommage, dans les conditions légales. L’issue du recours et le recouvrement effectif restent distincts de ce transfert de droits.", "guide": "/posts/guerre-machines-05-stocks-assurance-tresorerie/"},
      {"sigle": "Pertes d’exploitation dépendantes", "nom": "Garantie des pertes d’exploitation liées à un tiers", "def": "Garantie de certaines pertes d’activité causées par l’interruption d’un tiers défini au contrat. Le périmètre peut viser des fournisseurs ou prestataires ; la baisse des achats d’un client exige une garantie adaptée. L’événement déclencheur, les tiers admissibles, les délais et les plafonds dépendent de la police.", "guide": "/posts/apres-cyberattaque-03-cyberassurance-panne-client/"},
      {"sigle": "Franchise temporelle", "nom": "Durée de franchise prévue par le contrat d’assurance", "def": "Durée contractuelle pendant laquelle certaines pertes restent à la charge de l’assuré. Dans l’option « loss of income » du spécimen Hiscox 04/23, les pertes et dépenses subies pendant le time excess sont exclues. Les conditions particulières fixent sa durée. Cette franchise de temps se distingue d’une franchise monétaire.", "guide": "/posts/apres-cyberattaque-03-cyberassurance-panne-client/"},
      { sigle: 'Ratio combiné', nom: 'Rentabilité technique de l’assurance', def: "Rapport des charges de sinistres et des frais aux primes, exprimé en pourcentage. En dessous de 100 %, l’activité dégage un excédent technique ; au-dessus, les charges dépassent les primes. Il exclut le résultat financier et ne mesure pas la solvabilité. Toute comparaison doit préciser la période, la branche et le traitement de la réassurance.", guide: '/posts/assurance-resiliation-sinistre-non-responsable-selection-risques/' },
      { sigle: 'Cat Nat', nom: 'Régime d’indemnisation des catastrophes naturelles', def: "Régime légal français qui étend les contrats de dommages aux biens à certains effets d'une catastrophe naturelle reconnue par arrêté. Son financement repose sur une surprime nationale. Les assureurs peuvent céder une partie du risque à CCR, dont la couverture bénéficie de la garantie de l'État.", guide: '/posts/climat-etat-reassureur-cat-nat/' },
      {"sigle": "Assurance de non-paiement des prêts", "nom": "Couverture des pertes du prêteur", "def": "Contrat entre un assureur et un prêteur couvrant des pertes définies liées au non-paiement d’une dette assurée. Le périmètre et les conditions d’indemnisation sont fixés par la police. La reconnaissance comme technique d’atténuation du risque de crédit dépend aussi des règles prudentielles applicables.", "guide": "/posts/assurance-prets-ia-banques-reassureurs/"},
      {"sigle": "Rétrocession", "nom": "Réassurance souscrite par un réassureur", "def": "Réassurance par laquelle un réassureur cède une partie des risques qu’il a lui-même acceptés. Le cédant est appelé rétrocédant et la contrepartie rétrocessionnaire. Les garanties, limites et conditions du contrat déterminent les pertes transférées et les obligations conservées.", "guide": "/posts/assurance-prets-ia-banques-reassureurs/"},
      { sigle: 'Réassurance', nom: 'Assurance de l’assureur', def: "Contrat par lequel un assureur transfère tout ou partie de risques à un réassureur contre une prime. Les garanties et limites déterminent les pertes prises en charge. L’assureur initial conserve ses obligations envers ses assurés, y compris si le réassureur ne paie pas.", guide: '/posts/climat-etat-reassureur-cat-nat/' },
      { sigle: 'IPCH', nom: 'Indice des prix à la consommation harmonisé', def: "Mesure d'inflation harmonisée entre États membres de l'UE (HICP en anglais), calculée selon une méthodologie commune par Eurostat. C'est l'indice que la BCE cible pour sa stabilité des prix à 2 %." },
      {
        sigle: 'Stagflation', nom: 'Activité stagnante et inflation durablement élevée',
        def: 'Période où l’activité économique stagne alors que l’inflation demeure élevée. Pour apprécier la durée du phénomène, on examine ensemble l’évolution du PIB en volume et celle des prix sur plusieurs trimestres.',
      },
      { sigle: 'RTGS', nom: 'Real-time gross settlement', def: "Système de règlement brut en temps réel : chaque virement de gros montant est réglé individuellement et immédiatement en monnaie de banque centrale, sans compensation nette. Colonne vertébrale des paiements interbancaires (TARGET en zone euro, BOK-Wire+ en Corée).", guide: 'lire-le-bilan-bce-target2' },
      { sigle: 'Unicité de la monnaie', nom: 'Singleness of money', def: "Principe selon lequel toutes les formes de monnaie s'échangent au pair : un euro en dépôt bancaire vaut un euro en billet ou en monnaie de banque centrale, quel que soit son support. Ancrée par la monnaie de banque centrale, sa préservation est l'enjeu central de la tokenisation des dépôts." },
      { sigle: 'BoJ', nom: 'Bank of Japan', def: "Banque centrale du Japon. Fixe la politique monétaire japonaise, pilote les achats ou ventes d'actifs et peut agir comme agent opérationnel lors d'interventions de change décidées par le ministère des Finances." },
      { sigle: 'MoF', nom: 'Ministry of Finance Japan', def: "Ministère japonais des Finances. Autorité responsable de la politique de change et des décisions d'intervention sur le yen." },
      { sigle: 'Intervention de change', nom: 'FX intervention', def: "Achat ou vente de devises par une autorité publique pour peser sur le cours de sa monnaie. Au Japon, la décision revient au ministère des Finances, la BoJ exécute. Efficace pour casser une dynamique spéculative à court terme, rarement pour inverser une tendance portée par un écart de taux d'intérêt. Une intervention coordonnée entre plusieurs banques centrales a bien plus de poids qu'une action unilatérale.", guide: '/guides/lire-le-dollar-dxy-cross-currency-basis/' },
      {
        sigle: 'JGB', nom: 'Japanese Government Bond',
        def: "Obligation émise par l’État japonais. Pour un titre à taux fixe, le coupon reste identique pendant toute sa vie. Son rendement varie avec le prix payé par l’acheteur. Les statistiques de détention du ministère distinguent les obligations des bons à court terme.",
        guide: '/posts/japon-prix-dette/',
      },
      { sigle: 'YCC', nom: 'Yield Curve Control', def: "Politique dans laquelle une banque centrale annonce une cible ou une bande de rendement sur une maturité et achète la quantité de titres nécessaire pour la défendre. À distinguer du QE, qui fixe plutôt un montant d'achats. La BoJ l'a appliquée au JGB à dix ans de 2016 à mars 2024 ; la Fed n'en applique pas en août 2026.", guide: '/posts/defaut-souverain-qui-paie-vraiment/' },
      { sigle: 'GPIF', nom: 'Government Pension Investment Fund', def: "Fonds public de pension japonais, l'un des plus gros investisseurs institutionnels du monde avec environ 293 000 milliards de yens d'actifs fin 2025, répartis à parts proches entre actions et obligations, domestiques et étrangères. Son allocation fait de lui un acheteur marginal capable de peser sur le marché des JGB ; toute incitation publique à charger de l'actif domestique relève de la répression financière." },
      { sigle: 'Honebuto', nom: 'Grandes lignes de la politique économique et budgétaire', def: "Littéralement « gros os » (骨太), nom usuel des orientations annuelles fixées par le cabinet japonais, qui cadrent budget et priorités économiques. L'édition 2026 a déclenché un « choc Honebuto » en abandonnant les cibles de consolidation et en renvoyant à la clause obligeant la BoJ à soutenir l'agenda de croissance du gouvernement, sans citer la clause d'indépendance." },
      { sigle: 'Répression financière', nom: 'Financial repression', def: "Ensemble de mesures par lesquelles un État capte l'épargne domestique à un rendement inférieur à l'inflation pour financer sa dette à bon compte : plafonds de taux, contraintes réglementaires sur les banques, assureurs et fonds de pension, incitations à détenir de la dette souveraine. Mécanisme historique de réduction du poids de la dette, alternatif au défaut ou à l'austérité." },
      { sigle: 'FMI', nom: 'Fonds monétaire international', def: "Institution multilatérale qui surveille le système monétaire mondial et prête aux États en difficulté de balance des paiements." },
      { sigle: 'DTS (FMI)', nom: 'Droits de tirage spéciaux', def: "Unité de compte et actif de réserve du FMI, valorisé sur un panier de cinq monnaies (dollar, euro, renminbi, yen, livre sterling), autour de 1,36 dollar mi-2026. Les prêts du Fonds et les quotes-parts sont libellés en DTS ; chaque membre reçoit des allocations proportionnelles à sa quote-part, qu'il peut convertir en devises." },
      { sigle: 'Quote-part FMI', nom: 'IMF quota', def: "Contribution de chaque membre au capital du FMI, exprimée en DTS. Elle détermine les droits de vote, les allocations de DTS et les limites d'accès aux financements : au-delà du plafond normal d'accès cumulé (600 % de quote-part), un programme relève de la procédure d'accès exceptionnel. L'encours argentin dépasse 1 300 % de sa quote-part en 2026." },
      { sigle: 'GRA', nom: 'General Resources Account', def: "Compte des ressources générales : le guichet non concessionnel du FMI, qui porte les stand-by et les accords élargis (EFF), par opposition aux fiducies concessionnelles comme le PRGT. C'est sur cet encours que se mesure la concentration du portefeuille : l'Argentine en représente près de la moitié mi-2026." },
      { sigle: 'Surcommissions FMI', nom: 'IMF surcharges', def: "Commissions additionnelles facturées par le FMI sur les encours élevés (au-delà d'un seuil en pourcentage de quote-part) ou anciens, en plus du taux de charge de base. Réformées à la baisse fin 2024, elles restent une source majeure de revenus du Fonds, et l'Argentine en est le premier contributeur." },
      { sigle: 'BIS', nom: 'Bank for International Settlements', def: "Banque des règlements internationaux, à Bâle. La « banque centrale des banques centrales », référence pour les statistiques bancaires et de dette mondiales." },
      { sigle: 'ADB', nom: 'Asian Development Bank', def: "Banque asiatique de développement, à Manille. Référence pour les prévisions de croissance et d'inflation de la région Asie-Pacifique." },
      { sigle: 'OAT', nom: 'Obligation assimilable du Trésor', def: "Titre de dette émis par l'État français à moyen et long terme. Son rendement de marché sert de référence au coût d'emprunt de la France ; il se distingue du coupon contractuel.", guide: 'lire-la-dette-souveraine-europeenne' },
      { sigle: 'BTF', nom: 'Bon du Trésor à taux fixe et à intérêts précomptés', def: 'Titre négociable du Trésor français, à taux fixe et à intérêts précomptés, d’une maturité à l’émission inférieure à un an. Il sert notamment à gérer les décalages de trésorerie de l’État.', guide: '/posts/dette-francaise-prix-du-temps/' },
      { sigle: 'Risque de refinancement', nom: 'Refinancing risk', def: 'Risque de devoir remplacer un principal arrivé à échéance à des conditions plus coûteuses, ou de rencontrer une difficulté de placement. Il dépend des montants à renouveler, de leurs dates et de l’accès au financement.', guide: '/posts/dette-francaise-prix-du-temps/' },
      { sigle: 'OATi', nom: 'OAT indexée sur l’inflation française', def: "Obligation de l'État français dont le principal est revalorisé selon l'indice français des prix à la consommation hors tabac. Le coupon s'applique à ce principal indexé. À distinguer de l'OAT€i, liée à l'inflation harmonisée de la zone euro hors tabac.", guide: '/posts/ce-que-votre-livret-a-finance-vraiment/' },
      { sigle: 'Livret A', nom: 'Livret d’épargne réglementé', def: "Dépôt bancaire liquide, défiscalisé et garanti par l'État, dont le taux et le plafond sont réglementés. Une partie de la collecte est centralisée au Fonds d'épargne ; le solde reste dans les banques sous obligations d'emploi. Le titulaire ne possède pas directement les prêts ou les obligations financés.", guide: '/posts/ce-que-votre-livret-a-finance-vraiment/' },
      { sigle: 'Fonds d’épargne', nom: 'Fonds d’épargne de la Caisse des Dépôts', def: "Bilan géré par la Caisse des Dépôts qui reçoit une partie du Livret A, du LDDS et du LEP. Il transforme ces dépôts en prêts de long terme et conserve un portefeuille financier destiné au rendement, à la couverture des risques et à la liquidité.", guide: '/posts/ce-que-votre-livret-a-finance-vraiment/' },
      { sigle: 'Centralisation', nom: 'Centralisation de l’épargne réglementée', def: "Transfert d'une fraction des dépôts Livret A, LDDS et LEP collectés par les banques vers le Fonds d'épargne. Le taux diffère selon les produits et peut être ajusté par des règles destinées à préserver la couverture des prêts et la liquidité du système.", guide: '/posts/ce-que-votre-livret-a-finance-vraiment/' },
      { sigle: 'Gilt', nom: 'Obligation souveraine britannique', def: "Titre de dette émis par le Trésor britannique. Marché central pour le financement du Royaume-Uni, les fonds de pension, les assureurs et les stratégies de taux financées en repo.", guide: 'lire-la-dette-souveraine-europeenne' },
      { sigle: 'Bund', nom: 'Obligation fédérale allemande', def: "Titre de dette de l'État fédéral allemand, référence de la zone euro : son rendement sert de taux sans risque de fait, et tous les spreads souverains européens se mesurent contre lui. La réforme du frein à la dette de 2025 a fortement gonflé son offre.", guide: 'lire-la-dette-souveraine-europeenne' },
      { sigle: 'BTP', nom: 'Buono del Tesoro Poliennale', def: "Obligation à moyen et long terme de l'État italien. Deuxième plus gros stock de dette négociable de la zone euro, longtemps symbole du risque périphérique ; son spread contre le Bund est retombé à un plus-bas de quinze ans en 2026.", guide: 'lire-la-dette-souveraine-europeenne' },
      { sigle: 'TPI', nom: 'Instrument de protection de la transmission', def: "Instrument de la BCE annoncé en juillet 2022 pour acheter des titres sur le marché secondaire face à des tensions injustifiées qui menacent la transmission monétaire. Le Conseil des gouverneurs apprécie notamment les politiques budgétaires et la soutenabilité de la dette. Une procédure de déficit excessif n’exclut pas à elle seule un pays qui prend les mesures correctrices effectives requises. L’activation reste discrétionnaire.", guide: 'lire-la-dette-souveraine-europeenne' },
      { sigle: 'Risque de redénomination', nom: 'Redenomination risk', def: "Risque qu'un État quitte la zone euro et rembourse sa dette dans une nouvelle monnaie dévaluée. À distinguer de la prime de risque budgétaire ordinaire : il se signale par un découplage brutal des spreads et une fuite vers le Bund, pas par une hausse coordonnée des taux européens.", guide: 'lire-la-dette-souveraine-europeenne' },
      { sigle: 'Frein à la dette', nom: 'Schuldenbremse', def: "Règle constitutionnelle allemande limitant le déficit structurel fédéral à 0,35 % du PIB. Réformée le 21 mars 2025 pour exempter les dépenses de défense au-delà de 1 % du PIB et loger 500 milliards d'euros d'infrastructures dans un fonds spécial, ouvrant une ère d'émission massive de Bund.", guide: 'lire-la-dette-souveraine-europeenne' },
      { sigle: 'INSEE', nom: "Institut national de la statistique et des études économiques", def: "Producteur officiel des statistiques économiques et démographiques françaises (inflation, croissance, emploi)." },
      { sigle: 'EIA', nom: 'Energy Information Administration', def: "Agence statistique du département américain de l'Énergie. Référence pour les données pétrole, gaz et énergie." },
      { sigle: 'IEA', nom: 'International Energy Agency', def: "Agence internationale de l'énergie, basée à Paris. Analyses et projections sur les marchés énergétiques mondiaux. Coordonne les libérations de stocks d'urgence de ses membres, comme les 400 millions de barils de mars 2026, la plus grande de son histoire." },
      { sigle: 'Règle des 90 jours', nom: 'Obligation de stocks IEA', def: "Engagement de chaque pays membre de l'Agence internationale de l'énergie de détenir des stocks pétroliers d'urgence équivalant à au moins 90 jours de ses importations nettes. Un pays exportateur net, comme les États-Unis depuis la fin des années 2010, respecte la règle même avec une réserve stratégique basse, ce qui change le sens de son coussin." },
      { sigle: 'FOMC', nom: 'Federal Open Market Committee', def: "Comité de politique monétaire de la Fed, qui fixe les taux directeurs. Se réunit huit fois par an, dont quatre réunions accompagnées de projections.", guide: 'lire-le-dot-plot-sep' },
      { sigle: 'SEP', nom: 'Summary of Economic Projections', def: "Projections trimestrielles des membres du FOMC (croissance, chômage, inflation, taux), publiées en mars, juin, septembre et décembre. Inclut le fameux dot plot, le nuage de points où chaque membre situe le taux qu'il juge approprié.", guide: 'lire-le-dot-plot-sep' },
      { sigle: 'Dot plot', nom: 'Nuage de points', def: "Graphique du SEP où chaque point situe le taux directeur qu'un participant du FOMC juge approprié pour chaque fin d'année et à long terme. Avis individuels, anonymes et non engageants : ni un plan, ni une prévision du résultat le plus probable.", guide: 'lire-le-dot-plot-sep' },
      { sigle: 'r*', nom: 'Taux naturel réel', def: 'Taux d’intérêt réel de court terme compatible avec une économie à son potentiel et une inflation stable. Il est estimé à partir d’un modèle et varie avec les conditions économiques. Le point de long terme du dot plot exprime un taux directeur nominal : une comparaison en termes réels exige d’en retrancher approximativement l’inflation attendue au même horizon. Cette projection nominale de long terme et une estimation courante de r* répondent donc à des questions distinctes.', guide: 'lire-le-dot-plot-sep' },
      { sigle: 'Tendance centrale', nom: 'Central tendency', def: "Lecture intermédiaire du SEP entre la médiane et la fourchette : elle exclut les trois projections les plus hautes et les trois plus basses. Mesure la dispersion des avis au sein du FOMC, donc le degré d'accord du comité.", guide: 'lire-le-dot-plot-sep' },
      { sigle: 'FFR', nom: 'Federal Funds Rate', def: "Taux directeur de la Fed : fourchette cible pour le taux au jour le jour entre banques. Principal levier de la politique monétaire américaine." },
      { sigle: 'NFP', nom: 'Nonfarm Payrolls', def: "Emplois salariés non agricoles créés ou détruits sur le mois aux États-Unis, issus de l'enquête entreprises du BLS. La donnée macro la plus suivie des marchés, mais assortie d'un intervalle de confiance large (environ plus ou moins 122 000) et de fortes révisions.", guide: 'lire-le-rapport-emploi-nfp' },
      { sigle: 'U6', nom: 'Sous-emploi large', def: "Mesure large du chômage du BLS : ajoute au taux officiel (U3) les travailleurs découragés et ceux contraints au temps partiel. L'écart entre U6 et U3 dit la qualité du marché du travail, pas seulement son volume.", guide: 'lire-le-rapport-emploi-nfp' },
      { sigle: 'Taux de participation', nom: 'Labor force participation rate', def: "Part de la population active dans la population en âge de travailler. Un taux de chômage qui baisse parce que des personnes découragées quittent la population active n'est pas un signe de santé : le chômage se lit toujours avec la participation.", guide: 'lire-le-rapport-emploi-nfp' },
      { sigle: 'Modèle birth-death', nom: 'Birth-death model', def: "Ajustement statistique du BLS qui estime les emplois créés ou détruits par les entreprises naissant ou disparaissant sans figurer encore dans l'échantillon de l'enquête entreprises.", guide: 'lire-le-rapport-emploi-nfp' },
      { sigle: 'Révision de référence', nom: 'Benchmark revision', def: "Recalage annuel de l'enquête entreprises du BLS sur les registres quasi exhaustifs de l'assurance chômage. Mesure approchée de l'erreur totale : la révision préliminaire de mars 2025 a retranché 911 000 emplois.", guide: 'lire-le-rapport-emploi-nfp' },
      { sigle: 'JOLTS', nom: 'Job Openings and Labor Turnover Survey', def: "Enquête mensuelle du BLS sur les flux du marché du travail américain : postes vacants, embauches, démissions et licenciements. Complément du NFP, qui n'en donne que le solde net. Retarde d'un mois sur le rapport emploi.", guide: '/guides/lire-le-rapport-jolts/' },
      { sigle: 'Taux de démission', nom: 'Quits rate', def: "Démissions volontaires rapportées à l’emploi total dans l’enquête JOLTS. Leur fréquence peut renseigner sur les possibilités de changer d’employeur.", guide: '/guides/lire-le-rapport-jolts/' },
      { sigle: 'Ratio postes vacants / chômeurs', nom: 'Vacancy-to-unemployed ratio', def: "Nombre de postes vacants divisé par le nombre de chômeurs. Pour comparer le JOLTS et l’enquête auprès des ménages, utilisez le même mois et des séries corrigées de façon comparable des variations saisonnières.", guide: '/guides/lire-le-rapport-jolts/' },
      { sigle: 'Courbe de Beveridge', nom: 'Beveridge curve', def: "Relation inverse entre le taux de postes vacants et le taux de chômage. Sa lecture dit si l'économie évacue une surchauffe sans casse (glissement le long de la courbe) ou approche du point où tout refroidissement supplémentaire détruit des emplois plutôt que des postes vacants.", guide: '/guides/lire-le-rapport-jolts/' },
      {"sigle": "CNRF", "nom": "Contingent Non-Bank Financial Institution Repo Facility", "def": "Guichet de la Banque d’Angleterre ouvert aux candidatures depuis janvier 2025 pour certains assureurs, fonds de pension et fonds LDI admis. Il prête des espèces contre des gilts à court terme et s’active à la discrétion de la Banque lors de dysfonctionnements graves menaçant la stabilité financière. Sa tarification est calibrée lors de l’activation ; l’admission ne constitue pas un emprunt réalisé.", "guide": "/posts/dette-etats-07-dernier-acheteur/"},
      {"sigle": "APF", "nom": "Asset Purchase Facility", "def": "Véhicule de la Banque d’Angleterre qui porte les actifs acquis pour la politique monétaire, financés par un prêt de la Banque et couverts par une indemnisation du Trésor britannique. Ses transferts de trésorerie peuvent aller vers le Trésor ou dans l’autre sens. Ils ne mesurent pas à eux seuls l’effet budgétaire complet du QE, ni le résultat des achats temporaires de stabilité liés à la crise LDI.", "guide": "/posts/dette-etats-07-dernier-acheteur/"},
      { sigle: 'QE', nom: 'Quantitative Easing', def: "Assouplissement quantitatif : achats massifs d'obligations par la banque centrale pour injecter des liquidités et peser sur les taux longs." },
      { sigle: 'H.4.1', nom: 'Factors Affecting Reserve Balances', def: "Relevé statistique hebdomadaire de la Réserve fédérale détaillant son bilan : titres détenus, prises en pension, prêts et lignes de swap à l'actif ; monnaie en circulation, compte du Trésor, prises en pension inverse et réserves bancaires au passif. Publié le jeudi à 16 h 30 heure de New York." },
      { sigle: 'Réserves bancaires', nom: 'Dépôts des institutions de dépôt à la Fed', def: "Dépôts des institutions de dépôt auprès des banques de réserve, utilisés pour le règlement en monnaie de banque centrale. L'identité complète du bilan donne : réserves = actif total moins tous les autres passifs et le capital. Soustraire seulement les billets, le TGA et les prises en pension inverse laisse de côté d'autres postes comptables.", guide: 'lire-h41-bilan-fed' },
      { sigle: 'Seigneuriage', nom: 'Revenu de l’émission monétaire', def: 'Revenu tiré de l’émission de monnaie. Pour les billets d’une banque centrale, il correspond au revenu des actifs détenus en contrepartie, diminué des coûts de production, de distribution et de gestion des billets. Son montant dépend des actifs et du cadre comptable ; il se distingue de la valeur faciale des billets et des gains ou pertes d’un portefeuille de QE.', guide: '/posts/londres-sortie-qe-tresor-billets/' },
      { sigle: 'QT', nom: 'Quantitative Tightening', def: "Resserrement quantitatif, l'inverse du QE : la banque centrale laisse filer ou vend ses obligations, retirant des liquidités du système et tendant les taux longs." },
      { sigle: 'Liquidité nette', nom: 'Net liquidity', def: "Indicateur suivi par les marchés : bilan de la Réserve fédérale diminué du compte du Trésor (TGA) et des prises en pension inversées (RRP). Proxy de la liquidité disponible, utile en tendance mais trompeur aux retournements.", guide: '/guides/liquidite-tresor-dts-tga-rrp/' },
      { sigle: 'TGA', nom: 'Treasury General Account', def: "Compte courant de l'État fédéral américain à la Réserve fédérale. Quand il gonfle (émissions de dette), il draine les réserves bancaires ; quand il baisse (dépenses), il en réinjecte." },
      { sigle: 'RRP', nom: 'Reverse Repo (ON RRP)', def: "Facilité de prises en pension inversées au jour le jour de la Fed, où les fonds monétaires placent leur cash. Longtemps amortisseur de liquidité, tombée près de zéro en 2025." },
      { sigle: 'DTS', nom: 'Daily Treasury Statement', def: "Relevé quotidien du Trésor américain (Bureau of the Fiscal Service) détaillant encaissements, décaissements et solde de trésorerie. Source primaire pour suivre le TGA au jour le jour." },
      { sigle: 'Réhypothécation', nom: 'Réutilisation du collatéral', def: "Réemploi d’un actif reçu en garantie pour une autre opération. Au sens strict, la réhypothécation concerne un actif nanti ; un repo avec transfert de propriété permet la réutilisation avec obligation de restituer des titres équivalents. Les droits dépendent du contrat et du droit applicable. La pratique facilite le financement tout en reliant les risques des contreparties.", guide: '/posts/dette-etats-04-chaine-garanties/' },
      { sigle: 'Vélocité du collatéral', nom: 'Velocity of collateral', def: "Rapport entre le volume total de collatéral reçu par les intermédiaires et le collatéral d'origine. Mesure de l'intensité de la réutilisation, sur le modèle de la vitesse de circulation de la monnaie. Estimée autour de 3 avant 2008, en baisse après Lehman, puis en rebond. Concept proposé par Manmohan Singh (FMI)." },
      { sigle: 'Repo', nom: 'Pension livrée (repurchase agreement)', def: "Vente d'un titre assortie d'un engagement de rachat selon les conditions convenues. Économiquement, elle fournit un financement garanti par le titre. L'échéance peut être le lendemain, plus lointaine ou ouverte ; le taux du repo et la décote de garantie sont deux paramètres distincts." },
      { sigle: 'Open repo', nom: 'Pension livrée sans échéance fixe', def: "Repo conclu sans date de fin déterminée. Chaque partie peut y mettre un terme selon le préavis convenu ; sans notification, il se poursuit. Il se distingue d’un repo au jour le jour qu’il faut renouveler. La disponibilité du financement dépend donc aussi des droits de résiliation et des ressources de remplacement.", guide: '/posts/dette-etats-04-chaine-garanties/' },
      { sigle: 'Collateral-in-Lieu', nom: 'Protection du service Sponsored GC de FICC', def: "Service de FICC où le prêteur de cash accorde à la chambre une sûreté sur les titres de son compte tripartite. Cette protection remplace en général la garantie de son sponsor et certains versements de marge ou de règlement, sous conditions. Des haircuts et ressources supplémentaires subsistent. La sûreté sécurise l’opération compensée ; elle ne finance pas un second repo.", guide: '/posts/dette-etats-04-chaine-garanties/' },
      { sigle: 'SLAR', nom: 'Short-Term Liquid Assets Ratio', def: "Ratio de liquidité construit par des chercheurs de la Réserve fédérale à partir des formulaires N-PORT : cash et équivalents, T-bills de 90 jours ou moins, repos américains de 90 jours ou moins et STIV américains, rapportés aux actifs nets d'un fonds. Outil de mesure, pas minimum réglementaire." },
      { sigle: 'STIV', nom: 'Short-Term Investment Vehicle', def: "Catégorie du formulaire N-PORT regroupant notamment fonds monétaires, pools de liquidité et autres véhicules de gestion de trésorerie. Un STIV place du cash à court terme, mais reste une créance ou une part de véhicule à convertir avant de disposer de cash bancaire." },
      { sigle: 'Haircut repo', nom: 'Décote de collatéral en repo', def: "Écart entre le cash prêté et la valeur du collatéral d’un repo. Son calcul doit préciser le dénominateur, valeur des titres ou cash initial selon la convention. Une valeur nulle ou négative ne décrit pas toutes les marges ou compensations de portefeuille. Les effets d’une hausse dépendent des clauses contractuelles et du refinancement.", guide: '/posts/dette-etats-04-chaine-garanties/' },
      { sigle: 'T-bill', nom: 'Treasury bill (bon du Trésor court)', def: "Titre de dette de l'État américain à échéance d'un an ou moins, émis à escompte et sans coupon. Réputé sans risque et très liquide, c'est l'actif de réserve central des stablecoins de paiement sous le GENIUS Act.", guide: '/guides/qui-applique-le-genius-act/' },
      { sigle: '2a-7', nom: 'Rule 2a-7', def: "Règle de la SEC qui encadre les fonds monétaires américains : qualité de crédit élevée, maturité moyenne pondérée plafonnée à 60 jours, coussins d'actifs liquides (au moins 25 % à un jour et 50 % à une semaine depuis 2023) et diversification. C'est elle qui permet à un fonds de viser une valeur liquidative stable à 1 dollar.", guide: '/guides/lire-les-fonds-monetaires/' },
      { sigle: 'Fonds prime', nom: 'Prime money market fund', def: "Fonds monétaire qui investit aussi en dette privée courte, billets de trésorerie et certificats de dépôt, en plus de la dette d'État. Plus rémunérateur qu'un fonds gouvernemental, mais plus risqué : ce sont les fonds prime qui ont rompu le pair en 2008 et subi les ruées de mars 2020.", guide: '/guides/lire-les-fonds-monetaires/' },
      { sigle: 'Billet de trésorerie', nom: 'Commercial paper', def: "Titre de dette à court terme émis par une entreprise ou une banque pour financer ses besoins courants. Actif de prédilection des fonds monétaires prime, mais dont le marché se gèle en cas de stress, comme après la faillite de Lehman en 2008.", guide: '/guides/lire-les-fonds-monetaires/' },
      { sigle: 'Break the buck', nom: 'Rompre le pair', def: "Situation où la valeur liquidative d'un fonds monétaire tombe sous 1 dollar, précisément sous 0,995, révélant une perte sur ses actifs. Rare mais redoutée, elle déclenche une ruée des porteurs, chacun voulant sortir au pair avant les autres. Le Reserve Primary Fund l'a fait en 2008, à 0,97 dollar.", guide: '/guides/lire-les-fonds-monetaires/' },
      { sigle: 'SRF', nom: 'Standing Repo Facility / Standing Repo Program', def: "Facilité permanente de la Fed permettant aux contreparties éligibles d'emprunter du cash contre Treasuries et MBS d'agence. Agit comme plafond sur les taux courts. Plafond agrégé supprimé et passage en allotissement intégral le 10 décembre 2025." },
      { sigle: 'IORB', nom: 'Interest On Reserve Balances', def: "Taux auquel la Fed rémunère les réserves que les banques détiennent chez elle. Outil central de pilotage des taux courts dans le régime de réserves abondantes : les banques n'ont guère intérêt à prêter en dessous." },
      { sigle: 'EFFR', nom: 'Effective Federal Funds Rate', def: "Taux effectif moyen des prêts en blanc au jour le jour entre banques américaines. Cible opérationnelle de la politique monétaire, encadrée par l'IORB, le RRP et le SRP." },
      {"sigle": "Fonds souverain", "nom": "Sovereign wealth fund (SWF)", "def": "Fonds ou dispositif d’investissement détenu par les administrations publiques, créé à des fins macroéconomiques et gérant des actifs selon des objectifs financiers. Ses ressources peuvent provenir d’excédents budgétaires ou extérieurs, de privatisations ou de recettes de matières premières. Son mandat peut porter sur la stabilisation, l’épargne ou le développement ; ses stratégies incluent des actifs financiers étrangers.", "guide": "/posts/gouvernance-ia-anthropic-etat-nationalisation/"},
      { sigle: 'EMBI', nom: 'Emerging Markets Bond Index', def: "Indice de référence de J.P. Morgan pour la dette souveraine émergente en dollars. Son spread contre les Treasuries mesure le risque perçu de l'ensemble de la classe d'actifs : autour de 235 points de base mi-2026, près de ses plus bas pluriannuels, un niveau qui agrège exportateurs gagnants et importateurs sous pression." },
      { sigle: 'Péché originel', nom: 'Original sin', def: "Incapacité historique des émergents à emprunter à l'étranger dans leur propre monnaie, les condamnant à une dette en dollars dont le service explose quand le billet vert s'apprécie. Atténué depuis vingt ans par l'essor des marchés en monnaie locale, il persiste via environ 4 300 milliards de dollars de crédit dollar aux économies émergentes recensés par la BIS." },
      { sigle: 'COFER', nom: 'Currency Composition of Official Foreign Exchange Reserves', def: "Base trimestrielle du FMI mesurant la composition en devises des réserves de change mondiales, hors or. Le dollar y pèse encore autour de 58 pour cent en 2025, contre près de 70 pour cent en 2000. À distinguer de la part de l'or, mesurée sur les réserves totales." },
      { sigle: 'Dédollarisation', nom: 'Diversification hors du dollar', def: "Réduction progressive de la part du dollar dans les réserves, les échanges et les financements, au profit d'autres devises et de l'or. Mouvement graduel et partiel, accéléré par la crainte des sanctions depuis 2022, plus qu'un abandon brutal du billet vert." },
      { sigle: 'Effet de valorisation', nom: 'Valuation effect', def: "Variation de la valeur d'un portefeuille due aux mouvements de prix et de change, et non à des achats ou ventes. Piège central du COFER et des réserves : la part du dollar ou de l'or peut bouger fortement sans qu'aucune banque centrale n'ait rééquilibré. Distinguer valorisation et flux réels est la clé de lecture de la dédollarisation." },
      {"sigle": "Compte courant", "nom": "Current account", "def": "Solde des échanges de biens et services, des revenus primaires et des transferts courants avec l’étranger. Il correspond à l’écart entre épargne nationale et investissement. Un déficit peut être financé par des engagements envers des non-résidents ou une réduction d’actifs extérieurs ; il ne décrit à lui seul ni une dette précise ni son échéance.", "guide": "/posts/deficit-commercial-americain-importations-aout-2026/"},
      { sigle: 'Position extérieure nette', nom: 'Net international investment position (NIIP)', def: "Différence entre les actifs financiers détenus à l'étranger par les résidents d'un pays et les actifs de ce pays détenus par l'étranger. Négative de plus de 21 000 milliards de dollars pour les États-Unis en 2026, elle mesure l'endettement net d'une économie vis-à-vis du monde." },
      { sigle: 'Privilège exorbitant', nom: 'Exorbitant privilege', def: "Capacité des États-Unis à s'endetter dans leur propre monnaie et à gagner davantage sur leurs actifs étrangers qu'ils ne paient sur leur dette, grâce au statut de réserve du dollar. Avantage historique qui s'érode à mesure que la position extérieure nette se dégrade et que le service de la dette monte." },
      { sigle: 'Debasement trade', nom: 'Pari sur la dévalorisation', def: "Stratégie consistant à fuir la monnaie fiduciaire et la dette souveraine vers des actifs à offre limitée, or, argent et bitcoin, en réponse à des déficits durables et à la crainte d'une érosion de la valeur de la monnaie. À distinguer du signal structurel de diversification des réserves : le pari tactique peut se retourner brutalement quand les taux réels remontent, alors que la dédollarisation des banques centrales se poursuit à son propre rythme." },
      { sigle: 'Immunité souveraine', nom: 'Sovereign immunity', def: "Principe de droit international coutumier qui protège les biens d'un État, en particulier les réserves de sa banque centrale, contre les mesures d'exécution d'un autre État. Au cœur du débat sur les avoirs russes immobilisés : l'immobilisation est jugée compatible avec ce principe par les institutions européennes, la confiscation du principal beaucoup plus contestée." },
      { sigle: 'TIC', nom: 'Treasury International Capital', def: "Système de relevés du Trésor américain mesurant les détentions et flux transfrontaliers de titres américains. Source de référence sur les détenteurs étrangers de Treasuries, mais sur une base de conservation qui attribue les titres au pays du dépositaire, pas au détenteur final.", guide: 'lire-les-donnees-tic' },
      { sigle: 'HS', nom: 'Système harmonisé (Harmonized System)', def: "Nomenclature internationale des marchandises administrée par l'Organisation mondiale des douanes. Ses six premiers chiffres servent de base commune aux statistiques et tarifs douaniers. Un code HS classe une marchandise, mais ne prouve ni sa qualité, ni sa composition précise, ni son usage final.", guide: '/posts/dechets-aluminium-europe-exportations-recyclage/' },
      { sigle: 'MFH', nom: 'Major Foreign Holders', def: "Table mensuelle du TIC classant les pays par stock de Treasuries détenus. Japon, Royaume-Uni et Chine en tête fin 2025, mais gonflée par les centres de garde (Belgique, Luxembourg, Caïmans, Irlande).", guide: 'lire-les-donnees-tic' },
      { sigle: 'Biais de conservation', nom: 'Custodial bias', def: "Limite majeure des données TIC : un titre est attribué au pays où il est conservé, non à celui de son propriétaire réel. Gonfle les places de garde et masque les vrais détenteurs ; l'enquête annuelle de référence le corrige en partie.", guide: 'lire-les-donnees-tic' },
      { sigle: 'Eurodollar', nom: 'Dollar offshore', def: "Dollar détenu ou prêté hors du système bancaire américain, sans lien avec la monnaie euro. Couche internationale du dollar, née dans les années 1950-1960, largement hors du champ direct de la Fed. Le crédit dollar aux non-banques hors US atteignait 14 300 milliards de dollars fin 2025." },
      { sigle: 'CIP', nom: 'Covered Interest Parity (parité couverte des taux)', def: "Relation d'arbitrage selon laquelle emprunter une devise directement ou la fabriquer via un swap de change doit revenir au même après couverture du risque de change. Son écart résiduel est le cross-currency basis ; les contraintes de bilan et la demande structurelle de dollars peuvent empêcher l'arbitrage de le refermer.", guide: '/guides/lire-le-dollar-dxy-cross-currency-basis/' },
      { sigle: 'Cross-currency basis', nom: 'Base cross-devises', def: "Écart résiduel quand la parité couverte des taux ne tient pas : prime payée pour obtenir des dollars en synthétique via un swap de change. Thermomètre du stress de financement en dollar, négatif et persistant depuis 2008, qui se creuse aux dates de bilan et en crise.", guide: '/guides/lire-le-dollar-dxy-cross-currency-basis/' },
      { sigle: 'DXY', nom: 'U.S. Dollar Index', def: "Indice du dollar contre un panier de six devises, dominé par l'euro (près de 58 %) et sans le yuan ni le peso. Panier inchangé depuis 1999, base 1973 = 100. Thermomètre commode mais biaisé : pour le dollar contre le monde réel, l'indice large pondéré par les échanges de la Fed est plus fidèle.", guide: '/guides/lire-le-dollar-dxy-cross-currency-basis/' },
      { sigle: 'Ligne de swap', nom: 'Central bank liquidity swap', def: "Accord par lequel la Fed prête des dollars à des banques centrales étrangères (BCE, BoJ, BoE…), qui les reprêtent à leurs banques. Filet de sécurité du financement dollar offshore, activé massivement en 2008 et en mars 2020. Visible à l'actif du bilan de la Fed.", guide: '/guides/lire-le-dollar-dxy-cross-currency-basis/' },
      { sigle: 'Swap de change', nom: 'FX swap', def: "Échange de devises au comptant assorti de l'opération inverse à terme. Économiquement proche d'un repo, avec une devise comme collatéral, mais enregistré hors bilan. Source d'une dette dollar « manquante » estimée par la BIS à des dizaines de milliers de milliards." },
      { sigle: 'SOFR', nom: 'Secured Overnight Financing Rate', def: 'Taux publié par la Réserve fédérale de New York mesurant le coût des emprunts au jour le jour garantis par des titres du Trésor américain. Le Term SOFR est un taux prospectif à échéance déterminée, dérivé des marchés de contrats à terme sur le SOFR. Dans un prêt, la marge contractuelle s’ajoute au taux de référence applicable.', guide: '/posts/nebius-citi-credit-364-jours-gpu/' },
      { sigle: 'PCE', nom: 'Personal Consumption Expenditures', def: "Indice des prix des dépenses de consommation calculé par le BEA, mesure d'inflation préférée de la Fed pour sa cible de 2 %. Plus large que le CPI et chaîné (formule de Fisher), il pèse la santé environ deux fois plus et le logement deux fois moins, et court en moyenne 0,4 point en dessous du CPI.", guide: '/guides/lire-le-pce-inflation-fed/' },
      { sigle: 'Core PCE', nom: 'PCE hors alimentation et énergie', def: "Indice PCE privé des postes alimentation et énergie, les plus volatils. Mesure de la tendance de fond que la Fed suit en pratique pour juger de la persistance de l'inflation, même si sa cible de 2 % porte sur le PCE total.", guide: '/guides/lire-le-pce-inflation-fed/' },
      { sigle: 'Trimmed mean PCE', nom: 'Moyenne tronquée du PCE', def: "Mesure robuste calculée par la Fed de Dallas, qui écarte chaque mois les composantes aux variations les plus extrêmes, en haut comme en bas de la distribution, plutôt que de retirer toujours l'alimentation et l'énergie. Capte mieux la tendance durable qu'un poste isolé pourrait fausser.", guide: '/guides/lire-le-pce-inflation-fed/' },
      { sigle: 'PCE market-based', nom: 'PCE fondé sur les prix de marché', def: "Sous-ensemble du PCE qui écarte les composantes aux prix imputés (services financiers estimés par les marges, loyers fictifs) pour ne garder que des prix réellement transactés. Lecture plus « propre » suivie par la Fed, moins sujette aux artefacts de mesure.", guide: '/guides/lire-le-pce-inflation-fed/' },
      { sigle: 'BTFP', nom: 'Bank Term Funding Program', def: "Facilité d'urgence créée par la Fed le 12 mars 2023 après la chute de SVB, prêtant à un an contre Treasuries et MBS d'agence valorisés au pair plutôt qu'à leur valeur de marché, donc en neutralisant les pertes latentes. Pic supérieur à 165 milliards de dollars ; fermée aux nouveaux prêts le 11 mars 2024, intégralement remboursée un an plus tard." },
      { sigle: 'Guichet de l\'escompte', nom: 'Discount window', def: "Facilité permanente par laquelle la Fed prête du cash aux banques contre un large éventail de collatéral. Outil de prêteur en dernier ressort, sous-utilisé à cause d'un stigmate persistant : y recourir est perçu comme un signe de faiblesse. Au cœur du débat 2026 sur la réforme de la liquidité." },
      { sigle: 'Pertes latentes', nom: 'Unrealized losses', def: "Moins-values sur titres détenus (Treasuries, MBS) non encore matérialisées par une vente. Quand les taux montent, la valeur de marché des obligations baisse : ces pertes restent au bilan tant que les titres ne sont pas cédés. Leur révélation forcée a précipité la chute de SVB en 2023." },
    ],
  },
  {
    titre: 'Crédit privé & marchés',
    accent: 'var(--color-accent)',
    entries: [
      {"sigle": "Assurance D&O", "nom": "Responsabilité des dirigeants et administrateurs", "def": "Assurance couvrant certaines conséquences de réclamations liées aux fonctions de dirigeants ou administrateurs. Selon la police, le Side A protège les personnes pour des pertes que la société ne peut pas indemniser, le Side B rembourse certaines indemnisations versées par la société et le Side C couvre certaines réclamations visant la société elle-même. Les garanties, exclusions et plafonds dépendent du contrat.", "guide": "/posts/nvidia-apres-huang-contrats-garanties-cout-crise/"},
      {"sigle": "Forward sur actions", "nom": "Vente future d’actions", "def": "Contrat organisant une vente d’actions à une date ultérieure, selon un prix, un calendrier et des ajustements convenus. Dans un financement d’émetteur comme celui de Meta, les banques peuvent placer des actions empruntées avant que l’entreprise reçoive les fonds lors du règlement en actions nouvelles. Le produit dépend des conditions et de l’exécution du contrat.", "guide": "/posts/meta-financement-actions-c-droits-vote/"},
      {"sigle": "Dilution du capital", "nom": "Réduction d’une fraction de détention", "def": "Réduction de la fraction des actions détenue par un actionnaire lorsque le nombre total de titres augmente davantage que sa propre participation. Une émission peut aussi apporter des fonds ou des actifs à l’entreprise. L’effet sur la valeur du placement dépend du prix d’émission et de leur emploi ; l’effet sur le vote dépend des droits de chaque catégorie.", "guide": "/posts/meta-financement-actions-c-droits-vote/"},
      {"sigle": "Action sans droit de vote", "nom": "Participation économique et droits de vote distincts", "def": "Action donnant une participation économique dans l’entreprise avec des droits de vote ordinaires absents ou limités selon les statuts et le droit applicable. Chez Meta, la catégorie C prévue aura le même rang économique que les A et B sous les dispositions statutaires, avec des exceptions légales ou statutaires à l’absence de vote. Son prix pourra différer de celui des actions votantes.", "guide": "/posts/meta-financement-actions-c-droits-vote/"},
      { sigle: 'Borrowing base', nom: 'Base contractuelle de capacité d’emprunt', def: 'Base d’actifs retenue pour calculer le montant empruntable sur une ligne de crédit garantie. Le contrat définit les actifs admissibles, leur valorisation et les décotes ou taux d’avance applicables. Une diminution de cette base peut réduire la capacité de financement avant une insolvabilité.', guide: '/posts/credit-prive-prix-argent-a-placer/' },
      { sigle: 'Add-back', nom: 'Ajustement de l’EBITDA contractuel', def: 'Ajustement autorisé par un contrat de crédit pour ajouter certains éléments à l’EBITDA retenu dans les ratios, notamment des économies attendues. Les catégories admises, plafonds et délais dépendent de la documentation. Cet ajustement ne constitue pas un encaissement et ne réduit pas la dette à rembourser.', guide: '/posts/credit-prive-prix-argent-a-placer/' },
      { sigle: 'ROFO', nom: 'Droit de première offre', def: 'Droit contractuel de présenter la première offre dans un processus de vente, selon les conditions et le calendrier convenus. Il permet de se porter acquéreur en amont du processus prévu ; il ne garantit ni la conclusion de la vente ni un droit automatique de s’aligner sur toute offre ultérieure. Sa portée doit être vérifiée dans les clauses de l’accord.', guide: '/posts/humana-blackrock-promesse-cliniques/' },
      { sigle: 'CPR', nom: 'Taux annualisé de remboursement anticipé', def: 'Mesure annualisée des remboursements anticipés d’un portefeuille de prêts, rapportés au capital encore exposé après l’amortissement programmé. Un CPR peut résumer des observations ou représenter une hypothèse de modèle : il faut préciser lequel. Son équivalent mensuel, le SMM, se calcule par SMM = 1 − (1 − CPR)^(1/12), avec les taux exprimés en proportions.', guide: '/posts/credits-americains-risque-3-pourcent/' },
      { sigle: 'WAL', nom: 'Durée de vie moyenne du principal', def: 'Moyenne des délais de remboursement, pondérée par les montants de principal rendus. Elle s’exprime en années depuis une date de référence et dépend notamment des hypothèses de remboursement anticipé. Elle exclut les intérêts et l’actualisation. Ce calendrier se distingue de la duration, qui mesure la sensibilité du prix aux taux.', guide: '/posts/credits-americains-risque-3-pourcent/' },
      { sigle: 'DV01', nom: 'Sensibilité en dollars à un point de base', def: 'Variation locale estimée de la valeur d’une position pour un mouvement de taux de 0,01 point de pourcentage. Exprimée ici en valeur absolue, elle s’approche par la duration sensible aux taux multipliée par la valeur de marché et par 0,0001. Elle dépend de la position et des hypothèses du choc ; elle ne constitue pas une perte réalisée.', guide: '/posts/credits-americains-risque-3-pourcent/' },
      { sigle: 'MSR', nom: 'Droit de gestion des prêts immobiliers', def: 'Droit contractuel aux revenus de la gestion des prêts immobiliers, en contrepartie d’obligations comme la collecte des échéances et le suivi des dossiers. Il constitue un actif distinct du titre MBS. Un remboursement anticipé raccourcit les recettes de gestion ; les impayés et défauts peuvent augmenter les coûts de traitement. Sa valeur dépend des revenus nets attendus.', guide: '/posts/credits-americains-risque-3-pourcent/' },
      { sigle: 'RSU', nom: 'Restricted stock unit', def: 'Droit à recevoir une action après satisfaction des conditions d’acquisition prévues par le plan, par exemple une durée de service ou un objectif de performance. L’attribution d’une unité ne signifie pas que l’action est déjà détenue. Le calendrier d’acquisition, la livraison effective et les cessions ultérieures doivent être vérifiés séparément.', guide: '/posts/trump-jr-drones-unusual-machines-draganfly-politique-industrielle/' },
      { sigle: 'Warrant', nom: 'Bon de souscription d’action', def: 'Titre donnant le droit d’obtenir une action selon un prix d’exercice, une durée et les autres conditions fixées par le contrat. L’action sous-jacente à un warrant non exercé doit être distinguée d’une action déjà détenue. L’exercice peut entraîner une émission de titres et une dilution ; enregistrer leur revente ne constate ni l’exercice du bon ni la vente effective.', guide: '/posts/trump-jr-drones-unusual-machines-draganfly-politique-industrielle/' },
      {
        "sigle": "RPO",
        "nom": "Obligations de performance restantes",
        "def": "Valeur des prestations contractées avec des clients qui restent à reconnaître en chiffre d’affaires. Le périmètre et le calendrier de reconnaissance dépendent des contrats et des règles comptables. Cet indicateur ne correspond ni à une trésorerie disponible ni à un bénéfice acquis.",
        "guide": "/posts/quand-le-credit-commence-a-trier-l-ia/"
      },
      { sigle: 'Revenus différés', nom: 'Deferred revenue, prestations restant à fournir', def: 'Passif constaté lorsqu’un client a payé avant que l’entreprise ait rempli les obligations de prestation correspondantes. Dans les comptes de Nebius, il inclut des avances susceptibles d’être remboursées. Le revenu est reconnu au rythme de l’exécution des prestations. Le solde au bilan et sa variation dans le tableau des flux répondent à des mesures distinctes.', guide: '/posts/nebius-citi-credit-364-jours-gpu/' },
      {
        sigle: 'Rachat accéléré d’actions', nom: 'Accelerated share repurchase (ASR)',
        def: 'Contrat de rachat d’actions par lequel une société verse d’emblée une somme à un intermédiaire financier, qui lui livre une première tranche de titres. Le cours moyen observé pendant la période prévue, avec les ajustements du contrat, sert à fixer le nombre définitif de titres. Le dénouement peut donner lieu à une livraison de titres ou à un paiement, selon les clauses.',
        guide: '/posts/trump-ice-achats-centres-detention/',
      },
      {"sigle":"Rachat d’actions","nom":"Share buyback","def":"Opération par laquelle une entreprise rachète ses propres titres. Les achats peuvent réduire le nombre d’actions en circulation ou compenser des émissions, notamment pour des plans salariés. Le montant dépensé, le volume racheté et la variation nette des actions mesurent des effets différents. Le prix payé et les autres usages de la trésorerie comptent pour apprécier la création de valeur.","guide":"/posts/rachats-actions-anti-dilution-microsoft-airbus/"},
      {"sigle":"Actions propres","nom":"Treasury shares","def":"Titres de son propre capital détenus par une entreprise. Ils sont exclus du nombre d’actions en circulation pendant leur détention, sans être nécessairement annulés : ils peuvent être transférés ultérieurement. IAS 32 les porte en déduction des capitaux propres, et non comme un actif financier.","guide":"/posts/rachats-actions-anti-dilution-microsoft-airbus/"},
      {"sigle":"Rémunération en actions","nom":"Stock-based compensation","def":"Rémunération réglée ou fondée sur des titres de l’entreprise, dont les conditions d’acquisition des droits et d’évaluation dépendent du plan. Pour les attributions réglées en actions, la charge comptable et le décaissement éventuel de rachats sont distincts. Une charge non monétaire peut s’accompagner d’une dilution ou de trésorerie dépensée pour la compenser.","guide":"/posts/rachats-actions-anti-dilution-microsoft-airbus/"},
      { sigle: 'Arbitrage de fusion', nom: 'Achat de la cible après l’annonce d’une offre', def: 'Stratégie visant à gagner l’écart entre le cours d’achat de la cible et la valeur offerte par l’acquéreur. Si une offre en numéraire échoue, le résultat dépend du prix auquel le porteur peut revendre les actions.', guide: '/guides/calculer-rendement-arbitrage-fusion/' },
      { sigle: 'Rendement annualisé', nom: 'Rendement exprimé sur un an', def: 'Taux équivalent sur un an au rendement d’une période. Avec une annualisation composée sur 365 jours, on élève un plus le rendement de période à la puissance 365 divisée par le nombre de jours, puis on retranche un.', guide: '/guides/calculer-effet-report-fusion-rendement-annualise/' },
      { sigle: 'Frais d’emprunt de titres', nom: 'Commission de prêt de titres', def: 'Montant facturé à l’emprunteur pour disposer de titres pendant une durée donnée. Il dépend notamment du taux et de la valeur de garantie retenus chaque jour. Les dividendes à compenser au prêteur et les intérêts sur un emprunt en espèces sont des flux distincts.', guide: '/guides/calculer-rendement-net-arbitrage-fusion/' },
      { sigle: 'Vente à découvert', nom: 'Vente de titres empruntés', def: 'Vendre des titres empruntés oblige à rendre le même nombre de titres au prêteur. Le vendeur peut les racheter sur le marché ou, dans une fusion payée en actions, lui remettre les titres reçus si l’échange a lieu.', guide: '/guides/couvrir-arbitrage-fusion-paye-en-actions/' },
      { sigle: 'Parité d’échange', nom: 'Nombre d’actions de l’acquéreur par action de la cible', def: 'Nombre de titres de l’acquéreur remis pour une action admissible de la société rachetée. À parité fixe, la valeur de la contrepartie en actions varie avec le cours de l’acquéreur.', guide: '/guides/calculer-valeur-offre-rachat-payee-en-actions/' },
      { sigle: 'Autocall', nom: 'Remboursement anticipé automatique', def: 'Mécanisme qui met fin à un placement si le sous-jacent remplit une condition contractuelle à une date d’observation prévue. Le contrat précise séparément les conditions de versement des coupons et de remboursement du capital si le titre arrive à échéance.', guide: '/guides/calculer-remboursement-autocall-barriere-protection/' },
      { sigle: 'Indice à décrément', nom: 'Decrement index', def: 'Indice intégrant les dividendes réinvestis puis une déduction prédéfinie, exprimée en points ou en pourcentage selon sa méthode. Un montant fixe en points représente une proportion croissante lorsque le niveau de l’indice baisse. Dans un produit structuré, ce niveau peut déterminer les gains et la protection conditionnelle du capital. Le décrément ne constitue pas une commission directement débitée de l’épargne.', guide: '/posts/produits-structures-indices-decrement-risque-epargne/' },
      { sigle: 'DSCR', nom: 'Ratio de couverture du service de la dette', def: 'Rapport entre la trésorerie disponible pour la dette et les intérêts et remboursements de principal exigibles sur la même période. Sous 1, ces flux ne couvrent pas les paiements dus. Le calcul exact dépend du contrat ; ce ratio ne mesure ni la valeur du collatéral ni la solvabilité à lui seul.', guide: '/posts/crux-ai-google-blackstone-banques-puces-collateral/' },
      { sigle: 'Step-in rights', nom: 'Droits de substitution des prêteurs', def: 'Droits contractuels permettant aux prêteurs, sous certaines conditions, d’intervenir dans un projet en difficulté ou de faire remplacer son exploitant. Ils peuvent préserver des contrats essentiels à l’activité. Leur portée et leur opposabilité dépendent du droit applicable et des accords signés ; un nantissement de matériel ne les crée pas automatiquement.', guide: '/posts/crux-ai-google-blackstone-banques-puces-collateral/' },
      { sigle: 'Risque de séquence', nom: 'Ordre des rendements et retraits du portefeuille', def: 'Risque lié au calendrier des rendements lorsqu’un portefeuille finance des retraits. Des pertes en début de décaissement peuvent imposer la vente de davantage de parts et réduire le capital qui bénéficiera d’une reprise. Deux séries ayant le même rendement composé peuvent alors financer des revenus différents. L’effet dépend de la règle de retrait et des autres ressources disponibles.', guide: '/posts/retraite-risque-sequence-rendements/' },
      { sigle: 'Unité de compte', nom: 'Support d’investissement d’un contrat d’assurance-vie', def: "Mode d’expression d’un engagement d’assurance dont la valeur en euros suit celle d’un support financier ou immobilier. L’assureur s’engage sur un nombre d’unités, que les frais du contrat peuvent réduire ; le risque de variation de leur valeur revient à l’assuré, sous réserve de garanties particulières du contrat. Le calendrier de paiement du rachat et la liquidité du fonds sous-jacent sont deux questions distinctes.", guide: '/posts/scpi-assurance-vie-banques-contagion/' },
      { sigle: 'Niveau 3 IFRS 9', nom: 'Actif financier déprécié pour risque de crédit', def: "Catégorie d’actifs financiers pour lesquels une dépréciation liée au risque de crédit est constatée. La part d’un portefeuille classée en niveau 3 mesure l’encours concerné ; elle ne donne pas le montant définitivement perdu. Les provisions, les garanties et les recouvrements doivent être examinés séparément.", guide: '/posts/scpi-assurance-vie-banques-contagion/' },
      { sigle: 'Levier AIFM', nom: 'Exposition rapportée à la valeur nette du fonds', def: "Mesure de l’exposition d’un fonds d’investissement alternatif rapportée à sa valeur nette d’inventaire. Les méthodes brute et de l’engagement comportent des retraitements propres : il faut identifier la méthode et le périmètre publiés. Une baisse de la valeur nette peut augmenter le ratio sans nouvel emprunt. Un dépassement du plafond du fonds doit être distingué d’une échéance bancaire impayée.", guide: '/posts/scpi-dette-cessions-refinancement/' },
      { sigle: 'RDAE', nom: 'Ratio de dettes et autres engagements', def: "Indicateur professionnel des SCPI rapportant les dettes et les autres engagements payables à terme à la valeur de réalisation augmentée de ces mêmes obligations. Sa lecture demande le périmètre retenu, notamment les participations, et la date des valeurs utilisées. Il diffère d’un ratio calculé sur les coûts d’acquisition et ne constitue pas, à lui seul, un test de crédit bancaire.", guide: '/posts/scpi-dette-cessions-refinancement/' },
      { sigle: 'SCPI', nom: 'Société civile de placement immobilier', def: "Placement collectif non coté permettant de détenir des parts d’un patrimoine immobilier locatif géré par une société de gestion. Les revenus, le capital et la possibilité de revendre rapidement ne sont pas garantis. Pour les parts détenues en direct, les conditions de sortie dépendent notamment du fonctionnement à capital variable ou du marché secondaire organisé.", guide: '/posts/scpi-retraits-parts-attente-liquidite-registres/' },
      { sigle: "TOF", nom: "Taux d’occupation financier", def: "Indicateur des SCPI rapportant les loyers facturés et certaines valeurs locatives conventionnelles au revenu locatif potentiel. Il inclut notamment les locaux sous franchise, ceux mis à disposition d’un futur locataire et certaines vacances ou restructurations prévues par la méthode ASPIM. Pondéré par les loyers, il ne mesure ni la part physique des surfaces occupées ni les sommes encaissées.", guide: '/posts/scpi-bureaux-vacance-franchises-loyers-travaux/' },
      { sigle: "Franchise de loyer", nom: "Période de loyer gratuit prévue au bail", def: "Concession contractuelle pendant laquelle aucun loyer n’est exigible selon les modalités du bail. Elle peut accompagner l’installation d’un locataire et retarder les recettes alors que les locaux sont déjà occupés. Elle se distingue d’un impayé et réduit le revenu moyen sur la durée du bail. Les autres charges dépendent du contrat.", guide: '/posts/scpi-bureaux-vacance-franchises-loyers-travaux/' },
      { sigle: "Loyer facial", nom: "Loyer inscrit au contrat avant concessions", def: "Montant de loyer prévu au bail avant prise en compte des avantages négociés, comme une franchise ou une participation du bailleur aux aménagements. Le rapporter aux encaissements demande de connaître ces concessions, la durée ferme, la vacance préalable et les autres coûts. Il ne constitue pas à lui seul un revenu net immobilier.", guide: '/posts/scpi-bureaux-vacance-franchises-loyers-travaux/' },
      { sigle: "Taux de distribution", nom: "Indicateur de revenu des SCPI", def: "Dividende annuel brut par part, incluant les distributions exceptionnelles et la fiscalité payée pour l’associé selon la convention ASPIM, rapporté au prix de référence. À capital variable, ce prix est celui de souscription au 1er janvier de l’année ; à capital fixe, le prix acquéreur moyen pondéré de l’année précédente. Ce ratio exclut la variation du capital et ne représente pas le revenu net après toute fiscalité personnelle.", guide: '/posts/scpi-rendement-dividendes-reserves-revenus/' },
      { sigle: "Report à nouveau", nom: "Résultats conservés et reportés aux exercices suivants", def: "Dans le contexte d’une SCPI, bénéfices d’exercices antérieurs conservés pour soutenir, au besoin, les distributions futures. Le report à nouveau est un poste de capitaux propres. Il faut suivre son origine et ses mouvements, y compris un éventuel prélèvement sur les primes d’émission. Son montant ne garantit pas l’existence d’une trésorerie libre équivalente.", guide: '/posts/scpi-rendement-dividendes-reserves-revenus/' },
      { sigle: 'Valeur de réalisation', nom: 'Actif net estimé d’une SCPI', def: "Somme de la valeur vénale estimée des immeubles et de la valeur nette des autres actifs de la SCPI, après prise en compte du passif. Elle fournit une référence patrimoniale à une date donnée. Elle ne garantit ni un prix de revente ni un délai de sortie pour les parts.", guide: '/posts/scpi-prix-revente-decote-marche-secondaire/' },
      { sigle: 'Valeur de reconstitution', nom: 'Coût théorique de reconstitution d’une SCPI', def: "Valeur de réalisation augmentée des frais nécessaires pour reconstituer le patrimoine de la SCPI, notamment les frais d’acquisition et la commission de souscription. Elle sert de référence au prix de souscription. Elle ne constitue pas un plancher pour les transactions sur les parts existantes.", guide: '/posts/scpi-prix-revente-decote-marche-secondaire/' },
      { sigle: 'LIFO', nom: 'Dernier entré, premier sorti', def: "Méthode de valorisation des stocks qui affecte en priorité les coûts des achats les plus récents au coût des ventes. Elle décrit un ordre comptable, sans imposer l’ordre physique des sorties d’entrepôt. L’écart avec une autre méthode de valorisation ne constitue pas une réserve de trésorerie.", guide: '/posts/tungstene-stocks-tresorerie-kennametal/' },
      { sigle: 'Floor plan', nom: 'Financement de stocks automobiles', def: "Financement utilisé par un professionnel pour porter son stock de véhicules neufs ou d’occasion. CGI Finance présente un produit dont les agios portent sur la partie utilisée du financement. Montants, durée, garanties et remboursement dépendent du contrat ; l’utilisation dans un réseau précis se documente par les accords de ce réseau.", guide: '/posts/byd-financement-voiture-chine-france/' },
      { sigle: 'Crédit fournisseur', nom: 'Paiement différé accordé par le vendeur', def: 'Un fournisseur laisse son client prendre livraison et payer plus tard. Il peut aussi lui prêter de quoi acheter le matériel. Dans le premier cas, le client doit une facture. Dans le second, les remboursements et les intérêts suivent le calendrier du prêt.', guide: '/posts/nvidia-credit-oracle-amazon/' },
      { sigle: 'BFR', nom: 'Besoin en fonds de roulement', def: "Trésorerie immobilisée par le cycle d'exploitation : stocks et créances clients, diminués des dettes fournisseurs et autres ressources d'exploitation. Une activité rentable peut manquer de liquidités si elle paie ses achats longtemps avant d'encaisser ses ventes.", guide: '/posts/cacao-ghana-financement-tresorerie/' },
      { sigle: 'FCF', nom: 'Flux de trésorerie disponible', def: "Indicateur de trésorerie souvent calculé à partir des flux d’exploitation diminués des investissements. Sa définition varie selon l’émetteur : il faut vérifier les postes inclus et le rapprochement avec les comptes. Il ne représente ni le bénéfice ni nécessairement une somme entièrement disponible pour rembourser la dette ou rémunérer les actionnaires.", guide: '/posts/apres-cyberattaque-1-jlr-usines-tresorerie/' },
      { sigle: 'Arriérés de paiement', nom: 'Obligations échues et impayées', def: "Sommes dues dont la date de paiement applicable est dépassée. Pour une commande publique, il faut distinguer la livraison, la validation de la facture, son échéance et son règlement. Une créance en attente de validation ne peut pas être assimilée automatiquement à un arriéré reconnu.", guide: '/posts/senegal-arrieres-etat-entreprises-creancieres/' },
      { sigle: 'SCF', nom: 'Supply chain finance, financement des fournisseurs', def: "Mécanisme par lequel un financeur paie un fournisseur avant l’échéance convenue avec l’acheteur, puis reçoit le paiement de cet acheteur. L’analyse porte sur l’obligation commerciale, les droits transférés et le calendrier des flux. Une avance sur une vente encore espérée ajoute le risque que cette vente ne se réalise pas.", guide: '/posts/greensill-assurance-creances-futures-risque/' },
      { sigle: 'Affacturage', nom: 'Financement et gestion de créances clients', def: "Contrat par lequel une entreprise confie ses créances clients à un établissement spécialisé, qui peut les financer et en gérer le recouvrement contre rémunération. Le montant avancé, les frais et la prise en charge du risque de non-paiement dépendent du contrat.", guide: '/posts/senegal-arrieres-etat-entreprises-creancieres/' },
      { sigle: 'Trade finance', nom: 'Financement du commerce international', def: "Ensemble des crédits, engagements bancaires et garanties qui permettent de financer l'intervalle entre l'achat, le transport et l'encaissement d'une marchandise. Le contrat détermine qui avance les fonds, quels documents déclenchent le paiement et quels actifs ou recettes garantissent le prêteur.", guide: '/posts/les-banquiers-du-baril-1-financement-cargaison-petrole/' },
      { sigle: 'LC', nom: 'Lettre de crédit documentaire', def: "Engagement conditionnel d'une banque à payer un vendeur si les documents prévus sont présentés conformément aux termes convenus. Son émission et le décaissement sont deux étapes distinctes ; une lettre de crédit standby sert généralement de garantie de paiement en cas de défaillance.", guide: '/posts/les-banquiers-du-baril-1-financement-cargaison-petrole/' },
      { sigle: 'Connaissement', nom: 'Bill of lading', def: "Document de transport émis lors du chargement. Selon sa forme et le droit applicable, il atteste la réception de la marchandise, contient ou constate le contrat de transport et permet de faire valoir des droits à la livraison. Il ne se réduit ni à un reçu ni, dans tous les cas, à un titre de propriété.", guide: '/posts/les-banquiers-du-baril-1-financement-cargaison-petrole/' },
      { sigle: 'MRO', nom: 'Maintenance, repair and overhaul', def: "Maintenance, réparation et révision : ensemble des opérations qui maintiennent ou remettent en état un avion, un moteur ou un composant. Un délai MRO comprend l’attente d’un créneau, l’accès aux pièces, l’intervention et la remise en service ; ce n’est ni un prix de location ni un indicateur de bénéfice.", guide: '/posts/moteurs-avion-penurie-maintenance-location/' },
      { sigle: 'GMV', nom: 'Gross Merchandise Volume', def: "Valeur totale des transactions passées par une plateforme pendant une période donnée. Le GMV mesure un flux d'achats, pas le chiffre d'affaires, le bénéfice ou l'encours de crédit restant dû. Son périmètre varie selon les entreprises : produits inclus, géographies et traitement des remboursements peuvent différer.", guide: '/posts/golden-age-buy-now-pay-later/' },
      { sigle: 'DPE', nom: 'Diagnostic de performance énergétique', def: "Document français qui classe un logement de A à G selon sa performance énergétique et climatique. Il informe l'acheteur ou le locataire, mais ne mesure ni sa facture réelle ni sa solvabilité. Pour le crédit, il peut éclairer les besoins de travaux, les dépenses théoriques, les règles de location et la valeur de la garantie, sans déterminer seul l'accès au prêt.", guide: '/posts/dpe-entre-bilan-banques/' },
      { sigle: 'Message d’ordre', nom: 'Order message', def: "Instruction électronique envoyée à une plateforme pour créer, modifier, annuler ou exécuter un ordre. Un message d'ordre n'est donc pas nécessairement une transaction : un même ordre peut produire plusieurs messages avant une éventuelle exécution.", guide: '/posts/jpmorgan-marche-hors-radar-surveillance-ordres/' },
      { sigle: 'Spoofing', nom: 'Ordre trompeur destiné à être annulé', def: "Pratique consistant à placer une offre d'achat ou de vente avec l'intention de l'annuler avant exécution afin de donner une fausse impression d'offre ou de demande. Une annulation rapide ne suffit pas à prouver un spoofing : l'intention préalable et l'ensemble de la séquence doivent être établis.", guide: '/posts/jpmorgan-marche-hors-radar-surveillance-ordres/' },
      { sigle: 'Accès sponsorisé', nom: 'Sponsored access', def: "Accès à une plateforme obtenu par un client ou un intermédiaire grâce à l'identité de marché d'un membre. L'ordre reste économiquement celui du client. Les contrôles avant transaction, la compensation et la surveillance peuvent relever d'acteurs différents selon le marché, le contrat et la règle applicable.", guide: '/posts/jpmorgan-boite-noire-controle-marches/' },
      { sigle: 'Surveillance des marchés', nom: 'Trade surveillance', def: "Chaîne de contrôle qui collecte les ordres, modifications, annulations et transactions, vérifie l'exhaustivité des données, recherche des comportements suspects puis soumet les alertes à une analyse humaine. Un outil d'alerte ne peut pas détecter les messages qui ne lui sont jamais transmis.", guide: '/posts/jpmorgan-boite-noire-controle-marches/' },
      { sigle: 'Verrouillage de la clientèle', nom: 'Customer foreclosure', def: "Risque qu'une entreprise verticalement intégrée réduise les débouchés de concurrents situés en amont en orientant les achats de son activité aval vers ses propres fournisseurs. La perte d'une commande ne suffit pas à caractériser une atteinte à la concurrence : l'analyse porte aussi sur les débouchés alternatifs, les coûts et les effets pour les clients.", guide: '/posts/les-banquiers-du-baril-5-vitol-raffineries-terminaux-engen/' },
      {"sigle": "Crédit privé", "nom": "Private credit", "def": "Dette accordée par négociation privée et financée principalement par des véhicules d’investissement non bancaires. Elle peut financer des entreprises, des actifs ou des infrastructures. Les prêts, les actifs totaux des véhicules et leurs engagements de capital constituent des périmètres différents. La liquidité, le levier et les règles applicables varient selon la structure du véhicule.", "guide": "/guides/analyser-credit-prive/"},
      { sigle: 'BDC', nom: 'Business Development Company', def: "Société américaine de financement qui investit en dette et en capital dans des entreprises généralement petites ou moyennes. Une BDC peut être cotée ou non cotée. Sa liquidité, son levier et les conditions de rachat dépendent de sa structure.", guide: '/posts/credit-prive-logiciels-ia-revenus-dette/' },
      { sigle: 'Interval fund', nom: 'Fonds à intervalle', def: "Fonds semi-liquide qui n'autorise les rachats que par fenêtres périodiques et plafonnées. Tout en détenant des actifs illiquides, d'où un risque de gating en cas d'afflux de sorties." },
      { sigle: 'NAV', nom: 'Net Asset Value', def: "Valeur nette d'inventaire : valeur des actifs d'un fonds moins ses dettes. Pour les fonds privés, elle est estimée et non cotée, d'où des questions d'opacité.", guide: '/posts/credit-prive-porte-assureurs-rated-feeders/' },
      { sigle: 'Prêt-relais', nom: 'Financement temporaire en attente d’une ressource', def: 'Prêt à court terme destiné à financer un besoin avant l’arrivée d’une ressource attendue, par exemple un financement à plus long terme ou le produit d’une cession. La ressource future reste à obtenir. Le plafond autorisé, les montants tirés et le capital restant dû décrivent des états différents du prêt et ne doivent pas être additionnés.', guide: '/posts/softbank-openai-echeances-liberte-attendre/' },
      { sigle: 'LTV', nom: 'Loan-to-value, ratio prêt-valeur', def: "Rapport entre la dette garantie et la valeur courante du collatéral. Une hausse du collatéral réduit le LTV sans remboursement ; une baisse le relève. Pour un prêt sur or remboursable in fine, la RBI inclut dans la dette le montant total payable à l'échéance, intérêts compris.", guide: '/posts/quand-or-monte-dette-aussi/' },
      { sigle: 'NAV loan', nom: 'Prêt sur valeur liquidative', def: "Emprunt contracté par un fonds contre la valeur liquidative de l'ensemble de son portefeuille, souvent pour financer investissements complémentaires ou distributions. Levier ajouté au niveau du fonds, par-dessus la dette des entreprises détenues, peu visible pour les investisseurs finaux. Quotité typique de 5 à 25 % de la NAV, collatéral croisé sur tout le portefeuille." },
      { sigle: 'Ligne de souscription', nom: 'Subscription line', def: "Crédit-relais consenti à un fonds en début de vie, garanti par les engagements non appelés de ses investisseurs (LP), pour financer les acquisitions avant les appels de capital. À l'inverse du NAV loan, qui arrive en fin de vie du fonds et se gage sur la valeur du portefeuille déjà investi." },
      { sigle: 'DPI', nom: 'Distributions to Paid-In', def: "Rapport entre le capital effectivement rendu aux investisseurs d'un fonds et le capital versé par eux. Mesure de performance « cash », insensible aux valorisations au modèle, devenue le critère dominant des investisseurs institutionnels pendant la sécheresse des sorties de 2023-2026. Un DPI gonflé par un emprunt n'est pas une performance, c'est une avance." },
      {"sigle": "Rated feeder note", "nom": "Dette notée d’un fonds nourricier", "def": "Titre de dette noté émis par un véhicule nourricier investi dans un fonds. Dans une structure de fonds maître, son remboursement repose sur les distributions reçues après les obligations de ce fonds. Son rang fixe une priorité au sein du feeder. Pour un assureur américain, le traitement en capital dépend notamment de la qualification comptable, de la désignation de crédit et des règles applicables.", "guide": "/posts/credit-prive-porte-assureurs-rated-feeders/"},
      { sigle: 'Pension risk transfer', nom: 'PRT, transfert des risques de retraite', def: 'Opération par laquelle un régime de retraite à prestations définies transfère à un assureur tout ou partie des risques associés aux prestations promises, généralement par l’achat de rentes. Le montage et le droit applicable déterminent les engagements transférés, le débiteur légal des prestations et les dispositifs de protection des bénéficiaires.', guide: '/posts/assureurs-01-contrat-change-de-mains/' },
      { sigle: 'Buy-in / buy-out', nom: 'Deux formes d’assurance des retraites britanniques', def: 'Au Royaume-Uni, un buy-in est une police détenue comme actif par le régime de retraite : l’assureur paie le régime, dont les trustees restent juridiquement responsables des prestations. Lors d’un buy-out, l’assureur devient directement responsable envers les bénéficiaires couverts. La différence porte sur le débiteur des prestations, y compris lorsqu’un buy-in couvre tous les membres.', guide: '/posts/assureurs-01-contrat-change-de-mains/' },
      { sigle: 'Réassurance adossée à l’actif', nom: 'Asset-intensive reinsurance', def: "Réassurance qui transfère à une contrepartie des risques liés aux placements et aux engagements d’assurance-vie ou de rente. Le réassureur s’engage à financer les prestations couvertes ; l’assureur cédant conserve son obligation envers ses assurés. Les actifs peuvent être transférés ou rester détenus par le cédant selon la structure contractuelle.", guide: '/posts/retraites-bermudes-prix-du-retour/' },
      { sigle: 'Recapture', nom: 'Reprise des risques cédés en réassurance', def: "Reprise par l’assureur des risques qu’il avait cédés au réassureur, selon les déclencheurs du traité, parfois avant une insolvabilité formelle. Elle exige de vérifier les actifs récupérables, les droits d’accès, les besoins de liquidité et le capital nécessaire. Le montant des engagements repris ne mesure pas une perte définitive.", guide: '/posts/retraites-bermudes-prix-du-retour/' },
      { sigle: 'Matching adjustment', nom: 'Ajustement prudentiel pour des flux appariés', def: "Mécanisme prudentiel britannique soumis à autorisation, qui augmente le taux d’actualisation d’engagements éligibles lorsqu’un portefeuille répond aux critères d’appariement des flux. L’ajustement retranche du spread des actifs une compensation des risques conservés. Il réduit la valeur actuelle des engagements, sans produire de trésorerie immédiate.", guide: '/posts/retraites-bermudes-prix-du-retour/' },
      {"sigle": "ModCo", "nom": "Modified coinsurance", "def": "Forme de réassurance proportionnelle dans laquelle l’assureur cédant conserve les actifs et les réserves à son bilan. Le traité attribue au réassureur les risques et résultats convenus et organise les règlements entre les parties. La protection dépend des droits sur les actifs, de leur valorisation et des conditions de reprise.", "guide": "/posts/assureurs-03-bermudes-reassurance-jackson-athene/"},
      { sigle: 'Funds withheld', nom: 'Fonds retenus dans une opération de réassurance', def: "Structure de réassurance dans laquelle le cédant conserve les actifs tandis que le traité attribue au réassureur les revenus et risques convenus. La propriété juridique, les droits sur les flux et la reconnaissance comptable dépendent du montage et des règles applicables. Dans son rapport 2025, Just décrit des prêts viagers détenus juridiquement et gérés par le groupe, dont les rendements vont au réassureur et qui ne sont pas reconnus comme ses actifs IFRS.", guide: '/posts/retraites-bermudes-prix-du-retour/' },
      { sigle: 'NAIC', nom: 'National Association of Insurance Commissioners', def: "Association des régulateurs d'assurance des États américains, qui harmonise les règles prudentielles du secteur. Son bureau des valeurs mobilières (SVO) fixe le traitement en capital des actifs détenus par les assureurs ; ses réformes de 2026 lui permettent d'outrepasser des notations jugées trop favorables." },
      {"sigle": "AUA", "nom": "Assets under administration : actifs administrés", "def": "Valeur des actifs de clients couverts par des services d’administration, de gestion fiduciaire ou de conservation, selon le périmètre déclaré. L’AUA ne mesure ni les dépôts reçus par la banque ni ses fonds propres. La comparaison avec un encours sous gestion exige de vérifier les services inclus, la date et les règles de valorisation.", "guide": "/posts/crypto-banques-occ-icba-agrements-trust-depots/"},
      {"sigle": "AUM", "nom": "Actifs sous gestion", "def": "Montant des actifs gérés ou conseillés, selon le périmètre et la méthode de valorisation publiés par le gestionnaire. La base donnant lieu à des commissions peut différer de cet encours total. Un mandat de gestion et la propriété juridique des actifs correspondent à des droits distincts.", "guide": "/posts/assureurs-02-pourquoi-acheter-assureur/"},
      {"sigle": "FRE", "nom": "Résultat lié aux commissions", "def": "Indicateur ajusté du résultat lié aux commissions, après les charges et ajustements définis par l’entreprise. Les revenus inclus et la méthode varient selon le groupe et la période. Pour évaluer une prévision, comparer un niveau de résultat à un niveau de résultat de même périmètre et conserver les recettes brutes séparément.", "guide": "/posts/assureurs-02-pourquoi-acheter-assureur/"},
      {"sigle": "SRE", "nom": "Résultat lié à la marge d’assurance", "def": "Mesure ajustée avant impôt utilisée par Apollo pour son activité de retraite, fondée sur les revenus des placements diminués du coût des engagements et des charges retenues dans sa définition. Son périmètre, ses ajustements et la part revenant au groupe doivent être lus dans la publication correspondante.", "guide": "/posts/assureurs-02-pourquoi-acheter-assureur/"},
      { sigle: 'Périmètre de consolidation', nom: 'Consolidation perimeter', def: "Frontière comptable dans laquelle une maison mère additionne ligne par ligne les actifs, passifs, produits et charges des entités qu'elle contrôle. Une société déconsolidée ne disparaît pas : les participations, engagements et transactions peuvent rester publiés comme investissements ou opérations avec des parties liées." },
      { sigle: 'Partie liée', nom: 'Related party', def: "Personne ou entité reliée à une entreprise par le contrôle, une influence notable, des dirigeants communs ou d'autres liens définis par les normes comptables. Une transaction avec une partie liée n'est pas irrégulière par nature, mais elle exige une information et une gouvernance adaptées au risque de conflit d'intérêts." },
      { sigle: 'Niveau 1', nom: 'Level 1 fair value', def: "Catégorie IFRS de juste valeur fondée sur des prix cotés, non ajustés, sur un marché actif pour des actifs ou passifs identiques. C'est le niveau qui dépend le moins d'un modèle de valorisation." },
      { sigle: 'Niveau 2', nom: 'Level 2 fair value', def: "Catégorie IFRS de juste valeur utilisant des données observables autres qu'un prix coté direct pour l'actif identique, par exemple des taux, spreads, courbes ou prix d'instruments comparables." },
      { sigle: 'Niveau 3', nom: 'Level 3 fair value', def: "Catégorie IFRS de juste valeur dans laquelle des données non observables significatives entrent dans le modèle. Elle signale davantage d'incertitude et de jugement dans l'estimation, pas nécessairement une perte ou un actif dégradé." },
      {"sigle": "Obligation hybride", "nom": "Financement aux clauses de dette et de capital", "def": "Titre dont les clauses combinent des caractéristiques de dette et de capital : rang de remboursement, durée et possibilité de reporter les coupons. Le classement au bilan dépend du contrat et du référentiel comptable. Une émission apporte une ressource de financement ; la rémunération et les droits du porteur restent à examiner séparément. Chez Stellantis en 2026, les titres perpétuels sont classés en capitaux propres et leur produit figure en financement.", "guide": "/posts/stellantis-facture-redressement-tresorerie-2027/"},
      { sigle: 'PIK', nom: 'Payment In Kind', def: "Rémunération prévue en nature : intérêts ajoutés au principal d’un prêt, ou dividendes augmentant des titres ou des droits préférentiels, avec report du paiement en espèces. Le contrat détermine la capitalisation, le rang et les droits de sortie. Le PIK peut être prévu dès l’origine ; son risque dépend des flux et de la capacité à régler le montant final.", guide: '/posts/credit-prive-logiciels-ia-revenus-dette/' },
      { sigle: 'LP', nom: 'Limited Partner', def: "Investisseur commanditaire d'un fonds (assureur, fonds de pension, family office) qui apporte le capital sans gérer." },
      {"sigle": "Flottant", "nom": "Part des actions disponible sur le marché", "def": "Part des actions en circulation considérée comme disponible à l’achat sur les marchés publics. L’estimation écarte les participations classées comme stratégiques selon les règles du fournisseur. MSCI apprécie cette disponibilité pour les investisseurs internationaux à partir des informations publiques sur les actionnaires. Son Foreign Inclusion Factor (FIF) traduit cette estimation en coefficient d’ajustement de la capitalisation, avec des conventions d’arrondi et la prise en compte des restrictions étrangères. La qualité des données conditionne cette estimation.", "guide": "/posts/msci-indonesie-flottant-risque-indices/"},
      {"sigle": "Gestion passive", "nom": "Suivi d’un indice de référence", "def": "Stratégie visant à reproduire la performance d’un indice de référence selon ses règles. La réplication peut être complète, fondée sur un échantillon de titres ou synthétique selon le mandat. Les flux des investisseurs et les révisions de l’indice peuvent conduire à des transactions. Les frais et les conditions d’exécution peuvent créer un écart de performance.", "guide": "/posts/msci-indonesie-flottant-risque-indices/"},
      {"sigle": "Tracking error", "nom": "Volatilité de l’écart de rendement à l’indice", "def": "Écart-type, généralement annualisé, des différences de rendement périodiques entre un portefeuille et son indice de référence. La mesure réalisée utilise les rendements observés sur une fenêtre donnée ; la mesure prévisionnelle estime leur dispersion avec un modèle de risque. La fréquence, la fenêtre, la devise et la méthode d’annualisation doivent être précisées. La tracking difference désigne l’écart de performance sur une période et constitue une mesure distincte.", "guide": "/posts/msci-indonesie-flottant-risque-indices/"},
      {
        sigle: 'Action préférentielle', nom: 'Action assortie de droits prioritaires',
        def: 'Titre dont les conditions peuvent donner à son porteur la priorité sur les actionnaires ordinaires pour les dividendes ou le partage de l’actif en cas de liquidation. Le rang exact et les modalités de paiement dépendent de chaque émission.',
        guide: '/posts/strategy-bitcoin-rachats-strc/',
      },
      {
        sigle: 'Participant autorisé', nom: 'Intermédiaire habilité à créer ou racheter des parts',
        def: 'Intermédiaire sous contrat qui peut demander la création ou le rachat de paniers de parts auprès d’un fonds coté. Selon le produit, le règlement passe par des actifs ou des espèces. Ses arbitrages peuvent rapprocher le cours de la part de la valeur des actifs du fonds.',
        guide: '/posts/bitcoin-postquantique-qui-decide/',
      },
      {"sigle": "ETF", "nom": "Exchange-Traded Fund", "def": "Fonds dont les parts se négocient en bourse pendant la séance, suivant une stratégie indicielle ou active. Les transactions entre investisseurs transfèrent des parts du fonds. Les créations et rachats auprès du fonds passent généralement par des participants autorisés, contre des titres, des espèces ou les deux, selon ses règles. Ces opérations modifient son portefeuille. Le prix en bourse peut s’écarter de la valeur liquidative par part.", "guide": "/posts/msci-indonesie-flottant-risque-indices/"},
      { sigle: 'PER', nom: 'Price-Earnings Ratio', def: "Rapport entre le cours d'une action ou d'un indice et son bénéfice par action. Mesure combien les investisseurs paient pour un euro de bénéfice courant. Élevé, il traduit soit de fortes attentes de croissance, soit une survalorisation." },
      { sigle: 'Derating', nom: 'Compression de multiple', def: "Baisse du multiple de valorisation (PER, notamment) qu'un marché accepte de payer pour un même flux de bénéfices : le cours baisse ou stagne alors que les profits tiennent, voire montent. Inverse du re-rating. Un derating peut dégonfler un excès de valorisation sans krach, mais il peut aussi signaler que le marché doute de la durabilité des bénéfices sur lesquels le multiple est calculé." },
      { sigle: 'SOX', nom: 'Philadelphia Semiconductor Index', def: "Indice de référence des semi-conducteurs, une trentaine de valeurs cotées aux États-Unis (Nvidia, TSMC via ADR, Micron, AMD, Intel...). Baromètre du cycle mondial des puces et, depuis 2023, du pari boursier sur l'IA. Entré en marché baissier le 17 juillet 2026, à plus de 20 % sous son record de fin juin, après un rallye de 105 % entre mars et juin." },
      { sigle: 'CAPE', nom: 'Cyclically Adjusted Price-to-Earnings', def: "Ratio de valorisation popularisé par Robert Shiller, qui rapporte le prix à la moyenne des bénéfices sur dix ans corrigés de l'inflation, pour lisser le cycle. Utile pour comparer les valorisations dans le temps : un CAPE très élevé annonce un rendement futur médiocre à long terme, sans donner de calendrier. Sommets historiques : 32,6 en 1929, 44,2 en 2000." },
      { sigle: 'Yen carry', nom: 'Yen carry trade', def: "Stratégie qui consiste à emprunter en yen, devise historiquement peu rémunérée, pour acheter des actifs ou devises offrant un rendement supérieur. Fonctionne tant que le yen reste faible et que la volatilité demeure contenue.", guide: '/guides/lire-le-carry-trade/' },
      { sigle: 'Carry trade', nom: 'Portage', def: "Stratégie qui emprunte dans une devise à bas rendement pour placer dans un actif mieux rémunéré et empocher l'écart. Elle revient à vendre implicitement de la volatilité : un revenu régulier tant que le calme règne, une perte brutale quand le change se retourne. Le yen carry en est le cas le plus connu.", guide: '/guides/lire-le-carry-trade/' },
      { sigle: 'Devise de financement', nom: 'Funding currency', def: "Monnaie empruntée pour financer un portage, choisie pour son faible taux d'intérêt et sa stabilité : historiquement le yen et le franc suisse, le dollar durant les années de taux zéro. Sa remontée soudaine, en taux ou en change, est le principal déclencheur d'un débouclage.", guide: '/guides/lire-le-carry-trade/' },
      { sigle: 'LME metals', nom: 'London Metal Exchange', def: "Bourse londonienne des métaux industriels. Son contrat cuivre sert de référence mondiale pour le prix physique et financier du cuivre." },
      { sigle: 'ICSG', nom: 'International Copper Study Group', def: "Organisation intergouvernementale qui publie les statistiques mondiales de production, d'usage, de stocks et de prix du cuivre." },
      { sigle: 'SX-EW', nom: 'Solvent Extraction Electrowinning', def: "Procédé hydrométallurgique d'extraction du cuivre : le minerai est lixivié, souvent avec de l'acide sulfurique, puis le métal est récupéré par électrolyse." },
      { sigle: 'HPAL', nom: 'High Pressure Acid Leaching', def: "Lixiviation acide sous haute pression : traitement de certains minerais oxydés de nickel à l’acide sulfurique, sous haute température et pression, pour récupérer les métaux en solution. Le traitement produit ensuite un intermédiaire à raffiner. La disponibilité de l’acide et les caractéristiques du minerai conditionnent le fonctionnement de l’installation.", guide: '/posts/soufre-crise-golfe-engrais-nickel/' },
      { sigle: 'MHP', nom: 'Mixed Hydroxide Precipitate', def: "Précipité d’hydroxydes contenant notamment du nickel et du cobalt, obtenu dans certaines chaînes hydrométallurgiques. Cet intermédiaire peut être raffiné pour produire des matériaux destinés aux batteries. Son tonnage doit être distingué du poids de nickel contenu et de celui du nickel pur.", guide: '/posts/soufre-crise-golfe-engrais-nickel/' },
      { sigle: 'CFR', nom: 'Cost and Freight', def: "Incoterm maritime dans lequel le vendeur paie le transport jusqu’au port de destination désigné. Le risque est transféré à l’acheteur lors de la mise à bord au port d’expédition. Le vendeur n’a pas d’obligation d’assurance au titre du CFR. Un prix CFR ne couvre pas automatiquement les coûts d’acheminement jusqu’à l’usine.", guide: '/posts/soufre-crise-golfe-engrais-nickel/' },
      { sigle: 'C1', nom: 'Cash cost C1', def: "Indicateur de coût opérationnel utilisé dans l’industrie minière, généralement exprimé par unité de métal et net de crédits de coproduits. Il faut vérifier la définition publiée, les postes inclus et le dénominateur. Chez Kamoa-Kakula, le C1 est une mesure non IFRS par livre de cuivre payable produite ; il ne représente pas le coût complet de l’investissement. Fortescue publie son C1 de l’hématite par tonne humide, avec un périmètre distinct du coût livré.", guide: '/posts/soufre-crise-golfe-engrais-nickel/' },
      { sigle: 'LBMA', nom: 'London Bullion Market Association', def: "Association qui coordonne le marché de gré à gré de l'or et de l'argent à Londres, cœur du marché physique mondial (livraison « loco London »). Le LBMA Gold Price, fixé deux fois par jour par enchère électronique administrée par ICE, est la référence mondiale du cours de l'or.", guide: '/guides/lire-le-marche-de-l-or/' },
      { sigle: 'Comex', nom: 'Commodity Exchange (New York)', def: "Bourse à terme new-yorkaise où se traitent les contrats sur l'or et les métaux. N'ancre pas le physique mais l'amplifie : ses positions à effet de levier dépassent de loin l'or livrable, et son prix transmet les anticipations.", guide: '/guides/lire-le-marche-de-l-or/' },
      { sigle: 'London Metal Exchange', nom: 'LME (métaux)', def: "Bourse des métaux de base de Londres, référence mondiale du prix du cuivre, de l'aluminium et des autres métaux industriels. Elle cote un prix comptant et un prix à trois mois, et gère un réseau d'entrepôts dont les stocks servent de baromètre de tension physique. À ne pas confondre avec l'autre sigle LME, la gestion de passif.", guide: '/guides/lire-le-marche-du-cuivre/' },
      { sigle: 'Dr Copper', nom: 'Docteur Cuivre', def: "Surnom du cuivre, le métal réputé doté d'un doctorat en économie, car son prix suit de près la santé de l'industrie mondiale. Présent partout, du bâtiment à l'électronique, il anticipe souvent les cycles. Le signal est aujourd'hui brouillé par la demande d'électrification et les flux liés aux tarifs douaniers.", guide: '/guides/lire-le-marche-du-cuivre/' },
      { sigle: 'TC/RC', nom: 'Treatment and refining charges', def: "Frais que les fonderies facturent aux mines pour transformer le concentré de cuivre en métal raffiné. Quand ils s'effondrent, voire deviennent négatifs comme en 2025-2026, c'est le signe d'une pénurie de concentré et d'une surcapacité de fonderies, un indicateur avancé de tension sur l'offre.", guide: '/guides/lire-le-marche-du-cuivre/' },
      { sigle: 'Section 232', nom: 'Section 232 (Trade Expansion Act)', def: "Disposition du droit commercial américain autorisant des tarifs sur des importations jugées menaçantes pour la sécurité nationale. Invoquée pour l'acier, l'aluminium, puis le cuivre : le tarif cuivre a écarté le prix new-yorkais (COMEX) du prix mondial (LME) en 2025-2026.", guide: '/guides/lire-le-marche-du-cuivre/' },
      { sigle: 'EFP', nom: 'Exchange for Physical', def: "Opération permettant de convertir une position à terme sur le Comex en or physique « loco London », et inversement. L'écart de prix EFP reste normalement étroit ; il s'élargit brutalement en cas de forte demande de métal réel, signalant une dislocation entre papier et physique.", guide: '/guides/lire-le-marche-de-l-or/' },
      { sigle: "Taux de prêt de l'or", nom: 'Gold lease rate', def: "Rendement implicite tiré du prêt d'or physique. Quand le métal se raréfie, ce taux grimpe, tirant les cours à terme sous le comptant et asséchant la liquidité disponible à la livraison.", guide: '/guides/lire-le-marche-de-l-or/' },
      { sigle: 'Financement circulaire', nom: 'Circular financing', def: "Relation dans laquelle un fournisseur finance un client dont les achats peuvent ensuite lui rapporter des revenus. Le soutien peut prendre la forme d’une participation, d’un crédit ou d’une garantie. Les apports, les achats promis et les ventes comptabilisées suivent des calendriers distincts. Pour apprécier la demande autonome, il faut retracer les paiements des clients finaux et le soutien lié à leurs achats.", guide: '/posts/argent-circulaire-ia-demande-clients/' },
      { sigle: 'Vendor financing', nom: 'Financement fournisseur', def: "Soutien financier par lequel un fournisseur facilite les achats de ses clients ou le développement de leur activité. Il peut passer par un crédit, une participation au capital ou des engagements qui aident à financer une infrastructure. Les clauses déterminent les fonds disponibles, les obligations de paiement et le risque conservé par le fournisseur.", guide: '/posts/nvidia-apres-huang-financement-clients/' },
      { sigle: 'Run rate', nom: 'Rythme annualisé de revenus ou d’économies', def: "Extrapolation sur un an du revenu observé pendant une période récente. Un revenu mensuel multiplié par douze donne un rythme annualisé, sous l’hypothèse qu’il se maintient. Le résultat dépend du périmètre, des remises et de la période retenue ; il ne mesure ni le chiffre d’affaires déjà réalisé sur l’année ni les achats futurs garantis par contrat. Pour des économies, le run-rate désigne l’effet sur une année entière des mesures déployées, à distinguer du montant effectivement réalisé pendant l’exercice.", guide: '/posts/anthropic-ipo-calcul-valorisation-risque-macro/' },
      { sigle: 'IPO', nom: 'Initial Public Offering', def: "Introduction en bourse : première mise sur le marché des actions d'une société auprès du public." },
      { sigle: 'Programme ATM', nom: 'Émission d’actions au fil du marché', def: 'Programme permettant à une société de vendre progressivement des actions par l’intermédiaire d’agents désignés. Les instructions et les conditions contractuelles déterminent les ventes réalisées, leur prix et la rémunération. Le contrat peut aussi prévoir des achats par un intermédiaire pour son propre compte. Un plafond autorisé indique une capacité de financement, tandis que le produit net dépend des opérations exécutées et de leurs frais.', guide: '/posts/nvidia-lutnick-cantor-exportations-bitdeer/' },
      { sigle: 'NDFI', nom: 'Non-Depository Financial Institution', def: "Institution financière non bancaire (fonds de crédit privé, capital-investissement, assureurs), sans dépôts. Au cœur du « shadow banking » car peu régulée comme les banques. Les grandes banques n'y sont souvent pas exposées en direct, mais par les crédits qu'elles leur consentent, ce qui reconnecte le système bancaire au crédit de l'ombre. Poste de risque en forte croissance dans les bilans." },
      { sigle: 'NBFI', nom: 'Non-Bank Financial Intermediation', def: "Intermédiation financière non bancaire : crédit ou transformation d'épargne hors des banques de dépôt, notamment via fonds monétaires, hedge funds, assureurs, crédit privé et véhicules de titrisation. Terme de surveillance privilégié par le Conseil de stabilité financière pour ce périmètre souvent appelé shadow banking." },
      { sigle: 'FCT', nom: 'Fonds commun de titrisation', def: "Véhicule français sans personnalité morale qui acquiert des créances ou d'autres actifs et finance leur détention par l'émission de parts, de titres de créance ou par d'autres ressources. Une société de gestion le représente et un dépositaire conserve ses actifs. Un FCT peut être divisé en compartiments juridiquement ségrégés." },
      { sigle: 'RMBS', nom: 'Residential Mortgage-Backed Securities', def: "Titres adossés à un portefeuille de prêts immobiliers résidentiels. Les mensualités des emprunteurs alimentent les paiements aux investisseurs selon une cascade contractuelle. Il faut distinguer la propriété des créances, leur financement, leur gestion et la couche qui absorbe les premières pertes." },
      { sigle: 'Servicing', nom: 'Gestion de créances', def: "Administration opérationnelle d'un portefeuille de prêts pour le compte de son détenteur : prélèvement des mensualités, tenue des dossiers, relation avec l'emprunteur, traitement des impayés et recouvrement. Le servicer peut rester la banque visible du client alors que la créance appartient à un fonds ou à un véhicule de titrisation." },
      { sigle: 'Arbitrage réglementaire', nom: 'Regulatory arbitrage', def: "Déplacement d'une activité vers le compartiment le moins régulé du système financier, pour échapper aux contraintes de fonds propres ou de transparence. Moteur de la croissance du non-bancaire depuis le durcissement des règles bancaires après 2008 : le risque ne disparaît pas, il change d'adresse." },
      { sigle: 'Subprime', nom: 'Crédit à risque', def: "Crédit accordé à un emprunteur à faible score de solvabilité, rémunéré par un taux plus élevé pour compenser le risque de défaut. Au cœur de la crise de 2008 côté immobilier, le terme désigne aujourd'hui surtout le crédit auto et les cartes des ménages les plus fragiles, dont les impayés servent de baromètre avancé du stress du bas de la distribution." },
      { sigle: 'Negative equity', nom: 'Valeur nette négative', def: "Situation dans laquelle le capital restant dû sur un actif dépasse sa valeur de marché. Pour une automobile, elle apparaît par exemple lorsqu'un véhicule vaut 20 000 dollars alors que 25 000 dollars restent à rembourser. L'écart devient une contrainte de trésorerie si le véhicule est vendu ou remplacé avant l'extinction du prêt." },
      { sigle: 'BNPL', nom: 'Buy now, pay later', def: "Paiement fractionné « acheter maintenant, payer plus tard », souvent en quatre échéances sans intérêt affiché. Crédit à la consommation peu déclaré aux bureaux de crédit, d'où le surnom de dette fantôme : il échappe en partie aux statistiques d'endettement des ménages tout en pesant sur leur trésorerie." },
      { sigle: 'Économie en K', nom: 'K-shaped economy', def: "Configuration où les trajectoires économiques divergent selon le revenu : le haut de la distribution prospère et soutient la consommation pendant que le bas décroche sous l'effet de l'inflation et du coût du crédit. Rend la moyenne agrégée trompeuse, car elle masque deux réalités opposées." },
      { sigle: 'AIMA', nom: 'Alternative Investment Management Association', def: "Association professionnelle mondiale des gérants d'actifs alternatifs (hedge funds, crédit privé)." },
      { sigle: 'IA de frontière', nom: 'Frontier AI', def: "Expression qui désigne les modèles d’intelligence artificielle parmi les plus avancés en capacités. Dans un débat sur la sécurité, le périmètre dépend des capacités et des risques examinés. Il faut donc préciser les critères retenus par une politique ou un texte réglementaire, ainsi que leur date.", guide: '/posts/freiner-frontiere-ia-capital-politique/' },
      { sigle: 'Modèle à poids ouverts', nom: 'Open-weight model', def: "Modèle d’intelligence artificielle dont les poids, les paramètres appris pendant l’entraînement, sont mis à disposition pour permettre à des tiers de l’exécuter ou de l’adapter. Les usages autorisés dépendent de la licence. L’ouverture des poids décrit un mode de distribution et ne détermine pas, à elle seule, le niveau de capacité du modèle.", guide: '/posts/freiner-frontiere-ia-capital-politique/' },
      { sigle: 'Portabilité', nom: 'Transfert des données et des usages', def: 'Capacité à transférer des données vers un autre environnement dans une forme exploitable. La portée dépend des formats, des informations associées et des interfaces disponibles. Copier les fichiers et reprendre le fonctionnement des applications demandent des vérifications distinctes.', guide: '/posts/quitter-microsoft-1-etat-dependances/' },
      {"sigle": "Disponibilité de service", "nom": "Accès utilisable pour les utilisateurs autorisés", "def": "Propriété d’un système ou d’un service accessible et utilisable par ses utilisateurs autorisés au moment nécessaire, avec les délais et la fiabilité attendus. La disponibilité porte sur un périmètre et des usages précis. Le chiffrement protège la confidentialité des échanges ; la continuité du service demande aussi des moyens techniques et des droits d’accès adaptés.", "guide": "/posts/starshield-ukraine-controle-connexion/"},
      { sigle: 'Réversibilité', nom: 'Capacité de sortie d’un service informatique', def: 'Possibilité organisée de reprendre un service en interne ou chez un autre fournisseur, en récupérant les données et les éléments nécessaires à son fonctionnement. Elle engage des moyens humains, techniques, financiers et contractuels, ainsi que des essais de reprise adaptés au service.', guide: '/posts/quitter-microsoft-1-etat-dependances/' },
      { sigle: 'Interopérabilité', nom: 'Coopération entre systèmes informatiques', def: 'Capacité de systèmes différents à échanger des informations et à les utiliser pour accomplir une opération. Elle dépend des interfaces, des formats et du sens des informations échangées. Son évaluation doit préciser la fonction et les systèmes concernés.', guide: '/posts/quitter-microsoft-1-etat-dependances/' },
      { sigle: 'Hyperscaler', nom: 'Géant du cloud', def: "Très grand opérateur d'infrastructure informatique en nuage, comme Microsoft, Google, Amazon ou Oracle, qui construit et exploite des centres de données à grande échelle. Au cœur du boom d'investissement dans l'IA." },
      {
        sigle: 'Amortissement comptable',
        nom: 'Répartition du coût amortissable sur la durée d’utilisation',
        def: 'Répartition du montant amortissable d’une immobilisation corporelle sur sa durée d’utilisation estimée. En linéaire, la charge est constante tant que les estimations restent identiques. Si la durée change, la valeur comptable diminuée de la valeur résiduelle estimée est répartie sur la durée restante révisée. Une dépréciation pour perte de valeur relève d’un test distinct.',
        guide: '/posts/gpu-valeur-revente-amortissement-whitefiber-coreweave/',
      },
      { sigle: 'Capex', nom: "Dépenses d'investissement", def: 'Dépenses d’acquisition, de construction ou d’amélioration d’actifs durables, comme des usines et des équipements. Le périmètre publié doit être vérifié : investissements payés, actifs obtenus par location et engagements futurs peuvent être présentés séparément. Un budget décrit des dépenses prévues ; leur réalisation se mesure sur une période donnée.', guide: '/posts/tsmc-puces-data-centers-risque-electrique/' },
      { sigle: 'Semi-conducteur', nom: 'Semiconductor', def: "Composant électronique gravé dans un matériau conducteur contrôlé, le plus souvent du silicium. Il sert de brique de base aux processeurs, mémoires, capteurs, équipements industriels, véhicules, télécoms et systèmes de défense." },
      { sigle: 'EDA', nom: 'Electronic Design Automation', def: "Logiciels de conception assistée des circuits intégrés. Ils permettent de dessiner, simuler, vérifier et préparer une puce avant fabrication, et constituent une couche stratégique souvent moins visible que les usines." },
      { sigle: 'CDS', nom: 'Credit default swap', def: "Contrat dérivé dans lequel l’acheteur paie une prime pour recevoir un versement si un événement de crédit prévu survient chez un emprunteur. La prime reflète le risque perçu et d’autres facteurs, dont la liquidité. En déduire une probabilité de défaut suppose aussi des hypothèses sur les sommes récupérables et un modèle de prix.", guide: '/posts/fed-credit-ia-coreweave-oracle/' },
      { sigle: 'Base CDS-obligataire', nom: 'CDS-bond basis', def: "Écart entre la prime du CDS et le spread de crédit de l'obligation du même émetteur. Une base négative (CDS moins cher que l'obligation) signale des frictions de financement ou d'arbitrage ; sa dérive prévient parfois avant le prix au comptant. Outil de lecture croisée du risque souverain ou d'entreprise." },
      { sigle: 'Spread de crédit', nom: 'Credit spread', def: "Écart de rendement entre une obligation d'entreprise et une obligation d'État de même maturité. Prix du risque de crédit : il s'écarte quand le marché exige davantage pour prêter à un émetteur privé, se resserre quand l'appétit pour le risque revient.", guide: '/guides/lire-les-spreads-de-credit/' },
      { sigle: 'OAS', nom: 'Option-Adjusted Spread', def: "Écart de rendement d'une obligation par rapport à la courbe des Treasuries, corrigé de la valeur des options incorporées au titre (clause de remboursement anticipé). Mesure de référence du spread de crédit, comparable d'un titre à l'autre. Les indices ICE BofA sont la source la plus suivie.", guide: '/guides/lire-les-spreads-de-credit/' },
      { sigle: 'Investment grade', nom: 'Catégorie investissement', def: "Catégorie de notes attribuées à un émetteur ou à une dette dont le risque de défaut est jugé relativement faible. Dans l’échelle illustrée par la SEC, elle commence à BBB−. Les symboles dépendent de l’agence. Une note reste une appréciation révisable : elle ne garantit ni remboursement ni valeur de revente et ne révèle pas le seuil prévu dans un contrat particulier.", guide: '/posts/openai-note-credit-garantie-nvidia-ipo/' },
      { sigle: 'High yield', nom: 'Haut rendement', def: "Dette d'émetteurs notés sous BBB- (BB, B, CCC et moins), dite à haut rendement ou spéculative. Rémunère un risque de défaut plus élevé ; son spread est l'un des baromètres les plus suivis du stress de crédit." },
      { sigle: 'CDX', nom: 'Indice de CDS', def: "Indice regroupant un panier de credit default swaps (CDX.NA.IG pour l'investment grade, CDX.NA.HY pour le high yield). Instrument synthétique et liquide, il se négocie en continu et bouge souvent plus vite que le marché comptant des obligations." },
      {"sigle": "Agence de notation", "nom": "Évaluation professionnelle du risque de crédit", "def": "Organisme spécialisé qui attribue des opinions sur la solvabilité d’émetteurs ou le risque de crédit d’obligations, au moyen d’une échelle de notation. L’analyse est prospective et révisable. Dans l’Union européenne, les agences enregistrées relèvent de la supervision directe d’ESMA. Une notation porte sur le risque de crédit, distinct du rendement ou du prix de marché.", "guide": "/posts/france-moodys-budget-2027-prix-dette/"},
      {"sigle": "Perspective de notation", "nom": "Orientation possible d’une note à moyen terme", "def": "Appréciation de l’orientation possible d’une note de crédit à moyen terme. Une perspective négative signale une possibilité de baisse ; une perspective positive, une possibilité de hausse. La perspective reste distincte de la note en vigueur : une révision peut intervenir avec une perspective stable, tandis qu’une perspective négative peut être résolue sans dégradation. L’horizon et les catégories dépendent de l’agence.", "guide": "/posts/france-moodys-budget-2027-prix-dette/"},
      { sigle: 'NRSRO', nom: 'Nationally Recognized Statistical Rating Organization', def: "Agence de notation agréée par la SEC pour que ses notes servent à des fins réglementaires. S&P, Moody's et Fitch, les trois principales, concentrent environ 95 % du marché mondial. Leur modèle dominant, l'émetteur-payeur, où l'entité notée paie sa propre note, porte un conflit d'intérêts structurel.", guide: '/guides/lire-une-notation-de-credit/' },
      { sigle: 'Matrice de transition', nom: 'Rating transition matrix', def: "Tableau qui donne, pour chaque note de départ, la probabilité de migrer vers une autre note (hausse, baisse ou défaut) sur un horizon donné, en général un an. Outil central de la gestion du risque de crédit, calibré sur l'historique des notations.", guide: '/guides/lire-une-notation-de-credit/' },
      { sigle: 'Ratio de détresse', nom: 'Distress ratio', def: "Part des obligations à haut rendement dont le spread dépasse 1 000 points de base. Mesure la taille du segment déjà en difficulté ; sa montée précède généralement les vagues de défaut." },
      { sigle: 'Risque de réinvestissement', nom: 'Reinvestment risk', def: "Risque de replacer le capital remboursé ou les revenus encaissés à des conditions moins rémunératrices. Un remboursement anticipé peut raccourcir la durée d’un prêt attractif ; le revenu futur dépend alors du délai de placement, du nouveau taux, des frais et du risque accepté.", guide: '/posts/credit-prive-emprunteurs-refinancement-revenus/' },
      { sigle: 'FSB', nom: 'Financial Stability Board', def: "Conseil de stabilité financière, qui coordonne au niveau international la surveillance des risques systémiques." },
      { sigle: 'PCDR', nom: 'Private Credit Default Rate', def: "Mesure Fitch des défauts d’émetteurs américains et canadiens de son univers de CLO middle market hors prêts largement syndiqués et de prêts directs suivis en privé. Sur douze mois glissants, les émetteurs uniques classés RD ou D sont divisés par la moyenne des effectifs en début et fin de période, sans pondération par la dette. Un émetteur ayant plusieurs défauts compte une seule fois dans cette fenêtre. Les événements comprennent les défauts de paiement et échanges en détresse répondant aux critères Fitch. L’exercice d’une option PIK prévue dès l’origine ne constitue pas un défaut." },
      { sigle: 'PMR', nom: 'Privately Monitored Rating', def: "Composante de l'univers Fitch portant sur les plus gros emprunteurs sous LBO notés en privé. Son taux de défaut est structurellement plus élevé que l'indice large PCDR." },
      { sigle: 'LME', nom: 'Liability Management Exercise', def: "Gestion de passif hors tribunal (échange de dette, extension de maturité, rachat sous le pair) qui permet d'éviter ou de repousser un défaut formel. Devenue le mode dominant de traitement de la détresse : en 2025-2026, ces restructurations forment l'essentiel de l'activité de défaut, masquant un stress que le taux de défaut classique sous-estime.", guide: '/guides/lire-les-clo-et-prets-a-effet-de-levier/' },
      { sigle: 'Cash trap', nom: 'Mise en réserve contractuelle des recettes', def: 'Mécanisme qui affecte des recettes à un compte dédié lorsqu’un événement défini par un financement survient. La cascade de paiements détermine les dépenses prioritaires, puis les sommes retenues. Les conditions de libération, les restrictions de tirage et le passage éventuel à un remboursement anticipé dépendent du contrat. Les modalités du mécanisme et son application effective s’examinent dans l’accord et ses documents d’exécution.', guide: '/posts/dette-ia-tresorerie-clauses-contrats/' },
      { sigle: 'Cash sweep', nom: 'Affectation accélérée de trésorerie', def: "Clause contractuelle qui dirige tout ou partie d'un excédent de trésorerie ou de recettes défini vers un remboursement anticipé de la dette. Elle réduit plus vite l'encours lorsque les conditions prévues sont réunies, sans signifier que toutes les recettes reviennent au créancier : le périmètre, les seuils et le taux d'affectation dépendent du contrat.", guide: '/posts/les-banquiers-du-baril-3-tchad-glencore-dette-petrole/' },
      { sigle: 'LBO', nom: 'Leveraged Buyout', def: "Rachat d'entreprise financé majoritairement par de la dette, remboursée par les flux de trésorerie de la cible." },
      { sigle: 'CLO', nom: 'Collateralized Loan Obligation', def: "Véhicule de titrisation adossé à un portefeuille de prêts aux entreprises. Il finance ces prêts en émettant des titres de rangs différents. Les flux sont affectés selon une cascade contractuelle : les tranches seniors sont servies avant les tranches subordonnées, tandis que les pertes touchent d’abord la tranche résiduelle. La protection d’un titre dépend du rang, du portefeuille et des clauses, au-delà de sa note.", guide: '/guides/lire-les-clo-et-prets-a-effet-de-levier/' },
      { sigle: 'CFO', nom: 'Collateralised Fund Obligation', def: "Véhicule qui finance des parts de fonds, détenues directement ou indirectement, en émettant de la dette et des capitaux propres. Les distributions alimentent les paiements selon un ordre contractuel. La subordination répartit les pertes ; les réserves et facilités de liquidité répondent au décalage des flux. Ici, CFO désigne le montage financier, et non le directeur financier d’une entreprise.", guide: '/posts/private-equity-cfo-obligations-assureurs/' },
      { sigle: 'Prêt à effet de levier', nom: 'Leveraged loan', def: "Prêt bancaire syndiqué consenti à une entreprise déjà endettée, sous la catégorie investissement, à taux variable indexé sur le SOFR. Sert à financer rachats (LBO), acquisitions et refinancements. Senior et garanti, mais de plus en plus dépourvu de clauses de protection (cov-lite).", guide: '/guides/lire-les-clo-et-prets-a-effet-de-levier/' },
      { sigle: 'Cov-lite', nom: 'Covenant-lite', def: "Prêt émis avec peu ou pas de clauses de sauvegarde (covenants) obligeant l'emprunteur à respecter des ratios financiers. Devenu la norme du marché des prêts à effet de levier, il retarde le constat de défaut mais réduit le recouvrement des créanciers.", guide: '/guides/lire-les-clo-et-prets-a-effet-de-levier/' },
      { sigle: 'Tranche', nom: 'Tranche de titrisation', def: "Groupe de titres partageant un rang de paiement dans un financement structuré. Les tranches senior passent avant les tranches subordonnées, sous réserve des autres créances prioritaires du contrat. La position résiduelle absorbe les premières pertes et reçoit le solde disponible. Le rang senior ne garantit aucune note précise ni aucun rendement.", guide: '/guides/lire-les-clo-et-prets-a-effet-de-levier/' },
      { sigle: 'PML', nom: 'Probable Maximum Loss', def: "Perte maximale probable : estimation de la plus grande perte qu'un événement grave mais jugé plausible pourrait causer selon un scénario, un périmètre et un modèle donnés. Elle peut servir à dimensionner un plafond d'assurance industrielle. Elle ne correspond ni à la valeur totale de l'actif, ni à la pire perte physiquement imaginable, et dépend fortement des hypothèses de corrélation et de compartimentage.", guide: '/posts/data-center-meta-trop-gros-assurance-sopaipilla/' },
      { sigle: 'Titrisation', nom: 'Securitization', def: "Technique consistant à regrouper des créances (prêts, obligations) dans un véhicule dédié qui émet des titres adossés à ces actifs, répartis en tranches de risque. Au cœur des CLO comme des CDO subprime, pour le meilleur et pour le pire.", guide: '/guides/lire-les-clo-et-prets-a-effet-de-levier/' },
      { sigle: 'Escrow', nom: 'Compte de provision hypothécaire', def: "Aux États-Unis, compte géré par le servicer d'un prêt immobilier pour prélever chaque mois une provision destinée notamment à l'assurance habitation et aux impôts fonciers. La mensualité totale peut donc monter quand la prime d'assurance est révisée, même si le taux et le capital du prêt restent inchangés.", guide: '/posts/facture-assurance-risque-credit-immobilier-americain/' },
      { sigle: 'ABS', nom: 'Asset-Backed Security', def: 'Titre dont les paiements dépendent principalement des flux d’un panier de créances : prêts immobiliers, prêts automobiles, crédit à la consommation ou autres créances selon la structure. Une titrisation finance ce panier par des titres dont les tranches ont des priorités de paiement et d’absorption des pertes différentes. Le transfert du risque dépend du montage et des tranches conservées ou cédées ; conserver un ABS et le remettre en garantie ne suffit pas à transférer ce risque à un investisseur externe.', guide: '/posts/bce-garanties-banques-credit-novembre-2026/' },
      { sigle: 'ABF', nom: 'Asset-Based Finance', def: "Finance adossée aux actifs : financement de portefeuilles de créances (conso, équipement, redevances) via la titrisation, aussi appelée specialty finance ou crédit privé structuré. Compartiment en forte croissance du crédit privé, où des gérants comme Apollo ou KKR originent, structurent et détiennent la dette, souvent adossée aux primes de rentes des assureurs qu'ils contrôlent." },
      { sigle: "Financement d'entrepôt", nom: 'Warehouse financing', def: "Ligne ou structure temporaire qui finance un stock de prêts ou de créances avant leur vente ou leur titrisation. Si la sortie tarde, la durée et le coût de portage augmentent ; une baisse du collatéral peut aussi imposer davantage de capital ou réduire le montant avancé." },
      {"sigle": "Rehaussement de crédit", "nom": "Protection contractuelle d’une créance", "def": "Protection d’une créance par des ressources ou des engagements qui absorbent des pertes avant son porteur : subordination, surdimensionnement, réserve ou garantie, selon le montage. Sa portée dépend du montant disponible, de la priorité des paiements et des conditions contractuelles. La notation du titre tient ensuite compte du portefeuille et de l’ensemble de la structure.", "guide": "/posts/credit-prive-porte-assureurs-rated-feeders/"},
      { sigle: 'Surdimensionnement', nom: 'Overcollateralization', def: "Excédent de la valeur du pool de créances sur le montant des titres émis : le collatéral vaut plus que la dette qu'il garantit, et cet écart absorbe les premières pertes avant les tranches. Forme clé de rehaussement de crédit, il se réduit à mesure que les défauts s'accumulent." },
      { sigle: 'Excess spread', nom: 'Excess spread', def: "Écart entre les intérêts encaissés sur les créances du pool et les intérêts versés aux porteurs de titres. Cet excédent absorbe les pertes courantes et alimente le compte de réserve. Premier coussin consommé en cas de dégradation, il s'amincit quand le coût de financement monte." },
      {"sigle": "SRT", "nom": "Significant Risk Transfer", "def": "Opération de titrisation transférant à des tiers une part significative du risque de crédit d’un portefeuille. Elle peut céder les actifs ou, sous forme synthétique, conserver les prêts au bilan et transférer seulement le risque. Les structures synthétiques peuvent être financées ou non financées. L’allégement de capital reste soumis aux exigences prudentielles et à un transfert effectif du risque.", "guide": "/posts/assurance-prets-ia-banques-reassureurs/"},
      { sigle: 'CLN', nom: 'Credit-linked note', def: "Titre indexé sur le risque de crédit d'un portefeuille : l'investisseur verse un capital d'avance et l'encaisse à l'échéance, diminué des pertes du portefeuille de référence. Instrument privilégié des transferts synthétiques de risque (SRT), reconnu éligible au capital réglementaire par la Fed en 2023, ce qui a ouvert le marché américain." },
      { sigle: 'FHLB', nom: 'Federal Home Loan Bank', def: "Réseau de onze banques publiques américaines (GSE) créé en 1932 pour financer le logement. Elles prêtent à leurs membres (banques, assureurs, coopératives) des avances garanties, à taux bas grâce à la garantie implicite de l'État. Devenu un guichet de liquidité de gros discret, très utilisé par les assureurs, et critiqué pour son éloignement de sa mission de logement." },
      { sigle: 'GSE', nom: 'Government-Sponsored Enterprise', def: "Entreprise privée à charte publique bénéficiant d'une garantie implicite de l'État fédéral, qui abaisse son coût de financement. Fannie Mae, Freddie Mac et le système FHLB en sont les principaux exemples. La garantie n'est pas votée mais anticipée par le marché, ce qui transfère un risque au contribuable sans ligne budgétaire correspondante." },
      { sigle: 'Conservatorship', nom: 'Tutelle fédérale', def: "Régime de gestion sous contrôle public institué par la loi HERA de 2008. La FHFA exerce les pouvoirs de la direction, du conseil et des actionnaires de Fannie Mae et Freddie Mac depuis le 6 septembre 2008, tout en laissant les deux entreprises fonctionner comme des sociétés commerciales. Présentée à l'origine comme transitoire, la tutelle dure depuis dix-huit ans.", guide: '/posts/privatisation-fannie-freddie-garantie-non-ecrite/' },
      { sigle: 'SPSPA', nom: 'Senior Preferred Stock Purchase Agreement', def: "Accord signé le 7 septembre 2008 entre le Trésor américain et chacune des deux GSE. Le Trésor s'engage à combler leur situation nette négative en échange d'actions préférentielles de rang senior et de bons de souscription sur 79,9 % du capital ordinaire. Il ne garantit pas les MBS émis : il garantit la solvabilité de l'émetteur, ce qui n'est pas le même engagement juridique.", guide: '/posts/privatisation-fannie-freddie-garantie-non-ecrite/' },
      { sigle: 'Net worth sweep', nom: 'Prélèvement de la valeur nette', def: "Troisième amendement aux SPSPA, signé le 17 août 2012 : le dividende dû au Trésor cesse d'être un taux fixe sur la préférence de liquidation et devient la totalité de la valeur nette excédant une réserve. Il a mis fin à l'emprunt circulaire des GSE mais les a empêchées d'accumuler du capital jusqu'aux lettres d'accord de 2017, 2019 et 2021.", guide: '/posts/privatisation-fannie-freddie-garantie-non-ecrite/' },
      { sigle: 'ERCF', nom: 'Enterprise Regulatory Capital Framework', def: "Cadre prudentiel de la FHFA finalisé en décembre 2020 pour Fannie Mae et Freddie Mac, calqué sur la logique bancaire : exigences pondérées par le risque, ratio de levier et coussins. Il n'est pas contraignant tant que dure la tutelle, mais il définit le seuil de capital à atteindre avant toute sortie.", guide: '/posts/privatisation-fannie-freddie-garantie-non-ecrite/' },
      { sigle: 'MBS d\'agence', nom: 'Agency mortgage-backed security', def: "Titre adossé à des prêts immobiliers américains et garanti par Fannie Mae, Freddie Mac ou Ginnie Mae. Encours d'environ 9 500 milliards de dollars fin 2025. Seuls les titres Ginnie Mae bénéficient d'une garantie fédérale explicite ; les deux autres reposent sur une garantie implicite que le droit dément et que les prix intègrent.", guide: '/posts/privatisation-fannie-freddie-garantie-non-ecrite/' },
      { sigle: 'Ginnie Mae', nom: 'Government National Mortgage Association', def: "Agence fédérale rattachée au département du Logement, seule à apporter une garantie explicite et de pleine foi des États-Unis sur les MBS qu'elle assure. Elle sert de point de comparaison naturel pour mesurer ce que vaut la garantie implicite de Fannie Mae et Freddie Mac." },
      { sigle: 'G-fee', nom: 'Commission de garantie', def: "Prix facturé par une GSE pour garantir un prêt titrisé, exprimé en points de base annuels. Moyenne de 65,2 pb en 2024 sur l'unifamilial selon la FHFA. Le CBO estime que les GSE la facturent 6 à 10 pb sous son prix de marché, écart qui constitue la subvention publique mesurable du dispositif.", guide: '/posts/privatisation-fannie-freddie-garantie-non-ecrite/' },
      { sigle: 'Super-lien', nom: 'Super-lien FHLB', def: "Priorité légale, instaurée par le Competitive Equality Banking Act de 1987, qui place les créances des Federal Home Loan Banks sur le collatéral d'un membre en faillite avant tous les autres créanciers, y compris la FDIC. Combinée au surdimensionnement du collatéral, elle rend les pertes des FHLB quasi nulles et reporte le coût des faillites bancaires sur le fonds de garantie des dépôts." },
      { sigle: 'HTM', nom: 'Held-to-maturity', def: "Catégorie comptable des titres qu'une banque déclare vouloir conserver jusqu'à l'échéance : ils sont inscrits au coût amorti, sans être réévalués au prix de marché. Les moins-values latentes n'y apparaissent nulle part, tant que les titres ne sont pas vendus. Commode en période de hausse des taux, l'artifice a masqué les pertes de SVB jusqu'à la ruée qui a forcé leur vente." },
      { sigle: 'AFS', nom: 'Available-for-sale', def: "Catégorie comptable des titres disponibles à la vente : ils sont réévalués au prix de marché, les moins-values latentes passant par les capitaux propres (AOCI) sans affecter le résultat. Plus transparente que le HTM, mais neutralisée pour la plupart des banques par le filtre AOCI qui exclut ces pertes du capital réglementaire." },
      { sigle: 'BaaS', nom: 'Banking-as-a-Service', def: "Modèle dans lequel une entreprise non bancaire distribue une interface et des services financiers en s'appuyant sur une banque agréée, parfois par l'intermédiaire d'un prestataire technique. La banque reste responsable de ses obligations réglementaires ; la circulation et l'attribution des fonds peuvent dépendre de registres tenus par plusieurs acteurs." },
      { sigle: 'Compte FBO', nom: 'For-Benefit-Of account', def: "Compte de dépôt ouvert par un dépositaire « pour le bénéfice de » clients finaux. Les fonds de plusieurs bénéficiaires peuvent y être regroupés ; des registres détaillés doivent alors permettre d'identifier chaque propriétaire et son solde. La qualité et l'accès à ces écritures sont essentiels lors d'une défaillance d'un intermédiaire." },
      { sigle: 'Assurance pass-through', nom: 'Pass-through deposit insurance', def: "Mécanisme permettant à la garantie des dépôts de traiter les bénéficiaires d'un compte groupé comme s'ils détenaient directement leurs fonds auprès de la banque assurée, sous réserve que la relation de garde et leurs droits soient établis par les registres. Il intervient si la banque fait faillite, pas pour couvrir la faillite, la fraude ou le vol chez un intermédiaire non bancaire." },
      { sigle: 'CRE', nom: 'Commercial Real Estate', def: "Immobilier commercial : bureaux, commerces, entrepôts, logements collectifs de rapport, hôtels. Financé par de la dette à échéance courte qu'il faut refinancer régulièrement. Aux États-Unis, un poste de risque concentré dans les banques régionales et frappé par le télétravail sur le segment des bureaux." },
      { sigle: 'CMBS', nom: 'Commercial Mortgage-Backed Securities', def: "Titres adossés à un panier de prêts immobiliers commerciaux, cousins des RMBS résidentiels. Leur taux de défaut, en particulier sur les bureaux, et leur passage en « special servicing » (gestion des créances en difficulté) sont des baromètres suivis du stress de l'immobilier commercial." },
      { sigle: 'Extend and pretend', nom: 'Extension et déni', def: "Pratique consistant, pour un prêteur, à prolonger l'échéance d'un prêt en difficulté plutôt qu'à constater la perte. Répandue dans l'immobilier commercial et le crédit à effet de levier, elle gagne du temps et lisse les pertes, mais masque le stress réel et retarde le nettoyage.", guide: '/guides/lire-la-solidite-d-une-banque/' },
      { sigle: 'Mur de maturités', nom: 'Maturity wall', def: "Concentration, sur une période courte, d'un grand volume de dette arrivant à échéance et devant être refinancée. Dangereux quand ce refinancement se fait à des taux bien plus élevés qu'à l'origine, comme pour l'immobilier commercial américain en 2026-2027." },
      { sigle: 'CDO', nom: 'Collateralized Debt Obligation', def: "Ancêtre et cousin du CLO, mais adossé à des crédits hypothécaires, souvent subprime, dans les années 2000. Son effondrement en 2008, aggravé par des tranches re-titrisées et corrélées, en a fait un symbole de la crise. Le CLO, adossé à des prêts d'entreprise diversifiés, a mieux résisté.", guide: '/guides/lire-les-clo-et-prets-a-effet-de-levier/' },
      { sigle: 'SPV', nom: 'Special Purpose Vehicle', def: "Société créée pour une opération ou un objectif déterminé, qui peut détenir des actifs, emprunter ou conclure des contrats de location. Son existence organise les droits et obligations ; le traitement dans les comptes dépend aussi des règles applicables, du contrôle et des engagements conservés." },
      { sigle: 'VRG', nom: 'Valeur résiduelle garantie', def: "Protection contractuelle fondée sur une valeur minimale convenue pour un actif ou un bail. Le garant, qui peut être le locataire ou un tiers, couvre un écart défini après application des conditions et des récupérations prévues. Le bénéficiaire, le déclencheur, le plafond et les possibilités de sortie dépendent du contrat. La garantie ne suffit pas, à elle seule, à déterminer le traitement comptable du financement.", guide: '/posts/openai-note-credit-garantie-nvidia-ipo/' },
      { sigle: 'Rate base', nom: "Base d'actifs régulée", def: "Valeur des actifs d'une utility sur laquelle le régulateur l'autorise à percevoir un rendement. Lorsqu'une ligne, une sous-station ou une centrale entre dans cette base, son amortissement et le rendement autorisé sont récupérés dans les tarifs. Le traitement d'un ouvrage construit pour une charge qui ne vient pas détermine donc si le coût reste au client, aux actionnaires ou aux autres abonnés." },
      { sigle: 'Actif échoué', nom: 'Stranded asset', def: "Actif construit ou financé dont l'usage ou les revenus deviennent insuffisants avant le remboursement complet. Pour un data center abandonné, il peut s'agir d'une ligne ou d'une sous-station difficile à réaffecter. L'actif ne disparaît pas : le contrat et la décision du régulateur déterminent qui absorbe le coût non récupéré." },
      { sigle: 'Take-or-pay', nom: 'Engagement minimal de paiement', def: "Clause prévoyant le paiement d’une quantité ou d’une capacité minimale réservée, même lorsque le client l’utilise moins. Le minimum, les exceptions et les conditions de service dépendent du contrat. Elle réduit l’exposition du fournisseur au volume consommé, en laissant subsister le risque de défaut du client et les obligations d’exécution." },
      { sigle: 'Neocloud', nom: 'Neocloud (GPU cloud)', def: "Opérateur de cloud spécialisé dans la location de puissance de calcul GPU pour l'IA, comme CoreWeave. Finance l'achat de puces Nvidia par de la dette adossée au matériel et à des contrats clients, en pariant sur une valeur résiduelle et un taux d'utilisation élevés." },
      { sigle: 'DDTL', nom: 'Delayed draw term loan', def: "Prêt à terme dont les fonds peuvent être tirés ultérieurement, en une ou plusieurs fois pendant une période prévue, sous les conditions du contrat. Le plafond engagé et la somme effectivement empruntée sont distincts. Le calendrier de tirage, les frais, la maturité et les sûretés dépendent de chaque opération.", guide: '/posts/gpu-collateral-ce-que-le-preteur-recupere/' },
      { sigle: 'Loan-to-cost', nom: 'Avance rapportée au coût', def: "Part du coût de construction ou d'acquisition d'un actif financée par la dette, à distinguer du loan-to-value qui rapporte la dette à une valeur de marché. Sur les facilités adossées à de l'infrastructure de calcul, l'avance atteint 90 % du coût en phase d'installation, ce qui laisse une marge d'erreur étroite si la valeur de revente s'écarte du coût.", guide: '/posts/gpu-collateral-ce-que-le-preteur-recupere/' },
      { sigle: 'Valeur résiduelle', nom: 'Residual value', def: "Valeur estimée d'un actif à la fin d'un financement ou d'une location. Dans un leasing automobile, elle sert à calculer la part de décote comprise dans les loyers : à prix d'achat identique, une valeur résiduelle plus faible augmente cette composante. Elle reste une estimation distincte du prix de rachat contractuel et du prix réellement obtenu à la revente.", guide: '/posts/leasing-auto-prix-revente-mensualite/' },
      { sigle: 'UCC Article 9', nom: 'Uniform Commercial Code, article 9', def: "Droit américain des sûretés sur biens meubles. Il régit la constitution, l'opposabilité et la réalisation d'un gage : les sections 9-609 et 9-610 autorisent le créancier à reprendre et céder le bien après défaut, la section 9-626 lui impose une cession commercialement raisonnable, exigence qui devient contentieuse quand le bien n'a pas de marché secondaire liquide.", guide: '/posts/gpu-collateral-ce-que-le-preteur-recupere/' },
      {"sigle": "EBITDA", "nom": "Earnings Before Interest, Taxes, Depreciation and Amortization", "def": "Résultat avant intérêts, impôts, dépréciations et amortissements. Un EBITDA ajusté ajoute ou retranche d’autres éléments dont la définition doit être vérifiée. Cet indicateur ne mesure pas la trésorerie disponible ni les dépenses d’investissement.", "guide": "/posts/paramount-warner-ellison-trump-fcc-medias/"},
      { sigle: 'DCT', nom: 'Dépositaire central de titres (CSD)', def: "Infrastructure où les titres financiers sont inscrits, conservés et livrés contre paiement. Registre de dernier niveau du marché : quand une obligation change de main, c'est dans les livres du DCT que la propriété bascule. Euroclear Bank et Clearstream en sont les exemples européens les plus connus." },
      { sigle: 'ICSD', nom: 'Dépositaire central international', def: "DCT spécialisé dans les titres internationaux, eurobonds en tête, et le règlement transfrontière. Deux acteurs dominent : Euroclear (Bruxelles, créé en 1968) et Clearstream (Luxembourg, ex-Cedel, 1970). Points de passage obligés du marché obligataire mondial, et à ce titre infrastructures systémiques." },
      { sigle: 'Compte omnibus', nom: 'Omnibus account', def: "Compte sur lequel un intermédiaire regroupe les titres de tous ses clients, sans que l'échelon supérieur de la chaîne de conservation ne voie les bénéficiaires finaux. Réduit massivement les coûts de conservation et permet le netting, au prix d'une opacité structurelle : le dépositaire central ignore, par construction, qui possède réellement quoi." },
      { sigle: 'CSDR', nom: 'Central Securities Depositories Regulation', def: "Règlement (UE) 909/2014 encadrant les dépositaires centraux de titres européens : agrément, exigences prudentielles, discipline de règlement. C'est le socle réglementaire d'Euroclear et de Clearstream, complété par la supervision des banques centrales nationales." },
    ],
  },
  {
    titre: 'Crypto & stablecoins',
    accent: 'var(--color-amber)',
    entries: [
      {"sigle": "RLDC", "nom": "Revenus de Circle après coûts de distribution", "def": "Mesure intermédiaire définie par Circle : revenus de réserve et autres revenus, diminués des coûts de distribution, de transaction et des autres coûts associés. Elle est calculée avant les charges opérationnelles, sur le périmètre publié pour la période. Le résultat opérationnel et le bénéfice net intègrent des postes supplémentaires.", "guide": "/posts/stablecoins-remuneration-reserves-occ-circle-coinbase/"},
      {"sigle": "Revenu de réserve", "nom": "Produits des actifs couvrant un stablecoin", "def": "Flux d’intérêts et de dividendes produits par les actifs adossant les stablecoins, selon le périmètre comptable de l’émetteur. Ce revenu est distinct du principal conservé en réserve et de la récompense éventuellement versée au détenteur. Sa répartition dépend des coûts, des contrats de distribution et des exigences applicables aux réserves.", "guide": "/posts/stablecoins-remuneration-reserves-occ-circle-coinbase/"},
      { sigle: 'Prix de revient fiscal', nom: 'Coût retenu pour le calcul du gain imposable', def: 'Montant attribué fiscalement à un actif ou à un portefeuille et déduit, selon le régime applicable, du prix de cession pour calculer un gain ou une perte. Son suivi tient compte des acquisitions, des cessions et des ajustements prévus. Le coût individuel, la moyenne pondérée et la fraction d’un coût global correspondent à des méthodes dont le champ doit être précisé.', guide: '/posts/stablecoins-fiscalite-calcul-plus-values/' },
      { sigle: 'Imputation des moins-values', nom: 'Compensation fiscale des pertes réalisées', def: 'Utilisation d’une moins-value réalisée pour réduire des plus-values entrant dans le périmètre admis par un régime fiscal. Les règles fixent les gains concernés et la période d’utilisation. Pour les crypto-actifs du patrimoine privé en France, la doctrine actuelle limite cette compensation aux gains de même nature de la même année et exclut le report sur les années suivantes.', guide: '/posts/stablecoins-fiscalite-calcul-plus-values/' },
      { sigle: 'Inclusion forcée', nom: 'Soumission à un rollup depuis sa chaîne de base', def: 'Mécanisme permettant de soumettre une opération à un rollup depuis la chaîne de base. Son effet dépend du protocole : mettre une demande dans une file ne garantit pas que les acteurs chargés de publier et de valider les états continueront à la traiter. La possibilité d’un retrait exige donc une lecture de toute la procédure.', guide: '/posts/blast-abstract-blockchain-fermeture-economie/' },
      { sigle: 'Proposeur de rollup', nom: 'Acteur chargé de publier les engagements d’état', def: 'Acteur qui soumet à la chaîne de base les engagements représentant un état du rollup. Selon le protocole, cette fonction peut être ouverte ou réservée à des acteurs autorisés. Une demande reçue par le séquenceur doit encore franchir les étapes de publication et de validation nécessaires à son règlement.', guide: '/posts/blast-abstract-blockchain-fermeture-economie/' },
      { sigle: 'Cryptographie postquantique', nom: 'Cryptographie résistante aux attaques quantiques connues', def: 'Constructions cryptographiques exécutées sur des ordinateurs classiques et conçues pour résister aux attaques quantiques connues. Les signatures servent à vérifier l’origine et l’intégrité des messages ; les mécanismes d’encapsulation de clés établissent des secrets partagés. Leur déploiement concerne les protocoles, logiciels et équipements qui les utilisent. Bitcoin constitue un cas particulier, avec des règles de protocole et des sorties existantes à faire migrer.', guide: '/posts/bitcoin-quantique-prix-changement-cles/' },
      { sigle: 'Poids de transaction', nom: 'Transaction weight de Bitcoin', def: 'Mesure SegWit de la place occupée par une transaction : quatre unités par octet de la partie de base et une par octet du témoin. La taille virtuelle est le poids divisé par quatre, arrondi à l’entier supérieur. Le poids ne fixe pas le montant des frais, qui dépend aussi du tarif offert pour l’espace dans les blocs.', guide: '/posts/bitcoin-quantique-prix-changement-cles/' },
      { sigle: 'BTC', nom: 'Bitcoin', def: "Première cryptomonnaie, décentralisée, à offre plafonnée à 21 millions d'unités. Distincte de l'écosystème DeFi par sa conception." },
      { sigle: 'ETH', nom: 'Ether', def: "Cryptomonnaie native de la blockchain Ethereum, qui sert à payer les transactions et fait tourner les contrats intelligents." },
      { sigle: 'On-chain', nom: 'Donnée on-chain', def: "Données inscrites publiquement sur une blockchain : transactions, soldes, dates. Registre permanent et en temps réel, lisible par tous, mais qui exige des heuristiques d'étiquetage pour passer de l'adresse à l'acteur.", guide: '/guides/lire-la-donnee-on-chain/' },
      { sigle: 'UTXO', nom: 'Unspent Transaction Output', def: "Sortie de transaction non dépensée : modèle comptable de Bitcoin où un solde est la somme de fragments reçus et non encore redépensés. Permet de dater chaque pièce à son dernier mouvement. Ethereum utilise un modèle de comptes.", guide: '/guides/lire-la-donnee-on-chain/' },
      { sigle: 'Adresses actives', nom: 'Active addresses', def: "Nombre d'adresses ayant émis ou reçu une transaction sur une période. Approche l'usage d'un réseau, sans être un compteur d'utilisateurs : une personne peut détenir des centaines d'adresses, une plateforme en regroupe des millions.", guide: '/guides/lire-la-donnee-on-chain/' },
      { sigle: 'Capitalisation réalisée', nom: 'Realized cap', def: "Valorisation de chaque pièce au prix de son dernier mouvement on-chain, et non au prix du jour. Divisée par l'offre, elle donne le prix réalisé, lu comme le coût de revient moyen des détenteurs.", guide: '/guides/lire-la-donnee-on-chain/' },
      { sigle: 'MVRV', nom: 'Market Value to Realized Value', def: "Rapport entre la capitalisation de marché et la capitalisation réalisée. Mesure le profit ou la perte latente moyenne des détenteurs : au-dessus de 3,5, euphorie historique ; sous 1, capitulation. Introduit par Mahmudov et Puell en 2018.", guide: '/guides/lire-la-donnee-on-chain/' },
      { sigle: 'SOPR', nom: 'Spent Output Profit Ratio', def: "Indique si les pièces déplacées un jour donné le sont en gain (au-dessus de 1) ou en perte (en dessous). La version ajustée ignore les pièces dépensées en moins d'une heure. Thermomètre du sentiment des vendeurs.", guide: '/guides/lire-la-donnee-on-chain/' },
      { sigle: 'NVT', nom: 'Network Value to Transactions', def: "Capitalisation rapportée au volume de transfert on-chain en dollars, à la manière d'un multiple de valorisation pour une blockchain. À comparer à l'historique du même réseau, jamais d'un actif à l'autre.", guide: '/guides/lire-la-donnee-on-chain/' },
      { sigle: 'Exchange reserve', nom: "Réserve d'exchange", def: "Stock de cryptoactifs détenu sur les adresses des plateformes d'échange. Sa baisse traduit historiquement une mise en auto-conservation, signal devenu ambigu depuis que la conservation d'ETF est classée dans les mêmes adresses.", guide: '/guides/lire-la-donnee-on-chain/' },
      { sigle: 'Offre illiquide', nom: 'Illiquid supply', def: "Part de l'offre détenue dans des portefeuilles qui dépensent peu ou pas, proche de 70 % du bitcoin en circulation début 2026. Indicateur de conviction de détention longue, à croiser avec les réserves d'exchange.", guide: '/guides/lire-la-donnee-on-chain/' },
      { sigle: 'DAT', nom: 'Digital Asset Treasury', def: "Société à trésorerie numérique, dont le bilan est majoritairement constitué de cryptoactifs financés par émission de titres. Strategy (ex-MicroStrategy) en est l'archétype ; le modèle dépend de la prime sur l'actif net." },
      { sigle: 'mNAV', nom: 'Market net asset value', def: "Rapport entre la capitalisation d'une société à trésorerie numérique et la valeur de marché de ses cryptoactifs. Au-dessus de 1, émettre des actions est relutif ; sous 1, le financement par actions devient dilutif et le modèle se grippe." },
      { sigle: 'BTC Yield', nom: 'Rendement en bitcoin', def: "Métrique propre à Strategy : variation du nombre de bitcoins par action diluée sur une période. Mesure la relution de la stratégie d'accumulation, sans être un rendement au sens classique." },
      { sigle: 'CCIP', nom: 'Cross-Chain Interoperability Protocol', def: 'Protocole de communication entre blockchains de Chainlink. Il transporte des messages dont les attestations sont vérifiées à destination ; les contrats de tokens réalisent ensuite les opérations prévues, comme la création ou la libération des unités. Les contrôles, la finalité et les droits sur l’actif dépendent de la configuration et du montage juridique.', guide: '/posts/ccip-2-0-actifs-regles-crypto-finance/' },
      { sigle: 'Ethereum', nom: 'Couche de règlement programmable', def: "Blockchain publique programmable qui exécute des contrats intelligents et sert de couche de règlement pour ETH, stablecoins, rollups, DeFi et actifs tokenisés.", guide: '/posts/ethereum-tradfi-infrastructure-finance/' },
      { sigle: 'EVM', nom: 'Ethereum Virtual Machine', def: "Machine virtuelle d'Ethereum qui exécute le code des smart contracts. Son importance vient de son effet standard : outils, wallets, audits et applications peuvent se réutiliser sur de nombreux réseaux compatibles.", guide: '/posts/ethereum-tradfi-infrastructure-finance/' },
      { sigle: 'Smart contract', nom: 'Contrat intelligent', def: "Programme déployé sur une blockchain, capable de détenir des actifs et d'exécuter des règles de transfert ou de calcul. Utile pour automatiser le règlement, mais exposé au risque de bug, d'oracle et de gouvernance.", guide: '/posts/ethereum-tradfi-infrastructure-finance/' },
      { sigle: 'Tokenisation des actifs', nom: 'Asset tokenisation', def: "Représentation numérique d’un actif ou d’un droit sur un registre programmable. Le token peut représenter le titre lui-même, un certificat émis par un tiers ou un autre droit contractuel. La technologie facilite certains transferts et règlements ; les droits, les garanties et la liquidité dépendent de l’instrument et de son organisation juridique.", guide: '/posts/actions-tokenisees-xstocks-vaults-chaine-credit/' },
      { sigle: 'Rollup', nom: 'Couche 2 ancrée sur Ethereum', def: "Réseau qui exécute des transactions hors de la L1 puis publie vers Ethereum les données, preuves ou engagements nécessaires à la vérification. Réduit les coûts mais ajoute des risques de séquenceur, de preuve et de mise à jour.", guide: '/posts/ethereum-tradfi-infrastructure-finance/' },
      { sigle: 'L2', nom: 'Layer 2', def: "Couche d'exécution construite au-dessus d'Ethereum. Elle sert à augmenter le débit et réduire les frais, pendant que la L1 conserve le rôle de règlement et de disponibilité de données.", guide: '/posts/ethereum-tradfi-infrastructure-finance/' },
      { sigle: 'Blob', nom: 'Donnée temporaire pour rollups', def: "Paquet de données introduit par EIP-4844. Les blobs rendent les données des rollups moins coûteuses que le calldata classique, car elles servent à la disponibilité sans être conservées indéfiniment par l'exécution.", guide: '/posts/ethereum-tradfi-infrastructure-finance/' },
      { sigle: 'EIP-4844', nom: 'Proto-danksharding', def: "Amélioration activée avec Dencun qui ajoute les transactions à blobs. Elle donne aux rollups un couloir de données moins cher et prépare l'architecture de sharding de données.", guide: '/posts/ethereum-tradfi-infrastructure-finance/' },
      { sigle: 'Data availability', nom: 'Disponibilité de données', def: "Garantie que les données nécessaires pour vérifier ou reconstruire l'état d'un rollup sont accessibles. Sans disponibilité de données, une preuve ou un engagement peut devenir impossible à contester utilement.", guide: '/posts/ethereum-tradfi-infrastructure-finance/' },
      { sigle: 'Séquenceur', nom: 'Rollup sequencer', def: "Acteur qui ordonne les transactions d'un rollup avant publication vers Ethereum. Un séquenceur centralisé améliore souvent l'expérience utilisateur, mais crée un point de contrôle et de censure potentiel.", guide: '/posts/ethereum-tradfi-infrastructure-finance/' },
      { sigle: 'Account abstraction', nom: 'Comptes programmables', def: "Famille de mécanismes qui donnent aux wallets des règles de validation plus souples : récupération, permissions, paiement du gas par un tiers, batch de transactions et politiques de signature.", guide: '/posts/ethereum-tradfi-infrastructure-finance/' },
      { sigle: 'PBS', nom: 'Proposer-builder separation', def: "Séparation entre l'acteur qui propose un bloc et celui qui le construit. Vise à gérer la spécialisation du marché des blocs et à limiter certains risques de MEV et de censure.", guide: '/posts/ethereum-tradfi-infrastructure-finance/' },
      { sigle: 'MEV', nom: 'Maximal Extractable Value', def: "Valeur extractible par le choix, l'ordre ou l'inclusion des transactions dans un bloc. Transforme la construction des blocs en microstructure de marché et peut créer front-running, sandwich attacks ou priorités opaques.", guide: '/posts/ethereum-tradfi-infrastructure-finance/' },
      { sigle: 'Stablecoin', nom: 'Jeton à valeur de référence', def: "Cryptoactif conçu pour conserver une valeur stable par rapport à une référence, souvent une monnaie. La stabilité visée dépend de son mécanisme, de ses réserves éventuelles et des droits de remboursement. Un cours au pair et un remboursement accessible à tout détenteur ne sont pas garantis par le seul nom de stablecoin.", guide: '/guides/stablecoins-genius-act/' },
      { sigle: 'WLFI', nom: 'World Liberty Financial', def: "Plateforme crypto liée à la famille Trump, émettrice du stablecoin USD1 et du jeton de gouvernance WLFI. Une entité du président en détient une large part et capte une fraction majeure du produit des ventes de jetons." },
      { sigle: 'Memecoin', nom: 'Jeton mème', def: "Crypto-actif sans utilité sous-jacente claire, dont la valeur repose sur la notoriété, le sentiment social ou une figure publique. Le jeton à l'effigie de Donald Trump en est l'exemple le plus médiatisé." },
      { sigle: 'USDT', nom: 'Tether', def: "Stablecoin émis par Tether qui vise un dollar américain par jeton. Le remboursement direct auprès de Tether est soumis à des conditions d’éligibilité, de vérification et de montant. L’émetteur conserve des pouvoirs de gel, y compris sur des jetons détenus dans un portefeuille personnel.", guide: '/posts/petrole-iranien-usdt-tether-saisie/' },
      { sigle: 'USDC', nom: 'USD Coin', def: "Jeton de Circle visant un dollar par unité. Circle le présente comme coémis par Circle France dans l’EEE et Circle LLC hors EEE. Le remboursement direct dépend de l’entité et de ses conditions d’accès. La documentation de Circle prévoit des reports si les réserves ne peuvent pas être rééquilibrées entre les deux émetteurs.", guide: '/posts/usdc-reserves-suivre-jeton-mica/' },
      { sigle: 'DePIN', nom: 'Decentralized Physical Infrastructure Network', def: "Réseau qui rémunère en jetons des particuliers mettant à disposition une infrastructure physique, GPU, stockage, capteurs, sans opérateur central. Appliqué à l'IA, il agrège des cartes graphiques inutilisées pour louer du calcul moins cher que les hyperscalers, au prix d'une fiabilité et d'une offre dépendantes du cours du jeton." },
      { sigle: 'zkML', nom: 'Zero-Knowledge Machine Learning', def: "Usage des preuves à divulgation nulle de connaissance pour certifier qu'un modèle d'IA a bien produit un résultat donné, sans révéler ni le modèle ni les données. Piste pour vérifier une IA « boîte noire », encore bridée par un coût de preuve élevé." },
      { sigle: 'Agent autonome', nom: 'AI agent', def: "Programme d'intelligence artificielle capable de poursuivre un objectif, d'appeler des outils et d'enchaîner des actions sous une autorisation donnée. L'autonomie ne signifie pas nécessairement paiement ni absence totale de validation humaine ; le niveau de délégation doit être précisé." },
      { sigle: 'x402', nom: 'Protocole de paiement HTTP x402', def: "Protocole ouvert qui utilise la réponse HTTP 402 « Payment Required » pour négocier et prouver un paiement dans le cycle requête-réponse. Un client reçoit les conditions de paiement, règle via un réseau pris en charge puis rejoue sa requête avec la preuve, sans imposer de compte marchand ou de clé d'API propre à chaque service." },
      { sigle: 'Commerce agentique', nom: 'Agentic commerce', def: "Parcours commercial où un agent d'IA intervient dans la recherche, le classement, le panier ou le paiement au nom d'un utilisateur. Le terme couvre des degrés très différents, de la recommandation à l'achat autonome sous mandat ; il faut donc préciser la présence humaine, les limites et la preuve d'autorisation." },
      { sigle: 'Preuve d\'humanité', nom: 'Proof of personhood', def: 'Dispositif visant à établir qu’une preuve se rattache à une personne humaine distincte dans un système d’enrôlement donné. Les critères et le niveau d’assurance dépendent du dispositif. La preuve ne suffit pas à établir l’identité civile, l’honnêteté ou le droit d’engager un compte bancaire.', guide: '/posts/world-id-finance-preuve-humanite/' },
      { sigle: 'RLUSD', nom: 'Ripple USD', def: "Stablecoin dollar émis par Ripple, plus récent, adossé à des liquidités et bons du Trésor." },
      { sigle: 'TVL', nom: 'Total Value Locked', def: "Valeur totale verrouillée dans un protocole DeFi : somme des actifs déposés dans ses contrats, valorisée en dollars (référence : DefiLlama). Mesure d'adoption, mais sensible au prix des jetons et au double comptage.", guide: '/guides/lire-la-donnee-on-chain/' },
      { sigle: 'DAO', nom: 'Decentralized Autonomous Organization', def: "Organisation autonome décentralisée : structure gouvernée par des votes on-chain plutôt que par une hiérarchie classique." },
      { sigle: 'RWA', nom: 'Real World Assets', def: "Actifs du monde réel (obligations, immobilier) tokenisés sur une blockchain pour être échangés on-chain." },
      { sigle: 'Immobilier tokenisé', nom: 'Tokenized real estate', def: "Fractionnement d'un bien immobilier en jetons échangeables on-chain, chaque bien logé dans une société dédiée (souvent une LLC) dont les parts sont tokenisées, le loyer étant reversé en stablecoin. Sa faille propre : le jeton ne vaut que si le titre de propriété off-chain (acte, registre foncier, fiscalité) suit réellement, ce que la liquidation de RealT en 2026 a mis en lumière. Reste marginal (moins de 100 M$ on-chain) face aux créances financières tokenisées." },
      {"sigle": "DeFi", "nom": "Finance décentralisée", "def": "Services d’échange, de prêt ou de financement exécutés par des contrats sur une blockchain. Des interfaces commerciales, des droits d’administration et une gouvernance peuvent intervenir dans leur accès et leurs paramètres. L’absence de garde des clés ne décrit donc pas, à elle seule, toute l’organisation du service.", "guide": "/posts/defi-intermediaires-acces-mica/"},
      {"sigle": "Facteur de santé", "nom": "Health factor", "def": "Dans le mécanisme Aave, ratio entre la valeur des garanties pondérée par leur seuil de liquidation et la valeur de la dette. Sous 1, la position devient liquidable. Il évolue avec les prix et les encours ; les paramètres et les modalités d’exécution dépendent du déploiement.", "guide": "/posts/defi-intermediaires-acces-mica/"},
      {"sigle": "Timelock", "nom": "Délai d’exécution d’une opération", "def": "Mécanisme imposant un délai entre la programmation et l’exécution d’une opération sur un contrat. Il peut laisser du temps pour examiner une modification. Son effet dépend des rôles autorisés, des opérations couvertes et de la configuration ; il ne garantit ni l’absence d’autres pouvoirs ni une sortie liquide.", "guide": "/posts/defi-intermediaires-acces-mica/"},
      { sigle: 'DEX', nom: 'Bourse décentralisée', def: "Plateforme d'échange de cryptoactifs fonctionnant sur une blockchain, sans intermédiaire central détenant les fonds. Hyperliquid en est un cas particulier, avec un carnet d'ordres entièrement on-chain." },
      { sigle: 'Perp', nom: 'Contrat perpétuel', def: "Contrat à terme crypto sans date d'échéance, maintenu proche du prix au comptant par un taux de financement périodique. Produit phare des bourses de dérivés crypto comme Hyperliquid." },
      { sigle: 'Buyback de token', nom: 'Rachat de token', def: "Rachat par un protocole de son propre jeton sur le marché, financé par ses revenus, à la manière d'une entreprise rachetant ses actions. Chez Hyperliquid, près de 97 % des frais alimentent ces rachats." },
      { sigle: 'MiCA', nom: 'Markets in Crypto-Assets', def: "Règlement (UE) 2023/1114, cadre unifié de l'Union pour les crypto-actifs non couverts par la réglementation financière existante. Un agrément national ouvre un passeport vers les 27 États membres.", guide: '/guides/mica-sigle-par-sigle/' },
      { sigle: 'CASP', nom: 'Crypto-Asset Service Provider', def: "Prestataire de services sur crypto-actifs (échange, conservation, exécution) soumis à agrément sous MiCA." },
      { sigle: 'ART', nom: 'Asset-Referenced Token', def: 'Catégorie de crypto-actif définie par MiCA, distincte des EMT, qui vise une valeur stable par référence à une valeur, un droit ou une combinaison, pouvant inclure une ou plusieurs monnaies officielles. La référence du jeton et la composition de sa réserve sont deux caractéristiques à examiner séparément.', guide: '/guides/mica-sigle-par-sigle/' },
      { sigle: 'EMT', nom: 'E-Money Token', def: "Cryptoactif qui vise une valeur stable par référence à une seule monnaie officielle. Sous MiCA, il donne une créance sur l’émetteur et un droit au remboursement au pair. Les émetteurs de jetons classés significatifs sont soumis à des exigences supplémentaires.", guide: '/posts/usdc-reserves-suivre-jeton-mica/' },
      { sigle: 'ESMA', nom: 'European Securities and Markets Authority', def: "Autorité européenne des marchés financiers. Elle élabore des normes, favorise la convergence entre superviseurs nationaux, centralise des données et supervise directement certaines infrastructures et catégories d'acteurs. Elle ne supervise pas directement l'ensemble des fonds européens." },
      { sigle: 'ESRB', nom: 'European Systemic Risk Board', def: "Comité européen du risque systémique. Réunit banques centrales et superviseurs pour identifier les vulnérabilités transfrontalières, publier alertes et recommandations et coordonner l'analyse macroprudentielle, sans assurer la surveillance quotidienne des fonds." },
      { sigle: 'AIFMD', nom: 'Alternative Investment Fund Managers Directive', def: "Directive européenne encadrant les gestionnaires de fonds alternatifs, dont hedge funds, private equity, immobilier et crédit privé. Elle impose agrément, reporting, gestion du risque et règles de levier, appliqués principalement par les autorités nationales." },
      { sigle: 'UCITS', nom: 'Undertakings for Collective Investment in Transferable Securities', def: "Cadre européen des organismes de placement collectif en valeurs mobilières destinés notamment au grand public. Il harmonise diversification, liquidité, information et passeport, tandis que l'agrément et la supervision courante restent nationaux." },
      { sigle: 'EBA', nom: 'European Banking Authority', def: "Autorité bancaire européenne : supervise directement les émetteurs de stablecoins jugés significatifs sous MiCA et fixe les normes prudentielles de réserves et de fonds propres." },
      { sigle: 'NCA', nom: 'National Competent Authority', def: "Autorité nationale compétente chargée d'agréer et de superviser les acteurs relevant d'un cadre européen donné. Selon le secteur et le pays, il peut s'agir d'un régulateur de marché, d'une banque centrale ou d'une autre autorité spécialisée." },
      { sigle: 'MCP', nom: 'Model Context Protocol', def: "Standard ouvert d'Anthropic (novembre 2024, JSON-RPC 2.0) reliant une IA à des outils et données externes. Confié à la Linux Foundation (AAIF) en décembre 2025. Adopté par OpenAI, Google et Microsoft." },
      { sigle: 'A2A', nom: 'Agent2Agent', def: "Protocole ouvert lancé par Google en avril 2025 permettant à des agents IA de fournisseurs différents de se découvrir, s'authentifier et se déléguer des tâches. Confié à la Linux Foundation en juin 2025." },
      { sigle: 'AP2', nom: 'Agentic Payment Protocol', def: "Protocole ouvert lancé par Google pour sécuriser les paiements exécutés par des agents. Sa version 0.2 distingue un mandat de checkout et un mandat de paiement, des parcours avec ou sans présence humaine et une interface de consentement non agentique. AP2 prouve l'autorisation et l'intégrité des éléments signés ; le choix des offres et le protocole commercial restent hors de son périmètre." },
      { sigle: 'ACP', nom: 'Agentic Commerce Protocol', def: "Protocole co-développé par OpenAI et Stripe (septembre 2025), socle du Instant Checkout de ChatGPT pour des achats initiés par un agent." },
      { sigle: 'CBDC', nom: 'Central Bank Digital Currency', def: "Monnaie numérique de banque centrale. L'euro numérique de la BCE en est l'exemple européen, visant une première émission potentielle en 2029." },
      { sigle: 'wCBDC', nom: 'Wholesale CBDC', def: "Monnaie numérique de banque centrale de gros, réservée au règlement interbancaire et aux infrastructures de marché, par opposition à la CBDC de détail destinée au public. Sert d'actif de règlement sur les plateformes tokenisées, comme dans le Projet Hangang." },
      { sigle: 'Euro numérique', nom: 'Digital euro', def: "Projet de CBDC de détail de la BCE : monnaie de banque centrale pour le grand public, distribuée via les banques, non rémunérée, sans détention par les entreprises, et bornée par un plafond de détention. Conçue comme ancre monétaire face aux stablecoins et aux réseaux de paiement étrangers. Position du Parlement adoptée en 2026, trilogues ouverts à l'été 2026, pilote visé au second semestre 2027, première émission possible en 2029." },
      { sigle: 'Pseudonymisation', nom: 'Pseudonymisation', def: "Traitement qui remplace ou sépare l'identité directe tout en conservant une information supplémentaire permettant de réattribuer les données. À la différence de données réellement anonymisées, les données pseudonymisées restent des données personnelles au sens du RGPD.", guide: '/guides/lire-une-cbdc-euro-numerique-parametre-par-parametre/' },
      { sigle: 'Tokenisation', nom: 'Tokenization', def: "Remplacement d'une donnée par un jeton substitutif utilisable dans un contexte précis. La donnée sous-jacente reste accessible à un acteur autorisé grâce à une table de correspondance, dont la protection détermine la confidentialité du dispositif.", guide: '/guides/lire-une-cbdc-euro-numerique-parametre-par-parametre/' },
      { sigle: 'Attestation', nom: 'Preuve cryptographique d’intégrité', def: "Preuve signée permettant à un service distant d'évaluer l'intégrité d'une application, l'état de son environnement ou la protection d'une clé. Elle ne démontre ni la sécurité totale du terminal ni l'identité de son propriétaire ; sa fiabilité dépend aussi de la racine de confiance, des règles de validation et du recours prévu en cas de faux refus.", guide: '/posts/votre-identite-dans-un-telephone-7-une-identite-souveraine-sur-un-telephone-americain/' },
      { sigle: 'Plafond de détention', nom: 'Holding limit', def: "Montant maximal d'euro numérique qu'un particulier peut conserver, envisagé par la BCE entre 500 et 3 000 euros. Verrou anti-désintermédiation : il limite le volume de dépôts bancaires susceptibles de migrer vers la monnaie de banque centrale. Le mécanisme de cascade (waterfall) reverse automatiquement les excédents sur le compte bancaire lié." },
      { sigle: 'Cours légal', nom: 'Legal tender', def: "Statut juridique obligeant à accepter un moyen de paiement pour éteindre une dette. Les billets en euros l'ont ; l'euro numérique l'aurait aussi, ce qui impose son acceptation à la plupart des commerçants. Argument central pour garantir l'universalité et l'unicité de la monnaie publique face aux moyens de paiement privés." },
      { sigle: 'Monnaie programmable', nom: 'Programmable money', def: "Monnaie dont l'usage peut être conditionné par du code : restreinte à certains biens, à une échéance ou à un usage. La BCE présente au contraire l'euro numérique comme non programmable, chaque unité restant fongible et dépensable partout, précisément pour préserver son cours légal et écarter le soupçon d'une monnaie de contrôle. À distinguer des paiements programmables, qui automatisent une transaction sans contraindre la monnaie elle-même." },
      { sigle: 'Grand livre unifié', nom: 'Unified ledger', def: "Concept formalisé par la BIS en 2023 : une plateforme programmable unique où coexistent monnaie de banque centrale tokenisée, dépôts bancaires tokenisés et actifs tokenisés. Permet le règlement atomique tout en préservant le système monétaire à deux niveaux." },
      {"sigle": "Règlement atomique", "nom": "Atomic settlement", "def": "Mode de règlement qui rend indivisibles les composantes liées d’une transaction. Dans un échange titre contre paiement, la livraison définitive dépend du règlement du paiement correspondant. Cette condition traite le risque de livrer sans recevoir. La sécurité juridique et opérationnelle, la qualité de la monnaie de règlement et le financement restent à examiner.", "guide": "/posts/tokenisation-qui-finance-weekend/"},
      {"sigle": "Compensation nette", "nom": "Netting", "def": "Réduction convenue d’obligations entre participants à des soldes nets à payer ou à recevoir, selon le droit et les règles applicables. Dans un exemple fictif entre deux parties devant échanger 100 et 90 dans la même monnaie et à la même échéance, le solde est 10. L’économie de liquidité dépend du périmètre effectivement compensable.", "guide": "/posts/tokenisation-qui-finance-weekend/"},
      {"sigle": "Oracle de prix", "nom": "Donnée de prix transmise à un programme", "def": "Dispositif qui transmet à une application, par exemple un contrat intelligent, un prix issu de sources extérieures au programme. La valeur retenue dépend des marchés observés, de l’agrégation et de la fréquence de mise à jour. Un protocole de prêt peut l’utiliser pour évaluer une garantie. Elle peut différer du prix obtenu lors d’une vente importante.", "guide": "/posts/tokenisation-qui-finance-weekend/"},
      { sigle: 'PPSI', nom: 'Permitted Payment Stablecoin Issuer', def: "Statut d’émetteur de stablecoins de paiement prévu par le GENIUS Act : filiale agréée d’un établissement de dépôt assuré, émetteur fédéral qualifié ou émetteur agréé au niveau d’un État, dans les conditions de la loi. L’exclusivité d’émission aux États-Unis dépend de l’entrée en vigueur de ce régime ; une charte bancaire existante ne constitue pas à elle seule un agrément PPSI.", guide: '/guides/qui-applique-le-genius-act/' },
    ],
  },
  {
    titre: 'Énergie & géopolitique',
    accent: 'var(--color-amber)',
    entries: [
      {
        sigle: 'Réfaction tarifaire', nom: 'Part du raccordement couverte par les tarifs du réseau',
        def: 'Mécanisme par lequel une part des coûts de raccordement éligibles est couverte par les tarifs du réseau ; le demandeur finance le solde par sa contribution. Pour les installations de consommation raccordées en haute tension HTB, l’arrêté du 30 novembre 2017 fixe ce taux à 30 %. Le calcul porte sur les ouvrages concernés, avec un périmètre à distinguer d’une enveloppe globale de projet et de son effet net sur les factures.',
        guide: '/posts/google-ozans-qui-finance-les-infrastructures/',
      },
      {"sigle": "Minerais critiques", "nom": "Ressources essentielles exposées à un risque d’approvisionnement", "def": "Minerais désignés par une autorité publique en raison de leur importance économique ou stratégique et de la vulnérabilité de leurs approvisionnements. Le périmètre dépend de la juridiction et de la date de la liste. La liste américaine de novembre 2025 comprend 60 minerais, dont le cuivre. Le statut de minerai critique renseigne une politique de sécurité d’approvisionnement, avec des périmètres de produits et des étapes industrielles à préciser.", "guide": "/posts/mines-americaines-minerais-critiques-propriete-etrangere/"},
      {"sigle": "Dépendance nette aux importations", "nom": "Solde des importations rapporté à la consommation apparente", "def": "Indicateur USGS qui rapporte les importations diminuées des exportations, avec les ajustements de stocks retenus pour le produit et la période, à la consommation apparente ou estimée d’un produit minéral. Il faut conserver le produit, la période et la méthode statistique. Une dépendance nette de 100 % décrit l’équilibre national pour cette catégorie ; la répartition entre pays fournisseurs se mesure séparément.", "guide": "/posts/mines-americaines-minerais-critiques-propriete-etrangere/"},
      {"sigle": "FOB", "nom": "Free on board : livraison de GNL au terminal d’exportation", "def": "Dans les contrats de GNL décrits par Cheniere, livraison où l’acheteur prend la cargaison au terminal d’exportation du vendeur. Le transport après ce point relève des arrangements de l’acheteur. Le prix, les obligations en cas d’annulation et la liberté de destination doivent être examinés dans les clauses du contrat.", "guide": "/posts/gaz-americain-hiver-europe-2026/"},
      {
        sigle: 'Écrêtement renouvelable', nom: 'Réduction de la production éolienne ou solaire',
        def: 'Réduction de la production d’un parc éolien ou solaire par rapport à son potentiel au même moment. Elle peut répondre à une contrainte du réseau, à une consigne d’équilibrage ou à une décision économique liée au prix et au contrat. Le volume estimé dépend de la production de référence retenue.',
        guide: '/posts/ecretement-renouvelables/',
      },
      {"sigle": "Effacement électrique", "nom": "Réduction de consommation pendant une période donnée", "def": "Réduction de la consommation électrique pendant une période donnée, évaluée par rapport à une consommation de référence qui aurait eu lieu sans l’action. Un usage peut être décalé vers une autre période ou abandonné. Une offre tarifaire à effacement incite le client à adapter ses usages ; les volumes effectivement effacés demandent une méthode de mesure distincte du seul calendrier des prix.", "guide": "/posts/tempo-jours-rouges-algorithme-facture/"},
      {"sigle": "Consommation résiduelle", "nom": "Demande électrique après déduction de productions définies", "def": "Consommation électrique restant à couvrir après déduction des productions retenues dans une méthode donnée. Dans la méthode RTE des jours PP du 30 septembre 2026, le critère est la pointe horaire prévue de la consommation française hors effacement, diminuée des productions éolienne et photovoltaïque prévues. Ce résidu mesure un besoin à couvrir ; la sécurité d’approvisionnement dépend aussi des moyens disponibles.", "guide": "/posts/tempo-jours-rouges-algorithme-facture/"},
      { sigle: 'Distillats', nom: 'Catégorie EIA « distillate fuel oil »', def: 'Catégorie de produits pétroliers issue de la distillation qui réunit, dans les statistiques de l’EIA, des carburants diesel et des fiouls, notamment de chauffage. Son périmètre dépasse le seul gazole routier. Une comparaison de stocks doit conserver la même catégorie de produits.', guide: '/posts/petrole-flux-gazole-stocks-tresorerie/' },
      { sigle: 'PADD', nom: 'Petroleum Administration for Defense Districts', def: 'Régions utilisées par l’EIA pour analyser les approvisionnements, les stocks et les mouvements pétroliers américains. Les cinquante États et Washington, DC, forment cinq districts ; le PADD 1 couvre la côte Est. Les territoires américains relèvent des PADD 6 et 7, exclus des totaux nationaux de l’EIA.', guide: '/posts/petrole-flux-gazole-stocks-tresorerie/' },
      { sigle: 'Capacité de soutirage', nom: 'Débit de retrait d’un stockage de gaz', def: 'Quantité de gaz qu’un stockage peut retirer par unité de temps, souvent par jour. Elle dépend du remplissage, de la pression, de la compression et des installations. En général, le débit disponible diminue avec le stock. Une réserve d’énergie et une capacité de soutirage sont deux mesures distinctes.', guide: '/posts/gaz-europeen-tenir-entre-deux-cargaisons/' },
      { sigle: 'Gaz utile', nom: 'Gaz disponible au-dessus du gaz coussin', def: 'Volume de gaz présent dans un stockage au-dessus du gaz coussin, disponible pour les retraits en fonctionnement normal. La capacité utile est la capacité totale diminuée du gaz coussin ; le stock utile observé à une date peut rester inférieur à cette capacité.', guide: '/posts/gaz-europeen-tenir-entre-deux-cargaisons/' },
      { sigle: 'Gaz coussin', nom: 'Gaz conservé pour l’exploitation du stockage', def: 'Volume de gaz destiné à rester dans un stockage pour maintenir les conditions de pression et de débit nécessaires à son exploitation. Il est normalement conservé pendant les cycles d’injection et de retrait. Le volume utile se mesure au-dessus de cette base.', guide: '/posts/gaz-europeen-tenir-entre-deux-cargaisons/' },
      { sigle: 'Risque de base', nom: 'Variation de l’écart entre exposition et couverture', def: 'Risque que l’écart de prix entre la marchandise effectivement achetée ou vendue et la référence utilisée pour la couvrir évolue pendant la protection. Produits, qualités, lieux et dates peuvent différer. Une couverture sur le brut peut ainsi laisser ouverte une partie du coût d’un carburant raffiné.', guide: '/posts/dollar-facture-energie/' },
      {"sigle": "El Niño", "nom": "Phase chaude de l’ENSO", "def": "Phase chaude de l’oscillation australe El Niño (ENSO), un phénomène couplé de l’océan et de l’atmosphère dans le Pacifique tropical. L’affaiblissement des alizés et le déplacement des eaux chaudes et de la convection modifient la distribution des pluies. Les effets locaux dépendent aussi de la saison et des autres conditions climatiques.", "guide": "/posts/el-nino-secours-meme-pluie/"},
      {"sigle": "RONI", "nom": "Indice océanique Niño relatif", "def": "Indice NOAA construit à partir d’une moyenne glissante sur trois mois de l’anomalie de température de surface dans la région Niño 3.4, après soustraction de l’anomalie moyenne des tropiques et ajustement de variance. Il mesure un contraste océanique relatif ; une probabilité de franchir son seuil ne mesure pas une probabilité de pertes économiques.", "guide": "/posts/el-nino-secours-meme-pluie/"},

      {"sigle": "COP", "nom": "Coefficient de performance", "def": "Rapport entre la chaleur utile délivrée et l’électricité consommée par une pompe à chaleur, sur un même périmètre de mesure. Un COP de 2 signifie deux unités de chaleur pour une unité d’électricité ; la chaleur supplémentaire provient d’une source extérieure. Sa valeur dépend notamment des températures, de la charge et des auxiliaires inclus dans la mesure.", "guide": "/posts/chaleur-industrielle-if26-prime-carbone-sixieme-annee/"},
      {"sigle": "Pay-as-bid", "nom": "Paiement au prix offert", "def": "Règle d’enchère dans laquelle chaque candidat retenu reçoit le prix de sa propre offre, sous réserve des conditions du dispositif. Le prix utilisé pour classer les candidats peut suivre un ajustement distinct : dans IF26, un bonus admissible réduit le prix de classement de 25 % sans réduire la prime demandée.", "guide": "/posts/chaleur-industrielle-if26-prime-carbone-sixieme-annee/"},
      { sigle: 'Entrepôt sous douane', nom: 'Customs bonded warehouse aux États-Unis', def: 'Entrepôt placé sous contrôle douanier dans lequel des marchandises importées peuvent être conservées avant leur mise à la consommation. Aux États-Unis, le taux applicable aux marchandises entrées pour entreposage est en principe celui du retrait pour consommation, sous réserve des dispositions particulières. Ce retrait exige des formalités et un dépôt de droits estimés. L’agrément d’un entrepôt par COMEX ne détermine pas le régime douanier des lots.', guide: '/posts/cuivre-stocks-americains-conditions-retour/' },
      { sigle: 'Warrant d’entrepôt', nom: 'Warehouse warrant', def: "Titre représentatif d’un métal stocké dans un entrepôt agréé. Sur COMEX, ce document électronique permet de transférer la propriété lors de la livraison d’un contrat à terme. Le nouveau détenteur peut conserver le métal en stockage ou en demander le retrait physique, selon les règles applicables. Le transfert du titre peut laisser le métal sur place.", guide: '/posts/cuivre-stocks-americains-cout-attente-douaniere/' },
      { sigle: 'Coût de portage', nom: 'Carrying cost', def: "Coût de conservation d’un actif pendant une durée donnée. Pour un stock de métal, il peut comprendre le financement, l’entreposage et l’assurance. Dans un projet immobilier, les intérêts courent sur la dette déjà tirée pour le terrain ou les études. Le coût d’opportunité des fonds propres se distingue des intérêts facturés.", guide: '/posts/cuivre-stocks-americains-cout-attente-douaniere/' },
      { sigle: 'Adéquation électrique', nom: 'Resource adequacy', def: "Capacité d’un système électrique à couvrir la demande avec la production, le stockage, les échanges et les flexibilités disponibles. Une évaluation d’adéquation mesure un risque de déficit énergétique ; elle ne démontre pas l’absence de congestion locale, de tension opérationnelle ou de coût élevé.", guide: '/posts/modele-pompe-prix-adequation/' },
      { sigle: 'LOLE', nom: 'Loss of Load Expectation', def: "Nombre attendu d’heures pendant lesquelles les ressources disponibles pourraient ne pas couvrir la demande sur la période étudiée. Il s’agit d’une espérance probabiliste, pas d’une prévision du nombre réel d’heures de coupure.", guide: '/posts/modele-pompe-prix-adequation/' },
      { sigle: 'LOLP', nom: 'Loss of Load Probability', def: "Probabilité qu’une situation de déficit de ressources survienne dans un pas de temps ou une période donnée, selon la convention du modèle. Elle ne mesure ni la taille du déficit ni ses conséquences physiques locales.", guide: '/posts/modele-pompe-prix-adequation/' },
      { sigle: 'EENS', nom: 'Expected Energy Not Served', def: "Quantité moyenne d’énergie que le système ne pourrait pas fournir dans l’ensemble des scénarios simulés. Une EENS nulle ou faible ne renseigne pas à elle seule sur le prix, les mesures préventives ou les fragilités locales nécessaires pour éviter le manque.", guide: '/posts/modele-pompe-prix-adequation/' },
      { sigle: 'Mégawatt humide', nom: 'Capacité électrique couplée à l’eau', def: "Catégorie d’analyse proposée par l0g pour une capacité dont la production, le stockage ou le refroidissement dépend d’une masse d’eau, de son niveau, de son débit ou de sa température. Ce n’est ni une statistique officielle ni une mesure directe du risque d’arrêt.", guide: '/posts/megawatt-humide-europe-eau-electricite/' },
      { sigle: 'Rejet thermique', nom: 'Restitution d’eau échauffée', def: "Rejet dans un fleuve, un estuaire ou la mer d’une eau dont la température a augmenté pendant le refroidissement d’une installation. La règle peut encadrer la température en aval, l’échauffement entre l’amont et l’aval, ou les deux, selon le site et la saison.", guide: '/posts/degre-de-trop-rejets-thermiques-nucleaire/' },
      { sigle: 'CCE', nom: 'Conditions climatiques exceptionnelles', def: "Second niveau permanent de limites thermiques prévu pour certains sites nucléaires français lorsque les limites ordinaires ne peuvent plus être tenues et que RTE requiert une puissance minimale pour la sûreté du système électrique. Son activation ne doit pas être confondue avec une modification temporaire décidée au cas par cas par l’ASNR au titre de l’article R. 593-40.", guide: '/posts/degre-de-trop-rejets-thermiques-nucleaire/' },
      { sigle: 'Prélèvement d’eau', nom: 'Water abstraction', def: "Volume retiré d’une rivière, d’un lac, d’une nappe ou de la mer pour un usage donné. Il compte l’eau captée avant son éventuel retour au milieu et ne doit donc pas être confondu avec la consommation nette.", guide: '/posts/megawatt-humide-europe-eau-electricite/' },
      { sigle: 'Consommation d’eau', nom: 'Water consumption', def: "Part de l’eau prélevée qui n’est pas immédiatement rendue au même milieu, notamment parce qu’elle s’évapore ou entre dans un produit. Une installation peut prélever beaucoup et consommer peu, ou l’inverse.", guide: '/posts/megawatt-humide-europe-eau-electricite/' },
      { sigle: 'Refroidissement en circuit ouvert', nom: 'Once-through cooling', def: "Système qui prélève de l’eau, la fait passer une fois dans un condenseur puis la restitue plus chaude. Il exige de gros volumes de prélèvement mais en consomme généralement une faible part, contrairement à une tour humide qui recycle l’eau et en évapore davantage.", guide: '/posts/megawatt-humide-europe-eau-electricite/' },
      { sigle: 'Refroidissement sec', nom: 'Dry cooling', def: "Système qui évacue la chaleur vers l’air sans circuit d’évaporation comme une tour humide. Il réduit presque entièrement l’usage d’eau de refroidissement, mais ajoute des ventilateurs, une emprise au sol et une pénalité de rendement lorsque l’air est chaud.", guide: '/posts/prix-refroidissement-eau-electricite/' },
      { sigle: 'Tour aéroréfrigérante', nom: 'Cooling tower', def: "Ouvrage qui évacue dans l’atmosphère la majeure partie de la chaleur d’un circuit de refroidissement, principalement par évaporation et échange avec l’air. Il réduit fortement le prélèvement instantané et l’échauffement du fleuve par rapport à un circuit ouvert, mais consomme davantage d’eau par évaporation.", guide: '/posts/degre-de-trop-rejets-thermiques-nucleaire/' },
      { sigle: 'STEP', nom: 'Station de transfert d’énergie par pompage', def: "Installation hydroélectrique qui pompe l’eau vers un bassin supérieur lorsque l’électricité est disponible, puis la turbine lorsque le système en a besoin. Une STEP ouverte reste reliée à un cours d’eau naturel ; une STEP fermée recycle principalement le même stock entre deux bassins.", guide: '/posts/megawatt-humide-europe-eau-electricite/' },
      { sigle: 'Réserve hydroélectrique', nom: 'Énergie hydraulique conservée pour la sécurité d’approvisionnement', def: "Quantité d’énergie que des exploitants doivent maintenir dans des réservoirs pendant une période définie afin qu’elle reste mobilisable en cas de tension du système électrique. Elle rémunère une disponibilité future et ne correspond pas à une production immédiate.", guide: '/posts/barrage-choisit-ne-pas-produire/' },
      { sigle: "Valeur d'usage de l'eau", nom: 'Coût d’opportunité du stock hydraulique', def: "Valeur attribuée à l’eau conservée dans un réservoir pour une production ultérieure. Une centrale arbitre entre vendre maintenant et préserver ce stock selon les prix futurs attendus, les apports, la demande et les contraintes hydrauliques.", guide: '/posts/barrage-choisit-ne-pas-produire/' },
      { sigle: 'Énergie de tête', nom: 'Énergie du premier ouvrage de la cascade', def: "Électricité que peut produire la seule centrale directement rattachée à un réservoir selon son remplissage. Ce périmètre exclut l’énergie qui pourrait être produite ensuite par les centrales situées plus bas dans la cascade.", guide: '/posts/barrage-choisit-ne-pas-produire/' },
      { sigle: 'WTI', nom: 'West Texas Intermediate', def: "Pétrole brut de référence américain, coté à New York. Avec le Brent, l'un des deux prix de référence mondiaux.", guide: '/guides/lire-le-marche-petrolier/' },
      { sigle: 'Brent', nom: 'Brent Crude', def: "Pétrole brut de référence mondial, issu de la mer du Nord et coté à Londres. Avec le WTI, l'un des deux prix de référence du marché pétrolier.", guide: '/guides/lire-le-marche-petrolier/' },
      { sigle: 'Crack spread', nom: 'Écart entre le prix d’un produit raffiné et celui du brut', def: 'Différence entre le prix d’un produit raffiné, comme le gazole, et celui d’un pétrole brut de référence, calculée dans une même unité. L’écart donne une indication de la valeur de transformation sur le marché. Le bénéfice effectif d’une raffinerie dépend aussi de ses coûts, de ses rendements et des autres produits qu’elle vend.', guide: '/posts/gazole-baisse-petrole-raffinage-novembre-2026/' },
      { sigle: 'HSFO', nom: 'High-sulphur fuel oil', def: "Fioul lourd à haute teneur en soufre. Le sigle désigne une famille de produits dont la qualité, le lieu de livraison et la période doivent être précisés : l'USGC HSFO étudié par la CFTC en 2017 était une référence de la côte américaine du golfe du Mexique.", guide: '/posts/les-banquiers-du-baril-4-trafigura-platts-prix-fioul/' },
      { sigle: 'MOC', nom: 'Market on Close', def: "Processus d'évaluation de prix de Platts fondé sur des informations de marché publiées et testables, notamment des propositions fermes, des offres et des transactions, jusqu'à une heure de clôture définie. L'évaluation vise une valeur négociable à la clôture ; elle n'est pas une moyenne automatique de toutes les transactions.", guide: '/posts/les-banquiers-du-baril-4-trafigura-platts-prix-fioul/' },
      { sigle: 'Cushing', nom: 'Cushing (Oklahoma)', def: "Terminal de stockage et de raccordement de pipelines du centre des États-Unis, avec une capacité d'environ 76 millions de barils. C'est le point de livraison physique du contrat à terme WTI : le prix du WTI est, littéralement, le prix du brut à Cushing. Ses stocks hebdomadaires, publiés par l'EIA, servent de baromètre de tension du marché américain. Le niveau plancher d'exploitation, sous lequel pipelines et transferts entre cuves deviennent difficiles, est estimé autour de 20 millions de barils.", guide: '/guides/lire-le-marche-petrolier/' },
      { sigle: 'Contango', nom: 'Contango (report)', def: "Configuration de la courbe à terme où le prix pour livraison lointaine est supérieur au prix comptant. Signale un marché bien approvisionné : il rémunère celui qui stocke le brut aujourd'hui pour le livrer plus tard. Inverse de la backwardation.", guide: '/guides/lire-le-marche-petrolier/' },
      { sigle: 'Backwardation', nom: 'Backwardation (déport)', def: "Situation où le prix à terme est inférieur au prix comptant, pour un produit et un marché comparables. La disponibilité immédiate peut procurer un avantage industriel, par exemple maintenir une production. La courbe seule ne permet pas de conclure à une pénurie locale ni de calculer le profit d’un emprunteur de pétrole : transport, qualité, lieu, calendrier et financement restent à prendre en compte.", guide: '/guides/lire-le-marche-petrolier/' },
      { sigle: 'GNL', nom: 'Gaz naturel liquéfié', def: "Gaz refroidi à l'état liquide pour le transport par méthanier. Permet d'exporter le gaz hors gazoducs." },
      { sigle: 'GPL', nom: 'Gaz de pétrole liquéfié', def: "Mélange de propane et de butane liquéfié sous pression, utilisé pour le chauffage, la cuisson et certains transports. Distinct du GNL." },
      { sigle: 'Chokepoint', nom: 'Point de passage stratégique', def: "Passage maritime qui concentre des routes commerciales, comme Ormuz, Malacca, Suez, Panama ou Bab el-Mandeb. Son importance dépend des produits transportés et des itinéraires de remplacement disponibles. Un blocage expose les flux qui le traversent ; les pertes effectives dépendent aussi de sa durée, des stocks utilisables et de la possibilité de remplacer les intrants ou les fournisseurs. Une même cargaison peut traverser plusieurs passages successifs.", guide: '/posts/detroits-prix-des-jours-gagnes/' },
      { sigle: 'TTF', nom: 'Title Transfer Facility', def: "Marché de gros néerlandais du gaz naturel, prix de référence du gaz en Europe, coté en euros par mégawattheure. Le GNL y fixe souvent le prix marginal, ce qui rend le TTF très sensible aux ruptures d'approvisionnement, comme lors de la crise d'Ormuz de 2026.", guide: '/guides/lire-le-marche-du-gaz-et-du-gnl/' },
      { sigle: 'Henry Hub', nom: 'Henry Hub', def: "Point de livraison physique du gaz naturel en Louisiane, référence des prix du gaz aux États-Unis et de la plupart des contrats d'export de GNL américain. Coté en dollars par MMBtu, il est structurellement le moins cher des trois grands indices mondiaux.", guide: '/guides/lire-le-marche-du-gaz-et-du-gnl/' },
      { sigle: 'JKM', nom: 'Japan-Korea Marker', def: "Indice de référence du GNL spot livré en Asie du Nord-Est, publié par S&P Global Platts, coté en dollars par MMBtu. Son écart avec le TTF européen commande la direction des cargaisons entre les deux bassins.", guide: '/guides/lire-le-marche-du-gaz-et-du-gnl/' },
      { sigle: 'MMBtu', nom: 'Million British thermal units', def: "Unité d'énergie de référence du marché gazier mondial, égale à un million de BTU, soit environ 293 kWh ou 0,293 MWh. Henry Hub et JKM se cotent en dollars par MMBtu, le TTF en euros par MWh, d'où la nécessité de convertir pour comparer les trois indices." },
      { sigle: 'VLSFO', nom: 'Very Low Sulphur Fuel Oil', def: "Fioul marin à très basse teneur en soufre (moins de 0,5 %) imposé aux navires depuis la norme OMI 2020. Son prix, indexé sur le pétrole, pèse directement sur le coût des soutes, donc du fret maritime." },
      { sigle: 'VLCC', nom: 'Very Large Crude Carrier', def: "Supertanker d'environ 2 millions de barils de capacité, cheval de trait des routes Golfe-Asie. Une coque récente vaut de l'ordre de 100 à 150 millions de dollars ; s'y ajoute la cargaison, souvent plus chère que le navire. Le taux de fret des VLCC entre golfe Persique et Chine (route TD3C) sert de baromètre du transport de brut.", guide: '/guides/lire-le-marche-petrolier/' },
      { sigle: 'Certificat CLC', nom: 'Certificat d’assurance ou de garantie financière de la convention de 1992', def: 'Document délivré ou visé par un État compétent pour attester qu’une assurance ou une autre garantie financière répond à la convention de 1992 sur la responsabilité civile pour les dommages de pollution par hydrocarbures. Il identifie le garant et la période de validité. L’attestation de l’assureur, souvent appelée blue card, sert de pièce au dossier de demande.', guide: '/posts/flotte-fantome-assurance-petrolier-echoue-facture/' },
      { sigle: 'Numéro OMI', nom: 'Identifiant permanent d’un navire', def: 'Identifiant unique du système de l’Organisation maritime internationale. Attribué à un navire, il reste le même toute sa vie lors d’un changement de nom, de pavillon ou de propriétaire. Il permet de relier les documents relatifs au même navire.', guide: '/posts/flotte-fantome-arrow-propriete-petrolier/' },
      { sigle: 'Surestaries', nom: 'Demurrage', def: "Indemnité journalière due à l'armateur quand le navire est retenu au-delà du temps de chargement ou de déchargement convenu au contrat d'affrètement (la charte-partie). En crise, elle transforme chaque jour d'attente en facture : plus de 100 000 dollars par jour et par VLCC pendant le blocage d'Ormuz de 2026. Qui la paie dépend des clauses du contrat, dont l'exonération pour fait du prince (restraint of princes)." },
      { sigle: 'War risk', nom: 'Assurance de guerre maritime', def: "Couverture des risques de guerre en mer. Sur un voyage exposé, un assureur peut facturer une prime supplémentaire calculée sur la valeur assurée du navire. Le contrat d’affrètement précise qui supporte cette dépense, remises comprises. La cargaison relève de sa propre couverture.", guide: '/posts/ormuz-assurance-guerre-prix-baril-livre/' },
      { sigle: 'JWC', nom: 'Joint War Committee', def: "Comité du marché de Lloyd's de Londres qui tient la liste des zones maritimes à risque de guerre (Listed Areas). L'inscription d'une zone oblige les assurés à notifier leurs transits et déclenche les surprimes war risk. Sa liste et ses mises à jour servent de thermomètre du risque géopolitique perçu par ceux qui le portent financièrement." },
      { sigle: 'U3O8', nom: 'Octoxyde de triuranium (yellowcake)', def: "Forme concentrée de l'uranium issue de la mine, le « yellowcake », unité de référence du marché. Le prix de l'uranium se cote en dollars par livre d'U3O8, au comptant et surtout à long terme (contrats des exploitants de réacteurs).", guide: '/guides/lire-le-marche-de-l-uranium/' },
      { sigle: 'UF6', nom: 'Hexafluorure d\'uranium', def: "Composé obtenu en convertissant l'oxyde d'uranium, gazeux une fois chauffé, seule forme exploitable par les usines d'enrichissement. La conversion est une étape distincte du cycle du combustible, avec son propre marché et ses propres goulots.", guide: '/guides/lire-le-marche-de-l-uranium/' },
      { sigle: 'SWU', nom: 'Separative Work Unit', def: "Unité de travail de séparation, mesurant l'effort d'enrichissement nécessaire pour augmenter la teneur en uranium 235. Le marché de l'enrichissement se compte en SWU ; la Russie en concentre une large part de la capacité mondiale.", guide: '/guides/lire-le-marche-de-l-uranium/' },
      { sigle: 'HALEU', nom: 'High-Assay Low-Enriched Uranium', def: "Uranium faiblement enrichi à teneur en uranium 235 supérieure à celle du combustible standard. Certains réacteurs avancés en ont besoin. Le choix du combustible dépend du modèle de réacteur.", guide: '/guides/lire-le-marche-de-l-uranium/' },
      { sigle: 'SMR', nom: 'Small Modular Reactor', def: "Petit réacteur modulaire de faible puissance, conçu pour être fabriqué en série et déployé plus vite qu'une grande centrale. Au cœur des projets d'alimentation des centres de données d'IA, mais dont les premiers exemplaires commerciaux ne sont pas attendus avant le début des années 2030.", guide: '/guides/lire-le-marche-de-l-uranium/' },
      { sigle: 'OPEP', nom: 'Organisation des pays exportateurs de pétrole', def: "Cartel de producteurs (Arabie saoudite, etc.) qui coordonne les quotas de production pour influencer le prix du baril.", guide: '/guides/lire-le-marche-petrolier/' },
      { sigle: 'OPEP+', nom: 'OPEP élargie', def: "OPEP augmentée d'une dizaine de producteurs non membres, dont la Russie, coordonnant leurs quotas depuis fin 2016. Ses décisions pèsent aujourd'hui autant que celles de l'OPEP seule : le groupe a relevé sa production de près de 600 000 barils par jour entre avril et juin 2026, puis de 188 000 supplémentaires en juillet.", guide: '/guides/lire-le-marche-petrolier/' },
      { sigle: 'SPR', nom: 'Réserve stratégique de pétrole', def: "Aux États-Unis, la Strategic Petroleum Reserve est un stock fédéral de brut conservé dans des cavernes de sel pour répondre aux ruptures d'approvisionnement. Les systèmes d'urgence d'autres pays peuvent aussi comprendre des produits raffinés détenus par l'État, une agence ou des entreprises soumises à une obligation de stockage. Le brut doit encore être raffiné ; la composition, le transport et les capacités disponibles conditionnent le carburant livré. Un baril prêté devient une créance de restitution future ; il redevient disponible dans la réserve après son retour physique.", guide: '/guides/lire-le-marche-petrolier/' },
      { sigle: 'Stockage flottant', nom: 'Floating storage', def: "Pétrole conservé à bord de tankers à l'ancre plutôt qu'à terre, faute de cuves disponibles, parce que le brut est sanctionné, ou quand la structure des prix rémunère l'attente. Environ 166 millions de barils de brut iranien stationnaient ainsi dans les eaux asiatiques début 2026, un stock où la Chine peut puiser sans surenchérir sur le marché ouvert.", guide: '/guides/lire-le-marche-petrolier/' },
      { sigle: 'Ticket de stockage', nom: 'Stockholding ticket', def: "Contrat rémunéré réservant l’accès à une quantité de pétrole précisée par produit, lieu et période. Le droit d’acquérir ou de prendre livraison dépend des conditions convenues. Avant l’achat, le produit reste chez son propriétaire ; le vendeur exclut la quantité réservée de la couverture de sa propre obligation. Le ticket organise des droits sur un stock physique, sans créer de pétrole supplémentaire.", guide: '/posts/reserves-petrolieres-propriete-sagess-financement/' },
      { sigle: 'IRGC', nom: 'Islamic Revolutionary Guard Corps', def: "Gardiens de la révolution islamique : force armée d'élite iranienne, acteur clé des tensions dans le détroit d'Ormuz." },
      { sigle: 'MOU', nom: 'Memorandum of Understanding', def: "Mémorandum d'entente : accord écrit fixant des engagements entre parties, sans toujours la force contraignante d'un traité. Exemple : le MOU USA-Iran du 17 juin 2026." },
      { sigle: 'FAO', nom: "Food and Agriculture Organization", def: "Organisation des Nations unies pour l'alimentation et l'agriculture. Référence sur les prix alimentaires mondiaux et la sécurité alimentaire." },
      { sigle: 'WFP', nom: 'World Food Programme', def: "Programme alimentaire mondial de l'ONU, en charge de l'aide alimentaire d'urgence." },
      { sigle: 'PNUD', nom: 'Programme des Nations unies pour le développement', def: "Agence de l'ONU pilotant l'aide au développement ; publie des estimations sur la pauvreté et l'impact économique des crises." },
    ],
  },
  {
    titre: 'Régulation & institutions US',
    accent: 'var(--color-topic-blue)',
    entries: [
      {
        sigle: 'Consolidated Audit Trail',
        nom: 'CAT, registre des ordres des marchés américains',
        def: 'Système américain qui retrace les ordres sur les actions et options éligibles, de leur réception à leur exécution ou leur annulation. Les bourses et la FINRA le gouvernent dans le cadre d’un plan commun. La proposition de la SEC du 20 novembre 2026 placerait le CAT sous le contrôle direct de l’agence.',
        guide: '/posts/sec-cat-memoire-wall-street/',
      },
      {
        sigle: 'Chaîne de Ponzi',
        nom: 'Fraude au placement alimentée par les nouvelles souscriptions',
        def: 'Fraude dans laquelle l’argent des nouveaux investisseurs sert à payer les précédents sous couvert de gains issus d’un placement. Les paiements dépendent de la poursuite de la collecte. Dans une plainte, le terme désigne le mécanisme allégué par l’autorité. La culpabilité pénale relève du jugement.',
        guide: '/posts/backward-hat-capital-rendements-ponzi/',
      },
      {
        sigle: 'Chief Compliance Officer',
        nom: 'Responsable de la conformité',
        def: 'Dirigeant chargé de coordonner le respect des obligations de l’entreprise, d’organiser les remontées d’alertes et de faire suivre les mesures correctives. Son rattachement, ses moyens et son pouvoir d’interrompre une opération dépendent du mandat adopté. Nvidia a annoncé en novembre 2026 un poste destiné à rendre compte au comité des nominations et de la gouvernance.',
        guide: '/posts/nvidia-retour-jensen-huang-controle-conseil/',
      },
      {
        sigle: 'Inspection publique', nom: 'Mise à disposition avant publication au Federal Register',
        def: 'Mise à disposition, par l’Office of the Federal Register, d’un document avant sa publication dans une édition officielle du Federal Register. Le calendrier annoncé reste provisoire. La date d’entrée en vigueur se détermine selon les dispositions du texte et l’édition officielle publiée, avec une vérification des dates calculées ou encore à compléter.',
        guide: '/posts/nvidia-conseil-securite-nationale-controles-exportation/',
      },
      {
        sigle: 'LDA', nom: 'Lobbying Disclosure Act',
        def: 'Loi américaine de transparence du lobbying. Le formulaire LD-1 enregistre un mandat et les lobbyistes déclarés. Le LD-2 présente l’activité trimestrielle et des estimations arrondies des revenus d’un cabinet ou des dépenses d’une organisation. Ces montants demandent de distinguer revenus acquis et sommes encaissées. Un revenu du cabinet se distingue d’un paiement personnel à un responsable public.',
        guide: '/posts/anthropic-lobbying-washington-controles-exportation/',
      },
      {
        sigle: 'EXIM', nom: 'Export-Import Bank of the United States',
        def: 'Agence publique américaine de crédit à l’exportation. Elle facilite les ventes à l’étranger par des prêts directs, des garanties et des assurances. Le financement d’un acheteur ou d’un projet reste soumis aux critères d’éligibilité, à l’analyse du risque de crédit et aux conditions de remboursement applicables à chaque opération.',
        guide: '/posts/nvidia-succession-washington-champions-ia/',
      },
      {"sigle": "NDA", "nom": "Accord de confidentialité", "def": "Contrat ou clause définissant les informations à conserver confidentielles, leurs destinataires et les usages autorisés. Sa portée dépend du texte et du droit applicable. Aux États-Unis, une restriction entravant un signalement direct à la SEC concernant une possible violation boursière peut relever de la règle 21F-17. Les clauses et le contexte doivent être examinés.", "guide": "/posts/nvidia-huang-nda-conseil-financement-ia/"},
      {
        sigle: 'Apportionment', nom: 'Répartition administrative des crédits fédéraux américains',
        def: 'Décision par laquelle l’Office of Management and Budget répartit l’autorisation budgétaire d’une agence fédérale par période, programme ou activité, parfois en combinant ces critères. Elle fixe la part de cette autorisation que l’agence peut engager. Une note contraignante peut conditionner la disponibilité des crédits à une action précise. Le paiement intervient après l’engagement.',
        guide: '/posts/trump-doge-controle-paiements-federaux/',
      },
      {
        sigle: 'Compte de garde', nom: 'Conservation d’actifs pour le compte d’un tiers',
        def: 'Compte sur lequel un dépositaire conserve des fonds ou des titres pour un tiers. La propriété des actifs et le pouvoir d’en ordonner un transfert relèvent du mandat ou du droit applicable. Pour les recettes vénézuéliennes visées par le décret américain 14373, le Venezuela conserve la propriété des fonds et le Trésor américain suit les instructions de versement du secrétaire d’État.',
        guide: '/posts/trump-petrole-venezuela-comptes-garde/',
      },
      {
        sigle: 'Rescission', nom: 'Annulation de crédits fédéraux américains',
        def: 'Suppression, par une loi, de tout ou partie d’une autorisation budgétaire déjà accordée. Le président peut proposer l’annulation par un message spécial. Dans cette procédure, les crédits visés doivent être remis à disposition pour de nouveaux engagements si le Congrès n’a pas achevé l’examen d’un texte d’annulation dans le délai légal de 45 jours calendaires de session continue.',
        guide: '/posts/trump-credits-geles-transferts-federaux/',
      },
      {
        sigle: 'Crédits budgétaires américains', nom: 'Appropriations fédérales',
        def: 'Autorité accordée par la loi à une administration fédérale pour engager des obligations et effectuer des paiements du Trésor dans un but déterminé. Les crédits fixent un périmètre et une période de disponibilité. Le contrat crée ensuite un engagement juridique ; le versement constitue une étape distincte. Une loi de financement provisoire peut prolonger temporairement cette autorité.',
        guide: '/posts/midterms-pouvoirs-milliards-engages/',
      },
      {
        sigle: 'Réconciliation budgétaire', nom: 'Procédure législative accélérée au Congrès américain',
        def: 'Procédure permettant d’examiner certaines mesures de recettes, de dépenses ou de dette prévues par une résolution budgétaire du Congrès. Le débat est limité au Sénat, ce qui facilite le passage au vote final. Des règles encadrent les dispositions admissibles, notamment leur portée budgétaire. Le texte adopté reste soumis à la signature présidentielle et au pouvoir de veto.',
        guide: '/posts/midterms-pouvoirs-milliards-engages/',
      },
      {"sigle": "PBC", "nom": "Public benefit corporation du Delaware", "def": "Société à but lucratif dont les statuts identifient un bénéfice public à promouvoir. Ses administrateurs doivent équilibrer les intérêts financiers des actionnaires, ceux des personnes matériellement affectées et ce bénéfice public. Les conditions de recours découlent du droit du Delaware. La propriété et le contrôle dépendent des titres, des statuts et des accords de gouvernance.", "guide": "/posts/gouvernance-ia-anthropic-etat-nationalisation/"},
      {"sigle": "Golden share", "nom": "Action à droits spéciaux", "def": "Action conférant à son détenteur des pouvoirs particuliers sur des décisions définies par les statuts ou un accord. Ces droits peuvent donner à un État une capacité de nomination ou de consentement distincte de sa participation économique. Chez U. S. Steel, la Golden Share est une action non économique dont les pouvoirs portent sur des matières énumérées dans l’accord de sécurité nationale.", "guide": "/posts/gouvernance-ia-anthropic-etat-nationalisation/"},

      {"sigle": "Automatic stay", "nom": "Suspension automatique de certaines actions en faillite américaine", "def": "Protection prévue par l’article 362 du Bankruptcy Code américain : le dépôt d’une demande relevant des dispositions visées suspend notamment certaines actions de recouvrement de créances antérieures. Son périmètre, sa durée et ses exceptions dépendent du dossier et de la loi. L’existence de cette protection se distingue de la connaissance du créancier et des conditions de sanctions.", "guide": "/posts/bnc-faillites-americaines-notifications-risque/"},
      {"sigle": "National trust bank", "nom": "Banque nationale américaine à activités de trust company", "def": "Banque nationale américaine dont l’activité est limitée aux opérations d’une trust company et aux activités connexes autorisées, sous charte et supervision de l’OCC. Elle peut assurer des services fiduciaires et de conservation. La charte seule ne détermine ni l’assurance d’un produit ni l’accès à un compte de la Fed.", "guide": "/posts/crypto-banques-occ-icba-agrements-trust-depots/"},
      { sigle: 'SEC', nom: 'Securities and Exchange Commission', def: "Gendarme boursier américain. Supervise les marchés, les introductions en bourse et les obligations de transparence des sociétés cotées." },
      { sigle: 'Basis trade', nom: 'Arbitrage de base sur Treasuries', def: "Stratégie qui cherche à exploiter le prix relatif d’une obligation et d’un contrat à terme. Sa forme longue sur Treasuries combine achat du titre, vente du future et financement en repo. Le résultat dépend des prix, coupons, coûts de financement et conditions de livraison. Couvrir le risque de taux ne supprime ni le risque de base ni les besoins de liquidité liés aux marges.", guide: '/posts/dette-etats-03-acheteurs-credit/' },
      { sigle: 'Cheapest-to-deliver', nom: 'Titre livrable le moins coûteux (CTD)', def: "Titre éligible dont la livraison est économiquement la plus avantageuse pour le vendeur d’un contrat à terme obligataire. Le choix dépend notamment du prix du titre, de son facteur de conversion et du financement jusqu’à la livraison. Le titre retenu peut changer avec les conditions de marché ; son seul prix au comptant ne suffit pas à l’identifier.", guide: '/posts/dette-etats-03-acheteurs-credit/' },
      { sigle: 'Swap de taux', nom: 'Interest rate swap (IRS)', def: "Contrat par lequel deux parties échangent des intérêts calculés sur un même montant de référence, le notionnel. Dans un swap classique, l’une paie un taux fixe et l’autre un taux variable, par exemple le SOFR. Les parties ne se versent pas le capital de référence.", guide: '/guides/lire-les-swaps-de-taux/' },
      { sigle: 'OIS', nom: 'Overnight Index Swap', def: "Swap dont la jambe variable est indexée sur un taux au jour le jour composé, le SOFR aux États-Unis. Ses cotations reflètent la trajectoire anticipée du taux directeur, ce qui en fait la référence pour lire les paris du marché sur la banque centrale, et le taux d'actualisation « sans risque » des dérivés.", guide: '/guides/lire-les-swaps-de-taux/' },
      { sigle: 'LIBOR', nom: 'London Interbank Offered Rate', def: "Ancien taux de référence interbancaire, calculé par sondage déclaratif et miné par un scandale de manipulation. Abandonné pour le dollar fin juin 2023 au profit du SOFR, adossé à des transactions réelles. Sa disparition a refondé tout l'édifice des swaps de taux.", guide: '/guides/lire-les-swaps-de-taux/' },
      { sigle: 'Notionnel', nom: 'Montant de référence d’un dérivé', def: 'Montant décrivant la taille contractuelle d’un dérivé. Selon le produit, il représente un principal effectivement payable, un paiement éventuel ou une base de calcul des flux. Il se distingue de la valeur de marché du contrat et ne mesure pas, à lui seul, la perte possible. Toute comparaison exige de préciser l’instrument et la convention de comptage.', guide: '/guides/lire-les-swaps-de-taux/' },
      { sigle: 'Swap spread', nom: 'Spread de swap', def: "Écart entre le taux fixe d’un swap et le rendement d’une obligation d’État de même monnaie et d’échéance comparable, selon la convention swap moins obligation. Un montage peut associer l’achat de l’obligation financé en repo au paiement du taux fixe du swap. Son résultat dépend du spread, du financement et des marges ; il se distingue du cash-futures basis trade.", guide: '/guides/lire-les-swaps-de-taux/' },
      { sigle: 'FICC', nom: 'Fixed Income Clearing Corporation', def: "Chambre de compensation des titres à revenu fixe américains, filiale de la DTCC. Longtemps seule contrepartie centrale agréée pour les Treasuries, avant l'arrivée de CME et ICE. Au cœur du mandat de compensation obligatoire de la SEC." },
      { sigle: 'LDI', nom: 'Liability-driven investment', def: "Stratégie qui rapproche la sensibilité aux taux et à l’inflation des actifs d’un régime de retraite de celle de ses pensions futures. Obligations, dérivés et parfois emprunts procurent l’exposition recherchée. Le levier crée des besoins de garanties : un régime mieux financé peut détenir un véhicule LDI confronté à une pénurie de cash ou à des pertes de capital.", guide: '/posts/dette-etats-05-appels-marge/' },
      { sigle: 'CCP', nom: 'Central Counterparty (contrepartie centrale)', def: "Chambre de compensation qui s'interpose entre acheteur et vendeur, devenant contrepartie de chaque transaction. Réduit le risque de contrepartie et organise la gestion de défaut, au prix d'appels de marge plus systématiques." },
      { sigle: 'Appel de marge', nom: 'Margin call', def: "Demande de cash ou de collatéral supplémentaire adressée à un participant lorsque la valeur ou le risque de sa position évolue. Elle peut correspondre à une marge de variation, qui règle ou garantit l’exposition courante selon le contrat, ou à un relèvement de la marge initiale destinée à couvrir une perte potentielle en cas de défaut.", guide: '/guides/lire-les-swaps-de-taux/' },
      { sigle: 'Marge initiale', nom: 'Initial margin (IM)', def: "Cash ou titres liquides déposés à l'ouverture et pendant la vie d'une position pour couvrir la perte potentielle qui pourrait survenir durant la fermeture d'un participant défaillant. Son niveau dépend du risque, de la volatilité et des compensations reconnues dans le portefeuille.", guide: '/guides/lire-les-swaps-de-taux/' },
      { sigle: 'Marge de variation', nom: 'Variation margin (VM)', def: "Transfert lié à la variation de valeur d’une position, qui règle ou garantit l’exposition courante selon le contrat. Sur les dérivés compensés, il intervient généralement en espèces. Son encaissement peut être décalé par rapport au paiement exigé sur une autre position.", guide: '/guides/lire-les-swaps-de-taux/' },
      { sigle: 'Membre compensateur', nom: 'Clearing member', def: "Établissement membre d'une contrepartie centrale qui règle les marges et obligations de ses propres positions et de celles de ses clients. Si un client ne paie pas un appel de marge, le membre reste redevable envers la chambre et porte un risque de liquidité de substitution.", guide: '/guides/lire-les-swaps-de-taux/' },
      { sigle: 'COT', nom: 'Commitments of Traders', def: "Relevé hebdomadaire de la CFTC détaillant, par catégorie d'intervenant, les positions ouvertes sur les marchés à terme américains. Publié le vendredi à 15 h 30 heure de New York, sur données arrêtées au mardi précédent, soit un décalage de trois jours." },
      { sigle: 'Future', nom: 'Contrat à terme', def: "Contrat à terme standardisé, négocié sur un marché organisé et compensé centralement. Il crée une exposition à un sous-jacent avec dépôt de marge et règlements des variations de valeur. Le notionnel sert de référence : ouvrir une vente à terme n’en procure pas le montant en espèces. Le contrat prévoit une livraison ou un règlement monétaire à l’échéance.", guide: '/posts/dette-etats-03-acheteurs-credit/' },
      { sigle: 'Open interest', nom: 'Position ouverte', def: "Nombre total de contrats à terme ouverts et non encore dénoués à un instant donné. Le total des positions longues y égale toujours le total des positions courtes. Masse que le COT répartit entre catégories de traders." },
      { sigle: 'Option', nom: 'Option (call / put)', def: "Contrat donnant le droit, non l'obligation, d'acheter (call) ou de vendre (put) un actif à un prix fixé jusqu'à une échéance. L'acheteur paie une prime ; le vendeur l'encaisse et supporte le risque. Le comportement de couverture des vendeurs d'options, souvent des teneurs de marché, influence fortement le sous-jacent.", guide: '/guides/lire-le-gamma-des-dealers/' },
      { sigle: 'Delta', nom: 'Delta', def: "Sensibilité du prix d'une option à une variation du sous-jacent : un delta de 0,5 signifie que l'option gagne 0,50 pour un mouvement de 1 du sous-jacent. Les teneurs de marché neutralisent leur delta en achetant ou vendant le sous-jacent, d'où des flux de couverture mécaniques.", guide: '/guides/lire-le-gamma-des-dealers/' },
      {"sigle": "Or non alloué", "nom": "Compte d’or sans barres individualisées", "def": "Créance en or sur la contrepartie d’un compte. Le titulaire a droit à une quantité de métal selon le contrat, sans identification de barres particulières. Les règles du FMI permettent à une autorité monétaire de l’inclure dans ses réserves si les conditions de livraison et de disponibilité sont remplies.", "guide": "/posts/or-argentin-londres-couverture-bcra/"},
      {"sigle": "Collar", "nom": "Couverture par plancher et plafond", "def": "Couverture qui associe une option de vente achetée fixant un plancher et une option d’achat vendue fixant un plafond. Sur la quantité couverte, le détenteur se protège contre la baisse sous le premier seuil et cède la hausse au-dessus du second. Un coût initial nul désigne l’équilibre des primes à la signature.", "guide": "/posts/or-argentin-londres-couverture-bcra/"},
      { sigle: 'Gamma', nom: 'Gamma', def: "Vitesse à laquelle le delta d'une option change quand le sous-jacent bouge. Maximal près du prix d'exercice et à l'approche de l'échéance. Un gamma élevé oblige les teneurs de marché à réajuster sans cesse leur couverture, ce qui peut amortir ou amplifier les mouvements selon le sens de leur position.", guide: '/guides/lire-le-gamma-des-dealers/' },
      { sigle: 'GEX', nom: 'Gamma Exposure', def: "Estimation du gamma net que les teneurs de marché doivent couvrir sur un indice. Un GEX positif (dealers longs gamma) tend à étouffer la volatilité ; un GEX négatif (dealers courts gamma) l'amplifie. Le niveau où il bascule, le « gamma flip », est un repère suivi de près.", guide: '/guides/lire-le-gamma-des-dealers/' },
      { sigle: '0DTE', nom: 'Zero Days to Expiration', def: "Options qui expirent le jour même. Leur essor en a fait une part majeure du volume d'options sur le S&P 500, de l'ordre de 40 à 50 %. Leur gamma très concentré force une couverture des dealers en temps réel, devenue un moteur dominant des mouvements intrajournaliers.", guide: '/guides/lire-le-gamma-des-dealers/' },
      { sigle: 'Teneur de marché', nom: 'Market maker', def: "Intermédiaire qui cote en continu des prix d'achat et de vente et se tient prêt à prendre l'autre côté des transactions. Sur les options, il vend souvent au public et couvre son exposition dans le sous-jacent, transformant les flux d'options en flux mécaniques sur l'actif lui-même.", guide: '/guides/lire-le-gamma-des-dealers/' },
      { sigle: 'Put/call ratio', nom: 'Ratio put/call', def: "Rapport entre le volume, ou la position ouverte, des puts et des calls. Au-dessus de 1, les paris baissiers dominent ; en dessous, les paris haussiers. Indicateur de sentiment, à manier avec prudence : un volume élevé ne dit pas dans quel sens les dealers sont positionnés.", guide: '/guides/lire-le-gamma-des-dealers/' },
      { sigle: 'Gamma squeeze', nom: 'Compression par le gamma', def: "Boucle de couverture possible lorsque des teneurs de marché courts gamma achètent le sous-jacent à mesure que le cours monte. L’effet dépend de la taille des ordres et de la liquidité.", guide: '/guides/lire-le-gamma-des-dealers/' },
      { sigle: 'CFTC', nom: 'Commodity Futures Trading Commission', def: "Régulateur américain des marchés de dérivés et de matières premières. Publie le rapport de positionnement « Commitment of Traders »." },
      {"sigle": "Lettre no-action", "nom": "Position conditionnelle des services de la CFTC", "def": "Dans le cadre de la CFTC, position écrite des services indiquant qu’ils ne recommanderont pas de poursuites pour des obligations et circonstances déterminées, sous les conditions précisées. Sa portée dépend des faits exposés et peut être modifiée ou retirée. Elle ne lie pas la Commission et ne constitue pas une conclusion générale sur la légalité du contrat.", "guide": "/posts/kalshi-trump-jr-cftc-enquete-represailles/"},
      {"sigle": "Autocertification d’un produit", "nom": "Dépôt de conformité auprès de la CFTC", "def": "Procédure prévue par la règle 40.2 de la CFTC permettant à une place enregistrée de soumettre un produit pour négociation en certifiant sa conformité. Le dépôt comprend ses modalités et une analyse étayée. Cette voie se distingue d’une demande d’approbation expresse ; la CFTC peut demander des éléments supplémentaires et conserve ses pouvoirs de contrôle.", "guide": "/posts/kalshi-trump-jr-cftc-enquete-represailles/"},
      { sigle: 'Marché prédictif', nom: 'Prediction market', def: "Marché où s’échangent des contrats dont le paiement dépend de l’issue d’un événement défini. Le prix peut s’interpréter comme une probabilité implicite, sous les contraintes de liquidité, de frais et de résolution. Le régime juridique dépend du contrat, de l’entité qui le propose, du pays et du client ; un agrément américain ne donne pas un droit d’accès en France.", guide: '/posts/polymarket-europe-paris-produits-financiers/' },
      { sigle: 'Wash trading', nom: 'Transactions produisant une activité apparente', def: 'Transactions structurées pour donner l’apparence d’achats et de ventes de marché en neutralisant le risque ou la concurrence sur les prix. Leur qualification dépend notamment de l’intention et du contrôle des comptes. Un croisement accidentel d’ordres indépendants ou une position finale nulle ne suffit pas à conclure à une manipulation ; les règles applicables dépendent du marché et de la juridiction.', guide: '/posts/fifa-predictstreet-volume-wash-trading/' },
      { sigle: 'Slippage', nom: 'Écart entre prix de référence et prix exécuté', def: 'Écart entre un prix de référence précisé et le prix réellement obtenu à l’exécution, éventuellement moyen pour plusieurs exécutions partielles. Il dépend notamment des quantités disponibles et des mouvements de prix pendant le traitement de l’ordre. Il peut être favorable ou défavorable et se distingue des frais facturés.', guide: '/posts/fifa-predictstreet-volume-wash-trading/' },
      { sigle: 'MNPI', nom: 'Material Non-Public Information', def: "Information importante non publique : toute donnée susceptible d'influencer un cours et non encore diffusée au marché. Sa négociation par un initié fonde le délit d'initié en droit boursier américain. Le concept, taillé pour l'initié d'entreprise, s'applique mal aux détenteurs du script d'un événement politique, angle mort exposé par les marchés prédictifs." },
      { sigle: 'Course à la latence', nom: 'Latency race', def: "Compétition des acteurs de marché pour recevoir et traiter l'information quelques microsecondes avant les autres : colocation des serveurs dans les data centers des bourses, flux de données premium, liaisons micro-ondes. Quelques millisecondes d'avance sur une nouvelle qui bouge les prix se convertissent mécaniquement en gains pour le trading algorithmique." },
      { sigle: 'OFAC', nom: 'Office of Foreign Assets Control', def: "Bureau du Trésor américain chargé d'appliquer les sanctions économiques (gel d'avoirs, listes noires).", guide: '/guides/ofac-sdn-list/' },
      { sigle: 'SDN List', nom: 'Specially Designated Nationals and Blocked Persons List', def: "Liste de l'OFAC recensant les personnes et entités avec lesquelles tout ressortissant américain a interdiction de traiter, et dont les avoirs sous juridiction américaine sont gelés.", guide: '/guides/ofac-sdn-list/' },
      { sigle: 'Sanctions secondaires', nom: 'Pression américaine sur une personne étrangère', def: "Mesures qui placent une personne ou une banque non américaine devant un choix : cesser certaines opérations avec une cible sanctionnée ou perdre un accès important aux États-Unis, notamment aux comptes correspondants en dollars. Elles ne créent pas une interdiction universelle ; elles utilisent l'accès au marché et au système financier américains comme moyen de contrainte.", guide: '/posts/iran-jusqu-ou-bessent-peut-fermer-le-dollar/' },
      { sigle: 'IEEPA', nom: 'International Emergency Economic Powers Act', def: "Loi américaine de 1977 accordant au président des pouvoirs économiques d’urgence face à certaines menaces d’origine étrangère. Elle sert notamment de base à des sanctions et à des restrictions sur les transactions. Le 20 février 2026, la Cour suprême a jugé qu’elle n’autorise pas le président à imposer des droits de douane. Cette décision porte sur l’IEEPA, pas sur toutes les autres bases légales des tarifs américains." },
      { sigle: 'Subpoena', nom: 'Injonction de témoigner ou de produire des pièces', def: 'Aux États-Unis, cet acte oblige son destinataire à témoigner ou à remettre des documents ou des objets. Une entreprise peut recevoir une telle demande parce qu’elle détient des pièces utiles à une enquête qui vise un tiers.', guide: '/posts/nvidia-jensen-huang-2023-maison-blanche/' },
      { sigle: 'PAC', nom: 'Comité d’action politique américain', def: 'Un Political Action Committee collecte et dépense de l’argent pour soutenir des candidats ou des causes. Un PAC lié à une entreprise peut verser des dons aux campagnes dans les limites fédérales. Ses fonds électoraux proviennent de contributions volontaires. L’entreprise peut payer ses frais de fonctionnement.', guide: '/posts/nvidia-huang-anthropic-financement-senat/' },
      { sigle: 'Conflit d’intérêts', nom: 'Intérêt privé et exercice d’une responsabilité', def: 'Situation où un intérêt privé peut peser sur une décision que l’on doit prendre dans l’intérêt d’une institution ou du public. Pour les responsables fédéraux américains couverts par le 18 USC § 208, la règle vise notamment la participation à un dossier qui touche certains intérêts financiers personnels ou imputés. Le retrait du dossier, la cession ou une dérogation écrite peuvent modifier le périmètre des décisions permises.', guide: '/posts/nvidia-huang-congres-trump-lutnick/' },
      { sigle: 'Contrôle export', nom: 'Export control', def: "Restriction administrative imposée à l'exportation de biens, logiciels ou technologies sensibles. Dans les semi-conducteurs, il vise notamment les puces de calcul avancé, les équipements de fabrication, les logiciels de conception et certains usages militaires ou de supercalcul.", guide: '/posts/nvidia-trump-alerte-sommet/' },
      {"sigle": "TPP agrégé", "nom": "Performance totale de calcul agrégée", "def": "Somme des performances réglementaires TPP des circuits ou équipements appartenant aux catégories visées par les règles américaines de contrôle export. Le TPP combine la performance théorique de calcul et la largeur en bits des opérations. La règle américaine publiée le 19 novembre 2026 précise comment l’agréger pour les équipements couverts d’un centre ou de centres reliés. Son calcul demande les caractéristiques techniques précises des matériels.", "guide": "/posts/nvidia-bis-acces-distant-controles-cloud/"},
      { sigle: 'Présomption d’innocence', nom: 'Preuve de la culpabilité en matière pénale', def: 'Principe selon lequel une personne est tenue pour innocente jusqu’à l’établissement légal de sa culpabilité. À Taïwan, l’article 154 du Code de procédure pénale maintient cette présomption jusqu’à une condamnation définitive et exige que les faits constitutifs de l’infraction soient établis par des preuves. La poursuite, les conditions de liberté provisoire et le jugement de la culpabilité répondent à des objets différents.', guide: '/posts/nvidia-taiwan-demarches-politiques-proces-serveurs/' },
      {
        sigle: 'Utilisateur final', nom: 'End-user dans les règles américaines EAR',
        def: 'Dans les règles américaines EAR, personne située à l’étranger qui reçoit et utilise finalement les biens, logiciels ou technologies exportés ou réexportés. Elle peut être l’acheteur ou le destinataire final. Le transitaire et les autres intermédiaires remplissent des rôles distincts. Identifier cet utilisateur demande de suivre l’opération au-delà de la seule adresse de livraison.',
        guide: '/posts/nvidia-trump-alerte-sommet/',
      },
      { sigle: 'IDIQ', nom: 'Contrat américain à livraisons et quantités indéterminées', def: 'Un acheteur public fixe un minimum de commandes et un plafond sur une période donnée. Il précise les quantités et les dates de livraison au fil des bons de commande. Plusieurs titulaires peuvent partager un même plafond.', guide: '/posts/cdw-mubadala-marches-informatiques-faa/' },
      { sigle: 'CUSIP', nom: 'Identifiant d’un titre financier', def: 'Code de neuf caractères qui permet de retrouver un titre dans plusieurs déclarations, même si les gérants abrègent différemment le nom de la société. Dans un formulaire 13F, la colonne réservée aux options aide à distinguer les actions des contrats qui portent sur elles.', guide: '/posts/erreurs-13f-portefeuilles/' },
      { sigle: '13F', nom: 'Formulaire 13F', def: "Relevé trimestriel exigé par la SEC des gérants institutionnels qui atteignent le seuil de 100 millions de dollars de titres éligibles sous gestion discrétionnaire. Il présente une partie de leurs placements à la clôture du trimestre. Le délai de dépôt est en général de 45 jours.", guide: '/guides/analyser-13f-sec/' },
      { sigle: 'Form 4', nom: 'Statement of Changes in Beneficial Ownership', def: "Formulaire remis à la SEC, en général sous deux jours ouvrés, par les dirigeants, administrateurs et certains actionnaires détenant plus de 10 % d’une catégorie de titres. Le code P désigne un achat en Bourse ou de gré à gré. La colonne D ou I précise si la détention est directe ou indirecte.", guide: '/guides/analyser-form-4-sec/' },
      { sigle: '13D', nom: 'Schedule 13D', def: "Déclaration SEC de franchissement de 5 % du capital avec intention d'influence ou de contrôle. Formulaire long de l'activiste ; sa rubrique 4 expose les projets visant la société.", guide: '/guides/13d-vs-13g-sec/' },
      { sigle: '13G', nom: 'Schedule 13G', def: "Version courte du 13D, réservée aux détenteurs passifs et aux institutionnels qualifiés au-delà de 5 % du capital. Le passage du 13G au 13D signale un passage à l'action.", guide: '/guides/13d-vs-13g-sec/' },
      { sigle: '10-K', nom: 'Formulaire 10-K', def: "Rapport annuel d'une société cotée américaine déposé auprès de la SEC : activité, facteurs de risque, comptes audités et discussion de la direction. Le document public le plus complet sur une entreprise.", guide: '/guides/lire-le-10-k-sec/' },
      { sigle: 'EDGAR', nom: 'Electronic Data Gathering, Analysis, and Retrieval', def: "Base de données publique de la SEC où sont déposés tous les documents réglementaires (10-K, 13F, S-1)." },
      { sigle: 'BLS', nom: 'Bureau of Labor Statistics', def: "Agence statistique américaine du travail. Publie le CPI, l'emploi, et les indices de prix import/export." },
      { sigle: 'CLARITY', nom: 'CLARITY Act', def: "Projet de loi américain visant notamment à répartir les compétences sur les actifs numériques entre la SEC et la CFTC. Il faut distinguer le texte adopté par une chambre, les compromis proposés et une loi promulguée : un vote de procédure ne crée pas à lui seul de nouvelles obligations.", guide: '/posts/clarity-apres-le-vote-49-50/' },
      { sigle: 'Clôture', nom: 'Cloture au Sénat américain', def: "Procédure limitant le débat au Sénat. Pour la législation ordinaire, la règle générale exige les trois cinquièmes des sénateurs dûment choisis et assermentés, soit 60 lorsque les 100 sièges sont pourvus. Une clôture sur la motion permettant d’examiner un projet reste distincte du vote d’adoption de ce projet. D’autres procédures et exceptions existent.", guide: '/posts/clarity-apres-le-vote-49-50/' },
      { sigle: 'GENIUS', nom: 'GENIUS Act', def: "Loi fédérale américaine sur les stablecoins de paiement, promulguée le 18 juillet 2025, qui prévoit un régime d’agrément, de réserves et de contrôle des émetteurs. Son article 20 fixe l’entrée en vigueur à la première de ces dates : le 18 janvier 2027 ou 120 jours après l’adoption de règlements d’application finaux par les régulateurs fédéraux compétents.", guide: '/guides/stablecoins-genius-act/' },
      { sigle: 'NASAA', nom: 'North American Securities Administrators Association', def: "Association des régulateurs boursiers des États américains, du Canada et du Mexique." },
      { sigle: 'USAID', nom: 'U.S. Agency for International Development', def: "Agence américaine pour le développement international, en charge de l'aide étrangère." },
      { sigle: 'SWIFT', nom: 'Society for Worldwide Interbank Financial Telecommunication', def: 'Réseau de messagerie financière sécurisée qui transmet des instructions entre établissements. Swift n’est pas une banque : il ne détient pas les fonds et ne gère pas les comptes de ses clients. Le transfert et le règlement relèvent des établissements et des infrastructures concernés. Une déconnexion de la messagerie se distingue d’un gel d’avoirs ou d’une interdiction de transaction, dont le champ dépend du droit applicable.', guide: '/posts/a7-banques-detour-paiements-russes/' },
      { sigle: 'CIPS', nom: 'Cross-Border Interbank Payment System', def: "Infrastructure chinoise de paiement, compensation et règlement transfrontalier en renminbi. À la différence de SWIFT, qui est surtout un réseau de messagerie financière multidevise, CIPS traite et règle des paiements en RMB ; leurs volumes ne mesurent donc pas une part de marché contre SWIFT.", guide: '/posts/renminbi-zone-monetaire-asie/' },
      { sigle: 'FSOC', nom: 'Financial Stability Oversight Council', def: "Conseil américain de supervision de la stabilité financière. Peut désigner des non-banques comme systémiques." },
      { sigle: 'FHFA', nom: 'Federal Housing Finance Agency', def: "Régulateur fédéral américain du financement du logement, créé par la loi HERA du 30 juillet 2008. Il supervise Fannie Mae, Freddie Mac et les douze Federal Home Loan Banks, et exerce depuis septembre 2008 la tutelle des deux premières. Sa double casquette de superviseur et de gestionnaire est au coeur du débat sur la sortie de tutelle.", guide: '/posts/privatisation-fannie-freddie-garantie-non-ecrite/' },
      { sigle: 'OFR', nom: 'Office of Financial Research', def: "Bureau de recherche financière rattaché au Trésor américain. Produit données et analyses sur les risques systémiques." },
      {"sigle": "Form PF", "nom": "Déclaration réglementaire confidentielle sur les fonds privés", "def": "Déclaration confidentielle transmise à la SEC par certains conseillers en investissement sur les fonds privés qu’ils gèrent. Le contenu et la fréquence dépendent du type de fonds, des actifs gérés et des règles applicables. Les informations portent notamment sur les actifs, les emprunts et les expositions. Ce reporting réglementaire se distingue d’une enquête volontaire sur les conditions de prêt.", "guide": "/posts/credit-prive-fed-enquete-nouveaux-prets/"},
      {
        sigle: 'Soutien public implicite', nom: 'Intervention anticipée des pouvoirs publics',
        def: 'Hypothèse selon laquelle les pouvoirs publics interviendraient pour éviter des pertes aux créanciers d’une banque en difficulté. Une agence peut en tenir compte dans sa note, même en l’absence de garantie contractuelle.',
        guide: '/posts/bce-banques-soutien-public-implicite/',
      },
      { sigle: "CET1", nom: "Common Equity Tier 1", def: "Fonds propres réglementaires de la meilleure qualité, comprenant notamment les actions ordinaires et les bénéfices conservés, après ajustements prudentiels. Le ratio CET1 rapporte ce montant aux actifs pondérés du risque ; le capital et son ratio sont deux grandeurs distinctes.", guide: "/guides/lire-la-solidite-d-une-banque/" },
      { sigle: "AT1", nom: "Additional Tier 1", def: "Fonds propres réglementaires additionnels de catégorie 1. Instruments subordonnés et perpétuels dont les distributions peuvent être annulées et le principal converti ou réduit selon les conditions applicables. Le Tier 1 réunit CET1 et AT1 ; leur capacité à absorber une perte dépend de mécanismes distincts.", guide: "/posts/ubs-capital-filiales-etrangeres-double-levier/" },
      { sigle: "Double levier", nom: "Double leverage", def: "Financement du capital d’une filiale en partie par de la dette portée par sa maison mère. La filiale reçoit des fonds propres, tandis que la maison mère conserve une dette à rembourser. Une baisse de valeur de la participation peut ainsi réduire le capital de la maison mère.", guide: "/posts/ubs-capital-filiales-etrangeres-double-levier/" },
      { sigle: 'DFAST', nom: 'Dodd-Frank Act Stress Test', def: "Volet quantitatif du test de résistance annuel de la Fed, issu de la loi Dodd-Frank : la banque survivrait-elle à une récession sévère en gardant ses fonds propres au-dessus des minimums ? La Fed projette pertes, revenus et ratio CET1 sur neuf trimestres.", guide: '/guides/lire-un-stress-test-bancaire/' },
      { sigle: 'CCAR', nom: 'Comprehensive Capital Analysis and Review', def: "Volet du test de résistance de la Fed portant sur la planification du capital : la banque peut-elle verser dividendes et rachats d'actions tout en restant solide sous stress ? Adossé au DFAST, il en tire le coussin de fonds propres de stress (SCB).", guide: '/guides/lire-un-stress-test-bancaire/' },
      { sigle: 'SCB', nom: 'Stress Capital Buffer', def: "Exigence américaine de fonds propres propre à chaque banque, avec un plancher de 2,5 %. Elle combine la baisse du ratio CET1 sous stress et un complément pour les dividendes prévus rapportés aux actifs pondérés en fonction des risques.", guide: '/guides/lire-un-stress-test-bancaire/' },
      { sigle: 'PPNR', nom: 'Pre-Provision Net Revenue', def: "Revenu net avant provisions : ce qu'une banque gagne avant de passer des provisions pour pertes. Dans un test de résistance, c'est le premier coussin qui absorbe les pertes avant que le capital ne soit entamé ; un PPNR solide protège le CET1.", guide: '/guides/lire-un-stress-test-bancaire/' },
      { sigle: 'LCR', nom: 'Liquidity Coverage Ratio', def: "Ratio de liquidité à 30 jours issu de Bâle III. Il rapporte le stock d'actifs liquides de haute qualité (HQLA) aux sorties nettes de trésorerie prévues dans un scénario de stress de 30 jours. Le minimum de 100 % s'applique en régime normal ; les autorités peuvent autoriser l'utilisation du coussin en période de stress.", guide: '/guides/lire-la-solidite-d-une-banque/' },
      { sigle: 'HQLA', nom: 'High-Quality Liquid Assets', def: "Actifs liquides de haute qualité reconnus dans le numérateur du LCR : espèces, réserves de banque centrale, dette souveraine de haute qualité et, sous limites et décotes, certains autres titres liquides. Leur éligibilité dépend du cadre prudentiel applicable.", guide: '/guides/lire-la-solidite-d-une-banque/' },
      { sigle: 'NSFR', nom: 'Net Stable Funding Ratio', def: "Ratio de financement stable net issu de Bâle III, calculé sur un horizon d'un an. Il rapporte les ressources stables disponibles au besoin de financement stable afin de limiter une dépendance excessive aux financements de gros à court terme. Son minimum est de 100 % en régime normal.", guide: '/guides/lire-la-solidite-d-une-banque/' },
      { sigle: 'Bâle III', nom: 'Accords de Bâle III', def: "Cadre prudentiel international adopté après la crise de 2008 par le Comité de Bâle, imposant aux banques des minimums de fonds propres (CET1 à 4,5 % des actifs pondérés du risque, plus des coussins), de liquidité (LCR) et de financement stable (NSFR). Sa dernière étape, le « Bâle III endgame », a fait l'objet d'une re-proposition américaine allégée en mars 2026.", guide: '/guides/lire-la-solidite-d-une-banque/' },
      { sigle: 'APR', nom: 'Actifs pondérés du risque', def: "Risk-weighted assets : total des actifs d'une banque pondérés selon leur risque estimé, un prêt risqué comptant davantage qu'une obligation d'État. Dénominateur des ratios de fonds propres comme le CET1 ; leur mode de calcul, plus ou moins favorable, est un enjeu central des accords de Bâle.", guide: '/guides/lire-la-solidite-d-une-banque/' },
      { sigle: 'AOCI', nom: 'Accumulated Other Comprehensive Income', def: "Poste des fonds propres qui accumule certains gains et pertes latents, dont ceux sur les titres classés disponibles à la vente (AFS). Les plus grandes banques doivent l'inclure dans leur CET1 ; une dérogation a longtemps permis à d'autres de l'en exclure, masquant des pertes latentes comme chez SVB. La réforme américaine de 2026 étend son intégration.", guide: '/guides/lire-la-solidite-d-une-banque/' },
      { sigle: 'HTM / AFS', nom: 'Held-to-Maturity / Available-for-Sale', def: "Deux modes de comptabilisation des titres d'une banque. Les titres détenus jusqu'à l'échéance (HTM) sont inscrits au coût, leurs pertes latentes restant invisibles au bilan ; les titres disponibles à la vente (AFS) sont réévalués au prix de marché via l'AOCI. Classer en HTM permet de dissimuler des moins-values tant qu'on ne vend pas, le piège fatal à SVB.", guide: '/guides/lire-la-solidite-d-une-banque/' },
      { sigle: 'Ratio de levier', nom: 'Leverage ratio', def: "Ratio prudentiel rapportant les fonds propres Tier 1 à une mesure des expositions qui inclut le bilan et certains engagements hors bilan, sans pondération par le risque. Il complète les ratios calculés sur les actifs pondérés. Le seuil applicable dépend de la juridiction, de l’établissement et des coussins requis ; le SLR et l’eSLR désignent des exigences américaines spécifiques.", guide: '/guides/lire-la-solidite-d-une-banque/' },
      { sigle: 'SLR', nom: 'Supplementary Leverage Ratio', def: "Ratio de levier supplémentaire américain : fonds propres Tier 1 divisés par l’exposition de levier totale, incluant certains engagements hors bilan. Le minimum est de 3 % pour les organisations bancaires des catégories I à III. Depuis le 1er avril 2026, l’eSLR ajoute aux G-SIBs américains un coussin égal à la moitié de leur surcharge systémique selon la méthode 1. Pour les filiales de dépôt visées, ce coussin est plafonné à 1 point de pourcentage. Ces exigences s’appliquent parallèlement aux ratios pondérés du risque.", guide: '/posts/dette-etats-02-bilan-intermediaires/' },
      { sigle: 'RBC', nom: 'Risk-Based Capital', def: "Dispositif prudentiel américain qui évalue les besoins en capital d’un assureur selon ses risques. Pour l’assurance-vie, le calcul agrège notamment les risques de placements, de souscription, de taux, d’activité et ceux liés aux filiales, en tenant compte de leurs dépendances. Le ratio RBC rapporte le capital ajusté total au niveau de contrôle autorisé (ACL), utilisé pour les seuils d’intervention. Un facteur appliqué à un actif constitue une étape de ce calcul.", guide: '/guides/lire-la-solidite-d-un-assureur-vie/' },
      {"sigle": "G-SIB", "nom": "Global Systemically Important Bank", "def": "Banque d’importance systémique mondiale figurant dans la liste annuelle du Conseil de stabilité financière. Son score combine cinq catégories d’importance relative et détermine, sous réserve du jugement prudentiel, une surcharge de CET1 sur les actifs pondérés du risque. Il mesure les conséquences possibles d’une défaillance, et non sa probabilité. Les montants de capital requis sont des stocks, distincts des coûts annuels.", "guide": "/posts/banques-prix-photo-31-decembre/"},
      { sigle: 'MNI', nom: 'Net interest margin', def: "Marge nette d'intérêt : écart entre ce qu'une banque gagne sur ses prêts et titres et ce qu'elle paie sur ses dépôts et financements, rapporté à ses actifs productifs. Cœur du modèle de banque de détail et métrique la plus scrutée des résultats, souvent plus révélatrice que le bénéfice par action. Le revenu correspondant est le produit net d'intérêts (net interest income, NII).", guide: '/guides/lire-la-solidite-d-une-banque/' },
      { sigle: 'FDIC', nom: 'Federal Deposit Insurance Corporation', def: "Agence fédérale américaine qui assure les dépôts éligibles jusqu’à 250 000 dollars par déposant, par banque assurée et par catégorie de détention des comptes. Les dépôts d’une même catégorie dans une même banque s’additionnent pour ce plafond ; les cryptoactifs sont exclus. Elle peut aussi administrer la résolution d’une banque en faillite.", guide: "/posts/fdic-valorisations-faillites-banques-2023/" },
      { sigle: 'OCC', nom: 'Office of the Comptroller of the Currency', def: "Régulateur bancaire fédéral américain qui agrée et supervise les banques nationales. Le GENIUS Act lui attribue notamment l’agrément et la supervision des émetteurs fédéraux qualifiés de stablecoins de paiement ; ce nouveau régime suit le calendrier d’entrée en vigueur de la loi.", guide: '/guides/qui-applique-le-genius-act/' },
      { sigle: 'NCUA', nom: 'National Credit Union Administration', def: "Agence fédérale qui agrée et supervise les credit unions américaines et garantit leurs dépôts. Sous le GENIUS Act, elle régule les émetteurs de stablecoins adossés à une credit union." },
      { sigle: 'FinCEN', nom: 'Financial Crimes Enforcement Network', def: "Cellule de renseignement financier du Trésor américain, chargée de la lutte anti-blanchiment. Sous le GENIUS Act, elle traite les émetteurs agréés comme des institutions financières soumises au Bank Secrecy Act.", guide: '/guides/qui-applique-le-genius-act/' },
      { sigle: 'BSA', nom: 'Bank Secrecy Act', def: "Loi américaine de 1970, socle de la lutte anti-blanchiment. Impose aux institutions financières des programmes de vigilance, d'identification de la clientèle et de déclaration d'opérations suspectes. Le GENIUS Act y assujettit les émetteurs de stablecoins agréés.", guide: '/guides/qui-applique-le-genius-act/' },
      {"sigle": "Correspondance bancaire", "nom": "Services et paiements entre banques", "def": "Relation dans laquelle une banque fournit à une autre des services tels que des comptes, des paiements ou du règlement. Elle permet à la banque cliente de servir ses clients dans une autre devise ou juridiction. Le correspondant évalue sa banque cliente et surveille les opérations selon le risque.", "guide": "/posts/deutsche-bank-wingman-alertes-correspondance/"},
      { sigle: 'AML', nom: 'Anti-Money Laundering', def: "Ensemble des règles, contrôles et procédures de lutte contre le blanchiment et le financement d'activités illicites. Un programme AML combine notamment connaissance du client, surveillance des transactions, escalade interne et déclarations aux autorités. Une alerte AML est un signal à examiner, pas une preuve pénale." },
      { sigle: 'KYC', nom: 'Know Your Customer', def: "Dispositif de connaissance du client : identité, bénéficiaires effectifs, origine des fonds, objet de la relation et profil de risque attendu. Le KYC initial doit être actualisé lorsque de nouvelles informations ou des opérations inhabituelles modifient le risque.", guide: "/posts/dubai-papers-intermediaires-opacite/" },
      { sigle: 'SAR', nom: 'Suspicious Activity Report', def: "Déclaration confidentielle adressée par une institution financière américaine à FinCEN lorsqu'une activité atteint le seuil réglementaire de soupçon. Un SAR aide les autorités à détecter et enquêter ; il n'est ni une accusation, ni une condamnation, ni la preuve que la totalité des montants signalés est criminelle." },
    ],
  },
  {
    titre: 'Économie numérique & données',
    accent: 'var(--color-signal)',
    entries: [
      {
        sigle: 'DNS', nom: 'Système de noms de domaine',
        def: 'Système distribué qui associe des noms de domaine à des données, dont les adresses IP nécessaires pour joindre des serveurs. L’appareil interroge généralement un résolveur, qui répond depuis son cache ou consulte les serveurs du DNS. La connexion au service intervient ensuite.',
        guide: '/posts/quad9-france-bein-blocage-dns/',
      },
      {
        sigle: 'Blocage dynamique', nom: 'Injonction dont le périmètre évolue après la décision',
        def: 'Mesure judiciaire dont la liste des services visés peut être mise à jour sans saisir à nouveau le juge pour chaque nom. En France, le code du sport prévoit la notification par l’Arcom de services de retransmission illicite identifiés après le jugement, dans les conditions et les délais de la mesure.',
        guide: '/posts/quad9-france-bein-blocage-dns/',
      },
      {"sigle": "AI washing", "nom": "Communication trompeuse sur l’usage de l’IA", "def": "Communication fausse ou trompeuse sur l’usage ou les capacités de l’intelligence artificielle. La SEC a employé le terme dans des affaires concernant des conseillers en investissement. Son application à une entreprise ou à une restructuration exige d’examiner les affirmations précises et les preuves disponibles.", "guide": "/posts/licenciements-ia-delocalisations-qantas-ai-washing/"},
      {"sigle": "Responsable du traitement", "nom": "Qui décide de l’usage des données", "def": "Organisme ou personne qui détermine pourquoi et comment des données personnelles sont traitées. Plusieurs organismes peuvent prendre ces décisions ensemble. La personne concernée peut alors exercer ses droits auprès de chacun pour le traitement en commun.", "guide": "/posts/eurostar-qui-recoit-vos-donnees/"},
      {"sigle": "Sous-traitant RGPD", "nom": "Traitement de données pour le compte d’un tiers", "def": "Organisme ou personne qui traite des données personnelles pour le compte du responsable et sur ses instructions. Le recours à un autre sous-traitant nécessite une autorisation écrite préalable, spécifique ou générale. Un fournisseur qui décide lui-même des finalités et des moyens devient responsable de ce traitement.", "guide": "/posts/eurostar-qui-recoit-vos-donnees/"},
      {"sigle": "Rejeu de session", "nom": "Restitution d’un parcours de navigation enregistré", "def": "Restitution du parcours d’une personne sur un site web ou une application à partir d’éléments enregistrés : pages, clics, défilements ou saisies selon l’outil et ses réglages. Certaines solutions web reconstruisent la page à partir d’événements structurés. La collecte effective, le masquage et les accès aux enregistrements dépendent du dispositif déployé.", "guide": "/posts/rejeu-session-valeur-visite/"},
      {"sigle": "Masquage avant envoi", "nom": "Transformer une donnée avant sa transmission", "def": "Remplacement ou suppression d’une valeur dans le navigateur avant son envoi au service de collecte. Le contrôle porte sur chaque canal : contenu de la page, adresse, propriétés ou événements peuvent suivre des règles différentes. Une valeur écartée d’un flux peut rester accessible ailleurs dans la page. Le mot masquage recouvre aussi des protections avec conservation de la donnée ; préciser le mécanisme permet d’évaluer l’exposition.", "guide": "/posts/rejeu-session-valeur-visite/"},
      {"sigle": "Périmètre de validation", "nom": "Éléments et conditions couverts par une validation technique", "def": "Étendue réelle des éléments et conditions examinés lors d’une validation. Dans le programme CMVP du NIST, le certificat identifie le module cryptographique, sa version et, le cas échéant, son environnement d’exploitation. La politique de sécurité précise les fonctions et conditions d’usage. Intégrer ce module dans un produit ne valide automatiquement ni le produit complet ni sa bonne utilisation du module. La portée d’une garantie se vérifie donc dans ses documents de validation.", "guide": "/posts/chiffrement-charge-preuve-acces-messages/"},
      {"sigle": "EPOC", "nom": "Certificat d’injonction européenne de production", "def": "Certificat qui transmet une injonction européenne de production de preuves électroniques au destinataire prévu par le règlement (UE) 2023/1543. Il porte les informations nécessaires à l’identification de la demande et des autorités compétentes. Sa réception déclenche les délais de l’article 10, avec des branches selon la notification et l’urgence. La production porte sur les données détenues par le fournisseur ou pour son compte ; le règlement préserve une distinction entre leur remise et leur déchiffrement.", "guide": "/posts/chiffrement-autres-chemins-enquete-preuve/"},
      {"sigle": "Chaîne de conservation de la preuve", "nom": "Traçabilité des manipulations d’un élément de preuve", "def": "Procédures et traces permettant de suivre un élément de preuve au fil de sa collecte, de ses transferts, de son stockage et de son analyse. Pour des données numériques, elles servent à documenter la provenance, les manipulations et la préservation de l’intégrité. La validation des outils et la possibilité de reproduire les opérations complètent cette traçabilité. La valeur juridique des éléments dépend également des règles applicables au dossier.", "guide": "/posts/chiffrement-autres-chemins-enquete-preuve/"},
      {"sigle": "Remédiation", "nom": "Reprise de contrôle d’un système après une cyberattaque", "def": "Ensemble d’actions visant à reprendre le contrôle d’un système compromis et à rétablir un fonctionnement suffisamment sûr. La démarche associe notamment l’endiguement de l’intrusion, l’éviction de l’attaquant, l’éradication de ses moyens de persistance et la reconstruction. Les sauvegardes et les actifs restaurés doivent être vérifiés. Le rétablissement du service et le sort des informations déjà copiées à l’extérieur demandent des examens distincts.", "guide": "/posts/chiffrement-acces-detourne-cout-cyberattaque/"},
      {"sigle": "Risque d’accumulation", "nom": "Pertes simultanées liées à une exposition commune", "def": "Possibilité qu’un même événement provoque des pertes chez plusieurs assurés, notamment lorsqu’ils dépendent d’un service, d’un logiciel ou d’une infrastructure communs. L’assureur peut alors devoir couvrir des sinistres simultanés. L’évaluation demande d’identifier les dépendances et les garanties concernées. Une répartition des montants par taille d’entreprise ne suffit pas à établir que les pertes ont une cause commune.", "guide": "/posts/chiffrement-acces-detourne-cout-cyberattaque/"},
      {"sigle": "Chiffrement côté client", "nom": "Chiffrement effectué avant l’envoi au fournisseur de cloud", "def": "Chiffrement réalisé avant la transmission des données au fournisseur de cloud, depuis l’appareil ou l’environnement du client. Son efficacité pour limiter l’accès du fournisseur dépend de la maîtrise des clés et du logiciel utilisé. Les métadonnées et certaines fonctions de recherche ou de collaboration demandent un examen distinct.", "guide": "/posts/icloud-chiffrement-frontieres-cout-sortie/"},
      {"sigle": "SecNumCloud", "nom": "Qualification de sécurité d’une offre de cloud par l’ANSSI", "def": "Qualification de sécurité délivrée par l’ANSSI à une offre d’informatique en nuage, dans un périmètre défini. L’évaluation porte notamment sur les exigences techniques, juridiques et opérationnelles du référentiel. Une application hébergée sur une offre qualifiée conserve ses propres enjeux de sécurité ; son périmètre, sa configuration et ses usages restent à examiner.", "guide": "/posts/icloud-chiffrement-frontieres-cout-sortie/"},
      {"sigle": "Journal d’audit", "nom": "Trace des événements permettant de vérifier l’usage d’un système", "def": "Enregistrement d’événements utiles à la vérification d’un système : accès, activation d’une fonction, modification de droits ou remise de données. Sa valeur dépend des événements recueillis, de leur datation et de la protection contre les modifications ou suppressions non autorisées. Le stockage séparé et des droits d’administration distincts aident à préserver les traces lorsqu’un système est compromis.", "guide": "/posts/chiffrement-acces-etat-controle-financement/"},
      {"sigle": "Moindre privilège", "nom": "Droits d’accès limités aux besoins d’une tâche", "def": "Principe de sécurité consistant à limiter les accès autorisés à ceux nécessaires aux tâches confiées à une personne ou à un processus. Il s’applique aux données, aux fonctions et aux comptes techniques, y compris pendant la conception et l’exploitation d’un système. Son efficacité dépend des droits réellement appliqués et réexaminés. La séparation des tâches complète ce principe en répartissant certaines fonctions entre plusieurs rôles.", "guide": "/posts/chiffrement-acces-etat-controle-financement/"},
      {"sigle": "Confidentialité persistante", "nom": "Protection des échanges passés après une compromission ultérieure", "def": "Propriété cryptographique qui limite l’effet d’une compromission ultérieure de secrets sur des échanges antérieurs. La garantie dépend du protocole, du mode utilisé et de l’effacement des secrets nécessaires à la reconstitution des anciennes clés. Les historiques conservés ou sauvegardés par l’application ont leur propre protection. La protection des échanges futurs après une compromission relève de la sécurité post-compromission.", "guide": "/posts/chiffrement-messages-appareils-sauvegardes/"},
      {"sigle": "Clé de récupération", "nom": "Secret utilisé pour rétablir l’accès à des données protégées", "def": "Secret utilisé par un service ou une application pour rétablir l’accès à des données protégées. Les copies qu’il permet de lire, les accès nécessaires et les protections complémentaires dépendent de l’architecture. Sa conservation doit être organisée avec celle des sauvegardes et des droits de restauration. Une copie déjà obtenue reste à examiner séparément lors du renouvellement des clés.", "guide": "/posts/chiffrement-messages-appareils-sauvegardes/"},
      {"sigle": "Chiffrement de bout en bout", "nom": "Contenu protégé entre les appareils des interlocuteurs", "def": "Protection d’une communication dont le contenu est chiffré sur l’appareil de départ et déchiffré sur celui du destinataire. Dans cette architecture, le relais qui transporte le message dispose du contenu chiffré. La confidentialité dépend aussi de l’identité des interlocuteurs, de la sécurité des appareils et du traitement des sauvegardes et copies. Des métadonnées peuvent rester accessibles selon le service.", "guide": "/posts/chiffrement-portes-derobees-gouvernement/"},
      {"sigle": "Porte dérobée", "nom": "Accès ajouté pour contourner une protection attendue", "def": "Mécanisme introduit délibérément pour permettre un accès en contournant une protection normalement offerte par un système. Il peut prendre la forme d’une clé supplémentaire, d’une fonction cachée ou d’un autre accès privilégié. Cette intention le distingue d’une vulnérabilité accidentelle. Son périmètre et le risque de détournement dépendent de l’architecture et des contrôles.", "guide": "/posts/chiffrement-portes-derobees-gouvernement/"},
      { sigle: 'Agilité cryptographique', nom: 'Capacité à faire évoluer les mécanismes cryptographiques', def: 'Capacité à remplacer ou adapter les algorithmes cryptographiques dans les protocoles, logiciels, matériels, logiciels intégrés aux équipements et infrastructures, tout en préservant la sécurité et le fonctionnement des services. Sa mise en œuvre tient compte des dépendances entre ces composants et des possibilités de mise à jour.', guide: '/posts/secrets-americains-migration-post-quantique/' },
      {"sigle": "Look-to-book", "nom": "Recherches par réservation", "def": "Rapport entre le nombre de recherches ou de demandes d’offres et le nombre de réservations, sur une même période et un même périmètre. Son interprétation exige de préciser le point de collecte, la définition d’une recherche, le traitement du cache et l’événement compté comme réservation. Un ratio accru peut refléter davantage d’exploration par voyageur ; la conversion par intention de voyage suit un dénominateur distinct.", "guide": "/posts/billets-avion-agents-ia-signal-demande/"},
      {"sigle": "Attribution cyber", "nom": "Relier une activité cyber à des responsables", "def": "Analyse cherchant à relier une activité cyber à des opérations apparentées, un groupe ou un responsable. Le regroupement technique d’activités, l’identification de personnes et la décision d’attribution politique répondent à des questions distinctes. Une conclusion précise ses éléments, ses incertitudes et son statut.", "guide": "/posts/guerre-machines-04-sabotage-attribution/"},
      {"sigle": "Horodatage", "nom": "Associer une date et une heure à un événement", "def": "Enregistrement d’une date et d’une heure associées à un événement. Comparer plusieurs systèmes demande de connaître le référentiel temporel, les décalages de leurs horloges et la précision des mesures. Les horaires originaux et la justification des corrections doivent rester disponibles.", "guide": "/posts/guerre-machines-04-sabotage-attribution/"},

      {"sigle": "Télémaintenance", "nom": "Maintenance d’un système à distance", "def": "Intervention de maintenance effectuée à distance, pouvant modifier des paramètres ou des programmes. Son périmètre dépend des équipements joignables, des opérations autorisées et de la durée des droits. L’observation seule relève du télédiagnostic ; l’exploitation à distance est une autre fonction.", "guide": "/posts/guerre-machines-03-telemaintenance-prestataires/"},
      {"sigle": "Consigne de température", "nom": "Valeur cible d’un système de régulation", "def": "Valeur visée par un système de régulation. Elle constitue une instruction pour le fonctionnement de l’équipement, distincte d’une température effectivement mesurée dans l’air ou dans un produit. Pour comprendre un incident, la cible, les mesures, leurs positions et leurs horaires doivent être identifiés séparément.", "guide": "/posts/guerre-machines-01-congelateurs-cible/"},
      {"sigle": "Chaîne du froid", "nom": "Continuité des conditions de conservation par le froid", "def": "Maintien des conditions de température adaptées aux denrées au fil de leur prise en charge, notamment pendant le transport, le stockage et la vente. Les exigences dépendent des produits, des opérations et des textes applicables. Une température d’air ou une moyenne enregistrée doit être rapprochée des données pertinentes sur les produits et leur historique.", "guide": "/posts/guerre-machines-01-congelateurs-cible/"},

      {"sigle": "Crawl", "nom": "Récupération automatisée de contenu", "def": "Accès automatisé par lequel un robot récupère une ressource web pour la traiter ou la conserver. L’accès au serveur et les utilisations ultérieures d’une copie correspondent à des événements différents. Dans Pay Per Crawl, la récupération payante réussie constitue l’événement facturé selon les conditions du service.", "guide": "/posts/cloudflare-contenus-ia-compteur-paiement/"},
      {
        sigle: 'Heures facturables', nom: 'Temps de travail imputable à un client',
        def: 'Heures consacrées à une mission que le prestataire peut porter au compte du client selon leur accord. Une remise ou un plafond contractuel peut réduire le montant finalement facturé. Au forfait, le temps relevé aide aussi à suivre le coût de la mission.',
        guide: '/posts/ia-temps-gagne-productivite-facturation/',
      },
      {"sigle": "Usage facturable", "nom": "Événement couvert par une offre commerciale acceptée", "def": "Utilisation qui remplit les conditions définies dans une offre ou une licence et déclenche une facturation. Dans la bêta Pay Per Use décrite par Cloudflare, l’acheteur propose la définition de l’usage et le prix ; l’éditeur choisit de participer. L’acheteur déclare les événements qui servent ensuite au règlement. Le périmètre retenu et l’exhaustivité des déclarations influencent le revenu.", "guide": "/posts/cloudflare-contenus-ia-compteur-paiement/"},
      {"sigle": "HTTP 402", "nom": "Code de réponse Payment Required", "def": "Code de réponse HTTP réservé pour un usage futur par la RFC 9110. Des services peuvent l’employer pour signaler une demande de paiement et associer leur propre protocole de règlement. Le code, la licence d’utilisation et le transfert des fonds remplissent des fonctions distinctes.", "guide": "/posts/cloudflare-contenus-ia-compteur-paiement/"},

      {"sigle": "CDN", "nom": "Réseau de diffusion de contenus", "def": "Infrastructure qui distribue des contenus numériques depuis des serveurs répartis, avec notamment des copies conservées près des utilisateurs. Un éditeur peut exploiter son propre réseau ou confier la livraison à un prestataire. Cette organisation peut réduire les distances parcourues, les coûts de distribution et les délais de réponse. Le fournisseur du contenu et celui du réseau de diffusion peuvent être des entreprises distinctes.", "guide": "/posts/taxe-giga-internet-ps/"},
      {"sigle": "ASN", "nom": "Numéro de système autonome", "def": "Numéro identifiant, dans le routage internet, un ensemble de réseaux qui partagent une politique de routage cohérente. L’IANA attribue des blocs de numéros aux registres régionaux, qui les allouent aux opérateurs de réseaux. Cette identité technique renseigne l’organisation du réseau ; attribuer un contenu à son éditeur et à son redevable fiscal demande des informations supplémentaires.", "guide": "/posts/taxe-giga-internet-ps/"},
      {"sigle": "Télématique", "nom": "Collecte et échange à distance de données du véhicule", "def": "Collecte et échange à distance d’informations issues d’un véhicule, au moyen d’équipements embarqués et de services de communication. Les boîtiers ajoutés et les dispositifs intégrés par un constructeur peuvent répondre à des usages différents, comme la gestion de flotte, la maintenance ou la localisation. Le service et sa configuration déterminent les données transmises et leurs destinataires.", "guide": "/posts/voiture-donnees-assurance/"},
      {"sigle": "Données de localisation", "nom": "Informations situant un objet ou une personne", "def": "Informations permettant de situer un objet ou une personne avec un certain degré de précision. La géolocalisation en est une forme qui utilise des coordonnées pour placer cette position sur une carte. Les données d’un véhicule sont personnelles lorsqu’elles se rapportent à une personne identifiée ou identifiable ; cette qualification dépend du contexte.", "guide": "/posts/voiture-donnees-assurance/"},
      {"sigle": "AFEST", "nom": "Action de formation en situation de travail", "def": "Parcours de formation organisé à partir du travail réel. Le Code du travail prévoit une analyse de l’activité à des fins pédagogiques, un formateur désigné, des phases réflexives distinctes de l’exécution et des évaluations des acquis. Ce cadre français peut accueillir différentes pratiques de formation ; son existence laisse à évaluer l’efficacité d’un dispositif précis avec une IA.", "guide": "/posts/ia-apprentissage-juniors/"},
      {"sigle": "Exposition professionnelle IA", "nom": "Tâches d’un métier potentiellement concernées par l’intelligence artificielle", "def": "Indicateur évaluant la part ou la nature des tâches d’un métier susceptibles d’être réalisées ou transformées par des systèmes d’intelligence artificielle. Son calcul dépend des tâches, des capacités et des jugements retenus. L’adoption effective, la rentabilité de l’automatisation et les effets sur l’emploi exigent des observations supplémentaires.", "guide": "/posts/ia-apprentissage-juniors/"},
      {"sigle": "Évaluation sans assistance", "nom": "Observer les acquis lorsque l’outil est retiré", "def": "Épreuve réalisée sans l’outil utilisé pendant l’apprentissage, afin d’observer les réponses que la personne produit de manière autonome. Sa portée dépend des tâches et du délai avant le test. Un quiz immédiat renseigne les acquis dans cette situation ; leur maintien dans le temps et leur mobilisation sur des tâches éloignées demandent des évaluations distinctes.", "guide": "/posts/ia-apprentissage-juniors/"},
      {"sigle": "Erreur standard", "nom": "Incertitude estimée d’un résultat statistique", "def": "Mesure de l’incertitude d’une estimation statistique, exprimée dans la même unité que cette estimation. Le tableau 1 de l’étude de Bastani et ses collègues utilise des erreurs standards robustes regroupées par classe. La dispersion des scores individuels et les bornes d’un intervalle de confiance à 95 % correspondent à d’autres mesures.", "guide": "/posts/ia-apprentissage-juniors/"},
      {"sigle": "Continuité de service", "nom": "Maintien ou rétablissement d’une fonction utile", "def": "Capacité à maintenir ou rétablir une fonction utile pendant et après une perturbation, dans le périmètre prévu. Elle repose sur les personnes, les équipements, les procédures et les dépendances envers les partenaires. Son évaluation suit le service rendu aux utilisateurs, au-delà du fonctionnement de chaque composant pris séparément.", "guide": "/posts/blackout-heures-autonomie-financement/"},
      {"sigle": "Acquéreur de paiements", "nom": "Prestataire de paiement du commerçant", "def": "Prestataire qui traite les opérations par carte pour le commerçant et intervient dans le versement des fonds. Dans le circuit hors ligne décrit par la Riksbank, il reçoit les transactions conservées par le terminal à la reconnexion, paie le commerçant et est réglé par l’émetteur de la carte. Le calendrier de versement dépend des conditions applicables.", "guide": "/posts/blackout-heures-autonomie-financement/"},
      { sigle: 'Contrôle d’âge', nom: 'Vérification, estimation ou inférence d’un âge', def: 'Ensemble de méthodes utilisées pour établir un âge ou déterminer si une personne atteint un seuil. Un justificatif peut servir à vérifier une date de naissance. Une estimation utilise des caractéristiques observées, tandis qu’une inférence s’appuie sur des informations déjà disponibles. Le choix de la méthode influe sur les erreurs près du seuil et les données personnelles nécessaires.', guide: '/posts/australie-reseaux-sociaux-mineurs-evaluation/' },
      { sigle: 'ZKP', nom: 'Preuve à divulgation nulle de connaissance', def: 'Méthode cryptographique permettant de démontrer la validité d’un énoncé sans révéler l’information secrète utilisée pour l’établir, au-delà de l’énoncé lui-même. Sa portée dépend de l’énoncé vérifié et du protocole. Elle ne certifie pas automatiquement la fiabilité d’une mesure biométrique ou le droit d’autoriser un paiement.', guide: '/posts/world-id-finance-preuve-humanite/' },
      { sigle: 'Calcul multipartite', nom: 'Secure multiparty computation (MPC)', def: 'Famille de protocoles permettant à plusieurs parties de calculer ensemble un résultat à partir de données privées sans se communiquer leurs données d’entrée complètes. La confidentialité dépend du modèle de sécurité, notamment des participants compromis admis. La répartition des calculs ne prouve pas, à elle seule, l’indépendance des opérateurs.', guide: '/posts/world-id-finance-preuve-humanite/' },
      {"sigle": "RTO", "nom": "Objectif de temps de reprise", "def": "Durée maximale d’indisponibilité retenue pour une ressource informatique avant un effet jugé inacceptable sur les autres ressources ou sur l’activité. Cet objectif de préparation doit normalement laisser, dans la durée tolérable pour le processus métier, le temps nécessaire au retraitement des données. Un délai obtenu lors d’un essai dépend de son scénario et de son périmètre.", "guide": "/posts/apres-cyberattaque-08-prix-reprise/"},
      {"sigle": "RPO (reprise)", "nom": "Point de reprise des données", "def": "Point dans le passé auquel les données d’un processus doivent pouvoir être récupérées après une interruption, compte tenu des sauvegardes disponibles. Il fixe la perte maximale de données admissible, généralement exprimée en durée. Le respect de cette cible doit être éprouvé ; la restauration peut encore demander un rapprochement avec les opérations enregistrées pendant le fonctionnement dégradé.", "guide": "/posts/apres-cyberattaque-08-prix-reprise/"},
      {"sigle": "MTD", "nom": "Durée maximale d’interruption tolérable", "def": "Durée totale de perturbation qu’un responsable accepte pour un processus métier, en tenant compte de l’ensemble de ses conséquences. Le délai de reprise de la ressource informatique et le retraitement nécessaire des données doivent tenir dans cette durée. La limite relève d’une analyse d’impact propre à l’activité ; elle ne constitue pas un temps de reprise déjà démontré.", "guide": "/posts/apres-cyberattaque-08-prix-reprise/"},
      {"sigle": "Dépendance commune", "nom": "Plusieurs services reposant sur une même ressource", "def": "Situation dans laquelle plusieurs fonctions ou organisations utilisent un même prestataire, service ou socle technique. Des contrats avec des fournisseurs distincts peuvent aussi converger vers une infrastructure commune par la sous-traitance. Son interruption peut alors affecter plusieurs clients simultanément. Le risque dépend de l’importance des fonctions soutenues et des moyens de reprise ou de remplacement disponibles.", "guide": "/posts/apres-cyberattaque-06-prestataire-commun/"},
      {"sigle": "DMS", "nom": "Dealer management system", "def": "Système de gestion utilisé dans une concession automobile pour relier notamment ventes, atelier, stocks, relation client et comptabilité. Les périmètres dépendent du logiciel et de ses connexions. Les déclarations d’Asbury et d’AutoNation après l’incident CDK de 2024 montrent que le retour du système principal et celui des applications complémentaires peuvent intervenir à des dates différentes.", "guide": "/posts/apres-cyberattaque-06-prestataire-commun/"},
      {"sigle": "Redondance", "nom": "Ressource supplémentaire pour reprendre une fonction", "def": "Organisation dans laquelle une ressource supplémentaire peut reprendre une fonction en cas de défaillance. Des équipements dupliqués peuvent conserver des dépendances communes, par exemple le même environnement d’administration. L’évaluation du secours examine donc le scénario de perturbation, les fonctions préservées et les conditions du procédé.", "guide": "/posts/guerre-machines-07-prix-resilience-secours/"},
      {"sigle": "MVO", "nom": "Niveau d’activité minimum viable", "def": "Niveau minimal de fonctionnement qui permet, selon le NCSC, de poursuivre les opérations en sécurité, de satisfaire les obligations légales et réglementaires et de préserver la confiance des clients, partenaires et salariés. Après une cyberattaque, cette priorité aide à choisir les fonctions et dépendances à rétablir. Elle constitue une étape de reprise ; son périmètre dépend de l’organisation.", "guide": "/posts/apres-cyberattaque-05-economie-remise-en-route/"},
      {"sigle": "Retainer", "nom": "Contrat de disponibilité pour la réponse à incident", "def": "Accord préparé avant une crise pour accéder à des spécialistes selon des conditions convenues. Dans l’offre publique NCC étudiée, les frais annuels de disponibilité sont distincts du temps d’intervention prépayé ; le travail supplémentaire suit les conditions contractuelles. Les engagements précisent l’accès et la réponse initiale. Le retour d’un service utilisable dépend encore du travail à accomplir.", "guide": "/posts/apres-cyberattaque-05-economie-remise-en-route/"},
      {"sigle": "NIS2", "nom": "Directive européenne sur la cybersécurité des organisations", "def": "Directive (UE) 2022/2555 organisant la gestion des risques de cybersécurité et le signalement des incidents pour les entités relevant de son champ. La qualification dépend notamment du secteur, des activités, de la taille et des règles particulières prévues. Les modalités nationales doivent être vérifiées dans le droit de chaque État ; une obligation contractuelle imposée à un fournisseur possède une portée distincte.", "guide": "/posts/guerre-machines-06-europe-parc-installe-nis2-cra/"},
      {"sigle": "Période d’assistance", "nom": "Durée de traitement des vulnérabilités d’un produit", "def": "Dans le Cyber Resilience Act, période pendant laquelle le fabricant doit assurer le traitement effectif des vulnérabilités du produit concerné. Sa durée tient compte de l’usage attendu et des critères du règlement, avec un minimum de cinq ans sauf usage attendu plus court. Chaque mise à jour de sécurité publiée pendant cette période doit rester disponible dix ans après sa diffusion, ou pendant le reste de l’assistance si celui-ci est plus long. Ces obligations générales s’appliquent à partir du 11 décembre 2027.", "guide": "/posts/guerre-machines-06-europe-parc-installe-nis2-cra/"},
      { sigle: 'CRA', nom: 'Cyber Resilience Act', def: 'Règlement (UE) 2024/2847 sur la cybersécurité des produits comportant des éléments numériques. Depuis le 11 septembre 2026, les fabricants dans son champ signalent les vulnérabilités activement exploitées et les incidents graves touchant la sécurité de leurs produits. Les principales exigences de sécurité et le régime spécifique des intendants de logiciels ouverts commencent le 11 décembre 2027.', guide: '/posts/cyber-resilience-act-circuit-alerte/' },
      { sigle: 'CSIRT', nom: 'Équipe de réponse aux incidents informatiques', def: 'Équipe chargée du traitement des incidents informatiques, de l’analyse des vulnérabilités et de l’assistance aux acteurs concernés. Dans le CRA, le CSIRT désigné comme coordinateur reçoit en principe les signalements avec l’ENISA et organise leur transmission aux autres coordinateurs concernés, selon les règles de confidentialité du règlement.', guide: '/posts/cyber-resilience-act-circuit-alerte/' },
      { sigle: 'Intendant de logiciels ouverts', nom: 'Open-source software steward', def: 'Organisation dotée de la personnalité juridique, distincte du fabricant, qui soutient de façon structurée et durable le développement de logiciels libres destinés à des activités commerciales et assure leur viabilité. Le CRA lui impose à partir du 11 décembre 2027 une politique de cybersécurité, une coopération avec les autorités et des obligations de signalement adaptées à son rôle.', guide: '/posts/cyber-resilience-act-circuit-alerte/' },
      { sigle: 'OT', nom: 'Technologies opérationnelles', def: 'Systèmes et appareils programmables qui surveillent ou pilotent des processus physiques, ou gèrent les équipements qui le font. Leur protection prend en compte le fonctionnement, la fiabilité et la sûreté du procédé. Les systèmes de contrôle industriel, dont SCADA, appartiennent à ce domaine.', guide: '/posts/eolien-solaire-acces-cyber-responsabilites/' },
      { sigle: 'SCADA', nom: 'Supervision et acquisition de données', def: 'Système qui collecte des données sur des équipements répartis, les transmet à un centre de contrôle et permet aux opérateurs de surveiller ou de piloter un procédé depuis ce centre. Les commandes disponibles et le degré d’automatisation dépendent de la conception et de la configuration du système.', guide: '/posts/eolien-solaire-acces-cyber-responsabilites/' },
      {"sigle": "PUE", "nom": "Power Usage Effectiveness", "def": "Rapport entre l’énergie totale d’un centre de données et celle de ses équipements informatiques, sur la même période et le même périmètre. Un PUE de 1,30 signifie 0,30 unité pour les auxiliaires par unité consommée par l’IT. Il renseigne sur l’infrastructure du site ; il ne mesure ni l’efficacité d’un algorithme, ni l’utilisation des serveurs, ni la recette de chaleur récupérée.", "guide": "/posts/bull-usine-angers-supercalculateurs/"},
      {"sigle": "DMA", "nom": "Digital Markets Act", "def": "Règlement (UE) 2022/1925 visant l’équité et la contestabilité des marchés numériques. Il impose des obligations aux entreprises désignées contrôleurs d’accès pour leurs services de plateforme essentiels. Son article 6(11) prévoit le partage de données de recherche avec d’autres moteurs dans des conditions équitables, raisonnables et non discriminatoires, avec anonymisation des données personnelles des utilisateurs concernés. Le RGPD continue de s’appliquer aux traitements de données personnelles.", "guide": "/posts/google-donnees-recherche-prix-acces-vie-privee/"},
      {"sigle": "DORA", "nom": "Digital Operational Resilience Act", "def": "Règlement (UE) 2022/2554 sur la résilience opérationnelle numérique du secteur financier, applicable depuis le 17 janvier 2025. Il encadre les risques informatiques, les incidents majeurs, les tests et les relations avec les fournisseurs informatiques des entités concernées. La surveillance européenne des prestataires critiques complète la responsabilité de chaque établissement pour ses propres risques.", "guide": "/posts/les-fournisseurs-invisibles-du-risque-bancaire-europeen/"},
      {"sigle": "CTPP", "nom": "Critical ICT Third-Party Provider", "def": "Prestataire informatique tiers désigné comme critique par les autorités européennes de supervision dans le cadre de DORA. La désignation tient notamment compte de son importance systémique, des fonctions soutenues et de la possibilité de remplacer ses services. Elle ouvre une surveillance européenne du fournisseur ; elle ne garantit pas l’absence de panne.", "guide": "/posts/les-fournisseurs-invisibles-du-risque-bancaire-europeen/"},
      {"sigle": "Streamshare", "nom": "Part des écoutes", "def": "Part des écoutes éligibles attribuée à un ayant droit dans un périmètre et une période donnés. Dans un partage proportionnel, cette part détermine la fraction de l’enveloppe de royalties qui lui revient. Les contrats déterminent ensuite le revenu du créateur. Des écoutes artificielles comptabilisées peuvent diluer les autres parts.", "guide": "/posts/musique-ia-fausses-ecoutes-revenus-streaming/"},
      { sigle: 'MVNO', nom: 'Opérateur mobile virtuel', def: 'Opérateur qui achète un accès en gros à un ou plusieurs réseaux mobiles pour vendre ses propres services, sans posséder son propre réseau radio. Il conçoit ses offres et reste responsable des services fournis à ses clients. Ses possibilités de concurrence dépendent notamment des tarifs de gros et des conditions de changement de réseau hôte.', guide: '/posts/sfr-rachat-partage-operateur-prix-forfaits/' },
      { sigle: 'Liste repoussoir', nom: 'Liste d’exclusion pour respecter une opposition', def: 'Fichier conservant les seules informations nécessaires pour éviter de solliciter à nouveau une personne opposée à la prospection. Son usage est réservé à la gestion de cette opposition, notamment pour empêcher un nouvel envoi après une réimportation de contacts.', guide: '/posts/commerce-traces-donnees-apres-fin-contrat/' },
      { sigle: 'Profilage', nom: 'Évaluation automatisée de caractéristiques personnelles', def: 'Traitement automatisé de données personnelles visant à évaluer certains aspects d’une personne, par exemple ses intérêts, son comportement ou ses déplacements. Un profil peut reposer sur des déductions et contenir des erreurs. Le profilage ne suppose pas nécessairement une décision entièrement automatisée ; une statistique collective qui ne sert pas à évaluer une personne ne suffit pas à le caractériser.', guide: '/posts/commerce-traces-fabrication-profils-donnees-personnelles/' },
      { sigle: 'Segment d’audience', nom: 'Sélection d’identifiants selon un critère', def: 'Ensemble d’identifiants sélectionnés selon une règle, par exemple une visite observée, une caractéristique déclarée ou un intérêt inféré par un modèle. Le libellé du segment ne prouve ni la présence réelle de cette caractéristique chez chaque personne ni le droit de réutiliser les données pour tout usage.', guide: '/posts/commerce-traces-fabrication-profils-donnees-personnelles/' },
      { sigle: 'SDK', nom: 'Kit de développement logiciel', def: 'Ensemble d’outils et de composants qu’un développeur peut intégrer à une application pour ajouter des fonctions, par exemple une carte ou un affichage publicitaire. Un SDK peut accéder aux ressources autorisées à l’application selon sa configuration. Sa présence ne prouve à elle seule ni une collecte effective ni une vente de données.', guide: '/posts/commerce-traces-economie-collecte-donnees-personnelles/' },
      {"sigle": "Réserve souple", "nom": "Seuil influençant le prix d’une enchère", "def": "Seuil de tarification qui peut influer sur le paiement tout en laissant gagner une offre inférieure à ce seuil. Dans la description publique d’Amazon, une annonce qui franchit la réserve ferme mais reste sous la réserve souple peut obtenir la place et payer sa mise. Le classement, l’admission et le prix facturé doivent être distingués.", "guide": "/posts/amazon-ads-prix-du-clic/"},
      {"sigle": "Coût par clic", "nom": "CPC, prix d’une interaction publicitaire", "def": "Prix facturé lorsqu’un utilisateur clique sur une annonce dans un format payé au clic. Le CPC moyen rapporte la dépense au nombre de clics. Il se distingue de la mise, du coût par commande et de la rentabilité : conversion et marge disponible déterminent la contribution économique de ces clics.", "guide": "/posts/amazon-ads-prix-du-clic/"},
      {"sigle": "ACoS", "nom": "Dépense publicitaire rapportée aux ventes attribuées", "def": "Advertising cost of sales : dépense publicitaire divisée par les ventes attribuées, généralement exprimée en pourcentage. Un ACoS de 24 % signifie 24 de dépenses pour 100 de ventes attribuées. La marge disponible et les ventes réellement causées par la publicité sont nécessaires pour interpréter sa portée économique.", "guide": "/posts/amazon-ads-prix-du-clic/"},
      {"sigle": "ROAS", "nom": "Ventes attribuées rapportées à la dépense publicitaire", "def": "Return on ad spend : ventes attribuées divisées par la dépense publicitaire. Un ROAS de 4 correspond à 4 de ventes attribuées pour 1 dépensé. Cet indicateur de revenus laisse hors du rapport les coûts du produit, la logistique, les frais fixes et la part des ventes qui aurait eu lieu sans publicité.", "guide": "/posts/amazon-ads-prix-du-clic/"},
      {"sigle": "Incrémentalité", "nom": "Effet supplémentaire attribuable à une action", "def": "Effet supplémentaire causé par une action par rapport à la situation qui aurait prévalu en son absence. En publicité, une vente attribuée à un clic peut avoir eu lieu sans la campagne. L’estimation de l’effet causal exige un scénario de comparaison crédible, souvent construit au moyen d’une expérimentation avec répartition aléatoire.", "guide": "/posts/amazon-ads-prix-du-clic/"},
      { sigle: 'RTB', nom: 'Real-time bidding', def: 'Mécanisme d’enchère publicitaire en temps réel : des acheteurs reçoivent une demande contenant des informations sur une impression disponible et proposent un prix. Certaines demandes peuvent contenir des données sur l’appareil ou sa localisation. Recevoir la demande, gagner l’enchère et avoir le droit de réutiliser ses données sont des questions distinctes.', guide: '/posts/commerce-traces-economie-collecte-donnees-personnelles/' },
    ],
  },
];

export interface GlossaryEntry extends GlossarySourceEntry {
  slug: string;
  url: string;
  sectionTitle: string;
  sectionSlug: string;
  accent: string;
  atlas?: GlossaryKnowledgeGraph;
  referenceCandidate: boolean;
  reference?: GlossaryReferencePage;
}

export const slugifyGlossary = (s: string) =>
  s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const glossaryUpdatedIso = '2026-12-29';

const seenSlugs = new Map<string, number>();
const glossaryReferenceCandidateSet = new Set(glossaryReferenceCandidateSlugs);
const uniqueSlug = (value: string) => {
  const base = slugifyGlossary(value) || 'terme';
  const n = (seenSlugs.get(base) ?? 0) + 1;
  seenSlugs.set(base, n);
  return n === 1 ? base : `${base}-${n}`;
};

const treasuryArticles: GlossaryGraphLink[] = [
  { label: 'Le réveil de la prime de terme', href: '/posts/dette-americaine-le-reveil-de-la-prime-de-terme/', detail: 'Décomposition du taux long et régime de dette US.', kind: 'article' },
  { label: 'Basis trade sur Treasuries', href: '/posts/basis-trade-treasuries-levier/', detail: 'Levier, repo et fragilité du marché obligataire.', kind: 'article' },
  { label: 'Repo et collatéral', href: '/posts/repo-collateral-fabrique-liquidite/', detail: 'Chaînes de financement qui transmettent un choc de taux.', kind: 'article' },
];

const treasuryGuides: GlossaryGraphLink[] = [
  { label: 'Lire le marché des Treasuries', href: '/guides/lire-le-marche-des-treasuries/', detail: 'Courbe, adjudications, détenteurs et prime de terme.', kind: 'guide' },
  { label: 'Lire les données TIC', href: '/guides/lire-les-donnees-tic/', detail: 'Détentions étrangères et biais de conservation.', kind: 'guide' },
  { label: 'Liquidité Trésor, TGA, RRP', href: '/guides/liquidite-tresor-dts-tga-rrp/', detail: 'Canaux de réserves et cash du Trésor.', kind: 'guide' },
  { label: 'Lire les prévisions du CBO', href: '/guides/lire-les-previsions-du-cbo/', detail: 'Trajectoire budgétaire et charge d’intérêt.', kind: 'guide' },
];

const treasuryDatasets: GlossaryGraphLink[] = [
  { label: 'risk.json', href: '/api/v1/risk.json', detail: 'Snapshot public des signaux de risque.', kind: 'dataset' },
  { label: 'debt-risk.json', href: '/api/v1/debt-risk.json', detail: 'Snapshot Debt Risk Radar avec provenance.', kind: 'dataset' },
  { label: 'risk-diff.json', href: '/api/v1/risk-diff.json', detail: 'Diff 1, 7 et 30 jours des signaux, sources et modèles.', kind: 'dataset' },
  { label: 'signals/history.json', href: '/api/v1/signals/history.json', detail: 'Historique point-in-time des signaux.', kind: 'dataset' },
];

const treasurySignals: GlossaryGraphLink[] = [
  { label: 'Debt Risk Radar', href: '/methodologie/debt-risk-radar/', detail: 'Dette, charge d’intérêt, stress courant et vulnérabilité structurelle.', kind: 'methodology' },
  { label: 'Backtests signaux', href: '/backtests/', detail: 'Historique vérifiable des observations de risque.', kind: 'signal' },
  { label: 'Risk Diff', href: '/risk-diff/', detail: 'Variation récente du risque et fraîcheur des sources.', kind: 'signal' },
  { label: 'Black Box Recorder', href: '/black-box/', detail: 'Frames hashées pour rejouer un état point-in-time.', kind: 'signal' },
];

const treasurySources: GlossaryGraphLink[] = [
  { label: 'Federal Reserve & FRED', href: '/sources/federal-reserve-fred/', detail: 'Taux, bilan Fed, séries FRED et modèle ACM de la Fed de New York.', kind: 'source' },
  { label: 'U.S. Treasury Fiscal Data', href: '/sources/treasury-fiscal-data/', detail: 'Dette, cash du Trésor, DTS et adjudications.', kind: 'source' },
  { label: 'U.S. Treasury TIC', href: '/sources/treasury-tic/', detail: 'Détentions et flux transfrontaliers de Treasuries.', kind: 'source' },
  { label: 'Congress.gov, GovInfo & CBO', href: '/sources/congress-govinfo-cbo/', detail: 'Projections budgétaires, textes et estimations.', kind: 'source' },
  { label: 'Bank for International Settlements', href: '/sources/bis/', detail: 'Dette globale, banques et fragilités de marché.', kind: 'source' },
];

const privateCreditArticles: GlossaryGraphLink[] = [
  { label: 'Crédit privé : un actif, deux prix', href: '/posts/credit-prive-un-actif-deux-prix/', detail: 'Découverte de prix, BDC cotées et fonds non cotés.', kind: 'article' },
  { label: 'Crédit privé, défaut et gating', href: '/posts/credit-prive-juin-2026-defaut-record-gating/', detail: 'Défauts, rachats plafonnés et vigilance des régulateurs.', kind: 'article' },
  { label: 'Contagion silencieuse du crédit privé', href: '/posts/la-contagion-silencieuse-credit-prive/', detail: 'Passerelles banques, assureurs, BDC, crypto et stablecoins.', kind: 'article' },
  { label: 'Fonds semi-liquides et gating', href: '/posts/private-credit-semi-liquide-gating-hlend-2026/', detail: 'Mécanique des fenêtres de rachat et risque retail.', kind: 'article' },
  { label: 'Zombie funds et valorisations privées', href: '/posts/zombie-funds-valorisations-privees/', detail: 'Marks privés, sorties difficiles et illusion de stabilité.', kind: 'article' },
];

const privateCreditGuides: GlossaryGraphLink[] = [
  { label: 'Analyser le crédit privé', href: '/guides/analyser-credit-prive/', detail: 'Valorisation, liquidité, levier, clauses et points de rupture.', kind: 'guide' },
  { label: 'Lire un 10-K', href: '/guides/lire-le-10-k-sec/', detail: 'Risque de crédit, dette, échéances et facteurs de risque.', kind: 'guide' },
  { label: 'Analyser les 13F', href: '/guides/analyser-13f-sec/', detail: 'Expositions publiques des gérants institutionnels.', kind: 'guide' },
];

const privateCreditSources: GlossaryGraphLink[] = [
  { label: 'SEC EDGAR', href: '/sources/sec-edgar/', detail: 'Filings de BDC, 10-K, 10-Q, 8-K et déclarations institutionnelles.', kind: 'source' },
  { label: 'Bank for International Settlements', href: '/sources/bis/', detail: 'Crédit global, NBFI et vulnérabilités de marché.', kind: 'source' },
  { label: 'Financial Stability Board & OFR', href: '/sources/fsb-ofr/', detail: 'Intermédiation non bancaire, stabilité financière et monitors.', kind: 'source' },
  { label: 'International Monetary Fund', href: '/sources/imf/', detail: 'Global Financial Stability Report et stress de financement.', kind: 'source' },
];

const privateCreditDatasets: GlossaryGraphLink[] = [
  { label: 'debt-risk.json', href: '/api/v1/debt-risk.json', detail: 'Snapshot Debt Risk Radar incluant le bucket private_leverage.', kind: 'dataset' },
  { label: 'risk-diff.json', href: '/api/v1/risk-diff.json', detail: 'Diff des sources, signaux, modèles et articles sur 1, 7 et 30 jours.', kind: 'dataset' },
  { label: 'evidence-graph.json', href: '/api/v1/evidence-graph.json', detail: 'Graphe articles, claims, références, hôtes et sources.', kind: 'dataset' },
  { label: 'catalog.json', href: '/api/v1/catalog.json', detail: 'Catalogue machine avec atlas du glossaire.', kind: 'dataset' },
];

const privateCreditSignals: GlossaryGraphLink[] = [
  { label: 'Debt Risk Radar', href: '/methodologie/debt-risk-radar/', detail: 'Levier privé, crédit global, stress de marché et dette publique.', kind: 'methodology' },
  { label: 'Risk Diff', href: '/risk-diff/', detail: 'Mouvements récents des signaux, sources et claims.', kind: 'signal' },
  { label: 'Black Box Recorder', href: '/black-box/', detail: 'Frames point-in-time hashées pour rejouer un état publié.', kind: 'signal' },
];

const privateCreditRelated = ['bdc', 'interval-fund', 'nav', 'nav-loan', 'pik', 'pcdr', 'pmr', 'lme', 'lbo', 'ndfi', 'nbfi', 'form-pf'];

const largeLoadArticles: GlossaryGraphLink[] = [
  { label: 'Thiel Macro et les électriciens américains', href: '/posts/thiel-13flow-electricite-semi-conducteurs/', detail: 'Raccordement des data centers, garanties de Google et contrats de Vistra.', kind: 'article' },
  { label: 'Le kilowatt fantôme', href: '/posts/kilowatt-fantome-reseau-data-center/', detail: 'Tarifs data centers, coût du réseau et risque de transfert vers les abonnés.', kind: 'article' },
  { label: "La dette derrière l'IA", href: '/posts/la-dette-derriere-l-ia-spv-obligations-credit-prive/', detail: 'Dette, SPV et financement des infrastructures de calcul.', kind: 'article' },
  { label: 'La valeur résiduelle garantie', href: '/posts/valeur-residuelle-garantie-credit-infrastructure-ia/', detail: "Dépréciation des actifs d'IA et transfert du risque au garant.", kind: 'article' },
];

const largeLoadSources: GlossaryGraphLink[] = [
  { label: 'Federal Energy Regulatory Commission', href: 'https://www.ferc.gov/', detail: 'Tarifs de transport, grandes charges et accords de récupération des coûts.', kind: 'source' },
  { label: 'U.S. Department of Energy', href: 'https://www.energy.gov/policy/articles/electricity-rate-designs-large-loads-evolving-practices-and-opportunities', detail: 'Conception tarifaire, partage des risques et actifs échoués.', kind: 'source' },
  { label: 'Virginia State Corporation Commission', href: 'https://www.scc.virginia.gov/media/sccvirginiagov-home/about-the-scc/fact-sheets/scc-data-center-initiatives-02-2026.pdf', detail: 'Tarif GS-5, engagement minimal et collatéral.', kind: 'source' },
];

const largeLoadDatasets: GlossaryGraphLink[] = [
  { label: 'evidence-graph.json', href: '/api/v1/evidence-graph.json', detail: 'Relations entre les articles, leurs claims et leurs sources.', kind: 'dataset' },
  { label: 'claims.json', href: '/api/v1/claims.json', detail: 'Claims extraites du corpus avec leurs références.', kind: 'dataset' },
];

const stablecoinArticles: GlossaryGraphLink[] = [
  { label: 'RealT en liquidation', href: '/posts/realt-en-liquidation-le-token-qui-ne-possedait-pas-la-maison/', detail: 'RWA immobilier, titre off-chain et promesse on-chain.', kind: 'article' },
  { label: 'USDT sur Tron et contournement OFAC', href: '/posts/iran-peages-ormuz-usdt-tron-ofac/', detail: 'Stablecoins, sanctions et paiements géopolitiques.', kind: 'article' },
  { label: 'Hyperliquid et la tradfi on-chain', href: '/posts/hyperliquid-bourse-onchain-tradfi/', detail: 'Perpétuels, DEX et passerelles vers actifs traditionnels.', kind: 'article' },
  { label: 'Strategy et le pari bitcoin', href: '/posts/strategy-pari-bitcoin-saylor/', detail: 'Trésorerie numérique, mNAV et financement par marché.', kind: 'article' },
];

const stablecoinGuides: GlossaryGraphLink[] = [
  { label: 'Stablecoins et GENIUS Act', href: '/guides/stablecoins-genius-act/', detail: 'Réserves, émetteurs agréés, audits et supervision.', kind: 'guide' },
  { label: 'Qui applique le GENIUS Act', href: '/guides/qui-applique-le-genius-act/', detail: 'OCC, FinCEN, OFAC, États et architecture d’application.', kind: 'guide' },
  { label: 'Lire la donnée on-chain', href: '/guides/lire-la-donnee-on-chain/', detail: 'Adresses, réserves, flux et limites d’interprétation.', kind: 'guide' },
  { label: 'MiCA sigle par sigle', href: '/guides/mica-sigle-par-sigle/', detail: 'ART, EMT, CASP et supervision européenne.', kind: 'guide' },
];

const stablecoinSources: GlossaryGraphLink[] = [
  { label: 'Congress.gov, GovInfo & CBO', href: '/sources/congress-govinfo-cbo/', detail: 'Textes législatifs, dont GENIUS Act et policy crypto US.', kind: 'source' },
  { label: 'U.S. Treasury Fiscal Data', href: '/sources/treasury-fiscal-data/', detail: 'T-bills et dette courte servant de réserve aux stablecoins.', kind: 'source' },
  { label: 'SEC EDGAR', href: '/sources/sec-edgar/', detail: 'Déclarations d’émetteurs cotés et sociétés exposées aux cryptoactifs.', kind: 'source' },
  { label: 'Federal Reserve & FRED', href: '/sources/federal-reserve-fred/', detail: 'Taux courts, liquidité dollar et actifs sans risque.', kind: 'source' },
];

const stablecoinDatasets: GlossaryGraphLink[] = [
  { label: 'catalog.json', href: '/api/v1/catalog.json', detail: 'Catalogue machine des articles, guides, sources et atlas.', kind: 'dataset' },
  { label: 'claims.json', href: '/api/v1/claims.json', detail: 'Claims sourcées et datées quand détectable.', kind: 'dataset' },
  { label: 'evidence-graph.json', href: '/api/v1/evidence-graph.json', detail: 'Relations articles, claims, références et sources.', kind: 'dataset' },
  { label: 'risk-diff.json', href: '/api/v1/risk-diff.json', detail: 'Changements récents du corpus et des signaux.', kind: 'dataset' },
];

const stablecoinSignals: GlossaryGraphLink[] = [
  { label: 'Risk Diff', href: '/risk-diff/', detail: 'Claims, sources et articles reliés à la régulation crypto.', kind: 'signal' },
  { label: 'Black Box Recorder', href: '/black-box/', detail: 'État publié du risque et des sources à une date donnée.', kind: 'signal' },
];

const stablecoinRelated = ['stablecoin', 'usdt', 'usdc', 'rlusd', 'genius', 'ppsi', 't-bill', 'occ', 'fincen', 'bsa', 'mica', 'art', 'emt', 'wlfi'];
const rwaRelated = ['rwa', 'immobilier-tokenise', 'stablecoin', 'tvl', 'defi', 'dao', 'grand-livre-unifie', 'reglement-atomique', 'wcbdc', 'cbdc'];

const energyArticles: GlossaryGraphLink[] = [
  { label: 'Pétrole : le stock chinois', href: '/posts/petrole-le-stock-chinois-qui-plafonne-les-prix/', detail: 'Réserves, prix du Brent et comportement d’achat chinois.', kind: 'article' },
  { label: 'Chine et importations de brut', href: '/posts/chine-importations-petrole-brut-chute-2026/', detail: 'Flux physiques, marges et pouvoir de marché.', kind: 'article' },
  { label: 'Ormuz rouvre', href: '/posts/accord-paix-ormuz-rouvre-scenarios/', detail: 'Normalisation, scénarios de prix et primes géopolitiques.', kind: 'article' },
  { label: 'Crise d’Ormuz en Asie', href: '/posts/crise-ormuz-asie-impacts-economiques/', detail: 'Facture énergétique, GNL et exposition asiatique.', kind: 'article' },
  { label: 'Chaîne d’approvisionnement et Ormuz', href: '/posts/ormuz-la-chaine-d-approvisionnement-encaisse-la-facture-est-deja-la/', detail: 'Fret, délais et coût énergétique transmis aux biens.', kind: 'article' },
  { label: 'Quand le baril devient un appel de marge', href: '/posts/baril-appel-de-marge-liquidite-choc-petrolier/', detail: 'Couvertures, trésorerie, compensation et transmission aux banques.', kind: 'article' },
];

const energyGuides: GlossaryGraphLink[] = [
  { label: 'Lire le marché pétrolier', href: '/guides/lire-le-marche-petrolier/', detail: 'Prix, courbe, stocks, OPEP et données physiques.', kind: 'guide' },
  { label: 'Lire le marché de l’uranium', href: '/guides/lire-le-marche-de-l-uranium/', detail: 'Cycle du combustible, conversion, enrichissement et goulots.', kind: 'guide' },
];

const energySources: GlossaryGraphLink[] = [
  { label: 'U.S. Energy Information Administration', href: '/sources/eia-energy/', detail: 'Pétrole, gaz, stocks, production et Short-Term Energy Outlook.', kind: 'source' },
  { label: 'Commodity Futures Trading Commission', href: '/sources/cftc/', detail: 'Positionnement futures via Commitments of Traders.', kind: 'source' },
  { label: 'World Bank Open Data & OECD Data', href: '/sources/world-bank-oecd/', detail: 'Comparables macro et prix de matières premières.', kind: 'source' },
];

const marginGuides: GlossaryGraphLink[] = [
  energyGuides[0],
  { label: 'Lire les swaps de taux', href: '/guides/lire-les-swaps-de-taux/', detail: 'Valorisation, compensation et risque de contrepartie des dérivés.', kind: 'guide' },
];

const marginSources: GlossaryGraphLink[] = [
  { label: 'Intercontinental Exchange', href: 'https://www.ice.com/products/219/Brent-Crude-Futures', detail: 'Spécifications du future Brent, compensation et marges indicatives.', kind: 'source' },
  { label: 'Banque centrale européenne', href: 'https://www.ecb.europa.eu/press/financial-stability-publications/fsr/special/html/ecb.fsrart202211_01~173476301a.en.html', detail: 'Dérivés énergétiques, appels de marge, crédit bancaire et données EMIR.', kind: 'source' },
  { label: 'Banque d’Angleterre', href: 'https://www.bankofengland.co.uk/speech/2024/july/nathanael-benjamin-speech-followed-by-panel-preparing-for-liquidity-stresses', detail: 'Mesures du stress de marge sur l’énergie européenne en 2022.', kind: 'source' },
  { label: 'Financial Stability Board', href: 'https://www.fsb.org/2024/12/liquidity-preparedness-for-margin-and-collateral-calls-final-report/', detail: 'Recommandations internationales sur la préparation aux appels de marge.', kind: 'source' },
];

const energyDatasets: GlossaryGraphLink[] = [
  { label: 'risk.json', href: '/api/v1/risk.json', detail: 'Snapshot du signal Energie Monitor dans la surface risque.', kind: 'dataset' },
  { label: 'signals/history.json', href: '/api/v1/signals/history.json', detail: 'Historique point-in-time des niveaux de risque.', kind: 'dataset' },
  { label: 'risk-diff.json', href: '/api/v1/risk-diff.json', detail: 'Mouvements récents de signaux, sources et modèles.', kind: 'dataset' },
  { label: 'evidence-graph.json', href: '/api/v1/evidence-graph.json', detail: 'Claims et sources des articles énergie.', kind: 'dataset' },
];

const energySignals: GlossaryGraphLink[] = [
  { label: 'Energie Monitor', href: '/methodologie/energie/', detail: 'Lecture des tensions énergie à partir de données publiques.', kind: 'methodology' },
  { label: 'Backtests signaux', href: '/backtests/', detail: 'Historique vérifiable des signaux de risque.', kind: 'signal' },
  { label: 'Risk Diff', href: '/risk-diff/', detail: 'Variation récente du régime de risque.', kind: 'signal' },
];

const energyRelated = ['wti', 'brent', 'chokepoint', 'ttf', 'gnl', 'vlsfo', 'opep', 'opep-2', 'spr', 'stockage-flottant', 'cftc', 'cot', 'appel-de-marge', 'marge-initiale', 'marge-de-variation', 'membre-compensateur'];

const uraniumArticles: GlossaryGraphLink[] = [
  { label: 'Uranium : déficit et goulots cachés', href: '/posts/uranium-marche-en-deficit-promesse-de-l-ia-et-goulots-caches/', detail: 'Mine, conversion, enrichissement, HALEU et demande IA.', kind: 'article' },
  { label: 'Cuivre, Ormuz et El Niño', href: '/posts/cuivre-shortage-ormuz-el-nino-2026/', detail: 'Matières premières, énergie et contraintes d’offre.', kind: 'article' },
];

const uraniumGuides: GlossaryGraphLink[] = [
  { label: 'Lire le marché de l’uranium', href: '/guides/lire-le-marche-de-l-uranium/', detail: 'Du minerai au réacteur, contrats, conversion et enrichissement.', kind: 'guide' },
  { label: 'Lire le marché pétrolier', href: '/guides/lire-le-marche-petrolier/', detail: 'Comparer marché physique liquide et marché de contrats privés.', kind: 'guide' },
];

const uraniumRelated = ['u3o8', 'uf6', 'swu', 'haleu', 'smr', 'hyperscaler', 'capex', 'eia', 'vlsfo'];

const yenCarryArticles: GlossaryGraphLink[] = [
  { label: 'Dollar-yen : le risque de débouclage', href: '/posts/dollar-yen-intervention-risque-carry-2026/', detail: 'USD/JPY, BoJ, intervention et liquidation du carry.', kind: 'article' },
  { label: 'Warsh, bilan Fed et QT', href: '/posts/warsh-bilan-qt/', detail: 'Taux dollar, liquidité et conditions de portage global.', kind: 'article' },
];

const yenCarryGuides: GlossaryGraphLink[] = [
  { label: 'Lire le carry trade', href: '/guides/lire-le-carry-trade/', detail: 'Mécanique du portage, effet de levier et risque de débouclage.', kind: 'guide' },
  { label: 'Lire le COT de la CFTC', href: '/guides/lire-cot-cftc/', detail: 'Positionnement futures, catégories de traders et limites.', kind: 'guide' },
  { label: 'Lire le dot plot et le SEP', href: '/guides/lire-le-dot-plot-sep/', detail: 'Trajectoire de taux dollar et différentiel de rendement.', kind: 'guide' },
];

const yenCarrySources: GlossaryGraphLink[] = [
  { label: 'Bank of Japan & Ministry of Finance Japan', href: '/sources/bank-of-japan-mof/', detail: 'Politique monétaire japonaise, statistiques BoJ et interventions FX.', kind: 'source' },
  { label: 'Commodity Futures Trading Commission', href: '/sources/cftc/', detail: 'Positionnement yen et futures via COT.', kind: 'source' },
  { label: 'ECB Data Portal & Eurostat', href: '/sources/ecb-eurostat/', detail: 'Taux de change de référence et contexte FX européen.', kind: 'source' },
  { label: 'Federal Reserve & FRED', href: '/sources/federal-reserve-fred/', detail: 'Taux dollar, Fed funds et conditions de liquidité.', kind: 'source' },
];

const yenCarryDatasets: GlossaryGraphLink[] = [
  { label: 'risk.json', href: '/api/v1/risk.json', detail: 'Snapshot public du Yen Carry Monitor.', kind: 'dataset' },
  { label: 'signals/history.json', href: '/api/v1/signals/history.json', detail: 'Historique point-in-time des signaux.', kind: 'dataset' },
  { label: 'signals/history.csv', href: '/api/v1/signals/history.csv', detail: 'Historique tabulaire pour backtests.', kind: 'dataset' },
  { label: 'risk-diff.json', href: '/api/v1/risk-diff.json', detail: 'Diff des signaux, sources et modèles.', kind: 'dataset' },
];

const yenCarrySignals: GlossaryGraphLink[] = [
  { label: 'Yen Carry Monitor', href: '/methodologie/yen-carry/', detail: 'Positionnement, FX, volatilité et risque de débouclage.', kind: 'methodology' },
  { label: 'Backtests signaux', href: '/backtests/', detail: 'Historique vérifiable des changements de niveau.', kind: 'signal' },
  { label: 'Risk Diff', href: '/risk-diff/', detail: 'Mouvements récents du risque cross-asset.', kind: 'signal' },
];

const yenCarryRelated = ['yen-carry', 'boj', 'mof', 'cot', 'future', 'open-interest', 'cftc', 'ffr', 'bce', 'move'];

const treasuryRelated = [
  'duration',
  'move',
  'adjudication',
  'bid-to-cover',
  'primary-dealer',
  'courbe-des-taux',
  'dominance-fiscale',
  'repo',
  'basis-trade',
  'tic',
  'tga',
  'cbo',
];

const glossaryKnowledgeGraph: Record<string, GlossaryKnowledgeGraph> = {
  'idiq': {
    articles: [{ label: 'CDW, Mubadala et les marchés informatiques de Washington', href: '/posts/cdw-mubadala-marches-informatiques-faa/', kind: 'article' }],
    sources: [
      { label: 'Acquisition.gov, contrats à quantités indéterminées', href: 'https://www.acquisition.gov/far/16.504', kind: 'source' },
      { label: 'FAA, consultation SAVES, section B.5', href: 'https://sam.gov/workspace/contract/opp/8d0ffb0c1a154a70867730271b456760/view', kind: 'source' },
    ],
    related: ['take-or-pay', 'capex'],
  },
  'cusip': {
    articles: [{ label: 'Les « petites » erreurs de Cantor sur Nvidia', href: '/posts/erreurs-13f-portefeuilles/', kind: 'article' }, { label: 'Nvidia et l’achat fantôme de 59 millions d’actions', href: '/posts/nvidia-doublons-13f/', kind: 'article' }],
    guides: [{ label: 'Lire les déclarations 13F', href: '/guides/analyser-13f-sec/', kind: 'guide' }],
    sources: [
      { label: 'SEC, identifiant CUSIP', href: 'https://www.investor.gov/introduction-investing/investing-basics/glossary/cusip-number', kind: 'source' },
      { label: 'SEC, déclaration des options sur le formulaire 13F', href: 'https://www.sec.gov/rules-regulations/staff-guidance/frequently-asked-questions-about-form-13f', kind: 'source' },
    ],
    related: ['13f', 'edgar'],
  },
  'ticket-moderateur': {
    articles: [{ label: 'La Sécu passe une part de la facture aux complémentaires', href: '/posts/securite-sociale-complementaires-sante/', kind: 'article' }],
    sources: [
      { label: 'Assurance Maladie, le ticket modérateur', href: 'https://www.ameli.fr/assure/remboursements/reste-charge/ticket-moderateur', kind: 'source' },
      { label: 'Code de la sécurité sociale, article R. 871-2', href: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000052861614/2026-06-16', kind: 'source' },
    ],
    related: ['reste-a-charge'],
  },
  'reste-a-charge': {
    articles: [{ label: 'La Sécu passe une part de la facture aux complémentaires', href: '/posts/securite-sociale-complementaires-sante/', kind: 'article' }],
    sources: [
      { label: 'DREES, les dépenses de santé en 2025', href: 'https://drees.solidarites-sante.gouv.fr/publications-communique-de-presse-infographie-documents-de-reference/261001-les-d%C3%A9penses-de-sant%C3%A9-en-2025-edition-2026-panorama-de-la-drees', detail: 'Fiche 7 sur le reste à charge des ménages.', kind: 'source' },
    ],
    related: ['ticket-moderateur'],
  },
  'controle-d-age': {
    articles: [{ label: 'Australie, réseaux sociaux et limite des 16 ans', href: '/posts/australie-reseaux-sociaux-mineurs-evaluation/', kind: 'article' }],
    sources: [
      { label: 'eSafety, guide de la limite d’âge', href: 'https://www.esafety.gov.au/sites/default/files/2025-09/eSafety-SMMA-Regulatory-Guidance.pdf', kind: 'source' },
      { label: 'OAIC, protection des données dans le contrôle d’âge', href: 'https://www.oaic.gov.au/__data/assets/pdf_file/0025/257146/OAIC-SMMA-Privacy-Guidance.pdf', kind: 'source' },
    ],
  },
  "or-non-alloue": {
    articles: [{ label: "L’or argentin envoyé à Londres et le prix de sa couverture", href: "/posts/or-argentin-londres-couverture-bcra/", kind: 'article' }],
    sources: [{ label: "FMI, classement de l’or monétaire", href: "https://www.elibrary.imf.org/display/book/9781484304228/ch002.xml", kind: 'source' }],
    related: ['collar'],
  },
  "collar": {
    articles: [{ label: "L’or argentin envoyé à Londres et le prix de sa couverture", href: "/posts/or-argentin-londres-couverture-bcra/", kind: 'article' }],
    sources: [{ label: "BCRA, rapport de politique monétaire, encadré 2", href: "https://www.bcra.gob.ar/publicaciones/informe-de-politica-monetaria-ipom-tercer-trimestre-de-2026/", kind: 'source' }],
    related: ['or-non-alloue'],
  },
  acv: {
    articles: [{label: "Les agents IA bousculent le prix du SaaS", href: "/posts/ia-saas-licences-marges-economie-agents/", kind: 'article'}],
    related: ['arr'],
  },
  arr: {
    articles: [{label: "Les agents IA bousculent le prix du SaaS", href: "/posts/ia-saas-licences-marges-economie-agents/", kind: 'article'}],
    related: ['acv'],
  },
  'crack-spread': {
    articles: [{ label: 'Gazole en France : pourquoi le prix baisse moins vite que le pétrole', href: '/posts/gazole-baisse-petrole-raffinage-novembre-2026/', kind: 'article' }],
    sources: [{ label: 'BCE, coûts et marges du raffinage', href: 'https://www.ecb.europa.eu/press/economic-bulletin/focus/2026/html/ecb.ebbox202607_05~d82730508f.en.html', detail: 'Note 1 et graphique B : écart entre le produit raffiné et le prix du brut.', kind: 'source' }],
    related: ['brent', 'distillats'],
  },
  syndication: {
    articles: [
      { label: 'Aolani et le prêt de 480 millions de dollars', href: '/posts/nvidia-aolani-location-gpu-credit/', kind: 'article' },
      { label: 'Nvidia : les conditions du financement et le prêt Aolani', href: '/posts/nvidia-financement-garanties-pret-aolani/', kind: 'article' },
      { label: 'Nvidia et les banques qui financent ses puces', href: '/posts/nvidia-credit-zankore-coreweave-meta/', kind: 'article' },
    ],
    sources: [
      { label: 'BRI, Blaise Gadanecz, The syndicated loan market, décembre 2004', href: 'https://www.bis.org/publications/syndicated-loan-market-structure-development-and-implications_1.pdf', detail: 'Pages imprimées 78–79 : contrat commun, créances individuelles, rôle des arrangeurs et du teneur de livre. Consulté le 18 novembre 2026.', kind: 'source' },
      { label: 'BRI, Non-bank lenders in the syndicated loan market', href: 'https://www.bis.org/publications/non-bank-lenders-syndicated-loan-market', detail: 'Section The syndicated loan market and non-bank lenders : groupe de prêteurs, arrangeur et participants. Consulté le 18 novembre 2026.', kind: 'source' },
    ],
    related: ['offtake', 'garantie-de-pret'],
  },
  'cash-trap': {
    intuition: 'Les recettes peuvent rester dans la structure pour protéger les créanciers avant d’être distribuées.',
    articles: [{ label: 'Dette de l’IA : la trésorerie sous conditions', href: '/posts/dette-ia-tresorerie-clauses-contrats/', kind: 'article' }],
    sources: [{ label: 'CoreWeave / SEC, contrat DDTL 5.5 du 7 août 2026', href: 'https://www.sec.gov/Archives/edgar/data/1769628/000176962826000357/ex101creditagreement.htm', detail: '§1.01 : déclencheurs ; §2.20 : cascade et compte de réserve ; §4.02(i) : condition des nouveaux tirages. Déclenchement réel non établi.', kind: 'source' }],
    related: ['cash-sweep', 'ddtl', 'covenant', 'collateral'],
  },
  'cash-sweep': {
    intuition: 'Une somme définie par le contrat sert à rembourser le principal avant son échéancier ordinaire.',
    articles: [{ label: 'Dette de l’IA : la trésorerie sous conditions', href: '/posts/dette-ia-tresorerie-clauses-contrats/', kind: 'article' }, { label: 'Les banquiers du baril : le Tchad et Glencore', href: '/posts/les-banquiers-du-baril-3-tchad-glencore-dette-petrole/', kind: 'article' }],
    sources: [{ label: 'CoreWeave / SEC, contrat DDTL 5.5 du 7 août 2026', href: 'https://www.sec.gov/Archives/edgar/data/1769628/000176962826000357/ex101creditagreement.htm', detail: '§2.09(b)(i)(A) : sweep après persistance du déclencheur ; §2.09(b)(i)(B) : autre mécanisme d’excédent après la période de tirage. Les deux ont des conditions distinctes.', kind: 'source' }],
    related: ['cash-trap', 'ddtl', 'covenant'],
  },
  "ead": {"articles": [{"label": "Les banques européennes derrière la dette de l’IA", "href": "/posts/banques-europeennes-ia-contrats-expositions/", "kind": "article"}], "sources": [{"label": "Société Générale, Pilier 3 au 31 décembre 2025", "href": "https://www.societegenerale.com/sites/default/files/documents/2026-03/pillar-3-31122025-en.pdf", "detail": "Section 6.6, page imprimée 130 : définition de l’EaD et traitements prudentiels. Utilisé pour la définition, pas pour une formule particulière du portefeuille T3 2026.", "kind": "source"}, {"label": "Comité de Bâle, cadre de publication DIS40", "href": "https://www.bis.org/committees/bcbs/basel-framework/standard/dis/40/inforce/2023-01-01/published/2020-03-27", "detail": "Définition des expositions au risque de crédit, facteurs de conversion et techniques de réduction du risque.", "kind": "source"}], "related": ["ddtl", "lc"]},
  'chief-compliance-officer': {
    intuition: 'Son mandat détermine quelles alertes remontent aux dirigeants ou au conseil et comment les corrections sont suivies.',
    articles: [{ label: 'Nvidia rappelle Jensen Huang, l’enquête se poursuit', href: '/posts/nvidia-retour-jensen-huang-controle-conseil/', kind: 'article' }],
    sources: [{ label: 'Nvidia / SEC, communiqué du 23 novembre 2026', href: 'https://www.sec.gov/Archives/edgar/data/1045810/000104581026000090/nov23pressrelease.htm', detail: 'Création du poste, périmètre du groupe et rattachement au comité des nominations et de la gouvernance.', kind: 'source' }],
    related: ['controle-export'],
  },
  'inspection-publique': {
    articles: [{ label: 'Nvidia : le conseil sous pression et les contrôles export', href: '/posts/nvidia-conseil-securite-nationale-controles-exportation/', kind: 'article' }],
    sources: [
      { label: 'Federal Register, document 2026-23529 en inspection publique', href: 'https://www.federalregister.gov/public-inspection/2026-23529/addressing-remote-access-to-advanced-semiconductors', detail: 'Document indiqué comme non publié, avec publication programmée le 19 novembre 2026. Consulté le 17 novembre 2026 à 11:03 UTC, soit 12:03 à Paris.', kind: 'source' },
      { label: 'Office of the Federal Register, Understanding Public Inspection', href: 'https://www.federalregister.gov/reader-aids/using-federalregister-gov/understanding-public-inspection', detail: 'Mise à disposition préalable, calendrier provisoire et dates calculées à vérifier dans l’édition officielle publiée. Guide non daté, consulté le 17 novembre 2026.', kind: 'source' },
    ],
    related: ['controle-export'],
  },
  lda: {
    articles: [{ label: 'Anthropic et ses relais à Washington', href: '/posts/anthropic-lobbying-washington-controles-exportation/', kind: 'article' }, { label: 'Bitdeer et les contrôles à l’exportation', href: '/posts/bitdeer-cantor-maison-blanche-century-huatong/', kind: 'article' }],
    sources: [{ label: 'Chambre et Sénat américains, guide LDA du 28 février 2025', href: 'https://lobbyingdisclosure.house.gov/ldaguidance.pdf', detail: 'Pages 3 et 16 : enregistrement LD-1, rapports LD-2, estimations et revenus acquis. Consulté le 17 novembre 2026. Heures de publication et de consultation non précisées.', kind: 'source' }],
    related: ['controle-export'],
  },
  "test-de-moindre-cout": {"articles": [{"label": "FDIC : les valorisations des faillites de 2023", "href": "/posts/fdic-valorisations-faillites-banques-2023/", "kind": "article"}], "sources": [{"label": "12 U.S.C. § 1823(c)(4), texte officiel", "href": "https://uscode.house.gov/us/usc/t12/s1823/", "kind": "source"}, {"label": "FDIC OIG, EVAL-27-02, novembre 2026", "href": "https://www.fdicoig.gov/sites/default/files/reports/2026-11/FDICs%20Valuation%20Process%20for%20Large%20Regional%20Bank%20Resolutions%20-%20Final%20Report%20-%20EVAL-27-02%20-%20REDACTED.pdf", "kind": "source"}], "related": ["van", "contrefactuel"]},
  "commissionnaire-de-transport": {"articles": [{"label": "CMA CGM : du navire à l’entrepôt", "href": "/posts/cma-cgm-maritime-logistique-marges/", "kind": "article"}], "sources": [{"label": "Code des transports, article L1411-1, I, 1°", "href": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000023085479", "kind": "source"}, {"label": "Kuehne+Nagel, compte de résultat consolidé 2025", "href": "https://2025-annual-report.kuehne-nagel.com/annual-report/consolidated-financial-statements-2025/income-statement", "kind": "source"}], "related": ["ebitda"]},
  'presomption-d-innocence': {
    articles: [{ label: 'Nvidia à Taïwan : démarches politiques et procédure judiciaire', href: '/posts/nvidia-taiwan-demarches-politiques-proces-serveurs/', kind: 'article' }],
    sources: [{ label: 'Ministère taïwanais de la Justice, Code de procédure pénale, article 154', href: 'https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=C0010001&flno=154', detail: 'Présomption jusqu’à une condamnation définitive et établissement des faits par les preuves. Texte officiel chinois consulté le 16 novembre 2026.', kind: 'source' }],
    related: ['chaine-de-conservation-de-la-preuve'],
  },
  'programme-atm': {
    articles: [{ label: 'Lutnick, Cantor et les intérêts financiers des puces', href: '/posts/nvidia-lutnick-cantor-exportations-bitdeer/', kind: 'article' }],
    sources: [{ label: 'Bitdeer / SEC, prospectus du 10 août 2026', href: 'https://www.sec.gov/Archives/edgar/data/1899123/000121390026087060/ea030073702-424b5_bitdeer.htm', detail: 'Couverture, The Offering et Plan of Distribution : instructions, ventes par agent ou principal et commissions. Exemple de programme ATM.', kind: 'source' }],
    related: ['vendor-financing', 'dette-convertible'],
  },
  'vendor-financing': {
    articles: [{ label: 'Nvidia après Huang : le financement des clients', href: '/posts/nvidia-apres-huang-financement-clients/', kind: 'article' }],
    sources: [{ label: 'Nvidia / SEC, Form 10-Q au 26 juillet 2026', href: 'https://www.sec.gov/Archives/edgar/data/1045810/000104581026000075/nvda-20260726.htm', detail: 'Notes 7 et 10 : délais de paiement, engagements et accords avec les clouds IA. MD&A : financement et investissements dans l’écosystème.', kind: 'source' }],
    related: ['dette-convertible', 'garantie-de-pret'],
  },
  "qualification-industrielle": {"articles": [{"label": "SK hynix et la preuve industrielle", "href": "/posts/sk-hynix-preuve-industrielle/", "kind": "article"}], "sources": [{"label": "NIST, Prototyping Platforms for Emerging Technologies", "href": "https://www.nist.gov/programs-projects/prototyping-platforms-emerging-technologies", "kind": "source"}, {"label": "imec, NanoIC pilot line", "href": "https://www.imec-int.com/en/what-we-offer/nanoic-pilot-line-accelerating-beyond-2nm-innovation-across-europe", "kind": "source"}], "related": ["wafer"]},
  exim: {
    articles: [{ label: 'Nvidia : succession et leviers de Washington', href: '/posts/nvidia-succession-washington-champions-ia/', kind: 'article' }],
    sources: [
      { label: 'EXIM, lancement d’ExportAI, 21 mai 2026', href: 'https://www.exim.gov/news/exim-launches-exportai-initiative-strengthen-american-leadership-ai', detail: 'Agence de crédit à l’exportation et outils de financement.', kind: 'source' },
      { label: 'EXIM, ExportSI Initiative', href: 'https://exim.gov/about/special-initiatives/export-si-initiative', detail: 'Éligibilité des opérations et maintien des critères de crédit et de remboursement. Page non datée, consultée le 16 novembre 2026.', kind: 'source' },
    ],
    related: ['garantie-de-pret', 'controle-export'],
  },
  "assurance-d-o": {"articles": [{"label": "Nvidia après Huang : les engagements à l’épreuve de la crise", "href": "/posts/nvidia-apres-huang-contrats-garanties-cout-crise/", "kind": "article"}], "sources": [{"label": "Chubb et Clyde & Co, Emerging multinational management liability risks", "href": "https://www.chubb.com/content/dam/chubb-sites/chubb-com/us-en/business-insurance/management-liability-insights/documents/pdf/2020-01.17-17-01-0262-emerging-mn-mgmt-liability-risks.pdf", "detail": "Section 4 : The make-up of a multinational D&O policy, distinction entre Side A, B et C. Présentation générale, distincte des contrats de Nvidia.", "kind": "source"}]},
  "refinancement-cible": {"articles": [{"label": "Chine : crédit et rachats d’actions", "href": "/posts/chine-credit-1-pourcent-rachats-actions/", "kind": "article"}], "sources": [{"label": "PBOC, NFRA et CSRC : notice fondatrice du refinancement des rachats", "href": "https://www.csrc.gov.cn/anhui/c106363/c7515405/content.shtml", "kind": "source"}], "related": ["rachat-d-actions", "actions-propres", "additionnalite-financiere"]},
  "ai-washing": {"articles": [{"label": "Qantas, IA et travail transféré", "href": "/posts/licenciements-ia-delocalisations-qantas-ai-washing/", "kind": "article"}], "sources": [{"label": "SEC, affirmations trompeuses sur l’usage de l’IA, 18 mars 2024", "href": "https://www.sec.gov/newsroom/press-releases/2024-36", "detail": "Usage du terme dans le conseil en investissement. Les affaires citées concernent Delphia et Global Predictions, pas les restructurations australiennes.", "kind": "source"}], "related": ["externalisation", "exposition-professionnelle-ia"]},
  "externalisation": {"articles": [{"label": "Qantas, IA et travail transféré", "href": "/posts/licenciements-ia-delocalisations-qantas-ai-washing/", "kind": "article"}], "sources": [{"label": "Stijn Broecke, OCDE, Offshoring, Reshoring, and the Evolving Geography of Jobs", "href": "https://www.oecd.org/en/publications/offshoring-reshoring-and-the-evolving-geography-of-jobs_adc9a9d5-en.html", "detail": "Document de travail, page 7, Definitions et figure 1 : distinction entre prestataire extérieur et localisation à l’étranger.", "kind": "source"}], "related": ["delocalisation", "valeur-ajoutee"]},
  "delocalisation": {"articles": [{"label": "Qantas, IA et travail transféré", "href": "/posts/licenciements-ia-delocalisations-qantas-ai-washing/", "kind": "article"}], "sources": [{"label": "Stijn Broecke, OCDE, Offshoring, Reshoring, and the Evolving Geography of Jobs", "href": "https://www.oecd.org/en/publications/offshoring-reshoring-and-the-evolving-geography-of-jobs_adc9a9d5-en.html", "detail": "Document de travail, page 7, Definitions et figure 1 : transfert à une filiale étrangère ou à un prestataire non affilié.", "kind": "source"}], "related": ["externalisation", "tiva"]},
  "reouverture-obligataire": {"intuition": "Une nouvelle adjudication augmente une ligne existante à un prix déterminé lors de cette vente.", "articles": [{"label": "Treasuries à sept ans : une référence et trois adjudications", "href": "/posts/dette-americaine-sept-ans-reouvertures-liquidite/", "kind": "article"}, {"label": "L’autre emprunteur derrière une obligation française", "href": "/posts/dette-francaise-hedge-funds-repo-mars-2026/", "kind": "article"}], "sources": [{"label": "TreasuryDirect, Schedule Of Auction Reopenings", "href": "https://treasurydirect.gov/auctions/when-auctions-happen/schedule-auction-reopenings/", "detail": "Définition avant les tableaux : CUSIP, échéance, taux, prix et intérêts courus.", "kind": "source"}, {"label": "Agence France Trésor, présentation des OAT", "href": "https://www.aft.gouv.fr/fr/presentation-oat", "detail": "Assimilation des tranches, caractéristiques conservées et adjudications en prix pied de coupon. Page non datée, consultée le 18 novembre 2026.", "kind": "source"}], "related": ["adjudication", "coupon-obligataire", "off-the-run"]},
  "off-the-run": {"intuition": "Le statut de référence change au fil des émissions et influence la circulation des titres.", "articles": [{"label": "Treasuries à sept ans : une référence et trois adjudications", "href": "/posts/dette-americaine-sept-ans-reouvertures-liquidite/", "kind": "article"}, {"label": "Le seuil que Bessent n’a jamais annoncé", "href": "/posts/bessent-put-treasury-buybacks-taux-longs/", "kind": "article"}], "sources": [{"label": "Fed de New York, Staff Report 1170, novembre 2025", "href": "https://www.newyorkfed.org/research/staff_reports/sr1170.html", "detail": "Étude des négociations et de la liquidité des Treasuries off-the-run.", "kind": "source"}, {"label": "Liberty Street Economics, 30 juin 2026", "href": "https://libertystreeteconomics.newyorkfed.org/2026/06/liquidity-fades-as-treasuries-age/", "detail": "Définitions initiales et rôle particulier des titres livrables dans les futures.", "kind": "source"}], "related": ["reouverture-obligataire", "repo"]},
  "nda": {"articles": [{"label": "Nvidia : le conseil face au risque Huang", "href": "/posts/nvidia-huang-nda-conseil-financement-ia/", "kind": "article"}], "sources": [{"label": "UK Intellectual Property Office, présentation générale des NDA", "href": "https://www.gov.uk/government/publications/non-disclosure-agreements/non-disclosure-agreements", "kind": "source"}, {"label": "SEC, limites aux entraves aux signalements", "href": "https://www.sec.gov/enforcement-litigation/whistleblower-program/whistleblower-protections", "kind": "source"}]},
  "crs": {"articles": [{"label": "Dubai Papers : les intermédiaires de l’opacité", "href": "/posts/dubai-papers-intermediaires-opacite/", "kind": "article"}], "sources": [{"label": "OCDE, CRS consolidé 2025", "href": "https://www.oecd.org/en/publications/consolidated-text-of-the-common-reporting-standard-2025_055664b1-en.html", "detail": "Consolidation non officielle publiée le 2 juin 2025 ; sections I, V, VI, VIII et X. Mise en œuvre selon les règles nationales et les relations d’échange applicables.", "kind": "source"}], "related": ["kyc"]},
  "correspondance-bancaire": {"intuition": "Une banque peut accéder à un circuit de paiement en passant par une autre banque.", "articles": [{"label": "Deutsche Bank et MKB, les 173 jours d’une rupture", "href": "/posts/deutsche-bank-wingman-alertes-correspondance/", "kind": "article"}], "sources": [{"label": "BRI, supervision de la correspondance bancaire", "href": "https://www.bis.org/publications/fsi-insight-28-closing-loop-amlcft-supervision-correspondent-banking.pdf", "detail": "FSI Insights 28, §1–5 : mécanisme, services et vérification du risque.", "kind": "source"}], "related": ["kyc", "swift"]},
  "kyc": {"articles": [{"label": "Dubai Papers : les intermédiaires de l’opacité", "href": "/posts/dubai-papers-intermediaires-opacite/", "kind": "article"}], "sources": [{"label": "Code monétaire et financier, vigilance à l’égard de la clientèle", "href": "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006072026/LEGISCTA000020179278/", "detail": "Articles L561-4-1, L561-5, L561-5-1, L561-6 et L561-10-2 : identification, relation d’affaires, vigilance continue et examen renforcé, selon les risques.", "kind": "source"}], "related": ["crs"]},
  "trust": {"articles": [{"label": "Les Émirats quittent-ils les affaires de la famille Trump ?", "href": "/posts/trump-emirats-world-liberty/", "kind": "article"}, {"label": "Lutnick, Tether et le prêt familial rapporté", "href": "/posts/lutnick-tether-credit-cession-familiale/", "kind": "article"}], "sources": [{"label": "IRS, instructions du formulaire 1041", "href": "https://www.irs.gov/instructions/i1041", "detail": "Definitions, Trust : propriété, gestion et protection des actifs pour les bénéficiaires.", "kind": "source"}], "related": ["dette-convertible", "stablecoin"]},
  "dette-convertible": {"articles": [{"label": "Lutnick, Tether et le prêt familial rapporté", "href": "/posts/lutnick-tether-credit-cession-familiale/", "kind": "article"}], "sources": [{"label": "SEC Investor.gov, Convertible Securities", "href": "https://www.investor.gov/introduction-investing/investing-basics/glossary/convertible-securities", "detail": "Définition et modalités générales de conversion ; les conditions dépendent du titre.", "kind": "source"}], "related": ["trust", "stablecoin"]},
  'reserves-obligatoires': {
    articles: [{ label: 'Réserves bancaires : les 4,4 milliards en jeu à la BCE', href: '/posts/bce-reserves-obligatoires-milliards-banques-clients/', kind: 'article' }],
    sources: [{ label: 'Règlement BCE (UE) 2021/378, texte consolidé', href: 'https://eur-lex.europa.eu/eli/reg/2021/378/2023-09-20/eng', detail: 'Articles 3, 5, 6 et 9 : solde moyen, assiette, coefficient, abattement et rémunération.', kind: 'source' }],
    related: ['liquidite-excedentaire'],
  },
  'liquidite-excedentaire': {
    articles: [{ label: 'Réserves bancaires : les 4,4 milliards en jeu à la BCE', href: '/posts/bce-reserves-obligatoires-milliards-banques-clients/', kind: 'article' }],
    sources: [
      { label: 'BCE, analyse quotidienne de la liquidité', href: 'https://www.ecb.europa.eu/mopo/liq/html/index.en.html', kind: 'source' },
      { label: 'BCE, définition de la liquidité excédentaire', href: 'https://www.ecb.europa.eu/press/economic-bulletin/focus/2026/html/ecb.ebbox202606_07~68d5d49c60.en.html', kind: 'source' },
    ],
    related: ['reserves-obligatoires'],
  },
  'tpp-agrege': {"articles": [{"label": "Les licences Nvidia et AMD pour la Chine", "href": "/posts/nvidia-h200-licences-chine-bis/", "kind": "article"}, {"label": "Nvidia : Washington vise les usages du calcul à distance", "href": "/posts/nvidia-bis-acces-distant-controles-cloud/", "kind": "article"}, {"label": "Malaisie : Washington suit les clients des puces IA", "href": "/posts/malaisie-puces-ia-client-calcul-controles-americains/", "kind": "article"}], "sources": [{"label": "Federal Register, Addressing Remote Access to Advanced Semiconductors, 91 FR 74970", "href": "https://www.federalregister.gov/documents/2026/11/19/2026-23529/addressing-remote-access-to-advanced-semiconductors", "detail": "§ 772.1 et annexe à la partie 774 : agrégation et notes techniques. Publié et entré en vigueur le 19 novembre 2026, consulté le même jour.", "kind": "source"}], "related": ["gpu", "utilisateur-final"]},
  subpoena: {
    articles: [{ label: 'Les demandes adressées à Nvidia', href: '/posts/nvidia-jensen-huang-2023-maison-blanche/', kind: 'article' }],
    sources: [{ label: 'Cornell Law School, Wex, subpoena', href: 'https://www.law.cornell.edu/wex/subpoena', kind: 'source' }],
    related: ['conflit-d-interets'],
  },
  pac: {
    articles: [{ label: 'Les dons du comité d’Anthropic au Sénat', href: '/posts/nvidia-huang-anthropic-financement-senat/', kind: 'article' }],
    sources: [{ label: 'FEC, règles des fonds électoraux liés aux entreprises', href: 'https://www.fec.gov/help-candidates-and-committees/registering-ssf/understanding-ssf-and-its-connected-organization/', kind: 'source' }],
    related: ['conflit-d-interets'],
  },
  'conflit-d-interets': {
    articles: [{"label": "Trump veut offrir aux États-Unis un bien qu’ils possèdent déjà", "href": "/posts/trump-croix-rouge-washington/", "kind": "article"}, { label: 'Jensen Huang sous serment, Megaspeed dans l’acte d’accusation', href: '/posts/nvidia-huang-senat-megaspeed/', kind: 'article' }, { label: 'Nvidia et les assurances de la Maison-Blanche', href: '/posts/nvidia-huang-congres-trump-lutnick/', kind: 'article' }],
    sources: [{ label: 'Code des États-Unis, 18 USC § 208', href: 'https://www.govinfo.gov/content/pkg/USCODE-2024-title18/html/USCODE-2024-title18-partI-chap11-sec208.htm', kind: 'source' }],
    related: ['controle-export', '13f'],
  },
  'controle-export': {
    articles: [
      { label: 'Megaspeed, la liste américaine et les contrats des hébergeurs', href: '/posts/nvidia-megaspeed-centres-de-donnees/', detail: 'Licences américaines, hébergement et vérification des utilisateurs finaux.', kind: 'article' },
      { label: 'Nvidia, Trump, Lutnick : la sécurité nationale sous influence', href: '/posts/nvidia-trump-lutnick-securite-nationale-influence/', detail: 'Contrôles H200, accès distant et indépendance des enquêtes.', kind: 'article' },
      { label: 'Nvidia, Trump : une alerte au sommet', href: '/posts/nvidia-trump-alerte-sommet/', detail: 'Licences, utilisation à distance et contrôle des destinataires.', kind: 'article' },
      { label: 'L’IA chinoise à l’épreuve de l’usine', href: '/posts/ia-ralentissement-4-chine-puces-memoire-usines/', kind: 'article' },
      { label: 'Nvidia : les conditions du financement et le prêt Aolani', href: '/posts/nvidia-financement-garanties-pret-aolani/', kind: 'article' },
    ],
    sources: [
      { label: 'BIS, EAR 730 : périmètre des contrôles', href: 'https://www.bis.gov/regulations/ear/730', detail: 'Biens, logiciels, technologies et exigences liées aux destinations, utilisateurs et usages.', kind: 'source' },
      { label: 'BIS, prévention du détournement des puces, 13 mai 2025', href: 'https://media.bis.gov/media/documents/ai-counter-diversion-industry-guidance-may-13-2025.pdf', detail: 'Diligences sur les clients, utilisateurs et centres de données.', kind: 'source' },
    ],
    related: ['utilisateur-final', 'gpu'],
  },
  'utilisateur-final': {
    articles: [{ label: 'Jensen Huang sous serment, Megaspeed dans l’acte d’accusation', href: '/posts/nvidia-huang-senat-megaspeed/', kind: 'article' }, { label: 'Nvidia : livraison, financement et accès au calcul', href: '/posts/nvidia-trump-lutnick-securite-nationale-influence/', kind: 'article' }, { label: 'Nvidia, Trump : une alerte au sommet', href: '/posts/nvidia-trump-alerte-sommet/', detail: 'Distinguer livraison du matériel, accès au calcul et usage effectif.', kind: 'article' }],
    sources: [
      { label: 'BIS, EAR 772 : définition de l’end-user', href: 'https://www.bis.gov/regulations/ear/772', detail: 'Définitions d’end-user, d’intermediate consignee et d’ultimate consignee.', kind: 'source' },
      { label: 'BIS, prévention du détournement des puces, 13 mai 2025', href: 'https://media.bis.gov/media/documents/ai-counter-diversion-industry-guidance-may-13-2025.pdf', detail: 'Vérifications de l’utilisateur et des capacités physiques du site.', kind: 'source' },
    ],
    related: ['controle-export', 'gpu'],
  },
  "depot-de-detail": {"articles": [{"label": "Stablecoins et financement des banques", "href": "/posts/stablecoins-depots-circle-tether-banques/", "kind": "article"}], "guides": [{"label": "Lire la solidité d’une banque", "href": "/guides/lire-la-solidite-d-une-banque/", "kind": "guide"}], "sources": [{"label": "Comité de Bâle, LCR : entrées et sorties de trésorerie", "href": "https://www.bis.org/committees/bcbs/basel-framework/standard/lcr/40/inforce/2019-12-15/published/2023-03-30", "detail": "LCR 40.5–40.7 et 40.22–40.24 : particuliers, stabilité et traitement de certaines petites entreprises.", "kind": "source"}, {"label": "BRI, rapport économique annuel 2026, chapitre III", "href": "https://www.bis.org/publications/aer-2026/anchoring-trust-money", "detail": "Scénarios de réserves et Graph 4 : passage de dépôts de détail à des dépôts de gros concentrés.", "kind": "source"}], "related": ["depot-de-gros", "stablecoin"]},
  "depot-de-gros": {"articles": [{"label": "Stablecoins et financement des banques", "href": "/posts/stablecoins-depots-circle-tether-banques/", "kind": "article"}], "guides": [{"label": "Lire la solidité d’une banque", "href": "/guides/lire-la-solidite-d-une-banque/", "kind": "guide"}], "sources": [{"label": "Comité de Bâle, LCR : entrées et sorties de trésorerie", "href": "https://www.bis.org/committees/bcbs/basel-framework/standard/lcr/40/inforce/2019-12-15/published/2023-03-30", "detail": "LCR 40.19, 40.26 et 40.40–40.42 : contreparties, dépôts opérationnels et catégories de financement de gros.", "kind": "source"}, {"label": "BRI, rapport économique annuel 2026, chapitre III", "href": "https://www.bis.org/publications/aer-2026/anchoring-trust-money", "detail": "Scénarios de réserves et Graph 4 : passage de dépôts de détail à des dépôts de gros concentrés.", "kind": "source"}], "related": ["depot-de-detail", "repo"]},
  "responsable-du-traitement": {"articles": [{"label": "Les entreprises derrière un billet Eurostar", "href": "/posts/eurostar-qui-recoit-vos-donnees/", "kind": "article"}], "sources": [{"label": "CNIL, chapitre IV du RGPD", "href": "https://www.cnil.fr/fr/reglement-europeen-protection-donnees/chapitre4", "detail": "Article 26.", "kind": "source"}], "related": ["sous-traitant-rgpd"]},
  "sous-traitant-rgpd": {"articles": [{"label": "Les entreprises derrière un billet Eurostar", "href": "/posts/eurostar-qui-recoit-vos-donnees/", "kind": "article"}], "sources": [{"label": "CNIL, chapitre IV du RGPD", "href": "https://www.cnil.fr/fr/reglement-europeen-protection-donnees/chapitre4", "detail": "Article 28.", "kind": "source"}], "related": ["responsable-du-traitement"]},
  "rejeu-de-session": {"articles": [{"label": "Navigation web enregistrée : utilité et protection", "href": "/posts/rejeu-session-valeur-visite/", "kind": "article"}], "sources": [{"label": "CNIL, recommandation sur le rejeu de session", "href": "https://www.cnil.fr/sites/default/files/2026-11/rejeu_session_recommandation.pdf", "detail": "Introduction et §3.1 : capture et reconstitution des parcours web et mobiles.", "kind": "source"}, {"label": "rrweb, architecture du rejeu web", "href": "https://rrweb.com/docs/", "detail": "Description de la page et événements structurés utilisés pour reconstruire un parcours.", "kind": "source"}], "related": ["masquage-avant-envoi", "pseudonymisation"]},
  "masquage-avant-envoi": {"articles": [{"label": "Navigation web enregistrée : utilité et protection", "href": "/posts/rejeu-session-valeur-visite/", "kind": "article"}], "sources": [{"label": "Contentsquare, traitement des données personnelles", "href": "https://docs.contentsquare.com/en/web/personal-data-handling/", "detail": "At a glance, Where each type is masked et Data sent as-is : transformation dans le navigateur et limites par canal.", "kind": "source"}, {"label": "CNIL, modalités de masquage M1, M2 et M3", "href": "https://www.cnil.fr/sites/default/files/2026-11/rejeu_session_recommandation.pdf", "detail": "§7.1, page 10 : distinguer restriction d’accès, collecte chiffrée et absence de collecte.", "kind": "source"}], "related": ["rejeu-de-session", "chiffrement-cote-client"]},
  "reserve-souple": {"articles": [{"label": "Amazon Ads : le prix du clic sous accusation", "href": "/posts/amazon-ads-prix-du-clic/", "kind": "article"}], "sources": [{"label": "Documentation Amazon Ads", "href": "https://www.aboutamazon.com/company-news/amazon-ftc-sponsored-ads-lawsuit-response", "kind": "source"}], "related": ["cout-par-clic"]},
  "cout-par-clic": {"articles": [{"label": "À qui vendre de la pub quand l’IA fait les courses ?", "href": "/posts/agents-ia-publicite-achats/", "kind": "article"}, {"label": "Amazon Ads : le prix du clic sous accusation", "href": "/posts/amazon-ads-prix-du-clic/", "kind": "article"}], "sources": [{"label": "Documentation Amazon Ads", "href": "https://advertising.amazon.com/solutions/products/sponsored-products", "kind": "source"}], "related": ["reserve-souple", "acos", "roas"]},
  "acos": {"articles": [{"label": "Amazon Ads : le prix du clic sous accusation", "href": "/posts/amazon-ads-prix-du-clic/", "kind": "article"}], "sources": [{"label": "Documentation Amazon Ads", "href": "https://advertising.amazon.com/library/guides/acos-advertising-cost-of-sales", "kind": "source"}], "related": ["cout-par-clic", "roas", "incrementalite"]},
  "roas": {"articles": [{"label": "Amazon Ads : le prix du clic sous accusation", "href": "/posts/amazon-ads-prix-du-clic/", "kind": "article"}], "sources": [{"label": "Documentation Amazon Ads", "href": "https://advertising.amazon.com/library/guides/return-on-ad-spend-roas", "kind": "source"}], "related": ["acos", "cout-par-clic", "incrementalite"]},
  "incrementalite": {"articles": [{"label": "À qui vendre de la pub quand l’IA fait les courses ?", "href": "/posts/agents-ia-publicite-achats/", "kind": "article"}, {"label": "Amazon Ads : le prix du clic sous accusation", "href": "/posts/amazon-ads-prix-du-clic/", "kind": "article"}], "sources": [{"label": "Gordon et al., 2019", "href": "https://www.kellogg.northwestern.edu/academics-research/research/detail/2019/a-comparison-of-approaches-to-advertising-measurement-evidence-from/", "kind": "source"}], "related": ["acos", "roas"]},
  'prix-plancher': {
    intuition: 'Le producteur conserve une protection lorsque la référence contractuelle baisse ; le garant prend en charge l’écart défini par l’accord.',
    formula: 'Exemple simplifié de complément : max(seuil − référence, 0) × volume éligible',
    articles: [{ label: 'Intel, MP Materials et les milliards publics des accords Trump', href: '/posts/intel-mp-materials-portefeuille-trump/', kind: 'article' }],
    sources: [{ label: 'MP Materials / SEC, Price Protection Agreement du 9 juillet 2025', href: 'https://www.sec.gov/Archives/edgar/data/1801368/000119312525157310/d43796dex106.htm', detail: 'Définitions, article II : référence, volumes admissibles, durée et partage des hausses sous condition.', kind: 'source' }],
    related: ['offtake', 'pik', 'warrant'],
  },
  "perimetre-de-validation": {"articles": [{"label": "Chiffrement : la charge de la preuve", "href": "/posts/chiffrement-charge-preuve-acces-messages/", "kind": "article"}], "sources": [{"label": "NIST, FAQ du Cryptographic Module Validation Program", "href": "https://csrc.nist.gov/Projects/cryptographic-module-validation-program/FAQs", "detail": "FAQ P-16 à P-18 et SG-8, version mise à jour le 21 août 2026 : module, version, environnement d’exploitation et limites de l’intégration dans un produit.", "kind": "source"}], "related": ["secnumcloud", "chiffrement-de-bout-en-bout"]},
  "epoc": {"articles": [{"label": "Chiffrement : les autres chemins de l’enquête", "href": "/posts/chiffrement-autres-chemins-enquete-preuve/", "kind": "article"}], "sources": [{"label": "Règlement (UE) 2023/1543", "href": "https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32023R1543", "detail": "Articles 3(8), 9 et 10, considérant 20 : certificat, réception, délais et absence d’obligation de déchiffrement.", "kind": "source"}], "related": ["chaine-de-conservation-de-la-preuve", "chiffrement-de-bout-en-bout"]},
  "chaine-de-conservation-de-la-preuve": {"articles": [{"label": "Chiffrement : les autres chemins de l’enquête", "href": "/posts/chiffrement-autres-chemins-enquete-preuve/", "kind": "article"}], "sources": [{"label": "Europol, Digital forensics: gap analysis", "href": "https://www.europol.europa.eu/cms/sites/default/files/documents/Digital-forensics-gap-analysis.pdf", "detail": "16 octobre 2026, pages physiques 5 et 10 à 11 : définition de la forensique, traçabilité des manipulations et intégrité de la preuve.", "kind": "source"}], "related": ["journal-d-audit", "horodatage"]},
  "remediation": {"articles": [{"label": "Chiffrement : le coût d’un accès détourné", "href": "/posts/chiffrement-acces-detourne-cout-cyberattaque/", "kind": "article"}], "sources": [{"label": "ANSSI, Préparer la remédiation", "href": "https://messervices.cyber.gouv.fr/documents-guides/preparation_remediation_fr-web.pdf", "detail": "Version 1.0, janvier 2026, pages 7 à 8 et 17 à 18 : activités de remédiation et préparation de la restauration.", "kind": "source"}, {"label": "NIST, SP 800-61, révision 3", "href": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf", "detail": "Version finale du 3 avril 2025, pages imprimées 32 à 34 : confinement, éradication et vérification des actifs de restauration.", "kind": "source"}], "related": ["cle-de-recuperation", "journal-d-audit"]},
  "risque-d-accumulation": {"articles": [{"label": "Chiffrement : le coût d’un accès détourné", "href": "/posts/chiffrement-acces-detourne-cout-cyberattaque/", "kind": "article"}], "sources": [{"label": "EIOPA, rapport de stabilité financière, décembre 2025", "href": "https://www.eiopa.europa.eu/document/download/22954698-5042-473a-bd8f-431e6c6d6191_en?filename=EIOPA+Financial+Stability+Report+December+2025.pdf", "detail": "15 décembre 2025, chapitre 4, pages 55 à 57 : accumulation des pertes, dépendances communes et contrats cyber implicites.", "kind": "source"}], "related": ["dependance-commune", "reassurance"]},
  "chiffrement-cote-client": {"articles": [{"label": "iCloud : chiffrement, frontières et coût de sortie", "href": "/posts/icloud-chiffrement-frontieres-cout-sortie/", "kind": "article"}], "sources": [{"label": "CNIL, pratiques de chiffrement dans le cloud public", "href": "https://www.cnil.fr/fr/les-pratiques-de-chiffrement-dans-linformatique-en-nuage-cloud-public", "detail": "22 janvier 2024 : chiffrement côté client, maîtrise et usage des clés, fonctionnalités et métadonnées.", "kind": "source"}], "related": ["chiffrement-de-bout-en-bout", "cle-de-recuperation"]},
  "secnumcloud": {"articles": [{"label": "iCloud : chiffrement, frontières et coût de sortie", "href": "/posts/icloud-chiffrement-frontieres-cout-sortie/", "kind": "article"}], "sources": [{"label": "ANSSI, FAQ sur la qualification SecNumCloud", "href": "https://cyber.gouv.fr/enjeux-technologiques/cloud/faq-qualification-secnumcloud/", "detail": "FAQ courante : offre qualifiée, facteurs juridiques et d’autonomie, portée distincte du service numérique hébergé.", "kind": "source"}], "related": ["reversibilite", "porte-derobee"]},
  "journal-d-audit": {"articles": [{"label": "Chiffrement : accès de l’État, contrôle et financement", "href": "/posts/chiffrement-acces-etat-controle-financement/", "kind": "article"}], "sources": [{"label": "NIST, SP 800-53, révision 5", "href": "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final", "detail": "NIST SP 800-53, révision 5 : contrôle AU-9 et renforcements (2) et (4), protection des traces, stockage distinct et administration réservée.", "kind": "source"}], "related": ["moindre-privilege", "horodatage"]},
  "moindre-privilege": {"articles": [{"label": "Chiffrement : accès de l’État, contrôle et financement", "href": "/posts/chiffrement-acces-etat-controle-financement/", "kind": "article"}], "sources": [{"label": "NIST, SP 800-53, révision 5", "href": "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final", "detail": "NIST SP 800-53, révision 5 : AC-6 définit le moindre privilège ; AC-5 traite séparément de la séparation des tâches.", "kind": "source"}], "related": ["journal-d-audit", "porte-derobee"]},
  "confidentialite-persistante": {"articles": [{"label": "Chiffrement : messages, appareils et sauvegardes", "href": "/posts/chiffrement-messages-appareils-sauvegardes/", "kind": "article"}], "sources": [{"label": "IETF, RFC 9846, TLS 1.3", "href": "https://datatracker.ietf.org/doc/html/rfc9846", "detail": "Juillet 2026 : propriétés et limites de la confidentialité persistante, selon les modes du protocole.", "kind": "source"}, {"label": "Signal, spécification Double Ratchet, révision 4", "href": "https://signal.org/docs/specifications/doubleratchet/", "detail": "4 novembre 2025 : renouvellement des clés, effacement et récupération après une compromission.", "kind": "source"}], "related": ["chiffrement-de-bout-en-bout", "cle-de-recuperation"]},
  "cle-de-recuperation": {"articles": [{"label": "Chiffrement : messages, appareils et sauvegardes", "href": "/posts/chiffrement-messages-appareils-sauvegardes/", "kind": "article"}], "sources": [{"label": "NIST, SP 800-57 Part 1, révision 5", "href": "https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final", "detail": "4 mai 2020, sections 8.2.2.1 et 8.2.2.2 : sauvegarde et récupération des éléments cryptographiques, selon leur usage.", "kind": "source"}, {"label": "Signal, sauvegardes sécurisées", "href": "https://support.signal.org/hc/en-us/articles/9708267671322-Signal-Secure-Backups", "detail": "Documentation courante : rôle de la clé de récupération pour restaurer l’archive chiffrée de ce service.", "kind": "source"}], "related": ["confidentialite-persistante", "chiffrement-de-bout-en-bout"]},
  "chiffrement-de-bout-en-bout": {"articles": [{"label": "Chiffrement : la protection débattue à l’Assemblée", "href": "/posts/chiffrement-portes-derobees-gouvernement/", "kind": "article"}], "sources": [{"label": "CNIL, accès aux données chiffrées", "href": "https://www.cnil.fr/fr/lacces-des-autorites-publiques-aux-donnees-chiffrees", "detail": "Analyse du 30 août 2017 : copies accessibles, dispositifs d’accès et protection du contenu.", "kind": "source"}, {"label": "CISA, guide des communications mobiles, version 2", "href": "https://www.govinfo.gov/content/pkg/GOVPUB-HS2-PURL-gpo250552/pdf/GOVPUB-HS2-PURL-gpo250552.pdf", "detail": "24 novembre 2025, pages 1–2 : chiffrement de bout en bout, métadonnées et appareils liés.", "kind": "source"}]},
  "porte-derobee": {"articles": [{"label": "Chiffrement : la protection débattue à l’Assemblée", "href": "/posts/chiffrement-portes-derobees-gouvernement/", "kind": "article"}], "sources": [{"label": "CNIL, risques des portes dérobées", "href": "https://www.cnil.fr/fr/lacces-des-autorites-publiques-aux-donnees-chiffrees", "detail": "30 août 2017 : portes dérobées, clés maîtresses et risque collectif.", "kind": "source"}, {"label": "IETF, RFC 2804, section 1", "href": "https://www.rfc-editor.org/rfc/rfc2804", "detail": "Mai 2000, Summary position : complexité et protection de l’accès aux fonctions d’interception.", "kind": "source"}]},
  'floor-plan': {
    articles: [{ label: 'BYD : financer la voiture de la Chine au client français', href: '/posts/byd-financement-voiture-chine-france/', detail: 'Stocks, créances fournisseurs et location automobile : des mécanismes et des périmètres distincts.', kind: 'article' }],
    sources: [{ label: 'CGI Finance, financement de stocks', href: 'https://www.cgifinance.fr/auto/perennite-priorite-besoins-exploitation/', detail: 'Présentation commerciale officielle du floor plan VN/VO et des agios sur la partie utilisée ; elle décrit un produit, sans établir son emploi dans tout le réseau BYD.', kind: 'source' }],
  },
  'refaction-tarifaire': {
    articles: [{ label: 'Google à Ozans : le financement des infrastructures', href: '/posts/google-ozans-qui-finance-les-infrastructures/', detail: 'Les ouvrages de raccordement partagés à 70/30, les liaisons de secours et le périmètre du financement collectif.', kind: 'article' }, { label: 'Data centers en France, qui paie pour les places réservées sur le réseau ?', href: '/posts/data-centers-france-prix-place-reseau-electrique/', kind: 'article' }],
    sources: [
      { label: 'Arrêté du 30 novembre 2017, article 1', href: 'https://www.legifrance.gouv.fr/loda/id/JORFTEXT000036128734', detail: 'Taux de réfaction de 30 % pour le raccordement des installations de consommation aux réseaux publics en haute tension HTB ; version en vigueur consultée le 6 novembre 2026.', kind: 'source' },
      { label: 'CRE, raccordement et accès au réseau', href: 'https://www.cre.fr/electricite/reseaux-delectricite/raccordement-et-acces-au-reseau.html', detail: 'Conditions financières : couverture tarifaire partielle du raccordement, contribution du demandeur et financement des renforcements.', kind: 'source' },
    ],
  },
  'rappel-de-virement': {
    articles: [{ label: 'Arkéa : bloquer, tracer et récupérer les fonds', href: '/posts/arkea-bloquer-tracer-recuperer/', detail: 'Les étapes bancaires et judiciaires du retour des fonds après une fraude.', kind: 'article' }],
    sources: [
      { label: 'European Payments Council, SCT 2025 v1.2', href: 'https://www.europeanpaymentscouncil.eu/sites/default/files/kb/file/2026-09/EPC125-05%202025%20SCT%20Rulebook%20version%201.2.pdf', detail: 'Version effective au 30 septembre 2026, §4.3.2.3 : rappel pour fraude sous 13 mois suivant l’exécution ; réponse positive ou négative sous 15 jours ouvrables bancaires au sens du schéma après réception. La restitution reste conditionnelle.', kind: 'source' },
      { label: 'European Payments Council, SCT Inst 2025 v1.2', href: 'https://www.europeanpaymentscouncil.eu/sites/default/files/kb/file/2026-09/EPC004-16%202025%20SCT%20Instant%20Rulebook%20v1.2.pdf', detail: 'Version effective au 30 septembre 2026, §4.3.2.2 : mêmes délais pour le rappel pour fraude et la réponse. Le délai de réponse concerne le traitement de la demande, avec une issue positive ou négative.', kind: 'source' },
    ],
  },
  "look-to-book": {"articles": [{"label": "Billets d’avion et recherches des agents IA", "href": "/posts/billets-avion-agents-ia-signal-demande/", "kind": "article"}], "sources": [{"label": "IATA, Look-to-Book, 7 octobre 2025", "href": "https://www.iata.org/en/publications/newsletters/airline-retailing-hub/look-to-book-white-paper/", "kind": "source"}], "related": ["tarification-algorithmique"]},
  "minerais-critiques": {"articles": [{"label": "Minerais critiques : les propriétaires des mines américaines", "href": "/posts/mines-americaines-minerais-critiques-propriete-etrangere/", "kind": "article"}], "sources": [{"label": "USGS, liste des minerais critiques 2025", "href": "https://www.usgs.gov/news/science-snippet/interior-department-releases-final-2025-list-critical-minerals", "kind": "source"}], "related": ["dependance-nette-aux-importations"]},
  "dependance-nette-aux-importations": {"articles": [{"label": "Minerais critiques : les propriétaires des mines américaines", "href": "/posts/mines-americaines-minerais-critiques-propriete-etrangere/", "kind": "article"}], "sources": [{"label": "USGS, Mineral Commodity Summaries 2026", "href": "https://pubs.usgs.gov/publication/mcs2026", "kind": "source"}], "related": ["minerais-critiques"]},
  frr: {
    intuition: 'La réalisation d’un jalon ouvre la voie à une évaluation, puis à un versement conditionnel.',
    articles: [{ label: 'Souveraineté numérique européenne : le relais financier', href: '/posts/souverainete-numerique-europe-financement-2026/', detail: 'Fin des financements de relance et continuité des infrastructures numériques.', kind: 'article' }],
    sources: [{ label: 'Commission européenne, rapport annuel FRR 2026', href: 'https://reforms-investments.ec.europa.eu/publications-0/recovery-and-resilience-facility-annual-report-2026_en', detail: 'Rapport du 7 octobre 2026 : réformes, jalons, demandes de paiement et trois échéances de clôture.', kind: 'source' }],
    related: ['capex', 'financement-mixte', 'additionnalite-financiere'],
  },
  apportionment: {
    articles: [{ label: 'Trump et le contrôle des paiements fédéraux', href: '/posts/trump-doge-controle-paiements-federaux/', kind: 'article' }],
    sources: [{ label: 'Congressional Research Service, OMB Reporting on Apportionments', href: 'https://www.congress.gov/crs_external_products/IN/PDF/IN12538/IN12538.9.pdf', detail: 'Version du 21 août 2025. Modes de répartition, portée des notes et obligations de publication.', kind: 'source' }],
    related: ['credits-budgetaires-americains'],
  },
  'compte-de-garde': {
    articles: [{ label: 'Pétrole vénézuélien et comptes de garde', href: '/posts/trump-petrole-venezuela-comptes-garde/', kind: 'article' }],
    sources: [
      { label: 'Décret américain 14373 du 9 janvier 2026, §5', href: 'https://www.govinfo.gov/content/pkg/DCPD-202600013/html/DCPD-202600013.htm', detail: 'Propriété souveraine des fonds vénézuéliens et instructions de versement ou de transfert.', kind: 'source' },
      { label: 'Office of Foreign Assets Control, FAQ 1263', href: 'https://ofac.treasury.gov/faqs/1263', detail: 'Obligations de dépôt au titre de certaines licences et exception pour l’aide liée au séisme.', kind: 'source' },
    ],
    related: ['credits-budgetaires-americains'],
  },
  rescission: {
    articles: [{ label: 'Crédits gelés et transferts fédéraux sous Trump', href: '/posts/trump-credits-geles-transferts-federaux/', kind: 'article' }],
    sources: [
      { label: 'Code des États-Unis, titre 2, §683', href: 'https://uscode.house.gov/us/usc/t2/s683/', detail: 'Message spécial, examen d’une proposition d’annulation et obligation de remettre les crédits à disposition.', kind: 'source' },
      { label: 'Government Accountability Office, Impoundment Control Act', href: 'https://www.gao.gov/legal/appropriations-law/impoundment-control-act', detail: 'Procédures applicables aux propositions d’annulation et aux reports, avec décisions du GAO.', kind: 'source' },
    ],
    related: ['credits-budgetaires-americains', 'apportionment'],
  },
  'credits-budgetaires-americains': {
    articles: [{ label: 'Midterms : pouvoirs publics et milliards engagés', href: '/posts/midterms-pouvoirs-milliards-engages/', kind: 'article' }],
    sources: [{ label: 'Congressional Budget Office, Common Budgetary Terms Explained', href: 'https://www.cbo.gov/publication/57660', detail: 'Décembre 2021 : autorité budgétaire, engagements, paiements et lois de financement provisoire.', kind: 'source' }],
    related: ['reconciliation-budgetaire'],
  },
  'reconciliation-budgetaire': {
    articles: [{ label: 'Midterms : pouvoirs publics et milliards engagés', href: '/posts/midterms-pouvoirs-milliards-engages/', kind: 'article' }],
    sources: [{ label: 'Congressional Research Service, The Reconciliation Process: Frequently Asked Questions', href: 'https://www.congress.gov/crs-product/R48444', detail: 'Version du 6 mars 2025 : champ, limites du débat au Sénat et exemples de veto.', kind: 'source' }],
    related: ['credits-budgetaires-americains'],
  },
  "redondance": {"articles": [{"label": "Résilience industrielle : financer le secours", "href": "/posts/guerre-machines-07-prix-resilience-secours/", "kind": "article"}], "sources": [{"label": "National Institute of Standards and Technology (NIST), Guide de sécurité des technologies opérationnelles, NIST SP 800-82 révision 3", "href": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-82r3.pdf", "detail": "Page imprimée 12 : redondance et limites face à une attaque malveillante.", "kind": "source"}], "related": ["ot", "continuite-de-service"]},

  "nis2": {"articles": [{"label": "Machines connectées : règles européennes et assistance", "href": "/posts/guerre-machines-06-europe-parc-installe-nis2-cra/", "kind": "article"}], "sources": [{"label": "Directive (UE) 2022/2555", "href": "https://eur-lex.europa.eu/eli/dir/2022/2555/oj", "detail": "Articles 2–3, 20–23 et annexes I–II : champ, gestion du risque et signalement.", "kind": "source"}], "related": ["cra", "ot"]},
  "periode-d-assistance": {"articles": [{"label": "Machines connectées : règles européennes et assistance", "href": "/posts/guerre-machines-06-europe-parc-installe-nis2-cra/", "kind": "article"}], "sources": [{"label": "Règlement (UE) 2024/2847", "href": "https://eur-lex.europa.eu/eli/reg/2024/2847/oj", "detail": "Articles 3, 13(8)–(9), 13(19) et 71 : durée, disponibilité et date d’application.", "kind": "source"}], "related": ["cra"]},

  "pertes-d-exploitation": {"articles": [{"label": "Sabotage du froid : stocks, assurance et trésorerie", "href": "/posts/guerre-machines-05-stocks-assurance-tresorerie/", "kind": "article"}], "sources": [{"label": "France Assureurs, L’assurance des pertes d’exploitation de l’entreprise", "href": "https://www.franceassureurs.fr/lassurance-protege-finance-et-emploie/lassurance-protege/lassurance-en-pratique-pour-les-professionnels/assurance-des-pertes-exploitation-de-entreprise/", "detail": "Garanties proposées, période d’indemnisation et franchises.", "kind": "source"}], "related": ["subrogation", "chaine-du-froid"]},
  "subrogation": {"articles": [{"label": "Sabotage du froid : stocks, assurance et trésorerie", "href": "/posts/guerre-machines-05-stocks-assurance-tresorerie/", "kind": "article"}], "sources": [{"label": "Légifrance, République française, Code des assurances, article L121-12", "href": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000051786012", "detail": "Les trois alinéas, notamment le premier sur le paiement et sa limite ; loi du 23 juin 2025, article 3.", "kind": "source"}], "related": ["pertes-d-exploitation"]},

  "attribution-cyber": {"articles": [{"label": "Sabotage industriel et attribution", "href": "/posts/guerre-machines-04-sabotage-attribution/", "kind": "article"}], "sources": [{"label": "CERT-EU, Cyber Threat Intelligence Framework, révision du 8 avril 2026", "href": "https://cert.europa.eu/publications/threat-intelligence/cyber-threat-intelligence-framework/", "detail": "Sections 10–11 : attribution technique, politique et limites des liens géographiques.", "kind": "source"}], "related": ["ot", "horodatage"]},
  "horodatage": {"articles": [{"label": "Sabotage industriel et attribution", "href": "/posts/guerre-machines-04-sabotage-attribution/", "kind": "article"}], "sources": [{"label": "NIST SP 800-82r3, septembre 2023", "href": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-82r3.pdf", "detail": "Section 6.2.12, page imprimée 125 : horodatage et synchronisation pour le recoupement des journaux.", "kind": "source"}], "related": ["attribution-cyber"]},

  "telemaintenance": {"articles": [{"label": "Télémaintenance : accès des prestataires", "href": "/posts/guerre-machines-03-telemaintenance-prestataires/", "kind": "article"}], "sources": [{"label": "ANSSI, mesures détaillées v2, 27 novembre 2025", "href": "https://messervices.cyber.gouv.fr/documents-guides/Guide_Systemes_industriels__Mesures_detaillees_v2.pdf", "detail": "Section 4.2.5.1, pages imprimées 73–74 : diagnostic, maintenance et exploitation à distance.", "kind": "source"}], "related": ["ot", "reversibilite"]},
  "consigne-de-temperature": {"articles": [{"label": "Les congélateurs devenus une cible", "href": "/posts/guerre-machines-01-congelateurs-cible/", "kind": "article"}], "sources": [{"label": "Danfoss, Refrigeration controllers", "href": "https://www.danfoss.com/en-gb/service-and-support/case-stories/dcs/refrigeration-controllers/", "kind": "source"}], "related": ["chaine-du-froid"]},
  "chaine-du-froid": {"articles": [{"label": "Les congélateurs devenus une cible", "href": "/posts/guerre-machines-01-congelateurs-cible/", "kind": "article"}, {"label": "Sabotage du froid : stocks et assurance", "href": "/posts/guerre-machines-05-stocks-assurance-tresorerie/", "kind": "article"}], "sources": [{"label": "Union européenne, règlement 852/2004, article 1 et annexe II, chapitre IX", "href": "https://eur-lex.europa.eu/eli/reg/2004/852/oj?locale=fr", "kind": "source"}], "related": ["consigne-de-temperature"]},

  "crawl": {"articles": [{"label": "Cloudflare : qui tient le compteur des usages IA ?", "href": "/posts/cloudflare-contenus-ia-compteur-paiement/", "kind": "article"}], "sources": [{"label": "Cloudflare, Pay Per Crawl", "href": "https://developers.cloudflare.com/ai-crawl-control/features/pay-per-crawl/what-is-pay-per-crawl/", "kind": "source"}], "related": ["usage-facturable", "http-402"]},
  'heures-facturables': {
    intuition: 'À tarif horaire constant, une heure de travail économisée peut aussi être une heure de moins à vendre.',
    articles: [{ label: 'Qui empoche le temps gagné avec l’IA ?', href: '/posts/ia-temps-gagne-productivite-facturation/', kind: 'article' }],
    sources: [{ label: 'Choi et Xie, Human + AI in Accounting', href: 'https://onlinelibrary.wiley.com/doi/10.1111/1475-679X.70052', detail: 'Tableau 3 et annexe A, heures facturables déclarées par les comptables.', kind: 'source' }, { label: 'Infosys, rapport annuel 2026', href: 'https://www.sec.gov/Archives/edgar/data/1067491/000119312526270520/infy-20260331.htm', detail: 'Rubrique 5, contrats au temps passé et au forfait.', kind: 'source' }],
    related: ['usage-facturable', 'part-du-travail'],
  },
  "usage-facturable": {"articles": [{"label": "Cloudflare : qui tient le compteur des usages IA ?", "href": "/posts/cloudflare-contenus-ia-compteur-paiement/", "kind": "article"}], "sources": [{"label": "Cloudflare, Pay Per Use", "href": "https://blog.cloudflare.com/pay-per-use/", "kind": "source"}], "related": ["crawl", "http-402"]},
  "http-402": {"articles": [{"label": "Cloudflare : qui tient le compteur des usages IA ?", "href": "/posts/cloudflare-contenus-ia-compteur-paiement/", "kind": "article"}], "sources": [{"label": "IETF, RFC 9110, §15.5.3", "href": "https://www.rfc-editor.org/rfc/rfc9110.html#name-402-payment-required", "kind": "source"}], "related": ["crawl", "usage-facturable"]},

  "spv": {"articles": [{"label": "Jupiter, sur la piste des créanciers de l’IA", "href": "/posts/jupiter-hsbc-banques-europeennes-financement-ia/", "kind": "article"}, {"label": "Broadcom, Anthropic et Blackstone : le risque des 63milliards", "href": "/posts/broadcom-anthropic-blackstone-risque-63-milliards/", "kind": "article"}], "sources": [{"label": "IFRS10: contrôle et consolidation (référentiel IFRS)", "href": "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-10-consolidated-financial-statements/", "kind": "source"}]},
  "reglement-par-compensation": {"articles": [{"label": "Broadcom, Anthropic et Blackstone : le risque des 63milliards", "href": "/posts/broadcom-anthropic-blackstone-risque-63-milliards/", "kind": "article"}], "sources": [{"label": "Anthropic–Broadcom, Note Purchase Agreement, §2.1(a) et(c)", "href": "https://www.sec.gov/Archives/edgar/data/2130357/000162828026067168/exhibit44-sx1.htm", "kind": "source"}]},
  "parc-installe": {"articles": [{"label": "ASML : la seconde vie financière des machines à puces", "href": "/posts/asml-seconde-vie-financiere-machines-puces/", "kind": "article"}], "sources": [{"label": "ASML, Customer support", "href": "https://www.asml.com/en/products/customer-support", "kind": "source"}]},
  "marge-sur-couts-variables": {"articles": [{"label": "Le coût d’une panne Internet", "href": "/posts/prix-heure-sans-internet/", "kind": "article"}], "sources": [{"label": "Bpifrance Création, taux de marge sur coûts variables", "href": "https://bpifrance-creation.fr/taux-marge-couts-variables", "kind": "source"}], "related": ["profit-brut"]},
  "profit-brut": {"articles": [{"label": "ASML : la seconde vie financière des machines à puces", "href": "/posts/asml-seconde-vie-financiere-machines-puces/", "kind": "article"}], "sources": [{"label": "ASML, 2026 EU-IFRS interim report, pp. 5 and 12", "href": "https://www.sec.gov/Archives/edgar/data/937966/000162828026048235/statutoryinterimreport20.htm", "kind": "source"}]},
  "euv": {"articles": [{"label": "ASML : la seconde vie financière des machines à puces", "href": "/posts/asml-seconde-vie-financiere-machines-puces/", "kind": "article"}], "sources": [{"label": "ASML, TWINSCAN NXE:3800E", "href": "https://www.asml.com/en/products/euv-lithography-systems/twinscan-nxe-3800e", "kind": "source"}]},
  "glissement-annuel": {"articles": [{"label": "Comment le pouvoir iranien tient quand les familles se privent", "href": "/posts/iran-sanctions-economie/", "kind": "article"}, {"label": "Inflation et budget : des expositions différentes", "href": "/posts/inflation-budget/", "kind": "article"}], "sources": [{"label": "Insee, méthode de l’IPC base 2025", "href": "https://www.insee.fr/fr/statistiques/documentation/IPC_Note_methodologique_en_bref_2026.pdf", "kind": "source"}, {"label": "BCE, mesure de l’inflation", "href": "https://www.ecb.europa.eu/ecb-and-you/explainers/tell-me-more/html/what_is_inflation.en.html", "kind": "source"}], "related": ["ponderation-de-consommation"]},
  "ponderation-de-consommation": {"articles": [{"label": "Inflation et budget : des expositions différentes", "href": "/posts/inflation-budget/", "kind": "article"}], "sources": [{"label": "Insee, méthode de l’IPC base 2025", "href": "https://www.insee.fr/fr/statistiques/documentation/IPC_Note_methodologique_en_bref_2026.pdf", "kind": "source"}, {"label": "Insee, simulateur et limites du panier personnalisé", "href": "https://www.insee.fr/fr/statistiques/2418131", "kind": "source"}], "related": ["glissement-annuel"]},
  "taux-d-effort-en-logement": {"articles": [{"label": "Inflation et budget : des expositions différentes", "href": "/posts/inflation-budget/", "kind": "article"}], "sources": [{"label": "Insee, logement et budget des ménages, début 2024", "href": "https://www.insee.fr/fr/statistiques/9053584", "kind": "source"}], "related": ["depenses-pre-engagees"]},
  "depenses-pre-engagees": {"articles": [{"label": "Inflation et budget : des expositions différentes", "href": "/posts/inflation-budget/", "kind": "article"}], "sources": [{"label": "Insee, définition des dépenses pré-engagées", "href": "https://www.insee.fr/fr/metadonnees/definition/c1358", "kind": "source"}], "related": ["taux-d-effort-en-logement"]},
  "afest": {"articles": [{"label": "IA et apprentissage : préparer la relève", "href": "/posts/ia-apprentissage-juniors/", "kind": "article"}], "sources": [{"label": "Code du travail, article D6313-3-2", "detail": "Les quatre composantes de l’action de formation en situation de travail.", "href": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000038022325", "kind": "source"}], "related": ["evaluation-sans-assistance"]},
  "exposition-professionnelle-ia": {"articles": [{"label": "IA et apprentissage : préparer la relève", "href": "/posts/ia-apprentissage-juniors/", "kind": "article"}], "sources": [{"label": "OIT, Workers’ exposure to AI, 17 avril 2026", "detail": "Points clés : définition des indicateurs, limites et distinction entre exposition et conséquences sur l’emploi.", "href": "https://www.ilo.org/publications/workers%E2%80%99-exposure-ai-what-indicators-tell-us-%E2%80%93-and-what-they-don%E2%80%99t", "kind": "source"}], "related": []},
  "evaluation-sans-assistance": {"articles": [{"label": "IA et apprentissage : préparer la relève", "href": "/posts/ia-apprentissage-juniors/", "kind": "article"}], "sources": [{"label": "Shen et Tamkin, How AI Impacts Skill Formation, version 2", "detail": "Deux tâches d’apprentissage de Trio, puis quiz immédiat sans IA ; prépublication.", "href": "https://arxiv.org/abs/2601.20245v2", "kind": "source"}, {"label": "Bastani et al., PNAS, 2025", "detail": "Entraînement assisté, puis examen sans aide dans les séances de l’expérience.", "href": "https://doi.org/10.1073/pnas.2422633122", "kind": "source"}], "related": ["afest", "erreur-standard"]},
  "erreur-standard": {"articles": [{"label": "IA et apprentissage : préparer la relève", "href": "/posts/ia-apprentissage-juniors/", "kind": "article"}], "sources": [{"label": "Bastani et al., PNAS, tableau 1", "detail": "Note : erreurs standards robustes HC1, regroupées par classe ; résultats normalisés entre 0 et 1.", "href": "https://doi.org/10.1073/pnas.2422633122", "kind": "source"}], "related": ["evaluation-sans-assistance"]},
  "ioss": {"articles": [{"label": "Petits colis : frais, TVA et prix payé", "href": "/posts/petits-colis-frais/", "kind": "article"}], "sources": [{"label": "Commission européenne, guichet unique TVA", "href": "https://vat-one-stop-shop.ec.europa.eu/one-stop-shop_en", "detail": "Régime à l’importation : champ, seuil, exclusions et déclarations mensuelles.", "kind": "source"}], "related": ["article-douanier", "valeur-intrinseque", "incidence-fiscale"]},
  "article-douanier": {"articles": [{"label": "Petits colis : frais, TVA et prix payé", "href": "/posts/petits-colis-frais/", "kind": "article"}], "sources": [{"label": "Code des douanes de l’Union, règlement 2026/2108", "href": "https://eur-lex.europa.eu/eli/reg/2026/2108/oj/eng", "detail": "Article 5(78), définition ; article 20, unité des frais de traitement.", "kind": "source"}, {"label": "Commission européenne, guide douanier du 5 octobre 2026", "href": "https://taxation-customs.ec.europa.eu/document/download/053e5b4e-f0be-4f20-9a23-3e3b659a6676_en?filename=Customs+Guidance+on+EUR+3+customs+duty.pdf", "detail": "Pages 14–17 : lignes, classement et regroupement ; guide explicatif.", "kind": "source"}], "related": ["valeur-intrinseque", "ioss", "incidence-fiscale"]},
  "valeur-intrinseque": {"articles": [{"label": "Petits colis : frais, TVA et prix payé", "href": "/posts/petits-colis-frais/", "kind": "article"}], "sources": [{"label": "Règlement délégué 2020/877", "href": "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32020R0877", "detail": "Article 1(1)(b), point 48 ajouté au règlement 2015/2446.", "kind": "source"}], "related": ["article-douanier", "ioss"]},
  "dram": {"articles": [{"label": "L’IA s’invite dans le prix des ordinateurs", "href": "/posts/ia-memoire-prix-ordinateurs/", "detail": "Mémoire, arbitrages de capacité et transmission des coûts aux prix des ordinateurs.", "kind": "article"}], "sources": [{"label": "Samsung Semiconductor, fonction de la DRAM", "href": "https://semiconductor.samsung.com/dram/", "detail": "Mémoire de travail, rafraîchissement périodique, volatilité et familles DDR/HBM.", "kind": "source"}], "related": ["hbm", "nand", "ssd", "wafer", "asp"]},
  "asp": {"articles": [{"label": "L’IA s’invite dans le prix des ordinateurs", "href": "/posts/ia-memoire-prix-ordinateurs/", "detail": "Mémoire, arbitrages de capacité et transmission des coûts aux prix des ordinateurs.", "kind": "article"}], "sources": [{"label": "HP Inc., 10-Q, trimestre clos le 31 juillet 2026", "href": "https://www.sec.gov/Archives/edgar/data/47217/000004721726000051/hpq-20260731.htm", "detail": "Personal Systems, p45 : prix moyens, volumes et rôles distincts des tarifs, du change et de la gamme.", "kind": "source"}], "related": ["dram"]},
  "financement-mixte": {"articles": [{"label": "Transition énergétique : qui absorbe la première perte ?", "href": "/posts/transition-energetique-premiere-perte-finance-mixte/", "detail": "Ordre des pertes, garanties, valeur du soutien public et additionnalité.", "kind": "article"}], "sources": [{"label": "AIE–Convergence, financement mixte en Asie du Sud-Est", "href": "https://www.iea.org/reports/developing-blended-finance-pathways-for-renewable-energy-in-southeast-asia", "kind": "source"}, {"label": "OCDE, guide du financement mixte 2025", "href": "https://www.oecd.org/en/publications/oecd-dac-blended-finance-guidance-2025_e4a13d2c-en.html", "kind": "source"}], "related": ["premiere-perte", "concessionnalite", "additionnalite-financiere"]},
  "premiere-perte": {"articles": [{"label": "Transition énergétique : qui absorbe la première perte ?", "href": "/posts/transition-energetique-premiere-perte-finance-mixte/", "detail": "Ordre des pertes, garanties, valeur du soutien public et additionnalité.", "kind": "article"}], "sources": [{"label": "AIE–Convergence, financement mixte en Asie du Sud-Est", "href": "https://www.iea.org/reports/developing-blended-finance-pathways-for-renewable-energy-in-southeast-asia", "kind": "source"}], "related": ["financement-mixte", "concessionnalite"]},
  "concessionnalite": {"articles": [{"label": "Transition énergétique : qui absorbe la première perte ?", "href": "/posts/transition-energetique-premiere-perte-finance-mixte/", "detail": "Ordre des pertes, garanties, valeur du soutien public et additionnalité.", "kind": "article"}], "sources": [{"label": "IFC, définition et calcul de la concessionnalité", "href": "https://www.ifc.org/en/what-we-do/sector-expertise/blended-finance/how-blended-finance-works", "kind": "source"}, {"label": "OCDE, guide du financement mixte 2025", "href": "https://www.oecd.org/en/publications/oecd-dac-blended-finance-guidance-2025_e4a13d2c-en.html", "kind": "source"}], "related": ["financement-mixte", "premiere-perte", "additionnalite-financiere"]},
  "additionnalite-financiere": {"articles": [{"label": "Chine : crédit et rachats d’actions", "href": "/posts/chine-credit-1-pourcent-rachats-actions/", "kind": "article"}, {"label": "Transition énergétique : qui absorbe la première perte ?", "href": "/posts/transition-energetique-premiere-perte-finance-mixte/", "detail": "Ordre des pertes, garanties, valeur du soutien public et additionnalité.", "kind": "article"}], "sources": [{"label": "AIE–Convergence, financement mixte en Asie du Sud-Est", "href": "https://www.iea.org/reports/developing-blended-finance-pathways-for-renewable-energy-in-southeast-asia", "kind": "source"}, {"label": "OCDE, guide du financement mixte 2025", "href": "https://www.oecd.org/en/publications/oecd-dac-blended-finance-guidance-2025_e4a13d2c-en.html", "kind": "source"}], "related": ["financement-mixte", "concessionnalite"]},
  "rldc": {"articles": [{"label": "Stablecoins : le partage du revenu des réserves", "href": "/posts/stablecoins-remuneration-reserves-occ-circle-coinbase/", "detail": "Circle, Coinbase, droits du détenteur et conditions de rémunération.", "kind": "article"}], "sources": [{"label": "Circle / SEC, Form 10-Q au 30 juin 2026", "href": "https://www.sec.gov/Archives/edgar/data/1876042/000187604226000248/crcl-20260630.htm", "detail": "États financiers et analyse des revenus de réserve, coûts de distribution et mesure RLDC.", "kind": "source"}, {"label": "Circle, USDC Terms hors EEE", "href": "https://www.circle.com/legal/usdc-terms", "detail": "Version du 15 octobre 2026, §2 : droits de remboursement et absence de droit du détenteur aux intérêts des réserves.", "kind": "source"}], "related": ["revenu-de-reserve", "usdc"]},
  "revenu-de-reserve": {"articles": [{"label": "Stablecoins : le partage du revenu des réserves", "href": "/posts/stablecoins-remuneration-reserves-occ-circle-coinbase/", "detail": "Circle, Coinbase, droits du détenteur et conditions de rémunération.", "kind": "article"}], "sources": [{"label": "Circle / SEC, Form 10-Q au 30 juin 2026", "href": "https://www.sec.gov/Archives/edgar/data/1876042/000187604226000248/crcl-20260630.htm", "detail": "États financiers et analyse des revenus de réserve, coûts de distribution et mesure RLDC.", "kind": "source"}, {"label": "Circle, USDC Terms hors EEE", "href": "https://www.circle.com/legal/usdc-terms", "detail": "Version du 15 octobre 2026, §2 : droits de remboursement et absence de droit du détenteur aux intérêts des réserves.", "kind": "source"}], "related": ["rldc", "stablecoin", "t-bill"]},
  "effacement-electrique": {"articles": [{"label": "Tempo : comment se fabrique un jour rouge", "href": "/posts/tempo-jours-rouges-algorithme-facture/", "detail": "Sélection des jours, contraintes de calendrier et effets tarifaires.", "kind": "article"}], "sources": [{"label": "Code de l’énergie, article L271-1", "href": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000051560261", "detail": "Réduction temporaire par rapport à une référence, avec hausse possible de consommation avant ou après.", "kind": "source"}, {"label": "Médiateur national de l’énergie, énergie-info", "href": "https://www.energie-info.fr/fiche_pratique/les-offres-de-fourniture-de-type-tempo-comment-ca-marche/", "detail": "Fonctionnement des offres à effacement, calendrier commun et prix propres aux fournisseurs.", "kind": "source"}], "related": ["consommation-residuelle"]},
  "consommation-residuelle": {"articles": [{"label": "Tempo : comment se fabrique un jour rouge", "href": "/posts/tempo-jours-rouges-algorithme-facture/", "detail": "Sélection des jours, contraintes de calendrier et effets tarifaires.", "kind": "article"}], "sources": [{"label": "RTE, méthode de sélection des jours PP, 30 septembre 2026", "href": "https://www.services-rte.com/files/live/sites/services-rte/files/methode_selection_jourspp_2026-09-30.pdf", "detail": "Page 4 : définition du critère résiduel prévu et sélection des jours PP.", "kind": "source"}], "related": ["effacement-electrique"]},
  'amortissement-comptable': {
    formula: 'Charge annuelle initiale en linéaire = (coût initial − valeur résiduelle estimée) / durée d’utilisation',
    articles: [{ label: 'La seconde vie des GPU', href: '/posts/gpu-valeur-revente-amortissement-whitefiber-coreweave/', kind: 'article' }],
    sources: [
      { label: 'IFRS Foundation, IAS 16', href: 'https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2026/issued/ias16.html', detail: 'Paragraphes 50–51 et 60–63 : montant amortissable, révision des estimations, méthode linéaire et traitement distinct des pertes de valeur.', kind: 'source' },
      { label: 'SEC, Staff Accounting Bulletin, Topic 5.CC', href: 'https://www.sec.gov/oca/sab-code-t5', detail: 'Questions 1 et 2 : test de recouvrabilité en US GAAP et réexamen de la durée d’utilisation dans l’exemple des ordinateurs centraux.', kind: 'source' },
    ],
    related: ['capex'],
  },
  "finance-lease-us-gaap": {"intuition": "Le classement d’une location organise la présentation des charges et des paiements.", "articles": [{"label": "Nvidia, Anthropic et le financement des puces de SpaceX", "href": "/posts/nvidia-anthropic-spacex-financement-puces/", "detail": "Acquisition du matériel par le bailleur, échéanciers ouverts à la livraison et remboursement des titres par les loyers.", "kind": "article"}, {"label": "Microsoft : périmètres, CapEx et trésorerie de l’IA", "href": "/posts/microsoft-profit-ia-segments-capex-tresorerie/", "detail": "Locations, investissements payés et indicateurs comptables sur des périmètres explicités.", "kind": "article"}], "sources": [{"label": "FASB, ASU 2016-02, Topic 842, section A", "href": "https://storage.fasb.org/ASU%202016-02_Section%20A.pdf", "detail": "Critères de classement ; reconnaissance et charges du preneur ; ASC 842-20-45-5 sur les flux, dont l’exception de certains coûts incorporés à un autre actif. La Codification contient les règles faisant autorité.", "kind": "source"}, {"label": "Microsoft / SEC, Form 10-K FY2026, note 13, Leases", "href": "https://www.sec.gov/Archives/edgar/data/789019/000119312526323660/msft-20260630.htm", "detail": "Droits d’usage, passifs et ventilation des paiements entre flux d’exploitation et de financement.", "kind": "source"}, {"label": "Microsoft, conférence des résultats du 29 juillet 2026", "href": "https://www.microsoft.com/en-us/investor/events/fy-2026/earnings-fy-2026-q4", "detail": "Périmètre du CapEx communiqué, avec les finance leases et hors operating leases ; effet attendu sur de futurs contrats de datacenters.", "kind": "source"}], "related": ["operating-lease-us-gaap", "capex", "fcf"]},
  "operating-lease-us-gaap": {"intuition": "Le classement d’une location organise la présentation des charges et des paiements.", "articles": [{"label": "Microsoft : périmètres, CapEx et trésorerie de l’IA", "href": "/posts/microsoft-profit-ia-segments-capex-tresorerie/", "detail": "Locations, investissements payés et indicateurs comptables sur des périmètres explicités.", "kind": "article"}], "sources": [{"label": "FASB, ASU 2016-02, Topic 842, section A", "href": "https://storage.fasb.org/ASU%202016-02_Section%20A.pdf", "detail": "Critères de classement ; reconnaissance et charges du preneur ; ASC 842-20-45-5 sur les flux, dont l’exception de certains coûts incorporés à un autre actif. La Codification contient les règles faisant autorité.", "kind": "source"}, {"label": "Microsoft / SEC, Form 10-K FY2026, note 13, Leases", "href": "https://www.sec.gov/Archives/edgar/data/789019/000119312526323660/msft-20260630.htm", "detail": "Droits d’usage, passifs et ventilation des paiements entre flux d’exploitation et de financement.", "kind": "source"}, {"label": "Microsoft, conférence des résultats du 29 juillet 2026", "href": "https://www.microsoft.com/en-us/investor/events/fy-2026/earnings-fy-2026-q4", "detail": "Périmètre du CapEx communiqué, avec les finance leases et hors operating leases ; effet attendu sur de futurs contrats de datacenters.", "kind": "source"}], "related": ["finance-lease-us-gaap", "capex", "fcf"]},
  "pbc": {"articles": [{"label": "Gouvernance de l’IA : droits de contrôle et État", "href": "/posts/gouvernance-ia-anthropic-etat-nationalisation/", "kind": "article"}], "sources": [{"label": "Delaware Code, §§ 362, 365 et 367", "href": "https://delcode.delaware.gov/title8/c001/sc15/index.html", "kind": "source"}], "related": ["golden-share", "fonds-souverain"]},
  "golden-share": {"articles": [{"label": "Gouvernance de l’IA : droits de contrôle et État", "href": "/posts/gouvernance-ia-anthropic-etat-nationalisation/", "kind": "article"}], "sources": [{"label": "U. S. Steel, comptes du premier trimestre 2026, note p. 5", "href": "https://www.ussteel.com/documents/40705/17349221/Q1%2B2026%2BCondensed%2BConsolidated%2BFinancial%2BStatements%2BvPosting.pdf/f60026fb-7682-7f9b-5c9d-af201ece1735?t=1778673519786", "kind": "source"}, {"label": "Nippon Steel / U. S. Steel, droits de la Golden Share", "href": "https://www.nipponsteel.com/en/newsroom/news/2025/pdf/20250614_100.pdf", "kind": "source"}], "related": ["pbc", "fonds-souverain"]},
  "fonds-souverain": {"articles": [{"label": "Gouvernance de l’IA : droits de contrôle et État", "href": "/posts/gouvernance-ia-anthropic-etat-nationalisation/", "kind": "article"}], "sources": [{"label": "IFSWF / IWG, principes de Santiago, définition et annexe I", "href": "https://ifswf.org/sites/default/files/santiagoprinciples_0_0.pdf", "kind": "source"}], "related": ["pbc", "golden-share"]},

  "forward-sur-actions": {"articles": [{"label": "Meta : financer la croissance et conserver le vote", "href": "/posts/meta-financement-actions-c-droits-vote/", "kind": "article"}], "sources": [{"label": "Meta / SEC, fiche de pricing du forward", "href": "https://www.sec.gov/Archives/edgar/data/1326801/000119312526432549/d382225dfwp.htm", "kind": "source"}], "related": ["dilution-du-capital", "action-sans-droit-de-vote"]},
  "dilution-du-capital": {"articles": [{"label": "Meta : financer la croissance et conserver le vote", "href": "/posts/meta-financement-actions-c-droits-vote/", "kind": "article"}], "sources": [{"label": "Meta / SEC, document d’information sur les catégories A, B et C", "href": "https://www.sec.gov/Archives/edgar/data/1326801/000162828026066710/meta-20261021.htm", "kind": "source"}], "related": ["forward-sur-actions", "action-sans-droit-de-vote"]},
  "action-sans-droit-de-vote": {"articles": [{"label": "Meta : financer la croissance et conserver le vote", "href": "/posts/meta-financement-actions-c-droits-vote/", "kind": "article"}], "sources": [{"label": "Meta / SEC, annexe A, article IV, droits des catégories d’actions", "href": "https://www.sec.gov/Archives/edgar/data/1326801/000162828026066710/meta-20261021.htm", "kind": "source"}], "related": ["forward-sur-actions", "dilution-du-capital"]},
  "continuite-de-service": {"intuition": "Des composants disponibles deviennent utiles lorsque l’utilisateur peut encore accomplir l’opération.", "articles": [{"label": "Le prochain bank run sera-t-il informatique ?", "href": "/posts/prochain-bank-run-informatique/", "detail": "Comment une banque solvable peut perdre temporairement la capacité d’exécuter des virements.", "kind": "article"}, {"label": "Black-out : qui finance les heures d’autonomie ?", "href": "/posts/blackout-heures-autonomie-financement/", "detail": "Paiements, électricité et télécommunications dans la continuité d’un achat.", "kind": "article"}, {"label": "Résilience industrielle : financer le secours", "href": "/posts/guerre-machines-07-prix-resilience-secours/", "kind": "article"}], "sources": [{"label": "NIST, continuité des processus pendant une perturbation", "href": "https://csrc.nist.gov/glossary/term/business_continuity_plan", "detail": "Définition du plan de continuité issue de NIST SP 800-34 Rev. 1.", "kind": "source"}, {"label": "Arcep, résilience des réseaux, mai 2025", "href": "https://www.arcep.fr/uploads/tx_gspublication/reseaux-du-futur_note-synthese_resilience-des-reseaux_mai2025.pdf", "detail": "Pages 5–6 et 20–22 : organisation, rétablissement et dépendances entre acteurs.", "kind": "source"}], "related": ["disponibilite-de-service", "rto", "acquereur-de-paiements"]},
  "acquereur-de-paiements": {"intuition": "Le bien peut être remis au client avant que les fonds arrivent au commerçant.", "articles": [{"label": "Black-out : qui finance les heures d’autonomie ?", "href": "/posts/blackout-heures-autonomie-financement/", "detail": "Autorisation locale, conservation des transactions et versement des fonds après reconnexion.", "kind": "article"}], "sources": [{"label": "Riksbank, fonctionnement d’un paiement hors ligne", "href": "https://www.riksbank.se/en-gb/payments--cash/payment-preparedness/offline-payments/", "detail": "Étapes 1 à 4 : acquéreur, émetteur et traitement après reconnexion ; page mise à jour le 6 juillet 2026.", "kind": "source"}], "related": ["continuite-de-service"]},
  "proposition-de-rectification": {"articles": [{"label": "Cum-cum : les alertes d’avant le scandale", "href": "/posts/cumcum-02-alertes-chronologie/", "kind": "article"}], "sources": [{"label": "DGFiP, contenu de la proposition de rectification", "href": "https://bofip.impots.gouv.fr/bofip/872-PGP.html/identifiant=BOI-CF-IOR-10-40-20200304", "detail": "Paragraphes 20 et 40 : réponse du contribuable, motifs et montants envisagés.", "kind": "source"}, {"label": "DGFiP, suites des observations du contribuable", "href": "https://bofip.impots.gouv.fr/bofip/12989-PGP.html/identifiant=BOI-CF-IOR-10-50-30-20210519", "detail": "Paragraphes 10 à 50 : modification ou abandon des rectifications selon les observations justifiées.", "kind": "source"}], "related": ["retenue-a-la-source", "cjip"]},
  "retenue-a-la-source": {
    "articles": [
      {"label": "Cum-cum : mesurer les résultats de la réforme", "href": "/posts/cumcum-06-mesurer-le-recul-de-la-fraude/", "kind": "article"},
      {"label": "Cum-cum : la bataille de la doctrine fiscale", "href": "/posts/cumcum-05-bataille-doctrine-fiscale/", "kind": "article"},
      {"label": "Cum-cum et cum-ex : responsabilités devant la justice", "href": "/posts/cumcum-04-responsabilites-justice/", "kind": "article"},
      {"label": "Cum-cum : pertes estimées et impôts récupérés", "href": "/posts/cumcum-03-facture-fiscale/", "kind": "article"},
      {"label": "Cum-cum : les alertes d’avant le scandale", "href": "/posts/cumcum-02-alertes-chronologie/", "kind": "article"},
      {
        "label": "Cum-cum : l’impôt sur le dividende devient une marge",
        "href": "/posts/cumcum-01-dividende-mecanisme/",
        "kind": "article"
      }
    ],
    "sources": [
      {
        "label": "Conseil d’État, avis du 27 janvier 2025",
        "href": "https://www.conseil-etat.fr/avis-consultatifs/derniers-avis-rendus/au-gouvernement/avis-portant-sur-un-projet-de-dispositif-renforce-concernant-l-application-de-la-retenue-a-la-source-aux-operations-d-arbitrage-de-dividende-dites",
        "detail": "Point 1 et présentation : retenue sur les dividendes transfrontaliers ; avis sur un projet, distinct du texte ensuite adopté.",
        "kind": "source"
      }
    ],
    "related": [
      "beneficiaire-effectif"
    ]
  },
  "pret-de-titres": {
    "articles": [
      {"label": "Cum-cum : les alertes d’avant le scandale", "href": "/posts/cumcum-02-alertes-chronologie/", "kind": "article"},
      {
        "label": "Cum-cum : l’impôt sur le dividende devient une marge",
        "href": "/posts/cumcum-01-dividende-mecanisme/",
        "kind": "article"
      }
    ],
    "sources": [
      {
        "label": "BCE, prêt de titres, 8 décembre 2016",
        "href": "https://www.ecb.europa.eu/ecb-and-you/explainers/tell-me-more/html/securities_lending.en.html",
        "detail": "Transfert temporaire, garanties, rémunération et usages de marché. Son ancien délai de règlement n’est pas repris.",
        "kind": "source"
      }
    ],
    "related": [
      "trs",
      "beneficiaire-effectif"
    ]
  },
  "beneficiaire-effectif": {
    "articles": [
      {"label": "Cum-cum : mesurer les résultats de la réforme", "href": "/posts/cumcum-06-mesurer-le-recul-de-la-fraude/", "kind": "article"},
      {"label": "Cum-cum : la bataille de la doctrine fiscale", "href": "/posts/cumcum-05-bataille-doctrine-fiscale/", "kind": "article"},
      {
        "label": "Cum-cum : l’impôt sur le dividende devient une marge",
        "href": "/posts/cumcum-01-dividende-mecanisme/",
        "kind": "article"
      }
    ],
    "sources": [
      {
        "label": "DGFiP, bénéficiaire effectif et dividendes, 16 mars 2026",
        "href": "https://bofip.impots.gouv.fr/bofip/14878-PGP.html/identifiant=BOI-INT-DG-20-20-20-30-20260316",
        "detail": "Paragraphe 30 : droit d’utiliser le revenu et d’en jouir, obligations de retransmission et conditions de la convention fiscale.",
        "kind": "source"
      }
    ],
    "related": [
      "retenue-a-la-source",
      "trs"
    ]
  },
  "cjip": {
    "articles": [
      {"label": "Cum-cum et cum-ex : responsabilités devant la justice", "href": "/posts/cumcum-04-responsabilites-justice/", "kind": "article"},
      {"label": "Cum-cum : pertes estimées et impôts récupérés", "href": "/posts/cumcum-03-facture-fiscale/", "kind": "article"},
      {"label": "Cum-cum : les alertes d’avant le scandale", "href": "/posts/cumcum-02-alertes-chronologie/", "kind": "article"},
      {
        "label": "Cum-cum : l’impôt sur le dividende devient une marge",
        "href": "/posts/cumcum-01-dividende-mecanisme/",
        "kind": "article"
      }
    ],
    "sources": [
      {
        "label": "PNF, convention Crédit Agricole CIB du 5 septembre 2025",
        "href": "https://www.justice.gouv.fr/sites/default/files/2025-09/CJIP_CACIB_20250905.pdf",
        "detail": "Paragraphes 57 à 61 : obligations, exécution et absence d’effets d’une condamnation.",
        "kind": "source"
      }
    ],
    "related": [
      "retenue-a-la-source"
    ]
  },
  "rehaussement-de-credit": {"articles": [{"label": "Crédit privé : la porte des assureurs", "href": "/posts/credit-prive-porte-assureurs-rated-feeders/", "detail": "Rangs des créances, flux disponibles et traitement prudentiel des rated feeders.", "kind": "article"}], "sources": [{"label": "Fitch, Feeder Fund Debt Rating Criteria, 24 septembre 2025", "href": "https://assets.fitchratings.com/downloadFile?reportType=report&sfReport=false&slug=fund-asset-managers/feeder-fund-debt-rating-criteria-24-09-2025", "detail": "Pages 5 à 7 : rehaussement, liquidité, dette du fonds maître et allocation des flux. Méthodologie générale.", "kind": "source"}, {"label": "NAIC, SSAP 26, version applicable en janvier 2025", "href": "https://content.naic.org/sites/default/files/inline-files/SSAP%20No.pdf", "detail": "Paragraphes 6 et 10 : relation de créancier, participations sous-jacentes et protection substantielle contre les pertes.", "kind": "source"}, {"label": "SEC / Investor.gov, ABCs of Credit Ratings, 12 octobre 2017", "href": "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/updated-8", "detail": "Champ du risque de crédit et distinction avec prix de marché et liquidité.", "kind": "source"}], "related": ["rated-feeder-note", "clo", "rbc"], "guides": [{"label": "Lire les CLO et les prêts à effet de levier", "href": "/guides/lire-les-clo-et-prets-a-effet-de-levier/", "kind": "guide"}]},
  "rated-feeder-note": {"articles": [{"label": "Crédit privé : la porte des assureurs", "href": "/posts/credit-prive-porte-assureurs-rated-feeders/", "detail": "Rangs des créances, flux disponibles et traitement prudentiel des rated feeders.", "kind": "article"}], "sources": [{"label": "Fitch, Feeder Fund Debt Rating Criteria, 24 septembre 2025", "href": "https://assets.fitchratings.com/downloadFile?reportType=report&sfReport=false&slug=fund-asset-managers/feeder-fund-debt-rating-criteria-24-09-2025", "detail": "Pages 5 à 7 : rehaussement, liquidité, dette du fonds maître et allocation des flux. Méthodologie générale.", "kind": "source"}, {"label": "NAIC, SSAP 26, version applicable en janvier 2025", "href": "https://content.naic.org/sites/default/files/inline-files/SSAP%20No.pdf", "detail": "Paragraphes 6 et 10 : relation de créancier, participations sous-jacentes et protection substantielle contre les pertes.", "kind": "source"}, {"label": "SEC / Investor.gov, ABCs of Credit Ratings, 12 octobre 2017", "href": "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/updated-8", "detail": "Champ du risque de crédit et distinction avec prix de marché et liquidité.", "kind": "source"}], "related": ["rehaussement-de-credit", "rbc", "nav"]},
  "wmt": {"articles": [{"label": "Minerai de fer : le prix de l’attente", "href": "/posts/minerai-fer-prix-attente-fortescue-cmrg/", "kind": "article"}], "sources": [{"label": "OCDE, projet de consultation sur les produits minéraux, 2017", "href": "https://documents.worldbank.org/curated/en/775571485262636835/pdf/112221-WP-PUBLIC-ABSTRACT-SENT-23-1-2017-10-50-11-OECDmineralproductstradedinintermediateformsdiscussi.pdf", "detail": "PDF p. 40 / imprimée 36, encadré sur les prix : bases humide et sèche. Projet de consultation hébergé par la Banque mondiale.", "kind": "source"}, {"label": "Fortescue, rapport annuel FY26", "href": "https://edge.sitecorecloud.io/fortescue17114-fortescueeb60-productionbbdb-8be5/media/project/fortescueportal/shared/documents/regulatory/asx-announcements/fy26-annual-report_-app4e_updated.pdf", "detail": "PDF p. 42 / imprimée 39 : coût livré en $/wmt et $/dmt ; glossaire, PDF p. 280 et 282, dmt et wmt.", "kind": "source"}], "related": ["dmt", "c1"]},
  "dmt": {"articles": [{"label": "Minerai de fer : le prix de l’attente", "href": "/posts/minerai-fer-prix-attente-fortescue-cmrg/", "kind": "article"}], "sources": [{"label": "OCDE, projet de consultation sur les produits minéraux, 2017", "href": "https://documents.worldbank.org/curated/en/775571485262636835/pdf/112221-WP-PUBLIC-ABSTRACT-SENT-23-1-2017-10-50-11-OECDmineralproductstradedinintermediateformsdiscussi.pdf", "detail": "PDF p. 40 / imprimée 36, encadré sur les prix : bases humide et sèche. Projet de consultation hébergé par la Banque mondiale.", "kind": "source"}, {"label": "Fortescue, rapport annuel FY26", "href": "https://edge.sitecorecloud.io/fortescue17114-fortescueeb60-productionbbdb-8be5/media/project/fortescueportal/shared/documents/regulatory/asx-announcements/fy26-annual-report_-app4e_updated.pdf", "detail": "PDF p. 42 / imprimée 39 : coût livré en $/wmt et $/dmt ; glossaire, PDF p. 280 et 282, dmt et wmt.", "kind": "source"}], "related": ["wmt", "c1"]},
  "wafer": {"articles": [{"label": "SK hynix et la preuve industrielle", "href": "/posts/sk-hynix-preuve-industrielle/", "kind": "article"},
      {"label": "L’IA s’invite dans le prix des ordinateurs", "href": "/posts/ia-memoire-prix-ordinateurs/", "detail": "Mémoire, arbitrages de capacité et transmission des coûts aux prix des ordinateurs.", "kind": "article"},{"label": "Hélium : la géopolitique sous les puces", "href": "/posts/helium-geopolitique-sous-les-puces/", "kind": "article"}], "sources": [{"label": "Samsung, fabrication d’une plaquette, 22 avril 2015", "href": "https://news.samsung.com/global/eight-major-steps-to-semiconductor-fabrication-part-1-creating-the-wafer", "detail": "Lingot, découpe et circuits individuels sur la plaquette.", "kind": "source"}], "related": [
      "dram","esc", "conductivite-thermique"]},
  "esc": {"articles": [{"label": "Hélium : la géopolitique sous les puces", "href": "/posts/helium-geopolitique-sous-les-puces/", "kind": "article"}], "sources": [{"label": "Parizi et al., Qorvo / CS MANTECH, mai 2022", "href": "https://csmantech.org/wp-content/acfrcwduploads/field_5e8cddf5ddd10/post_6573/15.3_Characterization_of_Electrostatic_Chuck.pdf", "detail": "Page imprimée 265 : maintien électrostatique, gaz arrière et courbure de plaquette.", "kind": "source"}], "related": ["wafer", "conductivite-thermique"]},
  "conductivite-thermique": {"articles": [{"label": "Hélium : la géopolitique sous les puces", "href": "/posts/helium-geopolitique-sous-les-puces/", "kind": "article"}], "sources": [{"label": "NIST SRD 81, définitions des grandeurs", "href": "https://srdata.nist.gov/insulation/Home/DataFieldDef?Length=4", "detail": "Définition de la conductivité thermique et unité SI.", "kind": "source"}, {"label": "Huber / NIST, conductivité des gaz, 2024", "href": "https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=957066", "detail": "Pages PDF 1 et 2 : conditions de pression, température et limite des gaz dilués.", "kind": "source"}], "related": ["wafer", "esc"]},
  ces: {
    articles: [{ label: 'BCE : les ménages face à une facture plus lourde', href: '/posts/bce-menages-facture-plus-lourde/', kind: 'article' }],
    sources: [{ label: 'BCE, informations méthodologiques de la CES, janvier 2026', href: 'https://www.ecb.europa.eu/stats/ecb_surveys/consumer_exp_survey/shared/pdf/CES_methodological_guide.en.pdf', detail: 'Population cible, recrutement, modules et pondérations.', kind: 'source' }],
    related: ['winsorisation', 'quintile-de-revenu', 'ipch'],
  },
  winsorisation: {
    articles: [{ label: 'BCE : les ménages face à une facture plus lourde', href: '/posts/bce-menages-facture-plus-lourde/', kind: 'article' }],
    sources: [{ label: 'BCE, calcul des agrégats CES, mars 2026', href: 'https://www.ecb.europa.eu/stats/ecb_surveys/consumer_exp_survey/shared/pdf/CES_aggregate_statistics_guide.en.pdf', detail: 'Section 3.2 : bornes des réponses quantitatives par pays et vague.', kind: 'source' }],
    related: ['ces', 'quintile-de-revenu'],
  },
  'quintile-de-revenu': {
    articles: [{ label: 'BCE : les ménages face à une facture plus lourde', href: '/posts/bce-menages-facture-plus-lourde/', kind: 'article' }],
    sources: [{ label: 'BCE, calcul des agrégats CES, mars 2026', href: 'https://www.ecb.europa.eu/stats/ecb_surveys/consumer_exp_survey/shared/pdf/CES_aggregate_statistics_guide.en.pdf', detail: 'Section 4 : seuils de revenu pondérés propres au pays, à la vague et au module.', kind: 'source' }],
    related: ['ces', 'winsorisation'],
  },
  ipch: {
    articles: [{ label: 'BCE : les ménages face à une facture plus lourde', href: '/posts/bce-menages-facture-plus-lourde/', kind: 'article' }],
    sources: [{ label: 'Eurostat, présentation de l’IPCH', href: 'https://ec.europa.eu/eurostat/web/hicp/overview', kind: 'source' }, { label: 'BCE, cible d’inflation de 2 %', href: 'https://www.ecb.europa.eu/mopo/strategy/pricestab/html/index.en.html', detail: 'Cible à moyen terme évaluée avec l’IPCH de la zone euro.', kind: 'source' }],
    related: ['ces'],
  },
  stagflation: {
    articles: [{ label: 'Le risque de stagflation en France', href: '/posts/france-risque-stagflation/', kind: 'article' }],
    sources: [{ label: 'BCE, Bulletin économique nº 4/2022, encadré 5', href: 'https://www.banque-france.fr/system/files/2023-02/bulletin-economique-de-la-bce_2022-4.pdf#page=82', detail: 'Définition et rôle de la persistance du phénomène.', kind: 'source' }],
    related: ['pib', 'ipch', 'glissement-annuel'],
  },
  'provision-comptable': {
    intuition: 'Reconnaître une charge et une obligation peut précéder le paiement correspondant.',
    articles: [{ label: 'Barclays : les preuves attendues derrière les suppressions de postes', href: '/posts/barclays-ia-preuves-suppressions-postes/', kind: 'article' }],
    sources: [{ label: 'IFRS Foundation, IAS 37', href: 'https://www.ifrs.org/issued-standards/list-of-standards/ias-37-provisions-contingent-liabilities-and-contingent-assets/', detail: 'Définition des provisions.', kind: 'source' }, { label: 'IFRS Foundation, IFRIC Update, mars 2024', href: 'https://www.ifrs.org/news-and-events/updates/ifric/2024/ifric-update-march-2024/', detail: 'IAS 37, paragraphe 14 : obligation actuelle, sortie probable et estimation fiable.', kind: 'source' }, { label: 'IFRS Foundation, IAS 19', href: 'https://www.ifrs.org/issued-standards/list-of-standards/ias-19-employee-benefits/', detail: 'Indemnités de cessation d’emploi : dette et charge comptabilisées à la première des deux dates prévues.', kind: 'source' }],
    related: ['coefficient-d-exploitation'],
  },
  'coefficient-d-exploitation': {
    intuition: 'Une charge nouvelle et une variation des revenus affectent deux côtés du même ratio.',
    formula: 'coefficient d’exploitation = charges retenues / revenus retenus × 100',
    articles: [{ label: 'Barclays : les preuves attendues derrière les suppressions de postes', href: '/posts/barclays-ia-preuves-suppressions-postes/', kind: 'article' }],
    sources: [{ label: 'Barclays, résultats du troisième trimestre 2026', href: 'https://home.barclays/content/dam/home-barclays/documents/investor-relations/ResultAnnouncements/Q32026Results/Q326-BPLC-Results-RA.pdf', detail: 'Page PDF 48, mesures alternatives de performance : dépenses totales d’exploitation divisées par revenu total.', kind: 'source' }],
    related: ['provision-comptable'],
  },
  "agence-de-notation": {"articles": [{"label": "Nvidia : perspective de crédit et financement d’Anthropic", "href": "/posts/nvidia-credit-moodys-wall-street-anthropic/", "kind": "article"}, {"label": "France, Moody’s et le prix de la dette", "href": "/posts/france-moodys-budget-2027-prix-dette/", "kind": "article"}], "sources": [{"label": "ESMA, supervision des agences de notation", "href": "https://www.esma.europa.eu/esmas-activities/investors-and-issuers/credit-rating-agencies", "kind": "source"}, {"label": "S&P Global Ratings, principes de la notation", "href": "https://www.spglobal.com/ratings/en/credit-ratings/about/understanding-credit-ratings", "kind": "source"}], "related": ["perspective-de-notation", "investment-grade"]},
  "perspective-de-notation": {"articles": [{"label": "Nvidia : perspective de crédit et financement d’Anthropic", "href": "/posts/nvidia-credit-moodys-wall-street-anthropic/", "kind": "article"}, {"label": "France, Moody’s et le prix de la dette", "href": "/posts/france-moodys-budget-2027-prix-dette/", "kind": "article"}], "sources": [{"label": "S&P Global Ratings, définitions du 16 décembre 2025, section II", "href": "https://maalot.co.il/Publications/RS20251216162753.pdf", "kind": "source"}], "related": ["agence-de-notation", "investment-grade"]},
  oat: {"intuition": "Le coupon suit le contrat ; le prix d’émission détermine le rendement du nouveau financement.", "articles": [{"label": "France, Moody’s et le prix de la dette", "href": "/posts/france-moodys-budget-2027-prix-dette/", "kind": "article"}], "sources": [{"label": "Agence France Trésor, nos produits", "href": "https://www.aft.gouv.fr/fr/nos-produits", "kind": "source"}], "related": ["coupon-obligataire"]},
  "credit-d-impot-transferable": {"articles": [{"label": "GM, VAC et le financement de l’usine de Sumter", "href": "/posts/aimants-terres-rares-gm-vac-usine-contrat/", "kind": "article"}], "sources": [{"label": "IRS, FAQ sur la transférabilité des crédits d’impôt", "href": "https://www.irs.gov/credits-deductions/elective-pay-and-transferability-frequently-asked-questions-transferability", "kind": "source"}], "related": ["capex"]},
  "financement-sans-recours": {"articles": [{"label": "GM, VAC et le financement de l’usine de Sumter", "href": "/posts/aimants-terres-rares-gm-vac-usine-contrat/", "kind": "article"}], "sources": [{"label": "Banque mondiale, Project Finance: Key Concepts", "href": "https://ppp.worldbank.org/financing/project-finance-concepts", "kind": "source"}], "related": ["offtake", "collateral"]},
  "forbearance": {"articles": [{"label": "GM, VAC et le financement de l’usine de Sumter", "href": "/posts/aimants-terres-rares-gm-vac-usine-contrat/", "kind": "article"}], "sources": [{"label": "VAC / SEC, comptes semestriels 2026, note 19", "href": "https://www.sec.gov/Archives/edgar/data/1385849/000106299326005306/exhibit99-2.htm", "kind": "source"}], "related": ["covenant"]},
  sofr: {
    intuition: 'Le taux de référence et la marge bancaire évoluent selon des mécanismes distincts.',
    articles: [{ label: 'Nebius : un crédit de 364 jours dans la course aux GPU', href: '/posts/nebius-citi-credit-364-jours-gpu/', detail: 'Marge croissante, taux variable et échéance du crédit Citi.', kind: 'article' }],
    sources: [
      { label: 'Réserve fédérale de New York, SOFR', href: 'https://www.newyorkfed.org/markets/reference-rates/sofr', detail: 'Marché des pensions sur titres du Trésor, méthode et publication du taux au jour le jour.', kind: 'source' },
      { label: 'CME, Term SOFR', href: 'https://www.cmegroup.com/market-data/cme-group-benchmark-administration/term-sofr.html', detail: 'Taux prospectifs fondés sur les marchés de contrats à terme sur le SOFR.', kind: 'source' },
    ],
    related: ['covenant'],
  },
  covenant: {
    intuition: 'Le respect d’une clause financière se mesure avec les définitions et les seuils du contrat.',
    articles: [{"label": "Les licences Nvidia et AMD pour la Chine", "href": "/posts/nvidia-h200-licences-chine-bis/", "kind": "article"}, { label: 'Nebius : un crédit de 364 jours dans la course aux GPU', href: '/posts/nebius-citi-credit-364-jours-gpu/', detail: 'Covenant de liquidité publié sans seuil chiffré dans le résumé d’octobre.', kind: 'article' }, {"label": "GM, VAC et le financement de l’usine de Sumter", "href": "/posts/aimants-terres-rares-gm-vac-usine-contrat/", "kind": "article"}],
    sources: [{ label: 'Nebius / SEC, 6-K du 22 octobre 2026', href: 'https://www.sec.gov/Archives/edgar/data/1513845/000110465926117978/tm2628078d1_6k.htm', detail: 'Covenant de liquidité minimale, autres engagements et événements de défaut soumis à exceptions et délais.', kind: 'source' }],
    related: ['collateral', 'dscr', "forbearance"],
  },
  'revenus-differes': {
    intuition: 'L’avance apporte du cash et laisse une prestation à fournir ou, selon le contrat, une somme à rembourser.',
    articles: [{ label: 'Nebius : un crédit de 364 jours dans la course aux GPU', href: '/posts/nebius-citi-credit-364-jours-gpu/', detail: 'Avances clients, flux d’exploitation et obligations de service.', kind: 'article' }],
    sources: [{ label: 'Nebius / SEC, comptes intermédiaires au 30 juin 2026', href: 'https://www.sec.gov/Archives/edgar/data/1513845/000110465926094844/nbis-20260812xex99d2.htm', detail: 'Note 4, Deferred Revenue : encaissement avant exécution, remboursements possibles et reconnaissance du revenu.', kind: 'source' }],
    related: ['rpo', 'capex'],
  },
  clo: {
    intuition: 'Le rang organise la priorité des paiements et l’ordre d’absorption des pertes dans un portefeuille de prêts.',
    articles: [{ label: 'Le prix réglementaire d’une promesse', href: '/posts/assureurs-fonds-06-traitement-risque/', kind: 'article' }],
    guides: [{ label: 'Lire les CLO et les prêts à effet de levier', href: '/guides/lire-les-clo-et-prets-a-effet-de-levier/', kind: 'guide' }],
    sources: [{ label: 'NAIC, Collateralized Loan Obligations Primer, 2018', href: 'https://content.naic.org/sites/default/files/naic_archive/primer_180821.pdf', detail: 'Pages 2 à 4 : portefeuille de prêts, tranches, priorité des paiements et position de première perte.', kind: 'source' }, { label: 'NAIC, facteurs CLO adoptés pour la clôture 2026', href: 'https://content.naic.org/sites/default/files/inline-files/2026-12-ire.pdf', detail: 'LR002, facteurs C-1 avant impôt et surcharge des tranches BSL CLO minces concernées.', kind: 'source' }],
    related: ['rbc'],
  },
  rbc: {
    intuition: 'Un coefficient de risque d’actif entre dans un calcul plus large, puis le ratio de capital sert à situer les seuils d’intervention.',
    formula: 'ratio RBC = capital ajusté total / Authorized Control Level RBC',
    articles: [{"label": "Crédit privé : la porte des assureurs", "href": "/posts/credit-prive-porte-assureurs-rated-feeders/", "detail": "Rangs des créances, flux disponibles et traitement prudentiel des rated feeders.", "kind": "article"}, { label: 'Le prix réglementaire d’une promesse', href: '/posts/assureurs-fonds-06-traitement-risque/', kind: 'article' }],
    guides: [{ label: 'Lire la solidité d’un assureur-vie', href: '/guides/lire-la-solidite-d-un-assureur-vie/', kind: 'guide' }],
    sources: [{ label: 'NAIC, Risk-Based Capital', href: 'https://content.naic.org/insurance-topics/risk-based-capital', detail: 'Catégories de risque, dépendances, diversification et ratio de capital rapporté à l’ACL.', kind: 'source' }, { label: 'NAIC, facteurs CLO adoptés pour la clôture 2026', href: 'https://content.naic.org/sites/default/files/inline-files/2026-12-ire.pdf', detail: 'LR002 : facteurs d’actifs, ajustement de portefeuille et étapes distinctes du calcul.', kind: 'source' }],
    related: ['clo', 'reassurance-adossee-a-l-actif'],
  },
  'partie-liee': {
    intuition: 'Identifier séparément le gestionnaire, le vendeur, le véhicule et le débiteur permet de situer le conflit potentiel et les droits à défendre.',
    articles: [
      { label: 'L’argent de l’assureur, les affaires du groupe', href: '/posts/assureurs-placements-apparentes-apollo-brookfield-kkr/', kind: 'article' },
      { label: 'Le bilan qu’Apollo ne consolide pas', href: '/posts/bilan-apollo-non-consolide/', kind: 'article' },
    ],
    sources: [{ label: 'NAIC, Affiliated Investments', href: 'https://content.naic.org/insurance-topics/affiliated-investments', detail: 'Liens d’affiliation, parties liées, information et surveillance des conflits potentiels.', kind: 'source' }],
    related: ['perimetre-de-consolidation', 'abs'],
  },
  'perimetre-de-consolidation': {
    intuition: 'Les comptes de groupe éliminent des soldes internes ; les créances et les obligations restent à examiner dans les comptes des sociétés qui les portent.',
    articles: [
      { label: 'Dette de l’IA : la carte des banques, fonds et assureurs', href: '/posts/dette-ia-cartographie-banques-fonds-assureurs/', kind: 'article' },
      { label: 'L’argent de l’assureur, les affaires du groupe', href: '/posts/assureurs-placements-apparentes-apollo-brookfield-kkr/', kind: 'article' },
      { label: 'Le bilan qu’Apollo ne consolide pas', href: '/posts/bilan-apollo-non-consolide/', kind: 'article' },
    ],
    sources: [{ label: 'Apollo, comptes semestriels 2026', href: 'https://ir.apollo.com/sec-filings/content/0001858681-26-000040/apo-20260630.htm', detail: 'Principes de consolidation et élimination des soldes entre sociétés du groupe.', kind: 'source' }],
    related: ['partie-liee'],
  },
  "aum": {"intuition": "Un encours mesure des actifs à une date ; les commissions et le résultat sont des flux sur une période.", "articles": [{"label": "Pourquoi acheter un assureur ?", "href": "/posts/assureurs-02-pourquoi-acheter-assureur/", "kind": "article"}], "sources": [{"label": "Apollo, rapport annuel 2025", "href": "https://ir.apollo.com/sec-filings/content/0001858681-26-000013/apo-20251231.htm", "detail": "Définitions AUM, FRE, SRE et rapprochements des mesures ajustées.", "kind": "source"}, {"label": "Brookfield Asset Management, rapport annuel 2025", "href": "https://bam.brookfield.com/sites/brookfield-bam-v2/files/brookfield-bam-v2/report-fillings/annual-quarterly-reports/q4-2025-bam-full-english-10-k-report.pdf", "detail": "Définition du FRE et évolution des commissions du mandat AEL.", "kind": "source"}], "related": ["fre", "sre"]},
  "fre": {"intuition": "Le résultat du gestionnaire dépend des revenus retenus et des coûts déduits.", "articles": [{"label": "À qui revient le rendement ?", "href": "/posts/assureurs-fonds-05-partage-rendement/", "kind": "article"}, {"label": "Pourquoi acheter un assureur ?", "href": "/posts/assureurs-02-pourquoi-acheter-assureur/", "kind": "article"}], "sources": [{"label": "KKR, résultats du deuxième trimestre 2026", "href": "https://ir.kkr.com/media/document/15a25fa9-8226-4da1-9ff3-027b9803d436/assets/KKR_Q226_Earnings_Release.pdf?disposition=inline", "detail": "Décomposition des revenus et rémunération FRE hors paiements en actions.", "kind": "source"}, {"label": "Apollo, rapport annuel 2025", "href": "https://ir.apollo.com/sec-filings/content/0001858681-26-000013/apo-20251231.htm", "detail": "Définitions AUM, FRE, SRE et rapprochements des mesures ajustées.", "kind": "source"}, {"label": "Brookfield Asset Management, rapport annuel 2025", "href": "https://bam.brookfield.com/sites/brookfield-bam-v2/files/brookfield-bam-v2/report-fillings/annual-quarterly-reports/q4-2025-bam-full-english-10-k-report.pdf", "detail": "Définition du FRE et évolution des commissions du mandat AEL.", "kind": "source"}], "related": ["aum", "sre"]},
  "sre": {"intuition": "La marge d’assurance rapproche revenus des placements, coût des engagements et charges.", "articles": [{"label": "À qui revient le rendement ?", "href": "/posts/assureurs-fonds-05-partage-rendement/", "kind": "article"}, {"label": "Pourquoi acheter un assureur ?", "href": "/posts/assureurs-02-pourquoi-acheter-assureur/", "kind": "article"}], "sources": [{"label": "Athene, supplément financier du deuxième trimestre 2026", "href": "https://ir.athene.com/sec-filings/all-sec-filings/content/0001527469-26-000057/athq22026financialsuppleme.htm", "detail": "Pont du SRE au premier semestre, périmètre économique Athene et taux annualisés.", "kind": "source"}, {"label": "Apollo, rapport annuel 2025", "href": "https://ir.apollo.com/sec-filings/content/0001858681-26-000013/apo-20251231.htm", "detail": "Définitions AUM, FRE, SRE et rapprochements des mesures ajustées.", "kind": "source"}], "related": ["aum", "fre"]},
  'pension-risk-transfer': {
    articles: [{ label: 'Qui doit payer les retraités d’AT&T ?', href: '/posts/assureurs-01-contrat-change-de-mains/', kind: 'article' }],
    sources: [
      { label: 'NAIC : Pension Risk Transfer', href: 'https://content.naic.org/cipr_topics/topic_pension_risk_transfer.htm', detail: 'Transfert de risques d’un régime à prestations définies vers un assureur.', kind: 'source' },
      { label: 'PBGC : Annuities', href: 'https://www.pbgc.gov/guidance/annuities', detail: 'Fin de la garantie PBGC pour les prestations couvertes par des engagements irrévocables achetés à un assureur.', kind: 'source' },
    ],
    related: ['buy-in-buy-out'],
  },
  'buy-in-buy-out': {
    articles: [{ label: 'Qui doit payer les retraités d’AT&T ?', href: '/posts/assureurs-01-contrat-change-de-mains/', kind: 'article' }],
    sources: [{ label: 'The Pensions Regulator : solutions d’assurance', href: 'https://www.thepensionsregulator.gov.uk/en/document-library/scheme-management-detailed-guidance/funding-and-investment-detailed-guidance/new-models-and-options-in-defined-benefit-pensions-schemes', detail: 'Sections Buy-ins et Buy-outs : police du régime, responsabilité des trustees et obligation directe de l’assureur.', kind: 'source' }],
    related: ['pension-risk-transfer'],
  },
  fonderie: {
    articles: [{ label: 'TSMC suit la demande de puces jusqu’au réseau électrique', href: '/posts/tsmc-puces-data-centers-risque-electrique/', kind: 'article' }, {"label": "Hélium : la géopolitique sous les puces", "href": "/posts/helium-geopolitique-sous-les-puces/", "kind": "article"}],
    sources: [{ label: 'TSMC, présentation de l’entreprise', href: 'https://www.tsmc.com/english/aboutTSMC/company_profile', detail: 'Modèle de fonderie dédié aux produits des clients, procédés de fabrication et capacité en wafers.', kind: 'source' }],
    related: ['capex', 'packaging-avance'],
  },
  capex: {
    articles: [{"label": "Oracle : avances clients et calendrier du financement", "href": "/posts/oracle-qui-finance-le-chantier-des-225-milliards/", "detail": "Avances encaissées, investissements et échéances contractuelles jusqu’en 2030.", "kind": "article"}, {"label": "Microsoft : périmètres, CapEx et trésorerie de l’IA", "href": "/posts/microsoft-profit-ia-segments-capex-tresorerie/", "detail": "Locations, investissements payés et indicateurs comptables sur des périmètres explicités.", "kind": "article"}, { label: 'TSMC suit la demande de puces jusqu’au réseau électrique', href: '/posts/tsmc-puces-data-centers-risque-electrique/', kind: 'article' }, { label: 'Nebius : un crédit de 364 jours dans la course aux GPU', href: '/posts/nebius-citi-credit-364-jours-gpu/', detail: 'Investissements effectivement payés et financement de la construction.', kind: 'article' }, {"label": "GM, VAC et le financement de l’usine de Sumter", "href": "/posts/aimants-terres-rares-gm-vac-usine-contrat/", "kind": "article"}, {"label": "Meta : financer la croissance et conserver le vote", "href": "/posts/meta-financement-actions-c-droits-vote/", "kind": "article"}],
    sources: [
      { label: 'SEC, guide de lecture des états financiers', href: 'https://www.sec.gov/about/reports-publications/investorpubsbegfinstmtguide', detail: 'Tableau des flux de trésorerie : acquisitions d’immobilisations et dépenses d’investissement payées.', kind: 'source' },
      { label: 'Microsoft, résultats du quatrième trimestre de l’exercice 2026', href: 'https://www.microsoft.com/en-us/investor/events/fy-2026/earnings-fy-2026-q4', detail: 'Présentation du 29 juillet : distinction entre capex, locations-financement et trésorerie payée pour les immobilisations ; perspectives d’investissement.', kind: 'source' },
    ],
    related: ['fonderie', 'actif-echoue', "credit-d-impot-transferable"],
  },
  distillats: {
    articles: [{ label: 'Du pétrole en mer au gazole livré', href: '/posts/petrole-flux-gazole-stocks-tresorerie/', kind: 'article' }],
    sources: [{ label: 'EIA : distillate fuel oil', href: 'https://www.eia.gov/tools/glossary/index.php?id=distillate', detail: 'Définition de la catégorie regroupant carburants diesel et fiouls.', kind: 'source' }],
    related: ['padd', 'risque-de-base'],
  },
  padd: {
    articles: [{ label: 'Du pétrole en mer au gazole livré', href: '/posts/petrole-flux-gazole-stocks-tresorerie/', kind: 'article' }],
    sources: [
      { label: 'EIA : périmètre des PADD', href: 'https://www.eia.gov/TOOLS/GLOSSARY/index.php?id=petroleum', detail: 'Cinq districts pour les cinquante États et DC ; territoires dans les PADD 6 et 7, hors totaux américains.', kind: 'source' },
      { label: 'EIA : analyse régionale des approvisionnements', href: 'https://www.eia.gov/todayinenergy/detail.php?id=4890', detail: 'Utilisation des régions pour suivre les produits pétroliers et leurs mouvements.', kind: 'source' },
    ],
    related: ['distillats'],
  },
  trs: {
    intuition: 'Transférer la performance d’un prêt ajoute une promesse de paiement dont il faut apprécier la solidité.',
    articles: [{ label: 'Barclays : crédit privé et risque des TRS', href: '/posts/barclays-credit-prive-trs-risque/', kind: 'article' }, {"label": "Cum-cum : l’impôt sur le dividende devient une marge", "href": "/posts/cumcum-01-dividende-mecanisme/", "kind": "article"}],
    guides: [{ label: 'Lire les swaps de taux', href: '/guides/lire-les-swaps-de-taux/', detail: 'Repères sur les dérivés, la compensation et les marges ; les flux d’un TRS portent sur le rendement total.', kind: 'guide' }],
    sources: [
      { label: 'ESMA, SFTR : définition du TRS', href: 'https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/sftr/article-3-definitions', detail: 'Article 3, point 18 : revenus, variations de prix et pertes de crédit. Définition européenne du produit.', kind: 'source' },
      { label: 'HMRC, mécanisme du total return swap', href: 'https://www.gov.uk/hmrc-internal-manuals/corporate-finance-manual/cfm13380', detail: 'CFM13380 : échange des flux de rendement et de financement, avec inversion du paiement lorsque la valeur baisse. Exemple historique de taux.', kind: 'source' },
    ],
    related: ['risque-de-contrepartie', 'ensemble-de-compensation', 'notionnel'],
  },
  'risque-de-contrepartie': {
    intuition: 'Une couverture protège dans la mesure où son débiteur paie ou où les garanties permettent un recouvrement.',
    articles: [{ label: 'Barclays : crédit privé et risque des TRS', href: '/posts/barclays-credit-prive-trs-risque/', kind: 'article' }],
    sources: [{ label: 'Comité de Bâle, CRE50 : risque de contrepartie', href: 'https://www.bis.org/committees/bcbs/basel-framework/standard/cre/50/inforce/2019-12-15/published/2024-07-05', detail: 'Paragraphe 50.1 : défaut avant règlement et valeur économique positive. Standard international, distinct de sa transposition nationale.', kind: 'source' }],
    related: ['trs', 'ensemble-de-compensation', 'appel-de-marge'],
  },
  'ensemble-de-compensation': {
    intuition: 'L’appariement économique de deux contrats ne suffit pas à réunir leurs contreparties dans un même accord bilatéral.',
    articles: [{ label: 'Barclays : crédit privé et risque des TRS', href: '/posts/barclays-credit-prive-trs-risque/', kind: 'article' }],
    sources: [{ label: 'Comité de Bâle, CRE50 : ensemble de compensation', href: 'https://www.bis.org/committees/bcbs/basel-framework/standard/cre/50/inforce/2019-12-15/published/2024-07-05', detail: 'Paragraphe 50.15 : même contrepartie, accord bilatéral exécutoire et reconnaissance prudentielle ; transaction isolée à défaut d’accord reconnu.', kind: 'source' }],
    related: ['trs', 'risque-de-contrepartie', 'compensation-nette'],
  },
  'niveau-de-vie': {
    intuition: 'Comparer des ménages de compositions différentes exige d’ajuster le revenu aux besoins partagés.',
    formula: 'niveau de vie = revenu disponible du ménage / unités de consommation',
    articles: [{ label: 'Budget 2027 : ménages et transmission économique', href: '/posts/budget-2027-repartition-effort-risque/', kind: 'article' }],
    sources: [{ label: 'INSEE, définition du niveau de vie', href: 'https://www.insee.fr/fr/metadonnees/definition/c1890', detail: 'Revenu disponible, unité de consommation et échelle de l’OCDE modifiée.', kind: 'source' }],
    related: ['propension-marginale-a-consommer'],
  },
  'propension-marginale-a-consommer': {
    intuition: 'Une variation de ressources peut être absorbée par la consommation, l’épargne ou les réserves liquides.',
    formula: 'PMC = variation de consommation / variation du revenu disponible',
    articles: [{ label: 'Budget 2027 : ménages et transmission économique', href: '/posts/budget-2027-repartition-effort-risque/', kind: 'article' }],
    sources: [
      { label: 'BCE, des taux immobiliers à la consommation', href: 'https://www.ecb.europa.eu/press/economic-bulletin/articles/2025/html/ecb.ebart202504_01~b621c01098.en.html', detail: 'Section 4 et note 10 : estimation par groupe de revenus et hypothèses de transmission.', kind: 'source' },
      { label: 'OeNB, hétérogénéité des propensions à consommer', href: 'https://www.oenb.at/dam/jcr:dab57322-375a-49e8-8ae5-441abe2ca52d/wp-254.pdf', detail: 'Working Paper 254, sections 2 et 3 : méthodes et réponse déclarée à un gain temporaire hypothétique.', kind: 'source' },
    ],
    related: ['niveau-de-vie', 'multiplicateur-budgetaire'],
  },
  'multiplicateur-budgetaire': {
    intuition: 'La réaction de l’activité dépend du contenu de la mesure et des ajustements qu’elle déclenche.',
    articles: [{ label: 'Budget 2027 : ménages et transmission économique', href: '/posts/budget-2027-repartition-effort-risque/', kind: 'article' }],
    sources: [
      { label: 'FMI, Fiscal Multipliers', href: 'https://www.imf.org/en/publications/tnm/issues/2016/12/31/fiscal-multipliers-size-determinants-and-use-in-macroeconomic-projections-41784', detail: 'Note technique 14/04, introduction et encadré 1 : définition, instrument et horizon des multiplicateurs.', kind: 'source' },
      { label: 'DG Trésor et OFCE, comparaison ThreeME et Mésange', href: 'https://www.tresor.economie.gouv.fr/Articles/2026/07/09/comparaison-des-proprietes-des-modeles-macroeconomiques-francais-threeme-et-mesange', detail: 'Document de travail 2026/1, sections 2.2 et 2.3 : variantes de dépenses publiques et de TVA.', kind: 'source' },
    ],
    related: ['propension-marginale-a-consommer', 'pib', 'contrefactuel'],
  },
  'prix-de-revient-fiscal': {
    intuition: 'Le coût fiscal déjà déduit lors d’une cession doit être suivi pour calculer les gains suivants.',
    whyNow: 'Le dossier sur I-3898 compare le régime français actuel à une réforme proposée du calcul et de la transmission des coûts.',
    articles: [{ label: 'Stablecoins : calcul des gains et calendrier fiscal', href: '/posts/stablecoins-fiscalite-calcul-plus-values/', kind: 'article' }],
    sources: [
      { label: 'DGFiP, base d’imposition des cessions d’actifs numériques', href: 'https://bofip.impots.gouv.fr/bofip/11968-PGP.html/identifiant=BOI-RPPM-PVBMC-30-20-20190902', detail: 'Coût global du portefeuille et fractions de capital déjà déduites, paragraphes 1 et 70 à 110.', kind: 'source' },
      { label: 'Assemblée nationale, amendement I-3898', href: 'https://www.assemblee-nationale.fr/dyn/17/amendements/3210A/AN/3898.pdf', detail: 'Méthode par actif, moyenne pondérée et transition proposées dans un amendement adopté ; processus législatif en cours.', kind: 'source' },
    ],
    related: ['imputation-des-moins-values', 'emt'],
  },
  'imputation-des-moins-values': {
    intuition: 'La réalisation d’une perte et son utilisation fiscale dépendent de l’année et des gains avec lesquels elle peut être compensée.',
    articles: [{ label: 'Stablecoins : calcul des gains et calendrier fiscal', href: '/posts/stablecoins-fiscalite-calcul-plus-values/', kind: 'article' }],
    sources: [{ label: 'DGFiP, déclaration des plus et moins-values sur actifs numériques', href: 'https://www.impots.gouv.fr/particulier/questions/comment-declarer-les-plus-ou-moins-values-sur-cessions-dactifs-numeriques', detail: 'Gestion du patrimoine privé : gains de même nature de la même année et absence de report des pertes, fiche modifiée le 17 juillet 2026.', kind: 'source' }],
    related: ['prix-de-revient-fiscal'],
  },
  emt: {
    articles: [{"label": "Stablecoins : le partage du revenu des réserves", "href": "/posts/stablecoins-remuneration-reserves-occ-circle-coinbase/", "detail": "Circle, Coinbase, droits du détenteur et conditions de rémunération.", "kind": "article"},
      { label: 'USDC : réserves et droits sous MiCA', href: '/posts/usdc-reserves-suivre-jeton-mica/', kind: 'article' },
      { label: 'Stablecoins : calcul des gains et calendrier fiscal', href: '/posts/stablecoins-fiscalite-calcul-plus-values/', kind: 'article' },
    ],
    sources: [
      { label: 'MiCA, article 3 : définitions', href: 'https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-3-definitions', detail: 'Point 7 : référence à une seule monnaie officielle.', kind: 'source' },
      { label: 'MiCA, article 49 : émission et remboursement', href: 'https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-49-issuance-and-redeemability-e', detail: 'Créance du détenteur et remboursement au pair.', kind: 'source' },
      { label: 'MiCA, article 58 : obligations supplémentaires', href: 'https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-58-specific-additional-obligations', detail: 'Régime renforcé des émetteurs de jetons significatifs.', kind: 'source' },
    ],
    related: ['stablecoin', 'art', 'prix-de-revient-fiscal'],
  },
  art: {
    articles: [{ label: 'Stablecoins : calcul des gains et calendrier fiscal', href: '/posts/stablecoins-fiscalite-calcul-plus-values/', kind: 'article' }],
    guides: [{ label: 'MiCA, sigle par sigle', href: '/guides/mica-sigle-par-sigle/', kind: 'guide' }],
    sources: [{ label: 'MiCA, article 3 : définitions', href: 'https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-3-definitions', detail: 'Point 6 : référence à une valeur, un droit ou une combinaison.', kind: 'source' }],
    related: ['stablecoin', 'emt'],
  },
  'wash-trading': {
    articles: [{ label: 'FIFA et Predictstreet : volumes et risque', href: '/posts/fifa-predictstreet-volume-wash-trading/', kind: 'article' }],
    sources: [{ label: 'CME Group, règle 534 et FAQ sur les wash trades', href: 'https://www.cmegroup.com/rulebook/files/cme-group-Rule-534.pdf', detail: 'Intention, bénéficiaires communs, croisements accidentels et transactions indirectes ; cadre propre aux marchés CME Group.', kind: 'source' }],
    related: ['marche-predictif', 'teneur-de-marche'],
  },
  slippage: {
    articles: [{ label: 'FIFA et Predictstreet : volumes et risque', href: '/posts/fifa-predictstreet-volume-wash-trading/', kind: 'article' }],
    sources: [
      { label: 'SEC Investor.gov, exécution d’un ordre', href: 'https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/executing-order', detail: 'Prix cotés, mouvements de prix et amélioration ou dégradation à l’exécution.', kind: 'source' },
      { label: 'SEC Investor.gov, types d’ordres', href: 'https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-14', detail: 'Exécution partielle d’un gros ordre à plusieurs prix selon les quantités disponibles.', kind: 'source' },
    ],
    related: ['profondeur-de-marche', 'teneur-de-marche', 'marche-predictif'],
  },
  'teneur-de-marche': {
    articles: [{ label: 'FIFA et Predictstreet : volumes et risque', href: '/posts/fifa-predictstreet-volume-wash-trading/', kind: 'article' }],
    guides: [{ label: 'Lire le gamma des dealers', href: '/guides/lire-le-gamma-des-dealers/', kind: 'guide' }],
    sources: [
      { label: 'MiFID II, article 4 : définition du teneur de marché', href: 'https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mifid-ii/article-4-definitions', detail: 'Négociation pour compte propre à des prix proposés par l’intermédiaire.', kind: 'source' },
      { label: 'SEC Investor.gov, exécution d’un ordre', href: 'https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/executing-order', detail: 'Prix cotés, quantités et conditions d’exécution.', kind: 'source' },
    ],
    related: ['profondeur-de-marche', 'slippage', 'marche-predictif'],
  },
  notionnel: {
    articles: [{ label: 'FIFA et Predictstreet : conventions de volume', href: '/posts/fifa-predictstreet-volume-wash-trading/', kind: 'article' }],
    guides: [{ label: 'Lire les swaps de taux', href: '/guides/lire-les-swaps-de-taux/', kind: 'guide' }],
    sources: [{ label: 'BRI, concepts et statistiques des dérivés, décembre 2025', href: 'https://www.bis.org/publications/qr-202512/international-finance-through-lens-bis-statistics-derivatives-markets', detail: 'Principal payable, paiement éventuel et base de calcul selon le produit ; distinction avec la valeur de marché.', kind: 'source' }],
    related: ['future', 'dv01', 'trs'],
  },
  'preuve-d-humanite': {
    articles: [{ label: 'World ID et le pouvoir de certifier les humains', href: '/posts/world-id-finance-preuve-humanite/', kind: 'article' }],
    sources: [
      { label: 'World, Proof of Human', href: 'https://docs.world.org/world-id/credentials/1', detail: 'Description par le fournisseur de sa preuve biométrique d’humanité et d’unicité.', kind: 'source' },
      { label: 'NIST, Digital Identity Model', href: 'https://pages.nist.gov/800-63-4/sp800-63/model/', detail: 'Rôles distincts de l’établissement de l’identité, de l’authentification et de la décision d’autorisation.', kind: 'source' },
    ],
    related: ['zkp', 'calcul-multipartite'],
  },
  zkp: {
    articles: [{ label: 'World ID et le pouvoir de certifier les humains', href: '/posts/world-id-finance-preuve-humanite/', kind: 'article' }],
    sources: [{ label: 'NIST CSRC, Zero-Knowledge Proof', href: 'https://csrc.nist.gov/glossary/term/zero_knowledge_proof', detail: 'Preuve de la validité d’un énoncé sans divulgation d’information supplémentaire.', kind: 'source' }],
    related: ['preuve-d-humanite', 'calcul-multipartite'],
  },
  'calcul-multipartite': {
    articles: [{ label: 'World ID et le pouvoir de certifier les humains', href: '/posts/world-id-finance-preuve-humanite/', kind: 'article' }],
    sources: [{ label: 'NIST, Multiparty Computation and Threshold Schemes', href: 'https://csrc.nist.gov/Projects/pec/threshold', detail: 'Calcul collectif sur des entrées privées, sous les hypothèses du protocole.', kind: 'source' }],
    related: ['preuve-d-humanite', 'zkp'],
  },
  'credit-renouvelable': {
    articles: [{ label: 'JPMorgan et le prix de la puissance industrielle', href: '/posts/jpmorgan-capital-strategique/', kind: 'article' }, {"label": "GM, VAC et le financement de l’usine de Sumter", "href": "/posts/aimants-terres-rares-gm-vac-usine-contrat/", "kind": "article"}],
    sources: [{ label: 'OCC, Asset-Based Lending, page 3', href: 'https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/asset-based-lending/pub-ch-asset-based-lending.pdf', detail: 'Tirages, remboursements, réutilisation et conditions de disponibilité du crédit.', kind: 'source' }],
    related: ['bfr', 'borrowing-base', 'pret-senior-garanti'],
  },
  'pret-senior-garanti': {
    articles: [{ label: 'JPMorgan et le prix de la puissance industrielle', href: '/posts/jpmorgan-capital-strategique/', kind: 'article' }, {"label": "GM, VAC et le financement de l’usine de Sumter", "href": "/posts/aimants-terres-rares-gm-vac-usine-contrat/", "kind": "article"}],
    sources: [{ label: 'SEC Investor.gov, priorité des créanciers et collatéral', href: 'https://www.investor.gov/introduction-investing/investing-basics/investment-products/bonds-or-fixed-income-products', detail: 'Distinction entre sûreté sur des actifs et rang de la créance.', kind: 'source' }],
    related: ['collateral', 'garantie-de-pret', 'credit-renouvelable'],
  },
  "nand": {
    "articles": [
      {"label": "L’IA s’invite dans le prix des ordinateurs", "href": "/posts/ia-memoire-prix-ordinateurs/", "detail": "Mémoire, arbitrages de capacité et transmission des coûts aux prix des ordinateurs.", "kind": "article"},
      {
        "label": "SK hynix : Dalian et le financement d’une usine américaine",
        "href": "/posts/sk-hynix-dalian-usine-americaine-financement/",
        "kind": "article"
      }
    ],
    "sources": [
      {
        "label": "Solidigm, fiche technique D7-P5510",
        "href": "https://www.solidigm.com/products/data-center/product-briefs/dc-p5510.html",
        "detail": "Mémoire NAND, contrôleur et micrologiciel dans un SSD destiné aux centres de données.",
        "kind": "source"
      }
    ],
    "related": [
      "dram",
      "ssd",
      "hbm",
      "packaging-avance"
    ]
  },
  "ssd": {
    "articles": [
      {"label": "L’IA s’invite dans le prix des ordinateurs", "href": "/posts/ia-memoire-prix-ordinateurs/", "detail": "Mémoire, arbitrages de capacité et transmission des coûts aux prix des ordinateurs.", "kind": "article"},
      {
        "label": "SK hynix : Dalian et le financement d’une usine américaine",
        "href": "/posts/sk-hynix-dalian-usine-americaine-financement/",
        "kind": "article"
      }
    ],
    "sources": [
      {
        "label": "Solidigm, fiche technique D7-P5510",
        "href": "https://www.solidigm.com/products/data-center/product-briefs/dc-p5510.html",
        "detail": "Mémoire NAND, contrôleur et micrologiciel dans un SSD destiné aux centres de données.",
        "kind": "source"
      }
    ],
    "related": [
      "dram",
      "nand",
      "hbm",
      "packaging-avance"
    ]
  },
  "hbm": {
    "articles": [
      {"label": "L’IA s’invite dans le prix des ordinateurs", "href": "/posts/ia-memoire-prix-ordinateurs/", "detail": "Mémoire, arbitrages de capacité et transmission des coûts aux prix des ordinateurs.", "kind": "article"},
      {
        "label": "SK hynix : Dalian et le financement d’une usine américaine",
        "href": "/posts/sk-hynix-dalian-usine-americaine-financement/",
        "kind": "article"
      }
    ],
    "sources": [
      {
        "label": "SK hynix, chaîne HBM entre Corée et Indiana",
        "href": "https://news.skhynix.com/en/groundbreaking-ceremony-in-indiana/",
        "detail": "Assemblage avancé, test et acheminement de wafers fabriqués en Corée.",
        "kind": "source"
      }
    ],
    "related": [
      "dram",
      "nand",
      "ssd",
      "packaging-avance"
    ]
  },
  "cache-kv": {
    intuition: 'Le modèle conserve une partie de son calcul pour produire la suite du texte.',
    articles: [{ label: 'L’économie du token', href: '/posts/economie-token-cout-inference-ia/', kind: 'article' }],
    sources: [{ label: 'Hugging Face, cache paginé et préfixes', href: 'https://huggingface.co/docs/transformers/main/en/continuous_batching', kind: 'source' }],
    related: ['hbm', 'gpu'],
  },
  "packaging-avance": {
    "articles": [
      {
        "label": "SK hynix : Dalian et le financement d’une usine américaine",
        "href": "/posts/sk-hynix-dalian-usine-americaine-financement/",
        "kind": "article"
      }
    ],
    "sources": [
      {
        "label": "SK hynix, chaîne HBM entre Corée et Indiana",
        "href": "https://news.skhynix.com/en/groundbreaking-ceremony-in-indiana/",
        "detail": "Assemblage avancé, test et acheminement de wafers fabriqués en Corée.",
        "kind": "source"
      }
    ],
    "related": [
      "nand",
      "ssd",
      "hbm",
      "fonderie"
    ]
  },
  "rto": {
  "intuition": "La ressource informatique a sa cible de disponibilité ; le service doit aussi retrouver des données utilisables.",
  "articles": [
    {
      "label": "Combien coûte une reprise plus rapide ?",
      "href": "/posts/apres-cyberattaque-08-prix-reprise/",
      "kind": "article"
    },
    {
      "label": "Google Cloud : la panne londonienne et les services bancaires",
      "href": "/posts/google-cloud-banques-automates-londres/",
      "detail": "Séparer l’objectif de reprise des étapes de rétablissement observées.",
      "kind": "article"
    }
  ],
  "sources": [
    {
      "label": "NIST SP 800-34 Rev. 1, mai 2010, mise à jour novembre 2010",
      "href": "https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-34r1.pdf",
      "detail": "Section 3.2.1, pages imprimées 17–18 : définitions et relation entre objectifs de reprise et durée tolérable.",
      "kind": "source"
    }
  ],
  "related": [
    "rpo-reprise",
    "mtd"
  ]
},
  "rpo-reprise": {
  "intuition": "Le point de données récupérable et le temps nécessaire pour rétablir un service répondent à deux questions distinctes.",
  "articles": [
    {
      "label": "Combien coûte une reprise plus rapide ?",
      "href": "/posts/apres-cyberattaque-08-prix-reprise/",
      "kind": "article"
    },
    {
      "label": "Google Cloud : la panne londonienne et les services bancaires",
      "href": "/posts/google-cloud-banques-automates-londres/",
      "detail": "Distinguer le délai de reprise de la perte de données admissible.",
      "kind": "article"
    }
  ],
  "sources": [
    {
      "label": "NIST SP 800-34 Rev. 1, mai 2010, mise à jour novembre 2010",
      "href": "https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-34r1.pdf",
      "detail": "Section 3.2.1, pages imprimées 17–18 : définitions et relation entre objectifs de reprise et durée tolérable.",
      "kind": "source"
    }
  ],
  "related": [
    "rto",
    "mtd"
  ]
},
  "mtd": {
  "intuition": "Le processus métier fixe une limite globale qui doit laisser une place au travail après restauration.",
  "articles": [
    {
      "label": "Combien coûte une reprise plus rapide ?",
      "href": "/posts/apres-cyberattaque-08-prix-reprise/",
      "kind": "article"
    }
  ],
  "sources": [
    {
      "label": "NIST SP 800-34 Rev. 1, mai 2010, mise à jour novembre 2010",
      "href": "https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-34r1.pdf",
      "detail": "Section 3.2.1, pages imprimées 17–18 : définitions et relation entre objectifs de reprise et durée tolérable.",
      "kind": "source"
    }
  ],
  "related": [
    "rto",
    "rpo-reprise"
  ]
},
  "garantie-de-pret": {
  "intuition": "Les prêteurs avancent l’argent, l’emprunteur doit le rembourser et le garant intervient selon les conditions du contrat.",
  "articles": [
    {
      "label": "Le financement public après la cyberattaque de JLR",
      "href": "/posts/apres-cyberattaque-07-etat-financement-crise/",
      "kind": "article"
    },
    { "label": "Nvidia : les conditions du financement et le prêt Aolani", "href": "/posts/nvidia-financement-garanties-pret-aolani/", "kind": "article" }
  ],
  "sources": [
    {
      "label": "UKEF, Export Development Guarantee",
      "href": "https://www.gov.uk/guidance/export-development-guarantee",
      "detail": "Présentation et rubrique Cost : crédit commercial, partage du risque et prime.",
      "kind": "source"
    },
    {
      "label": "Peter Kyle, lettre du 13 octobre 2025",
      "href": "https://committees.parliament.uk/publications/49980/documents/269099/default/",
      "detail": "Page 1, paragraphes 1a–b ; page 3 : prêt, garantie et engagement public distincts.",
      "kind": "source"
    }
  ],
  "related": [
    "pret-relais",
    "responsabilite-maximale"
  ]
},
  "responsabilite-maximale": {
  "intuition": "Le plafond publié peut inclure des intérêts. Le contrat permet de relier ce périmètre à une facilité précise.",
  "articles": [
    {
      "label": "Le financement public après la cyberattaque de JLR",
      "href": "/posts/apres-cyberattaque-07-etat-financement-crise/",
      "kind": "article"
    }
  ],
  "sources": [
    {
      "label": "UKEF, glossaire 2025/26, Maximum liability",
      "href": "https://www.gov.uk/government/publications/uk-export-finance-annual-report-and-accounts-2025-to-2026/glossary-of-terms",
      "detail": "Entrées Maximum liability, Claims et Amount at risk : définition et périmètres distincts.",
      "kind": "source"
    },
    {
      "label": "UKEF, Business supported 2025 to 2026",
      "href": "https://www.gov.uk/government/publications/uk-export-finance-business-supported-2025-to-2026/business-supported-2025-to-2026",
      "detail": "Tableau 1, colonne Maximum liability : les lignes JLR ne donnent ni identifiant contractuel ni solde tiré.",
      "kind": "source"
    }
  ],
  "related": [
    "garantie-de-pret",
    "pret-relais"
  ]
},
  "dependance-commune": {
  "intuition": "Plusieurs contrats peuvent aboutir à la même infrastructure.",
  "articles": [
    {
      "label": "Un prestataire commun, plusieurs entreprises touchées",
      "href": "/posts/apres-cyberattaque-06-prestataire-commun/",
      "kind": "article"
    }
  ],
  "sources": [
    {
      "label": "FSB, third-party risk toolkit",
      "href": "https://www.fsb.org/wp-content/uploads/P041223-1.pdf",
      "detail": "Sections 3.5, 3.8 et 4.3 : concentration, dépendances indirectes et substituabilité.",
      "kind": "source"
    },
    {
      "label": "NCSC, Mapping your supply chain",
      "href": "https://www.ncsc.gov.uk/guidance/mapping-your-supply-chain",
      "kind": "source"
    }
  ],
  "related": [
    "disponibilite-de-service",
    "reversibilite",
    "portabilite"
  ]
},
  "dms": {
  "intuition": "Une vente mobilise le véhicule, son dossier et la comptabilité.",
  "articles": [
    {
      "label": "Un prestataire commun, plusieurs entreprises touchées",
      "href": "/posts/apres-cyberattaque-06-prestataire-commun/",
      "kind": "article"
    }
  ],
  "sources": [
    {
      "label": "Asbury, Q2 2024 Form 10-Q",
      "href": "https://www.sec.gov/Archives/edgar/data/1144980/000114498024000130/abg-20240630.htm",
      "kind": "source"
    },
    {
      "label": "AutoNation, Q2 2024 Form 10-Q",
      "href": "https://www.sec.gov/Archives/edgar/data/350698/000035069824000098/an-20240630.htm",
      "kind": "source"
    }
  ],
  "related": [
    "dependance-commune",
    "disponibilite-de-service"
  ]
},
  "mvo": {
  "intuition": "Reprendre les fonctions prioritaires demande de vérifier leurs dépendances.",
  "articles": [
    {
      "label": "Cyberattaque : le long chantier du redémarrage",
      "href": "/posts/apres-cyberattaque-05-economie-remise-en-route/",
      "kind": "article"
    }, {"label": "Résilience industrielle : financer le secours", "href": "/posts/guerre-machines-07-prix-resilience-secours/", "kind": "article"}],
  "sources": [
    {
      "label": "NCSC, Recovery and ongoing investigations",
      "href": "https://www.ncsc.gov.uk/collection/disruptive-cyber-attacks/recovering/2-recovery-ongoing-investigations",
      "detail": "Section 2.1 : définition et choix des opérations minimales.",
      "kind": "source"
    }
  ],
  "related": [
    "disponibilite-de-service",
    "retainer"
  ]
},
  "retainer": {
  "intuition": "Réserver une capacité de réponse et terminer une reconstruction sont deux engagements distincts.",
  "articles": [
    {
      "label": "Cyberattaque : le long chantier du redémarrage",
      "href": "/posts/apres-cyberattaque-05-economie-remise-en-route/",
      "kind": "article"
    }
  ],
  "sources": [
    {
      "label": "NCC, conditions de réponse à incident",
      "href": "https://assets.applytosupply.digitalmarketplace.service.gov.uk/g-cloud-14/documents/716961/929698583726031-terms-and-conditions-2024-05-07-0015.pdf",
      "detail": "Module Retained Incident Response, définitions, clauses 5.9 et 8.1–8.6, annexe 1.",
      "kind": "source"
    },
    {
      "label": "NCC, barème G-Cloud 14",
      "href": "https://assets.applytosupply.digitalmarketplace.service.gov.uk/g-cloud-14/documents/716961/929698583726031-pricing-document-2024-05-07-0128.pdf",
      "detail": "Pages 2–3 : frais annuels, jours prépayés et conditions tarifaires.",
      "kind": "source"
    }
  ],
  "related": [
    "disponibilite-de-service",
    "mvo"
  ]
},
  "valeur-ajoutee": {
  "articles": [
    {
      "label": "JLR : l’empreinte d’une cyberattaque dans le PIB",
      "href": "/posts/apres-cyberattaque-04-jlr-empreinte-pib/",
      "kind": "article"
    }
  ],
  "sources": [
    {
      "label": "ONS, comptabilité nationale",
      "href": "https://www.ons.gov.uk/economy/nationalaccounts/uksectoraccounts/methodologies/aguidetotheuknationalaccountsmarch2020",
      "kind": "source"
    },
    {
      "label": "ONS, marges commerciales et valeur ajoutée",
      "href": "https://www.ons.gov.uk/economy/grossdomesticproductgdp/articles/bluebook2024advancedaggregateestimates/2024-08-07",
      "kind": "source"
    }
  ],
  "related": [
    "pib",
    "effet-de-base"
  ]
},
  "effet-de-base": {
  "articles": [
    {
      "label": "JLR : l’empreinte d’une cyberattaque dans le PIB",
      "href": "/posts/apres-cyberattaque-04-jlr-empreinte-pib/",
      "kind": "article"
    }
  ],
  "sources": [
    {
      "label": "ONS, PIB de mars 2026, effet de base automobile",
      "href": "https://www.ons.gov.uk/economy/grossdomesticproductgdp/bulletins/gdpmonthlyestimateuk/march2026",
      "kind": "source"
    }
  ],
  "related": [
    "pib",
    "valeur-ajoutee"
  ]
},

  "pertes-d-exploitation-dependantes": {
      "intuition": "La relation commerciale identifie le rôle du tiers, puis le contrat détermine les pertes admissibles.",
      "articles": [
          {
              "label": "Cyberassurance : l’arrêt chez un client",
              "href": "/posts/apres-cyberattaque-03-cyberassurance-panne-client/",
              "detail": "Relations commerciales, conditions de couverture et règlement du sinistre.",
              "kind": "article"
          }
      ],
      "sources": [
          {
              "label": "Beazley, guide des garanties cyber",
              "href": "https://www.beazley.com/en-001/cyber-customer-centre/cyber-risk-management-tools/cyber-business-interruption/policy-wording/",
              "detail": "Dependent Business Interruption Loss : exemples fournisseurs et clients ; portée propre au guide publié.",
              "kind": "source"
          },
          {
              "label": "Hiscox, spécimen 04/23",
              "href": "https://www.hiscox.co.uk/sites/default/files/documents/2023-05/19029%20WD-PIP-UK-CCLEAR(5).pdf",
              "detail": "Définitions, pages 3–6 ; garanties et modalités de règlement, pages 7–8 et 15.",
              "kind": "source"
          },
          {
              "label": "CFC, 8 janvier 2026",
              "href": "https://www.cfc.com/en-gb/knowledge/resources/articles/2026/01/cyber-coverage-highlights-customer-business-interruption/",
              "detail": "Présentation commerciale d’une extension pour clients nommés, avec plafond agrégé par client.",
              "kind": "source"
          }
      ],
      "related": [
          "franchise-temporelle",
          "bfr"
      ]
  },
  "franchise-temporelle": {
      "intuition": "La période indemnisable et la date du virement de l’assureur répondent à des questions différentes.",
      "articles": [
          {
              "label": "Cyberassurance : l’arrêt chez un client",
              "href": "/posts/apres-cyberattaque-03-cyberassurance-panne-client/",
              "detail": "Relations commerciales, conditions de couverture et règlement du sinistre.",
              "kind": "article"
          }
      ],
      "sources": [
          {
              "label": "Hiscox, spécimen 04/23",
              "href": "https://www.hiscox.co.uk/sites/default/files/documents/2023-05/19029%20WD-PIP-UK-CCLEAR(5).pdf",
              "detail": "Page 6, définitions Time excess et Waiting period ; page 15, option Loss of income et exclusion des pertes de franchise.",
              "kind": "source"
          }
      ],
      "related": [
          "pertes-d-exploitation-dependantes",
          "bfr"
      ]
  },
  bfr: {
    intuition: 'Une reprise de production peut absorber de la trésorerie avant les recettes des ventes correspondantes.',
    articles: [{ label: 'Nvidia en Chine et le coût de l’avance sur les cartes RTX', href: '/posts/nvidia-chine-livraisons-rtx-5500/', kind: 'article' }, {"label": "Stellantis : la facture du redressement", "href": "/posts/stellantis-facture-redressement-tresorerie-2027/", "detail": "Cash industriel, calendrier des fournisseurs et financement hybride.", "kind": "article"},
      {"label": "Minerai de fer : le prix de l’attente", "href": "/posts/minerai-fer-prix-attente-fortescue-cmrg/", "detail": "Financement du minerai porté en stock entre extraction, vente et encaissement.", "kind": "article"},
      { label: 'JPMorgan et le prix de la puissance industrielle', href: '/posts/jpmorgan-capital-strategique/', detail: 'Financer les dépenses de production avant les encaissements et absorber un retard de livraison.', kind: 'article' },
      { label: 'JLR : le jour où l’usine s’arrête', href: '/posts/apres-cyberattaque-1-jlr-usines-tresorerie/', detail: 'Stocks, dettes fournisseurs et besoins de financement pendant la reprise.', kind: 'article' },
      { label: 'Flotte fantôme russe : le crédit de Moscou à Dubaï', href: '/posts/flotte-fantome-financement-roubles-lid-capital-lidoil/', detail: 'Créances clients et trésorerie d’exploitation de Lidoil en 2025.', kind: 'article' },
      { label: 'Cacao au Ghana : qui finance l’attente des planteurs ?', href: '/posts/cacao-ghana-financement-tresorerie/', detail: 'Achats de récolte, stocks et calendrier des encaissements.', kind: 'article' },
    ],
    sources: [{ label: 'Bpifrance Création, besoin en fonds de roulement', href: 'https://bpifrance-creation.fr/encyclopedie/previsions-financieres-business-plan/previsions-financieres/besoin-fonds-roulement-bfr', detail: 'Stocks, créances, dettes fournisseurs et décalages de trésorerie du cycle d’exploitation.', kind: 'source' }],
    related: ['fcf'],
  },
  fcf: {
    intuition: 'Le résultat et la trésorerie suivent des calculs et des calendriers différents.',
    articles: [{"label": "Stellantis : la facture du redressement", "href": "/posts/stellantis-facture-redressement-tresorerie-2027/", "detail": "Cash industriel, calendrier des fournisseurs et financement hybride.", "kind": "article"}, {"label": "Oracle : avances clients et calendrier du financement", "href": "/posts/oracle-qui-finance-le-chantier-des-225-milliards/", "detail": "Avances encaissées, investissements et échéances contractuelles jusqu’en 2030.", "kind": "article"}, {"label": "Microsoft : périmètres, CapEx et trésorerie de l’IA", "href": "/posts/microsoft-profit-ia-segments-capex-tresorerie/", "detail": "Locations, investissements payés et indicateurs comptables sur des périmètres explicités.", "kind": "article"}, { label: 'JLR : le jour où l’usine s’arrête', href: '/posts/apres-cyberattaque-1-jlr-usines-tresorerie/', detail: 'Définition du constructeur, investissements et mouvements du cycle d’exploitation.', kind: 'article' }],
    sources: [{ label: 'SEC, Non-GAAP Financial Measures, question 102.07', href: 'https://www.sec.gov/rules-regulations/staff-guidance/corporation-finance-interpretations/non-gaap-financial-measures', detail: 'Calcul courant du free cash flow, absence de définition uniforme et rapprochement avec les comptes.', kind: 'source' }],
    related: ['bfr'],
  },
  "automatic-stay": {
    "intuition": "La protection peut prendre effet avant que chaque créancier ait reçu un avis.",
    "articles": [
      {
        "label": "BNC : panne des notifications de faillite",
        "href": "/posts/bnc-faillites-americaines-notifications-risque/",
        "kind": "article"
      }
    ],
    "sources": [
      {
        "label": "11 U.S.C. §362, Automatic stay",
        "href": "https://uscode.house.gov/us/usc/119-118/t11/s362/",
        "detail": "Paragraphes (a), (b), (c)(3) et (k) : effets, exceptions, procédures répétées et sanctions.",
        "kind": "source"
      }
    ],
    "related": [
      "disponibilite-de-service"
    ]
  },
  "decote-d-emission": {
    "intuition": "Le remboursement au pair dépasse le prix reçu à l’émission.",
    "articles": [
      {
        "label": "Dette française : échéances et refinancement",
        "href": "/posts/dette-francaise-refinancement-calendrier-taux/",
        "kind": "article"
      },
      {"label": "France, Moody’s et le prix de la dette", "href": "/posts/france-moodys-budget-2027-prix-dette/", "kind": "article"}
    ],
    "sources": [
      {
        "label": "Assemblée nationale, comptes 2024 : primes et décotes",
        "href": "https://www.assemblee-nationale.fr/dyn/opendata/RAPPANR5L17B1492-tI.html",
        "kind": "source"
      }
    ],
    "related": [
      "prime-d-emission",
      "coupon-obligataire",
      "risque-de-refinancement"
    ]
  },
  "prime-d-emission": {
    "intuition": "Une recette de trésorerie à l’émission s’inscrit dans un contrat de paiements futurs.",
    "articles": [
      {
        "label": "Dette française : échéances et refinancement",
        "href": "/posts/dette-francaise-refinancement-calendrier-taux/",
        "kind": "article"
      },
      {"label": "France, Moody’s et le prix de la dette", "href": "/posts/france-moodys-budget-2027-prix-dette/", "kind": "article"}
    ],
    "sources": [
      {
        "label": "Assemblée nationale, comptes 2024 : primes et décotes",
        "href": "https://www.assemblee-nationale.fr/dyn/opendata/RAPPANR5L17B1492-tI.html",
        "kind": "source"
      }
    ],
    "related": [
      "decote-d-emission",
      "coupon-obligataire",
      "risque-de-refinancement"
    ]
  },
  "flottant": {
    "intuition": "La répartition des actionnaires conditionne la part du capital accessible aux investisseurs.",
    "articles": [
      {
        "label": "MSCI et l’Indonésie : le prix d’un flottant opaque",
        "href": "/posts/msci-indonesie-flottant-risque-indices/",
        "kind": "article"
      },
      {"label": "SpaceX : les achats d’un fonds du Nasdaq", "href": "/posts/spacex-anthropic-ipo-etf-prix-entree/", "kind": "article"}
    ],
    "sources": [
      {
        "label": "MSCI, Free Float Data Methodology, mars 2026",
        "href": "https://www.msci.com/index/methodology/latest/FreeFloatData",
        "detail": "§1.1–1.3 et annexe I, p. 3–6 et 13 : participations stratégiques, bénéficiaires et qualité des informations publiques. Version consultée le 22 octobre 2026 ; URL mutable.",
        "kind": "source"
      },
      {
        "label": "MSCI, GIMI Methodology, octobre 2026",
        "href": "https://www.msci.com/index/methodology/latest/GIMI",
        "detail": "Annexe VI, p. 100–104 : FIF, arrondis, restrictions étrangères et capitalisation ajustée. Version consultée le 22 octobre 2026 ; URL mutable.",
        "kind": "source"
      }
    ],
    "related": [
      "gestion-passive",
      "tracking-error",
      "etf"
    ]
  },
  "gestion-passive": {
    "intuition": "La règle de l’indice guide les ajustements du portefeuille.",
    "articles": [
      {
        "label": "MSCI et l’Indonésie : le prix d’un flottant opaque",
        "href": "/posts/msci-indonesie-flottant-risque-indices/",
        "kind": "article"
      },
      {"label": "SpaceX : les achats d’un fonds du Nasdaq", "href": "/posts/spacex-anthropic-ipo-etf-prix-entree/", "kind": "article"}
    ],
    "sources": [
      {
        "label": "Sushko et Turner, BRI, mars 2018",
        "href": "https://www.bis.org/publications/implications-passive-investing-securities-markets",
        "detail": "Définition de la gestion passive et transactions liées aux flux ou aux changements de composition.",
        "kind": "source"
      },
      {
        "label": "ESMA, Guidelines on ETFs and other UCITS issues, 2014",
        "href": "https://www.esma.europa.eu/sites/default/files/library/2015/11/esma-2014-0011-01-00_en_0.pdf",
        "detail": "Définitions et §9 : réplication physique complète, échantillonnée ou synthétique ; facteurs affectant le suivi.",
        "kind": "source"
      }
    ],
    "related": [
      "flottant",
      "tracking-error",
      "etf"
    ]
  },
  "tracking-error": {
    "intuition": "Mesurer la dispersion des écarts de rendement demande plusieurs observations comparables.",
    "articles": [
      {
        "label": "MSCI et l’Indonésie : le prix d’un flottant opaque",
        "href": "/posts/msci-indonesie-flottant-risque-indices/",
        "kind": "article"
      }
    ],
    "sources": [
      {
        "label": "MSCI, Introducing MSCI IndexMetrics, décembre 2013",
        "href": "https://www.msci.com/documents/1296102/1336482/Introducing_MSCI_IndexMetrics.pdf/23cbc36f-cf2c-4bf0-96c3-206eecdfdf6d",
        "detail": "Annexe, page 27 : écart-type annualisé des rendements actifs, calculés ici mensuellement.",
        "kind": "source"
      },
      {
        "label": "MSCI, Bond-Index Replication While Navigating Volatility",
        "href": "https://www.msci.com/research-and-insights/blog-post/bond-index-replication-while-navigating-volatility",
        "detail": "Note 1 : risque actif prévisionnel annualisé entre portefeuille et indice.",
        "kind": "source"
      },
      {
        "label": "ESMA, Guidelines on ETFs and other UCITS issues, 2014",
        "href": "https://www.esma.europa.eu/sites/default/files/library/2015/11/esma-2014-0011-01-00_en_0.pdf",
        "detail": "Définitions et §11 : tracking error, tracking difference annuelle et distinction anticipé/réalisé.",
        "kind": "source"
      }
    ],
    "related": [
      "flottant",
      "gestion-passive",
      "etf"
    ]
  },
  "etf": {
    "intuition": "Le mode de négociation des parts et la stratégie de gestion décrivent des caractéristiques distinctes.",
    "guides": [
      { "label": "Calculer le rendement d’un ETF à levier x2", "href": "/guides/calculer-rendement-etf-levier-x2/", "kind": "guide" }
    ],
    "articles": [
      {
        "label": "MSCI et l’Indonésie : le prix d’un flottant opaque",
        "href": "/posts/msci-indonesie-flottant-risque-indices/",
        "kind": "article"
      },
      {"label": "SpaceX : les achats d’un fonds du Nasdaq", "href": "/posts/spacex-anthropic-ipo-etf-prix-entree/", "kind": "article"}
    ],
    "sources": [
      {
        "label": "SEC, Updated Investor Bulletin: ETFs, 23 février 2023",
        "href": "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-24",
        "detail": "Fonds indiciels ou actifs ; transactions entre investisseurs, créations/rachats via les participants autorisés, paniers de titres ou espèces, prix de marché et valeur liquidative. Bulletin portant sur les ETF américains enregistrés comme fonds ouverts ou unit investment trusts.",
        "kind": "source"
      }
    ],
    "related": [
      "flottant",
      "gestion-passive",
      "tracking-error"
    ]
  },
  r: {
    intuition: 'Comparer un taux réel à un taux réel, avec le même horizon et une hypothèse d’inflation explicite.',
    formula: 'taux nominal neutre ≈ taux naturel réel + inflation attendue',
    articles: [{ label: 'IA : débouchés et rentabilité de l’innovation', href: '/posts/ia-debouches-rentabilite-innovation/', kind: 'article' }],
    guides: [{ label: 'Lire le dot plot et le SEP', href: '/guides/lire-le-dot-plot-sep/', kind: 'guide' }],
    sources: [
      { label: 'Fed de New York, Measuring the Natural Rate of Interest', href: 'https://www.newyorkfed.org/research/policy/rstar', detail: 'Définition du taux réel de court terme estimé par les modèles LW et HLW.', kind: 'source' },
      { label: 'Lael Brainard, Fed, 5 septembre 2017', href: 'https://www.federalreserve.gov/newsevents/speech/brainard20170905a.htm', detail: 'Distinction entre la projection nominale de long terme du SEP et son équivalent réel après inflation.', kind: 'source' },
    ],
    related: ['pib', 'van'],
  },
  'rente-d-innovation': {
    intuition: 'La durée d’une avance et les revenus conservés contribuent au financement de la recherche suivante.',
    articles: [{ label: 'IA : débouchés et rentabilité de l’innovation', href: '/posts/ia-debouches-rentabilite-innovation/', kind: 'article' }],
    sources: [{ label: 'Rungcharoenkitkul, BIS WP 1381, octobre 2026', href: 'https://www.bis.org/publications/working-paper-1381-transformative-ai-and-demand-bottlenecks', detail: 'Sections 2.4–2.5 : rentes d’innovation, coûts de recherche et durée de l’avantage. Cadre théorique conditionnel.', kind: 'source' }],
    related: ['van', 'part-du-travail'],
  },
  'borrowing-base': {
    articles: [{ label: 'Les banques derrière les prêteurs privés de l’IA', href: '/posts/credit-prive-ia-fonds-banques-financement/', kind: 'article' }, { label: 'Crédit privé : le prix de l’argent à placer', href: '/posts/credit-prive-prix-argent-a-placer/', detail: 'Capacité de financement du fonds et garanties de ses lignes bancaires.', kind: 'article' }],
    sources: [
      { label: 'Ares Capital, résultats au 30 juin 2026', href: 'https://arcc.ares.com/news/ares-capital-corporation-announces-june-30-2026-financial-results-and-declares-third-quarter-2026-dividend/f7760e0a-2af5-471a-9ee0-ff7ead3d6875', detail: 'Disponibilités soumises à la borrowing base et aux autres restrictions des lignes.', kind: 'source' },
      { label: 'Ares Capital, formulaire 10-Q au 30 juin 2026', href: 'https://arcc.ares.com/media/document/1cbc95d3-9338-4c60-ae48-079474d44300/assets/arcc2026q2.pdf', detail: 'Note 5, pages 186–190 : taux d’avance, catégories d’actifs et restrictions des facilités.', kind: 'source' },
    ],
    related: ['bdc', 'credit-prive'],
  },
  'add-back': {
    articles: [{ label: 'Crédit privé : le prix de l’argent à placer', href: '/posts/credit-prive-prix-argent-a-placer/', detail: 'Économies attendues et calcul du levier dans les contrats.', kind: 'article' }],
    sources: [{ label: 'Proskauer, Private Credit Prepares for the Next Cycle', href: 'https://www.proskauer.com/pub/private-credit-prepares-for-the-next-cycle', detail: 'Analyse contractuelle du 18 septembre 2019 : ajustements de l’EBITDA et plafonds de synergies, sans fréquence actuelle déduite.', kind: 'source' }],
    related: ['ebitda', 'credit-prive'],
  },
  uree: {
    articles: [{ label: 'Ormuz : le pari des cinq navires', href: '/posts/ormuz-engrais-pari-cinq-navires/', detail: 'Produits transportés, financement et calendrier des cultures.', kind: 'article' }],
    sources: [{ label: 'University of Minnesota Extension, Fertilizer urea', href: 'https://extension.umn.edu/agriculture/crop-production/nutrient-management-for-minnesota-crops/fertilizer-urea', detail: 'Teneur de 46 % d’azote et rôle des conditions d’application ; aucun conseil d’épandage local déduit.', kind: 'source' }],
    related: ['dap', 'chokepoint'],
  },
  dap: {
    articles: [{ label: 'Ormuz : le pari des cinq navires', href: '/posts/ormuz-engrais-pari-cinq-navires/', detail: 'Soufre, phosphates et disponibilité des engrais pour les exploitants.', kind: 'article' }],
    sources: [{ label: 'University of Minnesota Extension, Understanding phosphorus fertilizers', href: 'https://extension.umn.edu/agriculture/crop-production/nutrient-management-for-minnesota-crops/understanding-phosphorus-fertilizers', detail: 'Fabrication et grade 18-46-0 ; tableau 1 : phosphate disponible exprimé en P₂O₅, distinct du phosphore élémentaire.', kind: 'source' }],
    related: ['uree', 'chokepoint'],
  },
  swift: {
    intuition: 'Le message peut être arrivé alors que le fournisseur attend encore le crédit sur son compte.',
    whyNow: 'Le dossier A7 invite à distinguer la transmission d’une instruction, la devise disponible et le crédit effectif du fournisseur.',
    articles: [
      { label: 'A7 : le détour bancaire des paiements russes', href: '/posts/a7-banques-detour-paiements-russes/', detail: 'Messagerie, devises et règlement dans les documents publics sur A7.', kind: 'article' },
      { label: 'Stablecoin : du token au dollar disponible', href: '/posts/stablecoin-reserves-delai-remboursement-dollar/', detail: 'Réserves, droits de remboursement et arrivée des dollars sur un compte.', kind: 'article' },
      { label: 'Pétrole iranien et USDT', href: '/posts/petrole-iranien-usdt-tether-saisie/', detail: 'Pouvoirs de gel et de saisie distincts de la détention des clés.', kind: 'article' },
    ],
    sources: [
      { label: 'Swift, FAQ « Does Swift move money? » et « Is Swift a bank? »', href: 'https://www.swift.com/about-us/who-we-are', detail: 'Instructions par messagerie et transfert par les établissements ; page consultée le 15 octobre 2026.', kind: 'source' },
      { label: 'Swift, section « About Swift » du communiqué du 16 juin 2026', href: 'https://www.swift.com/about-us/media-centre/press-releases/swift-appoints-michael-manos-chief-information-officer', detail: 'Présentation de l’opérateur : absence de détention des fonds et de gestion des comptes des clients.', kind: 'source' },
      { label: 'Swift, « Swift and sanctions »', href: 'https://www.swift.com/about-us/legal/compliance-0/swift-and-sanctions', detail: 'Responsabilités des institutions et déconnexion d’entités désignées selon le droit européen ; page consultée le 15 octobre 2026.', kind: 'source' },
      { label: 'FinCEN, proposition publiée au Federal Register le 5 octobre 2026', href: 'https://www.govinfo.gov/content/pkg/FR-2026-10-05/html/2026-20371.htm', detail: 'Analyse administrative des comptes et des liquidités des sous-agents d’A7 ; interdiction supplémentaire encore proposée.', kind: 'source' },
    ],
    related: ['stablecoin', 'usdt'],
  },
  'pret-relais': {
    intuition: 'Le prêt avance les fonds ; la ressource destinée à le rembourser doit ensuite se réaliser.',
    articles: [{ label: 'SoftBank : les échéances du pari OpenAI', href: '/posts/softbank-openai-echeances-liberte-attendre/', kind: 'article' }],
    sources: [
      { label: 'BDC, financement relais', href: 'https://www.bdc.ca/fr/articles-outils/boite-outils-entrepreneur/gabarits-documents-guides-affaires/glossaire/financement-provisoire', detail: 'Financement temporaire avant une ressource plus durable ; le financement relais peut prendre la forme d’un prêt.', kind: 'source' },
      { label: 'SoftBank Group, Early Repayment of Bridge Loans, 9 septembre 2026', href: 'https://group.softbank/en/news/press/20260909', detail: 'Exemple publié par l’emprunteur : plafond de la facilité, tirages cumulés et encours avant remboursement.', kind: 'source' },
    ],
    related: ['risque-de-refinancement', 'coupon-obligataire'],
  },
  capitation: {
    articles: [{ label: 'Humana–BlackRock : la promesse derrière les cliniques', href: '/posts/humana-blackrock-promesse-cliniques/', kind: 'article' }],
    sources: [
      { label: 'eCFR, 42 CFR 422.208(a)', href: 'https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-B/part-422/subpart-E/section-422.208', detail: 'Définition de la capitation : paiement par patient et par période pour un panier de services, indépendamment du nombre de prestations.', kind: 'source' },
      { label: 'Humana, Form 10-K pour 2025', href: 'https://www.sec.gov/Archives/edgar/data/49071/000004907126000009/hum-20251231.htm', detail: 'Sections Capitation et Risk Factors : périmètres et niveaux de risque contractuels ; communication de l’entreprise.', kind: 'source' },
    ],
    related: ['rofo'],
  },
  rofo: {
    articles: [{ label: 'Humana–BlackRock : la promesse derrière les cliniques', href: '/posts/humana-blackrock-promesse-cliniques/', kind: 'article' }],
    sources: [{ label: 'Humana, Form 8-K du 13 octobre 2026', href: 'https://www.sec.gov/Archives/edgar/data/49071/000004907126000060/hum-20261013.htm', detail: 'Item 7.01 : droit de CenterWell de soumettre la première offre lors du processus de vente des centres restants après fin 2033. Les clauses intégrales ne sont pas annexées.', kind: 'source' }],
    related: ['capitation'],
  },
  tiva: {
    articles: [
      { label: 'Le commerce mondial au rythme des commandes d’IA', href: '/posts/commerce-mondial-rythme-commandes-ia/', kind: 'article' },
      { label: 'Déficit américain : suivre les importations jusqu’à l’usine', href: '/posts/deficit-commercial-americain-importations-aout-2026/', kind: 'article' },
    ],
    sources: [{ label: 'OCDE, Trade in value-added', href: 'https://www.oecd.org/en/topics/sub-issues/trade-in-value-added.html', detail: 'Indicateurs issus des tableaux ICIO : origines de la valeur ajoutée dans les exportations et la demande finale, avec un périmètre de pays et de secteurs.', kind: 'source' }],
    related: ['effet-fouet'],
  },
  'effet-fouet': {
    articles: [{ label: 'Le commerce mondial au rythme des commandes d’IA', href: '/posts/commerce-mondial-rythme-commandes-ia/', kind: 'article' }],
    sources: [{ label: 'Rees et Rungcharoenkitkul, BIS Bulletin 48, 11 novembre 2021', href: 'https://www.bis.org/publications/bulletin-48-bottlenecks-causes-and-macroeconomic-implications.pdf', detail: 'Page imprimée 3 : anticipation de pénuries et stocks de précaution à plusieurs étapes. Mécanisme discuté par les auteurs, sans coefficient transposé à l’IA.', kind: 'source' }],
    related: ['tiva'],
  },
  fob: {
    "articles": [
      {
        "label": "Gaz américain : les contrats derrière les cargaisons",
        "href": "/posts/gaz-americain-hiver-europe-2026/",
        "kind": "article"
      }
    ],
    "sources": [
      {
        "label": "Cheniere Energy, Form 10-K pour 2025",
        "href": "https://lngir.cheniere.com/sec-filings/all-sec-filings/content/0000003570-26-000005/lng-20251231.htm",
        "detail": "Definitions, FOB ; Note 12, Revenues : livraison au terminal d’exportation, formules de prix et frais fixes. Déclarations de l’entreprise sur ses propres contrats de GNL.",
        "kind": "source"
      }
    ],
    "related": [
      "ttf"
    ]
  },
  'capacite-de-soutirage': {
    articles: [{ label: 'Gaz européen : tenir entre deux cargaisons', href: '/posts/gaz-europeen-tenir-entre-deux-cargaisons/', kind: 'article' }, { label: 'Gaz européen : le risque de stocks très bas au printemps', href: '/posts/gaz-europe-hiver-2026-2027/', kind: 'article' }, { label: 'Pourquoi le gaz peut manquer avant la fin des réserves', href: '/posts/gaz-europe-capacite-soutirage/', kind: 'article' }],
    sources: [{ label: 'EIA, The Basics of Underground Natural Gas Storage', href: 'https://www.eia.gov/naturalgas/storage/basics/', detail: 'Storage Measures : débit quotidien, pression, compression et variations avec le stock. Définitions physiques, sans transposition de données américaines.', kind: 'source' }],
    related: ['gaz-utile', 'gaz-coussin'],
  },
  'gaz-utile': {
    articles: [{ label: 'Gaz européen : tenir entre deux cargaisons', href: '/posts/gaz-europeen-tenir-entre-deux-cargaisons/', kind: 'article' }, { label: 'Gaz européen : le risque de stocks très bas au printemps', href: '/posts/gaz-europe-hiver-2026-2027/', kind: 'article' }, { label: 'Pourquoi le gaz peut manquer avant la fin des réserves', href: '/posts/gaz-europe-capacite-soutirage/', kind: 'article' }],
    sources: [{ label: 'JRC, EU Gas Transmission Network Facilities Review, 2020', href: 'https://publications.jrc.ec.europa.eu/repository/bitstream/JRC122592/jrc122592_v5.pdf', detail: 'Section 3.3, p. 11 : distinction entre working gas, capacité utile et gaz coussin. Définitions techniques, sans reprise de l’inventaire de 2020.', kind: 'source' }],
    related: ['gaz-coussin', 'capacite-de-soutirage'],
  },
  'gaz-coussin': {
    articles: [{ label: 'Gaz européen : tenir entre deux cargaisons', href: '/posts/gaz-europeen-tenir-entre-deux-cargaisons/', kind: 'article' }, { label: 'Pourquoi le gaz peut manquer avant la fin des réserves', href: '/posts/gaz-europe-capacite-soutirage/', kind: 'article' }],
    sources: [{ label: 'JRC, EU Gas Transmission Network Facilities Review, 2020', href: 'https://publications.jrc.ec.europa.eu/repository/bitstream/JRC122592/jrc122592_v5.pdf', detail: 'Section 3.3, p. 11–12 : fonction du cushion gas dans le maintien de la pression et du débit. Définitions techniques, sans reprise de l’inventaire de 2020.', kind: 'source' }],
    related: ['gaz-utile', 'capacite-de-soutirage'],
  },
  'consolidated-audit-trail': {
    articles: [
      { label: 'Le registre des ordres de Wall Street', href: '/posts/sec-cat-memoire-wall-street/', kind: 'article' },
      { label: 'Nvidia, le patrimoine de Trump et les ordres avant l’annonce', href: '/posts/nvidia-trump-positions-avant-annonce/', kind: 'article' },
    ],
    sources: [
      { label: 'SEC, approbation du plan CAT (2016)', href: 'https://www.sec.gov/files/rules/sro/nms/2016/34-79318.pdf', detail: 'Gouvernance du plan et déclaration des événements du cycle de vie des ordres.', kind: 'source' },
      { label: 'SEC, projet de réforme du CAT (2026)', href: 'https://www.sec.gov/rules-regulations/2026/11/s7-2026-40', detail: 'Proposition de contrôle direct et de déclaration à la SEC ou à son délégataire.', kind: 'source' },
    ],
  },
  'chaine-de-ponzi': {
    articles: [{ label: 'L’affaire Backward Hat Capital', href: '/posts/backward-hat-capital-rendements-ponzi/', kind: 'article' }],
    sources: [
      { label: 'Investor.gov, la chaîne de Ponzi', href: 'https://www.investor.gov/protect-your-investments/fraud/types-fraud/ponzi-scheme', detail: 'La SEC explique comment l’argent des nouveaux investisseurs finance les paiements aux précédents.', kind: 'source' },
      { label: 'Parquet fédéral, annonce des poursuites Backward Hat Capital', href: 'https://www.justice.gov/usao-sdny/pr/two-individuals-charged-600-million-ponzi-scheme', detail: 'Le communiqué présente les accusations et rappelle la présomption d’innocence.', kind: 'source' },
    ],
  },
  'ecretement-renouvelable': {
    articles: [{ label: 'L’enquête sur l’écrêtement des renouvelables', href: '/posts/ecretement-renouvelables/', kind: 'article' }],
    sources: [
      { label: 'RTE, Bilan électrique 2025, chapitre Production', href: 'https://analysesetdonnees.rte-france.com/bilan-electrique-2025/production', detail: 'Le bilan distingue les modulations lors de prix négatifs des ajustements à la baisse sollicités par RTE.', kind: 'source' },
      { label: 'AIE, définition de l’écrêtement technique', href: 'https://www.iea.org/data-and-statistics/charts/annual-vre-shares-in-generation-and-technical-curtailment-for-selected-countries-and-regions', detail: 'La définition de l’écrêtement technique retient les contraintes de réseau ou du système et exclut les réductions d’origine économique.', kind: 'source' },
    ],
  },
  'certificat-clc': {
    articles: [{ label: 'Flotte fantôme russe : qui paie après l’échouement d’un pétrolier ?', href: '/posts/flotte-fantome-assurance-petrolier-echoue-facture/', kind: 'article' }],
    sources: [
      { label: 'Convention CLC de 1992, article VII', href: 'https://iopcfunds.org/wp-content/uploads/2018/06/Text-of-Conventions_e.pdf', detail: 'Obligation de garantie, État compétent, contenu du certificat et action directe.', kind: 'source' },
      { label: 'Autorité maritime danoise, certificats d’assurance', href: 'https://www.dma.dk/ship-survey-and-registration/apply-for-a-certificate', detail: 'Attestation Blue Card et justificatifs pour les assureurs hors International Group.', kind: 'source' },
    ],
  },
  'numero-omi': {
    articles: [{ label: 'Flotte fantôme russe : le pétrolier Arrow et ses propriétaires', href: '/posts/flotte-fantome-arrow-propriete-petrolier/', kind: 'article' }],
    sources: [{ label: 'OMI, système d’identification des navires', href: 'https://www.imo.org/en/ourwork/iiis/pages/imo-identification-number-schemes.aspx', detail: 'Section sur le numéro du navire : permanence malgré les changements de nom, de pavillon et de propriétaire.', kind: 'source' }],
  },
  "option-exterieure": {
    "articles": [
      {
        "label": "IA et salaires : le pouvoir de partir",
        "href": "/posts/ia-salaires-pouvoir-partir/",
        "kind": "article"
      }
    ],
    "sources": [
      {
        "label": "CORE, The Economy, unité 6",
        "href": "https://books.core-econ.org/the-economy-v1/book/text/06.html",
        "detail": "Valeur du poste comparée à la meilleure solution de repli, y compris la recherche d’un autre emploi.",
        "kind": "source"
      },
      {
        "label": "Fukui, Nakamura et Steinsson, The Commoditization of Labor",
        "href": "https://eminakamura.com/papers/Commoditization.pdf",
        "detail": "Introduction : options des entreprises et des salariés, sous les hypothèses du modèle.",
        "kind": "source"
      }
    ],
    "related": [
      "part-du-travail",
      "wage-tracker-bce"
    ]
  },
  "part-du-travail": {
    "articles": [
      {
        "label": "IA et salaires : le pouvoir de partir",
        "href": "/posts/ia-salaires-pouvoir-partir/",
        "kind": "article"
      }
    ],
    "sources": [
      {
        "label": "OCDE, Compendium of Productivity Indicators 2024, Labour income and productivity",
        "href": "https://www.oecd.org/en/publications/oecd-compendium-of-productivity-indicators-2024_b96cd88a-en/full-report/component-9.html",
        "detail": "Définition de la part du travail, périmètres et écart entre productivité et rémunération.",
        "kind": "source"
      },
      {
        "label": "OCDE, Employee compensation by activity",
        "href": "https://www.oecd.org/en/data/indicators/employee-compensation-by-activity.html",
        "detail": "Rémunération des salariés comprenant les cotisations sociales employeur.",
        "kind": "source"
      }
    ],
    "related": [
      "option-exterieure",
      "wage-tracker-bce"
    ]
  },
  "wage-tracker-bce": {
    "articles": [
      {
        "label": "IA et salaires : le pouvoir de partir",
        "href": "/posts/ia-salaires-pouvoir-partir/",
        "kind": "article"
      }
    ],
    "sources": [
      {
        "label": "BCE, communiqué wage tracker du 16 septembre 2026",
        "href": "https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.pr260916~7bc58ebef4.en.html",
        "detail": "Définition des quatre indicateurs, couverture et caractère conditionnel du signal futur.",
        "kind": "source"
      }
    ],
    "related": [
      "option-exterieure",
      "part-du-travail"
    ]
  },
  'risque-de-base': {
    formula: 'base de matière première = prix physique − prix à terme, à unité et devise comparables',
    articles: [{ label: 'Le dollar caché dans la facture d’énergie', href: '/posts/dollar-facture-energie/', kind: 'article' }],
    sources: [
      { label: 'CFTC : Basis et Basis Risk', href: 'https://www.cftc.gov/LearnAndProtect/AdvisoriesAndArticles/CFTCGlossary/index.htm', detail: 'Écart comptant-terme et variations entre l’ouverture et la clôture d’une couverture.', kind: 'source' },
      { label: 'BCE : dérivés énergétiques', href: 'https://www.ecb.europa.eu/press/financial-stability-publications/fsr/special/html/ecb.fsrart202211_01~173476301a.en.html', detail: 'Section 3 : écarts entre points de livraison du gaz.', kind: 'source' },
    ],
    related: ['brent', 'future', 'couverture-de-change', 'distillats'],
  },
  alm: {
    intuition: 'Le placement doit financer une prestation future dans la monnaie et au moment où elle sera due.',
    articles: [{ label: 'La solidité d’une promesse', href: '/posts/assureurs-fonds-08-solidite-promesse/', kind: 'article' }, { label: 'Épargne japonaise et coût de la dette mondiale', href: '/posts/japon-epargne-dette-mondiale/', detail: 'Choix de réinvestissement, couverture et calendrier des engagements.', kind: 'article' }, { label: 'Qui doit payer les retraités d’AT&T ?', href: '/posts/assureurs-01-contrat-change-de-mains/', kind: 'article' }],
    guides: [{ label: 'Lire la solidité d’un assureur-vie', href: '/guides/lire-la-solidite-d-un-assureur-vie/', kind: 'guide' }],
    sources: [{ label: 'Banque du Canada, liquidité des assureurs-vie', href: 'https://www.bankofcanada.ca/2024/04/staff-analytical-note-2024-7/', detail: 'Gestion actif-passif, duration, risque de change, rachats et besoins de liquidité.', kind: 'source' }],
    related: ['duration', 'couverture-de-change'],
  },
  'couverture-de-change': {
    articles: [{ label: 'Le dollar caché dans la facture d’énergie', href: '/posts/dollar-facture-energie/', kind: 'article' }],
    sources: [{ label: 'BIS : forwards, swaps et couverture du commerce', href: 'https://www.bis.org/publications/qr-201709/fx-swaps-and-forwards-missing-global-debt', detail: 'Section sur les entreprises non financières : échanges internationaux et dettes en devises.', kind: 'source' }],
    related: ['risque-de-base', 'future', 'compte-courant'],
  },
  'termes-de-l-echange': {
    formula: 'indice des termes de l’échange = indice des prix d’exportation / indice des prix d’importation × 100',
    articles: [{ label: 'Le dollar caché dans la facture d’énergie', href: '/posts/dollar-facture-energie/', kind: 'article' }],
    sources: [{ label: 'OCDE : définition des termes de l’échange', href: 'https://www.oecd.org/en/data/indicators/terms-of-trade.html', detail: 'Prix relatifs des exportations et importations et pouvoir d’achat extérieur.', kind: 'source' }],
    related: ['compte-courant', 'transmission-des-prix', 'couverture-de-change'],
  },
  ldi: {
    intuition: 'La valeur actualisée des pensions peut baisser plus vite que les actifs, tandis que les contrats du fonds LDI exigent des ressources immédiatement.',
    formula: 'taux de couverture = actifs du régime / valeur actualisée de ses engagements',
    articles: [{ label: 'Dette publique : l’heure de l’appel de marge', href: '/posts/dette-etats-05-appels-marge/', kind: 'article' }],
    sources: [{ label: 'TPR, Using leveraged liability-driven investment', href: 'https://www.thepensionsregulator.gov.uk/en/document-library/scheme-management-detailed-guidance/funding-and-investment-detailed-guidance/liability-driven-investment', kind: 'source' }],
    related: ['duration', 'repo', 'appel-de-marge', 'marge-initiale', 'marge-de-variation'],
  },

"apd": {
  "articles": [
    {
      "label": "Aide internationale : suivre les ressources",
      "href": "/posts/aide-internationale-retrait-deborde-budgets/",
      "kind": "article"
    }
  ],
  "sources": [
    {
      "label": "OCDE : conventions statistiques de l’APD",
      "href": "https://www.oecd.org/en/data/insights/data-explainers/2024/07/frequently-asked-questions-on-official-development-assistance-oda.html",
      "kind": "source"
    }
  ],
  "related": [
    "equivalent-don",
    "ida",
    "compte-courant"
  ]
},
"equivalent-don": {
  "articles": [
    {
      "label": "Aide internationale : suivre les ressources",
      "href": "/posts/aide-internationale-retrait-deborde-budgets/",
      "kind": "article"
    }
  ],
  "sources": [
    {
      "label": "OCDE : conventions statistiques de l’APD",
      "href": "https://www.oecd.org/en/topics/sub-issues/oda-standards/modernising-official-development-assistance-oda.html",
      "kind": "source"
    }
  ],
  "related": [
    "apd",
    "ida"
  ]
},
"ida": {
  "articles": [
    {
      "label": "Aide internationale : suivre les ressources",
      "href": "/posts/aide-internationale-retrait-deborde-budgets/",
      "kind": "article"
    }
  ],
  "sources": [
    {
      "label": "Banque mondiale / IDA : financement",
      "href": "https://ida.worldbank.org/en/financing",
      "kind": "source"
    }
  ],
  "related": [
    "apd",
    "compte-courant"
  ]
},
  'reassurance-adossee-a-l-actif': {
    intuition: 'Le financement et certains risques changent de bilan tandis que la promesse faite à l’assuré reste chez l’assureur initial.',
    articles: [{ label: 'Quand les risques reviennent chez l’assureur', href: '/posts/assureurs-fonds-07-retour-risques/', kind: 'article' }, { label: 'Le prix réglementaire d’une promesse', href: '/posts/assureurs-fonds-06-traitement-risque/', kind: 'article' }, { label: 'Retraites et Bermudes : le prix du retour', href: '/posts/retraites-bermudes-prix-du-retour/', kind: 'article' }, { label: 'Qui doit payer les retraités d’AT&T ?', href: '/posts/assureurs-01-contrat-change-de-mains/', kind: 'article' }, { label: 'Aux Bermudes, l’autre bilan de l’épargne américaine', href: '/posts/assureurs-03-bermudes-reassurance-jackson-athene/', kind: 'article' }],
    sources: [{ label: 'IAIS : Structural shifts in the life insurance sector', href: 'https://www.iais.org/uploads/2025/11/Issues-Paper-on-structural-shifts-in-the-life-insurance-sector.pdf', detail: 'Sections 4.1.1 et 4.1.6 : économie de la réassurance et structures de collatéral.', kind: 'source' }, { label: 'NAIC, crédit RBC pour ModCo et fonds retenus, adopté en 2025', href: 'https://content.naic.org/sites/default/files/inline-files/2025-10-L%20RBC%20Asset%20Credit%20Modco-FWH%20proposal.pdf', detail: 'LR045 à LR048 : transfert du risque des actifs et conditions du crédit de capital chez la cédante.', kind: 'source' }],
    related: ['reassurance', 'recapture', 'funds-withheld', 'matching-adjustment', 'rbc'],
  },
  recapture: {
    intuition: 'Le cédant doit pouvoir continuer à payer lorsque la contrepartie ne remplit plus son rôle.',
    articles: [{ label: 'La solidité d’une promesse', href: '/posts/assureurs-fonds-08-solidite-promesse/', kind: 'article' }, { label: 'Quand les risques reviennent chez l’assureur', href: '/posts/assureurs-fonds-07-retour-risques/', kind: 'article' }, { label: 'Retraites et Bermudes : le prix du retour', href: '/posts/retraites-bermudes-prix-du-retour/', kind: 'article' }, { label: 'Qui doit payer les retraités d’AT&T ?', href: '/posts/assureurs-01-contrat-change-de-mains/', kind: 'article' }, { label: 'Aux Bermudes, l’autre bilan de l’épargne américaine', href: '/posts/assureurs-03-bermudes-reassurance-jackson-athene/', kind: 'article' }],
    sources: [{ label: 'PRA : SS5/24, version d’octobre 2025', href: 'https://www.bankofengland.co.uk/-/media/boe/files/prudential-regulation/supervisory-statement/2025/ss524-october-2025.pdf', detail: 'Paragraphes 2.5 à 2.22 : reprise des risques, collatéral, liquidité et déclencheurs.', kind: 'source' }],
    related: ['reassurance-adossee-a-l-actif', 'funds-withheld', 'matching-adjustment', 'modco'],
  },
  'matching-adjustment': {
    intuition: 'Conserver des actifs jusqu’à leurs encaissements peut atténuer la volatilité prudentielle, sous des conditions précises.',
    articles: [{ label: 'Quand les risques reviennent chez l’assureur', href: '/posts/assureurs-fonds-07-retour-risques/', kind: 'article' }, { label: 'Retraites et Bermudes : le prix du retour', href: '/posts/retraites-bermudes-prix-du-retour/', kind: 'article' }],
    sources: [{ label: 'PRA : Life Insurance Stress Test 2025', href: 'https://www.bankofengland.co.uk/prudential-regulation/publication/2025/november/list-2025-results-report', detail: 'Annexe 3 : principes, taux d’actualisation et risques conservés.', kind: 'source' }],
    related: ['reassurance-adossee-a-l-actif', 'recapture', 'duration'],
  },
  modco: {
  "intuition": "La propriété des actifs et la comptabilisation des réserves restent chez le cédant tandis que le traité répartit les résultats et les risques.",
  "articles": [
    {
      "label": "Aux Bermudes, l’autre bilan de l’épargne américaine",
      "href": "/posts/assureurs-03-bermudes-reassurance-jackson-athene/",
      "kind": "article"
    }
  ],
  "sources": [
    {
      "label": "BMA : Collateral Structures in the Bermuda Long-term Insurance Market",
      "href": "https://cdn.bma.bm/documents/2024-09-06-12-10-21-Bermuda-Long-Term-Insurance-Collateral-Structures.pdf",
      "detail": "Page 2, note 2 ; pages 4–5 : conservation des actifs et des réserves par le cédant, droits et résultats économiques.",
      "kind": "source"
    }
  ],
  "related": [
    "funds-withheld",
    "recapture"
  ]
},
  'funds-withheld': {
    intuition: 'La répartition économique du risque peut changer sans transfert de propriété des actifs.',
    articles: [{ label: 'Quand les risques reviennent chez l’assureur', href: '/posts/assureurs-fonds-07-retour-risques/', kind: 'article' }, { label: 'Retraites et Bermudes : le prix du retour', href: '/posts/retraites-bermudes-prix-du-retour/', kind: 'article' }, { label: 'Aux Bermudes, l’autre bilan de l’épargne américaine', href: '/posts/assureurs-03-bermudes-reassurance-jackson-athene/', kind: 'article' }],
    sources: [{ label: 'IAIS : Structural shifts in the life insurance sector', href: 'https://www.iais.org/uploads/2025/11/Issues-Paper-on-structural-shifts-in-the-life-insurance-sector.pdf', detail: 'Section 4.1.6.3 : propriété, bilan, compte séparé et règlements périodiques.', kind: 'source' }, { label: 'Just Group, rapport annuel 2025', href: 'https://www.justgroupplc.co.uk/~/media/Files/J/Just-Retirement-Corp/investor-docs/financial-reports-and-presentations/2026/just-group-annual-report-2025.pdf', detail: 'Note 27(c)(iii), page 205 imprimée / PDF 207 : prêts viagers détenus et gérés par Just, rendements versés au réassureur et absence de reconnaissance comme actifs IFRS.', kind: 'source' }],
    related: ['reassurance-adossee-a-l-actif', 'recapture', 'reassurance', 'modco'],
  },
  cpr: {
    intuition: 'Les remboursements anticipés portent sur une base de capital qui diminue au fil des paiements.',
    formula: 'SMM = 1 − (1 − CPR)^(1/12), CPR et SMM exprimés en proportions',
    articles: [{ label: 'Crédits américains : le risque des prêts à 3 %', href: '/posts/credits-americains-risque-3-pourcent/', kind: 'article' }],
    sources: [{ label: 'Freddie Mac : Daily Prepayment Report Guide', href: 'https://capitalmarkets.freddiemac.com/mbs/docs/dpr_guide.pdf', detail: 'Pages 12 et 13 : base du SMM et conversion en CPR annualisé.', kind: 'source' }],
    related: ['wal', 'msr', 'duration'],
  },
  wal: {
    intuition: 'Chaque dollar de principal pèse selon le délai nécessaire pour le récupérer.',
    formula: 'WAL = Σ(délai en années × principal remboursé) / Σ(principal remboursé)',
    articles: [{ label: 'Crédits américains : le risque des prêts à 3 %', href: '/posts/credits-americains-risque-3-pourcent/', kind: 'article' }],
    sources: [{ label: 'Freddie Mac : STACR 2016-HQA2, durée de vie moyenne', href: 'https://capitalmarkets.freddiemac.com/crt/docs/legal-documents/stacr/series-2016-hqa2/16_hqa2_1120281sto.pdf', detail: 'Définition et hypothèses de la durée de vie moyenne des titres.', kind: 'source' }],
    related: ['cpr', 'dv01', 'duration'],
  },
  dv01: {
    intuition: 'La sensibilité de taux s’exprime en montant monétaire pour dimensionner une couverture.',
    formula: 'DV01 ≈ |duration sensible aux taux × valeur de marché| × 0,0001, en dollars par point de base',
    articles: [{ label: 'Crédits américains : le risque des prêts à 3 %', href: '/posts/credits-americains-risque-3-pourcent/', kind: 'article' }],
    sources: [{ label: 'CME Group : Calculating the Dollar Value of a Basis Point', href: 'https://www.cmegroup.com/trading/interest-rates/files/Calculating_the_Dollar_Value_of_a_Basis_Point.pdf', detail: 'Méthode 2 : duration, valeur de marché et limites de l’approximation locale.', kind: 'source' }],
    related: ['duration', 'repo', 'wal'],
  },
  msr: {
    intuition: 'Le gestionnaire possède un droit aux revenus de service, distinct du capital investi dans le MBS.',
    articles: [{ label: 'Crédits américains : le risque des prêts à 3 %', href: '/posts/credits-americains-risque-3-pourcent/', kind: 'article' }],
    sources: [{ label: 'Federal Reserve : Mortgage Servicing Right Valuations Under Stress', href: 'https://www.federalreserve.gov/econres/notes/feds-notes/mortgage-servicing-right-valuations-under-stress-20260604.html', detail: 'Note du 4 juin 2026 : revenus de gestion, remboursements anticipés et coûts des défauts.', kind: 'source' }],
    related: ['cpr', 'wal', 'repo'],
  },
  headroom: {
    intuition: "Une garantie budgétaire mobilise des ressources lorsqu'un engagement devient exigible.",
    formula: 'Headroom = plafond des ressources propres pour les paiements − ressources propres nécessaires au budget',
    articles: [{ label: 'Ukraine : intérêts et réparations', href: '/posts/ukraine-interets-reparations/', kind: 'article' }],
    sources: [
      { label: 'Commission européenne : plafonds de recettes', href: 'https://commission.europa.eu/strategy-and-policy/eu-budget/long-term-eu-budget/2021-2027/revenue/revenue-ceilings_en', detail: 'Définition de la marge entre plafond de paiements et ressources nécessaires au budget.', kind: 'source' },
      { label: 'Règlement (UE) 2026/469', href: 'https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32026R0469', detail: 'Article 1 : garantie du prêt à l’Ukraine dans la limite du plafond de ressources propres.', kind: 'source' },
    ],
    related: ['pret-a-recours-limite', 'era'],
  },
  'pret-a-recours-limite': {
    intuition: 'Les événements de remboursement et les exceptions déterminent les possibilités de recouvrement du prêteur.',
    articles: [{ label: 'Ukraine : intérêts et réparations', href: '/posts/ukraine-interets-reparations/', kind: 'article' }],
    sources: [{ label: 'Règlement (UE) 2026/467', href: 'https://eur-lex.europa.eu/eli/reg/2026/467/oj/eng', detail: 'Article 20 : recours limité, événements de remboursement, sûreté et exceptions.', kind: 'source' }],
    related: ['headroom', 'era'],
  },
  era: {
    intuition: 'Des revenus attendus au fil des années soutiennent le remboursement de prêts accordés plus tôt.',
    articles: [{ label: 'Ukraine : intérêts et réparations', href: '/posts/ukraine-interets-reparations/', kind: 'article' }],
    sources: [
      { label: 'Règlement (UE) 2024/2773', href: 'https://eur-lex.europa.eu/eli/reg/2024/2773/oj/eng', detail: 'Considérant 7 et articles 3 à 5 : initiative ERA, mécanisme européen et ressources disponibles.', kind: 'source' },
      { label: 'Conseil de l’UE, 23 octobre 2024 : mécanisme de prêts du G7', href: 'https://www.consilium.europa.eu/en/press/press-releases/2024/10/23/immobilised-assets-council-greenlights-up-to-35-billion-in-macro-financial-assistance-to-ukraine-and-new-loan-mechanism-implementing-g7-commitment/', detail: 'Affectation des revenus exceptionnels futurs tirés de l’immobilisation d’actifs russes.', kind: 'source' },
    ],
    related: ['headroom', 'pret-a-recours-limite'],
  },
  "el-nino": {"intuition": "Relier le signal océanique aux conditions locales avant d’évaluer les dépendances économiques.", "articles": [{"label": "El Niño : quand les secours dépendent de la même pluie", "href": "/posts/el-nino-secours-meme-pluie/", "kind": "article"}], "sources": [{"label": "NOAA JetStream : Effects of ENSO in the Pacific", "href": "https://www.noaa.gov/jetstream/tropical/enso/enso-patterns", "kind": "source"}], "related": ["roni"]},
  "roni": {"intuition": "Lire le seuil, la période et la construction de l’indice avant d’interpréter sa probabilité.", "articles": [{"label": "El Niño : quand les secours dépendent de la même pluie", "href": "/posts/el-nino-secours-meme-pluie/", "kind": "article"}], "sources": [{"label": "NOAA CPC : Relative Oceanic Niño Index", "href": "https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso/roni/", "kind": "source"}], "related": ["el-nino"]},

  "g-sib": {
  "intuition": "Une banque peut changer de score lorsque son exposition ou celle de ses pairs varie.",
  "formula": "Contribution de taille = exposition de la banque / exposition de l’échantillon × 10 000 × 20 %",
  "articles": [
    {
      "label": "Banques : le prix de la photo du 31 décembre",
      "href": "/posts/banques-prix-photo-31-decembre/",
      "kind": "article"
    }
  ],
  "sources": [
    {
      "label": "Comité de Bâle, SCO40 : score et tranches",
      "href": "https://www.bis.org/committees/bcbs/basel-framework/standard/sco/40/inforce/2021-11-09/published/2021-11-09",
      "kind": "source"
    },
    {
      "label": "Comité de Bâle, RBC40 : coussin de CET1",
      "href": "https://www.bis.org/committees/bcbs/basel-framework/standard/rbc/40/inforce/2019-12-15/published/2019-12-15",
      "kind": "source"
    },
    {
      "label": "FSB : liste G-SIB 2025 et calendrier",
      "href": "https://www.fsb.org/2025/11/2025-list-of-global-systemically-important-banks-g-sibs/",
      "kind": "source"
    }
  ],
  "related": [
    "repo",
    "cet1",
    "apr"
  ]
},
  cra: {
    intuition: 'Le signalement réglementaire commence pendant la préparation de la réponse technique.',
    articles: [{ label: 'Cyber Resilience Act : le circuit de l’alerte', href: '/posts/cyber-resilience-act-circuit-alerte/', kind: 'article' }, {"label": "Machines connectées : règles européennes et assistance", "href": "/posts/guerre-machines-06-europe-parc-installe-nis2-cra/", "kind": "article"}],
    sources: [{ label: 'Règlement (UE) 2024/2847, Cyber Resilience Act', href: 'https://eur-lex.europa.eu/eli/reg/2024/2847/oj', detail: 'Articles 14, 24 et 71 : signalements, intendants et calendrier d’application.', kind: 'source' }],
    related: ['csirt', 'intendant-de-logiciels-ouverts'],
  },
  csirt: {
    intuition: 'Une équipe de réponse rapproche les alertes et coordonne le partage utile à la protection.',
    articles: [{ label: 'Cyber Resilience Act : le circuit de l’alerte', href: '/posts/cyber-resilience-act-circuit-alerte/', kind: 'article' }],
    sources: [
      { label: 'Directive (UE) 2022/2555, NIS 2', href: 'https://eur-lex.europa.eu/eli/dir/2022/2555/oj', detail: 'Articles 10 à 12 : équipes de réponse, missions et divulgation coordonnée.', kind: 'source' },
      { label: 'Règlement (UE) 2024/2847, Cyber Resilience Act', href: 'https://eur-lex.europa.eu/eli/reg/2024/2847/oj', detail: 'Articles 14 à 17 : destinataires, confidentialité et circulation des signalements.', kind: 'source' },
    ],
    related: ['cra', 'intendant-de-logiciels-ouverts'],
  },
  'intendant-de-logiciels-ouverts': {
    intuition: 'Le soutien durable d’un projet libre reçoit un régime distinct de celui du fabricant du produit.',
    articles: [{ label: 'Cyber Resilience Act : le circuit de l’alerte', href: '/posts/cyber-resilience-act-circuit-alerte/', kind: 'article' }],
    sources: [{ label: 'Règlement (UE) 2024/2847, Cyber Resilience Act', href: 'https://eur-lex.europa.eu/eli/reg/2024/2847/oj', detail: 'Articles 3(14), 24 et 71 : définition, obligations adaptées et application en décembre 2027.', kind: 'source' }],
    related: ['cra', 'csirt'],
  },
  ot: {
    intuition: 'Une intervention informatique peut modifier le fonctionnement d’un équipement physique.',
    articles: [{ label: 'Éolien et solaire : accès cyber et responsabilités', href: '/posts/eolien-solaire-acces-cyber-responsabilites/', kind: 'article' }, {"label": "Les congélateurs devenus une cible", "href": "/posts/guerre-machines-01-congelateurs-cible/", "kind": "article"}, {"label": "Qui commande réellement les machines ?", "href": "/posts/guerre-machines-02-qui-commande/", "kind": "article"}, {"label": "Télémaintenance : accès des prestataires", "href": "/posts/guerre-machines-03-telemaintenance-prestataires/", "kind": "article"}, {"label": "Sabotage industriel et attribution", "href": "/posts/guerre-machines-04-sabotage-attribution/", "kind": "article"}],
    sources: [{ label: 'NIST SP 800-82r3, septembre 2023', href: 'https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-82r3.pdf', detail: 'Section 2, page 8 : périmètre des technologies opérationnelles.', kind: 'source' }],
    related: ['scada'],
  },
  scada: {
    intuition: 'La supervision rapproche les mesures du terrain et les fonctions de contrôle disponibles.',
    articles: [{ label: 'Éolien et solaire : accès cyber et responsabilités', href: '/posts/eolien-solaire-acces-cyber-responsabilites/', kind: 'article' }, {"label": "Qui commande réellement les machines ?", "href": "/posts/guerre-machines-02-qui-commande/", "kind": "article"}],
    sources: [{ label: 'NIST SP 800-82r3, septembre 2023', href: 'https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-82r3.pdf', detail: 'Section 2.3.2, page 12 : acquisition de données, supervision et contrôle.', kind: 'source' }],
    related: ['ot'],
  },
  "disponibilite-de-service": {
    "intuition": "Un lien utilisable associe capacité technique et accès autorisé.",
    "articles": [
      {
        "label": "Starshield : contrôler les conditions de connexion",
        "href": "/posts/starshield-ukraine-controle-connexion/",
        "kind": "article"
      },
      {"label": "BNC : panne des notifications de faillite", "href": "/posts/bnc-faillites-americaines-notifications-risque/", "kind": "article"},
      {"label": "Black-out : financer un service utilisable", "href": "/posts/blackout-heures-autonomie-financement/", "detail": "La disponibilité des composants et la continuité d’un achat.", "kind": "article"}
    ],
    "sources": [
      {
        "label": "NIST, définition de la disponibilité",
        "href": "https://csrc.nist.gov/glossary/term/availability",
        "kind": "source"
      }
    ],
    "related": [
      "interoperabilite",
      "reversibilite",
      "portabilite"
    ]
  },
  portabilite: {
    intuition: 'Le transfert devient utile lorsque le destinataire peut exploiter les données reçues.',
    articles: [{"label": "Palantir et le NHS : préparer la sortie", "href": "/posts/palantir-nhs-prix-sortie/", "detail": "Export des données, dépendances applicatives et assistance à la transition.", "kind": "article"}, { label: 'Quitter Microsoft, 1/7', href: '/posts/quitter-microsoft-1-etat-dependances/', detail: 'Contenus, identités, droits et applications dans une migration publique.' }],
    sources: [{"label": "NHS FDP, annexe 8.5 : Exit Management", "href": "https://www.contractsfinder.service.gov.uk/Notice/Attachment/7676c1d8-95f4-4e40-93df-a34d90b3ca02", "detail": "Plans, préavis, assistance à la transition et règles de facturation.", "kind": "source"}, { label: 'Data Act, chapitre VI', href: 'https://eur-lex.europa.eu/eli/reg/2023/2854/oj/fra', detail: 'Changement de fournisseur, export et obligations selon le service.' }],
    related: ['reversibilite', 'interoperabilite'],
  },
  reversibilite: {
    intuition: 'Préparer une sortie suppose de financer les personnes et les opérations qui permettront de reprendre le service.',
    articles: [{"label": "Palantir et le NHS : préparer la sortie", "href": "/posts/palantir-nhs-prix-sortie/", "detail": "Export des données, dépendances applicatives et assistance à la transition.", "kind": "article"}, { label: 'Quitter Microsoft, 1/7', href: '/posts/quitter-microsoft-1-etat-dependances/', detail: 'Retours documentés du Schleswig-Holstein et du CNRS.' }, {"label": "Télémaintenance : accès des prestataires", "href": "/posts/guerre-machines-03-telemaintenance-prestataires/", "kind": "article"}],
    sources: [{"label": "NHS FDP, annexe 8.5 : Exit Management", "href": "https://www.contractsfinder.service.gov.uk/Notice/Attachment/7676c1d8-95f4-4e40-93df-a34d90b3ca02", "detail": "Plans, préavis, assistance à la transition et règles de facturation.", "kind": "source"}, { label: 'Circulaire cloud au centre, 31 mai 2023', href: 'https://www.legifrance.gouv.fr/circulaire/id/45446', detail: 'R4 et R10 : moyens de réversibilité et adhérences techniques ou fonctionnelles.' }],
    related: ['portabilite', 'interoperabilite'],
  },
  interoperabilite: {
    intuition: 'Deux systèmes coopèrent lorsque les informations échangées gardent le sens nécessaire à l’action attendue.',
    articles: [{ label: 'Quitter Microsoft, 1/7', href: '/posts/quitter-microsoft-1-etat-dependances/', detail: 'Reconstituer une procédure au-delà de la copie des fichiers.' }],
    sources: [{ label: 'Data Act, articles 2 et 30', href: 'https://eur-lex.europa.eu/eli/reg/2023/2854/oj/fra', detail: 'Définition de l’interopérabilité et exigences techniques applicables au changement de fournisseur.' }],
    related: ['portabilite', 'reversibilite'],
  },
  'inclusion-forcee': {
    intuition: 'Le droit de déposer une demande et sa possibilité d’aboutir dépendent de fonctions distinctes.',
    articles: [{ label: 'Blast et Abstract : qui paie pour faire vivre une blockchain ?', href: '/posts/blast-abstract-blockchain-fermeture-economie/', kind: 'article' }],
    sources: [{ label: 'OP Stack, forced transactions', href: 'https://docs.optimism.io/op-stack/transactions/forced-transaction', kind: 'source' }, { label: 'ZKsync, handling L1–L2 operations', href: 'https://docs.zksync.io/zksync-protocol/era-vm/contracts/handling-l1-l2-ops', kind: 'source' }, { label: 'L2BEAT, Abstract', href: 'https://l2beat.com/layer2s/projects/abstract', kind: 'source' }],
    related: ['proposeur-de-rollup'],
  },
  'proposeur-de-rollup': {
    intuition: 'Recevoir une opération, publier son état et permettre le retrait sont des tâches successives.',
    articles: [{ label: 'Blast et Abstract : qui paie pour faire vivre une blockchain ?', href: '/posts/blast-abstract-blockchain-fermeture-economie/', kind: 'article' }],
    sources: [{ label: 'L2BEAT, Abstract', href: 'https://l2beat.com/layer2s/projects/abstract', kind: 'source' }, { label: 'Abstract, transaction lifecycle', href: 'https://docs.abs.xyz/how-abstract-works/architecture/transaction-lifecycle', kind: 'source' }],
    related: ['inclusion-forcee'],
  },

  btf: {
    intuition: 'Une échéance courte permet d’ajuster la trésorerie, mais rapproche le prochain remboursement.',
    articles: [{ label: 'Le prix du temps dans la dette française', href: '/posts/dette-francaise-prix-du-temps/', kind: 'article' }, {"label": "France, Moody’s et le prix de la dette", "href": "/posts/france-moodys-budget-2027-prix-dette/", "kind": "article"}],
    sources: [{ label: 'Agence France Trésor, nos produits', href: 'https://www.aft.gouv.fr/fr/nos-produits', detail: 'BTF : titres de moins d’un an à l’émission, destinés à la gestion de trésorerie.', kind: 'source' }],
    related: ['risque-de-refinancement', 'prime-de-terme'],
  },
  'risque-de-refinancement': {
    intuition: 'Émettre plus court peut réduire le coût initial, tout en rapprochant la date du prochain besoin de financement.',
    articles: [{ label: 'Dette publique : le prix de la sortie', href: '/posts/dette-etats-06-prix-sortie/', kind: 'article' }, { label: 'Le prix du temps dans la dette française', href: '/posts/dette-francaise-prix-du-temps/', kind: 'article' }],
    sources: [{ label: 'DG Trésor, Trésor-Éco n°297, janvier 2022', href: 'https://www.tresor.economie.gouv.fr/Articles/aed3274b-b5a2-482d-a02d-09d0b9f339d6/files/dc0bde49-9fd8-4e29-bd30-fe069abb603b', detail: 'Sections 2.1 et 2.2 : lissage des remboursements et arbitrage entre coût et risque.', kind: 'source' }, { label: 'OCDE, Global Debt Report 2026', href: 'https://www.oecd.org/en/publications/global-debt-report-2026_e9d80efd-en/full-report/sovereign-borrowing-outlook_4470147b.html', detail: 'Chapitre 1 : maturités d’émission et risque de refinancement.', kind: 'source' }],
    related: ['btf', 'prime-de-terme'],
  },
  'point-de-retrait-privatif': {
    intuition: 'Deux personnes entrent dans le même commerce. Selon leur banque, une seule peut y retirer des billets sans rien acheter.',
    articles: [{ label: 'Retirer des espèces sans voiture', href: '/posts/retrait-especes-quinze-minutes-voiture-chartres-dreux/', kind: 'article' }],
    sources: [{ label: 'Banque de France, accès aux espèces à fin 2025', href: 'https://www.banque-france.fr/fr/publications-et-statistiques/publications/acces-du-public-aux-especes-actualisation-de-letat-des-lieux-fin-2025', detail: 'Note 2 sur les réseaux et les conditions du retrait.', kind: 'source' }],
    related: ['cours-legal', 'euro-numerique'],
  },
  'soutien-public-implicite': {
    intuition: 'Retirer l’hypothèse d’un secours peut faire baisser la note de la banque emprunteuse. Si elle reste dans la même catégorie du barème, le prêteur garde la même exigence de fonds propres.',
    articles: [{ label: 'La BCE et le coût d’un secours public hypothétique', href: '/posts/bce-banques-soutien-public-implicite/', kind: 'article' }],
    sources: [{ label: 'BCE, notations et soutien public implicite', href: 'https://www.bankingsupervision.europa.eu/press/pr/date/2026/html/ssm.pr261214~429efa766a.en.html', detail: 'Régime transitoire et usage des notes dans le calcul des fonds propres.', kind: 'source' }],
    related: ['apr', 'cet1'],
  },
  'action-preferentielle': {
    intuition: 'Chez Strategy, le détenteur de STRC passe avant le porteur de MSTR pour les dividendes. Le taux de STRC peut changer chaque mois.',
    articles: [{ label: 'Strategy et les rachats de STRC', href: '/posts/strategy-bitcoin-rachats-strc/', kind: 'article' }],
    sources: [{ label: 'Strategy, certificat de la série STRC', href: 'https://www.sec.gov/Archives/edgar/data/1050446/000119312526437776/mstr-ex3_2.htm', detail: 'Rang et dividendes de STRC, sections 4 et 5.', kind: 'source' }],
    related: ['dilution-du-capital', 'rachat-d-actions'],
  },
  'participant-autorise': {
    intuition: 'Un particulier vend ses parts en Bourse. Le participant autorisé peut aussi les rassembler et présenter le panier au fonds.',
    articles: [{ label: 'Bitcoin et le choix des porteurs d’IBIT', href: '/posts/bitcoin-postquantique-qui-decide/', kind: 'article' }],
    sources: [{ label: 'iShares Bitcoin Trust ETF, rapport du troisième trimestre 2026', href: 'https://www.sec.gov/Archives/edgar/data/1980994/000143774926035539/ibit20260930_10q.htm', detail: 'Modalités de création et de rachat propres à IBIT.', kind: 'source' }],
    related: ['etf', 'btc'],
  },
  'cryptographie-postquantique': {
    intuition: 'Une primitive standardisée prend place dans un protocole, des équipements compatibles et un parcours de migration.',
    articles: [{ label: 'Dette cryptographique : le coût de la migration des banques', href: '/posts/dette-cryptographique-banques/', detail: 'Signatures, certificats et migration des systèmes de paiement.', kind: 'article' }, { label: 'Bitcoin postquantique et la gouvernance d’IBIT', href: '/posts/bitcoin-postquantique-qui-decide/', kind: 'article' }, { label: 'Bitcoin face au quantique : le prix du changement de clés', href: '/posts/bitcoin-quantique-prix-changement-cles/', kind: 'article' }, { label: 'Menace quantique : Washington doit changer les clés de ses secrets', href: '/posts/secrets-americains-migration-post-quantique/', detail: 'Données conservées, signatures, fournisseurs et migration des systèmes fédéraux.', kind: 'article' }],
    sources: [{ label: 'NIST FIPS 204', href: 'https://csrc.nist.gov/pubs/fips/204/final', kind: 'source' }, { label: 'NIST FIPS 203', href: 'https://csrc.nist.gov/pubs/fips/203/final', kind: 'source' }],
    related: ['poids-de-transaction', 'btc', 'agilite-cryptographique'],
  },
  'agilite-cryptographique': {
    intuition: 'Changer un algorithme peut demander d’adapter aussi le protocole, le logiciel et l’équipement qui l’emploient.',
    articles: [{ label: 'Dette cryptographique : le coût de la migration des banques', href: '/posts/dette-cryptographique-banques/', detail: 'Signatures, certificats et migration des systèmes de paiement.', kind: 'article' }, { label: 'Menace quantique : Washington doit changer les clés de ses secrets', href: '/posts/secrets-americains-migration-post-quantique/', detail: 'Inventaires, versions livrables et dépendances de la migration post-quantique.', kind: 'article' }],
    sources: [{ label: 'NIST CSWP 39upd1, agilité cryptographique', href: 'https://csrc.nist.gov/pubs/cswp/39/upd1/considerations-for-achieving-crypto-agility/final', detail: 'Mise à jour du 29 juin 2026 : définition et adaptation des mécanismes dans les logiciels, matériels, protocoles et infrastructures.', kind: 'source' }],
    related: ['cryptographie-postquantique'],
  },
  'poids-de-transaction': {
    intuition: 'Les données, le poids et le tarif de frais décrivent trois dimensions du coût.',
    articles: [{ label: 'Bitcoin face au quantique : le prix du changement de clés', href: '/posts/bitcoin-quantique-prix-changement-cles/', kind: 'article' }],
    sources: [{ label: 'BIP 141', href: 'https://github.com/bitcoin/bips/blob/927b6de9915c9262615a6399de51b200f81e5aa4/bip-0141.mediawiki', kind: 'source' }],
    related: ['cryptographie-postquantique', 'btc'],
  },
  irrbb: {
    intuition: 'Une couverture du revenu à court terme peut laisser une sensibilité de valeur à plus long terme.',
    articles: [{ label: 'La dette publique rattrape les banques européennes', href: '/posts/banques-europeennes-dette-souveraine-choc-obligataire/', detail: 'Prix des titres, collatéral, financement et scénarios Deutsche Bank.', kind: 'article' }],
    sources: [{ label: 'Comité de Bâle, SRP98', href: 'https://www.bis.org/committees/bcbs/basel-framework/standard/srp/98/inforce/2026-01-01/published/2024-07-16', detail: 'Définition §98.1 ; mesures complémentaires §§98.17-98.22.', kind: 'source' }],
    related: ['eve', 'nii', 'duration', 'cet1'],
  },
  eve: {
    intuition: 'La valeur actualisée suit les flux jusqu’à leur extinction, au-delà du prochain exercice.',
    articles: [{ label: 'La dette publique rattrape les banques européennes', href: '/posts/banques-europeennes-dette-souveraine-choc-obligataire/', detail: 'Lecture de la variation EVE dans le tableau EU IRRBB1.', kind: 'article' }],
    sources: [{ label: 'BRI, cadre standardisé IRRBB', href: 'https://www.bis.org/publications/fsi-summary-irrbb-pillar-2-standardised-framework-executive-summary', detail: 'Valeur actualisée des flux au bilan et hors bilan sous scénarios de taux.', kind: 'source' }],
    related: ['irrbb', 'nii', 'duration', 'cet1'],
  },
  nii: {
    intuition: 'Le revenu dépend de la vitesse à laquelle les actifs et les ressources changent de rémunération.',
    formula: 'NII = produits d’intérêts - charges d’intérêts, sur la même période et le même périmètre',
    articles: [{ label: 'La dette publique rattrape les banques européennes', href: '/posts/banques-europeennes-dette-souveraine-choc-obligataire/', detail: 'Sensibilité à un an publiée par Deutsche Bank, distincte de l’EVE.', kind: 'article' }],
    sources: [{ label: 'Comité de Bâle, SRP98', href: 'https://www.bis.org/committees/bcbs/basel-framework/standard/srp/98/inforce/2026-01-01/published/2024-07-16', detail: 'Revenu net d’intérêts §98.21 et choix d’horizon §98.22.', kind: 'source' }],
    related: ['irrbb', 'eve', 'cet1'],
  },
  "cyclotron": {
    "intuition": "La production du radionucléide constitue une étape de la chaîne du médicament.",
    "articles": [
      {
        "label": "GE HealthCare achète du temps",
        "href": "/posts/ge-healthcare-achete-du-temps/",
        "kind": "article"
      }
    ],
    "sources": [
      {
        "label": "AIEA, Bulletin 55-4, décembre 2014, p. 10-11",
        "href": "https://www.iaea.org/sites/default/files/bull554dec2014.pdf",
        "kind": "source"
      }
    ],
    "related": [
      "tep",
      "demi-vie",
      "cmo"
    ]
  },
  "tep": {
    "intuition": "L’imagerie fonctionnelle dépend du traceur autant que du scanner.",
    "articles": [
      {
        "label": "GE HealthCare achète du temps",
        "href": "/posts/ge-healthcare-achete-du-temps/",
        "kind": "article"
      }
    ],
    "sources": [
      {
        "label": "NIH/NIBIB, Nuclear Medicine",
        "href": "https://www.nibib.nih.gov/science-education/science-topics/nuclear-medicine",
        "kind": "source"
      }
    ],
    "related": [
      "cyclotron",
      "demi-vie",
      "theranostique"
    ]
  },
  "demi-vie": {
    "intuition": "La décroissance continue pendant la préparation et le transport.",
    "articles": [
      {
        "label": "GE HealthCare achète du temps",
        "href": "/posts/ge-healthcare-achete-du-temps/",
        "kind": "article"
      }
    ],
    "sources": [
      {
        "label": "FDA, PIXCLARA, §11.2 et §16, septembre 2026",
        "href": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/218592Orig1s000lbl.pdf",
        "kind": "source"
      }
    ],
    "related": [
      "cyclotron",
      "tep"
    ],
    "formula": "A(t) = A(0) × 2^(−t/T½), avec t et T½ dans la même unité de temps"
  },
  "cmo": {
    "intuition": "Une relation commerciale avec le laboratoire passe aussi par des responsabilités de production.",
    "articles": [
      {
        "label": "GE HealthCare achète du temps",
        "href": "/posts/ge-healthcare-achete-du-temps/",
        "kind": "article"
      },
      {
        "label": "Le prix de la disponibilité des médicaments",
        "href": "/posts/penuries-medicaments-prix-disponibilite/",
        "kind": "article"
      }
    ],
    "sources": [
      {
        "label": "FDA, Contract Manufacturing Arrangements for Drugs, novembre 2016",
        "href": "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/contract-manufacturing-arrangements-drugs-quality-agreements-guidance-industry",
        "kind": "source"
      }
    ],
    "related": [
      "cdmo",
      "cyclotron",
      "principe-actif"
    ]
  },
  "cdmo": {
    "intuition": "Développer un procédé et fabriquer des lots constituent des activités distinctes.",
    "articles": [
      {
        "label": "GE HealthCare achète du temps",
        "href": "/posts/ge-healthcare-achete-du-temps/",
        "kind": "article"
      },
      {
        "label": "Le prix de la disponibilité des médicaments",
        "href": "/posts/penuries-medicaments-prix-disponibilite/",
        "kind": "article"
      }
    ],
    "sources": [
      {
        "label": "GE HealthCare, accord SOFIE, 5 octobre 2026",
        "href": "https://www.gehealthcare.com/en-us/about/newsroom/press-releases/ge-healthcare-to-acquire-sofie-biosciences-establishing-a-final-mile-footprint-for-pet-radiopharmaceutical-supply-in-the-us",
        "kind": "source"
      },
      {
        "label": "FDA, Contract Manufacturing Arrangements for Drugs, novembre 2016",
        "href": "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/contract-manufacturing-arrangements-drugs-quality-agreements-guidance-industry",
        "kind": "source"
      }
    ],
    "related": [
      "cmo",
      "theranostique",
      "principe-actif"
    ]
  },
  "theranostique": {
    "intuition": "Observer une cible et la traiter demandent des produits adaptés.",
    "articles": [
      {
        "label": "GE HealthCare achète du temps",
        "href": "/posts/ge-healthcare-achete-du-temps/",
        "kind": "article"
      }
    ],
    "sources": [
      {
        "label": "NIH/NIBIB, Nuclear Medicine, radiotheranostics",
        "href": "https://www.nibib.nih.gov/science-education/science-topics/nuclear-medicine",
        "kind": "source"
      }
    ],
    "related": [
      "tep",
      "cdmo"
    ]
  },
  "gpu": {
    "intuition": "La capacité à calculer, le montant au bilan et le cash d’une location répondent à des questions différentes.",
    "articles": [
      {
        "label": "GPU à crédit : le prix de la quatrième année",
        "href": "/posts/gpu-credit-prix-quatrieme-annee/",
        "detail": "Contrats, recettes au renouvellement et scénarios pédagogiques de dette.",
        "kind": "article"
      },
      {
        "label": "Le collatéral qui ne peut pas sortir du bâtiment",
        "href": "/posts/gpu-collateral-ce-que-le-preteur-recupere/",
        "kind": "article"
      }
    ],
    "sources": [
      {
        "label": "Nvidia, CUDA Programming Guide",
        "href": "https://docs.nvidia.com/cuda/cuda-programming-guide/01-introduction/programming-model.html",
        "detail": "Modèle d’exécution parallèle et organisation des calculs.",
        "kind": "source"
      },
      {
        "label": "AWS, instances EC2 P4",
        "href": "https://aws.amazon.com/ec2/instance-types/p4/",
        "detail": "Service combinant GPU A100, mémoire, interconnexions et stockage ; les recettes d’un parc exigent un suivi distinct.",
        "kind": "source"
      }
    ],
    "related": [
      "ddtl",
      "dscr",
      "collateral"
    ]
  },
  "ddtl": {
    "intuition": "L’autorisation de tirer des fonds organise le financement ; elle n’établit pas le montant déjà dû ni le cash futur pour le rembourser.",
    "whyNow": "La DDTL 5.5 de CoreWeave, documentée en août 2026, finance des serveurs et infrastructures sous conditions. Elle illustre comment contrats clients, période de tirage et échéances de dette peuvent suivre des calendriers distincts.",
    "articles": [
      {"label": "Les banques européennes derrière la dette de l’IA", "href": "/posts/banques-europeennes-ia-contrats-expositions/", "kind": "article"},
      {
        "label": "Le collatéral qui ne peut pas sortir du bâtiment",
        "href": "/posts/gpu-collateral-ce-que-le-preteur-recupere/",
        "kind": "article"
      },
      {
        "label": "GPU à crédit : le prix de la quatrième année",
        "href": "/posts/gpu-credit-prix-quatrieme-annee/",
        "detail": "Contrats, recettes au renouvellement et scénarios pédagogiques de dette.",
        "kind": "article"
      }
    ],
    "sources": [
      {
        "label": "CoreWeave / SEC, 8-K du 7 août 2026",
        "href": "https://www.sec.gov/Archives/edgar/data/1769628/000176962826000357/crwv-20260807.htm",
        "detail": "Disponibilité des tirages et maturité de la DDTL 5.5 ; engagement distinct de l’encours tiré.",
        "kind": "source"
      },
      {
        "label": "CoreWeave / SEC, contrat DDTL 5.5",
        "href": "https://www.sec.gov/Archives/edgar/data/1769628/000176962826000357/ex101creditagreement.htm",
        "detail": "Conditions de tirage, amortissement, remboursement anticipé et sûretés ; certaines annexes sont expurgées.",
        "kind": "source"
      }
    ],
    "related": [
      "dscr",
      "take-or-pay",
      "collateral",
      "gpu"
    ]
  },
  "national-trust-bank": {
    "intuition": "La charte fixe un périmètre d’activités ; les droits du client dépendent aussi du produit, du contrat et des protections applicables.",
    "whyNow": "La règle OCC entrée en vigueur le 1er avril 2026 rapproche le texte réglementaire des opérations d’une trust company. Elle laisse l’examen des activités et de leurs bases légales aux décisions individuelles. La décision Protego du 13 février 2026 est une autorisation préliminaire conditionnelle ; elle impose notamment au moins 15 millions de dollars de capital Tier 1.",
    "articles": [
      {
        "label": "Les Émirats quittent-ils les affaires de la famille Trump ?",
        "href": "/posts/trump-emirats-world-liberty/",
        "kind": "article"
      },
      {
        "label": "Crypto et l’enjeu du mot banque",
        "href": "/posts/crypto-banques-occ-icba-agrements-trust-depots/",
        "kind": "article"
      }
    ],
    "guides": [
      {
        "label": "Lire la solidité d’une banque",
        "href": "/guides/lire-la-solidite-d-une-banque/",
        "detail": "Distinguer capital, liquidité et nature des dépôts.",
        "kind": "guide"
      }
    ],
    "sources": [
      {
        "label": "OCC, règle finale sur les national trust banks",
        "href": "https://www.occ.gov/news-issuances/federal-register/2026/91fr9977.pdf",
        "detail": "91 FR 9977 : opérations de trust company, activités connexes et examen des autorisations.",
        "kind": "source"
      },
      {
        "label": "OCC, décision Protego CD1366",
        "href": "https://www.occ.gov/topics/charters-and-licensing/interpretations-and-decisions/2026/cd1366.pdf",
        "detail": "Autorisation préliminaire conditionnelle, pages 1 et 8 : ouverture et conditions de capital/liquidité.",
        "kind": "source"
      },
      {
        "label": "FDIC, Your Insured Deposits",
        "href": "https://www.fdic.gov/resources/deposit-insurance/brochures/insured-deposits",
        "detail": "Dépôts éligibles, catégories de détention et exclusion des cryptoactifs.",
        "kind": "source"
      },
      {
        "label": "Fed, proposition de payment account du 20 mai 2026",
        "href": "https://www.federalreserve.gov/newsevents/pressreleases/other20260520a.htm",
        "detail": "L’admissibilité et l’approbation d’un compte sont des questions distinctes de la charte.",
        "kind": "source"
      }
    ],
    "related": [
      "aua",
      "genius",
      "ppsi",
      "cet1"
    ]
  },
  "aua": {
    "intuition": "La taille des actifs confiés à un établissement renseigne sur ses services aux clients ; elle ne donne pas le montant de son capital disponible pour absorber une perte.",
    "formula": "Périmètre OCC au 30 septembre 2025 : 6 800 Md$ d’actifs administrés = 5 200 Md$ de comptes fiduciaires + 1 600 Md$ de conservation et safekeeping ; chiffres arrondis.",
    "whyNow": "Dans la décision Paxos, ce total concerne les national trust banks non assurées supervisées par l’OCC et l’ensemble des actifs de ce périmètre. Il ne représente ni des dépôts ni un total d’actifs crypto.",
    "articles": [
      {
        "label": "Crypto et l’enjeu du mot banque",
        "href": "/posts/crypto-banques-occ-icba-agrements-trust-depots/",
        "kind": "article"
      }
    ],
    "guides": [
      {
        "label": "Lire la solidité d’une banque",
        "href": "/guides/lire-la-solidite-d-une-banque/",
        "detail": "Distinguer les actifs des clients et les ressources propres de la banque.",
        "kind": "guide"
      }
    ],
    "sources": [
      {
        "label": "OCC, autorisation Paxos CA1358",
        "href": "https://www.occ.gov/topics/charters-and-licensing/interpretations-and-actions/2026/ca1358.pdf",
        "detail": "Lettre du 12 décembre 2025, page 3, note 7 : périmètre et date de l’AUA.",
        "kind": "source"
      }
    ],
    "related": [
      "national-trust-bank",
      "cet1"
    ]
  },
  rsu: {
    intuition: 'Une rémunération promise en actions et les titres effectivement détenus correspondent à des étapes différentes.',
    articles: [{ label: 'Trump Jr., drones et politique industrielle', href: '/posts/trump-jr-drones-unusual-machines-draganfly-politique-industrielle/', kind: 'article' }],
    sources: [{ label: 'SEC, glossary: Restricted Stock', href: 'https://www.sec.gov/resources-small-businesses/glossary', kind: 'source' }],
    related: ['warrant', 'remuneration-en-actions'],
  },
  warrant: {
    intuition: 'Le bon donne accès à une action selon ses conditions ; son enregistrement ne constate pas son exercice.',
    articles: [{ label: 'OpenAI se rembourse sur les factures de Cerebras', href: '/posts/openai-cerebras-remboursement-pret-factures/', kind: 'article' }, {"label": "XWELL, Dominari et les financements sanitaires", "href": "/posts/xwell-argent-contrats-publics/", "detail": "Bons de placement et frais de financement en trésorerie.", "kind": "article"}, { label: 'Trump Jr., drones et politique industrielle', href: '/posts/trump-jr-drones-unusual-machines-draganfly-politique-industrielle/', kind: 'article' }],
    sources: [{ label: 'Cerebras, bon de souscription accordé à OpenAI', href: 'https://www.sec.gov/Archives/edgar/data/2021728/000162828026025762/exhibit1013-sx1.htm', kind: 'source' }, {"label": "XWELL / SEC, conditions du placement", "href": "https://www.sec.gov/Archives/edgar/data/1410428/000110465926019431/tm267239d1_8k.htm", "detail": "Conditions contractuelles et intérêts financiers.", "kind": "source"}, { label: 'Unusual Machines / SEC, prospectus du 5 décembre 2024', href: 'https://www.sec.gov/Archives/edgar/data/1956955/000168316824008527/umac_s1a1.htm', detail: 'Modalités des warrants et distinction entre titres enregistrés et opérations effectivement réalisées.', kind: 'source' }],
    related: ['rsu', 'remuneration-en-actions'],
  },
  collateral: {
    intuition: 'La valeur d’un actif détenu et la capacité de financement qu’il procure sont deux mesures distinctes.',
    formula: 'couverture simplifiée = somme, pour chaque actif admissible, de sa valeur × (1 - sa décote exprimée en fraction), hors corrections supplémentaires',
    articles: [{ label: 'Dette publique : la chaîne des garanties', href: '/posts/dette-etats-04-chaine-garanties/', kind: 'article' }, { label: 'BCE : garanties bancaires et crédit en novembre 2026', href: '/posts/bce-garanties-banques-credit-novembre-2026/', kind: 'article' }, {"label": "GPU à crédit : le prix de la quatrième année", "href": "/posts/gpu-credit-prix-quatrieme-annee/", "detail": "Contrats, recettes au renouvellement et scénarios pédagogiques de dette.", "kind": "article"}, { label: 'Nebius : un crédit de 364 jours dans la course aux GPU', href: '/posts/nebius-citi-credit-364-jours-gpu/', detail: 'Périmètres distincts des sûretés et limites du rang connu entre créanciers.', kind: 'article' }, {"label": "GM, VAC et le financement de l’usine de Sumter", "href": "/posts/aimants-terres-rares-gm-vac-usine-contrat/", "kind": "article"}],
    sources: [
      { label: 'ESMA, SFTR article 15', href: 'https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/sftr/article-15-reuse-financial-instruments', detail: 'Distinction entre nantissement et transfert de propriété, conditions de réutilisation.', kind: 'source' },
      { label: 'BCE, What is collateral?', href: 'https://www.ecb.europa.eu/ecb-and-you/explainers/tell-me/html/collateral.en.html', detail: 'Actif remis en garantie et réalisation en cas de défaut.', kind: 'source' },
      { label: 'BCE, What are haircuts?', href: 'https://www.ecb.europa.eu/ecb-and-you/explainers/tell-me-more/html/haircuts.en.html', detail: 'Valeur retenue après décote et couverture du financement.', kind: 'source' },
    ],
    related: ['decote-de-garantie', 'ecaf', 'repo', 'abs', 'ddtl', "financement-sans-recours"],
  },
  'decote-de-garantie': {
    intuition: 'La décote laisse au prêteur un coussin pour réaliser la garantie après un défaut.',
    formula: 'valeur après décote = valeur avant décote × (1 - h), avec h exprimé en fraction ; hors autres abattements',
    articles: [{ label: 'BCE : garanties bancaires et crédit en novembre 2026', href: '/posts/bce-garanties-banques-credit-novembre-2026/', kind: 'article' }],
    sources: [
      { label: 'BCE, What are haircuts?', href: 'https://www.ecb.europa.eu/ecb-and-you/explainers/tell-me-more/html/haircuts.en.html', detail: 'Définition, calcul et protection du prêteur.', kind: 'source' },
      { label: 'Orientation ECB/2026/27', href: 'https://www.ecb.europa.eu/pub/pdf/legal/ecb.leg_gui_2026_27.en.pdf', detail: 'Article 1 et annexe : barèmes à appliquer à partir du 30 novembre 2026. Des corrections supplémentaires peuvent s’ajouter.', kind: 'source' },
    ],
    related: ['collateral', 'ecaf', 'repo', 'abs'],
  },
  ecaf: {
    intuition: 'Une note sert à apprécier le risque de crédit ; l’admissibilité et la valeur en garantie demandent encore d’autres vérifications.',
    articles: [{ label: 'BCE : garanties bancaires et crédit en novembre 2026', href: '/posts/bce-garanties-banques-credit-novembre-2026/', kind: 'article' }],
    sources: [{ label: 'BCE, Eurosystem credit assessment framework', href: 'https://www.ecb.europa.eu/mopo/coll/risk/ecaf/html/index.en.html', detail: 'Sources acceptées, échelle harmonisée de qualité et conditions particulières aux ABS.', kind: 'source' }],
    related: ['collateral', 'decote-de-garantie', 'repo', 'abs'],
  },
  abs: {
    intuition: 'Financer un panier de créances et céder son risque sont deux opérations à examiner séparément.',
    articles: [
      { label: 'BCE : garanties bancaires et crédit en novembre 2026', href: '/posts/bce-garanties-banques-credit-novembre-2026/', kind: 'article' },
      { label: 'L’argent de l’assureur, les affaires du groupe', href: '/posts/assureurs-placements-apparentes-apollo-brookfield-kkr/', kind: 'article' },
    ],
    sources: [
      { label: 'BCE, Tracing European structured finance counterparty networks', href: 'https://www.ecb.europa.eu/pub/pdf/scpops/ecb.op199.en.pdf#page=8', detail: 'Occasional Paper 199, encadré 1, p. 7 : flux, tranches et créances immobilières ou autres.', kind: 'source' },
      { label: 'Supervision BCE, Securitisations: meeting significant risk transfer criteria', href: 'https://www.bankingsupervision.europa.eu/press/supervisory-newsletters/newsletter/2022/html/ssm.nl220518_4.en.html', detail: 'Tranches conservées, risque restant et conditions de transfert significatif du risque.', kind: 'source' },
      { label: 'Orientation ECB/2026/27', href: 'https://www.ecb.europa.eu/pub/pdf/legal/ecb.leg_gui_2026_27.en.pdf', detail: 'Article 1, point 3 : ABS retenus et durée moyenne de la tranche senior ; tableaux 2a et 3b.', kind: 'source' },
    ],
    related: ['collateral', 'decote-de-garantie', 'ecaf', 'repo'],
  },
  ebitda: {
  "intuition": "Examiner les ajustements avant de rapporter la dette au résultat.",
  "formula": "EBITDA = résultat net + intérêts + impôts + dépréciations et amortissements",
  "articles": [
    {"label": "CMA CGM : du navire à l’entrepôt", "href": "/posts/cma-cgm-maritime-logistique-marges/", "kind": "article"},
    {
      "label": "Paramount–Warner : capitaux, dette et contrôle éditorial",
      "href": "/posts/paramount-warner-ellison-trump-fcc-medias/",
      "kind": "article"
    }
  ],
  "sources": [
    {
      "label": "SEC, Non-GAAP Financial Measures, §103",
      "href": "https://www.sec.gov/rules-regulations/staff-guidance/corporation-finance-interpretations/non-gaap-financial-measures",
      "kind": "source"
    }
  ],
  "related": [
    "lbo"
  ]
},
  pue: {
  "intuition": "Comparer les auxiliaires à une charge informatique identique.",
  "formula": "PUE = énergie totale du site / énergie IT",
  "whyNow": "Séparer le coût des infrastructures du travail de calcul réellement effectué.",
  "articles": [
    {
      "label": "Bull à Angers : les puces, l’usine et le cash",
      "href": "/posts/bull-usine-angers-supercalculateurs/",
      "kind": "article"
    }
  ],
  "datasets": [
    {
      "label": "Modèle énergétique fictif à charge IT constante",
      "href": "/data/bull-angers-energy-model.csv",
      "kind": "dataset"
    }
  ],
  "sources": [
    {
      "label": "DOE/FEMP : définition annuelle du PUE",
      "href": "https://www.energy.gov/cmei/femp/cooling-water-efficiency-opportunities-federal-data-centers",
      "kind": "source"
    }
  ],
  "related": [
    "gpu",
    "bfr"
  ]
},
"pib": {
  "intuition": "Distinguer la dépense locale de la fabrication étrangère.",
  "formula": "PIB = C + I + G + X − M",
  "whyNow": "Lire les importations en distinguant dépenses, production et financement.",
  "articles": [
    {
      "label": "Déficit américain : suivre les importations jusqu’à l’usine",
      "href": "/posts/deficit-commercial-americain-importations-aout-2026/",
      "kind": "article"
    }
  ],
  "sources": [
    {
      "label": "BEA : NIPA, chapitre 8",
      "href": "https://www.bea.gov/resources/methodologies/nipa-handbook/pdf/chapter-08.pdf",
      "kind": "source"
    }
  ],
  "related": [
    "compte-courant",
    "van"
  ]
},"compte-courant": {
  "intuition": "Relier les échanges au financement extérieur en gardant les périmètres distincts.",
  "formula": "Compte courant = épargne nationale − investissement",
  "whyNow": "Lire les importations en distinguant dépenses, production et financement.",
  "articles": [
    {
      "label": "Déficit américain : suivre les importations jusqu’à l’usine",
      "href": "/posts/deficit-commercial-americain-importations-aout-2026/",
      "kind": "article"
    }
  ],
  "sources": [
    {
      "label": "FMI : Current Account Deficits",
      "href": "https://www.imf.org/en/publications/fandd/issues/series/back-to-basics/current-account-deficits",
      "kind": "source"
    }
  ],
  "related": [
    "pib",
    "van"
  ]
},"van": {
  "intuition": "Séparer la valeur des achats des revenus qu’ils doivent générer.",
  "formula": "VAN = Σ flux_t / (1 + r)^t − mise initiale",
  "whyNow": "Lire les importations en distinguant dépenses, production et financement.",
  "articles": [
    {
      "label": "Déficit américain : suivre les importations jusqu’à l’usine",
      "href": "/posts/deficit-commercial-americain-importations-aout-2026/",
      "kind": "article"
    }
  ],
  "sources": [
    {
      "label": "OpenStax / Rice University : méthode de la VAN",
      "href": "https://openstax.org/books/principles-finance-2e/pages/16-2-net-present-value-npv-method",
      "kind": "source"
    }
  ],
  "related": [
    "pib",
    "compte-courant"
  ],
  "datasets": [
    {
      "label": "Modèle fictif de rentabilité",
      "href": "/data/us-trade-project-model.csv",
      "kind": "dataset"
    }
  ]
},
  "defi": {
  "intuition": "Suivre séparément l’interface, les fonds et les pouvoirs sur les contrats.",
  "whyNow": "L’examen des interfaces DeFi demande de distinguer les frais, la liquidité et le contrôle des règles.",
  "articles": [
    {
      "label": "Qui tient la porte d’entrée de la DeFi ?",
      "href": "/posts/defi-intermediaires-acces-mica/",
      "kind": "article"
    }
  ],
  "sources": [
    {
      "label": "ESMA : service d’accès à la DeFi, proposition du 30 septembre 2026",
      "href": "https://www.esma.europa.eu/sites/default/files/2026-09/ESMA75-113276571-1721_Response_to_the_EC_consultation_MiCA_regulation_review.pdf",
      "kind": "source"
    },
    {
      "label": "Ethereum : smart contracts",
      "href": "https://ethereum.org/developers/docs/smart-contracts/",
      "kind": "source"
    }
  ],
  "related": [
    "mica",
    "smart-contract",
    "facteur-de-sante"
  ]
},
  "facteur-de-sante": {
  "intuition": "Une baisse de garantie peut déclencher une liquidation même si l’interface reste accessible.",
  "whyNow": "L’examen des interfaces DeFi demande de distinguer les frais, la liquidité et le contrôle des règles.",
  "articles": [
    {
      "label": "Qui tient la porte d’entrée de la DeFi ?",
      "href": "/posts/defi-intermediaires-acces-mica/",
      "kind": "article"
    },
    {"label": "Tokenisation : qui finance le dimanche ?", "href": "/posts/tokenisation-qui-finance-weekend/", "kind": "article"}
  ],
  "sources": [
    {
      "label": "Aave : Health Factor & Liquidations",
      "href": "https://aave.com/help/borrowing/liquidations",
      "kind": "source"
    }
  ],
  "related": [
    "defi",
    "smart-contract",
    "timelock",
    "oracle-de-prix"
  ],
  "formula": "HF = valeur des garanties pondérée par les seuils de liquidation / valeur de la dette."
},
  "timelock": {
  "intuition": "Un délai rend un changement observable avant son exécution, selon les droits réellement configurés.",
  "whyNow": "L’examen des interfaces DeFi demande de distinguer les frais, la liquidité et le contrôle des règles.",
  "articles": [
    {
      "label": "Qui tient la porte d’entrée de la DeFi ?",
      "href": "/posts/defi-intermediaires-acces-mica/",
      "kind": "article"
    }
  ],
  "sources": [
    {
      "label": "OpenZeppelin : access control et opérations différées",
      "href": "https://docs.openzeppelin.com/contracts/5.x/access-control",
      "kind": "source"
    }
  ],
  "related": [
    "defi",
    "smart-contract"
  ]
},
  dma: {
  "intuition": "Ouvrir un marché numérique demande de préciser qui peut accéder aux données, pour quels usages, à quel prix et avec quelles protections.",
  "whyNow": "Le partage de données de Google Search associe des conditions d’entrée, des coûts communs et des contrôles de protection des personnes.",
  "articles": [
    {
      "label": "Google : combien vaut l’accès à nos recherches ?",
      "href": "/posts/google-donnees-recherche-prix-acces-vie-privee/",
      "kind": "article"
    }
  ],
  "sources": [
    {
      "label": "Digital Markets Act : article 6(11)",
      "href": "https://eur-lex.europa.eu/eli/reg/2022/1925/oj",
      "kind": "source"
    },
    {
      "label": "Commission : décision Google Search du 16 juillet 2026",
      "href": "https://ec.europa.eu/competition/digital_markets_act/cases/202637/DMA_100209_2799.pdf",
      "kind": "source"
    },
    {
      "label": "Commission : conditions de partage des données",
      "href": "https://digital-markets-act.ec.europa.eu/businesses-portal/data-access/alphabet-specification-proceedings-sharing-google-search-data_en",
      "kind": "source"
    }
  ],
  "related": [
    "pseudonymisation",
    "segment-d-audience"
  ]
},
  "cop": {
    "formula": "COP = chaleur utile / électricité consommée, dans la même unité.",
    "articles": [
        {
            "label": "L’usine, sa chaudière et la sixième année",
            "href": "/posts/chaleur-industrielle-if26-prime-carbone-sixieme-annee/",
            "kind": "article"
        }
    ],
    "sources": [
        {
            "label": "AIE : chaleur industrielle",
            "href": "https://www.iea.org/commentaries/can-low-temperature-heat-in-factories-be-electrified-competitively",
            "kind": "source"
        }
    ],
    "related": [
        "pay-as-bid"
    ]
},
  "pay-as-bid": {
    "formula": "IF26 : prix de classement avec bonus = prix offert × 0,75 ; paiement = prix offert.",
    "articles": [
        {
            "label": "L’usine, sa chaudière et la sixième année",
            "href": "/posts/chaleur-industrielle-if26-prime-carbone-sixieme-annee/",
            "kind": "article"
        }
    ],
    "sources": [
        {
            "label": "Commission : conditions IF26, §§1.10 et 3.3",
            "href": "https://climate.ec.europa.eu/document/download/00753a0b-1de3-4e9c-aa47-799d811bede9_en?filename=if26_heat_auction_tc_en.pdf",
            "kind": "source"
        }
    ],
    "related": [
        "cop"
    ]
},
  "dora": {
    "intuition": "Un fournisseur commun peut transmettre une perturbation à plusieurs établissements. DORA associe la gestion des risques de chaque entité à une surveillance des prestataires critiques.",
    "articles": [
        {
            "label": "Le logiciel libre, infrastructure invisible de la finance",
            "href": "/posts/finance-logiciel-libre-maintenance-risque-systemique/",
            "detail": "Les bibliothèques ouvertes utilisées pour des fonctions critiques et le partage des correctifs.",
            "kind": "article"
        },
        {
            "label": "Les fournisseurs invisibles du risque bancaire européen",
            "href": "/posts/les-fournisseurs-invisibles-du-risque-bancaire-europeen/",
            "kind": "article"
        },
        {
            "label": "Google Cloud : la panne londonienne et les services bancaires",
            "href": "/posts/google-cloud-banques-automates-londres/",
            "detail": "Distinguer la surveillance européenne du régime britannique des tiers critiques.",
            "kind": "article"
        }
    ],
    "sources": [
        {
            "label": "EBA : application de DORA et registres",
            "href": "https://www.eba.europa.eu/activities/direct-supervision-and-oversight/digital-operational-resilience-act/preparation-dora-application",
            "kind": "source"
        },
        {
            "label": "EBA : surveillance sous DORA",
            "href": "https://www.eba.europa.eu/activities/direct-supervision-and-oversight/digital-operational-resilience-act/dora-oversight",
            "kind": "source"
        }
    ],
    "related": [
        "ctpp"
    ]
},
  "ctpp": {
    "intuition": "La criticité concerne le rôle d’un fournisseur dans le secteur financier européen et la difficulté à remplacer les services qu’il apporte.",
    "articles": [
        {
            "label": "Les fournisseurs invisibles du risque bancaire européen",
            "href": "/posts/les-fournisseurs-invisibles-du-risque-bancaire-europeen/",
            "kind": "article"
        },
        {
            "label": "Google Cloud : la panne londonienne et les services bancaires",
            "href": "/posts/google-cloud-banques-automates-londres/",
            "detail": "Une désignation critique ne tranche pas la conformité lors d’un incident.",
            "kind": "article"
        }
    ],
    "sources": [
        {
            "label": "Autorités européennes : désignation, 18 novembre 2025",
            "href": "https://www.eba.europa.eu/publications-and-media/press-releases/european-supervisory-authorities-designate-critical-ict-third-party-providers-under-digital",
            "kind": "source"
        },
        {
            "label": "EBA : surveillance sous DORA",
            "href": "https://www.eba.europa.eu/activities/direct-supervision-and-oversight/digital-operational-resilience-act/dora-oversight",
            "kind": "source"
        }
    ],
    "related": [
        "dora"
    ]
},
  "bonification-d-interet": {
    "intuition": "Le prêteur reçoit les intérêts contractuels, partagés entre le ménage et le budget selon les conditions du dispositif.",
    "formula": "aide mensuelle illustrative = capital éligible à l’ouverture × taux annuel de bonification / 12",
    "articles": [
        {
            "label": "Pékin prend sa part de la mensualité",
            "href": "/posts/chine-credit-immobilier-bonification-mensualites/",
            "kind": "article"
        }
    ],
    "sources": [
        {
            "label": "MOF, PBOC et NFRA : notification du 29 septembre 2026",
            "href": "https://www.pbc.gov.cn/goutongjiaoliu/113456/113469/2026092917051440583/index.html",
            "kind": "source"
        }
    ],
    "related": [
        "psl",
        "ltv"
    ]
},
  "psl": {
    "intuition": "La banque centrale finance des banques publiques spécialisées ; le crédit final dépend ensuite des opérations et des domaines éligibles.",
    "articles": [
        {
            "label": "Pékin prend sa part de la mensualité",
            "href": "/posts/chine-credit-immobilier-bonification-mensualites/",
            "kind": "article"
        }
    ],
    "sources": [
        {
            "label": "PBOC : outils monétaires du 29 septembre 2026",
            "href": "https://www.pbc.gov.cn/goutongjiaoliu/113456/113469/2026092917474922559/index.html",
            "kind": "source"
        }
    ],
    "related": [
        "bonification-d-interet",
        "collateral"
    ]
},
  'repricing-obligataire': {
    intuition: 'Les paiements du titre peuvent rester fixes tandis que son prix change ; la prochaine émission rencontre les nouveaux rendements.',
    whyNow: 'Les rendements longs relient les anticipations monétaires aux calendriers de refinancement et aux valorisations.',
    articles: [{ label: 'Le monde redécouvre le prix de l’argent', href: '/posts/le-monde-redecouvre-le-prix-de-l-argent/', kind: 'article' }],
    sources: [
      { label: 'BCE, courbes et actualisation', href: 'https://www.ecb.europa.eu/stats/financial_markets_and_interest_rates/euro_area_yield_curves/html/index.en.html', detail: 'Prix, flux futurs, taux spot et rendements au pair.', kind: 'source' },
      { label: 'Federal Reserve, modèle Kim–Wright', href: 'https://www.federalreserve.gov/data/three-factor-nominal-term-structure-model.htm', detail: 'Taux courts attendus, prime de terme et limites des estimations.', kind: 'source' },
    ],
    related: ['duration', 'prime-de-terme', 'courbe-des-taux'],
  },
  ofz: {
    intuition: 'Le Trésor reçoit des roubles à l’émission ; les conditions du titre déterminent les paiements à venir.',
    whyNow: 'Le financement domestique relie les choix budgétaires russes aux portefeuilles bancaires et aux variations de taux.',
    articles: [
      { label: 'Le prix de la dette de guerre russe', href: '/posts/russie-dette-de-guerre-financement-credit/', kind: 'article' },
      { label: 'Budget russe 2027 : défense, dette et banques', href: '/posts/budget-russe-2027-defense-dette-banques-credit/', kind: 'article' },
    ],
    sources: [
      { label: 'Banque de Russie : obligations OFZ', href: 'https://www.cbr.ru/eng/press/event/?id=28292', detail: 'Terminologie des obligations fédérales, 6 février 2026.', kind: 'source' },
      { label: 'Banque de Russie : opérations de repo', href: 'https://www.cbr.ru/eng/oper_br/t_odm/repo_operations/', detail: 'Liquidité, titres éligibles et décotes.', kind: 'source' },
      { label: 'BOFIT : adjudication à taux variable', href: 'https://www.bofit.fi/en/monitoring/weekly/2026/vw202639_1/', detail: 'Financement domestique observé début septembre 2026.', kind: 'source' },
    ],
    related: ['repo', 'duration'],
  },
  rpo: {
    "intuition": "Le contrat engage une prestation future ; l’encaissement et la reconnaissance du revenu suivent leur propre calendrier.",
    "articles": [{"label": "Oracle : avances clients et calendrier du financement", "href": "/posts/oracle-qui-finance-le-chantier-des-225-milliards/", "detail": "Avances encaissées, investissements et échéances contractuelles jusqu’en 2030.", "kind": "article"},
      {
        "label": "Quand le crédit commence à trier l’IA",
        "href": "/posts/quand-le-credit-commence-a-trier-l-ia/",
        "kind": "article"
      },
      {
        "label": "Nebius : un crédit de 364 jours dans la course aux GPU",
        "href": "/posts/nebius-citi-credit-364-jours-gpu/",
        "detail": "Obligations de prestation, avances clients et calendrier de reconnaissance du revenu.",
        "kind": "article"
      }
    ],
    "sources": [
      {
        "label": "Oracle, SEC, Form 10-Q au 31 août 2026, note 1",
        "href": "https://www.sec.gov/Archives/edgar/data/1341439/000119312526389274/orcl-20260831.htm",
        "kind": "source"
      }
    ]
  },
"offtake": {
  "articles": [
    {
      "label": "Google et McKinsey : le carbone des pâturages",
      "href": "/posts/google-mckinsey-carbone-paturages/",
      "kind": "article"
    }, {"label": "GM, VAC et le financement de l’usine de Sumter", "href": "/posts/aimants-terres-rares-gm-vac-usine-contrat/", "kind": "article"}, { label: "Nvidia : les conditions du financement et le prêt Aolani", href: "/posts/nvidia-financement-garanties-pret-aolani/", kind: 'article' }],
  "sources": [
    {
      "label": "Symbiosis / CrossBoundary, Carbon Offtake Guide",
      "href": "https://crossboundary.com/carbon-offtake-guide/",
      "kind": "source"
    }, {"label": "Energy Fuels / SEC, contrat industriel et capacité réservée", "href": "https://www.sec.gov/Archives/edgar/data/1385849/000106299326005306/form8k.htm", "kind": "source"}],
  "related": [
    "credit-carbone",
    "additionnalite",
    "silvopastoralisme",
    "permanence-du-carbone", "financement-sans-recours"]
},
"silvopastoralisme": {
  "articles": [
    {
      "label": "Google et McKinsey : le carbone des pâturages",
      "href": "/posts/google-mckinsey-carbone-paturages/",
      "kind": "article"
    }
  ],
  "sources": [
    {
      "label": "Google, Working Trees and silvopasture",
      "href": "https://blog.google/company-news/outreach-and-initiatives/sustainability/brazil-silvopasture/",
      "kind": "source"
    }
  ],
  "related": [
    "credit-carbone",
    "additionnalite",
    "offtake",
    "permanence-du-carbone"
  ]
},
"permanence-du-carbone": {
  "articles": [
    {
      "label": "Google et McKinsey : le carbone des pâturages",
      "href": "/posts/google-mckinsey-carbone-paturages/",
      "kind": "article"
    }
  ],
  "sources": [
    {
      "label": "ICVCM, Core Carbon Principles",
      "href": "https://icvcm.org/core-carbon-principles/",
      "kind": "source"
    }
  ],
  "related": [
    "credit-carbone",
    "additionnalite",
    "offtake",
    "silvopastoralisme"
  ]
},
"credit-carbone": {
  "intuition": "Le registre décrit une unité ; le projet et sa méthode déterminent le bénéfice climatique.",
  "articles": [
    {
      "label": "Crédits carbone : le produit derrière le zéro",
      "href": "/posts/neutralite-carbone-credits-produit-promesse/",
      "kind": "article"
    },
    {
      "label": "Google et McKinsey : le carbone des pâturages",
      "href": "/posts/google-mckinsey-carbone-paturages/",
      "kind": "article"
    }
  ],
  "sources": [
    {
      "label": "Verra : Verified Carbon Units",
      "href": "https://verra.org/programs/verified-carbon-standard/verified-carbon-units-vcus/",
      "kind": "source"
    },
    {
      "label": "ICVCM : Core Carbon Principles",
      "href": "https://icvcm.org/core-carbon-principles/",
      "kind": "source"
    }
  ],
  "related": [
    "additionnalite"
  ]
},
"additionnalite": {
  "intuition": "Une intervention peut être utile tout en ayant eu lieu sans les recettes carbone.",
  "articles": [
    {
      "label": "Crédits carbone : le produit derrière le zéro",
      "href": "/posts/neutralite-carbone-credits-produit-promesse/",
      "kind": "article"
    },
    {
      "label": "Google et McKinsey : le carbone des pâturages",
      "href": "/posts/google-mckinsey-carbone-paturages/",
      "kind": "article"
    }
  ],
  "sources": [
    {
      "label": "ICVCM : Core Carbon Principles",
      "href": "https://icvcm.org/core-carbon-principles/",
      "kind": "source"
    }
  ],
  "related": [
    "credit-carbone"
  ]
},
  tpi: {"intuition": "Un soutien monétaire potentiel dépend de critères économiques et budgétaires ainsi que de la décision du Conseil des gouverneurs.", "articles": [{"label": "Dette publique : le dernier acheteur", "href": "/posts/dette-etats-07-dernier-acheteur/", "kind": "article"}, {"label": "LFI, RN : dette, fiscalité et risques de marché", "href": "/posts/lfi-rn-risque-politique-marches-dette-fiscalite/", "kind": "article"}], "sources": [{"label": "BCE, Transmission Protection Instrument, 21 juillet 2022", "href": "https://www.ecb.europa.eu/press/pr/date/2022/html/ecb.pr220721~973e6e7273.en.html", "kind": "source"}]},
  streamshare: {"articles": [{"label": "Musique IA : qui touche l’argent des fausses écoutes ?", "href": "/posts/musique-ia-fausses-ecoutes-revenus-streaming/", "kind": "article"}], "sources": [{"label": "Spotify, Understanding Spotify royalties", "href": "https://support.spotify.com/de-en/artists/article/understanding-spotify-royalties/", "kind": "source"}]},
  'rachat-accelere-d-actions': {
    articles: [{ label: 'Achats de centres de détention et rachats d’actions', href: '/posts/trump-ice-achats-centres-detention/', kind: 'article' }],
    sources: [
      { label: 'CoreCivic, formulaire 8-K du 10 août 2026', href: 'https://www.sec.gov/Archives/edgar/data/1070985/000119312526341335/d118761d8k.htm', detail: 'Versement initial, première livraison de titres et méthode de fixation du prix de rachat.', kind: 'source' },
      { label: 'CoreCivic, formulaire 10-Q déposé le 5 novembre 2026', href: 'https://www.sec.gov/Archives/edgar/data/1070985/000119312526449151/cxw-20260930.htm', detail: 'Paiement et livraison initiale confirmés, modalités de règlement final.', kind: 'source' },
    ],
    related: ['rachat-d-actions'],
  },
  "rachat-d-actions": {"articles":[{"label": "Chine : crédit et rachats d’actions", "href": "/posts/chine-credit-1-pourcent-rachats-actions/", "kind": "article"},{"label":"Rachats d’actions et dilution","href":"/posts/rachats-actions-anti-dilution-microsoft-airbus/","kind":"article"},{"label":"Barclays : les preuves attendues derrière les suppressions de postes","href":"/posts/barclays-ia-preuves-suppressions-postes/","kind":"article"}],"sources":[{"label":"Microsoft / SEC, note 15, capitaux propres","href":"https://www.sec.gov/Archives/edgar/data/789019/000119312526323660/R25.htm","kind":"source"}],"related":["actions-propres","remuneration-en-actions"]},
  "actions-propres": {"articles":[{"label": "Chine : crédit et rachats d’actions", "href": "/posts/chine-credit-1-pourcent-rachats-actions/", "kind": "article"},{"label":"Rachats d’actions et dilution","href":"/posts/rachats-actions-anti-dilution-microsoft-airbus/","kind":"article"},{"label":"Barclays : les preuves attendues derrière les suppressions de postes","href":"/posts/barclays-ia-preuves-suppressions-postes/","kind":"article"}],"sources":[{"label":"AASB 132 / IAS 32, paragraphes 33 et AG36","href":"https://standards.aasb.gov.au/aasb-132-dec-2021","kind":"source"},{"label":"Microsoft / SEC, note 2, bénéfice par action","href":"https://www.sec.gov/Archives/edgar/data/789019/000119312526323660/R12.htm","kind":"source"}],"related":["rachat-d-actions","remuneration-en-actions"]},
  "remuneration-en-actions": {"articles":[{"label":"XWELL, Dominari et les financements sanitaires","href":"/posts/xwell-argent-contrats-publics/","detail":"Accélération des droits et rachat de titres attribués aux dirigeants.","kind":"article"},{"label":"Rachats d’actions et dilution","href":"/posts/rachats-actions-anti-dilution-microsoft-airbus/","kind":"article"}],"sources":[{"label":"XWELL / SEC, rachat de titres des dirigeants","href":"https://www.sec.gov/Archives/edgar/data/1410428/000110465926114456/tm2621012d3_8k.htm","detail":"Conditions contractuelles et intérêts financiers.","kind":"source"},{"label":"Microsoft / SEC, note 17, plans salariés","href":"https://www.sec.gov/Archives/edgar/data/789019/000119312526323660/R27.htm","kind":"source"},{"label":"IFRS 2 Share-based Payment","href":"https://www.ifrs.org/issued-standards/list-of-standards/ifrs-2-share-based-payment/","kind":"source"}],"related":["rachat-d-actions","actions-propres"]},
  cfo: {
    intuition: 'Une créance peut être protégée contre les premières pertes tout en dépendant de distributions irrégulières.',
    articles: [{"label": "Microsoft : périmètres, CapEx et trésorerie de l’IA", "href": "/posts/microsoft-profit-ia-segments-capex-tresorerie/", "detail": "Locations, investissements payés et indicateurs comptables sur des périmètres explicités.", "kind": "article"}, { label: 'Private equity : les obligations pour les assureurs', href: '/posts/private-equity-cfo-obligations-assureurs/', kind: 'article' }],
    sources: [{ label: 'Mayer Brown, mécanismes des CFO', href: 'https://www.mayerbrown.com/en/insights/publications/2023/08/collateralized-fund-obligations-a-growing-cdo-clo-and-fund-finance-liquidity-solution', kind: 'source' }],
    related: ['credit-prive', 'nav-loan'],
  },
  'seigneuriage': {
    intuition: 'Les billets ne versent pas d’intérêt à leur détenteur, tandis que les actifs détenus en contrepartie procurent des revenus. Produire et gérer ces billets a aussi un coût.',
    articles: [{ label: 'Londres réécrit la sortie du QE', href: '/posts/londres-sortie-qe-tresor-billets/', kind: 'article' }],
    sources: [{ label: 'Banque d’Angleterre : adossement des billets et seigneuriage', href: 'https://www.bankofengland.co.uk/bank-insights/2026/the-promise-to-pay-what-backs-banknotes', kind: 'source' }],
    related: ['repo', 'duration'],
  },
  "cdn": {"articles": [{"label": "Taxe au giga : internet et fiscalité", "href": "/posts/taxe-giga-internet-ps/", "kind": "article"}], "sources": [{"label": "IETF, RFC 6707 : réseaux de diffusion de contenus", "href": "https://www.rfc-editor.org/rfc/rfc6707.html", "detail": "Introduction et section 1.1 : caches, éditeur, opérateur de CDN et relations de distribution.", "kind": "source"}], "related": ["asn"]},
  "asn": {"articles": [{"label": "Taxe au giga : internet et fiscalité", "href": "/posts/taxe-giga-internet-ps/", "kind": "article"}], "sources": [{"label": "IANA, registre des numéros de systèmes autonomes", "href": "https://www.iana.org/assignments/as-numbers", "detail": "Rôle de l’IANA, des registres régionaux et des opérateurs de réseaux.", "kind": "source"}, {"label": "IETF, RFC 1930 : définition d’un système autonome", "href": "https://www.rfc-editor.org/rfc/rfc1930.html", "detail": "Section 3 : ensemble de réseaux partageant une politique de routage.", "kind": "source"}], "related": ["cdn"]},
  "telematique": {"articles": [{"label": "Voiture connectée : données de conduite et assurance", "href": "/posts/voiture-donnees-assurance/", "kind": "article"}], "sources": [{"label": "CNIL, recommandation sur les données de localisation des véhicules connectés", "href": "https://www.cnil.fr/sites/default/files/2026-06/recommandation_utilisation_de_donnees_de_localisation.pdf", "detail": "Pages 4–5 et 57–59 : sources des données, boîtiers et agrégateurs.", "kind": "source"}], "related": ["donnees-de-localisation", "profilage"]},
  "donnees-de-localisation": {"articles": [{"label": "Voiture connectée : données de conduite et assurance", "href": "/posts/voiture-donnees-assurance/", "kind": "article"}], "sources": [{"label": "CNIL, recommandation sur les données de localisation des véhicules connectés", "href": "https://www.cnil.fr/sites/default/files/2026-06/recommandation_utilisation_de_donnees_de_localisation.pdf", "detail": "Pages 4–5 et 8–9 : localisation, géolocalisation et caractère personnel.", "kind": "source"}], "related": ["telematique", "pseudonymisation"]},
  'liste-repoussoir': {
    articles: [{ label: 'Données personnelles : ce qui reste après la fin du contrat', href: '/posts/commerce-traces-donnees-apres-fin-contrat/', kind: 'article' }],
    sources: [{ label: 'CNIL, respecter les oppositions avec une liste repoussoir', href: 'https://www.cnil.fr/fr/comment-utiliser-une-liste-repoussoir-pour-respecter-lopposition-la-prospection-commerciale', kind: 'source' }],
    related: ['profilage'],
  },
  profilage: {
    articles: [
      { label: 'Comment nos traces deviennent des profils à vendre', href: '/posts/commerce-traces-fabrication-profils-donnees-personnelles/', kind: 'article' },
      { label: 'Recouvrement par IA : qui décide de la relance ?', href: '/posts/ia-recouvrement-1-qui-decide-relance/', kind: 'article' },
    ],
    sources: [{ label: 'CNIL, profilage et décision entièrement automatisée', href: 'https://www.cnil.fr/fr/profilage-et-decision-entierement-automatisee', kind: 'source' }],
    related: ['segment-d-audience', 'pseudonymisation'],
  },
  'segment-d-audience': {
    articles: [{ label: 'Comment nos traces deviennent des profils à vendre', href: '/posts/commerce-traces-fabrication-profils-donnees-personnelles/', kind: 'article' }],
    sources: [{ label: 'IAB Tech Lab, Data Transparency Standard', href: 'https://iabtechlab.com/standards/data-transparency-standard/', kind: 'source' }],
    related: ['profilage', 'rtb'],
  },
  sdk: {
    articles: [{ label: 'Le commerce de nos traces : qui paie la collecte ?', href: '/posts/commerce-traces-economie-collecte-donnees-personnelles/', kind: 'article' }],
    sources: [{ label: 'CNIL, intégration des SDK et vie privée', href: 'https://www.cnil.fr/fr/applications-mobiles-comment-integrer-des-sdk-et-respecter-la-vie-privee-des-utilisateurs', kind: 'source' }],
  },
  rtb: {
    articles: [{ label: 'Le commerce de nos traces : qui paie la collecte ?', href: '/posts/commerce-traces-economie-collecte-donnees-personnelles/', kind: 'article' }],
    sources: [{ label: 'FTC, plainte Mobilewalla, paragraphes 7 à 11', href: 'https://www.ftc.gov/system/files/ftc_gov/pdf/Mobilewalla-Complaint.pdf', kind: 'source' }],
  },
  'price-walking': {
    articles: [{ label: 'Assurance : quand votre fidélité entre dans le prix', href: '/posts/assurance-prix-fidelite/', kind: 'article' }],
    sources: [{ label: 'EIOPA, déclaration sur la tarification différentielle, 2023', href: 'https://www.eiopa.europa.eu/eiopa-supervisory-statement-takes-aim-unfair-price-walking-practices-2023-03-16_en', kind: 'source' }],
    related: ['tarification-algorithmique'],
  },
  'indice-a-decrement': {
    articles: [{ label: 'Indices à décrément et remboursement des produits structurés', href: '/posts/produits-structures-indices-decrement-risque-epargne/', kind: 'article' }],
    sources: [{ label: 'AMF-ACPR, note explicative sur les produits structurés, juin 2026', href: 'https://acpr.banque-france.fr/system/files/2026-06/20260622_Note_ACPR-AMF_Produits%20structur%C3%A9s.pdf', kind: 'source' }],
  },
  'tarification-algorithmique': {
    articles: [{ label: 'Prix automatiques et concurrence', href: '/posts/prix-automatiques-concurrence-algorithmes/', kind: 'article' }, {"label": "Billets d’avion et agents IA", "href": "/posts/billets-avion-agents-ia-signal-demande/", "kind": "article"}],
    sources: [{ label: 'Autorité de la concurrence et Bundeskartellamt, Algorithms and Competition', href: 'https://www.autoritedelaconcurrence.fr/sites/default/files/Algorithms_and_Competition_Working-Paper.pdf', kind: 'source' }],
  },
  "lettre-no-action": {"intuition": "La lettre délimite les obligations et les personnes couvertes par la position des services.", "articles": [{"label": "Kalshi, Trump Jr. et la CFTC : les pièces du dossier", "href": "/posts/kalshi-trump-jr-cftc-enquete-represailles/", "kind": "article"}], "sources": [{"label": "CFTC, Staff Letter 25-02, 31 janvier 2025", "href": "https://www.cftc.gov/csl/25-02/download", "detail": "Pages 4–6 : portée, conditions, absence de force contraignante pour la Commission et modification possible.", "kind": "source"}], "related": ["marche-predictif", "autocertification-d-un-produit"]},
  "autocertification-d-un-produit": {"intuition": "La place assume la certification de conformité et documente les caractéristiques du produit.", "articles": [{"label": "Kalshi, Trump Jr. et la CFTC : les pièces du dossier", "href": "/posts/kalshi-trump-jr-cftc-enquete-represailles/", "kind": "article"}], "sources": [{"label": "eCFR, 17 CFR 40.2", "href": "https://www.ecfr.gov/current/title-17/chapter-I/part-40/section-40.2", "detail": "Paragraphes (a)–(c) : dépôt, analyse, informations supplémentaires et suspension possible.", "kind": "source"}, {"label": "CFTC, Listing Procedures", "href": "https://www.cftc.gov/IndustryOversight/ContractsProducts/ListingProcedures/index.htm", "detail": "Certification et demande volontaire d’approbation sont deux voies distinctes.", "kind": "source"}], "related": ["marche-predictif", "lettre-no-action"]},
  'marche-predictif': {"articles": [{"label": "Kalshi, Trump Jr. et la CFTC : les pièces du dossier", "href": "/posts/kalshi-trump-jr-cftc-enquete-represailles/", "kind": "article"}, {"label": "Polymarket et le droit financier européen", "href": "/posts/polymarket-europe-paris-produits-financiers/", "kind": "article"}, {"label": "FIFA et Predictstreet : volumes et risque", "href": "/posts/fifa-predictstreet-volume-wash-trading/", "kind": "article"}], "sources": [{"label": "ESMA, contrats événementiels et options binaires, 3 juillet 2026", "href": "https://www.esma.europa.eu/sites/default/files/2026-07/ESMA35-243228190-8148_Public_Statement_on_the_application_of_the_national_product_intervention_measures_on_binary_options_to_event_contracts.pdf", "kind": "source"}]},
  mvno: {
    articles: [{ label: 'Le partage de SFR vu depuis votre forfait', href: '/posts/sfr-rachat-partage-operateur-prix-forfaits/', kind: 'article' }],
    sources: [{ label: 'Arcep, définition et liste des MVNO', href: 'https://www.arcep.fr/mes-demarches-et-services/acteurs-regules/operateurs-telecoms/liste-des-mvno.html', kind: 'source' }],
  },
  dscr: {
    formula: 'DSCR = trésorerie disponible pour la dette / service de la dette sur la même période',
    articles: [{ label: 'Crux AI : les puces en garantie', href: '/posts/crux-ai-google-blackstone-banques-puces-collateral/', kind: 'article' }, { label: 'Quand le crédit commence à trier l’IA', href: '/posts/quand-le-credit-commence-a-trier-l-ia/', kind: 'article' }, {"label": "GPU à crédit : le prix de la quatrième année", "href": "/posts/gpu-credit-prix-quatrieme-annee/", "detail": "Contrats, recettes au renouvellement et scénarios pédagogiques de dette.", "kind": "article"}, { label: 'Prix du calcul IA et remboursement des GPU', href: '/posts/prix-calcul-ia-gpu-dette/', detail: 'Prix affichés, revenus contractuels et simulateur de couverture de dette.', kind: 'article' }],
    sources: [{ label: 'BERD, guide d’évaluation des PPP (hébergé par la Banque mondiale)', href: 'https://ppp.worldbank.org/sites/default/files/2024-07/VOLUME2-web.pdf', kind: 'source' }],
    related: ['step-in-rights', 'ltv', 'gpu', 'ddtl'],
  },
  'step-in-rights': {
    articles: [{ label: 'Crux AI : les puces en garantie', href: '/posts/crux-ai-google-blackstone-banques-puces-collateral/', kind: 'article' }],
    sources: [{ label: 'Banque mondiale, protection des prêteurs', href: 'https://ppp.worldbank.org/lender-protections-and-government-support-ppps', kind: 'source' }],
    related: ['dscr', 'take-or-pay'],
  },
  'sieg': {
    intuition: 'Le paiement rémunère des obligations définies au-delà des unités vendues.',
    articles: [{ label: 'Le prix de la disponibilité des médicaments', href: '/posts/penuries-medicaments-prix-disponibilite/', kind: 'article' }],
    sources: [{ label: 'Commission européenne, aide à Sanofi, 8 septembre 2026', href: 'https://germany.representation.ec.europa.eu/nachrichten-und-veranstaltungen/pressemitteilungen/kommission-genehmigt-deutsche-beihilfe-von-400-mio-euro-zur-versorgungssicherheit-bei-insulin-2026-09-08_de', kind: 'source' }],
  },
  'principe-actif': {
    intuition: 'La présence de substance en amont ne garantit pas la capacité de fabrication en aval.',
    articles: [{ label: 'Le prix de la disponibilité des médicaments', href: '/posts/penuries-medicaments-prix-disponibilite/', kind: 'article' }],
    sources: [{ label: 'GAO, Drug Shortages, 2025', href: 'https://files.gao.gov/reports/GAO-25-107110/index.html', kind: 'source' }],
  },
  'risque-de-sequence': {
    intuition: 'L’ordre des rendements compte dès que des retraits changent le montant qui reste investi.',
    articles: [{ label: 'Retraite : le piège du rendement moyen', href: '/posts/retraite-risque-sequence-rendements/', detail: 'Exemples fictifs et simulateur de décaissement.', kind: 'article' }],
    sources: [{ label: 'Society of Actuaries, 2023', href: 'https://www.soa.org/globalassets/assets/files/resources/research-report/2023/ret-income-strat-de.pdf#page=73', detail: 'Section A.2 : risques de marché et de séquence.', kind: 'source' }],
  },
  'reverse-yankee': {
    intuition: 'La devise d’émission change les conditions de financement et les investisseurs accessibles ; elle ne change pas l’identité du débiteur.',
    articles: [{ label: 'Dette IA et concurrence pour le crédit', href: '/posts/dette-ia-concurrence-etats-taux-credit/', detail: 'Financement en euros, couverture et arbitrages des investisseurs.', kind: 'article' }],
    sources: [{ label: 'BCE, Reverse Yankee bonds', href: 'https://www.ecb.europa.eu/press/other-publications/ire/focus/html/ecb.irebox202506_02~e5ae550b00.en.html', detail: 'Définition et comparaison des coûts couverts et non couverts, juin 2025.', kind: 'source' }],
    related: ['duration', 'prime-de-terme'],
  },
  'clarity': {
    intuition: 'Le statut parlementaire du texte détermine si ses obligations sont encore proposées ou applicables.',
    articles: [{ label: 'CLARITY après le vote 49–50', href: '/posts/clarity-apres-le-vote-49-50/', detail: 'Blocage procédural et projets SEC–CFTC.', kind: 'article' }],
    sources: [{ label: 'Sénat, vote 234 du 15 septembre 2026', href: 'https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_00234.htm', detail: 'Clôture rejetée sur la motion d’examen de H.R. 3633.', kind: 'source' }],
    related: ['cloture'],
  },
  'cloture': {
    intuition: 'Obtenir la limitation du débat est une étape procédurale, distincte de l’adoption du texte.',
    articles: [{ label: 'CLARITY après le vote 49–50', href: '/posts/clarity-apres-le-vote-49-50/', detail: 'Décompte officiel et seuil requis.', kind: 'article' }],
    sources: [{ label: 'Senate Republican Policy Committee', href: 'https://www.rpc.senate.gov/glossary', detail: 'Cloture, motion to proceed et reconsidération.', kind: 'source' }],
    related: ['clarity'],
  },
  'ia-de-frontiere': {
    sources: [
      { label: 'Dario Amodei, We Must Pace the Frontier', href: 'https://darioamodei.com/post/we-must-pace-the-frontier', detail: 'Proposition personnelle de coordination des laboratoires développant les capacités les plus avancées, 12 septembre 2026.', kind: 'source' },
      { label: 'OpenAI, The AI policy window is open', href: 'https://openai.com/index/ai-policy-window/', detail: 'Proposition de règles proportionnées aux capacités et aux risques, distinctes du mode de distribution des poids, 9 septembre 2026.', kind: 'source' },
    ],
    related: ['modele-a-poids-ouverts'],
  },
  'modele-a-poids-ouverts': {
    sources: [{ label: 'OpenAI, The AI policy window is open', href: 'https://openai.com/index/ai-policy-window/', detail: 'Distinction entre capacités de frontière et modèles à poids ouverts, notamment pour le déploiement local, 9 septembre 2026.', kind: 'source' }],
    related: ['ia-de-frontiere'],
  },
  'unite-de-compte': {
    articles: [{ label: 'La solidité d’une promesse', href: '/posts/assureurs-fonds-08-solidite-promesse/', kind: 'article' }],
    sources: [{ label: 'ABE Infoservice', href: 'https://www.abe-infoservice.fr/fr/assurance/assurance-vie/que-faut-il-savoir-avant-de-souscrire-beneficier-dun-conseil-adapte-comprendre-et-comparer-les', detail: 'Engagement en unités de compte et risque de perte en capital.', kind: 'source' }, { label: 'Spirica, Linxea Spirit 2, conditions générales du 1er septembre 2026', href: 'https://www.linxea.com/assets/uploads/2020/08/SPK_LINXEA_CG4445_20260901_VDEF-1.pdf', detail: 'Section 12.2, p. 15 imprimée / PDF 16 ; tableau p. 18 imprimée / PDF 19 : frais prélevés par réduction du nombre d’unités de compte.', kind: 'source' }],
    related: ['scpi', 'niveau-3-ifrs-9'],
  },
  'niveau-3-ifrs-9': {
    sources: [{ label: 'ACPR, Analyses et synthèses n°184', href: 'https://acpr.banque-france.fr/system/files/2026-07/20260724_AS184_financement_immobilier_commercial_2025.pdf', detail: 'Pages 16 et 25 : actifs de niveau 3, provisionnement et classification IFRS 9.', kind: 'source' }],
    related: ['cet1', 'unite-de-compte'],
  },
  'levier-aifm': {
    sources: [{ label: 'La Française REM, LF Grand Paris Patrimoine, rapport annuel 2025', href: 'https://doc.la-francaise.com/documents/rapport-annuel-lf-grand-paris-patrimoine-2025', detail: 'Page 16 et note 1 : exposition, valeur nette et méthode brute. Définition publiée par le gestionnaire.', kind: 'source' }, { label: 'LF Grand Paris Patrimoine, note d’information de juin 2026', href: 'https://www.moniwan.fr/documents/note-information-et-statuts-lf-grand-paris-patrimoine', detail: 'Section 3.2, p. 9 du PDF : limite et prise en compte des sociétés contrôlées.', kind: 'source' }],
    related: ['scpi', 'rdae'],
  },
  rdae: {
    sources: [{ label: 'La Française REM, LF Grand Paris Patrimoine, rapport annuel 2025', href: 'https://doc.la-francaise.com/documents/rapport-annuel-lf-grand-paris-patrimoine-2025', detail: 'Page 16 : formule ASPIM et distinction avec la base de coût d’acquisition.', kind: 'source' }],
    related: ['scpi', 'levier-aifm'],
  },
  'tof': {
    sources: [{ label: "ASPIM, méthode de calcul des données financières, octobre 2025", href: "https://www.pierrepapier.fr/wp-content/uploads/2025/10/2025_10_Modalites-de-calcul-et-de-publication.pdf", detail: "Pages 2–4, définition du TOF. Document original sur le miroir public PierrePapier.", kind: 'source' }],
    related: ["scpi","franchise-de-loyer"],
  },
  'franchise-de-loyer': {
    sources: [{ label: "ImmoStat, définitions des indicateurs", href: "https://www.immostat.com/infos-marches/", detail: "Mesures d’accompagnement : franchises, travaux, loyers progressifs et accès anticipé.", kind: 'source' }],
    related: ["tof","loyer-facial"],
  },
  'loyer-facial': {
    sources: [{ label: "ImmoStat, définitions des indicateurs", href: "https://www.immostat.com/infos-marches/", detail: "Taux d’accompagnement rapporté au loyer facial cumulé de la durée ferme.", kind: 'source' }],
    related: ["franchise-de-loyer","scpi"],
  },
  'taux-de-distribution': {
    sources: [{ label: "BNP Paribas AM, taux de distribution et PGA", href: "https://reim.bnpparibas-am.com/fr-fr/faq/scpi-vos-questions/indicateurs-de-performance/quappelle-t-le-taux-de-distribution-quelle", detail: "Définitions professionnelles du taux de distribution et de la performance globale annuelle.", kind: 'source' }],
    related: ['scpi', 'report-a-nouveau'],
  },
  'report-a-nouveau': {
    sources: [{ label: "Praemia REIM, Primopierre, rapport annuel 2025", href: "https://www.praemiareim.fr/documents/14836074/14836290/Primopierre%2BRapport%2BAnnuel%2B2025.pdf/32234cef-d9b6-60b3-9ad5-08bfa8420b37", detail: "Pages 46, 72 et 77 : constitution du report à nouveau, affectation proposée et définition.", kind: 'source' }],
    related: ['scpi', 'taux-de-distribution'],
  },
  scpi: {
    intuition: 'Le versement de revenus et la possibilité de revendre ses parts sont deux dimensions distinctes du placement.',
    articles: [{ label: 'SCPI : le prix de la sortie', href: '/posts/scpi-prix-revente-decote-marche-secondaire/', detail: 'Prix exécutés, frais, volumes et références patrimoniales.', kind: 'article' }],
    related: ['valeur-de-realisation', 'valeur-de-reconstitution'],
    sources: [
      { label: 'AMF, investir dans une SCPI', href: 'https://www.amf-france.org/fr/espace-epargnants/comprendre-les-produits-financiers/placements-collectifs/scpi-un-autre-moyen-dinvestir-dans-limmobilier', detail: 'Placement immobilier non coté et risque de liquidité.', kind: 'source' },
      { label: 'AMF, retrait et ordre de vente', href: 'https://www.amf-france.org/fr/le-mediateur/journal-de-bord-du-mediateur/dossiers-du-mois/scpi-contrairement-aux-ordres-de-vente-des-parts-les-demandes-de-retrait-sont-sans-duree-de-validite', detail: 'Détention directe, durée des demandes et suspension de la variabilité du capital.', kind: 'source' },
    ],
  },
  'valeur-de-realisation': {
    sources: [{ label: 'HSBC REIM, note Élysées Pierre', href: 'https://www.reim.hsbc.fr/-/media/files/attachments/reim/bibliotheque-de-documents/ep-documentation-reglementaire/note-information-elysees-pierre', detail: 'Page 9 : définitions des valeurs de réalisation et de reconstitution.', kind: 'source' }],
    related: ['scpi', 'valeur-de-reconstitution'],
  },
  'valeur-de-reconstitution': {
    sources: [{ label: 'HSBC REIM, note Élysées Pierre', href: 'https://www.reim.hsbc.fr/-/media/files/attachments/reim/bibliotheque-de-documents/ep-documentation-reglementaire/note-information-elysees-pierre', detail: 'Page 9 : frais de reconstitution et lien avec le prix de souscription.', kind: 'source' }],
    related: ['scpi', 'valeur-de-realisation'],
  },
  lifo: {
    intuition: 'Le coût enregistré dans le résultat et le paiement d’un stock de remplacement suivent des calendriers différents.',
    sources: [{ label: 'Kennametal, 10-K 2026', href: 'https://www.sec.gov/Archives/edgar/data/55242/000162828026056143/kmt-20260630.htm', detail: 'Notes 2 et 7 : méthodes de valorisation et rapprochement entre coût courant et stocks au bilan.', kind: 'source' }],
  },
  hpal: {
    intuition: 'La disponibilité du minerai et celle du réactif conditionnent ensemble la production.',
    sources: [{ label: 'Sumitomo Metal Mining, HPAL', href: 'https://www.smm.co.jp/en/glossary/', detail: 'Lixiviation des minerais oxydés à l’acide sulfurique sous haute pression et température.', kind: 'source' }],
    related: ['mhp'],
  },
  mhp: {
    intuition: 'Une tonne de produit intermédiaire contient plusieurs composants ; elle ne vaut pas une tonne de nickel pur.',
    sources: [{ label: 'Halmahera Persada Lygend, produits', href: 'https://hpalnickel.com/about/komoditi', detail: 'MHP comme produit intermédiaire de la voie HPAL, en amont des sulfates de nickel et de cobalt.', kind: 'source' }],
    related: ['hpal'],
  },
  cfr: {
    articles: [{"label": "Minerai de fer : le prix de l’attente", "href": "/posts/minerai-fer-prix-attente-fortescue-cmrg/", "detail": "Référence de prix livrée au port et distinction entre fret, vente et paiement.", "kind": "article"}],
    intuition: 'Le vendeur paie le fret jusqu’au port convenu, tandis que le risque est transféré dès la mise à bord.',
    sources: [{ label: 'ICC Academy, CFR et CIF', href: 'https://academy.iccwbo.org/incoterms/article/incoterms-2020-cfr-or-cif/', detail: 'Répartition du fret, des risques et de l’assurance dans les Incoterms 2020.', kind: 'source' }],
  },
  c1: {
    articles: [{"label": "Minerai de fer : le prix de l’attente", "href": "/posts/minerai-fer-prix-attente-fortescue-cmrg/", "detail": "Coût C1 de l’hématite par tonne humide et prix réalisé par tonne sèche.", "kind": "article"}],
    related: ['wmt', 'dmt'],
    intuition: 'Un crédit de coproduit peut réduire le coût publié ; son périmètre doit être lu avant toute comparaison.',
    sources: [{ label: 'Ivanhoe Mines, résultats T2 2026', href: 'https://www.ivanhoemines.com/news-stories/news-release/ivanhoe-mines-issues-2026-second-quarter-financial-results-overview-of-operations-and-exploration-activities/', detail: 'Tableau C1 par livre de cuivre payable produite et définition de cette mesure non IFRS.', kind: 'source' }, {"label": "Fortescue, rapport trimestriel de septembre 2026", "href": "https://edge.sitecorecloud.io/fortescue17114-fortescueeb60-productionbbdb-8be5/media/project/fortescueportal/shared/documents/regulatory/asx-announcements/automated/03151489-september-2026-quarterly-production-report.pdf", "detail": "PDF p. 2 : C1 de l’hématite par tonne humide, distinct du prix réalisé par tonne sèche.", "kind": "source"}],
  },
  'ieepa': {
    articles: [{ label: 'Brésil : le prix de la pression américaine', href: '/posts/bresil-prix-pression-americaine/', detail: 'Retrait des droits IEEPA et nouvelle pression sous la Section 301.', kind: 'article' }],
    intuition: 'Le pouvoir d’urgence économique reste limité par l’autorité que le Congrès a effectivement accordée.',
    sources: [{ label: 'Cour suprême, Learning Resources v. Trump', href: 'https://www.supremecourt.gov/opinions/25pdf/24-1287_4gcj.pdf', detail: 'Arrêt du 20 février 2026 : l’IEEPA n’autorise pas les droits de douane présidentiels.', kind: 'source' }],
  },
  'entrepot-sous-douane': {
    articles: [{ label: 'Cuivre : les conditions du retour des stocks américains', href: '/posts/cuivre-stocks-americains-conditions-retour/', kind: 'article' }],
    sources: [
      { label: 'eCFR, 19 CFR 141.69', href: 'https://www.ecfr.gov/current/title-19/chapter-I/part-141/subpart-E/section-141.69', detail: 'Règle générale et exception pour les marchandises entrées pour entreposage ; des dispositions particulières peuvent prévaloir.', kind: 'source' },
      { label: 'eCFR, 19 CFR 144.38', href: 'https://www.ecfr.gov/current/title-19/chapter-I/part-144/subpart-D/section-144.38', detail: 'Formalités, dépôt de droits estimés et autorisation de retrait pour consommation.', kind: 'source' },
    ],
    related: ['warrant-d-entrepot'],
  },
  'warrant-d-entrepot': {
    intuition: 'La propriété du cuivre peut changer avant que le métal quitte son entrepôt.',
    sources: [{ label: 'CME, livraison des métaux de base', href: 'https://www.cmegroup.com/education/courses/introduction-to-base-metals/what-is-the-base-metals-delivery-process', detail: 'Titre électronique, transfert et options du détenteur après livraison.', kind: 'source' }],
    related: ['cout-de-portage'],
  },
  'incidence-fiscale': {
    articles: [{"label": "Taxe au giga : répartition du coût", "href": "/posts/taxe-giga-internet-ps/", "detail": "Redevable légal, prix, publicité et intermédiaires de distribution.", "kind": "article"}, {"label": "Petits colis : frais, TVA et prix payé", "href": "/posts/petits-colis-frais/", "detail": "Partage du supplément entre marge et prix, dans un scénario explicite.", "kind": "article"}, { label: 'Brésil : une surtaxe entre plusieurs bilans', href: '/posts/bresil-prix-pression-americaine/', detail: 'Exemple conditionnel de cumul et répartition entre importateur, fournisseur et client.', kind: 'article' }, { label: 'Droits de douane : financer le cycle', href: '/posts/droits-douane-tresorerie-proces-section-301/', detail: 'Avance des droits, encaissement du client et portée conditionnelle des remboursements.', kind: 'article' }],
    intuition: 'La personne qui verse une taxe et celles qui en supportent le coût peuvent être différentes.',
    sources: [
      { label: '19 CFR § 141.1', href: 'https://www.law.cornell.edu/cfr/text/19/141.1', detail: 'Obligation douanière de l’importateur.', kind: 'source' },
      { label: 'Réserve fédérale, transmission des droits de douane', href: 'https://www.federalreserve.gov/econres/notes/feds-notes/detecting-tariff-effects-on-consumer-prices-in-real-time-part-II-20260408.html', detail: 'Estimation des effets des changements tarifaires sur les prix à la consommation.', kind: 'source' },
    ],
  },
  'xbrl': {
    articles: [{ label: 'Les six zéros de Cognizant', href: '/posts/impots-multinationales-six-zeros/', kind: 'article' }],
    sources: [{ label: 'SEC, les erreurs d’échelle en XBRL', href: 'https://www.sec.gov/newsroom/whats-new/osd-announcement-062816-scaling-june-28-2016', detail: 'Exemple des montants affichés en millions dans les rapports financiers.', kind: 'source' }],
    related: ['10-k', 'edgar'],
  },
  'prix-de-transfert': {
    articles: [{ label: 'Google et le bénéfice des publicités françaises', href: '/posts/google-impots-france-irlande/', kind: 'article' }],
    sources: [{ label: 'DGFiP, Les prix de transfert', href: 'https://www.impots.gouv.fr/sites/default/files/media/3_Documentation/guides_notices/guide_prix_transfert_pme.pdf', detail: 'Guide 2025, prestations et redevances entre entreprises liées, principe de pleine concurrence.', kind: 'source' }],
    related: ['taxe-sur-les-services-numeriques', 'incidence-fiscale'],
  },
  'taxe-sur-les-services-numeriques': {
    articles: [{ label: 'Google et la facture des annonceurs français', href: '/posts/google-impots-france-irlande/', kind: 'article' }, { label: 'Taxe numérique européenne : qui paierait la facture ?', href: '/posts/taxe-numerique-ue-facture/', kind: 'article' }],
    sources: [
      { label: 'Légifrance, Code des impositions sur les biens et services', href: 'https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000044595989/LEGISCTA000048626177/', detail: 'En France, les articles L453-45 à L453-83 fixent le champ de la taxe, les seuils et le calcul du montant dû.', kind: 'source' },
      { label: 'Commission européenne, proposition de directive de 2018', href: 'https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:52018PC0148', detail: 'Les articles 3 et 4 définissent l’assiette et les seuils du modèle proposé en 2018.', kind: 'source' },
    ],
    related: ['incidence-fiscale'],
  },
  'cout-de-portage': {
    articles: [{ label: 'Droits de douane : financer le cycle', href: '/posts/droits-douane-tresorerie-proces-section-301/', detail: 'Avance des droits, encaissement du client et portée conditionnelle des remboursements.', kind: 'article' }, { label: 'Logement en Europe : le coût des délais de permis de construire', href: '/posts/logement-permis-cout-attente-europe-2026/', detail: 'Portage du terrain et financement entre le permis et le chantier.', kind: 'article' }],
    intuition: 'L’immobilisation du capital et les frais de conservation augmentent avec la durée de détention.',
    sources: [{ label: 'CME, entrepôt de Glendale, septembre 2026', href: 'https://www.cmegroup.com/notices/market-regulation/2026/09/mkr09-03-26.html', detail: 'Barème d’entreposage et de sortie du cuivre ; le financement dépend du détenteur.', kind: 'source' }],
    related: ['warrant-d-entrepot'],
  },
  'sterilisation-monetaire': {
    intuition: 'Acheter des réserves et retirer la liquidité créée sont deux opérations dont les coûts doivent être distingués.',
    sources: [{ label: 'FMI, achats d’or de la Banque du Ghana', href: 'https://www.imf.org/-/media/files/publications/selected-issues-papers/2026/english/sipea2026084.pdf#page=12', detail: 'Paragraphes 13 et 15 : pertes du programme et coût de stérilisation des réserves.', kind: 'source' }],
    related: ['activite-quasi-budgetaire'],
  },
  'activite-quasi-budgetaire': {
    intuition: 'Le compte qui porte une dépense publique peut changer alors que son coût pour la collectivité demeure.',
    sources: [{ label: 'FMI, Ghana, rapport-pays 26/212', href: 'https://www.imf.org/-/media/files/publications/cr/2026/english/1ghaea2026001.pdf#page=41', detail: 'Paragraphe 81 : sortie des risques quasi budgétaires du bilan de la banque centrale et prise en charge publique.', kind: 'source' }],
    related: ['sterilisation-monetaire'],
  },
  'equivalent-subvention': {
    intuition: 'Comparer le prix d’un financement public à des conditions de marché comparables permet de valoriser l’avantage accordé.',
    sources: [{ label: 'HCSP, aides aux entreprises, juillet 2026', href: 'https://www.strategie-plan.gouv.fr/files/files/Publications/2026/2026-07-16%20-%20Rapport%20Aides%20aux%20entreprises/HCSP-2026-RAPPORT-AIDES-ENTREPRISES.pdf#page=29', detail: 'Périmètres et traitement des interventions financières en équivalent-subvention.', kind: 'source' }],
    related: ['depense-fiscale'],
  },
  'depense-fiscale': {
    intuition: 'Le coût d’une dérogation fiscale se calcule par rapport à une règle explicite et reste distinct du rendement d’une réforme.',
    articles: [
      { label: 'Meta et les exonérations de taxe foncière à Prineville', href: '/posts/meta-zuckerberg-impots-oregon/', kind: 'article' },
      { label: 'Dutreil : transmission des fortunes familiales', href: '/posts/dutreil-transmission-fortunes-familiales/', kind: 'article' },
    ],
    sources: [{ label: 'PLF 2025, Voies et moyens, tome II', href: 'https://www2.assemblee-nationale.fr/static/17/Annexes-DL/PLF-2025/Voies_et_moyens_Tome_2_2025.pdf#page=35', detail: 'Norme fiscale, effets comportementaux et interactions entre mesures.', kind: 'source' }],
    related: ['equivalent-subvention', 'pacte-dutreil', 'soulte'],
  },
  'pacte-dutreil': {
    intuition: 'L’exonération réduit la valeur taxable ; la réduction éventuelle de l’article 790 porte ensuite sur les droits.',
    articles: [{ label: 'Dutreil : transmission des fortunes familiales', href: '/posts/dutreil-transmission-fortunes-familiales/', kind: 'article' }],
    sources: [
      { label: 'Code général des impôts, article 787 B', href: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000053542700', detail: 'Exonération partielle des titres et conditions applicables depuis le 21 février 2026.', kind: 'source' },
      { label: 'Code général des impôts, article 787 C', href: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000053542704', detail: 'Exonération partielle des biens d’une entreprise individuelle et poursuite de l’exploitation.', kind: 'source' },
      { label: 'Code général des impôts, article 790', href: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000024430025', detail: 'Réduction de 50 % des droits pour les donations éligibles en pleine propriété avant 70 ans.', kind: 'source' },
    ],
    related: ['depense-fiscale', 'soulte'],
  },
  soulte: {
    intuition: 'Un bénéficiaire peut recevoir les titres et devoir un paiement aux autres : l’attribution de l’entreprise crée alors un besoin de financement.',
    articles: [{ label: 'Dutreil : transmission des fortunes familiales', href: '/posts/dutreil-transmission-fortunes-familiales/', kind: 'article' }],
    sources: [
      { label: 'Code civil, article 826', href: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006432575', detail: 'Égalité en valeur des lots et compensation par une soulte.', kind: 'source' },
      { label: 'BOFiP, transmission de titres, 10 août 2026', href: 'https://bofip.impots.gouv.fr/bofip/6509-PGP.html/identifiant=BOI-ENR-DMTG-10-20-40-10-20260810', detail: 'Paragraphe 340 : donation-partage avec soulte, droits théoriques et conservation par le bénéficiaire effectif des titres.', kind: 'source' },
    ],
    related: ['pacte-dutreil', 'depense-fiscale'],
  },
  "cnrf": {"intuition": "Un accès conditionnel à des liquidités publiques peut réduire le besoin de vendre des gilts en urgence.", "articles": [{"label": "Dette publique : le dernier acheteur", "href": "/posts/dette-etats-07-dernier-acheteur/", "kind": "article"}], "sources": [{"label": "Banque d’Angleterre, CNRF, avis du 28 janvier 2025", "href": "https://www.bankofengland.co.uk/markets/market-notices/2025/january/contingent-nbfi-repo-facility-market-notice-28-january-2025", "kind": "source"}], "related": ["repo", "ldi", "haircut-repo"]},
  "apf": {"intuition": "Les flux d’un portefeuille monétaire et le résultat d’un secours ponctuel ont des périmètres distincts.", "articles": [{"label": "Dette publique : le dernier acheteur", "href": "/posts/dette-etats-07-dernier-acheteur/", "kind": "article"}], "sources": [{"label": "Banque d’Angleterre, rapport APF 2026 Q2", "href": "https://www.bankofengland.co.uk/asset-purchase-facility/2026/2026-q2", "kind": "source"}], "related": ["qe", "coupon-obligataire"]},
  "qe": {"intuition": "Les achats monétaires modifient les conditions de financement ; leurs effets dépassent les flux du portefeuille.", "articles": [{"label": "Dette publique : le dernier acheteur", "href": "/posts/dette-etats-07-dernier-acheteur/", "kind": "article"}], "sources": [{"label": "Banque d’Angleterre, rapport APF 2026 Q2", "href": "https://www.bankofengland.co.uk/asset-purchase-facility/2026/2026-q2", "kind": "source"}], "related": ["apf", "tpi"]},
  fima: {
    articles: [{"label": "Dette publique : le dernier acheteur", "href": "/posts/dette-etats-07-dernier-acheteur/", "kind": "article"}],
    intuition: 'Mobiliser des réserves obligataires procure des dollars à court terme et laisse une échéance de remboursement.',
    sources: [
      { label: 'Fed, FIMA Repo Facility FAQs', href: 'https://www.federalreserve.gov/monetarypolicy/fima-repo-facility-faqs.htm', detail: 'Accès approuvé, maturités, tarification et remboursement.', kind: 'source' },
      { label: 'Ministère japonais des Finances, 3 août 2026', href: 'https://www.mof.go.jp/english/public_relations/statement/others/20260803073000.html', detail: 'Intention d’utiliser FIMA à l’avenir, sans tirage précis documenté.', kind: 'source' },
    ],
  },
  tfff: {
    intuition: 'Le capital est investi dans le TFIF ; les paiements aux pays forestiers passent par le TFFF et dépendent des ressources distribuables.',
    sources: [
      { label: 'TFFF, charte adoptée le 22 juillet 2026', href: 'https://tfff.earth/wp-content/uploads/2026/09/2026-07-17-TFFF-Facility-Charter.pdf', detail: 'Sections I et VII : ressources disponibles, allocation minimale et relation avec le TFIF.', kind: 'source' },
      { label: 'Banque mondiale, présentation du TFFF', href: 'https://fiftrustee.worldbank.org/en/about/unit/dfi/fiftrustee/fund-detail/tfff', detail: 'Deux entités distinctes pour investir et distribuer les revenus.', kind: 'source' },
    ],
  },
  'investment-grade': {
    articles: [{"label": "France, Moody’s et le prix de la dette", "href": "/posts/france-moodys-budget-2027-prix-dette/", "kind": "article"}],
    intuition: 'La note classe un risque de crédit ; le contrat détermine les conséquences attachées à cette note.',
    sources: [{ label: 'SEC, Investor.gov', href: 'https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/updated-8', detail: 'Échelles, périmètre et limites des notes de crédit.', kind: 'source' }],
    related: ['vrg', "agence-de-notation", "perspective-de-notation"],
  },
  cds: {
    articles: [{ label: 'Qui gagnerait à la faillite d’OpenAI ou d’Anthropic ?', href: '/posts/openai-anthropic-faillite/', kind: 'article' }, { label: 'Qui prête encore à l’IA après la hausse des taux ?', href: '/posts/fed-credit-ia-coreweave-oracle/', kind: 'article' }],
    intuition: 'Un prêteur peut conserver son droit de vote tout en faisant supporter le risque de défaut à un tiers. Pour connaître son intérêt, il faut comparer les deux contrats.',
    sources: [{ label: 'Banque des règlements internationaux, risque de crédit des entreprises de l’IA', href: 'https://www.bis.org/publications/qr-202612/rising-financing-costs-bite-markets', detail: 'Encadré B sur les primes de CDS à cinq ans.', kind: 'source' }],
    related: ['pret-senior-garanti', 'credit-prive'],
  },
  vrg: {
    articles: [{ label: 'OpenAI et Nvidia, les baux de Piketon', href: '/posts/openai-nvidia-baux-ohio/', kind: 'article' }, {"label": "Broadcom, Anthropic et Blackstone : le risque des 63milliards", "href": "/posts/broadcom-anthropic-blackstone-risque-63-milliards/", "kind": "article"}, { label: 'Quand le crédit commence à trier l’IA', href: '/posts/quand-le-credit-commence-a-trier-l-ia/', kind: 'article' }, { label: 'Wall Street prend les puces Nvidia en garantie', href: '/posts/nvidia-puces-garantie-dette-ia/', detail: 'Le rapport annuel de Broadcom relie le montant de la garantie à la valeur récupérée sur les baies.', kind: 'article' }],
    intuition: 'Un plafond de garantie indique une limite contractuelle. Le paiement éventuel dépend du déclencheur, des recours et de la valeur récupérée.',
    sources: [{ label: 'Nvidia, SEC, annexe 10.1', href: 'https://www.sec.gov/Archives/edgar/data/1045810/000104581026000075/nvda2027q2ex101.htm', detail: 'Exemple de garantie fournie par un tiers : définitions, recours et extinction, sections 1, 12 et 13.', kind: 'source' }],
    related: ['investment-grade'],
  },
  'arrieres-de-paiement': {
    intuition: 'Un fournisseur a livré et la date de règlement est passée : sa trésorerie finance désormais le retard de son client.',
    sources: [{ label: 'Flynn et Pessoa, FMI, 2014', href: 'https://www.imf.org/-/media/websites/imf/imported-full-text-pdf/external/pubs/ft/tnm/2014/_tnm1403.pdf', detail: 'Définition des obligations échues et stratégie de règlement.', kind: 'source' }],
    related: ['bfr', 'affacturage'],
  },
  'obligation-hybride': {"intuition": "Le classement en capitaux propres et le coût du financement répondent à des questions différentes.", "articles": [{"label": "Stellantis : la facture du redressement", "href": "/posts/stellantis-facture-redressement-tresorerie-2027/", "detail": "Cash industriel, calendrier des fournisseurs et financement hybride.", "kind": "article"}], "sources": [{"label": "Stellantis, rapport semestriel 2026, page 80", "href": "https://www.stellantis.com/content/dam/stellantis-corporate/investors/financial-reports/Stellantis-NV-20260630-Interim-Report.pdf", "detail": "Clauses des titres perpétuels et classement IAS 32.", "kind": "source"}, {"label": "Stellantis, émission hybride du 11 mars 2026", "href": "https://www.stellantis.com/en/news/press-releases/2026/march/stellantis-announces-pricing-of-hybrid-bonds-offering", "detail": "Montants, devises, coupons et premières dates d’option et de révision.", "kind": "source"}]},
  'run-rate': {
    intuition: 'Projeter une cadence récente aide à situer une activité en croissance, à condition de préciser la période et le périmètre.',
    formula: 'Exemple : run rate annuel = revenu mensuel × 12, si le rythme se maintient',
    articles: [{"label": "Stellantis : la facture du redressement", "href": "/posts/stellantis-facture-redressement-tresorerie-2027/", "detail": "Cash industriel, calendrier des fournisseurs et financement hybride.", "kind": "article"}, { label: 'Anthropic : les revenus face aux engagements de calcul', href: '/posts/anthropic-ipo-calcul-valorisation-risque-macro/', kind: 'article' }],
    sources: [{"label": "Stellantis, conférence du 28 octobre 2026", "href": "https://www.stellantis.com/content/dam/stellantis-corporate/investors/events-and-presentations/other-documents/Stellantis-Q3-2026-Financial-Results-Call-Transcript.pdf", "detail": "Pages 3 et 9 : économies annualisées et calendrier de déploiement.", "kind": "source"}, { label: 'Anthropic, série H du 28 mai 2026', href: 'https://www.anthropic.com/news/series-h', detail: 'Exemple d’usage déclaré du run-rate revenue ; annonce de l’entreprise.', kind: 'source' }],
  },
  "assurance-de-non-paiement-des-prets": {"intuition": "Le prêteur acquiert une créance d’indemnisation dont le paiement reste soumis à la police.", "articles": [{"label": "Prêts à l’IA : derrière la police d’assurance", "href": "/posts/assurance-prets-ia-banques-reassureurs/", "kind": "article"}, {"label": "Dette de l’IA : placements et garanties des assureurs", "href": "/posts/ia-assureurs-garanties-risque-hors-bilan/", "kind": "article"}], "sources": [{"label": "EBA, Report on credit insurance, octobre 2024", "href": "https://www.eba.europa.eu/sites/default/files/2024-10/4f392d3d-289b-4286-aa78-d3ea2aca1744/Report%20on%20credit%20insurance.pdf", "detail": "§§7–9 : définition et périmètre ; analyse de l’éligibilité prudentielle.", "kind": "source"}], "related": ["reassurance", "srt"]},
  "retrocession": {"intuition": "Une nouvelle contrepartie entre dans la chaîne sans créer une nouvelle perte sous-jacente.", "articles": [{"label": "Prêts à l’IA : derrière la police d’assurance", "href": "/posts/assurance-prets-ia-banques-reassureurs/", "kind": "article"}], "sources": [{"label": "IAIS, Insurance Core Principles, décembre 2024", "href": "https://www.iais.org/uploads/2025/06/IAIS-ICPs-and-ComFrame-December-2024.pdf", "detail": "ICP 13.0.7 : rétrocédant et rétrocessionnaire ; ICP 13.2 : contreparties et concordance des couvertures.", "kind": "source"}, {"label": "NAIC, Reinsurance", "href": "https://content.naic.org/insurance-topics/reinsurance", "detail": "Définition de la rétrocession comme réassurance achetée par un réassureur.", "kind": "source"}], "related": ["reassurance", "assurance-de-non-paiement-des-prets"]},
  srt: {"intuition": "Le transfert économique et la reconnaissance d’un allégement prudentiel doivent être examinés séparément.", "articles": [{"label": "Prêts à l’IA : derrière la police d’assurance", "href": "/posts/assurance-prets-ia-banques-reassureurs/", "kind": "article"}, {"label": "Dette de l’IA : placements et garanties des assureurs", "href": "/posts/ia-assureurs-garanties-risque-hors-bilan/", "kind": "article"}], "sources": [{"label": "Banque d’Angleterre, Financial Stability Report, juillet 2026", "href": "https://www.bankofengland.co.uk/financial-stability-report/2026/july-2026/", "detail": "Encadré C : structures traditionnelles, synthétiques, financées ou non ; conditions d’allégement prudentiel.", "kind": "source"}], "related": ["assurance-de-non-paiement-des-prets", "reassurance"]},
  reassurance: {
    intuition: 'L’assureur partage une partie des pertes avec un réassureur, tout en conservant ses obligations envers ses assurés.',
    articles: [{"label": "Prêts à l’IA : derrière la police d’assurance", "href": "/posts/assurance-prets-ia-banques-reassureurs/", "kind": "article"}, { label: 'La solidité d’une promesse', href: '/posts/assureurs-fonds-08-solidite-promesse/', kind: 'article' },
      { label: 'Aon et Blackstone : qui fixe le prix du risque ?', href: '/posts/aon-blackstone-cortina-prix-risque-reassurance/', detail: 'Participation aux traités, remises, cumul des pertes et continuité des capacités.', kind: 'article' },
      { label: 'Quand le climat transforme l’État en réassureur', href: '/posts/climat-etat-reassureur-cat-nat/', detail: 'Le cadre distinct du régime français Cat Nat et de sa garantie publique.', kind: 'article' },
    ],
    sources: [{ label: 'NAIC : Reinsurance', href: 'https://content.naic.org/insurance-topics/reinsurance', detail: 'Définition, transfert des risques et cadre contractuel de la réassurance.', kind: 'source' }, { label: 'AXIS Syndicate 1686, comptes 2025', href: 'https://assets.lloyds.com/media-651c0e64-c1d0-4f97-90f7-883c69fe2ef2/6b43f9f4-37b2-45b8-9ab1-87515c4b67d6/1686_Accounts_2025Q4_20260220_150810.html', detail: 'Note 21 : responsabilité conservée lorsque les réassureurs ne paient pas.', kind: 'source' }],
    related: ['ratio-combine'],
  },
  'ratio-combine': {
    intuition: 'Comparer le coût des sinistres et de la gestion aux primes permet de lire la rentabilité de la couverture avant les placements.',
    formula: 'Ratio combiné = (charges de sinistres + frais) / primes × 100',
    articles: [{ label: 'Assurance auto : le tri des clients', href: '/posts/assurance-resiliation-sinistre-non-responsable-selection-risques/', detail: 'Coûts, réassurance et sélection des assurés en France.', kind: 'article' }],
    sources: [{ label: 'ACPR, situation des assureurs fin 2025', href: 'https://acpr.banque-france.fr/system/files/2026-06/20260630_AS181_assureurs_S2_2025.pdf', detail: 'Page 22 : définition du ratio combiné ; page 12 : périmètre net de réassurance.', kind: 'source' }],
    related: ['reassurance'],
  },
  scf: {
    intuition: 'Le financeur avance l’argent au fournisseur ; l’acheteur règle ensuite une obligation commerciale identifiée.',
    articles: [{ label: 'JLR : les fournisseurs et le crédit', href: '/posts/apres-cyberattaque-2-jlr-fournisseurs-credit/', detail: 'Avances sur commande, échéances et limites de visibilité dans la chaîne.', kind: 'article' }, { label: 'Greensill : l’argent prêté avant la facture', href: '/posts/greensill-assurance-creances-futures-risque/', detail: 'Créances futures, assurance et disponibilité des fonds.', kind: 'article' }],
    sources: [{ label: 'JLR, 7 octobre 2025', href: 'https://www.jlr.com/news/2025/10/jlr-restarts-manufacturing-and-introduces-new-financing-solution-pay-jlr-suppliers', detail: 'Programme d’avances sur commande, règlement habituel et accès progressif.', kind: 'source' }, { label: 'Banque d’Angleterre, 6 mai 2021', href: 'https://committees.parliament.uk/publications/5759/documents/66073/default/', detail: 'Page 3 : mécanisme du financement des fournisseurs et financement de Greensill.', kind: 'source' }, { label: 'IASB, 25 mai 2023', href: 'https://www.ifrs.org/news-and-events/news/2023/05/iasb-increases-transparency-of-companies-supplier-finance/', detail: 'Information comptable sur les montants, échéances et risques de liquidité.', kind: 'source' }],
    related: ['affacturage', 'bfr'],
  },
  'credit-fournisseur': {
    intuition: 'Un loueur de serveurs peut encaisser ses premiers loyers avant de payer les machines.',
    articles: [{ label: 'Nvidia fait crédit à ses meilleurs clients', href: '/posts/nvidia-credit-oracle-amazon/', kind: 'article' }],
    sources: [{ label: 'Amazon, rapport au 30 septembre 2026, notes 4 et 5', href: 'https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm', kind: 'source' }, { label: 'Oracle, rapport au 30 novembre 2026, note 4', href: 'https://www.sec.gov/Archives/edgar/data/1341439/000119312526497485/orcl-20261130.htm', kind: 'source' }],
    related: ['bfr', 'affacturage'],
  },
  'affacturage': {
    intuition: 'Mobiliser une facture avant son règlement procure une avance dont le coût et les garanties restent contractuels.',
    articles: [{ label: 'Greensill : l’argent prêté avant la facture', href: '/posts/greensill-assurance-creances-futures-risque/', detail: 'Créances futures et conditions de l’assurance.', kind: 'article' }, { label: 'Radiant World : les créances contestées', href: '/posts/radiant-world-factures-contestees-financement/', detail: 'Existence de la créance, solde encore dû et droits du financeur.', kind: 'article' }],
    sources: [{ label: 'International Trade Administration', href: 'https://www.trade.gov/report/trade-finance-guide', detail: 'Chapitre Export Factoring : achat de créances à court terme et répartition contractuelle des risques.', kind: 'source' }, { label: 'BCEAO / COFEB', href: 'https://cofeb.bceao.int/actualite/webinaires-conjoints-bceao-afreximbank-fci-sur-le-theme-affacturage-et-financement-des', detail: 'Présentation institutionnelle de l’affacturage.', kind: 'source' }],
    related: ['bfr', 'arrieres-de-paiement', 'scf'],
  },
  'profondeur-de-marche': {
    intuition: 'Une vente importante peut épuiser le meilleur prix et rencontrer les niveaux suivants.',
    articles: [{ label: 'Dette publique : le prix de la sortie', href: '/posts/dette-etats-06-prix-sortie/', kind: 'article' }, { label: 'FIFA et Predictstreet : liquidité et prix de sortie', href: '/posts/fifa-predictstreet-volume-wash-trading/', kind: 'article' }, { label: 'Anthropic : IPO, indices et formation des prix', href: '/posts/anthropic-ipo-indices-formation-prix/', kind: 'article' }],
    sources: [{ label: 'Fed de New York, liquidité des Treasuries', href: 'https://libertystreeteconomics.newyorkfed.org/2026/04/treasury-market-liquidity-since-april-2025/', detail: 'Profondeur au meilleur prix, fourchette et impact des transactions.', kind: 'source' }, { label: 'Nasdaq, formation du cours d’ouverture d’une IPO', href: 'https://www.nasdaq.com/newsroom/how-nasdaq-supports-ipo-process', detail: 'Ordres d’achat et de vente, quantités à chaque niveau de prix et préparation de l’ouverture.', kind: 'source' }],
    related: ['bid-to-cover', 'primary-dealer', 'appel-de-marge'],
  },
  'coupon-obligataire': {
    intuition: 'Le contrat fixe les versements ; le prix payé modifie le rendement obtenu.',
    articles: [{ label: 'Dette publique : le prix de la sortie', href: '/posts/dette-etats-06-prix-sortie/', kind: 'article' }, {"label": "France, Moody’s et le prix de la dette", "href": "/posts/france-moodys-budget-2027-prix-dette/", "kind": "article"}],
    sources: [{ label: 'SEC, prix et taux des obligations fixes', href: 'https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-86', kind: 'source' }],
    related: ['duration', 'adjudication', 'risque-de-refinancement', "oat"],
  },
  'prime-de-terme': {
    intuition: "Un modèle sépare le rendement long entre trajectoire attendue des taux courts et rémunération du risque de duration. Cette séparation est estimée, donc incertaine.",
    formula: 'rendement long ≈ moyenne des taux courts anticipés + prime de terme',
    whyNow: "Quand l'offre de dette longue augmente, que le QT réduit l'acheteur public et que la demande étrangère se déplace, une baisse attendue des taux courts peut coexister avec une remontée du rendement long.",
    articles: [{ label: 'Lisa Cook, la Fed et le risque à trente ans', href: '/posts/trump-lisa-cook-vote-fed/', kind: 'article' }, { label: 'Dette publique : le prix de la sortie', href: '/posts/dette-etats-06-prix-sortie/', kind: 'article' }, { label: 'Le monde redécouvre le prix de l’argent', href: '/posts/le-monde-redecouvre-le-prix-de-l-argent/', kind: 'article' }, { label: 'Une hausse de la Fed peut-elle faire baisser les taux longs ?', href: '/posts/fed-hausses-taux-longs-prime-terme/', detail: 'Anticipations, prime de terme et rachats du Trésor.', kind: 'article' }, { label: 'Le prix du temps dans la dette française', href: '/posts/dette-francaise-prix-du-temps/', detail: 'Maturité, coût initial et refinancement de la dette.', kind: 'article' }, ...treasuryArticles],
    guides: treasuryGuides,
    datasets: treasuryDatasets,
    signals: treasurySignals,
    sources: [{ label: 'Federal Reserve, modèle Kim–Wright', href: 'https://www.federalreserve.gov/data/three-factor-nominal-term-structure-model.htm', detail: 'Méthode, limites et révisions des estimations de prime de terme.', kind: 'source' }, ...treasurySources],
    related: treasuryRelated,
  },
  duration: {
    intuition: "La duration transforme un mouvement de taux en perte ou gain de prix. Elle dit quelle quantité de risque de taux dort dans un portefeuille.",
    formula: 'variation approximative du prix ≈ -duration × variation du rendement',
    whyNow: "Dans un régime de dette élevée, la duration concentre le risque : banques, assureurs, fonds de pension et stratégies repo peuvent vendre en même temps si les taux longs cassent leur scénario.",
    articles: [{ label: 'Le monde redécouvre le prix de l’argent', href: '/posts/le-monde-redecouvre-le-prix-de-l-argent/', kind: 'article' }, ...treasuryArticles],
    guides: treasuryGuides,
    datasets: treasuryDatasets,
    signals: treasurySignals,
    sources: treasurySources,
    related: ['prime-de-terme', 'move', 'courbe-des-taux', 'repo', 'basis-trade', 'ldi'],
  },
  move: {
    intuition: "Le MOVE mesure le prix de l'incertitude sur les taux. Il sert de détecteur de turbulence obligataire, surtout quand adjudications, duration et financement repo se tendent ensemble.",
    whyNow: "Un MOVE élevé renchérit la couverture, complique le market making et peut rendre les stratégies de portage moins stables.",
    articles: treasuryArticles,
    guides: treasuryGuides.slice(0, 2),
    datasets: treasuryDatasets,
    signals: treasurySignals,
    sources: treasurySources.slice(0, 2),
    related: ['prime-de-terme', 'duration', 'adjudication', 'repo', 'basis-trade'],
  },
  adjudication: {
    intuition: "L'adjudication confronte des quantités et des prix. L'attribution des titres précède leur règlement, et le nominal peut différer du montant encaissé.",
    whyNow: "Le calendrier de refinancement devient un signal de risque quand les volumes à émettre augmentent et que l'acheteur marginal exige plus de rendement.",
    articles: [{ label: 'Dette publique : le prix de la sortie', href: '/posts/dette-etats-06-prix-sortie/', kind: 'article' }, { label: 'Dette publique : le premier acheteur', href: '/posts/dette-etats-01-premier-acheteur/', detail: 'Prix, nominal, règlement et canaux de participation en France et aux États-Unis.', kind: 'article' }],
    guides: [treasuryGuides[0]],
    datasets: [treasuryDatasets[1], treasuryDatasets[2], treasuryDatasets[3]],
    signals: treasurySignals,
    sources: [{ label: 'AFT, techniques d’émission', href: 'https://www.aft.gouv.fr/fr/techniques-demissions', detail: 'Prix proposés et allocation des OAT françaises.', kind: 'source' }, { label: 'TreasuryDirect, fonctionnement des adjudications', href: 'https://www.treasurydirect.gov/auctions/how-auctions-work/', detail: 'Allocation à prix uniforme et règlement à l’émission.', kind: 'source' }],
    related: ['bid-to-cover', 'primary-dealer', 'prime-de-terme', 'duration', 'courbe-des-taux'],
  },
  'bid-to-cover': {
    articles: [{ label: 'Dette publique : le prix de la sortie', href: '/posts/dette-etats-06-prix-sortie/', kind: 'article' }],
    intuition: "Le bid-to-cover mesure le coussin de demandes autour d'une émission, mais il ne suffit pas sans lire le tail et la répartition entre dealers, directs et indirects.",
    whyNow: "Une offre importante à un prix peu compétitif peut augmenter le ratio sans modifier les titres attribués. Le volume demandé doit être rapproché des conditions de placement.",
    guides: [treasuryGuides[0]],
    datasets: [treasuryDatasets[1], treasuryDatasets[2]],
    signals: treasurySignals.slice(0, 2),
    sources: [{ label: 'U.S. Treasury, définition du bid-to-cover', href: 'https://www.treasurydirect.gov/files/laws-and-regulations/auction-regulations-uoc/auct-reg-gsr-90125.pdf', detail: 'Rapport de montants nominaux et limites de son interprétation.', kind: 'source' }],
    related: ['adjudication', 'primary-dealer', 'prime-de-terme', 'move'],
  },
  'primary-dealer': {
    intuition: "Un dealer peut soumissionner pour son bilan et transmettre les offres de clients. Les statistiques distinguent ces canaux sans retracer la détention ultérieure.",
    whyNow: "Dans un marché plus gros et plus volatil, l'intermédiation obligataire devient elle-même une variable de risque.",
    guides: [treasuryGuides[0]],
    datasets: [treasuryDatasets[1], treasuryDatasets[2]],
    signals: treasurySignals.slice(0, 2),
    sources: [{ label: 'Fed de New York, Primary Dealers', href: 'https://www.newyorkfed.org/markets/primarydealers', detail: 'Statut de contrepartie et participation attendue aux adjudications.', kind: 'source' }, { label: 'TreasuryDirect, catégories de soumissionnaires', href: 'https://www.treasurydirect.gov/help-center/faqs/auction-faqs/', detail: 'Offres pour compte propre et offres de clients.', kind: 'source' }],
    related: ['adjudication', 'bid-to-cover', 'repo', 'basis-trade', 'move'],
  },
  'soumissionnaires-indirects': {
    intuition: "Passer par un intermédiaire décrit le dépôt d'une offre. La résidence du client demande une autre classification.",
    articles: [{ label: 'Dette publique : le premier acheteur', href: '/posts/dette-etats-01-premier-acheteur/', detail: 'Offres, attributions et limites de l’identification des créanciers.', kind: 'article' }],
    sources: [{ label: 'TreasuryDirect, catégories de soumissionnaires', href: 'https://www.treasurydirect.gov/help-center/faqs/auction-faqs/', detail: 'Définition des indirect bidders, qui peuvent être américains ou étrangers.', kind: 'source' }],
    related: ['adjudication', 'primary-dealer', 'bid-to-cover'],
  },
  'courbe-des-taux': {
    intuition: "La courbe sépare niveau des taux, pente et forme. Elle relie politique monétaire, croissance attendue et rémunération du temps.",
    formula: 'pente 10 ans - 2 ans = rendement 10 ans - rendement 2 ans',
    whyNow: "Une courbe qui se repentifie peut signaler un retour du risque de duration plutôt qu'une simple détente monétaire.",
    articles: [treasuryArticles[0], { label: 'Warsh, bilan Fed et QT', href: '/posts/warsh-bilan-qt/', detail: 'Bilan de la Fed, QT et conditions de taux.', kind: 'article' }],
    guides: [treasuryGuides[0], { label: 'Lire le H.4.1 de la Fed', href: '/guides/lire-h41-bilan-fed/', detail: 'Bilan de la Fed et réserves bancaires.', kind: 'guide' }],
    datasets: treasuryDatasets,
    signals: treasurySignals,
    sources: treasurySources.slice(0, 2),
    related: ['prime-de-terme', 'duration', 'move', 'qt', 'ffr'],
  },
  'dominance-fiscale': {
    intuition: "La dominance fiscale apparaît quand le coût politique et budgétaire de la dette réduit la liberté de la banque centrale.",
    whyNow: "Le signal devient plus pertinent quand charge d'intérêt, déficit primaire et refinancement montent en même temps.",
    articles: [treasuryArticles[0]],
    guides: [treasuryGuides[3], treasuryGuides[0]],
    datasets: [treasuryDatasets[1], treasuryDatasets[2]],
    signals: treasurySignals,
    sources: [treasurySources[3], treasurySources[1], treasurySources[0]],
    related: ['prime-de-terme', 'cbo', 'deficit-primaire', 'baseline-budgetaire', 'ffr'],
  },
  'ratio-de-levier': {
    intuition: "Le ratio compare le capital à une exposition prudentielle. Il ne mesure pas la trésorerie immédiatement disponible.",
    formula: 'ratio de levier = fonds propres Tier 1 / mesure des expositions',
    articles: [{ label: 'Dette publique : le prix d’un bilan disponible', href: '/posts/dette-etats-02-bilan-intermediaires/', kind: 'article' }],
    guides: [{ label: 'Lire la solidité d’une banque', href: '/guides/lire-la-solidite-d-une-banque/', kind: 'guide' }],
    sources: [{ label: 'Comité de Bâle, LEV20 : calcul du ratio de levier', href: 'https://www.bis.org/committees/bcbs/basel-framework/standard/lev/20/inforce/2023-01-01/published/2020-03-27', kind: 'source' }],
    related: ['slr', 'cet1'],
  },
  slr: {
    intuition: "Le minimum de 3 % et le coussin eSLR sont distincts. Le coussin du groupe et celui des filiales de dépôt suivent des calibrages différents.",
    articles: [{ label: 'Dette publique : le prix d’un bilan disponible', href: '/posts/dette-etats-02-bilan-intermediaires/', kind: 'article' }],
    sources: [
      { label: 'Fed, FDIC et OCC : règle finale du 25 novembre 2025', href: 'https://www.federalreserve.gov/newsevents/pressreleases/bcreg20251125b.htm', detail: 'Entrée en vigueur et plafond du coussin des filiales de dépôt.', kind: 'source' },
      { label: 'Federal Register, règle finale sur l’eSLR', href: 'https://www.federalregister.gov/documents/2025/12/01/2025-21626/regulatory-capital-rule-modifications-to-the-enhanced-supplementary-leverage-ratio-standards-for-us', detail: 'Minimum SLR, méthode 1 et distinction entre groupes et filiales.', kind: 'source' },
    ],
    related: ['ratio-de-levier', 'g-sib', 'repo'],
  },
  repo: {
    intuition: "Le repo dit comment la dette publique se finance au jour le jour quand elle devient collatéral.",
    formula: 'cash aujourd’hui contre titre, puis rachat selon l’échéance et le prix convenus',
    whyNow: "Le repo relie Treasuries, hedge funds, banques et fonds monétaires. Une tension de collatéral peut transformer un mouvement de taux en problème de liquidité.",
    articles: [{"label": "Dette publique : le dernier acheteur", "href": "/posts/dette-etats-07-dernier-acheteur/", "kind": "article"}, { label: 'Dette publique : la chaîne des garanties', href: '/posts/dette-etats-04-chaine-garanties/', kind: 'article' }, { label: 'Banques : le prix de la photo du 31 décembre', href: '/posts/banques-prix-photo-31-decembre/', kind: 'article' }, treasuryArticles[1], treasuryArticles[2], { label: 'Gilts, repo et levier', href: '/posts/gilts-repo-levier-banque-angleterre/', detail: 'Transmission d’un choc de taux via le financement.', kind: 'article' }, { label: 'Budget russe 2027 : défense, dette et banques', href: '/posts/budget-russe-2027-defense-dette-banques-credit/', kind: 'article' }],
    guides: [treasuryGuides[0], treasuryGuides[2]],
    datasets: treasuryDatasets,
    signals: treasurySignals,
    sources: [treasurySources[0], treasurySources[1], treasurySources[4]],
    related: ['basis-trade', 'haircut-repo', 'srf', 'rrp', 'duration', 'move'],
  },
  rehypothecation: {
    intuition: 'Des créances successives peuvent financer le même portefeuille sans multiplier le nombre de titres sous-jacents.',
    articles: [{ label: 'Dette publique : la chaîne des garanties', href: '/posts/dette-etats-04-chaine-garanties/', kind: 'article' }],
    sources: [
      { label: 'FSB, vulnérabilités des marchés repo, février 2026', href: 'https://www.fsb.org/uploads/P040226.pdf', detail: 'Section 3.1.3 : utilité et interdépendances de la réutilisation.', kind: 'source' },
      { label: 'ESMA, SFTR article 15', href: 'https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/sftr/article-15-reuse-financial-instruments', detail: 'Information, accord préalable et conditions de réutilisation.', kind: 'source' },
      { label: 'ICMA, FAQ sur la réhypothécation', href: 'https://www.icmagroup.org/market-practice-and-regulatory-policy/repo-and-collateral-markets/icma-ercc-publications/frequently-asked-questions-on-repo/10-what-is-rehypothecation-of-collateral/', detail: 'Conventions professionnelles : nantissement, transfert de propriété et titres équivalents.', kind: 'source' },
    ],
    related: ['repo', 'collateral', 'open-repo', 'haircut-repo'],
  },
  'open-repo': {
    intuition: 'Le financement se poursuit tant qu’aucune partie ne le termine selon le préavis prévu.',
    articles: [{ label: 'Dette publique : la chaîne des garanties', href: '/posts/dette-etats-04-chaine-garanties/', kind: 'article' }],
    sources: [
      { label: 'FSB, fonctionnement des repos', href: 'https://www.fsb.org/uploads/P040226.pdf', detail: 'Section 1.1 : repo sans terme fixe et notification.', kind: 'source' },
      { label: 'ICMA, FAQ sur le repo ouvert', href: 'https://www.icmagroup.org/market-practice-and-regulatory-policy/repo-and-collateral-markets/icma-ercc-publications/frequently-asked-questions-on-repo/12-what-is-an-open-repo/', detail: 'Préavis contractuel et distinction avec le renouvellement quotidien.', kind: 'source' },
    ],
    related: ['repo', 'rehypothecation'],
  },
  'haircut-repo': {
    intuition: 'Le pourcentage visible d’une transaction ne suffit pas à décrire la protection du portefeuille.',
    articles: [{ label: 'Dette publique : la chaîne des garanties', href: '/posts/dette-etats-04-chaine-garanties/', kind: 'article' }],
    sources: [
      { label: 'Fed, Proportionate margining for repo transactions', href: 'https://www.federalreserve.gov/econres/notes/feds-notes/proportionate-margining-for-repo-transactions-20250214.html', detail: 'Risques des deux contreparties, haircuts négatifs et compensations de portefeuille.', kind: 'source' },
      { label: 'FICC, règlement GSD du 26 août 2026', href: 'https://files.dtcc.com/download/assets/FICC-GSD%2BRulebook%2B%E2%80%93%2B2026-0826%2BFinal.pdf/b6c07124ceb411f09c9062cd3fe05a01', detail: 'Règle 1 : dénominateur du CIL Required Haircut ; règle 3A : conditions des modifications.', kind: 'source' },
    ],
    related: ['repo', 'collateral', 'decote-de-garantie', 'collateral-in-lieu'],
  },
  'collateral-in-lieu': {
    intuition: 'La chambre obtient une sûreté sur le collatéral existant pour protéger les obligations compensées.',
    articles: [{ label: 'Dette publique : la chaîne des garanties', href: '/posts/dette-etats-04-chaine-garanties/', kind: 'article' }],
    sources: [
      { label: 'SEC, autorisation du service CIL', href: 'https://www.sec.gov/files/rules/sro/ficc/2025/34-104374a.pdf', detail: 'Ordonnance du 12 décembre 2025 : sûreté, substitution de protections et ressources supplémentaires.', kind: 'source' },
      { label: 'FICC, règlement GSD du 26 août 2026', href: 'https://files.dtcc.com/download/assets/FICC-GSD%2BRulebook%2B%E2%80%93%2B2026-0826%2BFinal.pdf/b6c07124ceb411f09c9062cd3fe05a01', detail: 'Règle 3A et annexe CIL : obligations et instructions du dépositaire.', kind: 'source' },
    ],
    related: ['repo', 'collateral', 'ccp', 'haircut-repo'],
  },
  'basis-trade': {
    intuition: "Le basis trade transforme un petit écart de prix en grosse exposition grâce au levier repo.",
    whyNow: "Il peut soutenir la liquidité des Treasuries en temps calme, puis l'assécher si les marges montent ou si le financement devient instable.",
    articles: [{ label: 'Dette publique : les acheteurs à crédit', href: '/posts/dette-etats-03-acheteurs-credit/', kind: 'article' }, treasuryArticles[1], treasuryArticles[2]],
    guides: [treasuryGuides[0], treasuryGuides[2]],
    datasets: treasuryDatasets,
    signals: treasurySignals,
    sources: [
      { label: 'CME, calcul de la base brute sur Treasuries', href: 'https://www.cmegroup.com/education/courses/introduction-to-treasuries/the-basics-of-treasuries-basis', kind: 'source' },
      { label: 'Fed, Quantifying Treasury Cash-Futures Basis Trades', href: 'https://www.federalreserve.gov/econres/notes/feds-notes/quantifying-treasury-cash-futures-basis-trades-20240308.html', detail: 'Résultat après financement, options de livraison et risques du montage.', kind: 'source' },
    ],
    related: ['repo', 'duration', 'move', 'primary-dealer', 'courbe-des-taux', 'future', 'cheapest-to-deliver'],
  },
  'cheapest-to-deliver': {
    intuition: "Le vendeur compare le coût d’acquisition et de portage aux recettes de livraison calculées avec le facteur de conversion.",
    articles: [{ label: 'Dette publique : les acheteurs à crédit', href: '/posts/dette-etats-03-acheteurs-credit/', kind: 'article' }],
    sources: [
      { label: 'CME, facteurs de conversion des futures sur Treasuries', href: 'https://www.cmegroup.com/articles/2024/calculating-us-treasury-futures-conversion-factors.html', kind: 'source' },
      { label: 'Fed, options de livraison et financement du basis trade', href: 'https://www.federalreserve.gov/econres/notes/feds-notes/quantifying-treasury-cash-futures-basis-trades-20240308.html', kind: 'source' },
    ],
    related: ['basis-trade', 'future', 'repo'],
  },
  'swap-spread': {
    intuition: "Une obligation financée et un swap payeur de fixe peuvent couvrir une partie du risque de taux tout en conservant une exposition à leur prix relatif.",
    formula: 'swap spread = taux fixe du swap − rendement de l’obligation comparable',
    articles: [{ label: 'Dette publique : les acheteurs à crédit', href: '/posts/dette-etats-03-acheteurs-credit/', kind: 'article' }],
    guides: [{ label: 'Lire les swaps de taux', href: '/guides/lire-les-swaps-de-taux/', kind: 'guide' }],
    sources: [{ label: 'BIS, positions de valeur relative sur Treasuries et swaps', href: 'https://www.bis.org/publications/qr-202512/sizing-hedge-funds-relative-value-trades-us-treasuries-and-interest-rate-swaps', detail: 'Définition du spread et montage associant repo, obligation et swap payeur de fixe.', kind: 'source' }],
    related: ['repo', 'basis-trade', 'duration'],
  },
  future: {
    intuition: "Le contrat expose aux variations d’un montant de référence, tandis que les espèces circulent par les marges et les règlements.",
    articles: [{ label: 'Dette publique : les acheteurs à crédit', href: '/posts/dette-etats-03-acheteurs-credit/', kind: 'article' }],
    sources: [
      { label: 'CME, définition d’un contrat à terme', href: 'https://www.cmegroup.com/education/courses/introduction-to-futures/definition-of-a-futures-contract', kind: 'source' },
      { label: 'CME, marges sur futures', href: 'https://www.cmegroup.com/education/courses/introduction-to-futures/margin-know-what-is-needed', kind: 'source' },
      { label: 'CME, calcul des règlements en espèces', href: 'https://www.cmegroup.com/clearing/files/CME-Money-Calculations-Futures-and-Options.pdf', kind: 'source' },
      { label: 'CME, échéance et règlement des futures', href: 'https://www.cmegroup.com/education/courses/introduction-to-futures/get-to-know-futures-expiration-and-settlement', kind: 'source' },
    ],
    related: ['marge-initiale', 'marge-de-variation', 'basis-trade'],
  },
  tga: {
    intuition: "Le TGA déplace les réserves bancaires sans changer mécaniquement le bilan de la Fed.",
    formula: 'liquidité nette suivie par les marchés ≈ bilan Fed - TGA - RRP',
    whyNow: "Après une phase d'émission ou de reconstitution du cash du Trésor, le TGA peut drainer les réserves au moment où le marché absorbe déjà plus de dette.",
    articles: [treasuryArticles[2]],
    guides: [treasuryGuides[2], treasuryGuides[0]],
    datasets: [treasuryDatasets[0], treasuryDatasets[1], treasuryDatasets[2]],
    signals: treasurySignals,
    sources: [treasurySources[1], treasurySources[0]],
    related: ['dts', 'rrp', 'liquidite-nette', 'repo', 'prime-de-terme'],
  },
  cbo: {
    intuition: "Le CBO donne le scénario budgétaire de référence qui permet de séparer bruit politique et trajectoire de dette.",
    whyNow: "Ses projections servent à lire la vulnérabilité structurelle, surtout quand les intérêts deviennent une part visible du déficit.",
    articles: [treasuryArticles[0]],
    guides: [treasuryGuides[3]],
    datasets: [treasuryDatasets[1], treasuryDatasets[2]],
    signals: [treasurySignals[0], treasurySignals[2]],
    sources: [treasurySources[3]],
    related: ['baseline-budgetaire', 'deficit-primaire', 'dominance-fiscale', 'prime-de-terme'],
  },
  'form-pf': {"intuition": "Une déclaration réglementaire et une enquête de conjoncture ont des champs et des finalités propres.", "articles": [{"label": "Crédit privé : la Fed observe les nouveaux prêts", "href": "/posts/credit-prive-fed-enquete-nouveaux-prets/", "kind": "article"}], "sources": [{"label": "SEC, Form PF : instructions générales", "href": "https://www.sec.gov/files/formpf.pdf", "detail": "Déclarants, organisation du formulaire, fréquence et informations demandées.", "kind": "source"}, {"label": "SEC/CFTC, proposition Form PF du 20 avril 2026", "href": "https://www.sec.gov/files/rules/proposed/2026/ia-6959.pdf", "detail": "Résumé : nature confidentielle du formulaire. Proposition distincte des règles applicables.", "kind": "source"}], "related": ["credit-prive"]},
  'credit-prive': {
    intuition: "Le contrat du prêt et la structure du véhicule déterminent des droits, des risques et des liquidités différents.",
    formula: 'risque visible ≈ défauts observés + décote de NAV + rachats plafonnés + levier du fonds',
    whyNow: "La montée des défauts, les rachats semi-liquides plafonnés et l’écart entre BDC cotées et fonds privés rendent la liquidité aussi importante que le rendement affiché.",
    articles: [{"label": "Crédit privé : la Fed observe les nouveaux prêts", "href": "/posts/credit-prive-fed-enquete-nouveaux-prets/", "kind": "article"}, ...privateCreditArticles],
    guides: privateCreditGuides,
    datasets: privateCreditDatasets,
    signals: privateCreditSignals,
    sources: [{"label": "Réserve fédérale, U.S. Private Credit Vehicles, 9 novembre 2026", "href": "https://www.federalreserve.gov/econres/notes/feds-notes/u-s-private-credit-vehicles-institutional-structure-and-aggregate-balance-sheets-20261109.html", "detail": "§2 : définition par canal, véhicules et différences de structure.", "kind": "source"}, ...privateCreditSources],
    related: privateCreditRelated,
  },
  at1: {
    intuition: "Un coupon annulé conserve des liquidités ; une conversion ou une réduction du principal absorbe une perte selon les clauses prévues.",
    articles: [{
      label: "UBS : capital de la maison mère et filiales étrangères",
      href: "/posts/ubs-capital-filiales-etrangeres-double-levier/",
      kind: "article"
    }],
    sources: [{
      label: "Comité de Bâle, CAP10",
      href: "https://www.bis.org/committees/bcbs/basel-framework/standard/cap/10/inforce/2019-12-15/published/2020-06-05",
      kind: "source"
    }],
    related: ["cet1", "double-levier"]
  },
  'double-levier': {
    intuition: "La dette reste à rembourser par la maison mère, même si la valeur des actions de sa filiale chute.",
    articles: [{
      label: "UBS : capital de la maison mère et filiales étrangères",
      href: "/posts/ubs-capital-filiales-etrangeres-double-levier/",
      kind: "article"
    }],
    sources: [{
      label: "FINMA, double leverage",
      href: "https://www.finma.ch/en/news/2025/06/20250606-mm-finma-tbtf/",
      kind: "source"
    }],
    related: ["cet1", "at1"]
  },
  'risque-de-reinvestissement': {
    intuition: "Récupérer son capital donne de la liquidité, puis oblige à choisir un nouveau placement. Le taux du prêt remboursé cesse de produire un revenu.",
    formula: 'revenu sur la période = intérêts avant remboursement + revenu du capital replacé + prime éventuelle',
    whyNow: "Le refinancement de prêts privés à une marge plus faible rend ce mécanisme visible, même à taux de référence inchangé.",
    articles: [{ label: 'Crédit privé : les emprunteurs qui peuvent partir', href: '/posts/credit-prive-emprunteurs-refinancement-revenus/', detail: 'Mercer, revenus récurrents et emploi du capital remboursé.', kind: 'article' }],
    sources: [{ label: 'BlackRock Credit Strategies Fund, prospectus 2024', href: 'https://www.sec.gov/Archives/edgar/data/1752019/000119312524242920/d815713d424b3.htm', detail: 'Rubriques Prepayment Risk et Reinvestment Risk, pages 13 et 88.', kind: 'source' }],
    related: ['credit-prive', 'bdc'],
  },
  'ccip': {
    intuition: 'Chaque chaîne tient son propre registre. Un transfert exige de vérifier le message de départ avant de modifier le registre d’arrivée.',
    articles: [{ label: 'CCIP 2.0 : faire circuler les actifs avec leurs règles', href: '/posts/ccip-2-0-actifs-regles-crypto-finance/', kind: 'article' }],
    sources: [{ label: 'Chainlink, architecture de CCIP', href: 'https://docs.chain.link/ccip/concepts/architecture/overview', kind: 'source' }],
    related: ['tokenisation-des-actifs', 'smart-contract'],
  },
  "reglement-atomique": {
    "intuition": "La livraison et le paiement sont liés ; la liquidité nécessaire doit aussi être disponible.",
    "articles": [
      {
        "label": "Tokenisation : qui finance le dimanche ?",
        "href": "/posts/tokenisation-qui-finance-weekend/",
        "kind": "article"
      }
    ],
    "sources": [
      {
        "label": "BRI/CPMI, tokenisation : règlement et risques",
        "href": "https://www.bis.org/publications/tokenisation-context-money-and-other-assets-concepts-and-implications-central-banks.pdf",
        "detail": "Pages 12–13, section 4 et annexe 1 : atomicité, risque en principal et liquidité.",
        "kind": "source"
      }
    ],
    "related": [
      "tokenisation-des-actifs",
      "compensation-nette",
      "oracle-de-prix"
    ]
  },
  "compensation-nette": {
    "intuition": "Le montant net à régler se distingue de la somme des paiements bruts.",
    "articles": [
      {
        "label": "Tokenisation : qui finance le dimanche ?",
        "href": "/posts/tokenisation-qui-finance-weekend/",
        "kind": "article"
      }
    ],
    "sources": [
      {
        "label": "BCE, glossaire : netting",
        "href": "https://www.bankingsupervision.europa.eu/services/glossary/html/glossn.en.html",
        "detail": "Compensation convenue et réduction juridique d’obligations en un montant net bilatéral ou multilatéral.",
        "kind": "source"
      },
      {
        "label": "BRI/CPMI, règlement et besoins de liquidité",
        "href": "https://www.bis.org/publications/tokenisation-context-money-and-other-assets-concepts-and-implications-central-banks.pdf",
        "detail": "Pages 12–13 : liquidité des règlements immédiats, compensation et réemploi des fonds.",
        "kind": "source"
      }
    ],
    "related": [
      "reglement-atomique",
      "tokenisation-des-actifs",
      "ensemble-de-compensation"
    ]
  },
  "oracle-de-prix": {
    "intuition": "Le prix utilisé par le programme et le produit d’une vente sont deux mesures distinctes.",
    "articles": [
      {
        "label": "Tokenisation : qui finance le dimanche ?",
        "href": "/posts/tokenisation-qui-finance-weekend/",
        "kind": "article"
      }
    ],
    "sources": [
      {
        "label": "Duley et al., BIS Bulletin 76 : le problème des oracles",
        "href": "https://www.bis.org/publications/bulletin-76-oracle-problem-and-future-defi",
        "detail": "Importation de données extérieures, sources de prix et dépendance à leur fiabilité.",
        "kind": "source"
      }
    ],
    "related": [
      "facteur-de-sante",
      "tokenisation-des-actifs",
      "reglement-atomique"
    ]
  },
  'tokenisation-des-actifs': {
    intuition: 'Un token peut circuler rapidement tout en restant dépendant d’un émetteur, d’un conservateur et de conditions de remboursement.',
    articles: [{ label: 'Actions tokenisées : derrière les 2 %, une chaîne de crédit', href: '/posts/actions-tokenisees-xstocks-vaults-chaine-credit/', kind: 'article' }, {"label": "Tokenisation : qui finance le dimanche ?", "href": "/posts/tokenisation-qui-finance-weekend/", "kind": "article"}],
    sources: [{ label: 'BRI, système monétaire et financier de nouvelle génération', href: 'https://www.bis.org/publications/aer-2025/next-generation-monetary-financial-system', kind: 'source' }, { label: 'ESMA, qualification des cryptoactifs en instruments financiers', href: 'https://www.esma.europa.eu/sites/default/files/2025-03/ESMA75453128700-1323_Guidelines_on_the_conditions_and_criteria_for_the_qualification_of_CAs_as_FIs.pdf', kind: 'source' }],
    related: ['smart-contract', 'stablecoin', 'reglement-atomique', 'compensation-nette', 'oracle-de-prix'],
  },
  bdc: {
    intuition: "Une BDC cotée donne un prix de marché à son portefeuille. Une BDC non cotée peut offrir des rachats périodiques plafonnés ; les deux formes exposent l’investisseur à des conditions de sortie différentes.",
    formula: 'BDC cotée : prime ou décote = prix de marché / NAV par action - 1',
    whyNow: "Pour lire une exposition au logiciel, il faut distinguer valeur comptable des prêts, prix de l’action et possibilités de retrait.",
    articles: [{ label: 'BCRED : combien de temps pour sortir du crédit privé de Blackstone ?', href: '/posts/bcred-credit-prive-rachat-parts-liquidite/', kind: 'article' }, { label: 'Les banques derrière les prêteurs privés de l’IA', href: '/posts/credit-prive-ia-fonds-banques-financement/', kind: 'article' }, { label: 'Crédit privé : le prix de l’argent à placer', href: '/posts/credit-prive-prix-argent-a-placer/', detail: 'Prêts en non-accrual, bases comptables et financement bancaire des véhicules.', kind: 'article' }, { label: 'Crédit privé : la dette du logiciel face à l’IA', href: '/posts/credit-prive-logiciels-ia-revenus-dette/', detail: 'Expositions BRI, comptes OTF et scénarios pédagogiques.', kind: 'article' }, privateCreditArticles[0], privateCreditArticles[1], privateCreditArticles[4]],
    guides: privateCreditGuides,
    datasets: privateCreditDatasets,
    signals: privateCreditSignals,
    sources: [{ label: 'SEC : les BDC cotées', href: 'https://www.investor.gov/introduction-investing/investing-basics/investment-products/closed-end-funds/publicly-traded-business-development-companies-bdcs', detail: 'Nature des véhicules et différences de structure.', kind: 'source' }, privateCreditSources[0], privateCreditSources[2]],
    related: ['credit-prive', 'nav', 'pik', 'pcdr', 'lbo', 'ndfi'],
  },
  'interval-fund': {
    intuition: "Le fonds à intervalle promet une liquidité périodique sur des actifs qui, eux, ne se vendent pas forcément au même rythme.",
    formula: 'liquidité offerte < liquidité demandée = gating ou file d’attente',
    whyNow: "Les demandes de rachat rendent visible le décalage entre liquidité commerciale et liquidité économique du portefeuille.",
    articles: [privateCreditArticles[1], privateCreditArticles[3], privateCreditArticles[4]],
    guides: [privateCreditGuides[0]],
    datasets: [privateCreditDatasets[1], privateCreditDatasets[2], privateCreditDatasets[3]],
    signals: privateCreditSignals,
    sources: [privateCreditSources[0], privateCreditSources[2], privateCreditSources[3]],
    related: ['credit-prive', 'nav', 'nav-loan', 'lp', 'pik', 'ndfi'],
  },
  nav: {
    intuition: "La NAV privée est moins une photo de marché qu’une estimation administrée. Son utilité dépend de la qualité des marks et de la fréquence des révisions.",
    formula: 'NAV = valeur estimée des actifs - dettes du fonds',
    whyNow: "L’écart entre prix cotés, rachats au pair et marks internes devient un signal de confiance dans la valorisation.",
    articles: [{"label": "Crédit privé : la porte des assureurs", "href": "/posts/credit-prive-porte-assureurs-rated-feeders/", "detail": "Rangs des créances, flux disponibles et traitement prudentiel des rated feeders.", "kind": "article"}, privateCreditArticles[0], privateCreditArticles[3], privateCreditArticles[4]],
    guides: [privateCreditGuides[0]],
    datasets: privateCreditDatasets,
    signals: privateCreditSignals,
    sources: [privateCreditSources[0], privateCreditSources[2]],
    related: ['credit-prive', 'bdc', 'interval-fund', 'nav-loan', 'pik', 'pmr'],
  },
  'nav-loan': {
    intuition: "Le NAV loan ajoute une dette au niveau du fonds, au-dessus des emprunteurs eux-mêmes.",
    formula: 'levier total = dette des sociétés + dette portée par le fonds',
    whyNow: "Quand les sorties augmentent, financer distributions ou rachats par NAV loan peut masquer temporairement la pression de liquidité.",
    articles: [privateCreditArticles[2], privateCreditArticles[4]],
    guides: [privateCreditGuides[0]],
    datasets: privateCreditDatasets,
    signals: privateCreditSignals,
    sources: [privateCreditSources[0], privateCreditSources[2], privateCreditSources[3]],
    related: ['credit-prive', 'nav', 'interval-fund', 'lp', 'lbo', 'spv'],
  },
  pik: {
    intuition: "Les intérêts PIK augmentent la créance au lieu de fournir du cash immédiatement. Les dividendes PIK sont une autre forme de rémunération en titres.",
    formula: 'Sans autre mouvement : dette future = dette initiale + intérêts capitalisés',
    whyNow: "Il faut distinguer un PIK contractuel d’origine d’un report négocié sous contrainte et vérifier la capacité à régler le montant final.",
    articles: [{ label: 'Anthropic : les fournisseurs financent leur client', href: '/posts/anthropic-financement-fournisseurs-ipo/', detail: 'Financement conditionnel des loyers, intérêts capitalisés et recettes du laboratoire.', kind: 'article' }, {"label": "Broadcom, Anthropic et Blackstone : le risque des 63milliards", "href": "/posts/broadcom-anthropic-blackstone-risque-63-milliards/", "kind": "article"}, {"label": "Crédit privé : la porte des assureurs", "href": "/posts/credit-prive-porte-assureurs-rated-feeders/", "detail": "Rangs des créances, flux disponibles et traitement prudentiel des rated feeders.", "kind": "article"}, { label: 'Crédit privé : le prix de l’argent à placer', href: '/posts/credit-prive-prix-argent-a-placer/', detail: 'Intérêts capitalisés, cash reçu et PIK ajouté après la clôture du prêt.', kind: 'article' }, { label: 'Crédit privé : la dette du logiciel face à l’IA', href: '/posts/credit-prive-logiciels-ia-revenus-dette/', detail: 'Calcul des revenus PIK d’OTF et distinction entre revenu et encaissement.', kind: 'article' }, privateCreditArticles[1], privateCreditArticles[2], privateCreditArticles[4], {"label": "Intérêts reportés et financement de l’IA", "href": "/posts/ia-pik-interets-reportes-prix-attente/", "detail": "Contrats, remboursements et scénarios fictifs de capitalisation.", "kind": "article"}],
    guides: [privateCreditGuides[0]],
    datasets: privateCreditDatasets,
    signals: privateCreditSignals,
    sources: [{ label: 'BRI : bulletin 128', href: 'https://www.bis.org/publications/bulletin-128-ai-disruption-private-credit-exposure-software-firms-bdcs.pdf', detail: 'Définition du PIK, note 7.', kind: 'source' }, ...privateCreditSources],
    related: ['credit-prive', 'pcdr', 'pmr', 'lme', 'lbo', 'ebitda'],
  },
  pcdr: {
    intuition: "Comparer des taux exige le même univers, la même période et la même définition du défaut.",
    articles: [privateCreditArticles[1], privateCreditArticles[2]],
    guides: [privateCreditGuides[0]],
    datasets: [privateCreditDatasets[0], privateCreditDatasets[1], privateCreditDatasets[2]],
    signals: privateCreditSignals,
    sources: [{ label: 'Fitch : U.S. Private Credit, Default Rate Methodology', href: 'https://assets.fitchratings.com/downloadFile?reportType=report&sfReport=false&slug=corporate-finance/us-private-credit-default-rate-methodology-30-01-2026', detail: 'Méthode du 30 janvier 2026, pages 1 à 4.', kind: 'source' }],
    related: ['credit-prive', 'pmr', 'pik', 'lme', 'lbo', 'cds'],
  },
  'rate-base': {
    intuition: "La base d'actifs régulée transforme un investissement autorisé en revenus tarifaires : amortissement et rendement sont récupérés auprès des clients selon la décision du régulateur.",
    formula: "besoin de revenu = charges d'exploitation + amortissement + taxes + taux de rendement × base d'actifs",
    whyNow: "Le boom des data centers oblige les commissions à décider si les ouvrages construits pour une grande charge absente restent à la charge du demandeur ou entrent dans les tarifs collectifs.",
    articles: largeLoadArticles,
    datasets: largeLoadDatasets,
    sources: largeLoadSources,
    related: ['actif-echoue', 'take-or-pay', 'capex', 'hyperscaler', 'spv'],
  },
  'actif-echoue': {
    intuition: "Un actif échoué est une dépense encore à rembourser, mais privée trop tôt de l'usage ou des revenus qui devaient la financer.",
    formula: 'coût échoué = coût non amorti - valeur réaffectable - garanties récupérées',
    whyNow: "Une charge de data center retardée, dupliquée ou annulée peut laisser une ligne ou une sous-station sous-utilisée avant son remboursement.",
    articles: largeLoadArticles,
    datasets: largeLoadDatasets,
    sources: largeLoadSources,
    related: ['rate-base', 'take-or-pay', 'capex', 'hyperscaler', 'vrg'],
  },
  'take-or-pay': {
    intuition: "Le take-or-pay facture la réservation, pas seulement l'usage. Il transforme le risque de volume du réseau en obligation de crédit du client.",
    whyNow: "Les nouveaux tarifs pour grandes charges emploient des paiements minimaux, des durées longues et du collatéral pour filtrer les demandes spéculatives.",
    articles: [...largeLoadArticles, {"label": "GPU à crédit : le prix de la quatrième année", "href": "/posts/gpu-credit-prix-quatrieme-annee/", "detail": "Contrats, recettes au renouvellement et scénarios pédagogiques de dette.", "kind": "article"}],
    datasets: largeLoadDatasets,
    sources: [...largeLoadSources, {"label": "Morningstar DBRS, Lambda Compute I", "href": "https://dbrs.morningstar.com/research/490455/morningstar-dbrs-assigns-credit-ratings-of-a-low-to-lambda-compute-i-llc", "detail": "Analyse du 2 octobre 2026 : engagements de capacité take-or-pay, risques de contrepartie et de service. Opinion de crédit attribuée.", "kind": "source"}],
    related: ['rate-base', 'actif-echoue', 'hyperscaler', 'spv', 'vrg', 'dscr', 'ddtl'],
  },
  rwa: {
    intuition: "Un RWA ne rend pas l’actif réel magique : il ajoute une couche tokenisée à une chaîne juridique, comptable et opérationnelle déjà fragile.",
    formula: 'valeur du token = droit on-chain + titre off-chain + exécution juridique',
    whyNow: "La tokenisation progresse plus vite que la preuve juridique et opérationnelle, surtout quand le rendement stablecoin attire le capital.",
    articles: [stablecoinArticles[0], stablecoinArticles[2]],
    guides: [stablecoinGuides[2], stablecoinGuides[3], stablecoinGuides[0]],
    datasets: stablecoinDatasets,
    signals: stablecoinSignals,
    sources: [stablecoinSources[0], stablecoinSources[2]],
    related: rwaRelated,
  },
  'immobilier-tokenise': {
    intuition: "Le token immobilier ne vaut que si la propriété, les flux de loyers et les droits du porteur suivent hors chaîne.",
    formula: 'risque RWA = token liquide + actif illiquide + droit local',
    whyNow: "Les incidents de propriété et de liquidation montrent que le registre blockchain ne remplace pas les titres fonciers ni la gouvernance juridique.",
    articles: [stablecoinArticles[0]],
    guides: [stablecoinGuides[2], stablecoinGuides[0]],
    datasets: stablecoinDatasets,
    signals: stablecoinSignals,
    sources: [stablecoinSources[2]],
    related: ['rwa', 'stablecoin', 'tvl', 'dao', 'spv', 'reglement-atomique'],
  },
  stablecoin: {
    intuition: "Un stablecoin est une promesse de parité. Le risque se loge dans la réserve, le droit au remboursement, les intermédiaires et les usages géopolitiques.",
    formula: 'parité durable = actifs liquides + droit au rachat + supervision + confiance opérationnelle',
    whyNow: "Les stablecoins deviennent une plomberie dollar parallèle : réserve en T-bills, paiements cross-border, sanctions, DeFi et régulation américaine se croisent.",
    articles: [{"label": "Stablecoins : le partage du revenu des réserves", "href": "/posts/stablecoins-remuneration-reserves-occ-circle-coinbase/", "detail": "Circle, Coinbase, droits du détenteur et conditions de rémunération.", "kind": "article"}, { label: 'Flotte fantôme russe : les recettes du pétrole et le réseau A7', href: '/posts/flotte-fantome-paiements-a7-a7a5-petrole/', detail: 'Circulation du jeton A7A5, exposition aux réserves et contrôle du contrat.', kind: 'article' }, { label: 'Stablecoins : calcul des gains et calendrier fiscal', href: '/posts/stablecoins-fiscalite-calcul-plus-values/', detail: 'Projet français, prix de revient et utilisation annuelle des pertes.', kind: 'article' }, { label: 'USD1 : qui reçoit les intérêts des réserves ?', href: '/posts/usd1-trump-taux-interets-reserves-beneficiaires/', detail: 'Droits du porteur, revenus de BitGo et intérêts économiques déclarés de la famille Trump.', kind: 'article' }, { label: 'Stablecoin : du token au dollar disponible', href: '/posts/stablecoin-reserves-delai-remboursement-dollar/', detail: 'Réserves, frais, délai de remboursement et droits selon le guichet.', kind: 'article' }, { label: 'Pétrole iranien et USDT', href: '/posts/petrole-iranien-usdt-tether-saisie/', detail: 'Gel, saisie et pouvoirs conservés par Tether.', kind: 'article' }, ...stablecoinArticles],
    guides: stablecoinGuides,
    datasets: stablecoinDatasets,
    signals: stablecoinSignals,
    sources: [...stablecoinSources, { label: 'Fed : projet du 29 septembre 2026', href: 'https://www.govinfo.gov/content/pkg/FR-2026-09-29/pdf/2026-19860.pdf', detail: 'Réserve, capacité de mobilisation et remboursement, §§247.11–247.12.', kind: 'source' }, { label: 'GAFI : stablecoins et portefeuilles autonomes', href: 'https://www.fatf-gafi.org/en/publications/Virtualassets/targeted-report-stablecoins-unhosted-wallets.html', detail: 'Risques et contrôles proportionnés, rapport du 3 mars 2026.', kind: 'source' }],
    related: stablecoinRelated,
  },
  usdt: {
    intuition: "Détenir les clés d’un portefeuille USDT laisse subsister les règles du jeton et les pouvoirs de son émetteur.",
    whyNow: "La plainte américaine du 14 septembre 2026 sur des fonds présumés liés au pétrole iranien décrit une saisie par destruction et remplacement des jetons.",
    articles: [{ label: 'Stablecoin : du token au dollar disponible', href: '/posts/stablecoin-reserves-delai-remboursement-dollar/', detail: 'Réserves, frais, délai de remboursement et droits selon le guichet.', kind: 'article' }, { label: 'Pétrole iranien et USDT', href: '/posts/petrole-iranien-usdt-tether-saisie/', detail: 'Gel, saisie et pouvoirs conservés par Tether.', kind: 'article' }, stablecoinArticles[1]],
    guides: [stablecoinGuides[0], stablecoinGuides[2]],
    datasets: stablecoinDatasets,
    signals: stablecoinSignals,
    sources: [...stablecoinSources, { label: 'Tether : frais du guichet direct', href: 'https://tether.to/en/fees/', detail: 'Minimum et frais de remboursement, consultés le 30 septembre 2026.', kind: 'source' },
      { label: 'Tether : conditions des jetons', href: 'https://tether.to/en/legal/', detail: 'Sections 2 et 4.1 : gel, réserves et conditions du remboursement direct.', kind: 'source' },
      { label: 'Plainte du parquet de Manhattan', href: 'https://www.justice.gov/usao-sdny/media/1461216/dl', detail: '14 septembre 2026, p. 3, note 1 : mécanisme de saisie prévu.', kind: 'source' },
    ],
    related: ['stablecoin', 't-bill', 'usdc', 'rlusd', 'ofac', 'fincen', 'bsa', 'cips'],
  },
  usdc: {
    intuition: "Le détenteur doit identifier l’entité et la procédure par lesquelles ses USDC peuvent devenir des dollars sur son compte bancaire.",
    whyNow: "Le classement annoncé par l’ABE le 14 octobre 2026 prévoit une supervision partagée avec l’ACPR à partir du 12 novembre. La documentation de Circle décrit séparément des reports possibles si les réserves ne peuvent pas être rééquilibrées ; aucune activation de ce mécanisme n’est établie ici.",
    articles: [{"label": "Stablecoins : le partage du revenu des réserves", "href": "/posts/stablecoins-remuneration-reserves-occ-circle-coinbase/", "detail": "Circle, Coinbase, droits du détenteur et conditions de rémunération.", "kind": "article"}, { label: 'USDC : les réserves doivent suivre le jeton', href: '/posts/usdc-reserves-suivre-jeton-mica/', detail: 'Supervision européenne, réserves entre émetteurs et remboursement sous tension.', kind: 'article' }, { label: 'Stablecoin : du token au dollar disponible', href: '/posts/stablecoin-reserves-delai-remboursement-dollar/', detail: 'Réserves, frais, délai de remboursement et droits selon le guichet.', kind: 'article' }, stablecoinArticles[2]],
    guides: [stablecoinGuides[0], stablecoinGuides[3]],
    datasets: stablecoinDatasets,
    signals: stablecoinSignals,
    sources: [
      { label: 'ABE : classement significatif d’USDC', href: 'https://www.eba.europa.eu/publications-and-media/press-releases/eba-classifies-usdc-first-significant-e-money-token-european-union', detail: '14 octobre 2026 : partage de supervision à partir du 12 novembre ; communiqué officiel intégral consulté.', kind: 'source' },
      { label: 'Circle France : remboursement MiCA', href: 'https://www.circle.com/legal/mica-redemption-policy', detail: '15 septembre 2026, §§1.4, 4.2 et 8 : accès, traitement conditionnel et reports possibles avant un plan de crise.', kind: 'source' },
      { label: 'Circle France : livre blanc USDC', href: 'https://www.circle.com/legal/mica-usdc-whitepaper', detail: 'Amendement du 15 septembre 2026, F.1(5) et F.4(1.4) : rééquilibrage et limites temporaires déclarés par l’émetteur.', kind: 'source' },
      { label: 'Circle : USDC Terms hors EEE', href: 'https://www.circle.com/legal/usdc-terms', detail: '15 octobre 2026, §2, hors EEE : remboursement direct sous réserve d’un compte Circle Mint admissible et en règle ; aucun droit du détenteur aux intérêts des réserves.', kind: 'source' },
      { label: 'FSB : vulnérabilités transfrontalières', href: 'https://www.fsb.org/uploads/P121026-2.pdf', detail: '12 octobre 2026, pp. 2–5 : mobilité des réserves et limites des données, sans constat de défaillance d’un émetteur.', kind: 'source' },
    ],
    related: ['stablecoin', 'genius', 'ppsi', 't-bill', 'emt', 'mica', 'occ'],
  },
  ppsi: {
    intuition: "Le PPSI transforme l’émetteur de stablecoin en acteur explicitement supervisé, avec réserve, audit et obligations AML.",
    formula: 'régime PPSI prévu par GENIUS = agrément + réserve admissible + contrôles + conformité BSA',
    whyNow: "Le statut d’émetteur agréé devient la frontière entre dollar tokenisé réglementé et émission offshore plus opaque.",
    articles: stablecoinArticles.slice(0, 2),
    guides: [stablecoinGuides[0], stablecoinGuides[1]],
    datasets: stablecoinDatasets,
    signals: stablecoinSignals,
    sources: [stablecoinSources[0], stablecoinSources[1], stablecoinSources[2], { label: 'GENIUS Act, loi promulguée', href: 'https://www.congress.gov/119/plaws/publ27/PLAW-119publ27.pdf', detail: 'Articles 2, 3 et 20 : statut PPSI, émission et entrée en vigueur.', kind: 'source' }],
    related: ['stablecoin', 'genius', 'occ', 'fincen', 'bsa', 't-bill', 'usdc'],
  },
  genius: {
    intuition: "Le GENIUS Act définit la plomberie légale du stablecoin de paiement aux États-Unis.",
    whyNow: "Il déplace le risque de la question technique vers la qualité de la réserve, la surveillance, les conflits d’intérêts et l’application concrète.",
    articles: stablecoinArticles.slice(0, 2),
    guides: [stablecoinGuides[0], stablecoinGuides[1]],
    datasets: stablecoinDatasets,
    signals: stablecoinSignals,
    sources: [stablecoinSources[0], stablecoinSources[1], { label: 'GENIUS Act, loi promulguée', href: 'https://www.congress.gov/119/plaws/publ27/PLAW-119publ27.pdf', detail: 'Article 20 : date d’entrée en vigueur distincte de la promulgation.', kind: 'source' }],
    related: ['stablecoin', 'ppsi', 'occ', 'fincen', 'bsa', 't-bill', 'wlfi'],
  },
  wti: {
    intuition: "Le WTI lit le marché américain du brut, avec une forte sensibilité aux stocks, au raffinage et aux contraintes de logistique intérieure.",
    formula: 'stress pétrole = prix spot + structure de courbe + stocks + positionnement',
    whyNow: "Après un choc géopolitique, l’écart entre WTI, Brent et stocks dit si la tension est locale, mondiale ou surtout financière.",
    articles: [energyArticles[0], energyArticles[1], energyArticles[2]],
    guides: [energyGuides[0]],
    datasets: energyDatasets,
    signals: energySignals,
    sources: [energySources[0], energySources[1]],
    related: energyRelated,
  },
  brent: {
    intuition: "Le Brent est le prix mondial marginal du brut. Il réagit plus directement aux chocs de routes maritimes, OPEP+ et demande asiatique.",
    formula: 'prime géopolitique ≈ Brent stressé - prix compatible avec stocks et demande',
    whyNow: "La normalisation post-Ormuz et les réserves chinoises rendent le Brent utile pour séparer rareté physique et prime de risque.",
    articles: energyArticles,
    guides: [energyGuides[0]],
    datasets: energyDatasets,
    signals: energySignals,
    sources: energySources,
    related: energyRelated,
  },
  ccp: {
    intuition: "La contrepartie centrale réduit le risque qu’un défaut se propage, mais transforme les pertes de marché en appels de cash et de collatéral.",
    formula: 'protection contrepartie = marge initiale + marge de variation + ressources de défaut',
    whyNow: "Quand le pétrole devient plus volatil, la solidité de la compensation dépend aussi de la capacité des clients et des banques à fournir la liquidité à temps.",
    articles: [{ label: 'Dette publique : l’heure de l’appel de marge', href: '/posts/dette-etats-05-appels-marge/', kind: 'article' }, energyArticles[5]],
    guides: marginGuides,
    datasets: energyDatasets,
    signals: energySignals,
    sources: marginSources,
    related: ['appel-de-marge', 'marge-initiale', 'marge-de-variation', 'membre-compensateur', 'brent', 'future', 'repo'],
  },
  'appel-de-marge': {
    intuition: "Un appel de marge précise les ressources à apporter selon le contrat. Le paiement peut être exigible avant un encaissement attendu sur une autre position.",
    formula: 'à chaque échéance : relais = max(0, espèces dues cumulées - ressources en espèces cumulées disponibles à cette date)',
    whyNow: "Un producteur court futures peut gagner sur son brut physique et devoir néanmoins avancer du cash avant le règlement de sa cargaison.",
    articles: [{ label: 'Dette publique : l’heure de l’appel de marge', href: '/posts/dette-etats-05-appels-marge/', kind: 'article' }, energyArticles[5]],
    guides: marginGuides,
    datasets: energyDatasets,
    signals: energySignals,
    sources: marginSources,
    related: ['marge-initiale', 'marge-de-variation', 'membre-compensateur', 'ccp', 'brent', 'open-interest', 'risque-de-contrepartie'],
  },
  'marge-initiale': {
    intuition: "La marge initiale est un coussin contre une perte future possible pendant la liquidation d’un défaut, pas le règlement de la perte du jour.",
    formula: 'marge initiale = risque potentiel sur la période de liquidation, après compensations reconnues',
    whyNow: "La volatilité peut relever ce coussin au moment même où les participants doivent déjà financer leurs pertes quotidiennes.",
    articles: [{ label: 'Dette publique : l’heure de l’appel de marge', href: '/posts/dette-etats-05-appels-marge/', kind: 'article' }, energyArticles[5]],
    guides: marginGuides,
    datasets: energyDatasets,
    signals: energySignals,
    sources: marginSources,
    related: ['appel-de-marge', 'marge-de-variation', 'membre-compensateur', 'ccp', 'brent'],
  },
  'marge-de-variation': {
    intuition: "La marge de variation suit les gains et pertes depuis la dernière valorisation. Son paiement peut précéder un encaissement attendu ailleurs.",
    formula: 'pour un contrat linéaire : marge de variation ≈ variation du prix × taille du contrat × nombre de contrats',
    whyNow: "Sur une couverture courte de pétrole, une hausse du baril peut produire un décaissement immédiat avant que la cargaison physique ne soit payée.",
    articles: [{ label: 'Dette publique : l’heure de l’appel de marge', href: '/posts/dette-etats-05-appels-marge/', kind: 'article' }, energyArticles[5]],
    guides: marginGuides,
    datasets: energyDatasets,
    signals: energySignals,
    sources: marginSources,
    related: ['appel-de-marge', 'marge-initiale', 'membre-compensateur', 'ccp', 'brent'],
  },
  'membre-compensateur': {
    intuition: "Le membre compensateur est le pont entre le client et la chambre. Il transmet les marges et reste responsable du règlement envers la CCP.",
    whyNow: "Si le client manque de cash, la tension remonte vers la banque qui assure à la fois la compensation et, parfois, son financement.",
    articles: [energyArticles[5]],
    guides: marginGuides,
    datasets: energyDatasets,
    signals: energySignals,
    sources: marginSources,
    related: ['appel-de-marge', 'marge-initiale', 'marge-de-variation', 'ccp', 'brent'],
  },
  chokepoint: {
    intuition: "L’exposition à un passage ne mesure pas une perte de production. Un détour peut maintenir les livraisons en mobilisant davantage de navires, de temps et de financement.",
    whyNow: "Dans le Bulletin 138 publié par la BRI le 15 octobre 2026, les auteurs soulignent que les stocks et la substitution peuvent amortir les effets sur la production tout en renchérissant les intrants. Leur efficacité dépend de la durée du choc et des solutions réellement disponibles.",
    articles: [{ label: 'Ormuz : le pari des cinq navires', href: '/posts/ormuz-engrais-pari-cinq-navires/', detail: 'Passage proposé pour les engrais, composition des cargaisons et calendrier des cultures.', kind: 'article' }, { label: 'Détroits : le prix des jours gagnés', href: '/posts/detroits-prix-des-jours-gagnes/', detail: 'Stocks utilisables, détours et financement de l’attente ; observations distinctes des scénarios.', kind: 'article' }, energyArticles[2], energyArticles[3], energyArticles[4]],
    guides: [energyGuides[0]],
    datasets: energyDatasets,
    signals: energySignals,
    sources: [
      { label: 'BRI, Bulletin 138', href: 'https://www.bis.org/publications/bulletin-138-chokepoint-disruptions-and-their-macroeconomic-consequences', detail: '15 octobre 2026 : stocks, substitution et coûts des perturbations. Analyse des auteurs, distincte d’une prévision pour l’épisode actuel.', kind: 'source' },
      { label: 'Nature Communications, dépendances maritimes', href: 'https://www.nature.com/articles/s41467-025-65403-w', detail: '24 novembre 2025 : réseau de routes, expositions multiples et risques modélisés. L’exposition ne constitue pas une perte observée.', kind: 'source' },
      { label: 'EIA, STEO d’octobre 2026', href: 'https://www.eia.gov/outlooks/steo/report/global_oil.php', detail: '6 octobre 2026 : interruption temporaire de l’oléoduc Est-Ouest et dépendances des routes de contournement. URL mise à jour à chaque édition.', kind: 'source' },
    ],
    related: ['brent', 'wti', 'gnl', 'ttf', 'vlsfo', 'irgc', 'mou', 'stockage-flottant'],
  },
  ttf: {
    intuition: "Le TTF capte le prix marginal du gaz européen, souvent fixé par le GNL disponible.",
    whyNow: "Un choc sur routes maritimes ou GNL asiatique peut atteindre l’Europe par le prix marginal même sans rupture physique directe.",
    articles: [energyArticles[3], energyArticles[4]],
    guides: [energyGuides[0]],
    datasets: energyDatasets,
    signals: energySignals,
    sources: [energySources[0], energySources[2]],
    related: ['gnl', 'chokepoint', 'brent', 'vlsfo', 'wfp', 'fao'],
  },
  opep: {
    intuition: "L’OPEP coordonne une partie de l’offre, mais son pouvoir réel dépend de la discipline interne et de la demande marginale.",
    whyNow: "Quand la demande chinoise ralentit ou puise dans ses stocks, la capacité de l’OPEP à soutenir le prix devient observable.",
    articles: [energyArticles[0], energyArticles[1], energyArticles[2]],
    guides: [energyGuides[0]],
    datasets: energyDatasets,
    signals: energySignals,
    sources: [energySources[0], energySources[1]],
    related: ['opep-2', 'brent', 'wti', 'spr', 'stockage-flottant', 'chokepoint'],
  },
  'opep-2': {
    intuition: "OPEP+ ajoute des producteurs non membres, dont la Russie, et rend la lecture de l’offre plus politique.",
    whyNow: "Les hausses ou coupes coordonnées changent l’équilibre entre stocks, discipline d’offre et prime géopolitique.",
    articles: [energyArticles[0], energyArticles[2]],
    guides: [energyGuides[0]],
    datasets: energyDatasets,
    signals: energySignals,
    sources: [energySources[0], energySources[1]],
    related: ['opep', 'brent', 'wti', 'spr', 'stockage-flottant'],
  },
  'ticket-de-stockage': {
    intuition: 'Une cuve peut couvrir des obligations de plusieurs opérateurs si les droits sont réservés sans double emploi.',
    articles: [{ label: 'Réserves pétrolières : les propriétaires du secours', href: '/posts/reserves-petrolieres-propriete-sagess-financement/', kind: 'article' }],
    sources: [
      { label: 'AIE, méthodologie des tickets de stockage', href: 'https://www.iea.org/data-and-statistics/data-tools/oil-stocks-of-iea-countries', kind: 'source' },
      { label: 'Code de la défense, D1336-52', href: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000031946360', kind: 'source' },
    ],
    related: ['spr'],
  },
  backwardation: {
    intuition: 'La disponibilité immédiate du pétrole peut avoir une valeur supérieure à celle d’une livraison future.',
    articles: [{ label: 'Réserves pétrolières : les contrats qui ouvrent les vannes', href: '/posts/reserves-petrolieres-ventes-echanges-attribution/', kind: 'article' }],
    sources: [{ label: 'CME, contango et backwardation', href: 'https://www.cmegroup.com/education/courses/introduction-to-ferrous-metals/what-is-contango-and-backwardation', kind: 'source' }],
    related: ['contango', 'spr'],
  },
  lc: {
    intuition: 'La banque promet un paiement sous conditions ; l’émission de la garantie et son appel sont deux étapes distinctes.',
    articles: [{"label": "Les banques européennes derrière la dette de l’IA", "href": "/posts/banques-europeennes-ia-contrats-expositions/", "kind": "article"}, { label: 'Réserves pétrolières : les garanties de l’acheteur', href: '/posts/reserves-petrolieres-ventes-echanges-attribution/', detail: 'Clause de vente historique de 2019, distincte des échanges de 2026.', kind: 'article' }, { label: 'Financer une cargaison de pétrole', href: '/posts/les-banquiers-du-baril-1-financement-cargaison-petrole/', kind: 'article' }],
    sources: [{ label: 'DOE, clauses de vente en vigueur au 1er mars 2019, C.21', href: 'https://www.energy.gov/sites/default/files/2025-06/Appendix%20A%20to%20Part%20625_%20Title%2010%20%28in%20effect%20on%203-01-2019%29.pdf', detail: 'Lettre de crédit standby initiale de 100 % de la valeur du contrat. Ne fixe pas les conditions des échanges de 2026.', kind: 'source' }],
    related: ['spr'],
  },
  "transmission-des-prix": {"intuition": "Répercussion des coûts dans les prix de vente.", "articles": [{"label": "Réserves pétrolières : du marché au prix du plein", "href": "/posts/reserves-petrolieres-transmission-prix-pompe/", "kind": "article"}], "sources": [{"label": "Banque de France, résultats publiés le 14 octobre 2021", "href": "https://www.banque-france.fr/fr/publications-et-statistiques/publications/quelle-transmission-des-prix-du-petrole-aux-prix-des-carburants", "kind": "source"}], "related": ["spr"]},
  "contrefactuel": {"intuition": "Résultat estimé en l’absence d’une intervention.", "articles": [{"label": "Réserves pétrolières : du marché au prix du plein", "href": "/posts/reserves-petrolieres-transmission-prix-pompe/", "kind": "article"}, {"label": "Dutreil : transmission des fortunes familiales", "href": "/posts/dutreil-transmission-fortunes-familiales/", "kind": "article"}, {"label": "Budget 2027 : les revenus face au scénario de référence", "href": "/posts/budget-2027-repartition-effort-risque/", "kind": "article"}, {"label": "Cum-cum : pertes estimées et impôts récupérés", "href": "/posts/cumcum-03-facture-fiscale/", "kind": "article"}], "sources": [{"label": "Kilian et Zhou, Dallas Fed Working Paper 1916, version du 19 décembre 2019", "href": "https://www.dallasfed.org/research/papers/2019/wp1916", "kind": "source"}], "related": ["spr"]},
  spr: {
    intuition: "Un stock amortit une interruption quand le pétrole peut être sorti, acheminé et transformé à temps. Une promesse de remboursement organise sa disponibilité future.",
    formula: 'couverture théorique (jours) = volume mobilisable (barils) / manque à couvrir (barils par jour)',
    whyNow: "L’offre américaine de septembre 2026 comporte des fenêtres de retour allant jusqu’en 2029. La prime en barils doit se lire avec le calendrier et les capacités logistiques.",
    articles: [{ label: 'Les réserves de pétrole achètent du temps', href: '/posts/petrole-reserves-strategiques-prets-temps/' }, { label: 'Réserves pétrolières : le chemin jusqu’au diesel', href: '/posts/reserves-petrolieres-brut-diesel-contenu-delais/' }, { label: 'Réserves pétrolières : les kilomètres qui restent', href: '/posts/reserves-petrolieres-logistique-dernier-kilometre/' }, { label: 'Réserves pétrolières : la raffinerie impose son rythme', href: '/posts/reserves-petrolieres-raffinage-capacites-maintenance/' }, { label: 'Réserves pétrolières : les contrats qui ouvrent les vannes', href: '/posts/reserves-petrolieres-ventes-echanges-attribution/', kind: 'article' }, { label: 'Réserves pétrolières : du marché au prix du plein', href: '/posts/reserves-petrolieres-transmission-prix-pompe/', kind: 'article' }, energyArticles[0], energyArticles[1]],
    guides: [energyGuides[0]],
    datasets: energyDatasets,
    signals: energySignals,
    sources: [
      { label: 'DOE, ventes et échanges de la SPR', href: 'https://www.energy.gov/hgeo/opr/spr-sales-and-exchanges' },
      { label: 'AIE, systèmes de stocks d’urgence', href: 'https://www.iea.org/about/oil-security-and-emergency-response' },
      energySources[0],
    ],
    related: ['brent', 'wti', 'stockage-flottant', 'opep', 'opep-2', 'chokepoint', 'ticket-de-stockage'],
  },
  u3o8: {
    intuition: "U3O8 est le point de départ marchand du cycle nucléaire, mais pas le goulot final.",
    formula: 'combustible nucléaire = mine + conversion + enrichissement + fabrication',
    whyNow: "Le prix du minerai attire l’attention, alors que conversion et enrichissement peuvent devenir les contraintes déterminantes.",
    articles: uraniumArticles,
    guides: uraniumGuides,
    datasets: energyDatasets,
    signals: energySignals,
    sources: [energySources[0], energySources[2]],
    related: uraniumRelated,
  },
  uf6: {
    intuition: "UF6 est le passage obligé entre minerai et enrichissement. Sans conversion disponible, le yellowcake ne devient pas combustible.",
    whyNow: "La conversion est un marché plus étroit que le minerai, donc plus sensible aux retards industriels et aux sanctions.",
    articles: [uraniumArticles[0]],
    guides: [uraniumGuides[0]],
    datasets: energyDatasets,
    signals: energySignals,
    sources: [energySources[0], energySources[2]],
    related: ['u3o8', 'swu', 'haleu', 'smr', 'hyperscaler'],
  },
  swu: {
    intuition: "Le SWU mesure l’effort industriel qui sépare les isotopes. C’est le vrai langage du goulot d’enrichissement.",
    formula: 'besoin SWU = enrichissement cible + quantité de combustible + teneur des tails',
    whyNow: "La concentration de capacité d’enrichissement rend le risque géopolitique plus aigu que le seul prix du minerai.",
    articles: [uraniumArticles[0]],
    guides: [uraniumGuides[0]],
    datasets: energyDatasets,
    signals: energySignals,
    sources: [energySources[0], energySources[2]],
    related: ['u3o8', 'uf6', 'haleu', 'smr', 'capex'],
  },
  haleu: {
    intuition: "HALEU est le carburant avancé qui concentre promesse nucléaire et dépendance de chaîne industrielle.",
    whyNow: "Les projets dont le réacteur exige du HALEU doivent sécuriser leurs livraisons auprès de capacités encore limitées.",
    articles: [uraniumArticles[0]],
    guides: [uraniumGuides[0]],
    datasets: energyDatasets,
    signals: energySignals,
    sources: [energySources[0], energySources[2]],
    related: ['swu', 'uf6', 'u3o8', 'smr', 'hyperscaler', 'capex'],
  },
  smr: {
    intuition: "Le SMR est une option industrielle sur l’électricité bas-carbone, mais son calendrier reste plus lent que la demande des data centers.",
    formula: 'risque SMR = délai industriel + combustible disponible + coût du capital',
    whyNow: "La demande électrique de l’IA met le nucléaire en avant avant que les premiers déploiements commerciaux ne soient réellement disponibles.",
    articles: [uraniumArticles[0]],
    guides: [uraniumGuides[0]],
    datasets: energyDatasets,
    signals: energySignals,
    sources: [energySources[0], energySources[2]],
    related: ['haleu', 'swu', 'uf6', 'u3o8', 'hyperscaler', 'capex'],
  },
  'yen-carry': {
    intuition: "Le yen carry finance des actifs risqués avec une devise à faible coût. Le risque n’est pas le niveau du yen, mais la vitesse du débouclage.",
    formula: 'carry brut ≈ rendement actif acheté - coût de financement en yen - coût de couverture',
    whyNow: "BoJ plus restrictive, menace d’intervention et volatilité FX peuvent forcer des positions à se refermer ensemble.",
    articles: yenCarryArticles,
    guides: yenCarryGuides,
    datasets: yenCarryDatasets,
    signals: yenCarrySignals,
    sources: yenCarrySources,
    related: yenCarryRelated,
  },
  jgb: {
    intuition: "Le Japon peut emprunter à un taux différent en remettant exactement la même obligation aux enchères. Les acheteurs ajustent le prix qu’ils sont prêts à payer.",
    articles: [
      { label: 'Qui fixe le prix de la dette japonaise ?', href: '/posts/japon-prix-dette/', kind: 'article' },
      { label: 'Les obligations des assureurs-vie japonais', href: '/posts/japon-fin-argent-gratuit-bilans-assureurs-vie/', kind: 'article' },
    ],
    sources: [
      { label: 'Ministère japonais des Finances, marché primaire', href: 'https://www.mof.go.jp/english/policy/jgbs/publication/debt_management_report/2026/esaimu2026-1-1.pdf#page=17', detail: 'Règles des adjudications et des réouvertures, rapport 2026.', kind: 'source' },
      { label: 'Répartition des détenteurs de la dette japonaise', href: 'https://www.mof.go.jp/english/policy/jgbs/publication/newsletter/jgb2026_11e.pdf#page=16', detail: 'Bulletin de novembre 2026, ventilation des obligations et des bons à fin juin.', kind: 'source' },
    ],
    related: ['boj', 'adjudication', 'coupon-obligataire', 'reouverture-obligataire', 'future'],
  },
  boj: {
    intuition: "La BoJ fixe le prix de départ du carry en yen et influence la tolérance mondiale au financement bon marché.",
    whyNow: "Un changement de ton de la BoJ peut transformer une position de portage rentable en risque de change et de liquidité.",
    articles: [yenCarryArticles[0]],
    guides: yenCarryGuides,
    datasets: yenCarryDatasets,
    signals: yenCarrySignals,
    sources: [yenCarrySources[0], yenCarrySources[3]],
    related: ['yen-carry', 'mof', 'cot', 'ffr', 'move', 'bce'],
  },
  mof: {
    intuition: "Le MoF décide des interventions de change japonaises. Il ne change pas toujours le régime, mais il peut changer le rythme du débouclage.",
    whyNow: "Quand USD/JPY teste des zones politiquement sensibles, le risque d’intervention devient une variable de marché.",
    articles: [yenCarryArticles[0]],
    guides: yenCarryGuides,
    datasets: yenCarryDatasets,
    signals: yenCarrySignals,
    sources: [yenCarrySources[0]],
    related: ['yen-carry', 'boj', 'cot', 'future', 'open-interest'],
  },
  cot: {
    intuition: "Le COT donne une photographie retardée du positionnement futures. Il ne prédit pas seul, mais il montre où le marché est chargé.",
    formula: 'risque de débouclage = positionnement extrême + catalyseur FX + volatilité',
    whyNow: "Sur le yen, un positionnement très consensuel devient dangereux quand la BoJ, le MoF ou la Fed changent le régime de taux.",
    articles: [yenCarryArticles[0]],
    guides: [yenCarryGuides[0]],
    datasets: yenCarryDatasets,
    signals: yenCarrySignals,
    sources: [yenCarrySources[1]],
    related: ['yen-carry', 'cftc', 'future', 'open-interest', 'boj', 'mof'],
  },
};

export const glossarySections = rawGlossarySections.map((section) => {
  const sectionSlug = slugifyGlossary(section.titre);
  return {
    ...section,
    slug: sectionSlug,
    entries: section.entries.map((entry): GlossaryEntry => {
      const slug = uniqueSlug(entry.sigle);
      // Normalise le lien de guide : un slug nu ("lire-le-cpi-inflation-us")
      // devient une URL absolue "/guides/.../", sinon le lien est relatif et casse.
      const guide = entry.guide
        ? (entry.guide.startsWith('/') ? entry.guide : `/guides/${entry.guide}/`)
        : undefined;
      return {
        ...entry,
        guide,
        atlas: glossaryKnowledgeGraph[slug],
        referenceCandidate: glossaryReferenceCandidateSet.has(slug),
        reference: glossaryReferenceBySlug[slug],
        slug,
        url: `/glossaire/${slug}/`,
        sectionTitle: section.titre,
        sectionSlug,
        accent: section.accent,
      };
    }),
  };
});

export const glossaryEntries = glossarySections.flatMap((section) => section.entries);
export const totalGlossaryEntries = glossaryEntries.length;
export const glossaryEntryBySlug = new Map(glossaryEntries.map((entry) => [entry.slug, entry]));
export const glossaryAtlasEntries = glossaryEntries.filter((entry) => entry.atlas);
export const glossaryAtlasEdgeCount = glossaryAtlasEntries.reduce((total, entry) => total + (entry.atlas?.related?.length ?? 0), 0);
export const glossaryReferenceCandidates = glossaryEntries.filter((entry) => entry.referenceCandidate);
export const glossaryReferenceEntries = glossaryEntries.filter((entry) => entry.reference);
