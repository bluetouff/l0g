---
title: "Comment lire les formulaires 4 de la SEC : transactions d'initiés"
description: "Lire un Form 4 de la SEC sur EDGAR, distinguer achats, ventes et attributions, puis vérifier la date du plan 10b5-1 et la taille de l’opération."
pubDate: 2026-06-21T11:00:00+02:00
updatedDate: 2026-12-31T14:55:13+01:00
tags: ["marchés", "régulation", "flux institutionnels", "méthodologie"]
category: marches
summary: "Le formulaire 4 décrit les transactions déclarables des initiés. Le délai habituel est de deux jours ouvrés. Le code de l’opération, les titres conservés et la date du plan 10b5-1 aident à interpréter une vente."
draft: false
---

*Un directeur vend 1 000 actions et en conserve 200 000. Quelle part de sa ligne a-t-il cédée ? Avait-il décidé de vendre plusieurs mois plus tôt ? Deux colonnes et une note du formulaire 4 permettent de démêler ces questions.*

Le [formulaire 4](https://www.sec.gov/files/form4.pdf#page=6) signale à la [SEC](/glossaire/sec/) les opérations déclarables des initiés. En règle générale, le dépôt doit intervenir au plus tard à la fin du **deuxième jour ouvré** suivant l’exécution. L’instruction générale 1 prévoit des cas particuliers, notamment quand l’initié apprend après coup la date d’exécution d’un ordre programmé.

## D'où vient le Form 4

Le formulaire découle de la section 16(a) du Securities Exchange Act de 1934. La logique : ceux qui sont au plus près d'une entreprise, ses dirigeants et ses gros actionnaires, doivent rendre publiques leurs propres transactions, pour que le marché voie ce qu'ils font de leur argent. C'est l'un des plus anciens dispositifs de transparence du droit boursier américain.

La [réforme de 2002](https://www.sec.gov/newsroom/press-releases/2002-121-sec-issues-supplemental-information-accelerated-deadline-insider-transaction-reports-under-sarbanes) a remplacé l’ancien délai de dix jours après la fin du mois par un délai calculé à partir de la transaction. Sur EDGAR, il faut donc distinguer la date de l’opération de celle à laquelle le public a pu lire le dépôt.

## Qui dépose, et selon quel calendrier

Chez un émetteur américain concerné, l’obligation vise les administrateurs, les dirigeants au sens de la règle et les bénéficiaires effectifs de **plus de 10 %** d’une catégorie d’actions enregistrée. Sur [EDGAR](/glossaire/edgar/), les [formulaires 3, 4 et 5](https://www.sec.gov/files/forms-3-4-5.pdf) se complètent. Le 3 fixe la détention initiale, le 4 retrace les changements déclarables et le 5 sert notamment à signaler après la clôture annuelle certaines opérations dispensées de déclaration immédiate.

Depuis le [18 mars 2026](https://www.sec.gov/files/34-104903-fact-sheet.pdf), la section 16(a) s’applique aussi aux dirigeants et administrateurs des émetteurs privés étrangers dont une catégorie de titres de capital est enregistrée en vertu de la section 12. La seule détention de plus de 10 % chez ces émetteurs ne suffit pas. Vérifiez les [exemptions accordées par la SEC](https://www.sec.gov/about/divisions-offices/division-corporation-finance/holding-foreign-insiders-accountable-act-section-16a-reporting-requirements) et leurs conditions avant de conclure à un dépôt manquant.

## Le contenu d'un Form 4

Le formulaire se lit en deux tableaux. Le **tableau I** couvre les titres non dérivés, l'action ordinaire pour l'essentiel. Le **tableau II** couvre les titres dérivés : options, bons de souscription, titres convertibles. Pour chaque ligne, on lit la date de la transaction, un code en une lettre qui en indique la nature, la quantité, une mention d'acquisition (A) ou de cession (D), le prix, et surtout le nombre de titres détenus après l'opération. Une dernière colonne précise si la détention est directe (D) ou indirecte (I), par exemple via une fiducie ou un véhicule familial.

Reprenons la vente fictive. Pour une opération isolée sur les titres détenus en direct, la position avant la vente était de 200 000 + 1 000 = 201 000 actions. La part cédée est de **1 000 ÷ 201 000 = 0,50 %** après arrondi. Vérifiez que les autres lignes concernent la même catégorie de titres et le même mode de détention avant de les additionner.

## Les codes de transaction, ou comment séparer le signal du bruit

La [légende des codes](https://www.sec.gov/files/form4.pdf#page=11) classe en **P** un achat et en **S** une vente. Chacun peut avoir lieu sur le marché ou de gré à gré. Une vente programmée peut donc porter le même code qu’une vente décidée le matin même.

Le code **A** peut désigner une attribution, **M** l’exercice ou la conversion d’un titre dérivé et **F** la remise ou la retenue de titres pour régler le prix d’exercice ou l’impôt. Dans la colonne voisine, A et D indiquent simplement le sens du mouvement, acquisition ou cession.

<span id="pourquoi-un-achat-dinitié-pèse-plus-quune-vente"></span>

## Les motifs possibles d’un achat ou d’une vente

Une vente peut financer un impôt ou réduire la concentration du patrimoine d’un dirigeant. Un achat peut traduire sa confiance dans l’entreprise, mais aussi répondre à une obligation de détention. Les notes du déclarant permettent parfois de trancher.

Les restrictions sur les profits de court terme et les ventes à découvert ont leur propre périmètre. Ainsi, pour les émetteurs privés étrangers, [la SEC distingue expressément](https://www.sec.gov/files/34-104903-fact-sheet.pdf) l’obligation déclarative de la section 16(a) des exemptions maintenues au titre des sections 16(b) et 16(c).

## La case 10b5-1, le filtre décisif

Pour les dépôts effectués depuis le [1er avril 2023](https://www.sec.gov/files/33-11138-fact-sheet.pdf), [l’instruction 10](https://www.sec.gov/files/form4.pdf#page=12) demande de cocher la case pour les opérations réalisées en vertu d’un dispositif destiné à satisfaire les conditions de la règle 10b5-1(c). La date d’adoption du plan figure dans les notes. La case indique l’intention du déclarant de se prévaloir de cette défense, dont les conditions restent à vérifier.

Pour un dirigeant ou un administrateur, la [période de carence](https://www.sec.gov/files/33-11138-fact-sheet.pdf) se termine à la **plus tardive** de deux échéances. Comptez 90 jours après l’adoption du plan ou une modification qui relance le délai, puis comparez cette date à celle qui tombe deux jours ouvrés après la publication réglementaire des résultats du trimestre concerné. Le délai est plafonné à **120 jours** à compter de l’adoption ou de la modification. Un résultat publié tardivement peut donc repousser la première opération au-delà du 90e jour.

## Transactions routinières et opportunistes

Dans [*Decoding Inside Information*](https://www.nber.org/papers/w16454), Cohen, Malloy et Pomorski classent comme routinier un initié qui a négocié au cours du même mois civil au moins trois années de suite. Dans leur échantillon, une stratégie fondée sur les autres initiés, dits opportunistes, dégage un rendement anormal de **82 points de base par mois** pour le portefeuille pondéré par capitalisation.

Ces 0,82 point de pourcentage par mois mesurent l’écart d’un portefeuille historique à son rendement de référence. Pour étudier une opération particulière, reconstituez d’abord le calendrier des achats et ventes du même déclarant.

## Méthode de lecture sur EDGAR

Tout est public et gratuit. On recherche la société sur EDGAR, puis on filtre les dépôts sur le type `4`. Chaque dépôt s'ouvre sous une forme lisible et sous sa source XML.

Repérez les codes P et S, lisez les notes et vérifiez la case 10b5-1 pour les achats comme pour les ventes. Comparez ensuite la taille de chaque opération à la ligne détenue avant la transaction, puis aux dépôts antérieurs de la même personne.

## Les limites de l’analyse

Un déclarant peut détenir les titres en direct et par l’intermédiaire d’une structure familiale. Avant de calculer la part vendue, examinez les notes relatives à la détention indirecte et aux éventuels correctifs. Un exercice d’option peut aussi donner lieu à plusieurs lignes dans les deux tableaux.

## La confluence avec le 13F

Le [formulaire 13F](/guides/analyser-13f-sec/) décrit les positions déclarées par les gérants à la fin du trimestre. Le Form 4 date une opération d’initié. Pour croiser ces deux sources dans <a href="https://13flow.eu" rel="noopener">13FLOW</a>, comparez les dates des positions et des transactions avant de rapprocher les dates de publication.

## Méthodologie

Les délais indiqués sont les délais de principe. Pour dater une opération, consultez le formulaire déposé et ses éventuels correctifs. L’étude historique classe les initiés d’après leurs transactions antérieures.

---

**Références.** [Instructions du formulaire 4](https://www.sec.gov/files/form4.pdf), [règle 10b5-1](https://www.sec.gov/files/33-11138-fact-sheet.pdf) et [étude de Cohen, Malloy et Pomorski](https://www.nber.org/papers/w16454).
