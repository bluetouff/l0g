---
title: "Lire un stress test bancaire : DFAST, CCAR et le coussin de stress"
description: "Guide de référence pour lire le test de résistance annuel de la Fed : la différence entre DFAST et CCAR, le scénario d'apocalypse conçu sur mesure, la mécanique qui projette pertes, revenus et ratio de fonds propres sur neuf trimestres, le Stress Capital Buffer qui en découle et fixe la marge de rachats d'actions, et les limites de l'exercice, à commencer par son angle mort sur les ruées de liquidité. Avec le test de 2026 comme fil conducteur."
summary: "Chaque année, la Réserve fédérale soumet les plus grandes banques américaines à une récession hypothétique sévère et publie si elles y survivent. Le test comporte deux volets : le DFAST, quantitatif, qui mesure la solvabilité sous stress, et le CCAR, qui juge la capacité à distribuer du capital. Son résultat le plus important est le Stress Capital Buffer, une exigence de fonds propres propre à chaque banque qui détermine sa marge de dividendes et de rachats. Le lire suppose de comprendre le scénario, la ponction de CET1, la composition des pertes et les limites de l'exercice, dont son silence sur le risque de liquidité qui a pourtant tué Silicon Valley Bank."
pubDate: 2026-07-13T04:50:00+02:00
updatedDate: 2026-12-31T16:24:00+01:00
tags: ["banques", "régulation", "risque", "fed", "capital"]
category: fed
draft: false
---

*Une fois par an, la Réserve fédérale inflige aux plus grandes banques américaines une apocalypse imaginaire, un effondrement de la Bourse, une flambée du chômage, une chute de l'immobilier, puis publie le verdict : qui survit, et avec combien de capital. Le test de résistance est ce qui ressemble le plus à une radiographie de la solidité bancaire, et il façonne concrètement combien chaque banque peut rendre à ses actionnaires. C'est aussi un rituel contesté, à la fois éclairant et trompeur, car il mesure très bien un danger et ignore presque totalement celui qui, dans la réalité, fait tomber les banques. Ce guide explique comment le lire, ce qu'il dit et ce qu'il tait. Le test de 2026 sert d'illustration.*

## DFAST et CCAR : deux noms, un exercice

L'exercice porte deux sigles qu'on confond souvent, et qui répondent en réalité à deux questions distinctes. Le [DFAST](/glossaire/dfast/), pour Dodd-Frank Act Stress Test, est le volet quantitatif, né de la loi de 2010 : il pose la question de la survie. La banque garderait-elle ses fonds propres au-dessus des minimums réglementaires si une récession sévère frappait ? Le [CCAR](/glossaire/ccar/), lui, est le volet de planification du capital : il pose la question de la distribution. La banque peut-elle verser des dividendes et racheter ses actions tout en restant assez solide sous stress ? Le premier teste la résistance, le second en tire les conséquences pour la politique de capital.

Le test ne concerne que les grandes banques, celles de plus de 100 milliards de dollars d'actifs, réparties en catégories selon leur taille et leur complexité. En 2026, trente-deux établissements y étaient soumis. Les plus petites banques, comme les régionales, en sont exemptées, un point qui n'est pas anodin, on y reviendra, car c'est là même que se sont logées certaines des failles récentes, décrites dans notre [guide de la solidité bancaire](/guides/lire-la-solidite-d-une-banque/).

## Le scénario : une apocalypse sur mesure

Le cœur du test est le scénario dit « sévèrement défavorable », un enchaînement de catastrophes que la Fed conçoit elle-même chaque année et publie en février. Il ne prétend pas prédire la prochaine crise, mais soumettre les banques à un choc calibré pour être douloureux. Celui de 2026 illustre bien l'exercice.

<figure class="guide-figure">
  <div class="gf-title">Le scénario de stress bancaire de 2026</div>
  <div class="gf-unit">Le scénario « sévèrement défavorable » conçu par la Fed pour le test de résistance.</div>
  <dl class="gf-roster">
    <div><dt>Actions</dt><dd><b>-58 %</b> <span class="gf-detail">sur les trois premiers trimestres</span></dd></div>
    <div><dt>VIX (indice de la peur)</dt><dd><b>72</b> <span class="gf-detail">pic, un niveau de crise extrême</span></dd></div>
    <div><dt>Chômage</dt><dd><b>10 %</b> <span class="gf-detail">contre environ 4 % au départ</span></dd></div>
    <div><dt>Logement / immobilier commercial</dt><dd>-30 % / -39 %</dd></div>
  </dl>
  <div class="gf-notes">
    <p>Source : Réserve fédérale, scénarios du test de résistance 2026 (février 2026).</p>
  </div>
  <figcaption>Une chute des actions de <strong>58 %</strong>, un VIX à <strong>72</strong>, un chômage à <strong>10 %</strong> et l'immobilier commercial en baisse de <strong>39 %</strong> : le scénario est une tempête parfaite, conçue pour éprouver les bilans. Source : Réserve fédérale.</figcaption>
</figure>

Un scénario de référence, moins brutal, sert de point de comparaison, et la Fed ajoute parfois un volet exploratoire pour tester un risque émergent. Mais c'est le scénario sévèrement défavorable qui fait le titre, parce que c'est lui qui détermine le capital. Le fait qu'il soit connu des banques à l'avance est à la fois une force, la transparence, et une faiblesse, l'incitation à s'y optimiser, sur laquelle nous reviendrons.

## La mécanique : pertes, revenus, capital

Une fois le scénario posé, la Fed simule, trimestre par trimestre sur neuf trimestres, ce qu'il ferait à chaque banque. D'un côté, elle projette les pertes : défauts sur les prêts, moins-values de trading, pertes opérationnelles. De l'autre, elle projette les revenus que la banque continuerait d'engranger malgré la crise, le [revenu net avant provisions](/glossaire/ppnr/) ou PPNR, qui forme le premier coussin absorbant les pertes. La différence, appliquée aux fonds propres, dessine la trajectoire du ratio [CET1](/glossaire/cet1/) tout au long du choc.

<figure class="guide-figure">
  <div class="gf-title">Le ratio CET1 dans le scénario de stress 2026</div>
  <div class="gf-unit">Ratio de fonds propres durs (CET1) agrégé des 32 banques, sous le scénario adverse.</div>
  <ul class="gf-bars">
    <li class="gf-bar-row">
      <div class="gf-label"><span>Départ (fin 2025)</span><b>12,8 %</b></div>
      <span class="gf-meter" aria-hidden="true"><span style="--gf-width:100%;--gf-fill:var(--color-signal)"></span></span>
    </li>
    <li class="gf-bar-row">
      <div class="gf-label"><span>Creux sous stress</span><b>11,2 %</b></div>
      <span class="gf-meter" aria-hidden="true"><span style="--gf-width:87.5%;--gf-fill:var(--color-amber)"></span></span>
    </li>
    <li class="gf-bar-row">
      <div class="gf-label"><span>Minimum réglementaire</span><b>4,5 %</b></div>
      <span class="gf-meter" aria-hidden="true"><span style="--gf-width:35.16%;--gf-fill:var(--color-accent)"></span></span>
    </li>
  </ul>
  <div class="gf-notes">
    <p>Ponction de 1,6 point, environ 625 Md$ de pertes sur prêts, 32 banques au-dessus du seuil.</p>
    <p>Source : Réserve fédérale, résultats DFAST 2026 (24 juin 2026).</p>
  </div>
  <figcaption>Le ratio agrégé tombe de <strong>12,8 % à 11,2 %</strong> au plus bas, une ponction de 1,6 point, avant de se redresser. Il reste très au-dessus du minimum de <strong>4,5 %</strong>, malgré environ <strong>625 milliards</strong> de pertes sur prêts. Toutes passent. Source : Réserve fédérale.</figcaption>
</figure>

Le résultat de 2026 est rassurant sur le papier, et c'est le cas presque chaque année : les trente-deux banques passent, le ratio agrégé ne cède que 1,6 point et reste loin du plancher. Mais lire un stress test ne s'arrête pas à ce « réussi ». Le vrai enseignement est ailleurs, dans le chiffre que le test produit pour chaque banque et qui la contraindra toute l'année.

## Le vrai enjeu : le Stress Capital Buffer

Le [Stress Capital Buffer](/glossaire/scb/), ou SCB, est une exigence de capital propre à chaque banque. La première composante mesure la baisse du ratio CET1 entre son niveau de départ et son point bas projeté sous stress. On y ajoute les dividendes prévus sur les actions ordinaires, rapportés aux actifs pondérés en fonction des risques au trimestre du point bas. La [règle définitive, en vigueur depuis le 1er décembre 2026](https://www.govinfo.gov/content/pkg/FR-2026-10-02/html/2026-20246.htm) retient les dividendes prévus du cinquième au huitième trimestre de l’horizon de planification. Le coussin est soumis à un plancher de **2,5 %**.

Exemple fictif avec deux tests éligibles : les baisses de CET1 sont de **3,0 et 4,0 points**. Les dividendes prévus de **600 millions de dollars** rapportés à **200 milliards** d’actifs pondérés ajoutent **0,3 point**. Quand la moyenne des deux tests s’applique, le SCB vaut **(3,0 + 4,0) ÷ 2 + 0,3 = 3,8 %**.

La Fed a [maintenu les coussins existants en 2026](https://www.federalreserve.gov/publications/files/large-bank-capital-requirements-20260624.pdf). Durant la transition, les exigences au **1er janvier 2028** utilisent la nouvelle période de calcul des dividendes, sans moyenne des baisses. Pour les banques soumises à la moyenne, les exigences au **1er janvier 2029** combinent pour la première fois les baisses projetées aux tests de 2027 et de 2028. Les banques de catégorie IV qui ne passent pas le test de 2027 font l’objet d’un ajustement distinct au titre des dividendes.

## Les limites de l'exercice

Un lecteur avisé ne prend jamais un stress test pour argent comptant, car ses limites sont aussi importantes que ses résultats. La première est qu'il modélise la dernière guerre. Ses scénarios s'inspirent des crises passées, une récession de type 2008, et rien ne garantit que le prochain choc leur ressemble. La deuxième est que le scénario est connu à l'avance : les banques peuvent façonner leurs bilans pour bien y figurer, ce qui améliore le score sans forcément renforcer la résilience réelle. La troisième est que c'est une photographie ponctuelle, vite périmée quand les portefeuilles bougent.

La quatrième limite est la plus grave, et elle touche au cœur du sujet. Le test mesure la solvabilité, la capacité à absorber des pertes, mais presque pas la liquidité, la capacité à honorer des retraits soudains. Or c'est une ruée de liquidité, pas un défaut de solvabilité, qui a tué Silicon Valley Bank en 2023, une banque qui n'était d'ailleurs même pas soumise au test. La faille la plus courante des banques, la fuite des dépôts à la vitesse d'une application, est précisément celle que le stress test capte le moins. Réussir le test n'est donc pas un blanc-seing, comme l'ont rappelé plusieurs voix du secteur au moment même où la réglementation, avec la révision du cadre et l'allègement de Bâle III, desserrait la contrainte de capital. Un satisfecit de solvabilité ne dit rien de la vulnérabilité à une ruée.

## Lire le stress test en pratique

Concrètement, quelques réflexes permettent de tirer le vrai signal d'un stress test. La date d'abord : les scénarios paraissent en février, les résultats en juin. Vérifiez le coussin applicable et sa date d’effet dans les exigences publiées par la Fed. Le chiffre à isoler n'est pas le « réussi ou échoué » collectif, mais la ponction de CET1 banque par banque, car une ponction forte trahit une exposition élevée aux pertes du scénario. Le coussin de stress qui en résulte dit combien de capital la banque devra retenir, donc sa capacité à racheter ses actions. La composition des pertes révèle où le bilan est fragile, immobilier commercial, cartes de crédit, trading. Et le revenu avant provisions mesure le matelas qui absorbe le choc avant le capital.

<figure class="guide-figure">
  <div class="gf-title">La grille de lecture d&#x27;un stress test</div>
  <div class="gf-unit">Les points à regarder au-delà du « réussi ou échoué ».</div>
  <dl class="gf-roster gf-explainer">
    <div><dt>La ponction de CET1</dt><dd>plus elle est forte, plus la banque est exposée aux pertes du scénario.</dd></div>
    <div><dt>Le coussin de stress (SCB)</dt><dd>Exigence réglementaire applicable à la banque. Vérifier son montant et sa date d’effet.</dd></div>
    <div><dt>La composition des pertes</dt><dd>d&#x27;où elles viennent : immobilier commercial, cartes de crédit, trading.</dd></div>
    <div><dt>Le revenu avant provisions (PPNR)</dt><dd>le matelas qui absorbe le choc avant que le capital ne soit entamé.</dd></div>
    <div><dt>L&#x27;angle mort : la liquidité</dt><dd>la ruée des déposants, que le test ne capte pas. Le cas SVB de 2023.</dd></div>
  </dl>
  <div class="gf-notes">
    <p>Lecture l0g, d&#x27;après le guide de la solidité bancaire.</p>
  </div>
  <figcaption>Cinq points priment sur le verdict binaire : la ponction de capital, le coussin de stress applicable, l'origine des pertes, le coussin de revenus, et surtout ce que le test ne voit pas, <strong>la ruée de liquidité</strong>. Lecture l0g.</figcaption>
</figure>

Surtout, il faut lire le test pour ce qu'il est, un examen de solvabilité sous un scénario connu, non une garantie de survie. Il se complète de la grille de notre [guide de la solidité bancaire](/guides/lire-la-solidite-d-une-banque/), qui ajoute ce que le test néglige, la liquidité, les pertes latentes et la structure des dépôts. Le stress test dit qu'une banque encaisserait une récession modélisée. Il ne dit pas qu'elle survivrait à la panique de ses propres déposants, et c'est cette seconde question qui, dans l'histoire, s'est révélée la plus mortelle.

## Sources et pour aller plus loin

- [Réserve fédérale, résultats du Dodd-Frank Act Stress Test 2026, 24 juin 2026](https://www.federalreserve.gov/publications/files/2026-dfast-results-20260624.pdf) : CET1 agrégé de 12,8 % à 11,2 %, environ 625 Md$ de pertes sur prêts.
- [Réserve fédérale, scénarios du test de résistance 2026](https://www.federalreserve.gov/publications/2026-stress-test-scenarios.htm) : actions -58 %, VIX 72, chômage 10 %, immobilier commercial -39 %.
- [Bank Policy Institute, « The 2026 Federal Reserve Stress Test Results: A Framework in Transition »](https://bpi.com/the-2026-federal-reserve-stress-test-results-a-framework-in-transition/) : la révision du cadre et le gel des coussins.
- Forbes (M. Rodriguez Valladares), « 2026 Bank Stress-Test Results Are Not A Green Light For Lower Capital » : les limites de l'exercice.
- l0g, [Résultats bancaires du T2, lire le risque](/posts/resultats-bancaires-t2-2026-lire-le-risque/) et [L'immobilier commercial et le mur de refinancement](/posts/immobilier-commercial-mur-refinancement-2026-maillon-regional/).
- Guides liés : [Lire la solidité d'une banque](/guides/lire-la-solidite-d-une-banque/) et [Lire les CLO et les prêts à effet de levier](/guides/lire-les-clo-et-prets-a-effet-de-levier/).
</content>
