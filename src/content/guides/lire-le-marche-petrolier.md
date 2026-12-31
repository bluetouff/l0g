---
title: "Lire le marché pétrolier : prix, courbe, offre et données"
description: "Guide de référence sur le marché du pétrole : la différence entre Brent et WTI et pourquoi deux prix coexistent, comment le prix se forme entre papier et physique, ce que la forme de la courbe à terme (contango, backwardation) raconte de l'équilibre offre-demande, le rôle de l'OPEP+ et de sa capacité de réserve, la mécanique des stocks stratégiques, et le calendrier des données à suivre : EIA le mercredi, API le mardi, Baker Hughes le vendredi. Avec le marché de 2026, déformé par le choc d'Ormuz, comme cas d'école."
summary: "Le marché pétrolier se lit à travers deux prix de référence, le Brent (mer du Nord, mondial) et le WTI (Cushing, américain) ; un prix qui se forme d'abord sur les marchés à terme puis se décline en différentiels physiques ; une courbe dont la pente signale la tension ou l'abondance ; et un équilibre offre-demande piloté par l'OPEP+, le schiste américain et les stocks. Le suivre suppose de connaître le calendrier des données : inventaires EIA le mercredi, capacité de réserve, rapports mensuels de l'IEA et de l'OPEP."
pubDate: 2026-07-04T21:00:00+02:00
updatedDate: 2027-01-01
tags: ["pétrole", "matières premières", "macro"]
category: marches
draft: false
---

*Le pétrole a un prix que tout le monde cite et presque personne ne sait lire. Un titre annonce « le baril à tant », mais lequel, le Brent ou le WTI ? Le prix au comptant ou celui d'un contrat qui expire dans trois mois ? La vraie information n'est pas dans le niveau, elle est dans l'écart entre les prix, la forme de la courbe et le sens des stocks. Ce guide reprend la mécanique du marché pétrolier, de la formation du prix aux données à surveiller. Le [choc du détroit d’Ormuz en 2026](https://www.iea.org/reports/oil-market-report-june-2026) illustre la différence entre les objectifs de production et le brut disponible.*

## Deux prix pour un seul marché

Il n'existe pas un prix du pétrole, mais une famille de prix de référence, ou benchmarks, chacun rattaché à une qualité de brut et à un lieu de livraison. Deux dominent la conversation mondiale. Le **Brent**, issu de gisements de la mer du Nord, est un brut léger et peu soufré, livré par voie maritime : c'est le prix maritime, exportable partout, qui sert de référence à environ **deux tiers** du brut échangé internationalement, et l'ensemble du complexe Brent encadre le prix de **75 à 80 %** du pétrole mondial. Le **WTI**, ou West Texas Intermediate, est lui aussi léger et doux, mais livré à terre, à Cushing dans l'Oklahoma, un nœud de pipelines sans accès direct à la mer. C'est le marqueur du marché américain.

Le **spread Brent–WTI** se calcule en soustrayant le prix du WTI de celui du Brent. Il évolue avec les coûts de transport, la qualité des bruts et la disponibilité des cargaisons sur chaque marché. Pour mesurer son évolution pendant le choc d’Ormuz en 2026, prenons les moyennes mensuelles au comptant du [Brent en Europe](https://www.eia.gov/dnav/pet/hist/LeafHandler.ashx?f=M&n=PET&s=RBRTE) et du [WTI à Cushing](https://www.eia.gov/dnav/pet/hist/LeafHandler.ashx?f=M&n=PET&s=RWTC), publiées par l’EIA. En mars, **103,13 − 91,38 = 11,75 dollars par baril**. En juin, **85,40 − 84,81 = 0,59 dollar par baril**.

Ce sont deux moyennes mensuelles. Pour comparer des contrats à terme, il faut choisir des échéances comparables. L’[EIA documente](https://www.eia.gov/TODAYinenergy/detail.php?id=67544) comment, pendant le choc, les prix sur les livraisons immédiates ont pu s’écarter des cours à terme.

À côté de ces deux marqueurs occidentaux, un troisième compte pour l'Asie : le **Dubai/Oman**, brut plus lourd et plus soufré, référence des cargaisons du Golfe vers l'Est. L'OPEP publie par ailleurs son propre panier, l'OPEC Reference Basket, moyenne pondérée des bruts de ses membres. Lire une cotation, c'est donc toujours se demander lequel de ces prix on regarde, car ils ne racontent pas la même géographie.

<figure class="guide-figure">
  <div class="gf-title">Deux marqueurs, une seule matière</div>
  <div class="gf-unit">Deux références de prix pour des bruts légers.</div>
  <dl class="gf-grid">
    <div><dt>Brent</dt><dd>Mer du Nord · léger, doux Livré par bateau, exportable Référence des cargaisons maritimes Coté sur ICE (Londres)</dd></div>
    <div><dt>WTI</dt><dd>Cushing, Oklahoma · léger, doux Livré à terre, enclavé Marqueur du marché américain Coté sur NYMEX / CME</dd></div>
  </dl>
  <figcaption>L’écart entre les moyennes au comptant s’est resserré de <strong>11,75 $ en mars à 0,59 $ en juin 2026</strong>, par baril. Sources · EIA, <a href="https://www.eia.gov/dnav/pet/hist/LeafHandler.ashx?f=M&n=PET&s=RBRTE">Brent</a> et <a href="https://www.eia.gov/dnav/pet/hist/LeafHandler.ashx?f=M&n=PET&s=RWTC">WTI</a>.</figcaption>
</figure>

## Comment se forme le prix : papier et physique

Le prix qui défile sur les écrans n'est pas celui d'un baril qu'on se passe de main en main. Il naît sur les **marchés à terme**, où s'échangent des contrats standardisés d'achat ou de vente à une date future : le Brent sur l'ICE à Londres, le WTI sur le NYMEX, filiale du CME à New York. Le volume de ces contrats papier dépasse de très loin le pétrole physiquement livré : pour chaque baril réellement produit, il s'en échange plusieurs dizaines sur le papier. C'est là, dans cette masse de contrats, que se fait la découverte du prix, parce que c'est là que se concentrent la liquidité et l'information.

Le marché physique, lui, se raccroche à ces références. Une cargaison réelle ne se vend pas à un prix négocié dans le vide, mais à un **différentiel** par rapport au benchmark : tel brut se traite à « Dated Brent moins 1,20 dollar », tel autre à un premium. Le différentiel encaisse la qualité précise du brut, sa densité, sa teneur en soufre, sa localisation et l'état de la demande locale des raffineurs. Le prix affiché donne donc la marée générale ; le différentiel dit le niveau exact de chaque crique.

Cette architecture a une conséquence que l'on oublie souvent. Comme le prix se forme d'abord sur des contrats financiers, il incorpore des anticipations, des couvertures de producteurs et de compagnies aériennes, et des positions spéculatives. Le positionnement des intervenants se lit dans le rapport hebdomadaire [COT de la CFTC](/guides/lire-cot-cftc/), qui répartit les positions ouvertes entre catégories de traders. Un prix qui monte peut refléter une pénurie physique réelle comme un simple repositionnement financier ; distinguer les deux est le cœur du métier.

## Contango et backwardation : lire la pente de la courbe

Chaque échéance a son prix. En **backwardation**, les échéances proches valent plus cher que les lointaines. La [note de l’EIA sur le Brent d’avril 2026](https://www.eia.gov/TodayinEnergy/detail.php?id=67544) relie la cherté du comptant, par rapport aux futures, à la recherche de barils de remplacement à livrer rapidement pendant la fermeture d’Ormuz.

En **contango**, les échéances lointaines valent plus cher que les proches. Acheter aujourd’hui et vendre à terme peut rémunérer le stockage si l’écart couvre l’entreposage, le financement, les pertes et les coûts de livraison. Avec un achat fictif à **70 $** le baril, une vente à terme à **73 $** et **2 $** de coûts, il reste **1 $** par baril. Si les coûts atteignent 4 $, l’opération perd 1 $.

Le **20 avril 2020**, le contrat WTI le plus proche a clôturé à [**−37,63 $ le baril**](https://www.eia.gov/todayinenergy/detail.php?id=43495). L’EIA relève à la fois un manque de capacité de stockage disponible à Cushing et une faible liquidité à l’approche de l’échéance. Le prix concernait ce contrat et sa livraison.

<figure class="guide-figure">
  <div class="gf-title">Les deux pentes de la courbe à terme du pétrole</div>
  <div class="gf-unit">Prix relatif du baril, courbes schématiques</div>
  <div class="gf-series"><span style="--gf-series-color:var(--color-amber)">Contango</span><span style="--gf-series-color:var(--color-signal)">Backwardation</span></div>
  <svg class="gf-plot" viewBox="0 0 360 112" role="img" aria-label="Les deux pentes de la courbe à terme du pétrole" style="width:100%;height:auto">
    <path d="M14 14V98H346" fill="none" stroke="var(--color-line-strong)"/>
    <path d="M19 54H336" stroke="var(--color-line-strong)" stroke-dasharray="4 4"/>
    <path d="M19 54Q170 18 337 17" fill="none" stroke="var(--color-amber)" stroke-width="2.5"/>
    <path d="M19 54Q170 89 337 92" fill="none" stroke="var(--color-signal)" stroke-width="2.5"/>
    <circle cx="19" cy="54" r="3" fill="currentColor"/>
  </svg>
  <div class="gf-scale"><span>Comptant</span><span>Échéance future</span></div>
  <div class="gf-notes">
    <p>Futur &gt; comptant · comparer l’écart au coût de portage</p>
    <p>Comptant &gt; futur · prime pour la livraison immédiate</p>
  </div>
  <figcaption>Un prix à terme supérieur au comptant peut financer le stockage si l’écart couvre les coûts de portage. La backwardation donne une prime à la livraison immédiate. Source · Schéma l0g.</figcaption>
</figure>

## L'offre : OPEP+, schiste et capacité de réserve

Trois éléments permettent de lire l’offre. D’abord, les objectifs de production de l’**OPEP+**, qui réunit l’OPEP et des producteurs partenaires. Le [1er mars 2026](https://www.opec.org/pr-detail/593-1-march-2026.html), huit pays ont décidé de relever de **206 000 barils par jour** leur objectif collectif pour avril. Pour connaître les volumes effectivement produits, il faut ensuite consulter les relevés mensuels. Un pays peut manquer de débouchés pour son brut même si son quota augmente.

Le deuxième acteur est le pétrole de schiste américain, dont la souplesse a fait des États-Unis le premier producteur mondial. À la différence des puits conventionnels, un puits de schiste se met en route et s'épuise vite, ce qui rend l'offre américaine réactive au prix : elle enfle quand le baril est cher, ralentit quand il tombe. C'est ce qui a longtemps fait du schiste une force de rappel, plafonnant les hausses durables.

Enfin, la **capacité de réserve effective** mesure le débit supplémentaire que les producteurs peuvent fournir durablement. L’[Agence internationale de l’énergie (AIE)](https://www.iea.org/reports/oil-market-report-june-2026) retient un délai de mobilisation de **90 jours**. L’[agence américaine EIA](https://www.eia.gov/TodayinEnergy/detail.php?id=66904) explique pourquoi une interruption subie limite la capacité disponible. Un puits à l’arrêt faute de voie d’exportation ne donne pas la même marge de manœuvre qu’un puits volontairement bridé.

Dans le [rapport de juin 2026 de l’AIE](https://www.iea.org/reports/oil-market-report-june-2026), ouvrez le tableau « OPEC+ crude oil production », colonne « Eff Spare Cap vs May ». Pour **mai 2026**, l’OPEP dispose de 0,05 million de barils par jour de marge et ses partenaires de 0,13 million. Le total atteint **0,05 + 0,13 = 0,18 million, soit 180 000 barils par jour**.

Pourquoi la simple soustraction donne-t-elle autant de barils supplémentaires ? La capacité du tableau atteint 43,7 millions de barils par jour et la production 30,3 millions. L’écart de 13,4 millions inclut des volumes rendus indisponibles par les perturbations autour du détroit d’Ormuz. Seule la dernière colonne isole la marge effective.

## La demande : où va le baril

Les transports, la pétrochimie et l’industrie absorbent une large part de la demande. Les achats de brut d’un pays peuvent aussi servir à alimenter ses réservoirs. C’est une raison de rapprocher ses importations de ses variations de stocks, comme dans notre analyse du [rôle des stocks chinois](/posts/petrole-le-stock-chinois-qui-plafonne-les-prix/).

Comparez les projections mensuelles de l’AIE, de l’OPEP et de l’EIA à date et horizon identiques. Dans son [édition de juin 2026](https://www.iea.org/reports/oil-market-report-june-2026), l’AIE prévoyait pour 2026 une baisse de la demande mondiale de **1,1 million de barils par jour** en moyenne par rapport à 2025. Elle attribuait la révision aux prix élevés des carburants et aux difficultés d’approvisionnement.

## Les stocks, amortisseur et signal

Les membres de l’AIE importateurs nets doivent détenir au moins **90 jours d’importations nettes** de pétrole, sur la base de la moyenne quotidienne de l’année civile précédente. Un pays qui importait un million de barils nets par jour doit donc pouvoir justifier de 90 millions de barils de stocks admissibles. Les [exportateurs nets sont exemptés de ce minimum](https://www.iea.org/data-and-statistics/data-tools/oil-stocks-of-iea-countries). Les [modalités de l’AIE](https://www.iea.org/reports/oil-security-policy) autorisent une combinaison de stocks détenus par l’État, une agence spécialisée ou l’industrie.

Pour comparer les [réserves stratégiques](/glossaire/spr/), commencez par identifier le détenteur. En **décembre 2025**, l’[EIA](https://www.eia.gov/TodayinEnergy/detail.php?id=67504) estimait à environ **360 millions de barils** les stocks publics de brut en Chine. La réserve stratégique fédérale américaine (SPR) en contenait près de **414 millions**. À périmètre public comparable, les États-Unis détenaient donc environ **54 millions de barils de plus**.

Dans sa définition large pour la Chine, l’EIA inclut aussi environ un milliard de barils commerciaux auxquels elle attribue une fonction stratégique. Elle arrive alors à près de **1,4 milliard de barils**. Comparer ce total à la seule SPR américaine inverserait le classement en comptant les stocks commerciaux d’un seul côté.

Au niveau hebdomadaire, ce sont les variations de stocks commerciaux qui font bouger les prix. Une hausse inattendue signale une offre qui dépasse la demande, un facteur baissier ; un tirage marqué, l'inverse. Le point de Cushing, où se dénoue le WTI, est suivi de près : quand ses cuves se remplissent, le WTI se déprécie face au Brent.

<aside class="guide-signal" aria-label="Indicateur l0g">
  <span>Indicateur l0g</span>
  <strong>Comment situer un choc pétrolier ?</strong>
  <p>L’indice l0g suit aussi le gaz et l’électricité. Son historique permet de situer la tension actuelle par rapport aux épisodes précédents.</p>
  <a href="/series/indice-tension-energie/">Voir l’indice de tension énergétique <span aria-hidden="true">↗</span></a>
</aside>

## Les données à suivre, et quand

Le marché pétrolier a l'avantage d'être richement documenté, et gratuitement pour l'essentiel. Quatre rendez-vous structurent la semaine et le mois.

- **API, le mardi à 16 h 30 (heure de l'Est).** L'American Petroleum Institute publie une estimation privée des stocks américains, veille du chiffre officiel. Moins fiable, mais scrutée comme avant-goût.
- **EIA, le mercredi à 10 h 30.** Le *Weekly Petroleum Status Report* est la donnée reine : stocks de brut et de produits raffinés, niveau de Cushing, taux d'utilisation des raffineries, production américaine. C'est le rapport qui déplace le plus les prix à court terme.
- **Baker Hughes, le vendredi à 13 h 00.** Le décompte hebdomadaire des plateformes de forage en activité aux États-Unis, indicateur avancé de la production de schiste à venir. Moins immédiat, mais révélateur de la tendance.
- **Les rapports mensuels.** L'IEA (*Oil Market Report*), l'OPEP (*Monthly Oil Market Report*) et l'EIA (*Short-Term Energy Outlook*) donnent chacun leur lecture de l'équilibre offre-demande. Les comparer, plutôt que se fier à un seul, est le réflexe juste, tant leurs hypothèses diffèrent.

Pour situer ces sorties dans le temps, les dates doivent être vérifiées auprès des organismes répertoriés dans nos [sites de référence](/sites-reference/), et le [glossaire](/glossaire/) reprend les sigles employés ici.

## Lire le marché en pratique

Bien lu, le prix du pétrole cesse d'être un chiffre unique pour devenir un système de signaux. Le niveau donne l'humeur ; le spread Brent-WTI donne la géographie ; la pente de la courbe, contango ou backwardation, donne l'état de tension ; la capacité de réserve de l'OPEP+ donne la fragilité ; et le sens des stocks, hebdomadaire à l'EIA, donne la dynamique de court terme. Aucun de ces éléments ne se suffit à lui-même, mais ensemble ils dessinent une image que le gros titre, seul, ne donne jamais.

En mai 2026, l’[AIE](https://www.iea.org/reports/oil-market-report-june-2026) a relevé une baisse de 143 millions de barils des stocks mondiaux observés. Sur 31 jours, le prélèvement moyen atteint **143 ÷ 31 ≈ 4,6 millions de barils par jour**. Le débit s’exprime dans la même unité que la capacité de réserve. Le prélèvement couvre les stocks du monde entier, tandis que la marge calculée plus haut concerne le brut de l’OPEP+. Pour suivre la transmission des prix des carburants aux consommateurs, voir le [guide du CPI américain](/guides/lire-le-cpi-inflation-us/).

---

**Sources principales :**

- [U.S. Energy Information Administration, *Weekly Petroleum Status Report* (calendrier et contenu)](https://www.eia.gov/petroleum/supply/weekly/) : publication le mercredi à 10 h 30, stocks de brut et de produits, niveau de Cushing, taux d'utilisation des raffineries.
- [U.S. Energy Information Administration, *Short-Term Energy Outlook*, marché mondial du pétrole](https://www.eia.gov/outlooks/steo/report/global_oil.php) : équilibre offre-demande, prévisions de prix, effet du choc d'Ormuz sur 2026.
- [AIE, rapport pétrolier de juin 2026](https://www.iea.org/reports/oil-market-report-june-2026), tableau de production de brut de l’OPEP+, colonne de capacité effective en mai, prévision de demande et variations de stocks.
- EIA, prix spot mensuels en dollars par baril pour le [Brent en Europe](https://www.eia.gov/dnav/pet/hist/LeafHandler.ashx?f=M&n=PET&s=RBRTE) et le [WTI à Cushing](https://www.eia.gov/dnav/pet/hist/LeafHandler.ashx?f=M&n=PET&s=RWTC).
- [EIA, écarts entre le Brent au comptant et à terme en 2026](https://www.eia.gov/TODAYinenergy/detail.php?id=67544).
- [Charles Schwab, *Energy Investing: WTI vs. Brent Crude Oil*](https://www.schwab.com/learn/story/energy-investing-basics-wti-vs-brent-crude-oil) : Brent maritime et mondial, WTI livré à Cushing, part du Brent dans le brut échangé.
- [OPEP, décision du 1er mars pour avril 2026](https://www.opec.org/pr-detail/593-1-march-2026.html) et [EIA, définitions de la capacité de production](https://www.eia.gov/TodayinEnergy/detail.php?id=66904).
- AIE, [minimum de stocks et exemptions](https://www.iea.org/data-and-statistics/data-tools/oil-stocks-of-iea-countries) et [modalités de détention](https://www.iea.org/reports/oil-security-policy).
- [EIA, stocks publics et commerciaux en Chine et aux États-Unis en décembre 2025](https://www.eia.gov/TodayinEnergy/detail.php?id=67504).
- [CME Group, *Understanding the Oil Data Report*](https://www.cmegroup.com/education/courses/learn-about-key-economic-events/understanding-the-oil-data-report) : calendrier API (mardi), EIA (mercredi), rôle des inventaires dans la formation du prix.
