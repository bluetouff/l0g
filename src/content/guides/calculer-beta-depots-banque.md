---
title: "Calculer le bêta des dépôts d’une banque"
description: "Mesurez la transmission des taux de la Fed au coût des dépôts. Le rapport annuel d’East West Bancorp permet de refaire le calcul sur deux périmètres."
pubDate: 2026-12-29T07:00:00+01:00
category: fed
tags: ["banques","Fed","dépôts","méthodologie"]
summary: "Entre 2022 et 2023, le coût des dépôts d’East West Bancorp a augmenté de 173 points de base. Sur les seuls comptes rémunérés, la hausse atteint 239 points. Le choix du périmètre change la lecture du coût de financement."
draft: false
---

East West Bancorp a versé en moyenne **2,19 %** sur l’ensemble de ses dépôts en 2023, contre **0,46 %** en 2022. Un actionnaire qui retient les seuls dépôts rémunérés lit deux autres chiffres dans le même rapport annuel, **3,19 %** et **0,80 %**. Cet écart change la réponse à une question concrète. Sur un point de hausse du taux de référence, quelle fraction s’est retrouvée dans le coût de financement de la banque ? [S01](#source-S01)

## Choisir les dépôts et le taux de référence

Le **bêta des dépôts** divise la variation du taux moyen payé sur les dépôts par celle du taux de référence sur la même période. Aux États-Unis, les chercheurs de la Fed de New York utilisent le taux effectif des fonds fédéraux (*effective federal funds rate*, EFFR), taux de marché au jour le jour. Un bêta de 0,40 correspond à 40 points de base transmis pour une variation de référence de 100 points de base. Un point de base vaut 0,01 point de pourcentage. [S02](#source-S02) [S03](#source-S03)

Pour calculer le coût moyen de **tous les dépôts**, diviser les intérêts versés sur un exercice complet par l’encours moyen de l’ensemble des dépôts sur l’exercice. Pour le coût des **dépôts rémunérés**, rapporter ces intérêts au seul encours moyen rémunéré. Les comptes non rémunérés pèsent dans le premier dénominateur. Un taux promotionnel affiché sur un nouveau compte renseigne sur une offre précise, alors que le coût moyen dépend de l’argent effectivement déposé dans chaque produit. [S01](#source-S01) [S03](#source-S03)

## Refaire le calcul pour East West Bancorp

À la page 40 du rapport annuel 2023, relever les coûts moyens des deux exercices. Dans la série annuelle **RIFSPFFNA** de la Fed, prendre la moyenne des observations quotidiennes de chaque année civile. Utiliser le taux de décembre face à un coût annuel décalerait les périodes. [S01](#source-S01) [S02](#source-S02)

| Moyenne annuelle | 2022 | 2023 | Variation |
| --- | ---: | ---: | ---: |
| Taux effectif des fonds fédéraux | 1,69 % | 5,03 % | +334 pb |
| Coût de tous les dépôts | 0,46 % | 2,19 % | +173 pb |
| Coût des dépôts rémunérés | 0,80 % | 3,19 % | +239 pb |

Sur tous les dépôts, **173 ÷ 334 = 0,518**, soit un bêta d’environ **52 %**. Sur les dépôts rémunérés, **239 ÷ 334 = 0,716**, soit **72 %**. Ces estimations comparent deux moyennes annuelles publiées et arrondies. Elles mesurent la transmission entre les exercices 2022 et 2023. Un calcul cumulé depuis la veille de la première hausse partirait d’une autre base. [S01](#source-S01) [S02](#source-S02)

<figure class="central-bank-figure" style="max-width:26rem;padding-bottom:1rem">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 412 180" role="img" lang="fr" aria-labelledby="bank-chart-title bank-chart-desc" style="display:block;width:100%;height:auto">
<title id="bank-chart-title">La hausse transmise aux dépôts</title>
<desc id="bank-chart-desc">Variations des taux moyens annuels de 2022 à 2023, en points de base.</desc>
<text x="10" y="21" text-anchor="start" fill="var(--color-paper)" font-size="16">Écart en points de base · 2022 à 2023</text>
<text x="10" y="61" text-anchor="start" fill="var(--color-paper)" font-size="16">Fonds fédéraux</text>
<line x1="166" y1="56" x2="329.65999999999997" y2="56" stroke="var(--color-muted)" stroke-width="5"/>
<text x="401" y="61" text-anchor="end" fill="var(--color-paper)" font-size="16">+334</text>
<text x="10" y="108" text-anchor="start" fill="var(--color-paper)" font-size="16">Tous les dépôts</text>
<line x1="166" y1="103" x2="250.76999999999998" y2="103" stroke="var(--color-signal)" stroke-width="5"/>
<text x="401" y="108" text-anchor="end" fill="var(--color-paper)" font-size="16">+173</text>
<text x="10" y="155" text-anchor="start" fill="var(--color-paper)" font-size="16">Dépôts rémunérés</text>
<line x1="166" y1="150" x2="283.11" y2="150" stroke="var(--color-signal)" stroke-width="5"/>
<text x="401" y="155" text-anchor="end" fill="var(--color-paper)" font-size="16">+239</text>
<line x1="166" y1="37" x2="166" y2="166" stroke="var(--color-line-strong)" stroke-width="1"/>
</svg>
<figcaption>East West Bancorp et Fed. Chaque barre part de zéro. Diviser la hausse du coût des dépôts par les 334 points de base du taux de référence.</figcaption>
</figure>

## Pourquoi les deux bêtas diffèrent

La part des dépôts moyens non rémunérés d’East West Bancorp est passée de **42 % à 31 %**. La banque signale à la fois une hausse de ses taux et un déplacement des clients vers des produits mieux rémunérés. On peut retrouver son coût global par pondération. En 2023, environ 69 % des dépôts rapportaient des intérêts. **0,69 × 3,19 % ≈ 2,20 %**, proche des 2,19 % publiés, compte tenu des arrondis. En 2022, **0,58 × 0,80 % ≈ 0,46 %**. La composition des comptes intervient donc dans le bêta global, même lorsqu’on observe une seule banque. [S01](#source-S01)

## Traduire la hausse de taux en charge d’intérêts

Prenons une banque fictive dont les dépôts rémunérés restent à **100 milliards de dollars** pendant un an. Si leur coût annuel monte de **0,40 point**, le surcoût à ce nouveau taux vaut **100 milliards × 0,004 = 400 millions de dollars par an**. Si la hausse intervient à mi-exercice, elle ne produit qu’environ 200 millions de charge supplémentaire sur cet exercice, à soldes inchangés. Pour en déduire une variation de marge, il faut aussi connaître les intérêts que rapportent les prêts et les titres.

Pour comparer deux banques, garder le même périmètre de dépôts, les mêmes dates, la même fréquence et le même taux de référence. Sur une fenêtre où le taux de référence n’a pas bougé, le dénominateur est nul et le bêta est indéfini. Une faible variation suffit à rendre le résultat très sensible aux arrondis. Pour comprendre pourquoi les dépôts peuvent continuer à se renchérir pendant une pause de la Fed, regarder aussi les comptes à terme qui arrivent à échéance et les clients qui changent de produit. [S03](#source-S03)

Le [guide H.8 et SLOOS](/guides/lire-credit-bancaire-americain-h8-sloos/) examine l’autre côté du bilan. La [lecture des résultats bancaires](/posts/resultats-bancaires-t2-2026-lire-le-risque/) replace le coût des dépôts dans la marge d’intérêt.

## Sources

<ol class="sources-list" role="list">
<li id="source-S01">
<span class="source-meta">S01 · East West Bancorp · SEC EDGAR · Publication : 2024-02-29 · Consulté le : 2026-12-29</span>
<a href="https://www.sec.gov/Archives/edgar/data/1069157/000106915724000020/ewbc-20231231.htm" target="_blank" rel="noopener noreferrer">Formulaire 10-K pour l’exercice 2023</a>
<details><summary>Passages et périmètre</summary><p>Page 40, analyse de la direction. Taux annuels moyens et part des dépôts non rémunérés de la société consolidée.</p></details>
</li>
<li id="source-S02">
<span class="source-meta">S02 · Federal Reserve Board · FRED · Mise à jour : 2026-01-02 · Consulté le : 2026-12-29</span>
<a href="https://fred.stlouisfed.org/data/RIFSPFFNA" target="_blank" rel="noopener noreferrer">Taux effectif des fonds fédéraux, moyennes annuelles</a>
<details><summary>Passages et périmètre</summary><p>Série H.15 RIFSPFFNA, observations 2022 et 2023. La date indiquée est celle de la mise à jour de la série consultée.</p></details>
</li>
<li id="source-S03">
<span class="source-meta">S03 · Federal Reserve Bank of New York · Publication : 2023-04-11 · Consulté le : 2026-12-29</span>
<a href="https://libertystreeteconomics.newyorkfed.org/2023/04/deposit-betas-up-up-and-away/" target="_blank" rel="noopener noreferrer">Mesurer le bêta des dépôts et les écarts entre produits</a>
<details><summary>Passages et périmètre</summary><p>Méthode fondée sur les intérêts et les soldes moyens. Les auteurs étudient aussi la transmission cumulée sur un cycle de taux.</p></details>
</li>
</ol>
