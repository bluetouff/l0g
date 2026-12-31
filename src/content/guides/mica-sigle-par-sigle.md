---
title: "MiCA sigle par sigle : décoder le règlement crypto européen"
description: "MiCA en pratique. Distinguer ART, EMT et CASP, identifier le superviseur et calculer les deux seuils qui imposent de suspendre l’émission d’un jeton."
pubDate: 2026-06-21T18:00:00+02:00
updatedDate: 2026-12-31T13:24:00+01:00
tags: ["crypto", "régulation", "stablecoins", "europe", "méthodologie"]
category: crypto
summary: "MiCA distingue le statut du prestataire, la taille du jeton et son usage comme moyen d’échange. Chaque test a son propre seuil et sa période de calcul."
draft: false
---

*Un jeton sert à régler 1,2 million de transactions par jour. Pour déterminer si son émetteur doit suspendre les émissions, il manque encore le montant de ces paiements, leur zone monétaire et la période de calcul.*

Le [règlement européen MiCA](https://eur-lex.europa.eu/eli/reg/2023/1114/2024-01-09) classe les crypto-actifs et encadre les services qui leur sont associés. Le premier sigle à chercher décrit le jeton, le suivant désigne l’entreprise qui fournit le service.

## Les trois catégories d'actifs

Tout part d'une classification. MiCA range les crypto-actifs en trois familles. Les jetons de monnaie électronique, les EMT, adossés à une seule monnaie officielle. Les jetons se référant à des actifs, les ART, adossés à un panier de monnaies, à des matières premières comme l'or, à d'autres cryptos ou à une combinaison. Et une catégorie résiduelle, les autres crypto-actifs, qui regroupe notamment les jetons utilitaires. Détail souvent ignoré : le mot « stablecoin » n'apparaît pas dans le texte, ce sont les EMT et les ART qui en tiennent lieu. Sont exclus les instruments financiers, déjà couverts par la directive MiFID, et en principe les jetons non fongibles.

## EMT et ART, les deux stablecoins de MiCA

Un [EMT](/glossaire/emt/) se réfère à une seule monnaie officielle. Son porteur peut en demander le [remboursement au pair à tout moment, selon l’article 49](https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-49-issuance-and-redeemability-e). Pour un [ART](/glossaire/art/), le contrat peut prendre pour référence plusieurs actifs. L’[article 39](https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-39-right-redemption) prévoit un remboursement en fonds à la valeur de marché des actifs de référence ou la livraison de ces actifs. Cette distinction compte si le portefeuille de réserve diffère du panier de référence.

## CASP : la licence pour opérer

Un [CASP](/glossaire/casp/) fournit des services sur crypto-actifs, par exemple la conservation ou l’échange. Les [articles 59 et 60 de MiCA](https://eur-lex.europa.eu/eli/reg/2023/1114/2024-01-09) distinguent l’agrément et le régime de notification ouvert à certains établissements financiers pour des services déterminés.

L’[article 85](https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-85-identification-significant-crypto) qualifie un prestataire de significatif dès **15 millions d’utilisateurs actifs dans l’Union**, seuil inclus. Additionnez les nombres quotidiens d’utilisateurs actifs de l’année civile précédente et divisez par le nombre de jours de cette année. Un pic à 15 millions sur une journée laisse la moyenne annuelle à calculer.

## Les rôles des autorités nationales, de l’EBA et de l’ESMA

La supervision est répartie, et c'est une source classique de confusion. L'autorité nationale compétente, la [NCA](/glossaire/nca/), agrée les CASP et les émetteurs d'ART dans son pays, et délivre le passeport. L'Autorité bancaire européenne, l'EBA, supervise directement les émetteurs de stablecoins jugés significatifs et fixe les normes prudentielles de réserves et de fonds propres. L'Autorité européenne des marchés financiers, l'[ESMA](/glossaire/esma/), s'occupe de la conduite de marché, des CASP, des jetons non stables et des abus de marché ; elle tient surtout le registre central des livres blancs, des prestataires agréés et des entités non conformes, l'outil de vérification de référence.

## Paiements, les deux seuils à tester ensemble

L’[article 23](https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-23-restrictions-issuance-asset) vise les ART. L’[article 58, paragraphe 3](https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-58-specific-additional-obligations) étend cette règle aux EMT libellés dans une devise qui n’est la monnaie officielle d’aucun État membre, comme le dollar américain. Pour un même jeton, isolez les transactions servant de moyen d’échange dans une même zone monétaire. Sur le trimestre, calculez deux moyennes quotidiennes estimées, le nombre des transactions et leur valeur totale.

Il faut dépasser **à la fois un million de transactions et 200 millions d’euros par jour**. Avec 1,2 million de paiements et 180 millions d’euros en moyenne, seule la première limite est franchie. À 220 millions d’euros pour le même nombre de paiements, les deux le sont. L’émetteur doit alors cesser d’émettre le jeton et présenter un plan à l’autorité compétente dans les **40 jours ouvrables** suivant le franchissement.

La classification d’un ART comme significatif suit une autre procédure. L’[article 43](https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-43-classification-asset-referenced) exige normalement **au moins trois critères**, pendant la période du premier rapport après autorisation ou approbation du livre blanc, ou sur au moins deux rapports consécutifs. Plus de 10 millions de détenteurs et une capitalisation supérieure à 5 milliards d’euros ne représentent ensemble que deux critères.

## Fin des régimes transitoires nationaux

Les règles sur les ART et EMT s’appliquent depuis le 30 juin 2024, l’essentiel des autres dispositions depuis le 30 décembre 2024. Les régimes transitoires nationaux des prestataires déjà en activité ont pris fin [au plus tard le 1er juillet 2026](https://www.esma.europa.eu/sites/default/files/2026-06/ESMA75-113276571-1710_Public_Statement_MiCA_transitional_period_ends.pdf). Le [registre de l’ESMA](https://www.esma.europa.eu/esmas-activities/digital-finance-and-innovation/markets-crypto-assets-regulation-mica) permet de retrouver l’entreprise et les services autorisés.

## MiCA et GENIUS : deux philosophies

Le [GENIUS Act américain](/guides/stablecoins-genius-act/) tient compte de l’encours consolidé pour déterminer le régime de supervision de certains émetteurs. En Europe, l’article 23 de MiCA mesure les paiements. Un même stock de jetons peut circuler plusieurs fois dans la journée. Pour le débat européen sur la souveraineté monétaire, voir [MiCA et l’affaire Binance](/posts/binance-mica-lagarde/).

## Les angles morts

MiCA n'est pas sans limites. La finance véritablement décentralisée, sans intermédiaire identifiable, échappe pour l'instant au règlement, et la Commission doit encore proposer un régime dédié. L'étiquette « jeton non fongible » ne protège pas si le jeton fonctionne en série interchangeable : il faut une analyse au cas par cas. La période de transition, laissée à l'appréciation de chaque État, crée des écarts de protection et un risque de course au moins-disant entre autorités. Et le chevauchement avec la réglementation des services de paiement complique l'émission d'EMT. Une classification n'est pas une garantie : elle situe un actif dans une grille, elle ne dit rien de la solidité de l'émetteur.

## Méthode de lecture des sigles

La méthode tient en quelques gestes. Identifier d'abord la catégorie de l'actif : EMT, ART ou autre, car tout en découle. Vérifier ensuite, dans le registre de l'ESMA, que l'émetteur ou le prestataire est bien agréé, et auprès de quelle autorité nationale. Pour un stablecoin, regarder s'il relève de la supervision de l'EBA au titre des jetons significatifs, et si les seuils de paiement de l’article 23 sont applicables. Distinguer enfin le statut d'agrément MiCA du risque réel de l'émetteur, que seule l'analyse des réserves révèle, comme pour tout [stablecoin](/glossaire/stablecoin/). Le passeport européen facilite l'accès, il ne remplace pas l'examen au fond.

## Méthodologie

Ce guide s'appuie sur des sources primaires : le règlement MiCA et ses titres, les pages et le registre de l'ESMA, les normes techniques de l'EBA sur les émetteurs de stablecoins, et les calendriers d'application et de transition officiels. Les catégories, seuils et dates ont été vérifiés un à un. Toute lecture pratique sur l0g.fr part du registre de l'ESMA, identifie la catégorie de l'actif, vérifie l'agrément et l'autorité compétente, et distingue le statut réglementaire de la solidité de l'émetteur. Les normes de second niveau et la période de transition évoluant, cette page porte une date de dernière révision.

---

**Sources principales :** règlement (UE) 2023/1114 sur les marchés de crypto-actifs (MiCA) et ses titres II à VII ; ESMA, page et registre MiCA, et statements de mise en œuvre ; EBA, normes techniques relatives aux émetteurs d'ART et d'EMT significatifs ; calendriers d'application (stablecoins au 30 juin 2024, régime complet au 30 décembre 2024) et clause de transition de l'article 143 (échéance maximale au 1er juillet 2026). Les seuils et plafonds cités proviennent de ces sources.
