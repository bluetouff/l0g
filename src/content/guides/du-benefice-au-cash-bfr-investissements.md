---
title: "Du bénéfice au cash : BFR, investissements et flux disponibles"
description: "Réconcilier résultat et trésorerie, analyser stocks et créances, puis reconstruire le free cash flow. Un cas chiffré pour lire les comptes d’une entreprise."
summary: "Le résultat comptable et les encaissements suivent des calendriers différents. Le tableau de flux réconcilie ces montants, puis sépare exploitation, investissement et financement. Le free cash flow exige une définition explicite et une lecture des besoins futurs."
pubDate: 2026-10-19T10:40:00+02:00
tags: ["comptabilité", "entreprises", "cash-flow", "investissement"]
category: marches
draft: false
---

Une entreprise livre ses clients, constate un bénéfice et manque pourtant de liquidités pour payer ses fournisseurs. Cette situation devient compréhensible dès que l’on remet les opérations dans leur ordre : la vente peut précéder l’encaissement, le stock peut être payé avant sa livraison et une machine peut servir pendant plusieurs années après son achat. Le tableau de flux de trésorerie permet de relier ces calendriers.

Le guide s’adresse à la lecture d’une entreprise non financière. Il utilise un cas fictif annuel, en millions d’unités monétaires (M u.m.), dont chaque mouvement est explicité. Les banques et assureurs nécessitent une analyse particulière de leurs actifs, de leurs passifs et de leurs contraintes prudentielles.

## Relier le résultat à l’exploitation

Le compte de résultat répartit produits et charges selon les règles comptables. Le tableau des flux suit les entrées et sorties de trésorerie, classées entre **exploitation**, **investissement** et **financement**. Dans une présentation indirecte partant du résultat net, les ajustements retirent les éléments sans mouvement de cash correspondant et réconcilient les décalages d’exploitation. La [SEC présente ces articulations](https://www.sec.gov/about/reports-publications/beginners-guide-financial-statements).

Un amortissement répartit le coût d’un actif sur sa durée d’utilisation. Sa réintégration dans le rapprochement des flux corrige une charge de la période sans décaissement équivalent pendant cette période ; le paiement de l’actif apparaît ailleurs, lorsqu’il intervient. Cela invite à lire ensemble flux d’exploitation et investissements, surtout pour une activité qui doit renouveler régulièrement ses équipements.

La méthode dépend aussi du référentiel et du millésime des normes. [IAS 7](https://www.ifrs.org/issued-standards/list-of-standards/ias-7-statement-of-cash-flows/) organise le tableau en IFRS et documente ses évolutions. Avant de comparer deux groupes, alignez le classement des flux et le périmètre de consolidation plutôt que de vous fier à des intitulés semblables.

## Suivre le besoin en fonds de roulement

Pour notre cas, le **besoin en fonds de roulement d’exploitation**, ou BFR, est limité à stocks + créances clients − dettes fournisseurs. Une hausse des stocks ou des créances immobilise davantage de financement ; une hausse des dettes fournisseurs diffère un paiement. D’autres postes d’exploitation peuvent compter dans une entreprise réelle et doivent être ajoutés au rapprochement.

Imaginons **60 M u.m. de résultat net** et **20 M u.m. d’amortissements**, seuls ajustements non monétaires du cas. Les créances clients augmentent de 25, les stocks de 15 et les dettes fournisseurs de 10. Le BFR augmente donc de **30**, soit 25 + 15 − 10. Le flux d’exploitation atteint **50** : 60 + 20 − 30. Ces variations sont supposées provenir entièrement de l’activité, sans acquisition, cession, change ni reclassement.

<figure class="guide-figure">
  <div class="gf-title">Du bénéfice au flux de trésorerie disponible</div>
  <div class="gf-unit">Exercice fictif · millions d’unités monétaires</div>
  <div class="gf-waterfall">
    <div style="--gf-low:0%;--gf-high:75%;--gf-end:75%;--gf-fill:var(--color-nav-idle)">
      <span>Net</span><b>60</b>
    </div>
    <div style="--gf-low:75%;--gf-high:100%;--gf-end:100%;--gf-fill:var(--color-amber)">
      <span>Amort.</span><b>+20</b>
    </div>
    <div style="--gf-low:62.5%;--gf-high:100%;--gf-end:62.5%;--gf-fill:var(--color-accent)">
      <span>BFR</span><b>−30</b>
    </div>
    <div style="--gf-low:0%;--gf-high:62.5%;--gf-end:62.5%;--gf-fill:var(--color-nav-idle)">
      <span>Explo.</span><b>50</b>
    </div>
    <div style="--gf-low:25%;--gf-high:62.5%;--gf-end:25%;--gf-fill:var(--color-accent)">
      <span>Capex</span><b>−30</b>
    </div>
    <div style="--gf-low:0%;--gf-high:25%;--gf-end:25%;--gf-fill:var(--color-signal)">
      <span>FCF</span><b>20</b>
    </div>
  </div>
  <div class="gf-result">60 + 20 − 30 = 50 &nbsp; · &nbsp; 50 − 30 = 20</div>
  <figcaption>Les amortissements s’ajoutent au résultat net. La hausse du BFR absorbe 30, laissant 50 de trésorerie d’exploitation. Après 30 d’investissements payés, il reste 20. Calculs l0g. <a href="https://www.sec.gov/about/reports-publications/beginners-guide-financial-statements">Méthode : SEC</a>.</figcaption>
</figure>

Avec **30 M u.m. de dépenses d’investissement payées**, le flux disponible retenu ici vaut **20** : 50 − 30. La cascade conserve les signes économiques des mouvements. Les amortissements réintégrés ne créent aucune richesse supplémentaire ; les clients et les stocks mobilisent des ressources, tandis que les fournisseurs en financent temporairement une partie.

Une variation brute entre deux bilans peut mélanger des flux d’exploitation et des changements de périmètre. Si un groupe acquiert une filiale portant des stocks, ces stocks entrent au bilan sans correspondre intégralement à des achats d’exploitation de la période. Le tableau de flux et ses notes fournissent le rapprochement à privilégier. La [SEC souligne l’importance du classement et des contrôles de ce tableau](https://www.sec.gov/newsroom/speeches-statements/munter-statement-cash-flows-120423).

## Tester la qualité de la conversion en cash

Reprenons le cas précédent. Si les créances augmentent de 45 au lieu de 25, toutes les autres hypothèses restant identiques, le BFR absorbe 50, le flux d’exploitation tombe à 30 et le flux disponible à zéro. Le résultat reste de 60. Le diagnostic dépend alors de l’origine des créances : croissance des ventes à crédit, décalage saisonnier, allongement contractuel des délais ou difficultés de recouvrement.

Pour les départager, rapprochez les créances du chiffre d’affaires, les stocks du coût des ventes et les dettes fournisseurs des achats lorsque cette donnée existe. Comparez des périodes de durée et de saisonnalité similaires. L’âge des créances, les provisions, les conditions commerciales et les commentaires de gestion apportent une information plus précise qu’un seul ratio annuel.

Un délai de règlement allongé peut soutenir le cash d’un exercice tout en tendant la relation fournisseurs. À l’inverse, constituer des stocks peut répondre à une croissance attendue ou à une sécurisation des approvisionnements. L’analyse consiste à vérifier la cohérence entre la variation du BFR, le fonctionnement de l’activité et les engagements futurs. Notre [guide du 10-K](/guides/lire-le-10-k-sec/) aide à retrouver les notes nécessaires.

## Définir le flux disponible avant de le comparer

Le **free cash flow**, ou FCF, est souvent présenté comme le flux d’exploitation diminué des dépenses d’investissement. La [SEC rappelle, dans la question 102.07](https://www.sec.gov/rules-regulations/staff-guidance/corporation-finance-interpretations/non-gaap-financial-measures), que cette mesure ne possède pas de définition uniforme. Elle demande une description claire du calcul et un rapprochement avec les mesures comptables pertinentes.

Dans notre convention, FCF = flux d’exploitation − investissements payés. On conserve donc les acquisitions de sociétés, remboursements de dette, dividendes et rachats d’actions à part. Des sorties obligatoires peuvent encore peser sur les 20 M u.m. calculés. L’étiquette « disponible » ne suffit pas à établir un montant distribuable aux actionnaires.

La séparation entre investissement de maintenance et de croissance demande également des preuves. Une direction peut proposer une estimation, mais l’analyste doit en examiner la méthode : quels équipements sont remplacés, quelle capacité est ajoutée, quels coûts seraient nécessaires pour conserver l’activité ? Sans ventilation documentée, gardez le total publié et explicitez les scénarios au lieu de fabriquer un « vrai » FCF.

## Réconcilier la variation de trésorerie finale

Ajoutons au cas initial un remboursement de dette de 15 et un dividende de 8, sans autre flux ni effet de change. Les 20 M u.m. après investissements deviennent une **diminution de trésorerie de 3** : 20 − 15 − 8. Cette dernière étape relie la capacité opérationnelle aux décisions de financement et de distribution. La [fiche de la SEC sur le tableau des flux](https://www.sec.gov/files/cash-flow-statement-bblocks.pdf) distingue les trois catégories utilisées dans ce rapprochement.

Pour analyser plusieurs exercices, reconstruisez la même définition année après année, puis expliquez les écarts : conversion du résultat, variation du BFR, investissement et financement. Une série de cash plus faible peut accompagner un programme industriel cohérent ; sa soutenabilité dépend alors des ressources mobilisées et des échéances. Le [guide de la dette d’entreprise](/guides/lire-la-dette-d-une-entreprise/) prolonge cette lecture.

## Sources et limites

Les documents SEC et IFRS servent de références pour les définitions et la présentation ; tous les chiffres du cas sont pédagogiques. Les hypothèses excluent impôts différés, paiements en actions, locations, acquisitions et différences de change afin d’isoler le mécanisme. Pour un émetteur réel, réintroduisez les postes matériels et leurs notes avant toute comparaison. La qualité du cash se juge avec sa provenance, sa répétabilité et les obligations restant à financer.
