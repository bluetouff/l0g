---
title: "Les « petites » erreurs de Cantor sur Nvidia"
seoTitle: "Cantor et Nvidia, les erreurs des déclarations 13F à la SEC | l0g"
ogTitle: "Les « petites » erreurs de Cantor sur Nvidia"
description: "Une case cochée dans un formulaire de la SEC et des sites financiers affichent deux fois les actions Nvidia de Cantor. l0g a refait les calculs."
pubDate: "2026-12-20T17:19:18+01:00"
tags: ["Marchés", "13F", "SEC", "Gestion quantitative", "Données financières", "Nvidia", "Cantor Fitzgerald", "Howard Lutnick", "États-Unis"]
draft: false
ogImage: "/illustrations/news/13f-erreurs-2026-12-16.jpg"
ogLayout: "immersive"
quickTake:
  fact: "Dans un dépôt de Cantor, 221 lignes renvoient à un gestionnaire absent du récapitulatif. L’archive de données de la SEC reprend la même incohérence."
  importance: "Un agrégateur a affiché le double de la position Nvidia déclarée. FilingExplorer dit avoir ajouté des alertes après nos questions."
  uncertainty: "L’identité du gestionnaire n° 4 et les contrôles exécutés par EDGAR sur le dépôt de septembre 2026 restent à établir."
---

Qui gère les **954 507 actions Nvidia** que la banque américaine Cantor Fitzgerald a rattachées au gestionnaire n° 4 ? La réponse devrait tenir en une ligne, dans le récapitulatif du document publié le 16 novembre 2026 par la SEC, le gendarme américain de la Bourse. La liste s’arrête au n° 3. [S01](#source-S01) [S02](#source-S02)

Nous avons repris les 1 012 lignes du tableau. **Le numéro 4 revient 221 fois.** Pour vérifier si l’erreur s’arrêtait à la page que nous avions sous les yeux, nous avons téléchargé les fichiers que la SEC distribue aux analystes. On y retrouve les 221 lignes et, dans le fichier censé donner la correspondance, les trois mêmes noms. Un logiciel qui cherche à attribuer les actions à la bonne filiale se heurte au même problème que nous. [S01](#source-S01) [S02](#source-S02) [S03](#source-S03)

Nous avions ouvert les déclarations de Cantor pour vérifier un montant de plus de 1,3 milliard de dollars cité par trois élus américains dans l’affaire Nvidia. En remontant les trimestres, nous sommes tombés sur des actions au nom de Tesla, des colonnes apparemment inversées et une case cochée dans un rectificatif. En lisant ce rectificatif à la lettre, on pourrait croire que la banque a plus que doublé son portefeuille d’actions Nvidia en trois mois. Nous avons pu reproduire la hausse en comptant deux fois les mêmes actions. [S04](#source-S04) [S05](#source-S05) [S06](#source-S06) [S09](#source-S09) [S17](#source-S17) [S18](#source-S18) [S20](#source-S20)

## À qui le numéro 4 appartenait-il en juin ?

Chaque trimestre, les gérants tenus de déclarer leurs positions remettent à la SEC un [formulaire 13F](/glossaire/13f/). Ce relevé indique leurs positions sur certains titres à la clôture du trimestre. La colonne 7 relie une ligne au gérant avec lequel le déclarant partage les décisions de placement. Pour que le lien fonctionne, le numéro du tableau doit correspondre à un nom dans le récapitulatif. [S07](#source-S07) [S08](#source-S08)

En juin 2026, le n° 4 désignait CF Secured, une filiale de Cantor. En septembre, elle passe au n° 3 et Cantor Fitzgerald Europe, jusque-là n° 3, passe au n° 2. Le tableau de septembre continue pourtant de renvoyer au 4. Le n° 2, lui, ne figure sur aucune ligne. Le tableau aurait-il gardé l’ancienne numérotation ? Nous avons demandé à Cantor à quelles entités renvoient les lignes marquées 3 et 4. [S09](#source-S09) [S01](#source-S01) [S02](#source-S02)

Au total, Cantor a inscrit **7,41 milliards de dollars** en face du n° 4. Une partie de cette somme correspond aux actions sur lesquelles portent des options. On peut donc chiffrer la valeur des titres associés au numéro manquant. Pour évaluer le risque que court la banque, il faudrait aussi connaître les contrats passés avec ses clients. [S07](#source-S07) [S01](#source-S01) [S02](#source-S02) [S03](#source-S03)

## Des actions Nvidia déclarées sous le nom de Tesla

Dans le dépôt de juin 2025, l’incohérence portait sur le nom des titres. Le 16 décembre 2026, FilingExplorer affichait une baisse de 26,3 % de la ligne Nvidia de Cantor entre mars et juin 2025. Pour juin, The 13F donnait le même total à l’action près. Nous avons ouvert le dépôt pour comprendre comment les deux sites arrivaient à **2 931 588 actions**. Dans le tableau de Cantor, les deux lignes correspondantes s’appellent Tesla et SatixFy Communications. [S10](#source-S10) [S05](#source-S05) [S11](#source-S11) [S12](#source-S12)

<figure class="infographic" id="figure-01" style="width:100%;max-width:436px;margin:2.1rem auto 2.45rem;padding-bottom:.35rem">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 276" style="display:block;width:100%;height:auto" role="img" aria-labelledby="sec-fr-2-title sec-fr-2-desc">
<title id="sec-fr-2-title">Deux noms pour un seul code boursier</title>
<desc id="sec-fr-2-desc">Deux lignes dont les noms contredisent le code donnent ensemble le total attribué à Nvidia.</desc>
<rect x="1" y="1" width="398" height="274" rx="14" fill="var(--color-surface)" stroke="var(--color-line-strong)"/>
<g font-family="var(--font-read,system-ui,sans-serif)" font-weight="400" stroke-linecap="round" stroke-linejoin="round">
<text x="16" y="26" text-anchor="start" font-size="15.8" fill="var(--color-bright)">Deux noms pour un seul code boursier</text>
<text x="16" y="48" text-anchor="start" font-size="13.4" fill="var(--color-muted)">Cantor · titres hors options · 30 juin 2025</text>
<path d="M16 59H384" stroke="var(--color-line-strong)" stroke-width="1" fill="none"/>
<path d="M26 94v-7l5-3 5-7h18l6 7 6 3v7h-5m-8 0H39m-9 0h-4m9-10h24m-13-7v7" stroke="var(--color-topic-blue)" stroke-width="1.25" fill="none"/>
<path d="M31 94a4 4 0 1 0 8 0a4 4 0 1 0-8 0M53 94a4 4 0 1 0 8 0a4 4 0 1 0-8 0" stroke="var(--color-topic-blue)" stroke-width="1.25" fill="none"/>
<path d="M233 75l10 10-10 10-10-10zM220 85l-8 8-7-7 8-8zM246 85l8-8 7 7-8 8zM217 82l5 5m22-4 5 5M226 96q7 8 14 0m-17 3q10 10 20 0" stroke="var(--color-topic-blue)" stroke-width="1.15" fill="none"/>
<text x="75" y="93" text-anchor="start" font-size="15.3" fill="var(--color-bright)">Tesla</text>
<text x="271" y="93" text-anchor="start" font-size="15.3" fill="var(--color-bright)">SatixFy</text>
<text x="99" y="123" text-anchor="middle" font-size="13.8" fill="var(--color-bright)">2 783 620 actions</text>
<text x="301" y="123" text-anchor="middle" font-size="13.8" fill="var(--color-bright)">147 968 actions</text>
<path d="M99 133v8q0 12 12 12h178q12 0 12-12v-8M200 153v12" stroke="var(--color-topic-blue)" stroke-width="1.3" fill="none"/>
<circle cx="200" cy="153" r="2.8" fill="var(--color-topic-blue)"/>
<text x="200" y="184" text-anchor="middle" font-size="15.4" fill="var(--color-topic-blue)">CUSIP 67066G104</text>
<path d="M200 194v19m-4-5 4 5 4-5" stroke="var(--color-signal)" stroke-width="1.4" fill="none"/>
<text x="200" y="236" text-anchor="middle" font-size="16" fill="var(--color-signal)">Nvidia · 2 931 588 actions</text>
<text x="200" y="258" text-anchor="middle" font-size="14.3" fill="var(--color-bright)">463 161 588 dollars</text>
</g>
</svg>
<figcaption style="font-size:.875rem;line-height:1.55">Regroupement par code reproduit par l0g. Les deux sites affichent cette somme. FilingExplorer et The 13F confirment ce mode de calcul. <a href="#source-S05">S05</a> · <a href="#source-S11">S11</a> · <a href="#source-S10">S10</a></figcaption>
</figure>

À droite de ces noms figure le même code, **67066G104**. C’est le [CUSIP](/glossaire/cusip/) de l’action Nvidia, son numéro d’identification. Nous avons divisé le montant de chaque ligne par le nombre d’actions. Les deux donnent 157,99 dollars, le cours de clôture de Nvidia. Les actions que Cantor a déclarées sous le véritable code de Tesla donnent, elles, 317,66 dollars par titre. Le code et le prix concordent. Les noms saisis font exception. Seule Cantor peut confirmer la position réelle. [S05](#source-S05) [S13](#source-S13) [S14](#source-S14)

Tom Pickel, fondateur de [The 13F](https://the13f.com/filings/0001024896/2025-06-30/), nous a expliqué le 17 décembre que son site rattache chaque ligne au CUSIP choisi par le déclarant. Sa fiche affiche Nvidia. Dans les données que le site fournit aux logiciels, la version « telle que déposée » indique aussi le nom inscrit sur la plus grosse ligne, Tesla. Pour voir SatixFy, il faut rouvrir le dépôt. Pickel dit envisager un avertissement visible sur la fiche. FilingExplorer confirme que son site utilise lui aussi le numéro pour regrouper les titres et conserve les noms d’origine. Les deux sites s’appuyaient sur les mêmes lignes de Cantor. [S10](#source-S10) [S05](#source-S05) [S11](#source-S11) [S15](#source-S15)

Juste au-dessus, nous avons trouvé deux [options](/glossaire/option/) Nvidia. L’une d’elles, une option de vente, semble porter sur 481,6 millions d’actions qui vaudraient ensemble un peu plus de trois millions de dollars. À ce compte, une action Nvidia coûterait moins d’un centime. En inversant les deux cases, on retrouve exactement la valeur du lot au cours de clôture, à l’arrondi près. L’autre option présente la même symétrie. Le contrôle le plus banal, additionner les montants, aurait pourtant rassuré le lecteur. Le total du tableau concorde à **deux dollars près** avec le récapitulatif. [S05](#source-S05) [S13](#source-S13) [S16](#source-S16)

## FilingExplorer ajoute un avertissement

FilingExplorer nous a répondu que notre demande l’avait amené à ajouter des avertissements visibles à partir du 17 décembre. Le site conserve les chiffres de Cantor et affiche les noms tels qu’ils figurent dans les lignes contradictoires. Il indique qu’une seconde alerte signale les valeurs par action qui s’écartent de celles des lignes comparables. Sur la fiche de Cantor, elle concerne les deux options Nvidia. [S10](#source-S10) [S15](#source-S15)

La baisse de 26,3 % que nous avions relevée ? FilingExplorer nous dit avoir retiré cette variation et celle du trimestre suivant. Quand le nombre d’actions de juin est douteux, il fausse potentiellement la comparaison avec mars, puis avec septembre. Les positions signalées sortent des listes des plus gros achats et ventes. Les logiciels qui interrogent directement FilingExplorer reçoivent désormais les avertissements et les noms d’origine, précise le site. Dans les fichiers à télécharger, les cases des variations restent vides. [S15](#source-S15)

## Le rectificatif qui double Nvidia à l’écran

Cinq jours après avoir déposé le relevé de ses placements au 30 juin 2026, Cantor envoie un rectificatif à la SEC le 19 août. La banque a coché la case « nouvelles positions ». D’après les instructions de la SEC, le tableau devrait alors contenir les seules lignes ajoutées. Nous avons comparé les deux fichiers. Le second contient les **333 lignes d’origine**, à l’identique jusqu’aux droits de vote, et une ligne supplémentaire pour GCM Grosvenor. [S08](#source-S08) [S17](#source-S17) [S09](#source-S09) [S18](#source-S18)

Le piège attend le lecteur qui suit la consigne à la lettre. Les 1 810 531 actions Nvidia figurent déjà dans le premier tableau. En ajoutant le second, il en trouve **3 621 062**. C’est exactement le nombre affiché dans la version indexée du rapport d’ElixStocks. Son total de 18,53 milliards de dollars correspond lui aussi à l’addition des deux dépôts, à l’arrondi près. Le poids apparent de Nvidia reste proche de 3,9 %. Presque tout le reste a doublé avec elle. [S17](#source-S17) [S18](#source-S18) [S06](#source-S06)

Pour un épargnant qui surveille les achats des grandes banques, la différence saute aux yeux. Un extrait indexé de GuruTrack donnait une hausse de **103,60 %** des actions Nvidia de Cantor sur le trimestre. Le 17 décembre, sa fiche indiquait **1,80 %**. C’est la hausse que donnent les deux déclarations trimestrielles quand juin compte une seule fois. La première version donnait l’impression que Cantor avait engrangé en trois mois plus d’actions qu’elle n’en détenait fin mars. Le relevé en montre 32 027 de plus. [S19](#source-S19) [S17](#source-S17) [S18](#source-S18) [S20](#source-S20)

The 13F et FilingExplorer nous ont confirmé avoir traité le rectificatif comme un remplacement. Leurs systèmes ont abouti à **1 810 531 actions**, sans correction manuelle des chiffres par FilingExplorer. The 13F garde les dépôts successifs et affiche les données recalculées. Pour établir ce qu’un lecteur voyait sur le site au jour du premier dépôt, il faudrait toutefois avoir conservé une copie du tableau de l’époque. The 13F ne fournit pas cet historique des données traitées. [S21](#source-S21) [S22](#source-S22)

## Le portefeuille qu’on aurait acheté par erreur

Nous avons cherché des inversions de quantité et de valeur dans plus de 8 000 déclarations de la même période que les options Nvidia de 2025. Chez Laurel Wealth Advisors, une pièce permet de vérifier le diagnostic. Dans son dépôt d’août, près de 22 millions d’actions de classe A de Berkshire Hathaway valent trente dollars. En novembre, Laurel signale un problème de formatage et dépose un tableau qui donne **trente actions valant près de 22 millions de dollars**. Le rectificatif décrit toujours le portefeuille du 30 juin. [S23](#source-S23) [S24](#source-S24) [S25](#source-S25) [S26](#source-S26)

Imaginons un épargnant qui classe par montant les placements de Laurel pour copier les dix premiers. Nous avons refait son tri avec les titres qui figurent dans les deux dépôts. Dans le premier, Berkshire arrive en dernière position. Dans le second, elle est septième. Microsoft entre à la deuxième place. Au total, **six titres sur dix changent**. Utiliser le tableau corrigé pour simuler un achat en août donnerait à l’épargnant 104 jours d’avance sur sa publication. [S24](#source-S24) [S25](#source-S25) [S26](#source-S26) [S27](#source-S27) [S28](#source-S28)

<figure class="infographic" id="figure-03" style="width:100%;max-width:436px;margin:2.1rem auto 2.45rem;padding-bottom:.35rem">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 307" style="display:block;width:100%;height:auto" role="img" aria-labelledby="sec-fr-1-title sec-fr-1-desc">
<title id="sec-fr-1-title">Seuls quatre titres restent dans les dix premiers</title>
<desc id="sec-fr-1-desc">Sur les 188 codes communs, Microsoft, Apple, Nvidia, Berkshire A, JPMorgan et Alphabet remplacent six positions.</desc>
<rect x="1" y="1" width="398" height="305" rx="14" fill="var(--color-surface)" stroke="var(--color-line-strong)"/>
<g font-family="var(--font-read,system-ui,sans-serif)" font-weight="400" stroke-linecap="round" stroke-linejoin="round">
<text x="16" y="26" text-anchor="start" font-size="15.8" fill="var(--color-bright)">Seuls quatre titres restent dans les dix premiers</text>
<text x="16" y="48" text-anchor="start" font-size="13.4" fill="var(--color-muted)">Laurel · 30 juin 2025 · rang par montant</text>
<path d="M16 59H384" stroke="var(--color-line-strong)" stroke-width="1" fill="none"/>
<text x="17" y="80" text-anchor="start" font-size="14.4" fill="var(--color-topic-blue)">12 août</text>
<text x="382" y="80" text-anchor="end" font-size="14.4" fill="var(--color-signal)">24 novembre</text>
<text x="26" y="100" text-anchor="end" font-size="13.2" fill="var(--color-muted)">1</text>
<text x="35" y="100" text-anchor="start" font-size="13.3" fill="var(--color-bright)">iShares V860</text>
<text x="256" y="100" text-anchor="start" font-size="13.3" fill="var(--color-bright)">Vanguard 8844</text>
<text x="382" y="100" text-anchor="end" font-size="13.2" fill="var(--color-muted)">1</text>
<path d="M151 95C192 95 208 158 245 158" stroke="var(--color-muted)" stroke-width="1.3" fill="none"/>
<circle cx="151" cy="95" r="2.4" fill="var(--color-muted)"/>
<circle cx="245" cy="158" r="2.4" fill="var(--color-muted)"/>
<text x="26" y="121" text-anchor="end" font-size="13.2" fill="var(--color-muted)">2</text>
<text x="35" y="121" text-anchor="start" font-size="13.3" fill="var(--color-topic-blue)">Invesco J783</text>
<text x="256" y="121" text-anchor="start" font-size="13.3" fill="var(--color-signal)">Microsoft</text>
<text x="382" y="121" text-anchor="end" font-size="13.2" fill="var(--color-muted)">2</text>
<path d="M151 116h21m-5 -4 5 4-5 4" stroke="var(--color-topic-blue)" stroke-width="1.3" fill="none"/>
<path d="M225 116h20m-5 -4 5 4-5 4" stroke="var(--color-signal)" stroke-width="1.3" fill="none"/>
<text x="26" y="142" text-anchor="end" font-size="13.2" fill="var(--color-muted)">3</text>
<text x="35" y="142" text-anchor="start" font-size="13.3" fill="var(--color-topic-blue)">iShares GAA0</text>
<text x="256" y="142" text-anchor="start" font-size="13.3" fill="var(--color-signal)">Apple</text>
<text x="382" y="142" text-anchor="end" font-size="13.2" fill="var(--color-muted)">3</text>
<path d="M151 137h21m-5 -4 5 4-5 4" stroke="var(--color-topic-blue)" stroke-width="1.3" fill="none"/>
<path d="M225 137h20m-5 -4 5 4-5 4" stroke="var(--color-signal)" stroke-width="1.3" fill="none"/>
<text x="26" y="163" text-anchor="end" font-size="13.2" fill="var(--color-muted)">4</text>
<text x="35" y="163" text-anchor="start" font-size="13.3" fill="var(--color-bright)">iShares E718</text>
<text x="256" y="163" text-anchor="start" font-size="13.3" fill="var(--color-bright)">iShares V860</text>
<text x="382" y="163" text-anchor="end" font-size="13.2" fill="var(--color-muted)">4</text>
<path d="M151 158C192 158 208 179 245 179" stroke="var(--color-muted)" stroke-width="1.3" fill="none"/>
<circle cx="151" cy="158" r="2.4" fill="var(--color-muted)"/>
<circle cx="245" cy="179" r="2.4" fill="var(--color-muted)"/>
<text x="26" y="184" text-anchor="end" font-size="13.2" fill="var(--color-muted)">5</text>
<text x="35" y="184" text-anchor="start" font-size="13.3" fill="var(--color-topic-blue)">Bank of America</text>
<text x="256" y="184" text-anchor="start" font-size="13.3" fill="var(--color-bright)">iShares E718</text>
<text x="382" y="184" text-anchor="end" font-size="13.2" fill="var(--color-muted)">5</text>
<path d="M151 179h21m-5 -4 5 4-5 4" stroke="var(--color-topic-blue)" stroke-width="1.3" fill="none"/>
<text x="26" y="205" text-anchor="end" font-size="13.2" fill="var(--color-muted)">6</text>
<text x="35" y="205" text-anchor="start" font-size="13.3" fill="var(--color-topic-blue)">iShares VBD1</text>
<text x="256" y="205" text-anchor="start" font-size="13.3" fill="var(--color-signal)">Nvidia</text>
<text x="382" y="205" text-anchor="end" font-size="13.2" fill="var(--color-muted)">6</text>
<path d="M151 200h21m-5 -4 5 4-5 4" stroke="var(--color-topic-blue)" stroke-width="1.3" fill="none"/>
<path d="M225 200h20m-5 -4 5 4-5 4" stroke="var(--color-signal)" stroke-width="1.3" fill="none"/>
<text x="26" y="226" text-anchor="end" font-size="13.2" fill="var(--color-muted)">7</text>
<text x="35" y="226" text-anchor="start" font-size="13.3" fill="var(--color-bright)">Vanguard 8844</text>
<text x="256" y="226" text-anchor="start" font-size="13.3" fill="var(--color-signal)">Berkshire A</text>
<text x="382" y="226" text-anchor="end" font-size="13.2" fill="var(--color-muted)">7</text>
<path d="M151 221C192 221 208 95 245 95" stroke="var(--color-muted)" stroke-width="1.3" fill="none"/>
<circle cx="151" cy="221" r="2.4" fill="var(--color-muted)"/>
<circle cx="245" cy="95" r="2.4" fill="var(--color-muted)"/>
<path d="M225 221h20m-5 -4 5 4-5 4" stroke="var(--color-signal)" stroke-width="1.3" fill="none"/>
<text x="26" y="247" text-anchor="end" font-size="13.2" fill="var(--color-muted)">8</text>
<text x="35" y="247" text-anchor="start" font-size="13.3" fill="var(--color-topic-blue)">Invesco J791</text>
<text x="256" y="247" text-anchor="start" font-size="13.3" fill="var(--color-bright)">Duke Energy</text>
<text x="382" y="247" text-anchor="end" font-size="13.2" fill="var(--color-muted)">8</text>
<path d="M151 242h21m-5 -4 5 4-5 4" stroke="var(--color-topic-blue)" stroke-width="1.3" fill="none"/>
<text x="26" y="268" text-anchor="end" font-size="13.2" fill="var(--color-muted)">9</text>
<text x="35" y="268" text-anchor="start" font-size="13.3" fill="var(--color-topic-blue)">iShares UAA9</text>
<text x="256" y="268" text-anchor="start" font-size="13.3" fill="var(--color-signal)">JPMorgan</text>
<text x="382" y="268" text-anchor="end" font-size="13.2" fill="var(--color-muted)">9</text>
<path d="M151 263h21m-5 -4 5 4-5 4" stroke="var(--color-topic-blue)" stroke-width="1.3" fill="none"/>
<path d="M225 263h20m-5 -4 5 4-5 4" stroke="var(--color-signal)" stroke-width="1.3" fill="none"/>
<text x="26" y="289" text-anchor="end" font-size="13.2" fill="var(--color-muted)">10</text>
<text x="35" y="289" text-anchor="start" font-size="13.3" fill="var(--color-bright)">Duke Energy</text>
<text x="256" y="289" text-anchor="start" font-size="13.3" fill="var(--color-signal)">Alphabet A</text>
<text x="382" y="289" text-anchor="end" font-size="13.2" fill="var(--color-muted)">10</text>
<path d="M151 284C192 284 208 242 245 242" stroke="var(--color-muted)" stroke-width="1.3" fill="none"/>
<circle cx="151" cy="284" r="2.4" fill="var(--color-muted)"/>
<circle cx="245" cy="242" r="2.4" fill="var(--color-muted)"/>
<path d="M225 284h20m-5 -4 5 4-5 4" stroke="var(--color-signal)" stroke-width="1.3" fill="none"/>
</g>
</svg>
<figcaption style="font-size:.875rem;line-height:1.55">Les traits relient les titres conservés. Les flèches indiquent les sorties en bleu et les entrées en vert. Les fonds sont identifiés par la fin du CUSIP. <a href="#source-S24">S24</a> · <a href="#source-S25">S25</a></figcaption>
</figure>

Comment éviter qu’une faute de frappe décide du contenu d’un fonds ? L’indice suivi par le fonds coté Hedge Industry VIP de Goldman Sachs utilise des déclarations et applique ses propres cours aux quantités. Cela suffit à rectifier une valeur mal saisie quand la quantité est juste. Appliquée à la première ligne Berkshire de Laurel, la même opération aurait donné un prix de marché à des millions d’actions qui n’y avaient pas leur place. Notre simulation porte sur Laurel. Nous ignorons si sa déclaration est entrée dans le calcul d’un indice ou dans une décision de placement. [S24](#source-S24) [S25](#source-S25) [S29](#source-S29)

## Le milliard cité au Congrès

Le 17 novembre 2026, trois élus de la Chambre des représentants, Jamie Raskin, Gregory Meeks et Sydney Kamlager-Dove, écrivent à Brandon Lutnick. Ils affirment que Cantor détenait plus de 1,3 milliard de dollars d’actions Nvidia au moment où le Sénat a confirmé le père de Brandon, Howard Lutnick, comme secrétaire au Commerce. Ils soupçonnent le ministre d’avoir retardé des restrictions visant Megaspeed, un client de Nvidia, et ainsi donné à la banque [dirigée par ses fils](/posts/lutnick-tether-credit-cession-familiale/) le temps de vendre. Cantor dément avoir influencé les décisions publiques. Le ministère du Commerce soutient que le ministre a respecté ses obligations déontologiques. [S04](#source-S04) [S30](#source-S30) [S31](#source-S31)

Le dernier relevé disponible au moment du vote donne **479 millions de dollars d’actions ordinaires** à fin 2024. Nous retrouvons 1,313 milliard en additionnant les quatre lignes Nvidia, dont les titres sous-jacents à une option d’achat et à une option de vente. Le formulaire demande d’inscrire le montant de ces titres. Dans le cas d’une option de vente, l’assimiler à une détention d’actions peut même faire passer une protection contre la baisse pour un pari à la hausse. Pour savoir si le milliard de la lettre vient de cette addition, il faudrait obtenir le calcul des élus. [S04](#source-S04) [S32](#source-S32) [S07](#source-S07) [S33](#source-S33) [S34](#source-S34) [S35](#source-S35)

La baisse de 49 % du nombre d’actions déclarées entre septembre 2025 et mars 2026 se vérifie dans les deux relevés. Selon Cantor, la banque achetait une grande partie de ces titres pour couvrir des *swaps*, des contrats qui lui faisaient verser à ses clients les gains sur Nvidia et encaisser de leur part l’équivalent des pertes. Quand un client soldait son contrat, Cantor pouvait revendre les actions qui lui servaient de couverture. La fiche de Cantor avance **99,17 %** de positions de couverture dans sa rubrique Nvidia. Elle renvoie au relevé du 30 septembre 2026, six mois après la période examinée par les élus. Quel ensemble de positions entre dans le calcul ? La fiche laisse ce point ouvert et le relevé ne relie aucune action à un contrat précis. [S30](#source-S30) [S36](#source-S36) [S37](#source-S37) [S19](#source-S19) [S38](#source-S38) [S39](#source-S39)

Les États-Unis ont inscrit Megaspeed sur leur liste de restrictions le 23 novembre 2026. Le 17 décembre, devant la commission bancaire du Sénat, Howard Lutnick a attribué le délai à une procédure impliquant plusieurs administrations, rapporte Associated Press. [S04](#source-S04) [S40](#source-S40) [S41](#source-S41) [Notre enquête sur les exportations de puces](/posts/nvidia-huang-congres-trump-lutnick/)

Au 20 décembre, nous avions reçu les réponses de The 13F et de FilingExplorer. Nous attendions toujours celles de Cantor et de la SEC aux questions sur le numéro 4, les contrôles du portail de dépôt de la SEC, [EDGAR](/glossaire/edgar/), et, pour la banque, le calcul des 99,17 %. [S04](#source-S04) [S11](#source-S11) [S21](#source-S21) [S39](#source-S39) [S15](#source-S15)

## Les contrôles qu’un 13F permet de refaire

En 2010, l’inspection générale de la SEC avait déjà recommandé d’automatiser la détection des erreurs manifestes. Dans la version de décembre du manuel d’EDGAR, la SEC décrit un avertissement si le total saisi en ligne diffère de la somme des lignes. Un avertissement peut laisser le déclarant poursuivre. Pour les 221 lignes de Cantor, le dossier public montre que le dépôt a été accepté. Il reste à savoir si EDGAR vérifiait que chaque numéro figurait au récapitulatif et si Cantor a reçu une alerte. [S42](#source-S42) [S43](#source-S43) [S01](#source-S01) [S02](#source-S02) [S44](#source-S44)

La SEC présente ses archives 13F comme une extraction des données fournies par les gérants et avertit qu’elle ne peut en garantir l’exactitude. Pour suivre un portefeuille, le renseignement le plus utile à conserver à côté du chiffre est le numéro du dépôt. Dans le cas de Cantor, il suffit de rouvrir les deux tableaux d’août et de chercher Nvidia. Le même bloc de 1 809 031 actions apparaît deux fois, accompagné chaque fois du même petit lot de 1 500. Voilà comment un lecteur a pu voir la banque doubler sa mise alors que le seul titre ajouté s’appelait GCM Grosvenor. [S17](#source-S17) [S18](#source-S18) [Guide de lecture des 13F](/guides/analyser-13f-sec/) · [Données institutionnelles dans 13FLOW](/posts/13flow/) · [S23](#source-S23)

## Méthode et limites

L’enquête suit les dépôts de Cantor Fitzgerald, L.P. (CIK 0001024896), les versions corrigées et les reprises que nous avons pu dater. Pour compter les actions Nvidia, nous gardons les lignes sous le CUSIP 67066G104 qui déclarent des actions ordinaires, options exclues. Les calculs croisant des montants et des quantités se font à la date d’arrêté du portefeuille. [S07](#source-S07) [S05](#source-S05) [S14](#source-S14)

Notre recherche d’inversions vise des erreurs détectables par un test précis. Elle ne donne aucun taux d’erreur pour l’ensemble d’EDGAR. Les archives de sites financiers permettent de constater qu’un chiffre a été diffusé. Elles renseignent rarement sur le moment où il a paru pour la première fois ou sur les décisions qu’il a entraînées. Les détails de l’API et des exports de FilingExplorer sont rapportés d’après sa réponse. [S23](#source-S23) [S06](#source-S06) [S20](#source-S20) [S15](#source-S15)

<details class="filing-method"><summary>Le numéro manquant et les 99,17 % de Cantor</summary><p>Dans le dépôt du 16 novembre 2026, nous avons rapproché la colonne 7 du tableau de la liste des gestionnaires du récapitulatif. Les 221 lignes portant le n° 4 totalisent 7 405 662 175 dollars dans la colonne des valeurs. Elles comprennent 37 lignes d’options de vente et 14 d’options d’achat. Pour ces options, le formulaire retient la valeur des titres sous-jacents. Ce total brut ne mesure donc pas le risque financier encouru. <a href="#source-S07">S07</a> <a href="#source-S08">S08</a> <a href="#source-S01">S01</a> <a href="#source-S02">S02</a></p><p>Pour Nvidia (67066G104), hors options, Cantor déclare 45 825 actions sous le n° 3 et 954 507 sous le n° 4. Sur 1 000 332 actions, 95,42 % renvoient ainsi au n° 4. Cette proportion décrit la répartition des titres entre les lignes du formulaire. Les 99,17 % avancés par Cantor concernent l’usage des positions pour couvrir des contrats. Le formulaire ne relie aucune des deux lignes à un contrat précis. <a href="#source-S39">S39</a> <a href="#source-S01">S01</a> <a href="#source-S02">S02</a></p><p>Pour les dépôts de juin et septembre 2026, nous avons vérifié la numérotation sur les deux récapitulatifs et le détail des 221 lignes dans le tableau de septembre. Le même rapprochement dans l’archive de la SEC donne les mêmes résultats. L’historique consulté le 20 décembre ne montre aucun rectificatif pour la période close le 30 septembre 2026. <a href="#source-S45">S45</a> <a href="#source-S09">S09</a> <a href="#source-S03">S03</a></p></details>

<details class="filing-method"><summary>Les deux options Nvidia et le classement de Cantor</summary><p>Lorsque nous classons les dépôts initiaux du 30 juin 2025 par nombre d’actions visées par des options de vente sous le CUSIP de l’action Nvidia, Cantor arrive en tête. En classant les mêmes déclarations par valeur reportée, Cantor est 96e. Ce test montre la sensibilité du classement aux données saisies et aux unités employées. <a href="#source-S23">S23</a> <a href="#source-S14">S14</a></p><p>Dans le fichier du 30 juin 2025, les lignes 312 et 313 donnent les égalités 299 900 × 157,99 = 47 381 201 et 3 048 200 × 157,99 = 481 585 118. Remettre ces chiffres dans l’autre sens augmenterait de 525,6 millions de dollars la valeur totale des actions visées. Les 546 lignes totalisent 5 645 155 146 dollars. Au 20 décembre 2026, l’historique de la SEC ne fait apparaître aucun rectificatif pour cette période chez Cantor. <a href="#source-S05">S05</a> <a href="#source-S16">S16</a> <a href="#source-S13">S13</a> <a href="#source-S45">S45</a></p><p><strong>Archive trimestrielle.</strong> Dans l’archive SEC des dépôts reçus de juin à août 2025, nous avons retenu les formulaires 13F-HR pour la période close le 30 juin, soit 3 040 893 lignes hors rectificatifs. Pour Cantor, nous avons comparé nom, CUSIP, type d’option, quantité et valeur avec le fichier d’origine, doublons compris. Le classement additionne par dépôt les lignes Put en unités SH sous 67066G104. Avec le code option 67066G954 en plus, Cantor se classe premier par quantité et 114e par valeur sur 189 dépôts. <a href="#source-S05">S05</a> <a href="#source-S23">S23</a> <a href="#source-S14">S14</a></p><p>Sur le seul code de l’action, Cantor arrive premier par la quantité et 96e par la valeur parmi 160 dépôts. Sur 534 lignes, 301 impliquent un prix cent fois supérieur au cours. Elles proviennent de deux dépôts. L’hétérogénéité des unités interdit de déduire une part de marché de ce classement. <a href="#source-S23">S23</a> <a href="#source-S14">S14</a></p></details>

<details class="filing-method"><summary>Les rectificatifs et leurs pièges</summary><p>En septembre 2025, les 396 lignes totalisent 11 373 749 948 dollars contre 7 138 623 457 en première page. Le 1er décembre, Cantor révise plusieurs lignes. À elle seule, l’option de vente sur BitMine baisse de près de 932 millions de dollars en valeur déclarée. Le récapitulatif, lui, monte à 10 283 348 722 dollars. L’écart tombe à trois dollars. Le 17 février 2026, le second rectificatif présente encore une différence de 39 997 dollars. <a href="#source-S46">S46</a> <a href="#source-S47">S47</a> <a href="#source-S48">S48</a> <a href="#source-S49">S49</a> <a href="#source-S37">S37</a> <a href="#source-S50">S50</a></p><p>En août 2026, un rectificatif coché comme un ajout reprend les 333 lignes de juin et y ajoute GCM Grosvenor. Pour Cantor Fitzgerald L. P., code 67066G104 hors options, The 13F, FilingExplorer, BLARKAD et 13Fholding retiennent 1 810 531 actions. Les extraits indexés de Value Investor et de Fintel mentionnent 3 621 062 actions. Fintel associe ce chiffre au 14 août et le chiffre simple au 19 août. Distill Markets donne une valeur arrondie compatible avec le double, 724,54 millions de dollars contre 362 269 148 dollars déclarés. Ces rapprochements renseignent sur les chiffres diffusés. Le code des sites et les dates auxquelles les lecteurs ont pu voir chaque version restent inconnus. <a href="#source-S06">S06</a> <a href="#source-S51">S51</a> <a href="#source-S52">S52</a> <a href="#source-S20">S20</a> <a href="#source-S53">S53</a> <a href="#source-S54">S54</a> <a href="#source-S55">S55</a> <a href="#source-S08">S08</a> <a href="#source-S17">S17</a> <a href="#source-S09">S09</a> <a href="#source-S18">S18</a> <a href="#source-S21">S21</a> <a href="#source-S22">S22</a></p><p>En 2013, la SEC indiquait avoir clos onze des douze recommandations de l’audit de 2010. En 2018, Anne Anderson et Paul Brockman ont documenté des erreurs dans les déclarations de groupes bancaires, y compris dans des rectificatifs. <a href="#source-S42">S42</a> <a href="#source-S56">S56</a> <a href="#source-S57">S57</a></p></details>

<details class="filing-method"><summary>Les contrôles sur 8 039 déclarations et la comparaison entre gérants</summary><p><strong>Filtre d’inversion.</strong> Sur les lignes SH à quantité et valeur positives, nous regroupons par dépôt et par CUSIP en majuscules les positions hors options. Le quotient des sommes en dollars et en actions, arrondi au cent le plus proche, fournit un prix par dépôt. Nous retenons les codes présents dans au moins 50 dépôts pour lesquels une majorité absolue s’accorde sur un prix d’au moins 10 dollars. Pour ces 4 437 codes, options comprises cette fois, nous multiplions le montant déclaré, s’il atteint 1 000 dollars, par ce prix. Une différence de 0,50 au plus avec la quantité inscrite déclenche l’alerte. Ces seuils de recherche limitent les cas examinés. Les 87 résultats ne donnent donc aucune mesure de la fréquence générale des erreurs. <a href="#source-S23">S23</a></p><p>Parmi les 8 039 déclarations initiales du trimestre étudié, quatre concentrent ces 87 alertes. Laurel en compte 83. Les 46 lignes qui figurent encore au rectificatif y sont toutes inversées. Les autres alertes concernent Disney chez Hutchinson, les deux options Nvidia chez Cantor et une option chez Discovery. Hutchinson a corrigé le montant et la quantité, tout en laissant la quantité initiale dans une colonne de droits de vote. Une inversion automatique serait risquée. Pour une option MicroStrategy de Cantor, elle donne 113,15 dollars contre 404,23 sur les actions. <a href="#source-S24">S24</a> <a href="#source-S25">S25</a> <a href="#source-S58">S58</a> <a href="#source-S59">S59</a> <a href="#source-S05">S05</a> <a href="#source-S60">S60</a></p><p><strong>Comparaison des cinq gérants.</strong> Nous avons rapproché les codes, types d’option, quantités et valeurs des 24 tableaux XML de Cantor avec les archives de la SEC couvrant les dépôts de janvier 2022 à novembre 2026. Les anciens formulaires utilisaient le millier de dollars. La comparaison porte uniquement sur les quatorze fins de trimestre de juin 2023 à septembre 2026. Nous retenons le 13F-HR initial de chaque période de dépôt. Les identifiants SEC de Cantor, Goldman Sachs, JPMorgan, Morgan Stanley et Citadel Advisors sont respectivement 1024896, 886982, 19617, 895421 et 1423053. <a href="#source-S23">S23</a> <a href="#source-S45">S45</a> <a href="#source-S08">S08</a></p><p>Sur les sept trimestres précédant le départ de Howard Lutnick et les sept suivants, les alertes passent chez Cantor de 14 sur 1 359 lignes à 4 sur 1 931. Les quatre autres gérants cumulent 12 alertes sur 1 041 633 lignes. Hors options, 9 sur 2 905 chez Cantor, toutes le même trimestre, et 10 sur 945 014 ailleurs. <a href="#source-S23">S23</a></p><p>Nous recalculons le prix majoritaire à chaque trimestre selon les mêmes critères que pour le filtre d’inversion. Pour chaque ligne retenue, nous comparons le montant divisé par la quantité à ce prix. Nous comptons les lignes disponibles dans l’archive, y compris le tableau initial partiel de JPMorgan pour mars 2026, rectifié le jour même. Chez Goldman Sachs, le récapitulatif de mars 2024 annonce 12 337 lignes. Nous en comptons 12 210 dans le tableau joint et retrouvons le montant total annoncé. En retirant les deux trimestres concernés aux cinq gérants, le nombre d’alertes reste inchangé. Le test peut repérer des différences de convention aussi bien que des erreurs. Il couvre une partie des titres de chaque déclaration et laisse les autres hors champ. <a href="#source-S23">S23</a> <a href="#source-S61">S61</a> <a href="#source-S62">S62</a> <a href="#source-S63">S63</a></p><p>Sur quatorze trimestres, notre test signale quatre déclarations initiales chez Cantor, surtout au second semestre 2023, avant le départ de Howard Lutnick. Il en signale cinq sur cinquante-six chez JPMorgan, Goldman Sachs, Morgan Stanley et Citadel réunis. Un écart de prix implicite peut aussi tenir aux unités déclarées. <a href="#source-S23">S23</a> <a href="#source-S64">S64</a></p>

<figure class="infographic" id="figure-02" style="width:100%;max-width:436px;margin:2.1rem auto 2.45rem;padding-bottom:.35rem">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 294" style="display:block;width:100%;height:auto" role="img" aria-labelledby="sec-fr-3-title sec-fr-3-desc">
<title id="sec-fr-3-title">Les alertes se concentrent sur quelques dépôts</title>
<desc id="sec-fr-3-desc">Cantor concentre 18 alertes sur quatre déclarations. Les quatre autres gérants en cumulent 12 sur cinq déclarations.</desc>
<rect x="1" y="1" width="398" height="292" rx="14" fill="var(--color-surface)" stroke="var(--color-line-strong)"/>
<g font-family="var(--font-read,system-ui,sans-serif)" font-weight="400" stroke-linecap="round" stroke-linejoin="round">
<text x="16" y="26" text-anchor="start" font-size="15.8" fill="var(--color-bright)">Les alertes se concentrent sur quelques dépôts</text>
<text x="16" y="48" text-anchor="start" font-size="13.2" fill="var(--color-muted)">Lignes signalées par trimestre · juin 2023 à sept. 2026</text>
<path d="M16 60H384" stroke="var(--color-line-strong)" stroke-width="1" fill="none"/>
<text x="115.8" y="81" text-anchor="middle" font-size="13.4" fill="var(--color-muted)">2023</text>
<text x="188.60000000000002" y="81" text-anchor="middle" font-size="13.4" fill="var(--color-muted)">2024</text>
<text x="271.8" y="81" text-anchor="middle" font-size="13.4" fill="var(--color-muted)">2025</text>
<text x="344.6" y="81" text-anchor="middle" font-size="13.4" fill="var(--color-muted)">2026</text>
<text x="95" y="103" text-anchor="middle" font-size="13.2" fill="var(--color-muted)">2</text>
<text x="115.8" y="103" text-anchor="middle" font-size="13.2" fill="var(--color-muted)">3</text>
<text x="136.6" y="103" text-anchor="middle" font-size="13.2" fill="var(--color-muted)">4</text>
<text x="157.4" y="103" text-anchor="middle" font-size="13.2" fill="var(--color-muted)">1</text>
<text x="178.2" y="103" text-anchor="middle" font-size="13.2" fill="var(--color-muted)">2</text>
<text x="199" y="103" text-anchor="middle" font-size="13.2" fill="var(--color-muted)">3</text>
<text x="219.8" y="103" text-anchor="middle" font-size="13.2" fill="var(--color-muted)">4</text>
<text x="240.6" y="103" text-anchor="middle" font-size="13.2" fill="var(--color-muted)">1</text>
<text x="261.4" y="103" text-anchor="middle" font-size="13.2" fill="var(--color-muted)">2</text>
<text x="282.20000000000005" y="103" text-anchor="middle" font-size="13.2" fill="var(--color-muted)">3</text>
<text x="303" y="103" text-anchor="middle" font-size="13.2" fill="var(--color-muted)">4</text>
<text x="323.8" y="103" text-anchor="middle" font-size="13.2" fill="var(--color-muted)">1</text>
<text x="344.6" y="103" text-anchor="middle" font-size="13.2" fill="var(--color-muted)">2</text>
<text x="365.40000000000003" y="103" text-anchor="middle" font-size="13.2" fill="var(--color-muted)">3</text>
<path d="M147 70V252" stroke="var(--color-line-strong)" stroke-width="1" fill="none"/>
<path d="M230.20000000000002 70V252" stroke="var(--color-signal)" stroke-width="1" fill="none" stroke-dasharray="3 4"/>
<path d="M313.4 70V252" stroke="var(--color-line-strong)" stroke-width="1" fill="none"/>
<text x="13" y="129" text-anchor="start" font-size="13.1" fill="var(--color-bright)">Cantor</text>
<circle cx="95" cy="124" r="1.3" fill="var(--color-muted)"/>
<circle cx="115.8" cy="124" r="9.1" fill="var(--color-accent)"/>
<text x="115.8" y="128.6" text-anchor="middle" font-size="13.2" fill="var(--color-surface)">5</text>
<circle cx="136.6" cy="124" r="9.1" fill="var(--color-accent)"/>
<text x="136.6" y="128.6" text-anchor="middle" font-size="13.2" fill="var(--color-surface)">9</text>
<circle cx="157.4" cy="124" r="1.3" fill="var(--color-muted)"/>
<circle cx="178.2" cy="124" r="1.3" fill="var(--color-muted)"/>
<circle cx="199" cy="124" r="1.3" fill="var(--color-muted)"/>
<circle cx="219.8" cy="124" r="1.3" fill="var(--color-muted)"/>
<circle cx="240.6" cy="124" r="1.3" fill="var(--color-muted)"/>
<circle cx="261.4" cy="124" r="9.1" fill="var(--color-accent)"/>
<text x="261.4" y="128.6" text-anchor="middle" font-size="13.2" fill="var(--color-surface)">3</text>
<circle cx="282.20000000000005" cy="124" r="9.1" fill="var(--color-accent)"/>
<text x="282.20000000000005" y="128.6" text-anchor="middle" font-size="13.2" fill="var(--color-surface)">1</text>
<circle cx="303" cy="124" r="1.3" fill="var(--color-muted)"/>
<circle cx="323.8" cy="124" r="1.3" fill="var(--color-muted)"/>
<circle cx="344.6" cy="124" r="1.3" fill="var(--color-muted)"/>
<circle cx="365.40000000000003" cy="124" r="1.3" fill="var(--color-muted)"/>
<text x="13" y="157" text-anchor="start" font-size="13.1" fill="var(--color-bright)">JPMorgan</text>
<circle cx="95" cy="152" r="1.3" fill="var(--color-muted)"/>
<circle cx="115.8" cy="152" r="1.3" fill="var(--color-muted)"/>
<circle cx="136.6" cy="152" r="1.3" fill="var(--color-muted)"/>
<circle cx="157.4" cy="152" r="1.3" fill="var(--color-muted)"/>
<circle cx="178.2" cy="152" r="1.3" fill="var(--color-muted)"/>
<circle cx="199" cy="152" r="1.3" fill="var(--color-muted)"/>
<circle cx="219.8" cy="152" r="1.3" fill="var(--color-muted)"/>
<circle cx="240.6" cy="152" r="1.3" fill="var(--color-muted)"/>
<circle cx="261.4" cy="152" r="1.3" fill="var(--color-muted)"/>
<circle cx="282.20000000000005" cy="152" r="1.3" fill="var(--color-muted)"/>
<circle cx="303" cy="152" r="9.1" fill="var(--color-topic-blue)"/>
<text x="303" y="156.6" text-anchor="middle" font-size="13.2" fill="var(--color-surface)">8</text>
<circle cx="323.8" cy="152" r="1.3" fill="var(--color-muted)"/>
<circle cx="344.6" cy="152" r="9.1" fill="var(--color-topic-blue)"/>
<text x="344.6" y="156.6" text-anchor="middle" font-size="13.2" fill="var(--color-surface)">1</text>
<circle cx="365.40000000000003" cy="152" r="1.3" fill="var(--color-muted)"/>
<text x="13" y="185" text-anchor="start" font-size="13.1" fill="var(--color-bright)">Goldman</text>
<circle cx="95" cy="180" r="1.3" fill="var(--color-muted)"/>
<circle cx="115.8" cy="180" r="9.1" fill="var(--color-topic-blue)"/>
<text x="115.8" y="184.6" text-anchor="middle" font-size="13.2" fill="var(--color-surface)">1</text>
<circle cx="136.6" cy="180" r="9.1" fill="var(--color-topic-blue)"/>
<text x="136.6" y="184.6" text-anchor="middle" font-size="13.2" fill="var(--color-surface)">1</text>
<circle cx="157.4" cy="180" r="1.3" fill="var(--color-muted)"/>
<circle cx="178.2" cy="180" r="1.3" fill="var(--color-muted)"/>
<circle cx="199" cy="180" r="1.3" fill="var(--color-muted)"/>
<circle cx="219.8" cy="180" r="1.3" fill="var(--color-muted)"/>
<circle cx="240.6" cy="180" r="1.3" fill="var(--color-muted)"/>
<circle cx="261.4" cy="180" r="1.3" fill="var(--color-muted)"/>
<circle cx="282.20000000000005" cy="180" r="1.3" fill="var(--color-muted)"/>
<circle cx="303" cy="180" r="1.3" fill="var(--color-muted)"/>
<circle cx="323.8" cy="180" r="1.3" fill="var(--color-muted)"/>
<circle cx="344.6" cy="180" r="1.3" fill="var(--color-muted)"/>
<circle cx="365.40000000000003" cy="180" r="1.3" fill="var(--color-muted)"/>
<text x="13" y="213" text-anchor="start" font-size="13.1" fill="var(--color-bright)">Citadel</text>
<circle cx="95" cy="208" r="1.3" fill="var(--color-muted)"/>
<circle cx="115.8" cy="208" r="1.3" fill="var(--color-muted)"/>
<circle cx="136.6" cy="208" r="1.3" fill="var(--color-muted)"/>
<circle cx="157.4" cy="208" r="1.3" fill="var(--color-muted)"/>
<circle cx="178.2" cy="208" r="1.3" fill="var(--color-muted)"/>
<circle cx="199" cy="208" r="1.3" fill="var(--color-muted)"/>
<circle cx="219.8" cy="208" r="9.1" fill="var(--color-topic-blue)"/>
<text x="219.8" y="212.6" text-anchor="middle" font-size="13.2" fill="var(--color-surface)">1</text>
<circle cx="240.6" cy="208" r="1.3" fill="var(--color-muted)"/>
<circle cx="261.4" cy="208" r="1.3" fill="var(--color-muted)"/>
<circle cx="282.20000000000005" cy="208" r="1.3" fill="var(--color-muted)"/>
<circle cx="303" cy="208" r="1.3" fill="var(--color-muted)"/>
<circle cx="323.8" cy="208" r="1.3" fill="var(--color-muted)"/>
<circle cx="344.6" cy="208" r="1.3" fill="var(--color-muted)"/>
<circle cx="365.40000000000003" cy="208" r="1.3" fill="var(--color-muted)"/>
<text x="13" y="241" text-anchor="start" font-size="13.1" fill="var(--color-bright)">Morgan St.</text>
<circle cx="95" cy="236" r="1.3" fill="var(--color-muted)"/>
<circle cx="115.8" cy="236" r="1.3" fill="var(--color-muted)"/>
<circle cx="136.6" cy="236" r="1.3" fill="var(--color-muted)"/>
<circle cx="157.4" cy="236" r="1.3" fill="var(--color-muted)"/>
<circle cx="178.2" cy="236" r="1.3" fill="var(--color-muted)"/>
<circle cx="199" cy="236" r="1.3" fill="var(--color-muted)"/>
<circle cx="219.8" cy="236" r="1.3" fill="var(--color-muted)"/>
<circle cx="240.6" cy="236" r="1.3" fill="var(--color-muted)"/>
<circle cx="261.4" cy="236" r="1.3" fill="var(--color-muted)"/>
<circle cx="282.20000000000005" cy="236" r="1.3" fill="var(--color-muted)"/>
<circle cx="303" cy="236" r="1.3" fill="var(--color-muted)"/>
<circle cx="323.8" cy="236" r="1.3" fill="var(--color-muted)"/>
<circle cx="344.6" cy="236" r="1.3" fill="var(--color-muted)"/>
<circle cx="365.40000000000003" cy="236" r="1.3" fill="var(--color-muted)"/>
<path d="M16 254H384" stroke="var(--color-line-strong)" stroke-width="1" fill="none"/>
<circle cx="21" cy="273" r="1.5" fill="var(--color-muted)"/>
<text x="31" y="278" text-anchor="start" font-size="13.2" fill="var(--color-muted)">aucune alerte</text>
<path d="M151 266v14" stroke="var(--color-signal)" stroke-width="1" fill="none" stroke-dasharray="3 3"/>
<text x="161" y="278" text-anchor="start" font-size="13.2" fill="var(--color-signal)">départ de Lutnick · fév. 2025</text>
</g>
</svg>
<figcaption style="font-size:.875rem;line-height:1.55">Numéro du trimestre en haut. Un écart d’un facteur dix dans un sens ou dans l’autre déclenche une alerte. Déclarations initiales uniquement. <a href="#source-S23">S23</a> · <a href="#source-S64">S64</a></figcaption>
</figure>

</details>

<details class="filing-method"><summary>Reproduire le portefeuille de Laurel</summary><p>Pour reproduire le tri chez Laurel, rapprocher les deux tableaux par CUSIP, garder les codes communs et classer chaque version par montant décroissant. Les dix premiers d’août restent les mêmes en conservant les 698 lignes d’origine. Si on applique la même inversion aux 510 lignes disparues, chacune tombe sous les deux seuils qui autorisent l’omission de petites positions, moins de 10 000 titres et moins de 200 000 dollars. Cette piste explique comment le périmètre a pu changer. Laurel en dit peu sur sa méthode. <a href="#source-S24">S24</a> <a href="#source-S25">S25</a> <a href="#source-S26">S26</a> <a href="#source-S07">S07</a></p><p>Dans les deux fichiers, les valeurs et quantités sont inversées pour chacun des 188 titres communs. Le tri d’août donne la préférence aux gros lots. Celui de novembre fait entrer Microsoft, Apple, Nvidia, Berkshire, JPMorgan et Alphabet. La simulation mesure un changement de sélection et laisse de côté la performance boursière. <a href="#source-S24">S24</a> <a href="#source-S25">S25</a></p></details>

<details class="filing-method"><summary>Les deux calculs du milliard</summary><p>Au 31 décembre 2024, Cantor Fitzgerald, L.P. déclare 3 568 118 actions pour 479 162 566 dollars. CF Secured en déclare 3 517 591. La valeur des titres sur lesquels portent les options de vente et d’achat de Cantor Fitzgerald &amp; Co. atteint respectivement 772 167 500 et 61 370 530 dollars. La somme brute s’élève à 1 312 700 596 dollars. À 139,40 dollars le 18 février, les seules actions de décembre auraient valu 497 395 649,20 dollars. <a href="#source-S32">S32</a> <a href="#source-S65">S65</a> <a href="#source-S66">S66</a></p><p>La note 2 de la lettre renvoie à CBS. Dans la version consultée le 16 décembre, le média avance 1,2 milliard de dollars au moment de la nomination. Ce chiffre circulait dans la presse dès janvier 2025, avant la publication du relevé de décembre. Au 30 septembre 2024, les actions valent 433 344 675 dollars et les cinq lignes additionnées 1 192 150 371 dollars. Les deux rapprochements se font à l’arrondi de la centaine de millions. <a href="#source-S04">S04</a> <a href="#source-S67">S67</a> <a href="#source-S68">S68</a> <a href="#source-S69">S69</a> <a href="#source-S45">S45</a></p><p><strong>Périmètre de Cantor.</strong> La page de garde de décembre 2024 signale deux gérants qui déposent séparément. Nous avons vérifié leurs lignes Nvidia. Cantor Fitzgerald Investment Advisors déclare 23 078 actions et Smith Group Asset Management 66 910. Même en ajoutant intégralement leurs montants aux 479 millions, on arriverait à 491 247 055 dollars. Cette vérification de l’ordre de grandeur laisse ouverte la question des éventuels recoupements entre mandats. Nos comparaisons portent sur le seul déclarant Cantor Fitzgerald, L.P. <a href="#source-S65">S65</a> <a href="#source-S70">S70</a> <a href="#source-S71">S71</a> <a href="#source-S32">S32</a></p></details>

<details class="filing-method"><summary>À quelle date Howard Lutnick a-t-il cédé sa participation ?</summary><p>La lettre situe la cession en février 2025. Howard Lutnick quitte la direction le 18 février et prête serment le 21. Dans sa déclaration signée, l’accord de vente de sa participation date du 16 mai et la cession effective du 6 octobre. Selon le conseiller juridique de la Maison-Blanche, le prix est fixe et les gains et pertes reviennent aux acquéreurs dès la signature. La dérogation du 8 juillet autorise certaines décisions générales et maintient son retrait des dossiers particuliers où Cantor est partie ou représente une partie. <a href="#source-S04">S04</a> <a href="#source-S64">S64</a> <a href="#source-S72">S72</a> <a href="#source-S73">S73</a> <a href="#source-S74">S74</a></p></details>

## Sources

<ol class="sources-list" role="list">
<li id="source-S01">
<span class="source-meta">S01 · Cantor Fitzgerald · SEC · Publication : 2026-11-16 · Consulté le : 2026-12-17</span>
<a href="https://www.sec.gov/Archives/edgar/data/1024896/000092963826004323/xslForm13F_X02/primary_doc.xml" target="_blank" rel="noopener noreferrer">Les trois gestionnaires du récapitulatif de septembre 2026</a>
<details><summary>Passages et périmètre</summary><p>Dépôt 0000929638-26-004323, liste des autres gestionnaires. Cantor Fitzgerald &amp; Co. porte le n° 1, Cantor Fitzgerald Europe le n° 2 et CF Secured le n° 3.</p></details>
</li>
<li id="source-S02">
<span class="source-meta">S02 · Cantor Fitzgerald · SEC · Publication : 2026-11-16 · Consulté le : 2026-12-17</span>
<a href="https://www.sec.gov/Archives/edgar/data/1024896/000092963826004323/xslForm13F_X02/infotable.xml" target="_blank" rel="noopener noreferrer">Le tableau des 1 012 lignes au 30 septembre 2026</a>
<details><summary>Passages et périmètre</summary><p>Colonnes 4, 5 et 7. Le numéro 4 figure sur 221 lignes, dont une ligne d’actions Nvidia et deux lignes d’options Nvidia. Le total d’actions exclut toutes les options.</p></details>
</li>
<li id="source-S03">
<span class="source-meta">S03 · SEC · Publication non précisée · Consulté le : 2026-12-20</span>
<a href="https://www.sec.gov/files/datastandardsinnovation/data/form-13f-data-sets/01sep2026-30nov2026_form13f.zip" target="_blank" rel="noopener noreferrer">Archive 13F de septembre à novembre 2026 (ZIP)</a>
<details><summary>Passages et périmètre</summary><p>Dépôt 0000929638-26-004323. Dans OTHERMANAGER2.tsv, les numéros sont 1, 2 et 3. Dans INFOTABLE.tsv, 221 des 1 012 lignes de ce dépôt portent le numéro 4. Le récapitulatif et le tableau ont été rapprochés par le numéro de dépôt.</p></details>
</li>
<li id="source-S04">
<span class="source-meta">S04 · Chambre des représentants · U.S. House · Publication : 2026-11-17 · Consulté le : 2026-12-16</span>
<a href="https://democrats-foreignaffairs.house.gov/wp-content/uploads/2026/11/2026-11-17-raskin-meeks-kamlager-dove-to-lutnick-cantor-fitzgerald-re-nvidia.pdf" target="_blank" rel="noopener noreferrer">La lettre de Jamie Raskin, Gregory Meeks et Sydney Kamlager-Dove à Brandon Lutnick</a>
<details><summary>Passages et périmètre</summary><p>Pages 1 et 2, accusation, valeur attribuée aux actions, pertes évoquées et notes 2 et 6. Pages 3 et 4, demandes sur Megaspeed, les transactions Nvidia et les financements en Asie. Date limite fixée au 1er décembre. La lettre expose les soupçons des signataires.</p></details>
</li>
<li id="source-S05">
<span class="source-meta">S05 · Cantor Fitzgerald · SEC · Publication : 2025-08-14 · Consulté le : 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/1024896/000092963825003031/xslForm13F_X02/informationtable.xml" target="_blank" rel="noopener noreferrer">Les quatre lignes sous le code Nvidia chez Cantor</a>
<details><summary>Passages et périmètre</summary><p>Tableau du dépôt 0000929638-25-003031. Rechercher 67066G104, puis 594972408. La numérotation des lignes suit le fichier XML à partir de 1.</p></details>
</li>
<li id="source-S06">
<span class="source-meta">S06 · ElixStocks · Publication non précisée · Consulté le : 2026-12-17</span>
<a href="https://elixstocks.com/blog/cantor-fitzgerald-l-p-q2-2026" target="_blank" rel="noopener noreferrer">Le portefeuille de juin 2026 chez ElixStocks</a>
<details><summary>Passages et périmètre</summary><p>Version indexée du rapport complet. Sixième ligne, 3 621 062 actions et 724,5 millions de dollars. Total affiché de 18,53 milliards. Accès direct indisponible lors du second contrôle.</p></details>
</li>
<li id="source-S07">
<span class="source-meta">S07 · SEC · Publication non précisée · Consulté le : 2026-12-16</span>
<a href="https://www.sec.gov/about/forms/form13f.pdf" target="_blank" rel="noopener noreferrer">Mode d’emploi du formulaire 13F</a>
<details><summary>Passages et périmètre</summary><p>Instructions générales sur les délais, puis instructions spéciales 8 à 10, pages 6 et 7. Valeur à la clôture, arrondi au dollar et traitement du sous-jacent des options.</p></details>
</li>
<li id="source-S08">
<span class="source-meta">S08 · SEC · Publication non précisée · Consulté le : 2026-12-17</span>
<a href="https://www.sec.gov/rules-regulations/staff-guidance/frequently-asked-questions-about-form-13f" target="_blank" rel="noopener noreferrer">Les gestionnaires, les options et les rectificatifs</a>
<details><summary>Passages et périmètre</summary><p>Options vendues exclues du tableau. Pour ajouter des positions oubliées, la SEC demande de déclarer les seules lignes supplémentaires. Question 48. La colonne 7 renvoie au numéro attribué dans le récapitulatif du même dépôt.</p></details>
</li>
<li id="source-S09">
<span class="source-meta">S09 · Cantor Fitzgerald · SEC · Publication : 2026-08-19 · Consulté le : 2026-12-17</span>
<a href="https://www.sec.gov/Archives/edgar/data/1024896/000092963826003170/xslForm13F_X02/primary_doc.xml" target="_blank" rel="noopener noreferrer">Les gestionnaires et la case cochée dans le rectificatif de juin</a>
<details><summary>Passages et périmètre</summary><p>Premier rectificatif du trimestre. La page de garde indique un ajout de positions. Dans le récapitulatif, Cantor Fitzgerald Europe porte le n° 3 et CF Secured le n° 4.</p></details>
</li>
<li id="source-S10">
<span class="source-meta">S10 · FilingExplorer · Publication non précisée · Consulté le : 2026-12-16</span>
<a href="https://www.filingexplorer.com/form13f-holding/67066G104/0001024896?period_of_report=2025-06-30" target="_blank" rel="noopener noreferrer">L’évolution trimestrielle attribuée à Nvidia</a>
<details><summary>Passages et périmètre</summary><p>Affichage relevé le 16 décembre, avant les alertes annoncées par FilingExplorer. Le site a confirmé par écrit à l0g son regroupement des actions par CUSIP, hors options.</p></details>
</li>
<li id="source-S11">
<span class="source-meta">S11 · The 13F · Publication non précisée · Consulté le : 2026-12-16</span>
<a href="https://the13f.com/filings/0001024896/2025-06-30/" target="_blank" rel="noopener noreferrer">Cantor chez The 13F, positions et options</a>
<details><summary>Passages et périmètre</summary><p>Lignes NVDA dans les tableaux de titres et d’options. Relevé de la page publique à la date de consultation. Réponse écrite de Tom Pickel, fondateur de The 13F, à l0g le 17 décembre 2026. Citation traduite de l’anglais. Le lien mène à la page publique. Identification par CUSIP et nom de la ligne principale dans l’API.</p></details>
</li>
<li id="source-S12">
<span class="source-meta">S12 · Cantor Fitzgerald · SEC · Publication : 2025-05-15 · Consulté le : 2026-12-18</span>
<a href="https://www.sec.gov/Archives/edgar/data/1024896/000092963825001913/xslForm13F_X02/informationtable.xml" target="_blank" rel="noopener noreferrer">Les trois lignes Nvidia à fin mars 2025</a>
<details><summary>Passages et périmètre</summary><p>Code 67066G104, hors options. Le total de 3 977 613 actions est la somme de 3 931 359, 7 700 et 38 554.</p></details>
</li>
<li id="source-S13">
<span class="source-meta">S13 · Citigroup Global Markets Holdings · SEC · Publication : 2025-07-01 · Consulté le : 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/831001/000191870425010535/form424b2.htm" target="_blank" rel="noopener noreferrer">Le cours de clôture de Nvidia au 30 juin 2025</a>
<details><summary>Passages et périmètre</summary><p>Le supplément de prospectus 424B2 indique 157,99 dollars dans l’historique de Nvidia et cite Bloomberg pour les cours. Il sert de contrôle indépendant du dépôt Cantor.</p></details>
</li>
<li id="source-S14">
<span class="source-meta">S14 · SEC · Publication non précisée · Consulté le : 2026-12-16</span>
<a href="https://www.sec.gov/files/investment/13flist2025q2.pdf" target="_blank" rel="noopener noreferrer">Liste officielle des titres du deuxième trimestre 2025</a>
<details><summary>Passages et périmètre</summary><p>Rechercher les racines 67066G, 88160R et M82363. Le code de l’action Nvidia et le code réservé aux options de vente sont distingués dans le test de sensibilité.</p></details>
</li>
<li id="source-S15">
<span class="source-meta">S15 · FilingExplorer · Publication non précisée · Consulté le : 2026-12-18</span>
<a href="https://www.filingexplorer.com/investment-managers/methodology#as-filed" target="_blank" rel="noopener noreferrer">Les alertes sur les déclarations 13F</a>
<details><summary>Passages et périmètre</summary><p>Section sur les chiffres tels que déposés. FilingExplorer a précisé par écrit à l0g le périmètre des alertes annoncées à partir du 17 décembre 2026 et le traitement des variations, de l’API du dépôt et des exports. Le lien mène à la méthode publique.</p></details>
</li>
<li id="source-S16">
<span class="source-meta">S16 · Cantor Fitzgerald · SEC · Publication : 2025-08-14 · Consulté le : 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/1024896/000092963825003031/xslForm13F_X02/primary_doc.xml" target="_blank" rel="noopener noreferrer">La page récapitulative de Cantor</a>
<details><summary>Passages et périmètre</summary><p>Rapport combiné. Le numéro 4 désigne CF Secured et le 3 Cantor Fitzgerald Europe. Le total de couverture concerne les titres déclarés dans ce tableau.</p></details>
</li>
<li id="source-S17">
<span class="source-meta">S17 · Cantor Fitzgerald · SEC · Publication : 2026-08-14 · Consulté le : 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/1024896/000092963826003053/xslForm13F_X02/informationtable.xml" target="_blank" rel="noopener noreferrer">Le premier tableau de Cantor au 30 juin 2026</a>
<details><summary>Passages et périmètre</summary><p>Les 333 entrées initiales, dont deux positions en actions ordinaires Nvidia.</p></details>
</li>
<li id="source-S18">
<span class="source-meta">S18 · Cantor Fitzgerald · SEC · Publication : 2026-08-19 · Consulté le : 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/1024896/000092963826003170/xslForm13F_X02/informationtable.xml" target="_blank" rel="noopener noreferrer">Les 334 entrées du rectificatif</a>
<details><summary>Passages et périmètre</summary><p>Comparaison de tous les champs renseignés de chaque ligne, doublons conservés. Une ligne supplémentaire sous le code 36831E108.</p></details>
</li>
<li id="source-S19">
<span class="source-meta">S19 · Cantor Fitzgerald · SEC · Publication : 2026-05-15 · Consulté le : 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/1024896/000092963826001888/xslForm13F_X02/informationtable.xml" target="_blank" rel="noopener noreferrer">Les actions Nvidia au 31 mars 2026</a>
<details><summary>Passages et périmètre</summary><p>Code 67066G104, hors options. Base de comparaison avec le 30 septembre 2025.</p></details>
</li>
<li id="source-S20">
<span class="source-meta">S20 · GuruTrack · Publication non précisée · Consulté le : 2026-12-17</span>
<a href="https://gurutrack.ai/en/filer/cantor-fitzgerald-1024896" target="_blank" rel="noopener noreferrer">Deux versions du tableau de juin</a>
<details><summary>Passages et périmètre</summary><p>Extrait indexé puis page consultée directement pour la même période. Date et motif du changement inconnus.</p></details>
</li>
<li id="source-S21">
<span class="source-meta">S21 · The 13F · Publication non précisée · Consulté le : 2026-12-16</span>
<a href="https://the13f.com/filings/0001024896/2026-06-30/" target="_blank" rel="noopener noreferrer">La position de juin 2026 chez The 13F</a>
<details><summary>Passages et périmètre</summary><p>Quantité d’actions NVDA affichée le jour de la consultation, hors options. Réponse écrite de Tom Pickel, fondateur de The 13F, à l0g le 17 décembre 2026. Le lien mène à la page publique. Traitement automatique des rectificatifs et limites de l’historique.</p></details>
</li>
<li id="source-S22">
<span class="source-meta">S22 · FilingExplorer · Publication non précisée · Consulté le : 2026-12-16</span>
<a href="https://www.filingexplorer.com/form13f-holding/67066G104/0001024896?period_of_report=2026-06-30" target="_blank" rel="noopener noreferrer">La position Nvidia de juin 2026 chez FilingExplorer</a>
<details><summary>Passages et périmètre</summary><p>La fiche affiche 1 810 531 actions. Dans sa réponse à l0g, FilingExplorer confirme que son système a remplacé le premier tableau par le rectificatif.</p></details>
</li>
<li id="source-S23">
<span class="source-meta">S23 · SEC · Publication non précisée · Consulté le : 2026-12-16</span>
<a href="https://www.sec.gov/data-research/sec-markets-data/form-13f-data-sets" target="_blank" rel="noopener noreferrer">Archives des déclarations 13F et avertissement de la SEC</a>
<details><summary>Passages et périmètre</summary><p>Archive du 1er juin au 31 août 2025. Jointure des fichiers SUBMISSION et INFOTABLE sur ACCESSION_NUMBER. La SEC décrit la provenance et les limites des données structurées.</p></details>
</li>
<li id="source-S24">
<span class="source-meta">S24 · Laurel Wealth Advisors · SEC · Publication : 2025-08-12 · Consulté le : 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/1757128/000175712825000005/xslForm13F_X02/lwmq2202513f.xml" target="_blank" rel="noopener noreferrer">La déclaration initiale de Laurel au 30 juin</a>
<details><summary>Passages et périmètre</summary><p>698 lignes. Chercher 084670108 pour Berkshire classe A, 594918104 pour Microsoft. Les rangs sont calculés par valeur décroissante.</p></details>
</li>
<li id="source-S25">
<span class="source-meta">S25 · Laurel Wealth Advisors · SEC · Publication : 2025-11-24 · Consulté le : 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/1757128/000175712825000009/xslForm13F_X02/13F_2025-06-30.xml" target="_blank" rel="noopener noreferrer">Les 188 lignes du tableau rectifié</a>
<details><summary>Passages et périmètre</summary><p>Rapprochement par identifiant CUSIP unique dans chaque version. Pour chaque titre retenu, valeur et quantité se retrouvent exactement dans les colonnes opposées.</p></details>
</li>
<li id="source-S26">
<span class="source-meta">S26 · Laurel Wealth Advisors · SEC · Publication : 2025-11-24 · Consulté le : 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/1757128/000175712825000009/xslForm13F_X02/primary_doc.xml" target="_blank" rel="noopener noreferrer">Laurel explique la correction de novembre</a>
<details><summary>Passages et périmètre</summary><p>Cases Restatement et Additional Information du formulaire 13F-HR/A. Le gérant signale un problème de formatage. Le document porte toujours sur le 30 juin 2025.</p></details>
</li>
<li id="source-S27">
<span class="source-meta">S27 · The 13F · Publication non précisée · Consulté le : 2026-12-16</span>
<a href="https://the13f.com/filings/0001757128/2025-06-30/" target="_blank" rel="noopener noreferrer">Laurel et ses deux dépôts sur la même page</a>
<details><summary>Passages et périmètre</summary><p>Comparer la date d’en-tête, la mention Amended et la liste des dépôts. La ligne BRK-A reprend la version de novembre.</p></details>
</li>
<li id="source-S28">
<span class="source-meta">S28 · The 13F · Publication non précisée · Consulté le : 2026-12-16</span>
<a href="https://the13f.com/filings/0001757128/2025-06-30/index.md" target="_blank" rel="noopener noreferrer">La version de la fiche Laurel destinée aux logiciels</a>
<details><summary>Passages et périmètre</summary><p>La version Markdown date le tableau du 24 novembre 2025 et distingue les documents à la fin de la page.</p></details>
</li>
<li id="source-S29">
<span class="source-meta">S29 · Goldman Sachs ETF Trust · SEC · Publication : 2025-12-29 · Consulté le : 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/1479026/000119312525334820/d43716d497k.htm" target="_blank" rel="noopener noreferrer">La recette de l’indice suivi par le Hedge Industry VIP ETF</a>
<details><summary>Passages et périmètre</summary><p>Principal Strategy et Form Filings and Public Data Risk. L’indice applique ses propres prix et critères de sélection. Notre expérience utilise une autre règle.</p></details>
</li>
<li id="source-S30">
<span class="source-meta">S30 · The Guardian · Publication : 2026-11-18 · Consulté le : 2026-12-16</span>
<a href="https://www.theguardian.com/us-news/2026/nov/18/howard-lutnick-nvidia-cantor-fitzgerald" target="_blank" rel="noopener noreferrer">La réponse de Cantor sur les opérations de ses clients</a>
<details><summary>Passages et périmètre</summary><p>Le journal cite le montant avancé par les élus et publie la réponse de Cantor. Le porte-parole décrit les contrats des clients et conteste toute influence sur les décisions publiques.</p></details>
</li>
<li id="source-S31">
<span class="source-meta">S31 · Reuters · Investing.com · Publication : 2026-11-18 · Consulté le : 2026-12-16</span>
<a href="https://www.investing.com/news/stock-market-news/democrats-probe-whether-howardlutnick-helped-cantor-avoid-nvidia-losses-ft-reports-5035313" target="_blank" rel="noopener noreferrer">Les réponses du Commerce et de Cantor aux élus</a>
<details><summary>Passages et périmètre</summary><p>Réponse du porte-parole du Commerce sur la cession des intérêts et les obligations de déport. Il s’agit de la position de l’administration.</p></details>
</li>
<li id="source-S32">
<span class="source-meta">S32 · Cantor Fitzgerald · SEC · Publication : 2025-02-14 · Consulté le : 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/1024896/000092963825000760/xslForm13F_X02/informationtable.xml" target="_blank" rel="noopener noreferrer">Les quatre lignes Nvidia à la fin de 2024</a>
<details><summary>Passages et périmètre</summary><p>Deux lignes d’actions ordinaires, un droit de vente et un droit d’achat. Les trois codes sont 67066G104, 67066G954 et 67066G904.</p></details>
</li>
<li id="source-S33">
<span class="source-meta">S33 · SEC · Investor.gov · Publication : 2015-03-18 · Consulté le : 2026-12-16</span>
<a href="https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-63" target="_blank" rel="noopener noreferrer">Acheter un droit de vente et en mesurer la valeur</a>
<details><summary>Passages et périmètre</summary><p>Mise à jour du 16 juillet 2026. Définition du droit de vente et exemple numérique. Sa valeur dépend notamment du prix convenu et de l’échéance.</p></details>
</li>
<li id="source-S34">
<span class="source-meta">S34 · CNBC · Luke Fountain · Publication : 2026-11-13 · Consulté le : 2026-12-16</span>
<a href="https://www.cnbc.com/2026/11/13/howard-lutnick-nvidia-jensen-huang-china-cantor-fitzgerald.html" target="_blank" rel="noopener noreferrer">Les positions hors options calculées par CNBC</a>
<details><summary>Passages et périmètre</summary><p>Mise à jour le 16 novembre. Comparaison de septembre 2025 à mars 2026 et montant de 479 millions de dollars à fin 2024. Source de la note 6.</p></details>
</li>
<li id="source-S35">
<span class="source-meta">S35 · U.S. Senate · Publication : 2025-02-18 · Consulté le : 2026-12-16</span>
<a href="https://www.senate.gov/legislative/LIS/roll_call_votes/vote1191/vote_119_1_00057.htm" target="_blank" rel="noopener noreferrer">La confirmation de Howard Lutnick au Sénat</a>
<details><summary>Passages et périmètre</summary><p>Scrutin 57, 18 février 2025, secrétaire au Commerce.</p></details>
</li>
<li id="source-S36">
<span class="source-meta">S36 · SEC · SEC v. Archegos Capital Management et al. · Publication : 2022-04-27 · Consulté le : 2026-12-16</span>
<a href="https://www.sec.gov/files/litigation/complaints/2022/comp-pr2022-70.pdf" target="_blank" rel="noopener noreferrer">Le contrat du client et les actions achetées par sa banque</a>
<details><summary>Passages et périmètre</summary><p>Plainte de la SEC, paragraphes 33 à 37, pages 8 et 9. Les échanges de garanties et les achats de couverture illustrent le mécanisme dans un dossier distinct. Le cas Nvidia reste à documenter contrat par contrat.</p></details>
</li>
<li id="source-S37">
<span class="source-meta">S37 · Cantor Fitzgerald · SEC · Publication : 2026-02-17 · Consulté le : 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/1024896/000092963826000651/xslForm13F_X02/informationtable.xml" target="_blank" rel="noopener noreferrer">Deuxième rectificatif du trimestre clos en septembre</a>
<details><summary>Passages et périmètre</summary><p>Le tableau compte 395 lignes. Le montant de l’option BitMine reste celui de décembre.</p></details>
</li>
<li id="source-S38">
<span class="source-meta">S38 · CF Secured · SEC · Publication : 2026-03-02 · Consulté le : 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/1688906/000168890626000001/CFSecuredBSOnly.pdf" target="_blank" rel="noopener noreferrer">Les opérations de CF Secured pour ses clients</a>
<details><summary>Passages et périmètre</summary><p>Note 1 des comptes 2025. Activité de courtage et contrats d’échange de performance. La note décrit l’activité générale de la filiale.</p></details>
</li>
<li id="source-S39">
<span class="source-meta">S39 · Cantor Fitzgerald · Publication non précisée · Consulté le : 2026-12-17</span>
<a href="https://www.cantor.com/media-center/?category=cantor-fact-sheet" target="_blank" rel="noopener noreferrer">La part des positions qui couvrent des swaps selon Cantor</a>
<details><summary>Passages et périmètre</summary><p>Cantor Fact Sheet, rubrique Nvidia. Le titre arrondit à 99 %. Le texte donne 99,17 % et renvoie au 13F du 30 septembre 2026. La banque ne publie ici ni le numérateur ni le dénominateur.</p></details>
</li>
<li id="source-S40">
<span class="source-meta">S40 · U.S. Department of Commerce · Federal Register · Publication : 2026-11-25 · Consulté le : 2026-12-16</span>
<a href="https://www.federalregister.gov/documents/2026/11/25/2026-23999/additions-to-the-entity-list" target="_blank" rel="noopener noreferrer">L’inscription de Megaspeed sur la liste américaine de restrictions</a>
<details><summary>Passages et périmètre</summary><p>Pages 76148 et suivantes. Règle en vigueur le 23 novembre, vote à la majorité pour les inscriptions, présomption de refus des licences et dispositions transitoires pour les cargaisons en route. Le texte invoque un risque de détournement.</p></details>
</li>
<li id="source-S41">
<span class="source-meta">S41 · Associated Press · Publication : 2026-12-17 · Consulté le : 2026-12-20</span>
<a href="https://apnews.com/article/84cbf14c570a3165ab23866abc760a57" target="_blank" rel="noopener noreferrer">La réponse de Howard Lutnick devant la commission bancaire du Sénat</a>
<details><summary>Passages et périmètre</summary><p>Le ministre attribue le délai de la décision sur Megaspeed à la procédure entre administrations. Son témoignage porte sur les contrôles à l’exportation.</p></details>
</li>
<li id="source-S42">
<span class="source-meta">S42 · SEC · Office of Inspector General · Publication : 2010-09-27 · Consulté le : 2026-12-16</span>
<a href="https://www.sec.gov/oig/reportspubs/480.pdf" target="_blank" rel="noopener noreferrer">Le rapport 480 de l’inspection générale de la SEC</a>
<details><summary>Passages et périmètre</summary><p>Résumé, constat sur le suivi des déclarations et recommandation 3, page imprimée 13. Le diagnostic concerne les contrôles de 2010.</p></details>
</li>
<li id="source-S43">
<span class="source-meta">S43 · SEC · EDGAR · Publication : 2026-12-07 · Consulté le : 2026-12-16</span>
<a href="https://www.sec.gov/files/edgar/filermanual/efmvol2-c8.pdf" target="_blank" rel="noopener noreferrer">Les contrôles et les avertissements prévus dans EDGAR</a>
<details><summary>Passages et périmètre</summary><p>Volume II, chapitre 8, version 79, page 8-107, Form 13F Submission, Warning. Le manuel décrit la transmission en ligne. Il ne contient pas le journal d’un dépôt individuel.</p></details>
</li>
<li id="source-S44">
<span class="source-meta">S44 · SEC · EDGAR · Publication : 2023-10-10 · Consulté le : 2026-12-20</span>
<a href="https://www.sec.gov/submit-filings/filer-support-resources/how-do-i-guides/understand-messages-reported-edgar" target="_blank" rel="noopener noreferrer">Les messages de confirmation d’EDGAR</a>
<details><summary>Passages et périmètre</summary><p>La SEC explique que des avertissements peuvent accompagner une confirmation de dépôt. La fiche décrit le fonctionnement général, sans préciser les règles appliquées au cas Cantor.</p></details>
</li>
<li id="source-S45">
<span class="source-meta">S45 · SEC · Publication non précisée · Consulté le : 2026-12-20</span>
<a href="https://data.sec.gov/submissions/CIK0001024896.json" target="_blank" rel="noopener noreferrer">Historique des dépôts de Cantor Fitzgerald</a>
<details><summary>Passages et périmètre</summary><p>Historique SEC de Cantor Fitzgerald, L.P. (CIK 0001024896). Dépôts 13F-HR et 13F-HR/A pour les périodes closes le 30 juin 2025 et le 30 septembre 2026.</p></details>
</li>
<li id="source-S46">
<span class="source-meta">S46 · Cantor Fitzgerald · SEC · Publication : 2025-11-14 · Consulté le : 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/1024896/000092963825004287/xslForm13F_X02/primary_doc.xml" target="_blank" rel="noopener noreferrer">Le total annoncé par Cantor pour septembre 2025</a>
<details><summary>Passages et périmètre</summary><p>Page récapitulative du premier dépôt, 396 entrées. Le montant indiqué ici sert de base à la comparaison avec la somme du tableau.</p></details>
</li>
<li id="source-S47">
<span class="source-meta">S47 · Cantor Fitzgerald · SEC · Publication : 2025-11-14 · Consulté le : 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/1024896/000092963825004287/xslForm13F_X02/informationtable.xml" target="_blank" rel="noopener noreferrer">Les 396 lignes de Cantor avant correction</a>
<details><summary>Passages et périmètre</summary><p>Addition de la colonne VALUE, sans compensation entre positions. La ligne Put sous 09175A206 porte sur BitMine.</p></details>
</li>
<li id="source-S48">
<span class="source-meta">S48 · Cantor Fitzgerald · SEC · Publication : 2025-12-01 · Consulté le : 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/1024896/000092963825004423/xslForm13F_X02/informationtable.xml" target="_blank" rel="noopener noreferrer">La première correction sur BitMine</a>
<details><summary>Passages et périmètre</summary><p>Comparer 09175A206, option de vente, à la version du 14 novembre. Le nombre d’actions reste identique.</p></details>
</li>
<li id="source-S49">
<span class="source-meta">S49 · Cantor Fitzgerald · SEC · Publication : 2025-12-01 · Consulté le : 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/1024896/000092963825004423/xslForm13F_X02/primary_doc.xml" target="_blank" rel="noopener noreferrer">Le nouveau total de Cantor</a>
<details><summary>Passages et périmètre</summary><p>Le formulaire 13F-HR/A remplace le tableau. La page récapitulative contient toujours 396 entrées.</p></details>
</li>
<li id="source-S50">
<span class="source-meta">S50 · Cantor Fitzgerald · SEC · Publication : 2026-02-17 · Consulté le : 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/1024896/000092963826000651/xslForm13F_X02/primary_doc.xml" target="_blank" rel="noopener noreferrer">Le récapitulatif du second rectificatif</a>
<details><summary>Passages et périmètre</summary><p>Comparer le total annoncé et l’addition des 395 lignes du nouveau tableau.</p></details>
</li>
<li id="source-S51">
<span class="source-meta">S51 · Distill Markets · Publication non précisée · Consulté le : 2026-12-17</span>
<a href="https://www.distillmarkets.com/manager/0001024896" target="_blank" rel="noopener noreferrer">La valorisation de Nvidia au deuxième trimestre</a>
<details><summary>Passages et périmètre</summary><p>Tableau indexé de juin, 724,54 millions de dollars et 3,6 millions de titres. Chiffres arrondis. La page courante porte sur septembre.</p></details>
</li>
<li id="source-S52">
<span class="source-meta">S52 · Fintel · Publication non précisée · Consulté le : 2026-12-17</span>
<a href="https://fintel.io/so/us/nvda/cantor-fitzgerald" target="_blank" rel="noopener noreferrer">Deux quantités pour le même trimestre</a>
<details><summary>Passages et périmètre</summary><p>Extrait indexé, lignes du 14 et du 19 août 2026. Les dates indiquent les dépôts, la date de première diffusion des chiffres reste inconnue.</p></details>
</li>
<li id="source-S53">
<span class="source-meta">S53 · Value Investor · Publication non précisée · Consulté le : 2026-12-17</span>
<a href="https://value-investor.io/funds/cantor-fitzgerald-l-p" target="_blank" rel="noopener noreferrer">Nvidia dans le portefeuille de juin</a>
<details><summary>Passages et périmètre</summary><p>Extrait indexé de juin, 3 621 062 actions et +104 %. La page consultée directement porte désormais sur septembre.</p></details>
</li>
<li id="source-S54">
<span class="source-meta">S54 · BLARKAD · Publication non précisée · Consulté le : 2026-12-17</span>
<a href="https://blarkad.com/manager/0001024896/cusip/67066G104" target="_blank" rel="noopener noreferrer">Historique des actions Nvidia de Cantor</a>
<details><summary>Passages et périmètre</summary><p>Mars, juin et septembre 2026. Même déclarant et même identifiant du titre.</p></details>
</li>
<li id="source-S55">
<span class="source-meta">S55 · 13Fholding · Publication non précisée · Consulté le : 2026-12-17</span>
<a href="https://13fholding.com/fund/cantor-fitzgerald-l-p-1024896" target="_blank" rel="noopener noreferrer">Les actions Nvidia de juin hors options</a>
<details><summary>Passages et périmètre</summary><p>Ligne NVDA au 30 juin 2026, 1 810 531 actions.</p></details>
</li>
<li id="source-S56">
<span class="source-meta">S56 · SEC · Publication non précisée · Consulté le : 2026-12-16</span>
<a href="https://www.sec.gov/about/oig/audit/2013/semimgmtmay13.pdf" target="_blank" rel="noopener noreferrer">Le suivi des recommandations au printemps 2013</a>
<details><summary>Passages et périmètre</summary><p>Rapport de mai 2013 sur le semestre clos le 31 mars. Tableau 2, page 5, ligne 480. Le jour de publication est inconnu.</p></details>
</li>
<li id="source-S57">
<span class="source-meta">S57 · Anne Anderson &amp; Paul Brockman · Journal of Financial Research · Publication : 2018-05-22 · Consulté le : 2026-12-16</span>
<a href="https://doi.org/10.1111/jfir.12150" target="_blank" rel="noopener noreferrer">L’étude de 2018 sur les erreurs des 13F</a>
<details><summary>Passages et périmètre</summary><p>Résumé et référence de l’article, volume 41, pages 295 à 324. Les chercheurs étudient des groupes bancaires et examinent aussi la qualité des rectificatifs. Leur échantillon diffère du nôtre.</p></details>
</li>
<li id="source-S58">
<span class="source-meta">S58 · Hutchinson Financial Advisors · SEC · Publication : 2025-08-04 · Consulté le : 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/2078477/000121465925011444/xslForm13F_X02/infotable.xml" target="_blank" rel="noopener noreferrer">Disney dans le premier dépôt de Hutchinson</a>
<details><summary>Passages et périmètre</summary><p>CUSIP 254687106. Lire les colonnes de valeur et de quantité, puis celle des droits de vote.</p></details>
</li>
<li id="source-S59">
<span class="source-meta">S59 · Hutchinson Financial Advisors · SEC · Publication : 2025-08-14 · Consulté le : 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/2078477/000121465925012199/xslForm13F_X02/infotable.xml" target="_blank" rel="noopener noreferrer">Les chiffres de Disney après rectification</a>
<details><summary>Passages et périmètre</summary><p>Même trimestre et même identifiant. La colonne des droits de vote conserve le chiffre initial.</p></details>
</li>
<li id="source-S60">
<span class="source-meta">S60 · Discovery Capital Management · SEC · Publication : 2025-08-14 · Consulté le : 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/1389507/000091957425004839/xslForm13F_X02/infotable.xml" target="_blank" rel="noopener noreferrer">L’option de vente sur le fonds Russell 2000</a>
<details><summary>Passages et périmètre</summary><p>CUSIP 464287655, ligne Put. Le prix implicite majoritaire de 215,79 dollars vient de la comparaison des déclarations, selon la méthode décrite dans l’article.</p></details>
</li>
<li id="source-S61">
<span class="source-meta">S61 · JPMorgan Chase · SEC · Publication : 2026-05-13 · Consulté le : 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/19617/000001961726000225/xslForm13F_X02/primary_doc.xml" target="_blank" rel="noopener noreferrer">Le rectificatif de JPMorgan pour mars 2026</a>
<details><summary>Passages et périmètre</summary><p>Le rectificatif déposé le jour même reste hors du comparatif des versions initiales. L’archive SEC permet de distinguer les deux dépôts.</p></details>
</li>
<li id="source-S62">
<span class="source-meta">S62 · Goldman Sachs Group · SEC · Publication : 2024-05-15 · Consulté le : 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/886982/000076999324000259/xslForm13F_X02/primary_doc.xml" target="_blank" rel="noopener noreferrer">Le récapitulatif de Goldman Sachs à fin mars 2024</a>
<details><summary>Passages et périmètre</summary><p>Le nombre de lignes annoncé diffère de celui de la table jointe.</p></details>
</li>
<li id="source-S63">
<span class="source-meta">S63 · Goldman Sachs Group · SEC · Publication : 2024-05-15 · Consulté le : 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/886982/000076999324000259/xslForm13F_X02/InfoTable_Updated1.xml" target="_blank" rel="noopener noreferrer">Les lignes du tableau de Goldman Sachs</a>
<details><summary>Passages et périmètre</summary><p>Décompte dans le tableau XML. La somme des valeurs correspond au montant du récapitulatif.</p></details>
</li>
<li id="source-S64">
<span class="source-meta">S64 · Cantor Fitzgerald · Publication : 2025-02-18 · Consulté le : 2026-12-16</span>
<a href="https://www.cantor.com/howard-lutnick-confirmed-as-41st-united-states-secretary-of-commerce-steps-down-from-his-positions-at-cantor-fitzgerald-l-p/" target="_blank" rel="noopener noreferrer">Cantor annonce le départ de Howard Lutnick</a>
<details><summary>Passages et périmètre</summary><p>Le communiqué concerne les fonctions de président et directeur général de Cantor Fitzgerald, L.P.</p></details>
</li>
<li id="source-S65">
<span class="source-meta">S65 · Cantor Fitzgerald · SEC · Publication : 2025-02-14 · Consulté le : 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/1024896/000092963825000760/xslForm13F_X02/primary_doc.xml" target="_blank" rel="noopener noreferrer">Les filiales qui déclarent les positions à fin 2024</a>
<details><summary>Passages et périmètre</summary><p>Le récapitulatif associe les numéros 1, 3 et 4 à Cantor Fitzgerald &amp; Co., Cantor Fitzgerald Europe et CF Secured.</p></details>
</li>
<li id="source-S66">
<span class="source-meta">S66 · Morgan Stanley Finance · SEC · Publication : 2025-02-20 · Consulté le : 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/1666268/000183988225010042/ms6270_424b2-05213.htm" target="_blank" rel="noopener noreferrer">Le cours de Nvidia le jour de la confirmation de Howard Lutnick</a>
<details><summary>Passages et périmètre</summary><p>Le prospectus indique 139,40 dollars le 18 février 2025, série Bloomberg. Le nombre de titres de Cantor ce jour-là reste inconnu.</p></details>
</li>
<li id="source-S67">
<span class="source-meta">S67 · CBS News · Isabel Vincent · Publication : 2026-11-13 · Consulté le : 2026-12-16</span>
<a href="https://www.cbsnews.com/news/lutnick-nvidia-ai-chips-china/" target="_blank" rel="noopener noreferrer">La source citée à la note 2 de la lettre</a>
<details><summary>Passages et périmètre</summary><p>Article mis à jour le 13 novembre. Le passage sur Cantor évoque environ 1,2 milliard de dollars et renvoie au Financial Times. Version consultée le 16 décembre.</p></details>
</li>
<li id="source-S68">
<span class="source-meta">S68 · John Lothian News · Publication : 2025-01-29 · Consulté le : 2026-12-16</span>
<a href="https://johnlothiannews.com/donald-trumps-commerce-nominee-howard-lutnick-accused-of-conflict-of-interest/" target="_blank" rel="noopener noreferrer">La reprise de l’article du Financial Times en janvier 2025</a>
<details><summary>Passages et périmètre</summary><p>Le résumé évoque déjà 1,2 milliard de dollars. Le texte intégral de l’article du Financial Times est réservé aux abonnés. Le détail du calcul reste inconnu.</p></details>
</li>
<li id="source-S69">
<span class="source-meta">S69 · Cantor Fitzgerald · SEC · Publication : 2024-11-14 · Consulté le : 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/1024896/000092963824003880/xslForm13F_X02/informationtable.xml" target="_blank" rel="noopener noreferrer">Les cinq lignes Nvidia au 30 septembre 2024</a>
<details><summary>Passages et périmètre</summary><p>Trois lignes d’actions ordinaires et deux lignes d’options. Ce dépôt était public avant la parution du résumé de janvier.</p></details>
</li>
<li id="source-S70">
<span class="source-meta">S70 · Cantor Fitzgerald Investment Advisors · SEC · Publication : 2025-01-28 · Consulté le : 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/1710477/000108514625000552/xslForm13F_X02/infotable.xml" target="_blank" rel="noopener noreferrer">Le dépôt séparé de Cantor Fitzgerald Investment Advisors</a>
<details><summary>Passages et périmètre</summary><p>Au 31 décembre 2024, ligne 67066G104, sous le numéro de dossier 028-18098.</p></details>
</li>
<li id="source-S71">
<span class="source-meta">S71 · Smith Group Asset Management · SEC · Publication : 2025-01-23 · Consulté le : 2026-12-16</span>
<a href="https://www.sec.gov/Archives/edgar/data/1893134/000108514625000411/xslForm13F_X02/infotable.xml" target="_blank" rel="noopener noreferrer">Le dépôt distinct de Smith Group Asset Management</a>
<details><summary>Passages et périmètre</summary><p>Au 31 décembre 2024, ligne 67066G104, sous le numéro de dossier 028-21401.</p></details>
</li>
<li id="source-S72">
<span class="source-meta">S72 · White House · Publication non précisée · Consulté le : 2026-12-16</span>
<a href="https://www.whitehouse.gov/gallery/president-trump-attends-swearing-in-of-commerce-secretary-howard-lutnick/" target="_blank" rel="noopener noreferrer">La prestation de serment du secrétaire au Commerce</a>
<details><summary>Passages et périmètre</summary><p>Les légendes officielles datent la cérémonie du 21 février 2025. Date de mise en ligne de la galerie non établie.</p></details>
</li>
<li id="source-S73">
<span class="source-meta">S73 · Howard Lutnick · Office of Government Ethics · Publication : 2025-11-05 · Consulté le : 2026-12-16</span>
<a href="https://extapps2.oge.gov/201/Presiden.nsf/PAS%2BIndex/8C12E5475578E84385258D5C00345940/%24FILE/Howard-Lutnick-11.05.2025-278T.pdf" target="_blank" rel="noopener noreferrer">La déclaration de cession signée par Howard Lutnick</a>
<details><summary>Passages et périmètre</summary><p>Date de signature. Page 2, transaction 1 et note sur la participation dans Cantor Fitzgerald. Contrat du 16 mai et vente finalisée le 6 octobre.</p></details>
</li>
<li id="source-S74">
<span class="source-meta">S74 · White House · David A. Warrington · Publication : 2025-07-08 · Consulté le : 2026-12-16</span>
<a href="https://www.whitehouse.gov/wp-content/uploads/2025/07/Howard-W.-Lutnick-Limited-Waiver-Pursuant-to-18-U.S.C.-208b1.pdf" target="_blank" rel="noopener noreferrer">Les droits économiques pendant la cession de Cantor</a>
<details><summary>Passages et périmètre</summary><p>Mémorandum du 8 juillet, pages 1, 2 et 5. Prix fixe, transfert des gains et pertes à la signature selon la Maison-Blanche, portée limitée de la dérogation.</p></details>
</li>
</ol>
