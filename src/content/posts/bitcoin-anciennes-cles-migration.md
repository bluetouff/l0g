---
title: "Qui décidera du sort des anciens bitcoins ?"
seoTitle: "Bitcoin, anciennes clés et migration postquantique | l0g"
ogTitle: "La bataille des anciennes clés de Bitcoin"
description: "95 récompenses de 2009 et 2010 ont bougé. La guerre des blocs éclaire le sort des fonds qui restent."
pubDate: "2026-12-04T19:15:00+01:00"
draft: false
tags: ["Bitcoin", "Cryptographie", "Post-quantique", "Gouvernance", "Crypto"]
ogImage: "/illustrations/news/bitcoin-old-keys-2026-12-04.jpg"
ogLayout: "immersive"
---

Le 20 décembre 2009, à 14 h 34 UTC, le bloc **30 692** crée une récompense de **50 bitcoins**. Dans le registre public, la condition pour dépenser ces pièces est liée directement à une clé publique. Cette clé restera visible pendant presque dix-sept ans. Le 3 décembre 2026 à **04 h 27 min 35 s UTC**, selon l’horodatage du bloc 978 573, une transaction consomme la récompense et la réunit à quatre fragments de bitcoin liés à la même clé publique. Elle envoie le tout, frais déduits, vers une seule sortie. La nouvelle condition de dépense est inscrite sous la forme d’une empreinte qui cache le script. [S01](#source-S01) [S25](#source-S25)

À ce stade, le registre donne l’âge des fonds, la valeur dépensée et la manière dont la nouvelle sortie est verrouillée. Le nom de la personne qui a signé et son motif restent inconnus. Le changement de format, lui, est vérifiable. Et il soulève une question que le cours du bitcoin raconte mal. Que devient une pièce aussi ancienne si personne ne vient la déplacer et qu’un jour la signature d’origine cesse de suffire à la protéger ? [S01](#source-S01) [S07](#source-S07)

Dans notre [enquête d’octobre sur le coût du changement de clés](/posts/bitcoin-quantique-prix-changement-cles/), nous étions partis des signatures et de la place qu’elles occupent dans les blocs. Cette fois, la chaîne montre des détenteurs qui déplacent de vieilles récompenses pendant que des développeurs rouvrent le débat sur les règles. Pour comprendre qui pourra décider du sort des fonds restés en arrière, il faut aussi revenir à 2017, quand une coalition d’entreprises et de mineurs a découvert les limites de son pouvoir sur Bitcoin. [S02](#source-S02) [S05](#source-S05) [S15](#source-S15) [S16](#source-S16) [S17](#source-S17)

## Le premier transfert remplace une clé visible par une empreinte

Chaque [UTXO](/glossaire/utxo/), autrement dit chaque sortie de transaction encore disponible à la dépense, est verrouillé par une condition. Pour la récompense du bloc 30 692, le registre affiche directement la clé publique. Tout nœud peut s’en servir pour vérifier une signature, et cette clé reste visible même si le détenteur range sa clé privée hors ligne. Une avancée qui permettrait de fabriquer une signature convaincante à partir de la seule clé publique mettrait en cause ce type de sortie. Le matériel qui conserve la clé privée et la règle que le réseau applique à la pièce protègent deux choses différentes. [S07](#source-S07) [S25](#source-S25)

<figure class="infographic l0g-btc-migration-figure" style="width:100%;max-width:500px;margin:2.1rem auto 2.45rem;padding-bottom:.35rem;overflow:visible">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 432 231" role="img" aria-labelledby="btc-migration-1-fr-title btc-migration-1-fr-desc" style="display:block;width:100%;height:auto">
<title id="btc-migration-1-fr-title">Une récompense change de format</title>
<desc id="btc-migration-1-fr-desc">Cinquante bitcoins sont minés le 20 décembre 2009 dans une sortie P2PK qui publie la clé. Le 3 décembre 2026 à 04 h 27 UTC, cette sortie est dépensée vers une sortie P2WSH. Celle-ci contient une empreinte et le script est révélé pour la dépenser.</desc>
<defs><linearGradient id="btc-migration-1-fr-paper" x2="1" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#142228"/><stop offset="1" stop-color="#0b1217"/></linearGradient></defs>
<rect x=".6" y=".6" width="430.8" height="229.8" rx="10" fill="url(#btc-migration-1-fr-paper)" stroke="#344950" stroke-width="1.2"/>
<g aria-hidden="true">
<line x1="21" y1="21" x2="40" y2="21" stroke="#5eead4" stroke-width="1.25" stroke-linecap="round"/>
<text x="21" y="42" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="17" font-weight="500" fill="#edf0f3">Une récompense change de format</text>
<rect x="21" y="58" width="177" height="152" rx="8" fill="#121d23" stroke="#394a50"/>
<rect x="234" y="58" width="177" height="152" rx="8" fill="#102027" stroke="#385358"/>
<text x="109.5" y="80" text-anchor="middle" font-family="var(--font-read,system-ui,sans-serif)" font-size="15" font-weight="400" fill="#edf0f3">20 déc. 2009</text>
<text x="322.5" y="80" text-anchor="middle" font-family="var(--font-read,system-ui,sans-serif)" font-size="15" font-weight="400" fill="#edf0f3">3 déc. 2026</text>
<text x="109.5" y="100" text-anchor="middle" font-family="var(--font-mono,ui-monospace),monospace" font-size="14" font-weight="400" fill="#bdcbd0">50 BTC minés</text>
<text x="322.5" y="100" text-anchor="middle" font-family="var(--font-mono,ui-monospace),monospace" font-size="14" font-weight="400" fill="#bdcbd0">04:27 UTC</text>
<line x1="202" y1="130" x2="228" y2="130" stroke="#5eead4" stroke-width="1.2" stroke-linecap="round"/>
<polyline points="224 126 228 130 224 134" fill="none" stroke="#5eead4" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
<g stroke="#f3ca86" fill="none" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><circle cx="82" cy="127" r="13.5" fill="#202626" stroke="#5d503e"/><circle cx="79" cy="126" r="3.15"/><path d="M81.7 127.6 88 131m-3.1-1.7 1.35-2.2m.35 3.2 1.2-2"/></g>
<g stroke="#5eead4" fill="none" stroke-width="1.15" stroke-linecap="round"><circle cx="291" cy="127" r="13.5" fill="#122c2e" stroke="#3b535a"/><path d="m291 121-2 12m6-12-2 12m-7-8h12m-13 4h12"/></g>
<text x="102" y="132" text-anchor="start" font-family="var(--font-mono,ui-monospace),monospace" font-size="14" font-weight="400" fill="#f3ca86">P2PK</text>
<text x="311" y="132" text-anchor="start" font-family="var(--font-mono,ui-monospace),monospace" font-size="14" font-weight="400" fill="#5eead4">P2WSH</text>
<line x1="36" y1="152" x2="183" y2="152" stroke="#344950" stroke-width="1" stroke-linecap="round"/>
<line x1="249" y1="152" x2="396" y2="152" stroke="#344950" stroke-width="1" stroke-linecap="round"/>
<text x="109.5" y="176" text-anchor="middle" font-family="var(--font-read,system-ui,sans-serif)" font-size="16" font-weight="400" fill="#f3ca86">Clé publique</text>
<text x="322.5" y="176" text-anchor="middle" font-family="var(--font-read,system-ui,sans-serif)" font-size="16" font-weight="400" fill="#5eead4">Empreinte du script</text>
<text x="109.5" y="196" text-anchor="middle" font-family="var(--font-read,system-ui,sans-serif)" font-size="14" font-weight="400" fill="#bdcbd0">visible dans le bloc</text>
<text x="322.5" y="196" text-anchor="middle" font-family="var(--font-read,system-ui,sans-serif)" font-size="14" font-weight="400" fill="#bdcbd0">script joint à la dépense</text>
</g>
</svg>
<figcaption style="margin:.75rem 0 0;font:400 .86rem/1.6 var(--font-read,system-ui,sans-serif);color:var(--color-muted)">La récompense du bloc 30 692 fait partie des entrées de la transaction du 3 décembre. La nouvelle sortie inscrit l’empreinte du script de dépense dans le registre. Il faudra encore révéler ce script pour la dépenser. Les 50 BTC désignent la seule récompense d’origine. <a href="#source-S01">[S01]</a></figcaption>
</figure>

La nouvelle sortie utilise P2WSH, un format qui publie l’empreinte d’un script de dépense. Pour dépenser cette sortie, il faudra révéler le script correspondant. La transaction masque donc ce script au repos, tant qu’il reste inédit. Elle ne permet pas de connaître aujourd’hui la règle précise qui autorisera la dépense. Présenter cette opération comme une migration vers des signatures postquantiques reviendrait à deviner le contenu derrière l’empreinte. [S01](#source-S01) [S07](#source-S07) [S26](#source-S26)

Le relevé d’*Unchained* arrêté à **19 h 26 UTC le 3 décembre** permet de fixer un premier périmètre. Nous avons vérifié les **27 récompenses** de décembre 2009 et janvier 2010, de leur création à leur nouvelle sortie. La chaîne les répartit en deux séries. Seize récompenses, soit 800 BTC, apparaissent dans des blocs horodatés de 04 h 27 à 09 h 03 UTC. Les onze autres, soit 550 BTC, suivent entre 15 h 56 et 18 h 28 UTC. Les dépenses partent toutes d’une sortie P2PK intacte et débouchent chacune sur une seule sortie P2WSH distincte. [S01](#source-S01) [S02](#source-S02) [S25](#source-S25) [S29](#source-S29) [S30](#source-S30)

Nous avons vérifié **68 récompenses supplémentaires le 4 décembre** dans la liste publique, jusqu’au bloc 978 759, horodaté 14 h 39 UTC. Le périmètre des deux jours atteint ainsi **95 récompenses de 50 BTC**, soit **4 750 BTC minés à l’origine**. Cinquante-cinq datent de 2009, quarante de 2010. Chacune a quitté le format à clé publique visible pour une sortie qui publie l’empreinte du script. Les 95 nouvelles sorties étaient encore intactes lors de notre vérification, achevée à **18 h 12 UTC le 4 décembre**. Le relevé indépendant de *Bitcoin.com* donne un total comparable, avec un autre filtre et un arrêt au bloc 978 752. [S03](#source-S03) [S29](#source-S29) [S31](#source-S31)

Le même matin, un transfert de **près de 3 700 BTC** a attiré l’attention. Son histoire est différente. Même si la provenance remonte à de vieux fonds, la sortie consommée ce jour-là avait été créée le **20 avril 2026** et verrouillée par l’empreinte d’une clé. En décembre, la transaction passe à un format SegWit qui repose aussi sur une empreinte de clé. Ce mouvement ne rentre pas dans le décompte des récompenses dépensées pour la première fois. L’âge des fonds dépend de la trace qu’on remonte. [S27](#source-S27) [S28](#source-S28)

La génération de ces pièces explique le raccourci « portefeuilles de Satoshi ». Pour attribuer une récompense à quelqu’un, il faudrait autre chose que l’année du bloc. Même prudence sur les ventes. Un passage à un nouveau format change la condition de dépense visible. Les 95 destinations étaient toujours intactes au relevé, et la chaîne laisse ouvertes l’identité du bénéficiaire et la raison des transferts. Elle laisse également inconnues les clés utilisées par les nouveaux scripts, y compris une éventuelle réutilisation d’une clé ancienne. [S01](#source-S01) [S02](#source-S02) [S29](#source-S29)

## L’alerte change le calendrier du travail

Le 2 décembre, la Maison-Blanche, la NSA et la CISA ont indiqué que des entreprises américaines leur avaient signalé des découvertes affectant certaines techniques cryptographiques aujourd’hui utilisées. Le communiqué laisse les techniques concernées et la portée pratique des résultats dans le domaine confidentiel. Le NCSC britannique s’est prononcé sur une autre pièce, le travail public d’Anthropic. Il estime que le coût de l’attaque théorique décrite est hors d’atteinte pour des machines réalistes. Ce jugement porte sur le résultat publié et son périmètre. [S04](#source-S04) [S10](#source-S10)

Le lendemain à **21 h 22 UTC**, neuf développeurs, dont Pieter Wuille, Cory Fields et Matt Corallo, ont annoncé que les [signatures postquantiques](/glossaire/cryptographie-postquantique/), conçues pour résister aux attaques quantiques, devenaient leur priorité. Ils signent à titre personnel. Leur objectif est de présenter **des brouillons d’ici fin janvier 2027** pour le choix d’un schéma de signature, son usage dans le langage de Bitcoin et au moins un nouveau format de sortie. Ils indiquent qu’ils ne connaissent aucune attaque concrète et ne disposent d’aucune information privée. Janvier est une échéance de rédaction. Il faudra encore éprouver le dispositif, débattre de son activation et l’adopter. [S05](#source-S05)

Le débat existait avant cette semaine. Le BIP 360, une proposition d’évolution du protocole, décrit une sortie qui retire à Taproot le chemin de dépense fondé sur la clé publique visible dès sa création. Il atténuerait l’exposition prolongée pour les fonds transférés vers ce format. Les signatures postquantiques et la protection au moment de dépenser relèvent d’un travail distinct. Pour les détenteurs, le premier changement utile sera la disponibilité d’un format utilisable sur leurs portefeuilles, avec des règles que le réseau sait déjà vérifier. [S05](#source-S05) [S07](#source-S07)

## La guerre des blocs de 2017 et le pouvoir des nœuds

Le 23 mai 2017, Digital Currency Group publie l’accord dit de New York. Ses signataires veulent activer SegWit, une modification qui change notamment la façon de compter certaines données dans le bloc, et relever à deux mégaoctets la limite de taille de base dans les six mois par une modification incompatible. Dans sa mise à jour du 25 mai, le groupe revendique **58 entreprises dans 22 pays et 83,28 % de la puissance de calcul**. L’affiche est impressionnante. Reste à faire accepter les mêmes blocs à des gens qui exploitent leur propre logiciel de validation. [S16](#source-S16) [S22](#source-S22) [S26](#source-S26)

Une autre mobilisation s’organise autour du BIP 148. Les opérateurs qui choisissent son logiciel veulent refuser, à partir du 1er août sous certaines conditions, les blocs dont les mineurs ne signalent pas SegWit. Ils prennent un risque. Si la puissance de calcul et les utilisateurs se séparent durablement selon les règles qu’ils acceptent, un nœud peut s’obstiner à attendre des blocs que la majorité du marché ne suit plus. En juillet, le BIP 91 organise un mécanisme de signalement côté mineurs. Le rôle exact de chacun dans le déblocage reste une question d’interprétation. Les mécanismes et leur ordre, eux, sont lisibles dans les propositions et dans la chaîne. [S15](#source-S15) [S18](#source-S18) [S21](#source-S21)

Le **1er août**, Bitcoin Cash part sur une chaîne distincte après le bloc commun 478 558. Le **24 août**, SegWit entre en vigueur sur Bitcoin au bloc 481 824. Puis, le **8 novembre**, Mike Belshe annonce sur la liste de diffusion de SegWit2x que ses promoteurs suspendent la hausse à deux mégaoctets. Il explique qu’ils n’ont pas construit un accord suffisant et qu’une mise en œuvre pourrait diviser la communauté. La coalition de mai avait les moyens de produire des blocs et de distribuer du logiciel. Elle n’avait pas acquis par sa signature l’adhésion de ceux qui devaient accepter les nouvelles règles. [S17](#source-S17) [S18](#source-S18) [S19](#source-S19) [S22](#source-S22)

<figure class="infographic l0g-btc-migration-figure" style="width:100%;max-width:500px;margin:2.1rem auto 2.45rem;padding-bottom:.35rem;overflow:visible">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 432 231" role="img" aria-labelledby="btc-migration-3-fr-title btc-migration-3-fr-desc" style="display:block;width:100%;height:auto">
<title id="btc-migration-3-fr-title">2017 · SegWit et la limite du 2x</title>
<desc id="btc-migration-3-fr-desc">L’accord de New York est annoncé le 23 mai. Le 1er août est la date fixée par le BIP 148 et le jour où Bitcoin Cash apparaît sur une chaîne distincte. SegWit s’active sur Bitcoin le 24 août. Le changement de règles 2x est abandonné le 8 novembre.</desc>
<defs><linearGradient id="btc-migration-3-fr-paper" x2="1" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#142228"/><stop offset="1" stop-color="#0b1217"/></linearGradient></defs>
<rect x=".6" y=".6" width="430.8" height="229.8" rx="10" fill="url(#btc-migration-3-fr-paper)" stroke="#344950" stroke-width="1.2"/>
<g aria-hidden="true">
<line x1="21" y1="21" x2="40" y2="21" stroke="#5eead4" stroke-width="1.25" stroke-linecap="round"/>
<text x="21" y="42" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="17" font-weight="500" fill="#edf0f3">2017 · SegWit et la limite du 2x</text>
<text x="54" y="66" text-anchor="middle" font-family="var(--font-mono,ui-monospace),monospace" font-size="13" font-weight="400" fill="#bdcbd0">23 mai</text>
<line x1="54" y1="74" x2="54" y2="155" stroke="#293e46" stroke-width="1" stroke-linecap="round"/>
<text x="152" y="66" text-anchor="middle" font-family="var(--font-mono,ui-monospace),monospace" font-size="13" font-weight="400" fill="#bdcbd0">1er août</text>
<line x1="152" y1="74" x2="152" y2="155" stroke="#293e46" stroke-width="1" stroke-linecap="round"/>
<text x="270" y="66" text-anchor="middle" font-family="var(--font-mono,ui-monospace),monospace" font-size="13" font-weight="400" fill="#bdcbd0">24 août</text>
<line x1="270" y1="74" x2="270" y2="155" stroke="#293e46" stroke-width="1" stroke-linecap="round"/>
<text x="371" y="66" text-anchor="middle" font-family="var(--font-mono,ui-monospace),monospace" font-size="13" font-weight="400" fill="#bdcbd0">8 nov.</text>
<line x1="371" y1="74" x2="371" y2="155" stroke="#293e46" stroke-width="1" stroke-linecap="round"/>
<line x1="54" y1="102" x2="371" y2="102" stroke="#f3ca86" stroke-width="1.25" stroke-dasharray="4 4"/>
<circle cx="54" cy="102" r="3" fill="#f3ca86"/>
<path d="m368 99 6 6m0-6-6 6" fill="none" stroke="#f3ca86" stroke-width="1.3" stroke-linecap="round"/>
<text x="36" y="92" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="14" font-weight="400" fill="#f3ca86">Accord de New York</text>
<text x="396" y="92" text-anchor="end" font-family="var(--font-read,system-ui,sans-serif)" font-size="14" font-weight="400" fill="#f3ca86">2x abandonné</text>
<path d="M37 127h359 M392 123l4 4-4 4" fill="none" stroke="#5eead4" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M152 128v26q0 17 17 17h227 M392 167l4 4-4 4" fill="none" stroke="#f39ab3" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="152" cy="127" r="3" fill="#5eead4"/>
<circle cx="270" cy="127" r="3" fill="#5eead4"/>
<text x="36" y="149" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="14" font-weight="400" fill="#5eead4">Bitcoin</text>
<text x="164" y="149" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="14" font-weight="400" fill="#5eead4">BIP 148</text>
<text x="270" y="149" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="14" font-weight="400" fill="#5eead4">SegWit actif</text>
<text x="176" y="195" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="14" font-weight="400" fill="#f39ab3">Bitcoin Cash</text>
<text x="396" y="195" text-anchor="end" font-family="var(--font-read,system-ui,sans-serif)" font-size="14" font-weight="400" fill="#bdcbd0">Chaîne distincte</text>
</g>
</svg>
<figcaption style="margin:.75rem 0 0;font:400 .86rem/1.6 var(--font-read,system-ui,sans-serif);color:var(--color-muted)">Les signataires de l’accord de New York prévoyaient SegWit puis le doublement de la limite. BIP 91 et BIP 148 ont pesé sur la coordination autour de SegWit. Bitcoin Cash a suivi des règles distinctes et les promoteurs du changement 2x ont annoncé son abandon. Intervalles schématiques. <a href="#source-S15">[S15]</a> <a href="#source-S16">[S16]</a> <a href="#source-S17">[S17]</a> <a href="#source-S18">[S18]</a> <a href="#source-S19">[S19]</a> <a href="#source-S21">[S21]</a></figcaption>
</figure>

Ce précédent dit où regarder aujourd’hui. Les développeurs peuvent publier un format et écrire l’implémentation. Les nœuds choisissent les règles qu’ils appliquent. Les mineurs décident quels blocs ils produisent. Les dépositaires, les portefeuilles et les plateformes ont leurs propres échéances et décident quand le nouveau format devient praticable pour leurs clients. Les détenteurs qui gardent eux-mêmes leurs clés conservent la décision de déplacer leurs fonds. De l’annonce d’un brouillon à une migration, chacun de ces groupes doit pouvoir accepter les conséquences. [S05](#source-S05) [S15](#source-S15) [S17](#source-S17) [S22](#source-S22)

## Protéger les fonds des absents

Le recensement de duncan0k donne une idée de l’échelle. Au bloc **975 019**, il classe **7,16 millions de BTC**, soit **35,6 % de la valeur des sorties non dépensées**, derrière une clé publique ou un script déjà publié sur la chaîne, selon sa méthode. Le chiffre agrège plusieurs familles de sorties. Certaines publient directement une clé, d’autres ne rejoignent le décompte que parce qu’un usage antérieur a publié des informations liées à la condition de dépense. Le format des récompenses de notre enquête, P2PK, représentait à lui seul environ **1,71 million de BTC dans 44 972 sorties** au même bloc. Le registre renseigne sur le format et la valeur. Il ne permet pas de dire combien de personnes ont encore les clés. Pour passer de cet inventaire à une estimation de perte, il faudrait connaître les capacités réelles d’un attaquant ainsi que les conditions de dépense de chaque catégorie. [S06](#source-S06)

Pour un détenteur qui dispose encore de sa clé et d’un logiciel compatible, l’introduction d’un nouveau format peut offrir une voie de sortie. Les problèmes s’accumulent pour les fonds en indivision, chez un ancien dépositaire, ou transmis sans procédure de récupération. Le réseau ne tient aucun registre des personnes, des clés perdues ou des successions. Une pièce immobile peut appartenir à quelqu’un qui prépare sa migration ou à quelqu’un dont la clé a disparu. Le registre donne le même signal dans les deux cas. [S06](#source-S06) [S08](#source-S08) [S09](#source-S09)

BIP 361 propose de restreindre progressivement l’usage des signatures classiques. Le brouillon suppose d’abord qu’une sortie postquantique soit disponible. Il fixe ensuite un horizon hypothétique pour cesser de financer de nouvelles sorties vulnérables, puis pour exiger des conditions supplémentaires de récupération sur les anciennes. Tadge Dryja examine ce que pourrait être une preuve de récupération. Certains portefeuilles modernes disposent d’un secret distinct de la clé qui signe la dépense. Pour une récompense payée directement à une clé issue des premières années, une preuve conçue autour d’un portefeuille moderne risque de demander une information que le détenteur d’origine n’a jamais eue. [S08](#source-S08) [S09](#source-S09)

Laisser les anciennes règles en vigueur préserve la possibilité pour ce détenteur de revenir. Si les signatures sont un jour contrefaisables à un coût praticable, cette même permission s’étend à celui qui sait les imiter. Bloquer les anciennes dépenses protège les fonds contre ce scénario, au prix d’un verrou que certains propriétaires légitimes pourraient ne plus pouvoir ouvrir. Les propositions de récupération visent précisément à réduire cet écart. La guerre des blocs portait sur la manière de faire de la place aux transactions. Ici, le désaccord pourrait porter sur la possibilité même d’en signer une qui sera acceptée. [S08](#source-S08) [S09](#source-S09) [S17](#source-S17)

L’accès à la chaîne compte même pour ceux qui veulent agir. Une migration en masse se facture au poids des transactions et dépend de la place que les autres usages laissent dans chaque bloc. Pour estimer un délai, le nombre de sorties à déplacer et la taille des opérations importent davantage que la valeur totale en bitcoins. Une seule transaction peut déplacer une somme considérable. Un dépositaire aux fonds dispersés peut avoir des milliers de sorties à regrouper. Notre calcul d’octobre donnait un scénario de capacité à partir d’hypothèses explicites. Le prochain relevé utile suivra l’usage réel du nouveau format, une fois que les portefeuilles pourront l’employer. [S06](#source-S06) [S08](#source-S08) [S26](#source-S26) · [Le calcul de capacité d’octobre](/posts/bitcoin-quantique-prix-changement-cles/)

## Bitcoin et QRL divergent pendant la séance du 3 décembre

Sur la même fenêtre, entre les clôtures CoinGecko du **2 et du 3 décembre UTC**, Bitcoin est passé de **58 890 à 52 886 dollars**, soit **−10,2 %**. Ether a perdu **1,9 %** et Solana **2,4 %**. QRL, dont le réseau utilise des signatures à base de hachage, a gagné **48,3 %**, de 1,072 à 1,59 dollar. Les quatre rendements utilisent les clôtures du même fournisseur en dollars. Ils comparent une journée de marché entière. [S11](#source-S11) [S12](#source-S12) [S13](#source-S13) [S14](#source-S14) [S23](#source-S23)

<figure class="infographic l0g-btc-migration-figure" style="width:100%;max-width:500px;margin:2.1rem auto 2.45rem;padding-bottom:.35rem;overflow:visible">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 432 231" role="img" aria-labelledby="btc-migration-2-fr-title btc-migration-2-fr-desc" style="display:block;width:100%;height:auto">
<title id="btc-migration-2-fr-title">Bitcoin recule, QRL bondit</title>
<desc id="btc-migration-2-fr-desc">D’une clôture à l’autre, en dollars, le bitcoin perd 10,2 %, l’ether 1,9 % et le SOL 2,4 %. QRL gagne 48,3 %. Les clôtures sont datées en UTC par CoinGecko.</desc>
<defs><linearGradient id="btc-migration-2-fr-paper" x2="1" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#142228"/><stop offset="1" stop-color="#0b1217"/></linearGradient></defs>
<rect x=".6" y=".6" width="430.8" height="229.8" rx="10" fill="url(#btc-migration-2-fr-paper)" stroke="#344950" stroke-width="1.2"/>
<g aria-hidden="true">
<line x1="21" y1="21" x2="40" y2="21" stroke="#5eead4" stroke-width="1.25" stroke-linecap="round"/>
<text x="21" y="42" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="17" font-weight="500" fill="#edf0f3">Bitcoin recule, QRL bondit</text>
<text x="21" y="63" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="14" font-weight="400" fill="#bdcbd0">Clôtures en USD · 2 et 3 déc. 2026 UTC</text>
<line x1="77" y1="92" x2="77" y2="210" stroke="#2b3d45" stroke-width="1" stroke-linecap="round"/>
<text x="77" y="86" text-anchor="middle" font-family="var(--font-mono,ui-monospace),monospace" font-size="13" font-weight="400" fill="#bdcbd0">−50</text>
<line x1="144.5" y1="92" x2="144.5" y2="210" stroke="#2b3d45" stroke-width="1" stroke-linecap="round"/>
<text x="144.5" y="86" text-anchor="middle" font-family="var(--font-mono,ui-monospace),monospace" font-size="13" font-weight="400" fill="#bdcbd0">−25</text>
<line x1="212" y1="92" x2="212" y2="210" stroke="#8a9ba1" stroke-width="1.35" stroke-linecap="round"/>
<text x="212" y="86" text-anchor="middle" font-family="var(--font-mono,ui-monospace),monospace" font-size="13" font-weight="400" fill="#bdcbd0">0</text>
<line x1="279.5" y1="92" x2="279.5" y2="210" stroke="#2b3d45" stroke-width="1" stroke-linecap="round"/>
<text x="279.5" y="86" text-anchor="middle" font-family="var(--font-mono,ui-monospace),monospace" font-size="13" font-weight="400" fill="#bdcbd0">+25</text>
<line x1="347" y1="92" x2="347" y2="210" stroke="#2b3d45" stroke-width="1" stroke-linecap="round"/>
<text x="347" y="86" text-anchor="middle" font-family="var(--font-mono,ui-monospace),monospace" font-size="13" font-weight="400" fill="#bdcbd0">+50</text>
<text x="409" y="86" text-anchor="end" font-family="var(--font-mono,ui-monospace),monospace" font-size="13" font-weight="400" fill="#bdcbd0">%</text>
<text x="21" y="113" text-anchor="start" font-family="var(--font-mono,ui-monospace),monospace" font-size="15" font-weight="400" fill="#edf0f3">BTC</text>
<line x1="77" y1="108" x2="347" y2="108" stroke="#26383f" stroke-width="1" stroke-linecap="round"/>
<rect x="184.47" y="103.5" width="27.53" height="9" rx="1.6" fill="#f39ab3"/>
<circle cx="184.47" cy="108" r="2.15" fill="#edf0f3"/>
<text x="410" y="113" text-anchor="end" font-family="var(--font-mono,ui-monospace),monospace" font-size="15" font-weight="400" fill="#f39ab3">−10,2</text>
<text x="21" y="143" text-anchor="start" font-family="var(--font-mono,ui-monospace),monospace" font-size="15" font-weight="400" fill="#edf0f3">ETH</text>
<line x1="77" y1="138" x2="347" y2="138" stroke="#26383f" stroke-width="1" stroke-linecap="round"/>
<rect x="206.93" y="133.5" width="5.07" height="9" rx="1.6" fill="#f39ab3"/>
<circle cx="206.93" cy="138" r="2.15" fill="#edf0f3"/>
<text x="410" y="143" text-anchor="end" font-family="var(--font-mono,ui-monospace),monospace" font-size="15" font-weight="400" fill="#f39ab3">−1,9</text>
<text x="21" y="173" text-anchor="start" font-family="var(--font-mono,ui-monospace),monospace" font-size="15" font-weight="400" fill="#edf0f3">SOL</text>
<line x1="77" y1="168" x2="347" y2="168" stroke="#26383f" stroke-width="1" stroke-linecap="round"/>
<rect x="205.60" y="163.5" width="6.40" height="9" rx="1.6" fill="#f39ab3"/>
<circle cx="205.60" cy="168" r="2.15" fill="#edf0f3"/>
<text x="410" y="173" text-anchor="end" font-family="var(--font-mono,ui-monospace),monospace" font-size="15" font-weight="400" fill="#f39ab3">−2,4</text>
<text x="21" y="203" text-anchor="start" font-family="var(--font-mono,ui-monospace),monospace" font-size="15" font-weight="400" fill="#edf0f3">QRL</text>
<line x1="77" y1="198" x2="347" y2="198" stroke="#26383f" stroke-width="1" stroke-linecap="round"/>
<rect x="212.00" y="193.5" width="130.47" height="9" rx="1.6" fill="#5eead4"/>
<circle cx="342.47" cy="198" r="2.15" fill="#edf0f3"/>
<text x="410" y="203" text-anchor="end" font-family="var(--font-mono,ui-monospace),monospace" font-size="15" font-weight="400" fill="#5eead4">+48,3</text>
</g>
</svg>
<figcaption style="margin:.75rem 0 0;font:400 .86rem/1.6 var(--font-read,system-ui,sans-serif);color:var(--color-muted)">Variation de la colonne Close, du 2 au 3 décembre 2026, sur les historiques CoinGecko en dollars. Conversion en pourcentage, puis arrondi au dixième. La profondeur de marché diffère fortement d’un actif à l’autre. <a href="#source-S11">[S11]</a> <a href="#source-S12">[S12]</a> <a href="#source-S13">[S13]</a> <a href="#source-S14">[S14]</a></figcaption>
</figure>

La divergence est assez nette pour être étudiée, avec des marchés de tailles très différentes. CoinGecko affichait environ **49 000 dollars de volume** pour QRL sur la ligne du 3 décembre, face à près de **25 milliards** pour BTC. Ces volumes agrégés ne disent pas quelle taille d’ordre un carnet pouvait absorber à un instant donné. CoinDesk a aussi documenté des liquidations et des replis sur d’autres grandes cryptos pendant la séance. Pour isoler une éventuelle décote propre à Bitcoin, il faudrait rapprocher annonces, transactions, volumes et liquidations sur des fenêtres intrajournalières communes. Les clôtures établissent le différentiel. Sa cause reste ouverte. [S11](#source-S11) [S14](#source-S14) [S20](#source-S20) [S24](#source-S24)

La pièce de décembre 2009, elle, a changé de condition de dépense en une transaction. À l’autre bout du dossier, les neuf développeurs ont seulement donné un rendez-vous. Quand un format postquantique sera disponible, la communauté devra encore décider combien de temps elle laisse aux détenteurs, qui paie la place dans les blocs et à quelles conditions les absents pourront revenir. En 2017, la communauté a montré qu’elle pouvait empêcher un accord de dirigeants de devenir la règle de tous. La prochaine épreuve sera de voir si elle peut s’accorder à temps sur une règle qui engage l’accès aux fonds. [S01](#source-S01) [S05](#source-S05) [S08](#source-S08) [S17](#source-S17)

## Sources et périmètre

Les dates des blocs sont celles inscrites dans leurs en-têtes et affichées par l’explorateur. Elles ne donnent pas l’heure à laquelle une transaction a circulé pour la première fois. Le relevé l0g contrôle les transactions de la liste publique, leurs récompenses d’origine et la dépense éventuelle des nouvelles sorties. Il porte sur ce groupe de transactions jusqu’au bloc 978 759. Les autres comptages sont attribués avec leurs bornes. Les rendements sont calculés par division de la clôture du 3 décembre par celle du 2, puis arrondis au dixième de point. Les brouillons et pistes de récupération décrivent des règles proposées. Les documents publics laissent inconnues les capacités d’une éventuelle attaque ainsi que l’identité et les intentions des détenteurs.

<ol class="sources-list" role="list">
<li id="source-S01">
<span class="source-meta">S01 · Mempool.space · Publication : 2026-12-03 · Consulté le : 2026-12-04</span>
<a href="https://mempool.space/tx/c123066c94dab16ce63f845ab05623b98543fa2a8882c013a6ee9c37e7813efb" target="_blank" rel="noopener noreferrer">Dépense témoin confirmée au bloc 978 573</a>
<details><summary>Passages et périmètre</summary><p>L’entrée d’origine contient 50 BTC en P2PK. Quatre petites entrées s’y ajoutent. La seule sortie est P2WSH. L’explorateur et son API donnent les conditions publiques, l’horodatage du bloc et les montants.</p></details>
</li>
<li id="source-S02">
<span class="source-meta">S02 · Unchained · Publication : 2026-12-03 · Consulté le : 2026-12-04</span>
<a href="https://unchainedcrypto.com/owners-of-satoshi-era-bitcoin-rewards-move-69-million-out-of-old-public-key-format/" target="_blank" rel="noopener noreferrer">Premier relevé de 27 récompenses anciennes transférées</a>
<details><summary>Passages et périmètre</summary><p>Recherche on-chain arrêtée le 3 décembre à 19 h 26 UTC. Repères du premier et du dernier transfert, et distinction entre P2PK et P2WSH.</p></details>
</li>
<li id="source-S03">
<span class="source-meta">S03 · Bitcoin.com News · Publication : 2026-12-04 · Consulté le : 2026-12-04</span>
<a href="https://news.bitcoin.com/featured/ancient-bitcoin-awakening-hits-4750-btc-with-craig-wright-message-link/" target="_blank" rel="noopener noreferrer">Recensement des récompenses de 2009 et 2010 jusqu’au bloc 978 752</a>
<details><summary>Passages et périmètre</summary><p>Relevé de la rédaction au matin du 4 décembre. Son filtre et son bloc d’arrêt diffèrent du groupe vérifié par l0g.</p></details>
</li>
<li id="source-S04">
<span class="source-meta">S04 · ONCD, NSA et CISA · Publication : 2026-12-02 · Consulté le : 2026-12-04</span>
<a href="https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662453/joint-statement-from-oncd-nsa-and-cisa-on-recent-advances-in-cryptographic-and/" target="_blank" rel="noopener noreferrer">Déclaration commune sur les progrès cryptographiques signalés</a>
<details><summary>Passages et périmètre</summary><p>Portée de l’alerte publique. Le communiqué ne détaille ni les primitives concernées ni les résultats techniques communiqués aux autorités.</p></details>
</li>
<li id="source-S05">
<span class="source-meta">S05 · Neuf développeurs de Bitcoin · Publication : 2026-12-03 · Consulté le : 2026-12-04</span>
<a href="https://delvingbitcoin.org/t/joint-statement-on-post-quantum-signature-prioritization/3166" target="_blank" rel="noopener noreferrer">Déclaration individuelle commune sur les signatures postquantiques</a>
<details><summary>Passages et périmètre</summary><p>Message de Pieter Wuille, signé à titre individuel. Objectif de brouillons d’ici fin janvier 2027, puis revue publique et adoption éventuelle.</p></details>
</li>
<li id="source-S06">
<span class="source-meta">S06 · duncan0k · Publication : 2026-11-18 · Consulté le : 2026-12-04</span>
<a href="https://delvingbitcoin.org/t/how-much-btc-sits-behind-keys-or-scripts-already-on-chain-block-975-019/3088" target="_blank" rel="noopener noreferrer">Recensement des sorties du bloc 975 019</a>
<details><summary>Passages et périmètre</summary><p>Méthode fondée sur les clés et scripts publiés, dénominateur des BTC dans les sorties non dépensées, distinction des catégories. La réponse de l’auteur dans la discussion sur la récupération détaille le nombre de sorties P2PK.</p></details>
</li>
<li id="source-S07">
<span class="source-meta">S07 · Dépôt des BIP · Publication : non précisée · Consulté le : 2026-12-04</span>
<a href="https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki" target="_blank" rel="noopener noreferrer">BIP 360, Pay to Merkle Root</a>
<details><summary>Passages et périmètre</summary><p>Proposition à l’état de brouillon. Sorties avec engagement vers un arbre de scripts, sans la voie de dépense directe par clé de Taproot. Distinction entre exposition au repos et à la dépense.</p></details>
</li>
<li id="source-S08">
<span class="source-meta">S08 · Dépôt des BIP · Publication : non précisée · Consulté le : 2026-12-04</span>
<a href="https://github.com/bitcoin/bips/blob/master/bip-0361.mediawiki" target="_blank" rel="noopener noreferrer">BIP 361, migration et retrait des signatures classiques</a>
<details><summary>Passages et périmètre</summary><p>Brouillon informatif, sections Specification et Rationale. Les étapes sont relatives à une activation hypothétique et supposent un format de sortie postquantique.</p></details>
</li>
<li id="source-S09">
<span class="source-meta">S09 · Tadge Dryja et contributeurs · Publication : 2026-11-20 · Consulté le : 2026-12-04</span>
<a href="https://delvingbitcoin.org/t/post-quantum-recovery-framework/3099" target="_blank" rel="noopener noreferrer">Discussion sur les preuves de récupération après migration</a>
<details><summary>Passages et périmètre</summary><p>Distinction entre secrets de portefeuille et informations jamais publiées. La réponse du 24 novembre détaille les sorties P2PK à la hauteur du recensement.</p></details>
</li>
<li id="source-S10">
<span class="source-meta">S10 · NCSC · Publication : 2026-12-01 · Consulté le : 2026-12-04</span>
<a href="https://www.ncsc.gov.uk/news/ncsc-statement-on-recent-post-quantum-cryptography-research" target="_blank" rel="noopener noreferrer">Évaluation britannique du résultat public d’Anthropic</a>
<details><summary>Passages et périmètre</summary><p>Analyse d’une attaque théorique publiée et de ses ressources. Ce périmètre est distinct des découvertes confidentielles signalées aux États-Unis.</p></details>
</li>
<li id="source-S11">
<span class="source-meta">S11 · CoinGecko · Publication : non précisée · Consulté le : 2026-12-04</span>
<a href="https://www.coingecko.com/en/coins/bitcoin/historical_data" target="_blank" rel="noopener noreferrer">Bitcoin, clôtures USD des 2 et 3 décembre</a>
<details><summary>Passages et périmètre</summary><p>Colonnes Close et Volume, dates UTC. Les clôtures sont de 58 890 et 52 886 dollars. Volume indicatif agrégé, distinct de la profondeur d’un carnet.</p></details>
</li>
<li id="source-S12">
<span class="source-meta">S12 · CoinGecko · Publication : non précisée · Consulté le : 2026-12-04</span>
<a href="https://www.coingecko.com/en/coins/ethereum/historical_data" target="_blank" rel="noopener noreferrer">Ether, clôtures USD des 2 et 3 décembre</a>
<details><summary>Passages et périmètre</summary><p>Colonne Close en dollars, dates UTC. Les clôtures sont de 1 645,41 et 1 614,50 dollars.</p></details>
</li>
<li id="source-S13">
<span class="source-meta">S13 · CoinGecko · Publication : non précisée · Consulté le : 2026-12-04</span>
<a href="https://www.coingecko.com/en/coins/solana/historical_data" target="_blank" rel="noopener noreferrer">Solana, clôtures USD des 2 et 3 décembre</a>
<details><summary>Passages et périmètre</summary><p>Colonne Close en dollars, dates UTC. Les clôtures sont de 70,46 et 68,79 dollars.</p></details>
</li>
<li id="source-S14">
<span class="source-meta">S14 · CoinGecko · Publication : non précisée · Consulté le : 2026-12-04</span>
<a href="https://www.coingecko.com/en/coins/quantum-resistant-ledger/historical_data" target="_blank" rel="noopener noreferrer">QRL, clôtures USD des 2 et 3 décembre</a>
<details><summary>Passages et périmètre</summary><p>Colonnes Close et Volume, dates UTC. Les clôtures sont de 1,072 et 1,59 dollar. Le volume du 3 décembre était affiché à 48 799 dollars.</p></details>
</li>
<li id="source-S15">
<span class="source-meta">S15 · Dépôt des BIP · Publication : non précisée · Consulté le : 2026-12-04</span>
<a href="https://github.com/bitcoin/bips/blob/master/bip-0148.mediawiki" target="_blank" rel="noopener noreferrer">BIP 148, signalement obligatoire de SegWit</a>
<details><summary>Passages et périmètre</summary><p>Conditions de rejet des blocs pour les nœuds appliquant la proposition et date prévue du 1er août 2017.</p></details>
</li>
<li id="source-S16">
<span class="source-meta">S16 · Digital Currency Group · Publication : 2017-05-23 · Consulté le : 2026-12-04</span>
<a href="https://dcgco.medium.com/bitcoin-scaling-agreement-at-consensus-2017-133521fe9a77" target="_blank" rel="noopener noreferrer">Accord de New York sur la capacité de Bitcoin</a>
<details><summary>Passages et périmètre</summary><p>Texte de la coalition. Deux changements proposés, liste au 25 mai et puissance de calcul revendiquée par les signataires.</p></details>
</li>
<li id="source-S17">
<span class="source-meta">S17 · Mike Belshe, archive LearnBitcoin · Publication : 2017-11-08 · Consulté le : 2026-12-04</span>
<a href="https://www.learnbitcoin.com/archive/lists/segwit2x/t/2017/segwit2x-final-steps" target="_blank" rel="noopener noreferrer">Suspension de SegWit2x sur sa liste de diffusion</a>
<details><summary>Passages et périmètre</summary><p>Copie du message original de Belshe. Les promoteurs invoquent un consensus insuffisant pour modifier la taille de base des blocs.</p></details>
</li>
<li id="source-S18">
<span class="source-meta">S18 · Blockchain.com · Publication : 2017-08-24 · Consulté le : 2026-12-04</span>
<a href="https://www.blockchain.com/en/explorer/blocks/btc/0000000000000000001c8018d9cb3b742ef25114f27563e3fc4a1902167f9893" target="_blank" rel="noopener noreferrer">Bloc 481 824, activation de SegWit</a>
<details><summary>Passages et périmètre</summary><p>Horodatage et hauteur du bloc désigné pour l’activation sur Bitcoin.</p></details>
</li>
<li id="source-S19">
<span class="source-meta">S19 · Internal Revenue Service · Publication : 2021-04-09 · Consulté le : 2026-12-04</span>
<a href="https://www.irs.gov/pub/irs-wd/202114020.pdf" target="_blank" rel="noopener noreferrer">Note sur la séparation de Bitcoin et Bitcoin Cash</a>
<details><summary>Passages et périmètre</summary><p>Page 2. Le document situe le dernier bloc commun, 478 558, au 1er août 2017 et décrit les chaînes qui en découlent.</p></details>
</li>
<li id="source-S20">
<span class="source-meta">S20 · CoinDesk · Publication : 2026-12-03 · Consulté le : 2026-12-04</span>
<a href="https://www.coindesk.com/daybook-us/2026/12/03/as-bitcoin-wilts-there-s-one-crypto-market-sector-that-s-forging-ahead" target="_blank" rel="noopener noreferrer">Hausse de certains jetons pendant le repli du marché</a>
<details><summary>Passages et périmètre</summary><p>Observation intrajournalière. Les fenêtres de prix de l’article diffèrent des clôtures UTC de CoinGecko.</p></details>
</li>
<li id="source-S21">
<span class="source-meta">S21 · Dépôt des BIP · Publication : non précisée · Consulté le : 2026-12-04</span>
<a href="https://github.com/bitcoin/bips/blob/master/bip-0091.mediawiki" target="_blank" rel="noopener noreferrer">BIP 91, mécanisme de signalement des mineurs</a>
<details><summary>Passages et périmètre</summary><p>Décrit une coordination des mineurs pour le signalement de SegWit en 2017. Le document spécifie la règle et ses seuils.</p></details>
</li>
<li id="source-S22">
<span class="source-meta">S22 · Bitcoin Core · Publication : 2017-08-18 · Consulté le : 2026-12-04</span>
<a href="https://bitcoincore.org/en/2017/08/18/btc1-misleading-statements/" target="_blank" rel="noopener noreferrer">Position de contributeurs de Bitcoin Core sur btc1 et SegWit2x</a>
<details><summary>Passages et périmètre</summary><p>Prise de position contemporaine. Distingue la voie de SegWit et la hausse de la limite de taille proposée dans btc1.</p></details>
</li>
<li id="source-S23">
<span class="source-meta">S23 · Quantum Resistant Ledger · Publication : non précisée · Consulté le : 2026-12-04</span>
<a href="https://docs.theqrl.org/use/wallet/overview/" target="_blank" rel="noopener noreferrer">Documentation sur les signatures XMSS employées par QRL</a>
<details><summary>Passages et périmètre</summary><p>Le projet décrit le schéma à base de hachage et la contrainte d’utilisation unique de chaque indice de signature.</p></details>
</li>
<li id="source-S24">
<span class="source-meta">S24 · NodeWitness · Publication : 2026-12-04 · Consulté le : 2026-12-04</span>
<a href="https://nodewitness.com/en/analysis/bitcoin-quantum-panic-crash-what-moved-on-chain/" target="_blank" rel="noopener noreferrer">Analyse du marché et des blocs du 3 décembre</a>
<details><summary>Passages et périmètre</summary><p>Relevé indépendant de mouvements de pièces selon leur âge et contexte de marché. Ses séries ont leurs propres filtres.</p></details>
</li>
<li id="source-S25">
<span class="source-meta">S25 · Mempool.space · Publication : 2009-12-20 · Consulté le : 2026-12-04</span>
<a href="https://mempool.space/tx/4beb350b2563175427d36c6924bea4faa5fc2f1b251f3ae53e7ba60b3fdc679b" target="_blank" rel="noopener noreferrer">Création de la récompense d’origine au bloc 30 692</a>
<details><summary>Passages et périmètre</summary><p>Transaction de minage enregistrée à 14 h 34 UTC. La sortie publie directement la clé publique et contient 50 BTC.</p></details>
</li>
<li id="source-S26">
<span class="source-meta">S26 · Dépôt des BIP · Publication : non précisée · Consulté le : 2026-12-04</span>
<a href="https://github.com/bitcoin/bips/blob/master/bip-0141.mediawiki" target="_blank" rel="noopener noreferrer">BIP 141, Segregated Witness</a>
<details><summary>Passages et périmètre</summary><p>Règles de poids des blocs et définition des programmes de dépense SegWit, dont les sorties à empreinte de script P2WSH.</p></details>
</li>
<li id="source-S27">
<span class="source-meta">S27 · Mempool.space · Publication : 2026-12-04 · Consulté le : 2026-12-04</span>
<a href="https://mempool.space/tx/c6696bc5426ae723a204c4fd935a0f9a4a8b01d68b0de20296027ee8b6f8fdfb" target="_blank" rel="noopener noreferrer">Transfert de près de 3 700 BTC au bloc 978 678</a>
<details><summary>Passages et périmètre</summary><p>Une entrée P2PKH et une sortie P2WPKH. Passage du 4 décembre, à distinguer d’une récompense d’origine dépensée pour la première fois.</p></details>
</li>
<li id="source-S28">
<span class="source-meta">S28 · Mempool.space · Publication : 2026-04-20 · Consulté le : 2026-12-04</span>
<a href="https://mempool.space/tx/f2aa2acd9a5254bce142cb1c34dc23484c81c2ccd32b6aa1a6b654c4c73da8c9" target="_blank" rel="noopener noreferrer">Création de la sortie de près de 3 700 BTC en avril 2026</a>
<details><summary>Passages et périmètre</summary><p>La transaction du bloc 945 956 crée les deux sorties issues de la séparation des fonds. L’une est dépensée le 4 décembre.</p></details>
</li>
<li id="source-S29">
<span class="source-meta">S29 · FindSatoshi · Publication : 2026-12-03 · Consulté le : 2026-12-04</span>
<a href="https://findsatoshi.work/cases/early-coins-on-the-move" target="_blank" rel="noopener noreferrer">Table des anciennes récompenses transférées les 3 et 4 décembre</a>
<details><summary>Passages et périmètre</summary><p>Liste publique des transactions candidates. l0g a vérifié chaque transaction retenue via l’API de Mempool.space, du bloc d’origine jusqu’à la nouvelle sortie et à son état de dépense. Périmètre borné au bloc 978 759.</p></details>
</li>
<li id="source-S30">
<span class="source-meta">S30 · Mempool.space · Publication : 2026-12-03 · Consulté le : 2026-12-04</span>
<a href="https://mempool.space/tx/6f892458c3145509e5ac1a4f29355b3dddcca42ef102f027b362b47afe8fc430" target="_blank" rel="noopener noreferrer">Dernier transfert de la série vérifiée du 3 décembre</a>
<details><summary>Passages et périmètre</summary><p>Transaction confirmée dans le bloc 978 656, horodaté à 18 h 28 min 10 s UTC.</p></details>
</li>
<li id="source-S31">
<span class="source-meta">S31 · Mempool.space · Publication : 2026-12-04 · Consulté le : 2026-12-04</span>
<a href="https://mempool.space/tx/8d160262a65455582e2b5c081f9be38f6018de12bc58ae298c271c9e3cfeb1b8" target="_blank" rel="noopener noreferrer">Dernière dépense dans le relevé l0g du 4 décembre</a>
<details><summary>Passages et périmètre</summary><p>Transaction du bloc d’arrêt 978 759 à 14 h 39 min 01 s UTC. Elle consomme une récompense du 24 décembre 2009, inscrite au bloc 31 371.</p></details>
</li>
</ol>
