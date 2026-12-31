---
title: "Calculer le rendement d’un ETF à levier x2 sur plusieurs jours"
description: "Un indice passe de 100 à 110 puis revient à 100. Calculez pourquoi un ETF x2 quotidien finit à 98,18 avec le détail par séance et la formule pour tableur."
summary: "Un fonds à levier x2 ajuste son exposition à la valeur de ses actifs à chaque clôture. Après une hausse, la baisse du lendemain porte sur une somme plus élevée. Deux séances suffisent à en mesurer l’effet, même sans frais."
pubDate: 2026-12-29T07:35:00+01:00
category: marches
tags: ["ETF","marchés","effet de levier","méthodologie"]
draft: false
---

Un indice passe de **100 à 110**, puis revient à **100** le lendemain. Un ETF qui délivre exactement deux fois sa variation à chaque séance fait un autre trajet, **100 → 120 → 98,18**. Il perd **1,82 %** en deux jours, avant même de compter les frais. Le premier soir, le fonds a davantage d’argent exposé à la baisse du lendemain.

## Doubler le rendement d’une séance

Un ETF est un fonds dont les parts se négocient en Bourse. Pour connaître la portée du « x2 », chercher la période de référence dans son objectif de gestion. Ainsi, ProShares indique que son **Ultra S&P500 (SSO)** vise, avant frais, deux fois la performance **quotidienne** du S&P 500. La SEC précise que l’objectif journalier s’apprécie d’une clôture à la suivante. L’acheter au milieu d’une séance change donc le point de départ de l’investisseur. [S01](#source-S01) [S02](#source-S02)

Pour isoler le mécanisme, prenons un fonds fictif qui atteint exactement son objectif chaque jour. L’indice et la valeur liquidative de la part commencent tous deux à 100. Le calcul écarte les distributions, les frais, le coût de financement et les écarts de réplication. Les valeurs suivantes sont celles de la simulation.

## Refaire l’aller-retour, clôture par clôture

| Clôture | Indice en points | Valeur de la part, base 100 |
| --- | ---: | ---: |
| Départ | 100 | 100 |
| Séance 1 | 110 | 120 |
| Séance 2 | 100 | 98,18 |

**Première séance.** L’indice gagne 10 points sur 100, soit **+10 %**. Le fonds gagne **+20 %** sur sa valeur initiale. La part vaut **100 × 1,20 = 120**.

**Deuxième séance.** L’indice rend les mêmes 10 points, cette fois à partir de **110**. Sa variation exacte est **−10/110 = −1/11**, soit environ **−9,09 %**. Le fonds subit donc une baisse de **2/11**, soit environ **18,18 %**, sur une part qui vaut désormais **120**. À la clôture, il reste **120 × (1 − 2/11) = 1 080/11 ≈ 98,18**. Garder la fraction jusqu’à la fin évite de propager un arrondi.

La part a gagné **20** à la hausse, puis perdu environ **21,82** à la baisse. L’écart de **1,82** vient de la composition des rendements journaliers. L’indice termine à son niveau initial avec une variation cumulée de **0 %**.

<figure class="guide-figure gf-compact">
  <div class="gf-series">
    <span class="gf-dashed" style="--gf-series-color:var(--color-muted)">Indice</span>
    <span style="--gf-series-color:var(--color-signal)">ETF x2</span>
  </div>
  <div class="gf-diagram" style="--gf-w:436;--gf-h:210;--gf-top:18">
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 18 436 210" role="img" aria-labelledby="etf-roundtrip-fr-title etf-roundtrip-fr-desc" style="display:block;width:100%;height:auto">
      <title id="etf-roundtrip-fr-title">L’indice revient à 100, le fonds termine à 98,18</title>
      <desc id="etf-roundtrip-fr-desc">Clôtures en base 100. L’indice monte à 110 et revient à 100. Le fonds monte à 120 et finit à 98,18.</desc>
      <path d="M36 160H358" stroke="var(--color-line-strong)" fill="none"/>
      <path d="M36 160L194 109L352 160" fill="none" stroke="var(--color-muted)" stroke-width="2" stroke-dasharray="5 4"/>
      <path d="M36 160L194 58L352 169.27" fill="none" stroke="var(--color-signal)" stroke-width="2.6"/>
      <g fill="var(--color-muted)"><circle cx="194" cy="109" r="3.5"/><circle cx="352" cy="160" r="3.5"/></g>
      <g fill="var(--color-signal)"><circle cx="36" cy="160" r="4"/><circle cx="194" cy="58" r="4"/><circle cx="352" cy="169.27" r="4"/></g>
    </svg>
    <span style="--x:27;--y:135">100</span>
    <span class="gf-highlight" style="--x:194;--y:35">120</span>
    <span style="--x:194;--y:133">110</span>
    <span class="gf-left" style="--x:365;--y:145">100</span>
    <span class="gf-left gf-highlight" style="--x:365;--y:180">98,18</span>
    <span style="--x:36;--y:211">Départ</span>
    <span style="--x:194;--y:211">Séance 1</span>
    <span style="--x:352;--y:211">Séance 2</span>
  </div>
  <figcaption>Simulation des clôtures sur une même échelle, en base 100. Le modèle double chaque rendement quotidien de l’indice avant coûts. Les deux courbes reprennent les valeurs du tableau.</figcaption>
</figure>

## Pourquoi l’exposition passe de 200 à 240

On peut retrouver la perte en suivant l’argent exposé. Avec **100** d’actif net, le fonds vise une exposition de **200** à l’indice. Schématisons-la par une position de 200 financée à hauteur de 100 par emprunt, sans intérêts. Quand l’indice gagne 10 %, la position vaut **220** et la dette reste à **100**. Il reste donc **120** d’actif net. Pour commencer la séance suivante avec deux fois cet actif, le fonds remonte son exposition à **240**. La baisse de **1/11** lui coûte dès lors **240/11 ≈ 21,82**. S’il avait conservé une exposition de 220 à la première clôture, la baisse lui aurait coûté 20, mais il aurait commencé la seconde séance avec un levier de seulement **220/120 ≈ 1,83**.

Ce bilan simplifié explique le rééquilibrage. En pratique, des contrats dérivés permettent d’ajuster l’exposition. L’AMF décrit notamment le cas d’un contrat d’échange de performance, ou *swap*, dont le montant de référence est ajusté chaque jour. [S03](#source-S03)

## Calculer le rendement sur plusieurs jours dans un tableur

Placer les clôtures successives de l’indice dans la colonne A, avec **100, 110, 100** dans les cellules A2 à A4. Saisir **100** en B2 pour la part. En B3, entrer la formule suivante, puis la recopier vers le bas.

`=B2*(1+2*(A3/A2-1))`

Le quotient **A3/A2 − 1** donne le rendement de la séance. La multiplication par la valeur de la veille conserve l’effet de chaque journée sur le capital disponible. Pour calculer la performance cumulée au dernier jour, saisir `=B4/B2-1` et afficher le résultat en pourcentage.

Essayer ensuite **100, 110, 121** dans la colonne A. Avec deux hausses de 10 %, la part passe de 100 à 120, puis à **144**. Le gain cumulé de **44 %** dépasse le double du gain de l’indice (**2 × 21 % = 42 %**). La même formule explique la perte dans l’aller-retour et l’amplification des gains pendant ces deux séances de hausse. [S02](#source-S02)

Pour vérifier un fonds réel, relever l’indice exact et sa convention de dividendes dans le prospectus. Comparer les rendements de clôture à clôture avec ceux de la valeur liquidative de la part, en tenant compte des distributions éventuelles. Le prix auquel l’investisseur achète ou vend peut aussi s’écarter de cette valeur. Le [guide sur la création, le rachat et la formation du prix des ETF](/guides/lire-les-etf-creation-rachat-arbitrage/) explique d’où vient cet écart.

## Sources

<ol class="sources-list" role="list">
<li id="source-S01">
<span class="source-meta">S01 · ProShares · Date de publication non précisée · Consulté le : 2026-12-29</span>
<a href="https://www.proshares.com/our-etfs/leveraged-and-inverse/sso" target="_blank" rel="noopener noreferrer">ProShares Ultra S&amp;P500 (SSO)</a>
<details><summary>Passages et périmètre</summary><p>Objectif de gestion quotidien annoncé par l’émetteur, avant frais. Les performances historiques du fonds n’entrent pas dans la simulation.</p></details>
</li>
<li id="source-S02">
<span class="source-meta">S02 · SEC · Investor.gov · Publication : 2023-08-29 · Consulté le : 2026-12-29</span>
<a href="https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-alerts/sec" target="_blank" rel="noopener noreferrer">Updated Investor Bulletin: Leveraged and Inverse ETFs</a>
<details><summary>Passages et périmètre</summary><p>Passages consacrés à l’objectif quotidien, à la durée de détention et à la composition des rendements. Les deux trajectoires du guide sont des exemples distincts.</p></details>
</li>
<li id="source-S03">
<span class="source-meta">S03 · AMF · Publication : 2023-07 · Consulté le : 2026-12-29</span>
<a href="https://www.amf-france.org/sites/institutionnel/files/private/2023-07/CARTOGRAPHIE%25202023_FR-_0.pdf#page=119" target="_blank" rel="noopener noreferrer">Cartographie 2023 des marchés et des risques</a>
<details><summary>Passages et périmètre</summary><p>Encadré 10, graphique 139. L’AMF illustre le rééquilibrage quotidien d’un swap et décrit le coût de financement avec son propre scénario d’indice.</p></details>
</li>
</ol>
