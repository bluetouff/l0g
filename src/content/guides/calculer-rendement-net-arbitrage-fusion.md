---
title: "Calculer le rendement net d’un arbitrage de fusion"
description: "Reprenez Exxon–Pioneer et passez du spread brut au rendement sur le capital engagé. Retrouvez les dividendes, les frais d’emprunt des actions et les intérêts."
summary: "Sur 5 000 actions Pioneer couvertes par une vente d’Exxon, les dividendes ajoutent 1 763,85 $ au spread. Avec les taux et le capital retenus dans l’exemple, le gain tombe à 28 267,37 $, soit 2,36 % en 119 jours."
pubDate: 2026-12-29T10:08:00+01:00
category: marches
tags: ["arbitrage de fusion","dividendes","prêt de titres","ExxonMobil"]
draft: false
---

Pour **5 000 actions Pioneer**, l’offre d’ExxonMobil laissait un écart brut de **41 852,71 $** aux cours de clôture du 5 janvier 2024. Jusqu’à la fusion du **3 mai 2024**, l’arbitragiste qui avait acheté Pioneer et vendu Exxon à découvert touchait le dividende de l’une et devait celui de l’autre. Avec un emprunt de titres à 1 % et un crédit à 6 % dans notre exemple, il lui reste **28 267,37 $**, soit **2,36 % sur 119 jours** pour 1,2 million de dollars de capital propre engagé. Les cours, la parité et les dividendes sont historiques. Les conditions de crédit et de marge sont des hypothèses. [S01](#source-S01) [S02](#source-S02) [S03](#source-S03) [S04](#source-S04)

## Reconstituer l’écart brut et le capital engagé

Le 5 janvier, acheter Pioneer à **230,08 $** coûte **1 150 400 $** pour les 5 000 actions. Chaque titre donne droit à **2,3234 actions Exxon**. Vendre à découvert les **11 617 actions Exxon** correspondantes à **102,63 $** rapporte **1 192 252,71 $** en espèces, avec autant de titres à restituer. À la fusion, les actions reçues sont livrées au prêteur. La différence entre les deux montants donne les **41 852,71 $** de départ. Le [guide sur la couverture d’Exxon–Pioneer](/guides/couvrir-arbitrage-fusion-paye-en-actions/) détaille cette position et son risque en cas de rupture. [S01](#source-S01) [S02](#source-S02)

Pour mesurer le rendement, supposons que l’investisseur affecte **1 200 000 $ de ses fonds propres** à l’opération. Il en consacre **575 200 $** à l’achat de Pioneer et garde **624 800 $** en espèces en garantie. Il emprunte les **575 200 $** manquants pour régler l’achat. Le produit de la vente d’Exxon reste bloqué. On suppose que ni ce produit ni la garantie en espèces ne sont rémunérés, et qu’il n’y a aucun nouvel apport. Les conditions d’un compte réel peuvent différer. [S06](#source-S06) [S07](#source-S07)

## Inscrire les deux dividendes avec le bon signe

- **Pioneer, au crédit.** Les actionnaires inscrits le 4 mars avaient droit à **1,25 $ de dividende de base et 1,31 $ de part variable**, payables le 22 mars. Sur la position achetée, **5 000 × 2,56 $ = +12 800,00 $**. [S03](#source-S03)
- **Exxon, au débit.** Le dividende trimestriel de **0,95 $** était payable le 11 mars aux actionnaires inscrits le 14 février. Le vendeur à découvert doit en compenser le prêteur, soit **−(11 617 × 0,95 $) = −11 036,15 $** pour le compte. La date d’inscription du dividende suivant était le 15 mai, après la restitution des titres dans cet exemple. [S04](#source-S04) [S05](#source-S05) [S06](#source-S06)

Le solde des deux flux vaut **+1 763,85 $**. Après dividendes, le gain atteint **43 616,56 $**. Le calcul part des cours de clôture du prospectus. Utiliser une série de rendement total qui réinvestit déjà les dividendes reviendrait à les compter deux fois. [S01](#source-S01)

## Séparer la location des actions et les intérêts du crédit

L’emprunt des actions Exxon et le prêt d’argent destiné à l’achat de Pioneer portent sur deux montants différents. Pour isoler leur effet, on retient des intérêts simples sur **119 jours calendaires** (du 5 janvier exclu au 3 mai inclus), avec une année de **360 jours**. Le modèle garde les soldes constants et retient les dates de l’opération pour les deux prêts. [S01](#source-S01) [S02](#source-S02)

| Poste sur les 119 jours | Calcul en dollars | Effet sur le gain |
| --- | --- | ---: |
| Emprunt des actions Exxon | 1 192 252,71 × 1 % × 119 / 360 | −3 941,06 $ |
| Financement de l’achat de Pioneer | 575 200 × 6 % × 119 / 360 | −11 408,13 $ |
| Résultat net des deux coûts | 43 616,56 − 3 941,06 − 11 408,13 | **+28 267,37 $** |

Le **1 %** s’applique ici à une assiette constante égale à la valeur de la vente d’Exxon à l’entrée. Pour refaire le calcul à partir d’un relevé, additionner les frais quotidiens sur l’assiette de garantie et au taux effectivement facturés, entre les dates de règlement. Ajouter les intérêts éventuellement crédités sur le produit de la vente à découvert si les frais ont été saisis bruts. Le **6 %** s’applique uniquement à la dette en espèces. Les deux taux sont illustratifs. [S07](#source-S07)

<figure class="guide-figure gf-compact" aria-labelledby="net-fr-title" aria-describedby="net-fr-desc">
  <div class="gf-title" id="net-fr-title">Du spread brut au gain net</div>
  <span id="net-fr-desc" hidden>Le spread de 41 852,71 $ augmente de 1 763,85 $ après dividendes, puis diminue de 3 941,06 $ et de 11 408,13 $ pour finir à 28 267,37 $.</span>
  <ul class="gf-bars">
    <li class="gf-bar-row">
      <div class="gf-label"><span>Écart de prix</span><b>41 852,71 $</b></div>
      <span class="gf-meter" aria-hidden="true"><span style="--gf-width:calc(100% * 4185271 / 4500000);--gf-fill:var(--color-muted)"></span></span>
    </li>
    <li class="gf-bar-row">
      <div class="gf-label"><span>Après dividendes</span><b>43 616,56 $</b></div>
      <span class="gf-meter" aria-hidden="true"><span class="gf-change" style="--gf-start:calc(100% * 4185271 / 4500000);--gf-width:calc(100% * 176385 / 4500000);--gf-fill:var(--color-signal)"></span></span>
    </li>
    <li class="gf-bar-row">
      <div class="gf-label"><span>Après frais d’emprunt</span><b>39 675,50 $</b></div>
      <span class="gf-meter" aria-hidden="true"><span class="gf-change" style="--gf-start:calc(100% * 3967550 / 4500000);--gf-width:calc(100% * 394106 / 4500000);--gf-fill:var(--color-accent)"></span></span>
    </li>
    <li class="gf-bar-row">
      <div class="gf-label"><span>Après intérêts</span><b>28 267,37 $</b></div>
      <span class="gf-meter" aria-hidden="true"><span class="gf-change" style="--gf-start:calc(100% * 2826737 / 4500000);--gf-width:calc(100% * 1140813 / 4500000);--gf-fill:var(--color-accent)"></span></span>
    </li>
    <li class="gf-bar-row">
      <div class="gf-label"><span>Gain net</span><b>28 267,37 $</b></div>
      <span class="gf-meter" aria-hidden="true"><span style="--gf-width:calc(100% * 2826737 / 4500000);--gf-fill:var(--color-signal)"></span></span>
    </li>
  </ul>
  <figcaption>Montants cumulés en dollars sur 119 jours. Les segments intermédiaires indiquent la variation apportée par chaque poste. Taux supposés : 1 % sur les titres, 6 % sur la dette en espèces. <a href="#source-S01">S01</a> · <a href="#source-S03">S03</a> · <a href="#source-S04">S04</a></figcaption>
</figure>

## Rapporter le gain net aux fonds propres

**28 267,37 / 1 200 000 = 2,36 %** sur la période, avant commissions de transaction et fiscalité. Sur le même capital, le seul écart de prix représentait **3,49 %**. Si le taux d’emprunt d’Exxon passe de **1 % à 2 %** sur les mêmes 119 jours, le surcoût est de **3 941,06 $**. Le résultat descend à **24 326,31 $**, soit **2,03 %**. Une variation du cours final d’Exxon est couverte par la parité à la réalisation de la fusion. Une hausse du coût d’emprunt reste à la charge du porteur. [S01](#source-S01) [S07](#source-S07)

**Pour refaire le calcul dans un tableur**, entrer en colonne B, de B2 à B9 dans cet ordre, l’écart brut (41 852,71), le dividende Pioneer reçu (12 800), le dividende Exxon dû (11 036,15), l’assiette du prêt de titres (1 192 252,71), son taux annuel (1 %), le crédit en espèces (575 200), son taux annuel (6 %) et le nombre de jours (119). Saisir les coûts en valeurs positives. En B10, entrer le capital propre (1 200 000). La formule `=(B2+B3-B4-(B5*B6+B7*B8)*B9/360)/B10` donne le rendement de la période une fois la cellule affichée en pourcentage. Conserver les décimales jusqu’au résultat final.

## Sources

<ol class="sources-list" role="list">
<li id="source-S01">
<span class="source-meta">S01 · ExxonMobil · SEC EDGAR · Publication : 2024-01-08 · Consulté le : 2026-12-29</span>
<a href="https://www.sec.gov/Archives/edgar/data/34088/000119312524003809/d558467d424b3.htm" target="_blank" rel="noopener noreferrer">Prospectus de fusion et cours comparés</a>
<details><summary>Passages et périmètre</summary><p>Prospectus daté du 5 janvier, déposé le 8 janvier 2024. Tableau des cours du 5 janvier et rubrique sur la parité.</p></details>
</li>
<li id="source-S02">
<span class="source-meta">S02 · ExxonMobil · Publication : 2024-05-03 · Consulté le : 2026-12-29</span>
<a href="https://corporate.exxonmobil.com/news/news-releases/2024/0503_ExxonMobil-completes-acquisition-of-Pioneer-Natural-Resources" target="_blank" rel="noopener noreferrer">Réalisation de l’acquisition de Pioneer</a>
<details><summary>Passages et périmètre</summary><p>Confirme la date de réalisation qui met fin à la période de calcul.</p></details>
</li>
<li id="source-S03">
<span class="source-meta">S03 · Pioneer Natural Resources · SEC EDGAR · Publication : 2024-02-22 · Consulté le : 2026-12-29</span>
<a href="https://www.sec.gov/Archives/edgar/data/1038357/000103835724000020/pxd-20231231.htm" target="_blank" rel="noopener noreferrer">Rapport annuel de Pioneer, déclaration du dividende de mars</a>
<details><summary>Passages et périmètre</summary><p>Les passages sur les dividendes indiquent les parts fixe et variable, le 4 mars comme date d’inscription et le 22 mars comme date de paiement.</p></details>
</li>
<li id="source-S04">
<span class="source-meta">S04 · ExxonMobil · Publication : 2024-02-02 · Consulté le : 2026-12-29</span>
<a href="https://corporate.exxonmobil.com/news/news-releases/2024/0202_exxonmobil-announces-2023-results" target="_blank" rel="noopener noreferrer">Dividende Exxon du premier trimestre 2024</a>
<details><summary>Passages et périmètre</summary><p>Le communiqué de résultats 2023 annonce le dividende de 0,95 $ dû en mars.</p></details>
</li>
<li id="source-S05">
<span class="source-meta">S05 · ExxonMobil · Publication : 2024-04-26 · Consulté le : 2026-12-29</span>
<a href="https://investor.exxonmobil.com/company-information/press-releases/detail/1162/exxonmobil-announces-first-quarter-2024-results" target="_blank" rel="noopener noreferrer">Calendrier du dividende Exxon suivant</a>
<details><summary>Passages et périmètre</summary><p>Le deuxième dividende de 2024 a pour date d’inscription le 15 mai et pour date de paiement le 10 juin.</p></details>
</li>
<li id="source-S06">
<span class="source-meta">S06 · SEC · Investor.gov · Publication : 2015-10-29 · Consulté le : 2026-12-29</span>
<a href="https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-51" target="_blank" rel="noopener noreferrer">Vente à découvert, marge et dividendes de remplacement</a>
<details><summary>Passages et périmètre</summary><p>Le bulletin explique la restitution des titres empruntés et l’obligation de compenser le prêteur pour les dividendes.</p></details>
</li>
<li id="source-S07">
<span class="source-meta">S07 · Interactive Brokers · Publication : non datée · Consulté le : 2026-12-29</span>
<a href="https://www.interactivebrokers.com/en/pricing/short-sale-cost.php" target="_blank" rel="noopener noreferrer">Calcul des frais du prêt de titres et des intérêts créditeurs</a>
<details><summary>Passages et périmètre</summary><p>Exemple de facturation d’un courtier. Distingue la valeur de garantie, la commission d’emprunt et les intérêts créditeurs. Les taux de notre scénario sont des hypothèses.</p></details>
</li>
</ol>
