---
title: "Lire la donnée on-chain : la transparence de la blockchain, et ses masques"
description: "Guide de référence sur la donnée on-chain : le registre public permanent face aux dépôts réglementaires à retard, comment lire l'activité (adresses actives, flux d'exchange), la valorisation (capitalisation réalisée, MVRV, SOPR, NVT) et la DeFi (TVL, ses doubles comptes), puis surtout la part que la chaîne tait. Une adresse n'est pas une identité, l'essentiel du trading reste hors chaîne, et les étiquettes sont l'œuvre de fournisseurs faillibles."
summary: "La donnée on-chain regroupe les transactions et soldes inscrits publiquement sur une blockchain. Radicalement transparente et en temps réel, elle se lit avec des métriques (adresses actives, flux d'exchange, MVRV, SOPR, TVL) et surtout des heuristiques d'étiquetage : la chaîne montre tout, mais une adresse n'est pas une identité et l'essentiel du trading reste hors chaîne."
pubDate: 2026-06-29T19:30:00+02:00
updatedDate: 2026-12-31
tags: ["crypto", "on-chain", "data"]
category: crypto
draft: false
---

*Une société cotée ne révèle ses positions qu'une fois par trimestre, avec quarante-cinq jours de retard, dans un formulaire normalisé. Une blockchain publique, elle, inscrit chaque transaction dans un registre permanent, consultable par tous, en quelques secondes. C'est l'inverse exact du modèle réglementaire : pas de délai, pas de déclarant, pas de filtre. On pourrait croire l'opacité vaincue. Elle ne l'est pas, elle a seulement changé de forme. Ce guide montre comment lire ce registre, quelles métriques portent un signal, et pourquoi la transparence radicale de la chaîne n'est jamais une lisibilité immédiate.*

## Le registre public permanent

Une blockchain publique est une base de données répliquée et horodatée où chaque transaction validée reste inscrite définitivement. Tout est lisible : montants, adresses, dates, soldes. Là où la lecture d'un [formulaire 13F](/guides/analyser-13f-sec/) ou d'un [formulaire 4](/guides/analyser-form-4-sec/) suppose d'attendre un dépôt trimestriel ou de quelques jours, la donnée on-chain est continue et brute. La vérité de référence n'est pas un fournisseur tiers, c'est le réseau lui-même : faire tourner son propre nœud donne accès à l'intégralité de l'historique, sans intermédiaire.

Deux grands modèles de comptabilité coexistent, et ils changent la façon de lire. Bitcoin fonctionne en UTXO, des « sorties de transaction non dépensées » : un solde n'est que la somme de fragments reçus et pas encore redépensés, ce qui permet de dater précisément chaque pièce à son dernier mouvement. Ethereum fonctionne en modèle de comptes, plus proche d'un livre de soldes, mieux adapté aux contrats intelligents. Cette différence explique pourquoi certaines métriques se calculent nativement sur Bitcoin et de façon approchée ailleurs.

La promesse est donc forte : un audit permanent, ouvert, sans permission. La difficulté, qui occupe tout le reste de ce guide, est que des données complètes ne sont pas des données interprétées. Entre le registre brut et un signal exploitable, il faut des conventions, des étiquettes et du jugement.

## Lire l'activité : adresses, transactions, flux

La métrique d'activité la plus citée est le nombre d'adresses actives, soit les adresses ayant émis ou reçu une transaction sur une période. Elle approche l'usage du réseau, mais ce n'est pas un compteur d'utilisateurs : une même personne peut détenir des centaines d'adresses, et à l'inverse une plateforme d'échange en regroupe des millions pour des millions de clients. Lire les adresses actives comme un nombre d'utilisateurs est l'erreur de débutant la plus commune.

Le volume et le nombre de transactions souffrent du même travers à l'état brut. Une transaction Bitcoin renvoie souvent de la monnaie à son émetteur sous forme de « sortie de change », et les transferts internes d'une plateforme gonflent les compteurs sans correspondre à une activité économique réelle. C'est pourquoi les fournisseurs publient des versions ajustées, qui écartent les transferts entre adresses d'une même entité ou les sorties de très courte durée de vie. Sans cet ajustement, on mesure du bruit.

Les réserves d’une plateforme sont la somme des soldes que le fournisseur rattache à cette plateforme. [Glassnode](https://research.glassnode.com/exchange-metrics/) explique comment il identifie et regroupe ces adresses. L’ajout d’adresses ou une correction des étiquettes peut modifier le niveau publié, y compris dans l’historique. Un transfert vers un dépositaire, par exemple pour un ETF, peut aussi déplacer un solde d’un groupe d’adresses à un autre. Pour comparer deux dates, utilisez une même série et vérifiez le périmètre des portefeuilles. Pour interpréter une sortie, examinez la destination et le lien entre les deux adresses.

## Lire la valorisation : capitalisation réalisée, MVRV, SOPR, NVT

La donnée on-chain permet une valorisation impossible sur les marchés classiques : un coût de revient moyen du marché. La capitalisation réalisée valorise chaque pièce au prix de son dernier mouvement sur la chaîne, et non au prix du jour. Divisée par l'offre, elle donne le prix réalisé, lu comme le coût de revient on-chain des détenteurs. Le rapport entre la capitalisation de marché et la capitalisation réalisée, le MVRV, mesure alors le profit ou la perte latente moyenne du marché. Introduit par Murad Mahmudov et David Puell en octobre 2018, il sert d'indicateur de régime : au-dessus d'environ **3,5**, le marché est historiquement en zone d'euphorie, les sommets de cycle de décembre 2017 et novembre 2021 s'étant inscrits autour de **4,0** puis **3,2** ; en dessous de **1**, le détenteur moyen est en perte, zone de capitulation et d'accumulation.

<figure class="guide-figure">
  <div class="gf-title">Le MVRV comme oscillateur de cycle</div>
  <div class="gf-unit">Profit ou perte latente moyenne du marché. Repère de régime, pas de timing.</div>
  <dl class="gf-roster">
    <div><dt>&lt; 1 capitulation</dt><dd>0–1</dd></div>
    <div><dt>1 à 3,5 : zone neutre</dt><dd>1–3,5</dd></div>
    <div><dt>&gt; 3,5 euphorie</dt><dd>Au-delà du repère</dd></div>
  </dl>
  <div class="gf-notes">
    <p>nov. 2021 ≈ 3,2</p>
    <p>déc. 2017 ≈ 4,0</p>
    <p>MVRV = capitalisation de marché / capitalisation réalisée. Sources : Mahmudov et Puell (2018) ; Glassnode.</p>
  </div>
  <figcaption>Le MVRV oppose la valeur de marché au coût de revient on-chain des détenteurs. Au-dessus de <strong>3,5</strong>, le marché est historiquement euphorique, les sommets de <strong>2017</strong> et <strong>2021</strong> s'étant inscrits vers <strong>4,0</strong> et <strong>3,2</strong> ; sous <strong>1</strong>, le détenteur moyen est en perte. C'est un repère de régime, jamais un signal de timing précis. Sources : Murad Mahmudov et David Puell (2018), Glassnode.</figcaption>
</figure>

Deux compléments affinent la lecture. Le SOPR, ou ratio de profit des sorties dépensées, indique si les pièces déplacées un jour donné le sont en gain, au-dessus de **1**, ou en perte, en dessous ; sa version ajustée ignore les pièces dépensées en moins d'une heure. Le NVT rapporte la capitalisation au volume de transfert on-chain en dollars, comme un cours rapporté à l'activité, à la manière d'un multiple de valorisation. Aucun de ces ratios ne se lit isolément, ni d'un actif à l'autre : un NVT n'a de sens que comparé à l'histoire du même réseau, Bitcoin et Ethereum ne jouant pas le même rôle.

## Lire la DeFi : la TVL et ses doubles comptes

La valeur totale verrouillée (TVL) est une estimation en dollars des jetons déposés dans les protocoles. Les [définitions de DefiLlama](https://docs.llama.fi/analysts/data-definitions) indiquent comment ses agrégats traitent notamment les jetons de reçu redéposés dans un autre protocole. Pour comparer deux dates, utilisez la même liste de chaînes et le même réglage **Doublecount**.

Prenons **100 jetons** déposés à **10 $** l’unité. Si le prix passe à **12 $**, la TVL passe de **1 000 $ à 1 200 $** même si personne ne dépose un jeton supplémentaire. Si un autre protocole reçoit les jetons de reçu équivalents, le réglage de double comptage détermine si leur valeur apparaît aussi dans l’agrégat. La capitalisation d’un [stablecoin](/glossaire/stablecoin/) mesure la valeur de l’offre émise, un périmètre différent.

## Les angles morts de la chaîne

Voici le cœur du problème, et la raison pour laquelle la transparence on-chain n'efface pas l'opacité. D'abord, une adresse n'est pas une identité. La chaîne est pseudonyme : relier une adresse à un acteur suppose des heuristiques de regroupement, probabilistes par nature. Un seul ensemble d'adresses de plateforme peut compter près de **25 millions** d'adresses, en croissance permanente, car les exchanges créent sans cesse de nouvelles adresses de change ou de chambre froide. Rattacher tout cela à une entité relève de l'inférence statistique, pas du fait établi.

Ensuite, l'essentiel du trading ne touche jamais la chaîne. Un échange au comptant sur une plateforme centralisée se règle dans son livre interne ; seuls les dépôts et retraits laissent une trace on-chain. Lire la seule chaîne revient donc à observer les portes d'entrée et de sortie d'un bâtiment sans voir ce qui s'y passe. S'ajoutent les étiquettes elles-mêmes, qui dépendent du fournisseur et changent dans le temps : Glassnode prévient que ses séries d'exchange sont révisables, les points récents bougeant à mesure que les étiquettes s'affinent. Deux fournisseurs peuvent livrer deux chiffres pour la même réserve.

Le reste tient à la plomberie. Les actifs emballés, pontés entre chaînes ou logés sur des couches secondaires fragmentent la donnée et créent des risques de double comptage. Les pièces perdues faussent les soldes, au point que certaines métriques écartent les adresses inactives depuis plus de sept ans. Et une offre de stablecoin émise n'est pas une offre en circulation : une part dort dans les trésoreries des émetteurs. La donnée est exhaustive, sa lecture ne l'est jamais.

## Lire l'on-chain en pratique

L'outillage est largement gratuit. Les explorateurs de blocs donnent la vérité brute, transaction par transaction. Les plateformes d'analyse comme Glassnode et CryptoQuant offrent des tableaux de bord et des séries en accès gratuit limité, DefiLlama et Dune restent ouverts pour la DeFi, et des services comme Nansen ou Arkham se spécialisent dans l'étiquetage d'entités. Pour un suivi en continu, le site agrège ces signaux dans ses [tableaux de bord](/dashboards/).

La méthode tient en trois principes. Chercher la convergence de plusieurs signaux plutôt que de se fier à une métrique unique : une réserve d'exchange qui baisse, un MVRV bas et un SOPR sous **1** racontent ensemble une histoire qu'aucun des trois ne dit seul. Comparer toujours à l'historique du même actif, jamais d'un réseau à l'autre. Et croiser l'on-chain avec le reste de la macro, car la liquidité mondiale pèse sur les actifs risqués, comme le détaille le guide sur la [masse monétaire M2](/guides/m2-masse-monetaire-risk-on/) et son lien instable avec le Bitcoin. La démarche d'ensemble du site est exposée dans sa [méthodologie](/methodologie/).

Reste la leçon de fond, qui est aussi le paradoxe de la donnée on-chain. La blockchain a rendu public ce que la finance classique garde fermé : positions, soldes, mouvements, en temps réel et sans permission. Mais elle n'a pas supprimé l'opacité, elle l'a déplacée. Hier elle se cachait derrière des dépôts trimestriels et des structures écran ; aujourd'hui elle se loge dans des heuristiques d'étiquetage, des règlements hors chaîne et des conventions de calcul. Lire l'on-chain, ce n'est pas croire que tout est visible, c'est savoir exactement où la donnée s'arrête et où commence l'interprétation.

---

**Sources principales :**

- [Glassnode, « Bitcoin On-Chain Exchange Metrics: The Good, The Bad, The Ugly »](https://research.glassnode.com/exchange-metrics/) : étiquetage des adresses d'exchange par heuristiques et clustering, ensemble d'adresses approchant 25 millions, séries révisables.
- [Glassnode Docs, Addresses et Indicators](https://docs.glassnode.com/basic-api/endpoints/indicators) : définitions des adresses actives et d'accumulation, MVRV ajusté par entité, SOPR ajusté, NVT, prix réalisé.
- [Newhedge, « Bitcoin MVRV Ratio »](https://newhedge.io/bitcoin/mvrv) : introduction du MVRV par Murad Mahmudov et David Puell en octobre 2018, seuils d'euphorie et de capitulation, capitalisation réalisée.

- [DefiLlama, définitions de la TVL et réglage Doublecount](https://docs.llama.fi/analysts/data-definitions).

- [Bitget Academy, « How Bitcoin Exchange Reserves Impact Price »](https://www.bitget.com/academy/btc-exchange-reserve) : offre illiquide autour de 70 % de l'offre en circulation début 2026, lecture des réserves et de leurs limites.
