---
title: "OFAC et la SDN List : peut-on sanctionner du code ?"
description: "Vérifier une inscription sur la SDN List, additionner les participations visées par la règle des 50 % et lire les décisions américaines sur Tornado Cash."
pubDate: 2026-06-21T17:00:00+02:00
updatedDate: 2026-12-31T14:55:13+01:00
tags: ["géopolitique", "sanctions", "crypto", "régulation", "méthodologie"]
category: crypto
summary: "L’OFAC administre les sanctions américaines. Une entreprise peut être bloquée sans figurer sur la SDN List si des personnes bloquées en détiennent ensemble au moins 50 %, directement ou indirectement."
draft: false
---

*Deux actionnaires détiennent chacun un quart du capital d’une société. Les deux sont frappés de sanctions de blocage. Une recherche sur le nom de la société ne renvoie aucun résultat. La banque peut-elle pour autant exécuter le paiement ?*

L’Office of Foreign Assets Control (OFAC), rattaché au Trésor américain, tient la [SDN List](/glossaire/ofac/), la liste des *Specially Designated Nationals and Blocked Persons*. Pour vérifier une opération, consultez la [fiche officielle](https://sanctionssearch.ofac.treas.gov/), puis examinez l’actionnariat et le programme de sanctions applicable.

## Comment fonctionne la SDN List

Les biens et intérêts dans des biens d’une personne bloquée doivent être [gelés](https://ofac.treasury.gov/faqs/9) lorsqu’ils se trouvent aux États-Unis ou en la possession ou sous le contrôle d’une *US person*. Le blocage empêche le transfert du bien. Le propriétaire conserve son titre.

Les [personnes soumises aux règles américaines](https://ofac.treasury.gov/faqs/11) comprennent notamment les citoyens américains et résidents permanents où qu’ils se trouvent, les personnes présentes aux États-Unis et les sociétés constituées aux États-Unis, y compris leurs succursales étrangères. Les opérations avec une personne bloquée sont en principe interdites. Vérifiez les [exceptions et autorisations](https://ofac.treasury.gov/faqs/4) du programme concerné.

## Le piège de la règle des 50 %

Dans l’[exemple de l’OFAC, FAQ 399](https://ofac.treasury.gov/faqs/399), les participations s’additionnent, même si les associés relèvent de programmes de sanctions différents. **25 % + 25 % = 50 %**. La société est donc bloquée en vertu de cette règle, même si elle ne figure pas sur la liste.

À 25 % et 24 %, le total de 49 % reste sous le seuil. Il faut encore examiner les [détentions indirectes](https://ofac.treasury.gov/faqs/401). Le [contrôle seul](https://ofac.treasury.gov/faqs/398) ne déclenche pas automatiquement cette règle.

## Au-delà de la SDN List

La SDN List n'est pas le seul instrument. L'OFAC tient d'autres listes, comme celle des sanctions sectorielles, qui restreignent certaines activités sans blocage total, et diverses listes non-SDN. Par ailleurs, des sanctions dites secondaires peuvent viser des acteurs non américains qui traitent avec certains SDN, en les menaçant à leur tour d'exclusion du système américain. La SDN List reste toutefois l'outil le plus tranchant, celui du blocage pur et simple.

## La SDN List à l'ère crypto

Une adresse de portefeuille peut servir d’[identifiant associé à une personne bloquée](https://ofac.treasury.gov/faqs/562). L’OFAC précise que sa liste d’adresses est incomplète. Les [obligations de blocage](https://ofac.treasury.gov/faqs/560) dépendent des parties et de l’opération, quelle que soit la monnaie utilisée.

Pour un [stablecoin](/guides/stablecoins-genius-act/), distinguez le pouvoir technique de l’émetteur de geler des jetons et l’obligation juridique applicable à chaque intervenant. Notre analyse de [l’USDT sur Tron](/posts/iran-peages-ormuz-usdt-tron-ofac/) décrit le rôle des intermédiaires.

## Tornado Cash : peut-on sanctionner du code ?

L’OFAC a inscrit Tornado Cash, un service de mixage sur Ethereum, le [8 août 2022](https://ofac.treasury.gov/recent-actions/20220808), puis a [modifié la désignation le 8 novembre](https://ofac.treasury.gov/recent-actions/20221108). Des utilisateurs ont contesté le pouvoir du Trésor de bloquer les contrats intelligents immuables du protocole.

Le [26 novembre 2024, dans l’affaire *Van Loon*](https://www.ca5.uscourts.gov/Opinions/pub/23/23-50669-CV0.pdf#page=2), la cour d’appel du cinquième circuit a jugé que les contrats immuables en cause ne pouvaient être possédés. Ils échappaient donc à la notion de bien susceptible de blocage au titre de l’*International Emergency Economic Powers Act* (IEEPA). La cour a renvoyé l’affaire devant le tribunal de district.

Le **21 mars 2025**, l’OFAC a [retiré Tornado Cash de la liste](https://ofac.treasury.gov/recent-actions/20250321). Dans son [communiqué du même jour](https://home.treasury.gov/news/press-releases/sb0057), le Trésor a présenté cette décision comme un exercice de son pouvoir d’appréciation.

Le [28 avril 2025](https://app.midpage.ai/document/joseph-van-loon-v-department-1000437791608), le tribunal de district a jugé que le litige conservait un objet malgré le retrait. Il a donné gain de cause aux demandeurs sur le fondement de l’*Administrative Procedure Act* pour la désignation contestée.

## Les conséquences pour le risque de conformité

Pour un paiement effectué après le retrait, vérifiez séparément le statut de la contrepartie et de ses propriétaires à la date de l’opération. Le jugement visait des contrats dont personne ne pouvait modifier le fonctionnement. Un service administré par une entreprise ou un logiciel dont un opérateur conserve les clés de contrôle pose une question différente.

## Méthode de lecture et de vérification

Ouvrez le [moteur de recherche de l’OFAC](https://sanctionssearch.ofac.treas.gov/). Pour une adresse de portefeuille, utilisez le champ *ID #*. La [FAQ 594](https://ofac.treasury.gov/faqs/594) précise que ce champ exige une correspondance exacte. Relevez la date de recherche, les identifiants, les propriétaires et le texte du programme avant de décider du traitement du paiement.

## Méthodologie

Pour reconstituer une opération passée, consultez l’historique des inscriptions et retraits. La fiche du jour indique le statut actuel. Les décisions de justice expliquent le fondement et la portée du contentieux.

---

**Sources.** [OFAC, règle des 50 %](https://ofac.treasury.gov/faqs/399), [arrêt du cinquième circuit](https://www.ca5.uscourts.gov/Opinions/pub/23/23-50669-CV0.pdf#page=2), [retrait du 21 mars 2025](https://home.treasury.gov/news/press-releases/sb0057) et [ordonnance du tribunal de district du 28 avril 2025, reproduction du texte](https://app.midpage.ai/document/joseph-van-loon-v-department-1000437791608).
