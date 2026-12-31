---
title: "Couvrir un arbitrage de fusion payé en actions"
description: "Avec Exxon et Pioneer, calculez le nombre d’actions à vendre à découvert, le gain avec ou sans couverture et la perte si la fusion échoue."
summary: "Le 5 janvier 2024, acheter 5 000 actions Pioneer et vendre à découvert 11 617 actions Exxon laissait un écart brut de 41 852,71 $ si la fusion aboutissait. La couverture change aussi la perte possible en cas de rupture."
pubDate: 2026-12-29T09:46:00+01:00
category: marches
tags: ["arbitrage de fusion","vente à découvert","ExxonMobil","Pioneer"]
draft: false
---

Le 5 janvier 2024, Pioneer Natural Resources clôture à **230,08 $** et ExxonMobil à **102,63 $**. Pour chaque action Pioneer, Exxon s’est engagé à remettre **2,3234 de ses actions**. Aux cours de clôture, on peut donc acheter pour 230,08 $ un titre qui donnera droit, si la fusion aboutit, à environ 238,45 $ d’actions Exxon. Comment garder cet écart si Exxon baisse entre-temps ? [S01](#source-S01)

## Emprunter autant d’actions Exxon qu’on doit en recevoir

Prenons **5 000 actions Pioneer** (PXD), soit **1 150 400 $** à l’achat. À la parité du contrat, elles donnent droit à **5 000 × 2,3234 = 11 617 actions Exxon** (XOM). Pour couvrir toute la position, on emprunte ces 11 617 actions XOM et on les vend à découvert à 102,63 $. Le produit de la vente s’élève à **1 192 252,71 $**. En contrepartie, on doit toujours rendre 11 617 actions au prêteur. [S01](#source-S01) [S02](#source-S02)

Si l’échange a lieu, les titres Exxon reçus pour les actions Pioneer permettent de rembourser l’emprunt en titres. Le résultat brut est alors la différence entre le produit de la vente d’Exxon et le prix payé pour Pioneer, soit **1 192 252,71 − 1 150 400 = 41 852,71 $**. Par action Pioneer, le calcul exact est **2,3234 × 102,63 − 230,08 = 8,370542 $**. Arrondir l’écart à 8,37 $ avant de le multiplier ferait perdre 2,71 $ dans le calcul du lot. [S01](#source-S01)

## Comparer le résultat si Exxon finit à 90 ou à 110 dollars

Le tableau suppose une entrée aux deux clôtures du 5 janvier et un emprunt maintenu jusqu’à l’échange. Les cours de sortie de **90 $ et 110 $ sont simulés**. La colonne « Pioneer seule » valorise les 11 617 actions reçues au cours final d’Exxon et retranche le prix d’achat de Pioneer. La colonne « Vente à découvert » mesure séparément le résultat sur les titres empruntés. La dernière additionne les deux. Tous les montants sont en dollars américains, hors dividendes, emprunt de titres, financement, frais et fiscalité. [S01](#source-S01) [S02](#source-S02)

| Exxon à l’échange | Pioneer seule | Vente à découvert | Position couverte |
| ---: | ---: | ---: | ---: |
| 90,00 $ | −104 870,00 $ | +146 722,71 $ | +41 852,71 $ |
| 102,63 $ | +41 852,71 $ | 0,00 $ | +41 852,71 $ |
| 110,00 $ | +127 470,00 $ | −85 617,29 $ | +41 852,71 $ |

À **90 $**, les actions reçues valent **11 617 × 90 = 1 045 530 $**, d’où la perte de **104 870 $** sans couverture. Avec la vente à découvert, le recul d’Exxon rapporte **11 617 × (102,63 − 90) = 146 722,71 $** sur cette seconde position. À **110 $**, l’actionnaire non couvert profite au contraire de la hausse. Le porteur couvert y a renoncé lorsqu’il a vendu ses actions Exxon à l’avance. [S01](#source-S01)

<figure class="guide-figure gf-compact">
  <div class="gf-title">Résultat brut si la fusion aboutit</div>
  <div class="gf-series">
    <span style="--gf-series-color:var(--color-accent)">Sans couverture</span>
    <span class="gf-dashed" style="--gf-series-color:var(--color-signal)">Avec couverture</span>
  </div>
  <div class="gf-diagram" style="--gf-w:456;--gf-h:186;--gf-top:56;--gf-left:-24">
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="-24 56 456 186" role="img" aria-labelledby="hedge-fr-title hedge-fr-desc" style="display:block;width:100%;height:auto">
      <title id="hedge-fr-title">Résultat brut si la fusion aboutit</title>
      <desc id="hedge-fr-desc">De 90 à 110 dollars par action Exxon, le résultat non couvert passe de moins 104 870 à plus 127 470 dollars. Le gain couvert reste de 41 852,71 dollars.</desc>
      <path d="M85 86H385 M85 196H385" stroke="var(--color-line-strong)" stroke-dasharray="2 4"/><path d="M85 141H385" stroke="var(--color-muted)"/>
      <path d="M85 198.679L385 70.8915" fill="none" stroke="var(--color-accent)" stroke-width="2.5"/>
      <path d="M85 117.981H385" stroke="var(--color-signal)" stroke-width="2.5" stroke-dasharray="6 3"/>
      <circle cx="274.45" cy="117.981" r="3.3" fill="var(--color-paper)"/>
    </svg>
    <span class="gf-right" style="--x:77;--y:86">+100 k$</span>
    <span class="gf-right" style="--x:77;--y:141">0 $</span>
    <span class="gf-right" style="--x:77;--y:196">−100 k$</span>
    <span style="--x:85;--y:222">90 $</span>
    <span style="--x:235;--y:222">100 $</span>
    <span style="--x:385;--y:222">110 $</span>
  </div>
  <div class="gf-axis-title">Cours final d’Exxon</div>
  <figcaption>Dollars américains, pour 5 000 actions Pioneer achetées aux clôtures du 5 janvier 2024. Chaque dollar de hausse d’Exxon ajoute 11 617 $ au lot non couvert. La vente à découvert compense exactement ce mouvement si l’échange a lieu. <a href="#source-S01">S01</a></figcaption>
</figure>

## Recalculer les deux positions si la fusion échoue

ExxonMobil a finalisé l’acquisition le **3 mai 2024**. Pour mesurer le risque encouru en janvier, supposons au contraire que la fusion échoue, que Pioneer tombe à **200 $** et qu’Exxon monte à **110 $**. Il faut cette fois fixer **deux** prix de sortie : le porteur conserve ses actions Pioneer, mais aucune action Exxon ne lui est livrée. [S01](#source-S01) [S03](#source-S03)

- **Sans couverture**, vendre Pioneer donne **5 000 × (200 − 230,08) = −150 400 $**.
- **Avec couverture**, la même perte s’ajoute au coût du rachat d’Exxon. Vendre à 102,63 $ puis racheter à 110 $ coûte **85 617,29 $** sur la position courte. La perte totale atteint **236 017,29 $**.

La vente à découvert a couvert la variation du prix des actions **à recevoir**. En cas de rupture, cette créance en actions disparaît alors que l’obligation envers le prêteur subsiste. Avant même la décision finale, un élargissement de l’écart entre les deux titres peut faire baisser la valeur de la position et accroître le besoin de marge. [S01](#source-S01) [S02](#source-S02)

## Adapter la couverture à son lot et à ses coûts

Avec **100 actions Pioneer**, la parité donne **232,34 actions Exxon**. Vendre **232 actions entières** laisse une exposition de **0,34 action** jusqu’au règlement du reliquat. Le contrat prévoit que l’agent d’échange vend les fractions regroupées et en répartit le produit. C’est la raison du choix de 5 000 actions pour l’exemple principal. [S01](#source-S01)

Les **41 852,71 $** sont un écart brut de prix. Pour passer au résultat net, ajouter les dividendes Pioneer éventuellement perçus, retrancher les dividendes Exxon à reverser au prêteur, puis intégrer le coût de l’emprunt, celui du financement et les frais. Le courtier exige une marge. Calculer un rendement sur le capital immobilisé suppose de connaître cette marge et les fonds réellement mobilisés. [S01](#source-S01) [S02](#source-S02)

**Dans un tableur**, entrer le nombre d’actions Pioneer en A2, la parité en B2, le prix d’achat de Pioneer en C2, le cours initial d’Exxon en D2 et son cours de sortie en E2. À la réalisation, la formule sans couverture est `=A2*(B2*E2-C2)`. Ajouter `=A2*B2*(D2-E2)` pour le résultat de la vente à découvert. En cas de rupture, saisir le prix de revente de Pioneer en F2 et remplacer la première formule par `=A2*(F2-C2)` avant d’ajouter le même résultat de la vente à découvert.

Le guide sur [la valeur d’une offre payée en actions](/guides/calculer-valeur-offre-rachat-payee-en-actions/) détaille la parité et les fractions. Celui sur [l’arbitrage d’une OPA en numéraire](/guides/calculer-rendement-arbitrage-fusion/) applique le calcul du risque de rupture à un prix de rachat fixe.

## Sources

<ol class="sources-list" role="list">
<li id="source-S01">
<span class="source-meta">S01 · ExxonMobil · SEC EDGAR · Publication : 2024-01-05 · Dépôt : 2024-01-08 · Consulté le : 2026-12-29</span>
<a href="https://www.sec.gov/Archives/edgar/data/34088/000119312524003809/d558467d424b3.htm" target="_blank" rel="noopener noreferrer">Prospectus de fusion et cours comparés d’Exxon et de Pioneer</a>
<details><summary>Passages et périmètre</summary><p>Rubriques « Comparative Per Share Market Price and Dividend Information » (ligne du 5 janvier 2024), « Merger Consideration » et « Fractional Shares ». Les deux clôtures et la parité sont documentées. Les prix de sortie sont des scénarios.</p></details>
</li>
<li id="source-S02">
<span class="source-meta">S02 · SEC · Investor.gov · Publication : 2015-10-29 · Consulté le : 2026-12-29</span>
<a href="https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-51" target="_blank" rel="noopener noreferrer">Bulletin aux investisseurs sur la vente à découvert</a>
<details><summary>Passages et périmètre</summary><p>Décrit l’emprunt et la restitution des titres, la marge, les frais et les dividendes dus au prêteur.</p></details>
</li>
<li id="source-S03">
<span class="source-meta">S03 · ExxonMobil · Publication : 2024-05-03 · Consulté le : 2026-12-29</span>
<a href="https://corporate.exxonmobil.com/news/news-releases/2024/0503_ExxonMobil-completes-acquisition-of-Pioneer-Natural-Resources" target="_blank" rel="noopener noreferrer">Communiqué de réalisation de l’acquisition de Pioneer</a>
<details><summary>Passages et périmètre</summary><p>Confirme la réalisation de l’échange le 3 mai 2024. Les hypothèses de rupture du guide sont contrefactuelles.</p></details>
</li>
</ol>
