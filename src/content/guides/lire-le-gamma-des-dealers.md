---
title: "Lire le gamma des dealers et les flux de couverture"
description: "Suivre le delta, le gamma net des teneurs de marché et leurs flux de couverture. Vérifier l’hypothèse de gamma squeeze avec le rapport de la SEC sur GameStop."
summary: "Quand un teneur de marché couvre son delta, une position longue gamma conduit à vendre après une hausse et à acheter après une baisse. Une position courte gamma inverse ces flux. Leur effet dépend de l’exposition nette et de la liquidité. Le dossier GameStop montre quelles données peuvent départager les hypothèses."
pubDate: 2026-07-10T16:00:00+02:00
updatedDate: 2026-12-31T16:24:00+01:00
tags: ["options", "volatilité", "marchés", "gamma"]
category: marches
draft: false
---

*Quand le cours du sous-jacent change, un teneur de marché peut ajuster sa couverture en achetant ou en vendant ce sous-jacent. Le sens de ces ordres dépend du gamma net du portefeuille. Pour relier les ordres à un mouvement de marché, il faut aussi connaître leur taille et la liquidité au moment de leur exécution.*

## Options, delta et gamma : le minimum vital

Une [option](/glossaire/option/) donne le droit d’acheter un actif (call) ou de le vendre (put) à un prix fixé, selon les modalités du contrat. Le [delta](/glossaire/delta/) mesure la sensibilité locale du prix de l’option au cours du sous-jacent. Avec un delta de 0,5, une petite hausse du sous-jacent d’une unité correspond à une hausse d’environ 0,5 unité de la valeur de l’option, à autres paramètres constants. Le [gamma](/glossaire/gamma/) mesure la variation du delta quand le cours bouge. [Options Industry Council, définitions du delta et du gamma](https://www.optionseducation.org/advancedconcepts/understanding-options-greeks).

Près du prix d’exercice, une option de très courte durée peut avoir un gamma élevé. Le delta d’une seule option peut donc changer vite, tandis que des positions opposées dans le portefeuille s’annulent en partie. [Options Industry Council, gamma et échéance](https://www.optionseducation.org/advancedconcepts/gamma).

## Le dealer qui doit se couvrir

Un [teneur de marché](/glossaire/teneur-de-marche/) peut couvrir le delta net de son portefeuille avec des actions ou des contrats à terme. Un call vendu isolément donne un delta négatif, que le teneur peut compenser en achetant le sous-jacent. Un put vendu isolément donne un delta positif, qu’il peut compenser en le vendant.

La couverture est une décision de gestion du risque. Sa fréquence dépend notamment des limites de risque, du coût d’exécution et des positions qui se compensent déjà dans le portefeuille.

## Long gamma, short gamma : amortir ou amplifier

Si le teneur maintient un delta proche de zéro, le gamma détermine le sens de l’ajustement quand le sous-jacent bouge. Avec un gamma net positif, il vend après une hausse et achète après une baisse. Avec un gamma net négatif, il fait l’inverse. L’effet sur le cours dépend de l’ampleur de ces ordres par rapport aux autres flux.

<figure class="infographic" style="padding-bottom:1.75rem">
<table>
<caption>Sens des ordres pour une couverture en delta</caption>
<thead><tr><th scope="col" style="font-size:0.8125rem;letter-spacing:normal;text-transform:none">Sous-jacent</th><th scope="col" style="font-size:0.8125rem;letter-spacing:normal;text-transform:none">Gamma +</th><th scope="col" style="font-size:0.8125rem;letter-spacing:normal;text-transform:none">Gamma −</th></tr></thead>
<tbody><tr><th scope="row" style="font-size:0.8125rem;letter-spacing:normal;text-transform:none">Hausse</th><td>Vendre</td><td>Acheter</td></tr><tr><th scope="row" style="font-size:0.8125rem;letter-spacing:normal;text-transform:none">Baisse</th><td>Acheter</td><td>Vendre</td></tr></tbody>
</table>
<figcaption>Schéma de couverture à autres paramètres constants. <a href="https://www.cboe.com/insights/posts/volatility-insights-evaluating-the-market-impact-of-spx-0-dte-options/">Cboe, analyse du gamma net sur les options SPX</a>.</figcaption>
</figure>

Le *gamma flip* est le niveau de cours auquel un modèle estime que le gamma net change de signe. La position ouverte ne donne pas publiquement la répartition des contrats entre teneurs et clients. Les fournisseurs de données doivent donc poser des hypothèses pour obtenir une estimation.

## Le régime 0DTE

Les [options 0DTE](/glossaire/0dte/) expirent le jour de la transaction. Près du prix d’exercice, le delta peut alors varier rapidement avec le cours du sous-jacent. Deux transactions peuvent toutefois laisser le teneur de marché avec des expositions opposées. Dans son [analyse des options SPX de septembre 2023](https://www.cboe.com/insights/posts/volatility-insights-evaluating-the-market-impact-of-spx-0-dte-options/), Cboe distingue le nombre de contrats échangés du gamma net que les teneurs doivent gérer. Pour évaluer l’effet d’une couverture sur le marché, il faut aussi comparer son volume estimé à la liquidité disponible.

## Vanna, charm et les rallyes alimentés par les options

La volatilité implicite et le temps restant avant l’expiration modifient aussi le delta. La *vanna* mesure sa sensibilité à la volatilité implicite. Le *charm* mesure sa variation avec le passage du temps. Le sens de la couverture dépend de la sensibilité nette du portefeuille. [Options Industry Council, sensibilités d’ordre supérieur](https://www.optionseducation.org/news/may-office-hours-faqs).

<span id="quand-le-gamma-casse--volmageddon-et-gamestop"></span>

## GameStop et les données de couverture

Dans un [gamma squeeze](/glossaire/gamma-squeeze/) haussier, des teneurs de marché courts gamma peuvent être amenés à acheter le sous-jacent quand il monte. Leurs achats de couverture peuvent renforcer la hausse, selon la taille de l’exposition et la liquidité du titre.

En janvier 2021, le volume d’options sur GameStop a fortement augmenté chez les particuliers. Le [rapport des services de la SEC](https://www.sec.gov/files/staff-report-equity-options-market-struction-conditions-early-2021.pdf#page=30) attribue l’essentiel de cette hausse aux achats de puts. Il indique aussi que les teneurs de marché achetaient des calls, alors que le mécanisme proposé suppose qu’ils en vendent. Les services de la SEC n’ont pas trouvé de preuve d’un gamma squeeze dans les données de janvier.

## Lire le gamma en pratique

Pour exploiter une estimation de [GEX](/glossaire/gex/), relever le sous-jacent, les échéances et l’heure du calcul. Le *gamma flip* désigne le niveau auquel l’exposition estimée change de signe. Il dépend des hypothèses sur les positions et la couverture. Comparez les ordres de couverture possibles avec la liquidité disponible, puis vérifiez les hypothèses après une échéance ou un changement de [volatilité](/guides/lire-la-volatilite-vix-move/).

Une mise en garde, pour finir, sépare l'analyse sérieuse du bruit. Le volume brut d'options ne dit pas l'exposition nette des dealers : l'essentiel n'est pas combien de contrats s'échangent, mais l'équilibre entre les achats et les ventes des clients, qui détermine seul le volume que les dealers doivent couvrir. Les estimations de GEX et de gamma flip sont précieuses, mais elles reposent sur des hypothèses de positionnement qu'aucun acteur ne connaît avec certitude. Le gamma des dealers explique beaucoup des mouvements de court terme ; il ne remplace ni les fondamentaux, ni la prudence devant un indicateur qui reste, par nature, une reconstruction.

## Sources et pour aller plus loin

- [CBOE, « Evaluating the Market Impact of SPX 0DTE Options »](https://www.cboe.com/insights/posts/volatility-insights-evaluating-the-market-impact-of-spx-0-dte-options/) : part des 0DTE et poids de la couverture des dealers.
- [SEC, rapport sur les marchés d’actions et d’options au début de 2021](https://www.sec.gov/files/staff-report-equity-options-market-struction-conditions-early-2021.pdf#page=30). La page 30 du PDF détaille le sens des transactions sur options GameStop et la conclusion des services de la SEC.
- SpotGamma, méthodologie du gamma exposure (GEX) et du gamma flip : estimation du positionnement des dealers.
- Guides liés : [Lire la volatilité VIX et MOVE](/guides/lire-la-volatilite-vix-move/) et [Lire le COT de la CFTC](/guides/lire-cot-cftc/).
</content>
