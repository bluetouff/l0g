---
title: "Lire la masse monétaire M2 : signal de liquidité, lectures erronées et lien avec le risk-on"
description: "Un guide complet sur la M2 américaine : sa définition exacte selon la Fed, ce qu'elle mesure et ce qu'elle ne mesure pas, son explosion de 2020 puis sa contraction de 2023, et surtout l'examen rigoureux de son lien avec les actifs risqués et la crypto. La corrélation existe, mais elle est fragile, conditionnelle à la vélocité et au régime macro, et les modèles à décalage fixe relèvent souvent du surajustement."
summary: "La M2 est l'agrégat monétaire large de la Fed : la monnaie et les dépôts liquides détenus par le public non bancaire. Très citée comme baromètre de liquidité pour les actifs risqués, elle est un signal directionnel utile mais instable, à manier avec la vélocité et le contexte plutôt que comme une horloge à décalage fixe."
pubDate: 2026-06-29T15:30:00+02:00
updatedDate: 2026-12-31
tags: ["macro", "banques centrales", "crypto", "liquidité"]
category: macro
draft: false
---

*La masse monétaire M2 est l'un des chiffres les plus cités par les investisseurs risk-on, et l'un des plus mal lus. On en a fait une horloge de la liquidité mondiale, censée annoncer chaque mouvement du Bitcoin avec quelques semaines d'avance. La réalité est plus nuancée. Ce guide reprend la définition exacte de la Fed, décrit ce qu'elle mesure vraiment, puis teste son lien avec les actifs risqués sur les données et la recherche disponibles. Le signal existe, mais il se manie avec des pincettes.*

## La définition exacte de la M2

La M2 est un agrégat monétaire publié chaque mois par la Réserve fédérale dans son [communiqué H.6](https://www.federalreserve.gov/releases/h6/about.htm). Elle s'emboîte avec la M1, plus étroite. La M1 regroupe les formes les plus liquides de monnaie : la monnaie fiduciaire en circulation, les dépôts à vue, et depuis mai 2020 les autres dépôts liquides, dont les comptes d'épargne et les comptes de dépôt du marché monétaire. La M2 ajoute à la M1 deux composantes moins liquides : les dépôts à terme de petit montant, inférieurs à **100 000** dollars, et les parts de fonds monétaires de détail.

Trois précisions changent la lecture. D'abord, la M2 ne compte que la monnaie détenue par le public non bancaire américain : les dépôts de l'État fédéral et les dépôts interbancaires en sont exclus. Ensuite, en mai 2020, un changement réglementaire a fait basculer les comptes d'épargne de la partie non-M1 vers la M1, ce qui rend les comparaisons de composition d'avant et d'après cette date délicates. Enfin, à compter du communiqué du 28 juillet 2026, la Fed modifie le traitement des comptes de retraite IRA et Keogh, désormais retranchés directement de l'agrégat : la M2 brute non corrigée des variations saisonnières reste inchangée, mais la série corrigée connaît de légères révisions.

La M2 est une grandeur de stock, pas un flux d'argent qui entrerait dans les marchés. C'est le malentendu fondamental : une M2 qui monte ne signifie pas que de l'argent achète des actions ou des cryptos, mais que le volume de monnaie et de quasi-monnaie détenu par les agents augmente. Ce que ces agents en font reste une autre question.

<span id="pourquoi-la-m2-a-explosé-puis-reculé"></span>

## Calculer la variation sur un an

Dans [M2SL](https://fred.stlouisfed.org/series/M2SL), série mensuelle désaisonnalisée de la Fed consultée le 31 décembre 2026, la M2 vaut **21 808,8 milliards de dollars en mai 2025** et **22 980,7 milliards en mai 2026**. Le calcul donne (22 980,7 ÷ 21 808,8 − 1) × 100 = **5,37 %**. Le [communiqué archivé de juin 2026](https://www.federalreserve.gov/releases/h6/20260623/) permet de retrouver la présentation des chiffres à la date de publication. Les valeurs d’un communiqué ancien peuvent différer par révision.

Au début de la pandémie, les achats de titres de la Fed et les transferts budgétaires ont contribué à la hausse des dépôts. Le déplacement des comptes d’épargne de la partie non-M1 de la M2 vers M1 a modifié la composition de la M2 en mai 2020. À lui seul, ce reclassement laisse le total de M2 inchangé. Pour étudier l’inflation de la période, il faut aussi suivre la production, les dépenses et les prix.

## Le lien avec le risk-on et la liquidité

Le raccourci habituel veut que plus de monnaie pousse les actifs risqués à la hausse. Le mécanisme n'est pas absurde : quand la liquidité abonde, une partie cherche du rendement et se déplace vers les actions, les obligations à spread, les matières premières et les actifs rares. Mais ce mécanisme passe par la vélocité de la monnaie, c'est-à-dire la vitesse à laquelle un dollar change de mains. La théorie quantitative relie la masse monétaire au revenu nominal par l'identité selon laquelle monnaie multipliée par vélocité égale prix multipliés par production. Si la vélocité chute, une hausse de la M2 peut très bien ne nourrir ni l'inflation ni les marchés. Or la vélocité de la M2 a structurellement baissé depuis les années 1990 et reste instable. C'est la première raison de se méfier des lectures mécaniques.

La deuxième raison tient à l'histoire institutionnelle. Milton Friedman avait fait des agrégats la boussole de la politique monétaire, mais la Fed a abandonné les objectifs de croissance de la monnaie dans les années 1990 et a cessé de publier la M3 en 2006, faute d'information additionnelle utile. La M2 a survécu comme indicateur descriptif, pas comme instrument. La composition compte aussi : en 2023, les balances de fonds monétaires de détail ont gonflé non par appétit pour le risque, mais parce que les ménages fuyaient les dépôts peu rémunérés vers des placements monétaires plus sûrs. Une même hausse d'un agrégat peut donc traduire du risk-on comme du risk-off.

## Bitcoin, baromètre de liquidité ?

Dans une [étude publiée par Lyn Alden en 2024](https://www.lynalden.com/bitcoin-a-global-liquidity-barometer/), Sam Callahan obtient **83 %** de concordance directionnelle entre le bitcoin et sa mesure de liquidité mondiale sur des fenêtres de douze mois, et **74 %** sur six mois, entre mai 2013 et juillet 2024. L’auteur compare les variations sur la même fenêtre. Les périodes se chevauchent et ces pourcentages décrivent l’échantillon étudié. Tester un décalage prédictif demanderait de fixer le délai, la méthode de change et la fenêtre avant d’examiner un autre échantillon.

Une M2 mondiale exprimée en dollars varie aussi avec le change. Si un agrégat vaut 100 milliards d’euros aux deux dates et que l’euro passe de 1,05 à 1,15 dollar, la valeur convertie passe de **105 à 115 milliards de dollars** sans émission monétaire supplémentaire dans cet exemple.

## Les pièges de lecture

Plusieurs erreurs reviennent. Confondre stock et flux, d'abord : une M2 élevée n'est pas un réservoir prêt à se déverser sur les marchés. Confondre niveau et variation ensuite, car la M2 et le prix des actifs montent tendanciellement tous les deux, ce qui fabrique une corrélation de niveaux trompeuse entre deux séries non stationnaires ; le signal utile est dans les variations, pas dans la superposition brute des courbes. Oublier le change quand on raisonne sur la M2 mondiale, alors qu'un dollar faible suffit à gonfler l'agrégat exprimé en dollars. Et prendre un décalage calibré sur le passé pour une horloge fiable du futur.

La bonne nouvelle, c'est que toutes les données primaires sont publiques et gratuites. La Fed publie le H.6, la base FRED de la Fed de Saint-Louis donne la M2 corrigée des variations saisonnières, sa version hebdomadaire, sa version réelle et sa vélocité. Pour relier la M2 aux autres robinets de liquidité, notre guide sur le [bilan de la Fed via le H.4.1](/guides/lire-h41-bilan-fed/) et celui sur la [liquidité du Trésor, le compte général et les prises en pension](/guides/liquidite-tresor-dts-tga-rrp/) montrent que la M2 n'est qu'une pièce d'un ensemble plus vaste, où comptent aussi les réserves bancaires et la plomberie du [marché repo](/posts/repo-collateral-fabrique-liquidite/).

## Un cadre discipliné pour utiliser la M2

La M2 reste un indicateur utile, à condition de la traiter pour ce qu'elle est : une mesure de stock monétaire dont les variations comptent plus que le niveau, et dont le pouvoir de signal est conditionnel. Trois réflexes valent mieux que la superposition de deux courbes. Regarder la variation sur un an plutôt que le niveau brut, pour distinguer une vraie accélération d'une simple croissance tendancielle. Recouper avec la vélocité et avec la composition, pour savoir si la hausse traduit de l'appétit pour le risque ou un repli vers la sécurité. Et croiser avec les autres mesures de liquidité, réserves, compte du Trésor, conditions financières, plutôt que de tout résumer à un agrégat.

La variation de M2 renseigne sur les soldes monétaires. Pour étudier un rapprochement avec les actifs risqués, gardez la même définition de l’agrégat et le même horizon. Comparez ensuite le résultat avec la composition des dépôts, les conditions de financement et les variations de change.

---

**Sources principales :**

- [Réserve fédérale, communiqué H.6 « Money Stock Measures », page de présentation](https://www.federalreserve.gov/releases/h6/about.htm) : définition de la M1 et de la M2, périmètre, fréquence.
- [Réserve fédérale, communiqué H.6 archivé du 23 juin 2026](https://www.federalreserve.gov/releases/h6/20260623/).
- [FRED, série M2 (M2SL), Fed de Saint-Louis](https://fred.stlouisfed.org/series/M2SL) : niveau et historique de la M2 ; voir aussi la [vélocité de la M2 (M2V)](https://fred.stlouisfed.org/series/M2V) et la [M2 réelle (M2REAL)](https://fred.stlouisfed.org/series/M2REAL).
- [Lyn Alden et Sam Callahan, « Bitcoin: A Global Liquidity Barometer »](https://www.lynalden.com/bitcoin-a-global-liquidity-barometer/), 2024 : cohérence directionnelle de 83 % sur douze mois et 74 % sur six mois, et ses limites.

- [Kokabian, analyse de cointégration entre liquidité mondiale et Bitcoin (working paper, arXiv)](https://arxiv.org/pdf/2512.22326), 2025 : élasticité de long terme estimée, à manier comme un travail préliminaire.
