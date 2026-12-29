---
title: "Calculer l’effet d’un report de fusion sur le rendement annualisé"
description: "Prolongez l’arbitrage Exxon–Pioneer de 30 ou 90 jours et calculez le surcoût des emprunts, l’effet des dividendes et la baisse du rendement annualisé."
summary: "À taux inchangés, 30 jours de plus auraient coûté 3 869,54 $ de portage sur Exxon–Pioneer et 90 jours, 11 608,63 $. Le rendement annualisé serait passé de 7,40 % à 5,05 % ou 2,44 %, à dividendes constants."
pubDate: 2026-12-29T10:43:00+01:00
category: marches
tags: ["arbitrage de fusion","rendement annualisé","prêt de titres","ExxonMobil"]
draft: false
---

ExxonMobil a racheté Pioneer le **3 mai 2024**, **119 jours** après l’ouverture de la position de notre exemple. Si l’échange avait pris **30 jours** de plus, prolonger l’emprunt des actions Exxon et le crédit utilisé pour acheter Pioneer aurait coûté **3 869,54 $**. Avec **90 jours** de plus, le surcoût aurait atteint **11 608,63 $**. Dans les deux cas, le capital aurait aussi été bloqué plus longtemps. Le rendement annualisé baisse donc à la fois parce que le gain diminue et parce qu’il faut attendre davantage pour le réaliser. [S01](#source-S01) [S02](#source-S02)

## Calculer le coût d’une journée supplémentaire

On reprend le lot du [guide sur le rendement net d’Exxon–Pioneer](/guides/calculer-rendement-net-arbitrage-fusion/). Il comprend **5 000 actions Pioneer** achetées et **11 617 actions Exxon** vendues à découvert le 5 janvier 2024, avec **1 200 000 $ de fonds propres** engagés. Le scénario suppose que la fusion aboutit à la parité prévue de **2,3234 actions Exxon par action Pioneer** et que le crédit et le prêt de titres restent disponibles. La clôture du 3 mai est historique. Les 30 et 90 jours sont des hypothèses en jours calendaires. [S01](#source-S01) [S02](#source-S02)

- **Prêt de titres.** À 1 % par an sur une assiette constante de 1 192 252,71 $, le coût est de **33,12 $ par jour**.
- **Crédit en espèces.** À 6 % par an sur les 575 200 $ empruntés pour acheter Pioneer, le coût est de **95,87 $ par jour**.

Les deux intérêts se calculent sur une année de **360 jours**. Le coût quotidien avant arrondi vaut **(1 192 252,71 × 1 % + 575 200 × 6 %) ÷ 360 = 128,9847975 $**. On le multiplie par le nombre de jours de report avant d’arrondir. Les taux et les assiettes sont ceux du modèle, avec zéro intérêt créditeur. Le relevé du courtier peut appliquer des taux variables, réévaluer la garantie du prêt de titres et compter les jours à partir du règlement. [S03](#source-S03)

## Mesurer séparément le délai et la baisse du gain

Le **rendement annualisé composé** répond à une question de comparaison. Quel taux sur un an donnerait la répétition du même rendement de période au même rythme ? Pour un gain net *G*, un capital *C* et *J* jours, il vaut **(1 + G ÷ C)^(365 ÷ J) − 1**. On utilise ici **365 jours pour annualiser le rendement**. Les 360 jours servent à calculer la facture des deux emprunts. Pour isoler le délai, on regroupe les flux de l’exemple en un gain net de période, y compris les dividendes, sans réinvestissement intermédiaire.

Le résultat de référence est de **28 267,37 $** sur 119 jours, après dividendes de mars et frais de portage simulés, avant commissions de transaction et fiscalité. La colonne « Délai seul » conserve ce gain et allonge la durée. La dernière colonne intègre aussi les frais supplémentaires. Les deux colonnes conservent les mêmes dividendes pour rendre l’effet des emprunts visible.

| Durée totale | Surcoût des emprunts | Gain net de période | Délai seul, annualisé | Avec surcoût, annualisé |
| --- | ---: | ---: | ---: | ---: |
| 119 jours | 0,00 $ | 28 267,37 $ | 7,40 % | 7,40 % |
| 149 jours (+30) | 3 869,54 $ | 24 397,83 $ | 5,87 % | 5,05 % |
| 209 jours (+90) | 11 608,63 $ | 16 658,74 $ | 4,15 % | 2,44 % |

Avec **30 jours** de report, l’arbitragiste paie **993,54 $** de plus pour les actions Exxon et **2 876,00 $** de plus sur son crédit. Le gain de période tombe à **2,03 %** du capital engagé, soit **5,05 % annualisés** sur 149 jours. Avec **90 jours**, les deux coûts supplémentaires sont de **2 980,63 $** et **8 628,00 $**. Le gain de période est alors de **1,39 %**, soit **2,44 % annualisés** sur 209 jours.

<figure class="central-bank-figure" style="max-width:28rem;padding-bottom:1rem">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 252" role="img" aria-labelledby="delay-fr-title delay-fr-desc" style="display:block;width:100%;height:auto">
<title id="delay-fr-title">Rendement annualisé selon la durée</title><desc id="delay-fr-desc">De 119 à 209 jours, le rendement baisse de 7,40 à 4,15 % à gain constant. Avec les coûts supplémentaires, il tombe à 2,44 %.</desc>
<g fill="var(--color-paper)" font-size="16">
<text x="12" y="21">Rendement annualisé selon la durée</text>
<path d="M12 43H36" stroke="var(--color-muted)" stroke-width="2.5" stroke-dasharray="5 3"/><text x="43" y="49">Délai seul</text>
<path d="M205 43H229" stroke="var(--color-accent)" stroke-width="2.5"/><text x="236" y="49">Délai et portage</text>
<path d="M65 68H380 M65 131H380" stroke="var(--color-line-strong)" stroke-dasharray="2 4"/><path d="M65 194H380" stroke="var(--color-muted)"/>
<text x="52" y="73" text-anchor="end">8 %</text><text x="52" y="136" text-anchor="end">4 %</text><text x="52" y="199" text-anchor="end">0 %</text>
<path d="M65 77.45L170 101.55L380 128.64" fill="none" stroke="var(--color-muted)" stroke-width="2.5" stroke-dasharray="5 3"/>
<path d="M65 77.45L170 114.46L380 155.57" fill="none" stroke="var(--color-accent)" stroke-width="2.5"/>
<g fill="var(--color-accent)"><circle cx="65" cy="77.45" r="3"/><circle cx="170" cy="114.46" r="3"/><circle cx="380" cy="155.57" r="3"/></g>
<text x="65" y="218" text-anchor="middle">119</text><text x="170" y="218" text-anchor="middle">149</text><text x="380" y="218" text-anchor="middle">209</text>
<text x="222" y="243" text-anchor="middle">Jours calendaires</text>
</g></svg>
<figcaption>Taux composés sur une base de 365 jours. Le portage ajoute 128,9847975 $ par jour de report dans ce scénario. Les deux courbes gardent les dividendes constants.</figcaption>
</figure>

## Vérifier si le report franchit un détachement de dividende

Les deux reports prolongent la vente à découvert au-delà du dividende Exxon de **0,95 $** mis en paiement le **10 juin 2024**, avec une date d’inscription au **15 mai**. Si Exxon conserve ce calendrier et que la position courte est toujours ouverte au détachement, l’arbitragiste doit compenser le prêteur de **11 617 × 0,95 $ = 11 036,15 $** supplémentaires. Le flux est dû même si les actions sont rendues entre le détachement et la mise en paiement. Dans l’opération réalisée le 3 mai, le modèle rend les actions avant cette échéance. [S02](#source-S02) [S04](#source-S04) [S05](#source-S05) [S06](#source-S06)

Si Pioneer ne verse rien de plus, la facture totale du report monte à **14 905,69 $** sur 30 jours et **22 644,78 $** sur 90 jours, par rapport au scénario de référence. Le rendement annualisé tombe alors à **2,75 %** ou **0,82 %**. Le contrat permettait aussi un dividende trimestriel Pioneer d’au plus **1,25 $ par action** pour une date d’inscription à partir du 1er avril. Si Pioneer avait déclaré ce montant et si le porteur y avait eu droit, il aurait récupéré **6 250 $**, ramenant le coût du report à **8 655,69 $** ou **16 394,78 $**. Ces calculs font varier le dividende d’une opération hypothétiquement prolongée. [S01](#source-S01) [S04](#source-S04)

## Refaire le calcul dans un tableur

Saisir en **B2** le gain net de référence (28 267,3690975), en **B3** le coût quotidien avant arrondi (128,9847975), en **B4** le capital (1 200 000), en **B5** les jours de référence (119) et en **B6** les jours de report (30 ou 90). En **B7**, saisir le dividende supplémentaire sur la position achetée et en **B8** la compensation supplémentaire due au prêteur. Les deux valeurs sont positives et valent zéro si l’on isole le coût des emprunts. Le coût du report est `=B3*B6-B7+B8`. Le rendement annualisé est `=(1+(B2-B3*B6+B7-B8)/B4)^(365/(B5+B6))-1`, à afficher en pourcentage.

## Sources

<ol class="sources-list" role="list">
<li id="source-S01">
<span class="source-meta">S01 · ExxonMobil · SEC EDGAR · Publication : 2024-01-08 · Consulté le : 2026-12-29</span>
<a href="https://www.sec.gov/Archives/edgar/data/34088/000119312524003809/d558467d424b3.htm" target="_blank" rel="noopener noreferrer">Prospectus de fusion Exxon–Pioneer</a>
<details><summary>Passages et périmètre</summary><p>Prospectus daté du 5 janvier, déposé le 8 janvier 2024. Cours du 5 janvier, parité fixe et rubrique Dividends, dont le plafond de 1,25 $ pour Pioneer à partir d’avril.</p></details>
</li>
<li id="source-S02">
<span class="source-meta">S02 · ExxonMobil · SEC EDGAR · Publication : 2024-05-03 · Consulté le : 2026-12-29</span>
<a href="https://www.sec.gov/Archives/edgar/data/34088/000095010324006322/dp210867_8k.htm" target="_blank" rel="noopener noreferrer">Déclaration de réalisation de la fusion</a>
<details><summary>Passages et périmètre</summary><p>Le formulaire 8-K confirme la réalisation le 3 mai 2024 et la conversion des actions Pioneer.</p></details>
</li>
<li id="source-S03">
<span class="source-meta">S03 · Interactive Brokers · Publication : non datée · Consulté le : 2026-12-29</span>
<a href="https://www.interactivebrokers.com/en/pricing/short-sale-cost.php" target="_blank" rel="noopener noreferrer">Frais de prêt de titres et intérêts sur le produit de la vente</a>
<details><summary>Passages et périmètre</summary><p>Exemple de facturation d’un courtier. L’assiette de garantie et le taux effectif peuvent varier. Les taux du guide sont des hypothèses.</p></details>
</li>
<li id="source-S04">
<span class="source-meta">S04 · ExxonMobil · Publication : 2024-04-26 · Consulté le : 2026-12-29</span>
<a href="https://investor.exxonmobil.com/company-information/press-releases/detail/1162/exxonmobil-announces-first-quarter-2024-results" target="_blank" rel="noopener noreferrer">Annonce du dividende Exxon de juin</a>
<details><summary>Passages et périmètre</summary><p>Le communiqué indique 0,95 $ par action, avec inscription au 15 mai et mise en paiement le 10 juin 2024.</p></details>
</li>
<li id="source-S05">
<span class="source-meta">S05 · SEC · Investor.gov · Publication : 2015-10-29 · Consulté le : 2026-12-29</span>
<a href="https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-51" target="_blank" rel="noopener noreferrer">Vente à découvert et compensation des dividendes</a>
<details><summary>Passages et périmètre</summary><p>Le bulletin explique la restitution des titres et le paiement compensatoire au prêteur en cas de dividende.</p></details>
</li>
<li id="source-S06">
<span class="source-meta">S06 · SEC · Investor.gov · Publication : non datée · Consulté le : 2026-12-29</span>
<a href="https://www.investor.gov/introduction-investing/investing-basics/glossary/ex-dividend-dates-when-are-you-entitled-stock-and" target="_blank" rel="noopener noreferrer">Date de détachement et droit au dividende</a>
<details><summary>Passages et périmètre</summary><p>Explique la différence entre détachement, date d’inscription et mise en paiement. Les règles de règlement peuvent changer selon la période.</p></details>
</li>
</ol>
