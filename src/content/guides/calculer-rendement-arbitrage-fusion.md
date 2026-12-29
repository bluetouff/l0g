---
title: "Calculer le rendement d’un arbitrage de fusion"
description: "Avec l’OPA sur EDF à 12 €, calculez le gain brut, la perte si l’offre échoue et le taux de réussite nécessaire à partir d’un achat à 11,88 €."
summary: "Acheter EDF à 11,88 € pour recevoir 12 € laissait 12 centimes de gain par action. Un retour à 7,84 €, son cours avant l’annonce, aurait coûté 4,04 € par action. Les deux rendements se calculent sur le même prix d’achat."
pubDate: 2026-12-29T09:16:00+01:00
category: marches
tags: ["arbitrage de fusion","OPA","actions","EDF"]
draft: false
---

Le 10 août 2022, l’action EDF clôture à **11,88 €**. L’État français a déjà annoncé combien il compte payer aux actionnaires minoritaires : **12 € par action**, en numéraire. Pour un acheteur au cours de clôture, il reste donc **12 centimes à gagner par action**. Mais si l’offre tombe à l’eau et qu’EDF revient à son cours d’avant l’annonce, ce même acheteur perd **4,04 € par action**. [S01](#source-S01) [S02](#source-S02)

## Partir du prix auquel on peut acheter EDF

Le **5 juillet 2022**, veille de l’annonce du projet de détention à 100 % par l’État, EDF clôture à **7,84 €**. Le **19 juillet**, l’État annonce son intention de lancer une offre publique d’achat simplifiée (OPA) à 12 €. Il présente ce prix comme une prime de **53 %** par rapport au 5 juillet. L’actionnaire qui entre à 11,88 € en août a déjà payé l’essentiel de cette prime. Son gain encore disponible se mesure à partir de **11,88 €**, le capital qu’il engage. [S01](#source-S01) [S02](#source-S02)

C’est le principe de l’**arbitrage de fusion** appliqué à une OPA en numéraire. L’investisseur achète les actions de la société visée en vue de les apporter à l’offre. L’écart entre le prix promis et son prix d’achat s’appelle le *spread*. Si l’acquéreur renonce, l’investisseur conserve des actions dont il devra trouver le prix de revente sur le marché.

## Chiffrer les deux issues pour 100 actions

Supposons un achat de **100 actions à 11,88 €**, soit **1 188 € investis**. Pour chaque issue, le rendement brut sur la période se calcule de la même façon : **(prix de sortie − prix d’achat) ÷ prix d’achat**. Les deux scénarios ci-dessous portent uniquement sur les actions ordinaires, hors dividendes, frais, fiscalité et coût de financement. [S01](#source-S01) [S02](#source-S02) [S03](#source-S03)

| Issue | Sortie par action | Somme reçue | Gain ou perte | Rendement brut |
| --- | ---: | ---: | ---: | ---: |
| Offre réalisée | 12,00 € | 1 200 € | +12 € | +1,01 % |
| Échec et revente à 7,84 € | 7,84 € | 784 € | −404 € | −34,01 % |

L’OPA **a abouti**. Le 8 juin 2023, lors du retrait obligatoire, les actionnaires qui détenaient encore leurs titres ont reçu 12 € par action. Pour l’achat pris en exemple, le gain brut est donc de **(12 − 11,88) ÷ 11,88 = 1,01 %** après arrondi. [S03](#source-S03)

La seconde ligne est une **hypothèse de revente**. Les 7,84 € sont bien un cours historique, mais personne n’a observé de cours d’échec puisque le rachat a eu lieu. Entre juillet et août, les perspectives de production, le marché de l’électricité ou le marché actions pouvaient modifier la valeur d’EDF indépendante. Si l’on retient 7,84 €, la perte vaut **(7,84 − 11,88) ÷ 11,88 = −34,01 %**. [S02](#source-S02)

<figure class="central-bank-figure" style="max-width:28rem;padding-bottom:1rem">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 166" style="display:block;width:100%;height:auto" role="img" aria-labelledby="edf-fr-title edf-fr-desc">
<title id="edf-fr-title">Gain et perte pour 100 actions EDF</title>
<desc id="edf-fr-desc">Le gain de 12 euros s’étend légèrement à droite du zéro. La perte hypothétique de 404 euros s’étend à gauche.</desc>
<g fill="var(--color-paper)" font-size="16">
<text x="12" y="23">Gain et perte pour 100 actions EDF</text>
<path d="M365 65V84 M365 115V144" fill="none" stroke="var(--color-line-strong)" stroke-width="1.5"/>
<text x="12" y="59">Offre réalisée</text><text x="402" y="59" text-anchor="end">+12 €</text>
<path d="M365 74h9.6" fill="none" stroke="var(--color-signal)" stroke-width="6"/>
<text x="12" y="109">Échec au cours de référence</text><text x="402" y="109" text-anchor="end">−404 €</text>
<path d="M41.8 124H365" fill="none" stroke="var(--color-accent)" stroke-width="6"/>
<text x="365" y="160" text-anchor="middle">0 €</text>
</g></svg>
<figcaption>Écart en euros par rapport aux 1 188 € investis le 10 août 2022. Les deux segments ont la même échelle. Le scénario de perte suppose une revente à 7,84 €. <a href="#source-S02">S02</a> · <a href="#source-S03">S03</a></figcaption>
</figure>

## Trouver le taux de réussite nécessaire pour couvrir la perte

Une perte de 404 € efface le gain d’environ **34 opérations** rapportant chacune 12 €. On peut aussi poser la question en probabilités. Si *p* est la probabilité de réussite, le résultat moyen de la position de 100 actions vaut **p × 12 € − (1 − p) × 404 €**. Il s’annule pour **p = 404 ÷ (404 + 12) = 97,12 %**, arrondi. Au-dessus de ce seuil, l’espérance de gain brut est positive dans ce modèle à deux issues.

Le choix du cours de revente pèse lourd. À **10 €** en cas d’échec, une hypothèse alternative, la perte tombe à **188 €** et le seuil à **188 ÷ (188 + 12) = 94 %**. Ces seuils indiquent à quelle fréquence il faudrait gagner avec de tels montants. Ils ne mesurent pas la probabilité de succès de l’OPA sur EDF.

## Tenir compte du délai et refaire le calcul

Un porteur qui achète à la clôture du 10 août 2022 et conserve ses actions jusqu’au retrait du 8 juin 2023 immobilise son capital pendant **302 jours calendaires**. Pour cette durée, le gain brut de 1,01 % correspond à **(12 ÷ 11,88)^(365 ÷ 302) − 1 ≈ 1,22 %** en rythme annuel composé. Un porteur ayant apporté ses titres plus tôt doit utiliser son propre délai de règlement. Sur 100 actions, il suffit de 12 € de coûts au total pour absorber tout le gain de l’exemple. [S02](#source-S02) [S03](#source-S03)

Dans un tableur, saisir le prix d’achat en **A2**, le prix offert en **B2**, le cours de revente en cas d’échec en **C2** et le nombre d’actions en **D2**. Les formules `=(B2-A2)*D2` et `=(C2-A2)*D2` donnent les deux résultats en euros. Pour obtenir les rendements, diviser chacun par `A2*D2` et afficher le résultat en pourcentage. Si l’acquéreur propose ses propres actions, il faut d’abord [recalculer la valeur de l’offre à partir de la parité d’échange](/guides/calculer-valeur-offre-rachat-payee-en-actions/).

## Sources

<ol class="sources-list" role="list">
<li id="source-S01">
<span class="source-meta">S01 · Ministère de l’Économie · Publication : 2022-07-19 · Consulté le : 2026-12-29</span>
<a href="https://presse.economie.gouv.fr/19-07-2022-letat-annonce-son-intention-de-lancer-une-offre-publique-dachat-simplifiee-sur-les-titres-de-capital-dedf-dans-lobjectif-de-retirer-la-societe-de-la-co/" target="_blank" rel="noopener noreferrer">Annonce du prix de l’offre sur EDF</a>
<details><summary>Passages et périmètre</summary><p>Le ministère précise le prix par action ordinaire et la date de référence de la prime annoncée.</p></details>
</li>
<li id="source-S02">
<span class="source-meta">S02 · EDF · Finexsi · Publication : 2022-11-23 · Consulté le : 2026-12-29</span>
<a href="https://www.edf.fr/sites/groupe/files/2022-11/2022-11-23-2-note-reponse-societe-visee-amf.pdf" target="_blank" rel="noopener noreferrer">Note en réponse d’EDF visée par l’AMF (PDF)</a>
<details><summary>Passages et périmètre</summary><p>Rapport de Finexsi annexé à la note, section 8.4.1. Lire le passage sur la clôture du 10 août et le tableau 9 pour celle du 5 juillet.</p></details>
</li>
<li id="source-S03">
<span class="source-meta">S03 · EDF · Publication : date non indiquée · Consulté le : 2026-12-29</span>
<a href="https://www.edf.fr/groupe-edf/espaces-dedies/investisseurs/offre-publique-d-achat-simplifiee/informations-complementaires" target="_blank" rel="noopener noreferrer">Résultats de l’offre et indemnisation des actionnaires</a>
<details><summary>Passages et périmètre</summary><p>La rubrique sur le retrait obligatoire confirme le prix de 12 € et la date du transfert des dernières actions.</p></details>
</li>
</ol>
