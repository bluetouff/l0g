---
title: "Si Bitcoin se divise, qui choisit pour les clients de BlackRock ?"
seoTitle: "Bitcoin postquantique et le choix de BlackRock pour IBIT | l0g"
ogTitle: "Bitcoin, le dilemme de BlackRock"
description: "Deux projets pour protéger Bitcoin du risque quantique. Chez BlackRock, une clause d’IBIT donne le dernier mot au sponsor du fonds en cas de scission."
pubDate: "2026-12-13T18:43:00+01:00"
tags: ["Bitcoin", "Cryptographie postquantique", "BlackRock", "ETF", "Gouvernance", "Hashcover", "SHRINCS"]
draft: false
ogImage: "/illustrations/news/bitcoin-shrincs-hashcover-2026-12-13.jpg"
ogLayout: "immersive"
quickTake:
  fact: "Le contrat d’IBIT donne à son sponsor le pouvoir de choisir le réseau de référence du fonds si deux versions incompatibles de Bitcoin coexistent."
  importance: "Même sur une chaîne unique, un retard de transfert peut suffire à creuser l’écart entre le cours de la part et la valeur des bitcoins du fonds."
  uncertainty: "Les deux projets sont en discussion. Le risque d’une scission dépendrait des règles finalement retenues et de leur adoption."
---

À la page 25 du contrat qui régit le produit bitcoin de BlackRock, une petite phrase règle une question sur laquelle les utilisateurs de Bitcoin pourraient se déchirer pendant des années. Si deux réseaux incompatibles coexistent, lequel aura le droit de s’appeler Bitcoin ? Les épargnants qui ont acheté des parts de son fonds coté, l’iShares Bitcoin Trust ETF (IBIT), ont déjà délégué cette décision. [S01](#source-S01)

Ils l’ont confiée à iShares Delaware Trust Sponsor LLC, la société du groupe BlackRock qui pilote le fonds. Elle devra apprécier de bonne foi quel réseau la communauté reconnaît comme Bitcoin. Elle pourra tenir compte des mineurs, des développeurs, des entreprises et des utilisateurs. **Elle pourra aussi se tromper.** Dans son rapport annuel, le fonds prévient que la branche retenue pourrait finir par valoir moins que l’autre. En vertu de la politique qu’il y décrit, il renoncerait irrévocablement aux droits sur l’actif écarté. Le porteur de parts pourrait donc voir prospérer sur son écran le bitcoin que son fonds a écarté. [S01](#source-S01) [S02](#source-S02) [S03](#source-S03)

En 2017, la communauté s’est déchirée sur la taille des blocs. [S07](#source-S07) Les projets de protection de Bitcoin publiés les 7 et 11 décembre posent une question beaucoup plus personnelle. Une personne qui possède toujours sa clé pourra-t-elle encore s’en servir si, quelque part dans le monde, quelqu’un réussit à en imiter une autre ? [S14](#source-S14) [S19](#source-S19)

Les deux équipes cherchent à faire évoluer Bitcoin en gardant un seul registre commun. La scission envisagée par les juristes d’IBIT est un scénario extrême. Un autre risque se présente bien avant, dès que les institutions veulent déplacer leurs fonds en même temps que leurs clients et que chacun attend que l’autre soit prêt. [S02](#source-S02) [S04](#source-S04) [S23](#source-S23)

## Les 50 bitcoins dont le secret tient encore

Le 20 décembre 2009, un mineur gagne 50 BTC en produisant le bloc 30 692. Pendant près de dix-sept ans, tout le monde peut lire dans le registre la clé publique qui sert à vérifier sa signature. Le 3 décembre dernier, à 4 h 27 UTC, cette récompense est dépensée avec quatre minuscules montants. La transaction regroupe le tout, frais déduits, sous une seule nouvelle condition. [S11](#source-S11) [S12](#source-S12)

Nous avons rouvert la transaction de [notre enquête sur les anciennes clés](/posts/bitcoin-anciennes-cles-migration/). Au relevé du 13 décembre, les fonds sont toujours là. Quiconque veut savoir comment les dépenser se heurte désormais à une suite de caractères, l’empreinte d’un petit programme. Le registre conserve cette empreinte pour vérifier le programme quand il sera présenté. Son contenu reste invisible dans cette transaction. Même une lecture attentive de la chaîne laisse donc en suspens la question la plus intéressante. Quelle protection le détenteur a-t-il choisie ? [S12](#source-S12) [S13](#source-S13) [S28](#source-S28)

C’est toute la distance entre cacher une clé et changer la manière de signer. Un jour, il faudra bien présenter les preuves exigées pour dépenser la nouvelle [sortie de transaction](/glossaire/utxo/). Si une clé apparaît à ce moment-là, sa résistance importe encore. Le changement de format observé le 3 décembre dit aussi peu des intentions du signataire que de son identité. [S13](#source-S13) [S15](#source-S15)

## Une alerte sur l’IA précipite le chantier quantique

Le soir même, neuf développeurs annoncent qu’ils font des [signatures postquantiques](/glossaire/cryptographie-postquantique/) leur priorité. Ils visent des propositions écrites pour la fin janvier 2027, signent en leur nom et renvoient l’adoption aux utilisateurs. Le calendrier s’est accéléré après une alerte des autorités américaines. Rien ne relie publiquement cette annonce au mouvement des 50 BTC. [S04](#source-S04) [S12](#source-S12)

Le 5 décembre, Anthropic et OpenAI disent avoir trouvé séparément, en testant des modèles encore inédits, des faiblesses mathématiques dans des systèmes qui protègent Internet. Les deux laboratoires écartent une menace immédiate pour le public et précisent que les normes postquantiques du NIST échappent à ces découvertes. Leur communiqué laisse ouverte la question du coût d’une attaque contre la courbe de Bitcoin, secp256k1, dont le nom n’y figure d’ailleurs pas. [S09](#source-S09)

Pourquoi envisager une défense contre un ordinateur quantique si l’alerte vient d’une IA ? Le cryptographe Tim Ruffing explique le 12 décembre qu’il prend au sérieux l’hypothèse d’une avancée mathématique exploitable sur des ordinateurs ordinaires. Même en supposant la première attaque très chère, une partie du travail pourrait resservir pour d’autres clés. On ignore quelle part. Difficile, dans ces conditions, de fixer un montant en dessous duquel un portefeuille serait tranquille. [S10](#source-S10)

La [vidéo de Crypto Flash](https://www.youtube.com/watch?v=XH0ZD4EH0RQ) qui a motivé cette enquête oppose deux projets. Les textes permettent de situer précisément leur désaccord. Les deux camps veulent donner à Bitcoin une autre façon de vérifier un paiement. Ils se séparent au moment de décider qui pourra continuer à utiliser les anciennes méthodes. [S08](#source-S08) [S14](#source-S14) [S19](#source-S19)

## Une clé de secours imposée par les circonstances

Imaginons un portefeuille qui prépare une adresse pour recevoir un paiement. Il pourrait inscrire deux façons de dépenser l’argent reçu. Au quotidien, le propriétaire signerait avec une clé sur l’appareil qu’il a sous la main. En cas de problème, il pourrait suivre une seconde procédure, plus lourde. Le payeur enverrait les fonds vers une seule adresse. Les deux possibilités seraient inscrites dès le départ dans l’empreinte commune, un peu comme deux clauses d’un contrat dont chacune suffirait à libérer les fonds. [S14](#source-S14) [S15](#source-S15)

Dans le projet publié le 7 décembre par Antoine Poinsot et neuf autres développeurs, la voie courante utiliserait P-521. Cette courbe elliptique plus grande permet de garder des signatures relativement courtes et certaines habitudes très pratiques, comme la possibilité de produire de nouvelles adresses de réception sans confier les clés privées au serveur qui les distribue. Elle reste vulnérable en principe à un ordinateur quantique assez puissant. [S14](#source-S14) [S16](#source-S16)

La seconde voie repose sur SHRINCS. Pour contrôler la signature, le logiciel recalcule des empreintes numériques avec SHA-256, une fonction que Bitcoin emploie déjà. Les auteurs cherchent ainsi à préserver la capacité de payer même si les mathématiques des courbes elliptiques venaient à céder. Après les premières objections, l’équipe a amendé le projet le 8 décembre. Une signature avec la courbe actuelle peut s’ajouter à P-521. Elle ne suffit jamais seule dans ce nouveau format. [S14](#source-S14) [S18](#source-S18) [S21](#source-S21)

Reste la clause qui fâche. Les développeurs envisagent une clé publique témoin, construite pour que personne ne soit censé connaître le secret qui lui correspond. Si quelqu’un parvenait à signer pour cette clé P-521 et à faire inscrire la dépense témoin dans la chaîne, les règles prévues par le projet condamneraient, pour toutes les sorties de ce nouveau type, les voies qui reposent uniquement sur des courbes. Les voies exigeant SHRINCS resteraient ouvertes, y compris celles qui demandent aussi une signature classique. [S14](#source-S14) [S17](#source-S17) [S18](#source-S18)

<figure class="infographic" id="figure-01" style="width:100%;max-width:436px;margin:2.1rem auto 2.45rem;padding-bottom:.35rem">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 253" style="display:block;width:100%;height:auto" role="img" aria-labelledby="pq-1-fr-title pq-1-fr-desc">
<title id="pq-1-fr-title">Une dépense témoin peut fermer une voie</title>
<desc id="pq-1-fr-desc">Après le déclenchement de Tripwire, seul le chemin qui exige SHRINCS reste utilisable dans cet exemple.</desc>
<rect x="1" y="1" width="398" height="251" rx="15" fill="var(--color-surface)" stroke="var(--color-line-strong)"/>
<g font-family="var(--font-read,system-ui,sans-serif)" font-weight="400" stroke-linecap="round" stroke-linejoin="round">
<text x="18" y="28" text-anchor="start" font-size="15.5" fill="var(--color-bright)">Une dépense témoin peut fermer une voie</text>
<text x="18" y="50" text-anchor="start" font-size="13.1" fill="var(--color-muted)">Projet du 7 décembre 2026 · après déclenchement</text>
<path d="M70 137H94Q108 137 108 123V104Q108 90 122 90H214" fill="none" stroke="var(--color-amber)" stroke-width="1.5"/>
<path d="M70 137H94Q108 137 108 151V170Q108 184 122 184H320" fill="none" stroke="var(--color-signal)" stroke-width="1.6"/>
<path d="M252 90H308Q322 90 326 95" fill="none" stroke="var(--color-muted)" stroke-width="1.1" stroke-dasharray="3 5"/>
<circle cx="49" cy="137" r="21" fill="var(--color-surface)" stroke="var(--color-topic-blue)" stroke-width="1.25"/>
<circle cx="49" cy="137" r="16" fill="var(--color-surface)" stroke="var(--color-topic-blue)" stroke-width="1.25"/>
<path d="M44 127v20m-3 -18h10c9 0 9 8 0 8h-7h9c9 0 9 8 0 8H41m6 -19v3m5 -3v3m-5 16v3m5 -3v3" fill="none" stroke="var(--color-topic-blue)" stroke-width="1.35"/>
<text x="49" y="177" text-anchor="middle" font-size="13.3" fill="var(--color-paper)">Dépôt</text>
<text x="165" y="79" text-anchor="middle" font-size="13" fill="var(--color-amber)">P-521 seule</text>
<path d="M216 90l29 -17" fill="none" stroke="var(--color-accent)" stroke-width="1.8"/>
<circle cx="216" cy="90" r="3" fill="var(--color-surface)" stroke="var(--color-accent)" stroke-width="1.25"/>
<circle cx="249" cy="90" r="3" fill="var(--color-surface)" stroke="var(--color-accent)" stroke-width="1.25"/>
<path d="M228 96l9 9m-9 0 9 -9" fill="none" stroke="var(--color-accent)" stroke-width="1.4"/>
<text x="297" y="78" text-anchor="middle" font-size="13" fill="var(--color-accent)">Fermée</text>
<path d="M232 113v8m-8 9h16m-8 -8l-8 8 8 8 8 -8Z" fill="none" stroke="var(--color-accent)" stroke-width="1.1"/>
<text x="212" y="135" text-anchor="end" font-size="13.2" fill="var(--color-paper)">Tripwire</text>
<text x="166" y="173" text-anchor="middle" font-size="13" fill="var(--color-signal)">SHRINCS</text>
<circle cx="233" cy="184" r="9" fill="var(--color-surface)" stroke="var(--color-signal)" stroke-width="1.25"/>
<path d="M229 184l3 3 6 -7" fill="none" stroke="var(--color-signal)" stroke-width="1.4"/>
<path d="M302 184H320Q330 184 330 174V158m-5 6 5 -6 5 6" fill="none" stroke="var(--color-signal)" stroke-width="1.5"/>
<rect x="310" y="121" width="40" height="32" rx="7" fill="var(--color-signal)" opacity="0.09"/>
<path d="M316 121h28q6 0 6 6v20q0 6 -6 6h-28q-6 0 -6 -6v-20q0 -6 6 -6ZM310 130h40m-33 15h8m12 0h6" fill="none" stroke="var(--color-signal)" stroke-width="1.3"/>
<text x="331" y="111" text-anchor="middle" font-size="13.2" fill="var(--color-paper)">Paiement</text>
<path d="M18 208H382" fill="none" stroke="var(--color-line-strong)" stroke-width="1"/>
<text x="200" y="233" text-anchor="middle" font-size="13.3" fill="var(--color-signal)">Le secours doit être prévu dès le dépôt.</text>
</g>
</svg>
<figcaption style="font-size:.875rem;line-height:1.55">Cas simplifié du projet Poinsot. La règle viserait les branches du nouveau format qui reposent uniquement sur des courbes. Les anciennes adresses resteraient en dehors du dispositif. <a href="#source-S14">S14</a> <a href="#source-S16">S16</a> <a href="#source-S18">S18</a></figcaption>
</figure>

Le propriétaire qui aurait reçu ses fonds sans prévoir de voie de secours utilisable pourrait alors se retrouver bloqué, sa propre clé toujours en main. Et le plus curieux est que Pieter Wuille, l’un des promoteurs de ce dispositif appelé *Tripwire*, doute que le premier à découvrir la faille ait la gentillesse de donner l’alerte. [S16](#source-S16)

Son véritable pari porte sur les éditeurs de portefeuilles. Tant qu’ils peuvent remettre la préparation du secours à plus tard, la solution la plus commode risque de s’installer pour des années. Inscrire la coupure possible dans les règles dès le premier jour leur donne une excellente raison de tester la récupération **avant le premier dépôt**. Si la menace se précise, la communauté pourrait aussi convenir d’une mise à jour qui désactive ces voies sans attendre la dépense témoin. [S16](#source-S16) [S17](#source-S17)

## Hashcover laisse le choix au portefeuille

Le 11 décembre, James O’Beirne et quatre autres contributeurs proposent de laisser P-521 et la coupure automatique de côté. Leur projet, **Hashcover**, reprend le principe du BIP 360, un projet de modification de Bitcoin. Dans ce format, appelé P2MR, on ne peut plus contourner les conditions prévues par le portefeuille en signant directement avec une clé publique visible dès le dépôt, comme le permet Taproot. Il faut satisfaire l’une des conditions inscrites dans l’arbre. [S15](#source-S15) [S19](#source-S19)

Tout dépend alors d’un mot de liaison. Si le propriétaire exige la signature actuelle **et** SHRINCS, quiconque imite la première doit encore fournir la seconde. S’il accepte l’une **ou** l’autre pour se ménager une solution de repli, un voleur capable d’imiter la première choisira tout simplement celle-là. Voilà deux portefeuilles qui pourraient tous les deux annoncer leur compatibilité avec les signatures postquantiques et offrir des protections radicalement différentes. [S19](#source-S19) [S20](#source-S20)

Le texte technique de Hashcover, révisé ce 13 décembre, permet de mesurer le travail qui sépare une idée simple d’un paiement accepté. La plus petite signature SHRINCS dépasse de 28 octets la limite de 520 applicable à un élément de données dans le langage de dépense concerné. Les auteurs proposent de porter cette limite à 6 000 octets pour les programmes qui utilisent les nouvelles instructions. Puis il faut que les ordinateurs qui se transmettent les paiements acceptent de les relayer. La version d’essai adapte aussi cette deuxième règle. La date de déploiement reste ouverte. [S20](#source-S20) [S21](#source-S21)

## Le paiement annulé dont la sauvegarde ignore tout

Un exemple suffit à comprendre l’objection de la développeuse Ava Chow. Un appareil signe un paiement. Son propriétaire se ravise et garde la transaction pour lui. L’appareil tombe en panne. Le propriétaire restaure son portefeuille à partir des mots de sauvegarde. Il retrouve son solde au complet. Comment le nouvel appareil pourrait-il deviner que l’ancien a déjà signé ? [S21](#source-S21) [S22](#source-S22)

Avec la version compacte de SHRINCS, chaque signature consomme une possibilité à usage unique. En réutiliser une pour deux messages différents pourrait permettre de fabriquer une fausse signature. L’appareil doit donc mémoriser sa progression avant même de rendre la signature à l’utilisateur. Le registre, lui, ignore tout du paiement resté dans un tiroir. [S21](#source-S21)

Les auteurs ont prévu le cas. Dès que le compteur devient incertain, leur projet impose d’utiliser une autre façon de signer avec la même clé SHRINCS. Elle se passe de compteur et occupe 5 777 octets. [S21](#source-S21) [S29](#source-S29)

<figure class="infographic" id="figure-02" style="width:100%;max-width:436px;margin:2.1rem auto 2.45rem;padding-bottom:.35rem">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 285" style="display:block;width:100%;height:auto" role="img" aria-labelledby="pq-2-fr-title pq-2-fr-desc">
<title id="pq-2-fr-title">SHRINCS après une restauration</title>
<desc id="pq-2-fr-desc">De 548 à 4 619 octets avec compteur et 5 777 sans compteur.</desc>
<rect x="1" y="1" width="398" height="283" rx="15" fill="var(--color-surface)" stroke="var(--color-line-strong)"/>
<g font-family="var(--font-read,system-ui,sans-serif)" font-weight="400" stroke-linecap="round" stroke-linejoin="round">
<text x="18" y="28" text-anchor="start" font-size="15.5" fill="var(--color-bright)">SHRINCS après une restauration</text>
<text x="18" y="50" text-anchor="start" font-size="13.1" fill="var(--color-muted)">Octets par signature · projet du 10 décembre 2026</text>
<path d="M21.0 70V208" fill="none" stroke="var(--color-line-strong)" stroke-width="0.75" stroke-dasharray="2 5"/>
<text x="21.0" y="227" text-anchor="middle" font-size="13.3" fill="var(--color-muted)">0</text>
<path d="M80.4 70V208" fill="none" stroke="var(--color-line-strong)" stroke-width="0.75" stroke-dasharray="2 5"/>
<text x="80.4" y="227" text-anchor="middle" font-size="13.3" fill="var(--color-muted)">1000</text>
<path d="M139.8 70V208" fill="none" stroke="var(--color-line-strong)" stroke-width="0.75" stroke-dasharray="2 5"/>
<text x="139.8" y="227" text-anchor="middle" font-size="13.3" fill="var(--color-muted)">2000</text>
<path d="M199.2 70V208" fill="none" stroke="var(--color-line-strong)" stroke-width="0.75" stroke-dasharray="2 5"/>
<text x="199.2" y="227" text-anchor="middle" font-size="13.3" fill="var(--color-muted)">3000</text>
<path d="M258.6 70V208" fill="none" stroke="var(--color-line-strong)" stroke-width="0.75" stroke-dasharray="2 5"/>
<text x="258.6" y="227" text-anchor="middle" font-size="13.3" fill="var(--color-muted)">4000</text>
<path d="M318.0 70V208" fill="none" stroke="var(--color-line-strong)" stroke-width="0.75" stroke-dasharray="2 5"/>
<text x="318.0" y="227" text-anchor="middle" font-size="13.3" fill="var(--color-muted)">5000</text>
<path d="M377.4 70V208" fill="none" stroke="var(--color-line-strong)" stroke-width="0.75" stroke-dasharray="2 5"/>
<text x="377.4" y="227" text-anchor="middle" font-size="13.3" fill="var(--color-muted)">6000</text>
<rect x="20" y="68" width="248" height="20" rx="2" fill="var(--color-surface)" opacity="1"/>
<rect x="313" y="68" width="67" height="20" rx="2" fill="var(--color-surface)" opacity="1"/>
<text x="21" y="84" text-anchor="start" font-size="13" fill="var(--color-paper)">Avec compteur · minimum</text>
<text x="379" y="84" text-anchor="end" font-size="14" fill="var(--color-signal)">548</text>
<rect x="21" y="93" width="356.4" height="9" rx="2" fill="var(--color-signal)" opacity="0.08"/>
<rect x="21" y="93" width="32.55" height="9" rx="2" fill="var(--color-signal)" opacity="0.92"/>
<rect x="20" y="116" width="248" height="20" rx="2" fill="var(--color-surface)" opacity="1"/>
<rect x="313" y="116" width="67" height="20" rx="2" fill="var(--color-surface)" opacity="1"/>
<text x="21" y="132" text-anchor="start" font-size="13" fill="var(--color-paper)">Avec compteur · maximum</text>
<text x="379" y="132" text-anchor="end" font-size="14" fill="var(--color-topic-blue)">4 619</text>
<rect x="21" y="141" width="356.4" height="9" rx="2" fill="var(--color-topic-blue)" opacity="0.08"/>
<rect x="21" y="141" width="274.37" height="9" rx="2" fill="var(--color-topic-blue)" opacity="0.92"/>
<rect x="20" y="164" width="248" height="20" rx="2" fill="var(--color-surface)" opacity="1"/>
<rect x="313" y="164" width="67" height="20" rx="2" fill="var(--color-surface)" opacity="1"/>
<text x="21" y="180" text-anchor="start" font-size="13" fill="var(--color-paper)">Sans compteur</text>
<text x="379" y="180" text-anchor="end" font-size="14" fill="var(--color-amber)">5 777</text>
<rect x="21" y="189" width="356.4" height="9" rx="2" fill="var(--color-amber)" opacity="0.08"/>
<rect x="21" y="189" width="343.15" height="9" rx="2" fill="var(--color-amber)" opacity="0.92"/>
<path d="M21 208H377" fill="none" stroke="var(--color-line-strong)" stroke-width="1"/>
<path d="M18 240H382" fill="none" stroke="var(--color-line-strong)" stroke-width="1"/>
<path d="M26 257v-4a6 6 0 0 1 12 0v4m-15 0h18v13H23Zm9 5v3" fill="none" stroke="var(--color-signal)" stroke-width="1.2"/>
<text x="53" y="265" text-anchor="start" font-size="12.5" fill="var(--color-paper)">Les deux modes utilisent la même clé publique.</text>
</g>
</svg>
<figcaption style="font-size:.875rem;line-height:1.55">Après une restauration, un compteur incertain impose le mode sans compteur. Le graphique compare la taille des signatures, hors clé publique et reste de la transaction. <a href="#source-S21">S21</a> <a href="#source-S22">S22</a></figcaption>
</figure>

Chow redoute qu’un particulier soucieux de pouvoir restaurer son portefeuille s’acquitte souvent du prix fort, tandis qu’un grand dépositaire capable d’équiper ses propres machines pourrait accéder aux signatures compactes. Même chez ce dernier, il faudrait s’assurer que deux sites de secours ne reprennent jamais le travail au même numéro. La maîtrise de ces sauvegardes deviendrait un avantage concurrentiel pour celui qui garde les clés des autres. [S21](#source-S21) [S22](#source-S22)

Gregory Maxwell soulève le problème inverse le 12 décembre. Si les grandes plateformes préfèrent toutes la formule sans compteur pour leurs retraits courants, elles occuperont une partie de la place dont les autres ont besoin pour mettre leurs bitcoins à l’abri. Il veut conserver une grande courbe en option et refuse une coupure imposée. Le choix de la plateforme pourrait ainsi renchérir la migration de gens qui n’y ont jamais ouvert de compte. Le [poids des transactions](/glossaire/poids-de-transaction/) était au cœur de [notre calcul d’octobre sur la capacité des blocs](/posts/bitcoin-quantique-prix-changement-cles/). [S13](#source-S13) [S23](#source-S23)

## BlackRock peut financer les essais. Qui acceptera les paiements ?

Le 7 décembre, le Bitcoin Security Consortium, dont font partie BlackRock, Coinbase, Fidelity Digital Assets et Strategy, apporte son soutien à l’engagement des développeurs du 3 décembre. Ses membres proposent de financer des travaux, d’examiner les projets et de préparer leurs propres systèmes avec leurs fournisseurs. L’objet de cette lettre mérite qu’on s’y arrête. Elle soutient le travail sur les signatures. Hashcover paraîtra quatre jours plus tard. [S04](#source-S04) [S05](#source-S05) [S19](#source-S19)

Les intérêts des signataires peuvent parfaitement diverger. [Strategy détient des bitcoins pour son propre bilan](/posts/strategy-pari-bitcoin-saylor/). Chez IBIT, le dépositaire protège les clés pour le compte du fonds. Et l’épargnant qui vend une part sur le Nasdaq voudrait surtout récupérer un prix proche de la valeur des bitcoins qu’elle représente. Chacun a de bonnes raisons de réclamer une mise à jour rapide. Le premier à l’essayer avec de l’argent réel assume un risque dont les suivants profiteront s’il découvre un défaut. [S02](#source-S02) [S03](#source-S03) [S05](#source-S05) [S30](#source-S30)

D’où une forme de pouvoir que le décompte des bitcoins détenus mesure mal. Un grand dépositaire peut retarder l’usage d’un format par ses clients, le temps de valider ses procédures. Une plateforme peut rendre le même format banal en le proposant par défaut à chaque retrait. Ces décisions comptent énormément pour la diffusion d’une technique. Elles s’arrêtent à l’ordinateur d’en face, où le logiciel de validation vérifie chaque bloc selon les règles que son opérateur a choisi d’appliquer. [S06](#source-S06) [S16](#source-S16) [S24](#source-S24)

En novembre 2017, les promoteurs de SegWit2x ont fini par suspendre le doublement prévu de la taille de base des blocs, faute d’accord assez large. [La guerre des blocs](/posts/bitcoin-anciennes-cles-migration/) a laissé une leçon embarrassante pour les conseils d’administration. Ils peuvent fixer la date à laquelle leurs équipes seront prêtes. La date à laquelle les autres accepteront le paiement leur échappe. [S07](#source-S07)

## Il suffit qu’un courtier hésite

Pour apprécier le risque, gardons une seule chaîne, des signatures parfaitement sûres et des investisseurs qui veulent vendre. En temps normal, si la part d’IBIT cote assez bas par rapport aux bitcoins du fonds, un intermédiaire peut acheter les parts décotées, en réunir **40 000** et présenter le panier au fonds pour le rachat. Cette faculté appartient aux [participants autorisés](/glossaire/participant-autorise/), des courtiers sous contrat. Ils peuvent recevoir des bitcoins ou le produit de leur vente. Leurs achats en Bourse aident à résorber la décote. [S02](#source-S02) [S03](#source-S03)

Supposons que le dépositaire retarde des transferts pendant le changement de logiciel. Le courtier connaît le prix auquel il peut acheter les parts tout de suite. Il connaît beaucoup moins bien le délai dans lequel il pourra récupérer la contrepartie. Il peut exiger une décote plus forte pour courir le risque, ou s’abstenir. L’épargnant pressé de vendre risque alors de céder sa part à plus bas prix. **Aucune clé n’a cédé dans cet exemple.** [S02](#source-S02)

Le rapport annuel cite les incidents de réseau et les hausses de frais parmi les difficultés qui peuvent décourager cet arbitrage. Une suspension formelle des rachats suppose des circonstances précises, notamment que le sponsor juge la livraison, la cession ou l’évaluation des bitcoins impraticable dans des conditions raisonnables. Une hésitation des courtiers peut suffire à élargir l’écart avant toute décision officielle. La négociation d’une part entre investisseurs et le rachat d’un panier auprès du fonds sont deux opérations distinctes. [S02](#source-S02) [S03](#source-S03)

## Si deux bitcoins gardent des acheteurs

Poussons maintenant le scénario jusqu’à la rupture. Des règles incompatibles débouchent sur deux chaînes durables. La nouvelle adresse de Hashcover est envisagée comme une mise à jour compatible avec les anciens logiciels, un *soft fork*. Le déclenchement de Tripwire dans un réseau qui l’aurait adopté appliquerait une règle déjà prévue. Pour arriver au cas décrit par l’article 5.3 du contrat, il faut ajouter à l’histoire une fracture bien plus profonde. [S01](#source-S01) [S06](#source-S06) [S14](#source-S14) [S20](#source-S20)

Qui possède quoi pendant que le sponsor hésite ? Le rapport annuel d’IBIT envisage que le fonds détienne brièvement les deux actifs. La clause de la page 25 impose au sponsor de respecter les dispositions fiscales du contrat. Or le fonds prévient que le fisc américain pourrait ne pas reconnaître les effets de sa renonciation. Autrement dit, il reste un risque d’impôt aux États-Unis sur un actif dont le porteur ne toucherait jamais le produit. [S01](#source-S01) [S02](#source-S02)

À ce moment-là, trois décisions pourraient partir dans des directions différentes. Le sponsor choisit l’actif qu’IBIT conservera. Coinbase Custody, qui détient les clés, peut suspendre temporairement ses services en cas de bifurcation et choisir les branches prises en charge, avec l’engagement de conserver au minimum le support de l’actif d’origine. Quant à l’indice utilisé pour valoriser les bitcoins du fonds, la politique de CME CF identifie l’actif d’origine par le symbole que les plateformes retenues continuent d’utiliser. [S01](#source-S01) [S02](#source-S02) [S24](#source-S24) [S25](#source-S25)

<figure class="infographic" id="figure-03" style="width:100%;max-width:436px;margin:2.1rem auto 2.45rem;padding-bottom:.35rem">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 264" style="display:block;width:100%;height:auto" role="img" aria-labelledby="pq-3-fr-title pq-3-fr-desc">
<title id="pq-3-fr-title">Deux chaînes, un seul actif dans IBIT</title>
<desc id="pq-3-fr-desc">Cas fictif où le sponsor retient A et les places de marché gardent le symbole BTC pour B.</desc>
<rect x="1" y="1" width="398" height="262" rx="15" fill="var(--color-surface)" stroke="var(--color-line-strong)"/>
<g font-family="var(--font-read,system-ui,sans-serif)" font-weight="400" stroke-linecap="round" stroke-linejoin="round">
<text x="18" y="28" text-anchor="start" font-size="15.5" fill="var(--color-bright)">Deux chaînes, un seul actif dans IBIT</text>
<text x="18" y="50" text-anchor="start" font-size="13.1" fill="var(--color-muted)">Scénario de désaccord · règles au 13 décembre 2026</text>
<path d="M24 128H93Q105 128 105 116V99Q105 87 117 87H166" fill="none" stroke="var(--color-signal)" stroke-width="1.4"/>
<path d="M80 128H93Q105 128 105 140V157Q105 169 117 169H166" fill="none" stroke="var(--color-topic-blue)" stroke-width="1.4"/>
<rect x="21" y="119" width="18" height="18" rx="3" fill="var(--color-surface)" opacity="1"/><path d="M24 120h12q2 0 2 2v12q0 2 -2 2h-12q-2 0 -2 -2v-12q0 -2 2 -2Zm2 5h8m-8 5h5" fill="none" stroke="var(--color-paper)" stroke-width="1.15"/>
<rect x="48" y="119" width="18" height="18" rx="3" fill="var(--color-surface)" opacity="1"/><path d="M51 120h12q2 0 2 2v12q0 2 -2 2h-12q-2 0 -2 -2v-12q0 -2 2 -2Zm2 5h8m-8 5h5" fill="none" stroke="var(--color-paper)" stroke-width="1.15"/>
<rect x="75" y="119" width="18" height="18" rx="3" fill="var(--color-surface)" opacity="1"/><path d="M78 120h12q2 0 2 2v12q0 2 -2 2h-12q-2 0 -2 -2v-12q0 -2 2 -2Zm2 5h8m-8 5h5" fill="none" stroke="var(--color-paper)" stroke-width="1.15"/>
<rect x="122" y="78" width="18" height="18" rx="3" fill="var(--color-surface)" opacity="1"/><path d="M125 79h12q2 0 2 2v12q0 2 -2 2h-12q-2 0 -2 -2v-12q0 -2 2 -2Zm2 5h8m-8 5h5" fill="none" stroke="var(--color-signal)" stroke-width="1.15"/>
<rect x="122" y="160" width="18" height="18" rx="3" fill="var(--color-surface)" opacity="1"/><path d="M125 161h12q2 0 2 2v12q0 2 -2 2h-12q-2 0 -2 -2v-12q0 -2 2 -2Zm2 5h8m-8 5h5" fill="none" stroke="var(--color-topic-blue)" stroke-width="1.15"/>
<circle cx="163" cy="87" r="12" fill="var(--color-surface)" stroke="var(--color-signal)" stroke-width="1.25"/>
<circle cx="163" cy="169" r="12" fill="var(--color-surface)" stroke="var(--color-topic-blue)" stroke-width="1.25"/>
<text x="163" y="92" text-anchor="middle" font-size="13" fill="var(--color-signal)">A</text>
<text x="163" y="174" text-anchor="middle" font-size="13" fill="var(--color-topic-blue)">B</text>
<text x="57" y="156" text-anchor="middle" font-size="13.2" fill="var(--color-muted)">Registre</text>
<text x="57" y="171" text-anchor="middle" font-size="13.2" fill="var(--color-muted)">commun</text>
<path d="M176 87H200m-5 -4 5 4 -5 4" fill="none" stroke="var(--color-signal)" stroke-width="1.2"/>
<path d="M176 169H200m-5 -4 5 4 -5 4" fill="none" stroke="var(--color-topic-blue)" stroke-width="1.2"/>
<text x="211" y="82" text-anchor="start" font-size="13.5" fill="var(--color-signal)">Choix du sponsor</text>
<text x="211" y="100" text-anchor="start" font-size="13.2" fill="var(--color-paper)">Actif retenu par IBIT</text>
<text x="211" y="164" text-anchor="start" font-size="13.5" fill="var(--color-topic-blue)">Symbole BTC conservé</text>
<text x="211" y="182" text-anchor="start" font-size="13.2" fill="var(--color-paper)">Prix suivi par l’indice</text>
<path d="M369 73h9v39q0 16 -14 16h-16m21 59h9v-43q0 -16 -14 -16" fill="none" stroke="var(--color-muted)" stroke-width="1.1"/>
<text x="336" y="135" text-anchor="middle" font-size="16" fill="var(--color-accent)">≠</text>
<path d="M18 202H382" fill="none" stroke="var(--color-line-strong)" stroke-width="1"/>
<text x="200" y="224" text-anchor="middle" font-size="13.3" fill="var(--color-paper)">Un indice jugé peu fiable peut conduire</text>
<text x="200" y="242" text-anchor="middle" font-size="13.3" fill="var(--color-paper)">à une valorisation temporaire de remplacement.</text>
</g>
</svg>
<figcaption style="font-size:.875rem;line-height:1.55">Hypothèse l0g. Le prix de la branche B peut être exact et mal décrire le portefeuille A. Le contrat de garde détermine en outre les services disponibles sur chaque branche. <a href="#source-S01">S01</a> <a href="#source-S02">S02</a> <a href="#source-S03">S03</a> <a href="#source-S24">S24</a> <a href="#source-S25">S25</a></figcaption>
</figure>

Imaginons que les plateformes gardent le symbole BTC pour une branche et que le sponsor estime que l’autre a rallié la communauté. L’indice pourrait donner un prix parfaitement exact pour l’actif que le fonds vient d’écarter. IBIT prévoit une soupape. Si son indice habituel, le CME CF Bitcoin Reference Rate de New York, devient indisponible ou si le sponsor le juge peu fiable, le fonds peut recourir temporairement à une estimation de la juste valeur selon les procédures approuvées par BlackRock Fund Advisors, son administrateur fiduciaire. Reste à trouver une contrepartie prête à livrer l’actif retenu à ce prix. [S02](#source-S02) [S03](#source-S03) [S25](#source-S25)

Un second dépositaire figure bien dans les comptes. Au dernier point publié dans le rapport trimestriel du 6 novembre, le sponsor indiquait qu’il n’envisageait alors de transférer aucun bitcoin à Anchorage Digital Bank. Son nom sur le contrat renseigne sur une option. Pour en mesurer l’utilité pendant une crise, il faudrait connaître le temps nécessaire au transfert et la branche qu’Anchorage accepterait à son tour. [S02](#source-S02) [S03](#source-S03)

## Les clés des absents, le risque de tous

Le conseil consultatif de Coinbase sur le quantique a consacré un rapport aux pièces abandonnées, en examinant les compromis possibles entre le gel et le maintien des règles actuelles. Les projets de décembre offrent de nouvelles destinations à ceux qui peuvent encore signer. Les restrictions sur les anciennes signatures et les preuves de récupération relèvent d’un autre texte, le BIP 361, toujours à l’état de projet. Le détenteur des 50 BTC de 2009 a pu choisir de déplacer ses fonds. Sur les pièces restées immobiles, la chaîne garde le même silence pour une clé perdue et pour un propriétaire qui attend. [S11](#source-S11) [S12](#source-S12) [S14](#source-S14) [S19](#source-S19) [S26](#source-S26) [S27](#source-S27)

Dans son rapport trimestriel, IBIT décrit le risque qui subsisterait même après une migration exemplaire. Un vol massif ailleurs sur le réseau pourrait miner la confiance dans Bitcoin et faire baisser la part alors que les bitcoins du fonds seraient tous intacts. On comprend mieux pourquoi de grandes institutions ont intérêt à payer pour des logiciels dont se serviront aussi des inconnus qui ne sont pas leurs clients. [S03](#source-S03) [S05](#source-S05)

Pour juger leur préparation, je voudrais voir le résultat d’un exercice assez simple à raconter. À l’ouverture du Nasdaq, un courtier présente un panier au rachat. Le dépositaire vient de restaurer son système de signature à partir d’une sauvegarde. L’indice donne un prix. **Quel bitcoin le courtier reçoit-il, et quand ?** Toute la différence entre posséder une clé et pouvoir honorer un contrat tient dans la réponse.

## Limites

Situation documentaire au 13 décembre 2026. La dépense témoin, les tailles de signature et les clauses d’IBIT sont vérifiables. Les cas de restauration, de retard et de scission sont des scénarios. Les documents consultés laissent ouvertes les procédures internes de migration des dépositaires et les conditions finales d’activation. Les règles d’IBIT sont propres à ce produit américain. Les chiffres de taille excluent le reste de la transaction et les frais dépendront aussi de la demande d’espace.

## Sources

<ol class="sources-list" role="list">
<li id="source-S01">
<span class="source-meta">S01 · iShares Bitcoin Trust ETF · Publication : 2025-07-02 · Consulté le : 2026-12-13</span>
<a href="https://www.sec.gov/Archives/edgar/data/1980994/000143774925022009/ex_835747.htm" target="_blank" rel="noopener noreferrer">Le pouvoir de choisir le réseau du fonds</a>
<details><summary>Passages et périmètre</summary><p>Contrat du 27 juin déposé le 2 juillet. Définition de fork, § 4.10, p. 23, et § 5.3 (c) et (e), p. 25. Distinguer les options du contrat et la politique d’IBIT en S02.</p></details>
</li>
<li id="source-S02">
<span class="source-meta">S02 · iShares Bitcoin Trust ETF · Publication : 2026-02-27 · Consulté le : 2026-12-13</span>
<a href="https://www.sec.gov/Archives/edgar/data/1980994/000143774926006058/bit20251231_10k.htm" target="_blank" rel="noopener noreferrer">Rapport annuel 2025, garde et risque de scission</a>
<details><summary>Passages et périmètre</summary><p>Items 1 et 1A. Rechercher « Redemptions may be suspended only », « disagree with Shareholders » et « irrevocably abandon ». Le sponsor reconnaît le risque de retenir l’actif le moins valorisé. La section fiscale envisage une détention transitoire des deux actifs et précise les incertitudes sur la renonciation.</p></details>
</li>
<li id="source-S03">
<span class="source-meta">S03 · iShares Bitcoin Trust ETF · Publication : 2026-11-06 · Consulté le : 2026-12-13</span>
<a href="https://www.sec.gov/Archives/edgar/data/1980994/000143774926035539/ibit20260930_10q.htm" target="_blank" rel="noopener noreferrer">Rapport du troisième trimestre 2026</a>
<details><summary>Passages et périmètre</summary><p>Notes aux comptes, paniers et méthode de valorisation. Facteurs de risque, p. 20 et 21, pour les conséquences possibles d’un vol touchant d’autres détenteurs.</p></details>
</li>
<li id="source-S04">
<span class="source-meta">S04 · Pieter Wuille et al. · Publication : 2026-12-03 · Consulté le : 2026-12-13</span>
<a href="https://delvingbitcoin.org/t/joint-statement-on-post-quantum-signature-prioritization/3166" target="_blank" rel="noopener noreferrer">Engagement des neuf développeurs</a>
<details><summary>Passages et périmètre</summary><p>Premier message et signatures. Fin janvier vise les projets de texte soumis à la discussion.</p></details>
</li>
<li id="source-S05">
<span class="source-meta">S05 · Bitcoin Magazine · Publication : 2026-12-07 · Consulté le : 2026-12-13</span>
<a href="https://bitcoinmagazine.com/news/blackrock-coinbase-strategy-back-quantum" target="_blank" rel="noopener noreferrer">La lettre du Bitcoin Security Consortium</a>
<details><summary>Passages et périmètre</summary><p>Déclaration du 7 décembre reproduite dans l’article. Soutien aux essais et à la préparation des systèmes sous réserve de consensus.</p></details>
</li>
<li id="source-S06">
<span class="source-meta">S06 · Bitcoin Developer Guide · Publication : non précisée · Consulté le : 2026-12-13</span>
<a href="https://developer.bitcoin.org/devguide/block_chain.html" target="_blank" rel="noopener noreferrer">Validation des blocs et changement des règles</a>
<details><summary>Passages et périmètre</summary><p>Introduction et « Consensus Rule Changes ». Différence entre compatibilité des blocs et divergence effective des chaînes.</p></details>
</li>
<li id="source-S07">
<span class="source-meta">S07 · Mike Belshe · Publication : 2017-11-08 · Consulté le : 2026-12-13</span>
<a href="https://www.learnbitcoin.com/archive/lists/segwit2x/t/2017/segwit2x-final-steps" target="_blank" rel="noopener noreferrer">Le message qui suspend SegWit2x</a>
<details><summary>Passages et périmètre</summary><p>Premier courriel de la liste archivée. Motif donné par les promoteurs pour suspendre la hausse de capacité.</p></details>
</li>
<li id="source-S08">
<span class="source-meta">S08 · Crypto Flash · Publication : 2026-12-13 · Consulté le : 2026-12-13</span>
<a href="https://www.youtube.com/watch?v=XH0ZD4EH0RQ" target="_blank" rel="noopener noreferrer">Le débat sur les deux projets</a>
<details><summary>Passages et périmètre</summary><p>Transcription automatique française, de 7 min 51 à 16 min 08. Point de départ journalistique. Les textes techniques font foi pour les mécanismes.</p></details>
</li>
<li id="source-S09">
<span class="source-meta">S09 · Anthropic &amp; OpenAI · Publication : 2026-12-05 · Consulté le : 2026-12-13</span>
<a href="https://www.anthropic.com/news/joint-statement-cryptography" target="_blank" rel="noopener noreferrer">Déclaration commune sur les découvertes mathématiques</a>
<details><summary>Passages et périmètre</summary><p>Trois premiers paragraphes. Portée revendiquée, calendrier de divulgation et distinction avec les recherches sur les réseaux euclidiens.</p></details>
</li>
<li id="source-S10">
<span class="source-meta">S10 · Tim Ruffing · Publication : 2026-12-12 · Consulté le : 2026-12-13</span>
<a href="https://delvingbitcoin.org/t/why-bitcoin-needs-to-move-off-secp256k1-quickly/3588" target="_blank" rel="noopener noreferrer">Le coût incertain d’une attaque sur plusieurs clés</a>
<details><summary>Passages et périmètre</summary><p>Premier message. Hypothèses du cryptographe sur le coût marginal et les ordinateurs classiques.</p></details>
</li>
<li id="source-S11">
<span class="source-meta">S11 · mempool.space · Publication : 2009-12-20 · Consulté le : 2026-12-13</span>
<a href="https://mempool.space/tx/4beb350b2563175427d36c6924bea4faa5fc2f1b251f3ae53e7ba60b3fdc679b" target="_blank" rel="noopener noreferrer">Récompense du bloc 30 692</a>
<details><summary>Passages et périmètre</summary><p>Date du bloc en UTC. Première sortie de la transaction de création monétaire, 50 BTC au format P2PK.</p></details>
</li>
<li id="source-S12">
<span class="source-meta">S12 · mempool.space · Publication : 2026-12-03 · Consulté le : 2026-12-13</span>
<a href="https://mempool.space/tx/c123066c94dab16ce63f845ab05623b98543fa2a8882c013a6ee9c37e7813efb" target="_blank" rel="noopener noreferrer">Les cinq entrées de la transaction du bloc 978 573</a>
<details><summary>Passages et périmètre</summary><p>Horodatage du bloc en UTC. La troisième entrée dépense la récompense. Sortie unique P2WSH.</p></details>
</li>
<li id="source-S13">
<span class="source-meta">S13 · BIP 141 · Publication : non précisée · Consulté le : 2026-12-13</span>
<a href="https://github.com/bitcoin/bips/blob/master/bip-0141.mediawiki" target="_blank" rel="noopener noreferrer">Empreinte du programme et poids du bloc</a>
<details><summary>Passages et périmètre</summary><p>Sections P2WSH et Block size. Le programme correspondant à l’empreinte est présenté lors de la dépense.</p></details>
</li>
<li id="source-S14">
<span class="source-meta">S14 · Antoine Poinsot et al. · Publication : 2026-12-07 · Consulté le : 2026-12-13</span>
<a href="https://delvingbitcoin.org/t/design-for-a-bitcoin-cryptography-upgrade/3338" target="_blank" rel="noopener noreferrer">Le projet P-521 et SHRINCS</a>
<details><summary>Passages et périmètre</summary><p>Details, Rationale et modification du 8 décembre. Distinguer les branches hybrides qui exigent SHRINCS des branches limitées aux courbes.</p></details>
</li>
<li id="source-S15">
<span class="source-meta">S15 · BIP 360 · Publication : non précisée · Consulté le : 2026-12-13</span>
<a href="https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki" target="_blank" rel="noopener noreferrer">P2MR, rendre obligatoire le passage par un script</a>
<details><summary>Passages et périmètre</summary><p>Résumé et motivation. Projet portant sur l’exposition prolongée des clés et la suppression du chemin direct de Taproot.</p></details>
</li>
<li id="source-S16">
<span class="source-meta">S16 · Pieter Wuille · Publication : 2026-12-10 · Consulté le : 2026-12-13</span>
<a href="https://delvingbitcoin.org/t/the-need-for-an-expectation-of-ecc-disabling-in-new-output-types/3485" target="_blank" rel="noopener noreferrer">Pourquoi prévoir la coupure dès le dépôt</a>
<details><summary>Passages et périmètre</summary><p>Premier message. Argument de l’auteur sur les incitations des éditeurs et la possibilité d’un nouveau changement de règles.</p></details>
</li>
<li id="source-S17">
<span class="source-meta">S17 · Pieter Wuille · Publication : 2026-06-25 · Consulté le : 2026-12-13</span>
<a href="https://groups.google.com/g/bitcoindev/c/aWYtPLVPZ3U/m/htpzI5r3AgAJ" target="_blank" rel="noopener noreferrer">Origine de la dépense témoin</a>
<details><summary>Passages et périmètre</summary><p>Section Tripwire du message initial. Principe historique de la preuve inscrite dans un bloc. Voir S14 et S18 pour P-521.</p></details>
</li>
<li id="source-S18">
<span class="source-meta">S18 · Bitcoin Optech · Publication : 2026-12-11 · Consulté le : 2026-12-13</span>
<a href="https://bitcoinops.org/en/newsletters/2026/12/11/" target="_blank" rel="noopener noreferrer">Lettre 435, modalités et objections</a>
<details><summary>Passages et périmètre</summary><p>Premier sujet. Clé témoin P-521, révision, options et désaccords. Synthèse technique.</p></details>
</li>
<li id="source-S19">
<span class="source-meta">S19 · James O’Beirne et al. · Publication : 2026-12-11 · Consulté le : 2026-12-13</span>
<a href="https://delvingbitcoin.org/t/hashcover-safeguard-ecc-break-with-mimimal-change/3559" target="_blank" rel="noopener noreferrer">Présentation de Hashcover</a>
<details><summary>Passages et périmètre</summary><p>Philosophy, Details et Roadmap. P2MR et vérification facultative de SHRINCS, sans P-521 ni coupure automatique.</p></details>
</li>
<li id="source-S20">
<span class="source-meta">S20 · Brandon Black · Hashcover · Publication : 2026-12-13 · Consulté le : 2026-12-13</span>
<a href="https://github.com/bitcoin-hashcover/bips/blob/8eb651586306b0163b248c2e5adea75c4aa34e00/bip-checkshrincs.md" target="_blank" rel="noopener noreferrer">Les règles de vérification et de relais</a>
<details><summary>Passages et périmètre</summary><p>Version du 13 décembre. Abstract, Motivation, Backward compatibility et Deployment. Écart calculé en soustrayant 520 de 548. Le plafond de relais diffère du plafond de validation.</p></details>
</li>
<li id="source-S21">
<span class="source-meta">S21 · SHRINCS · Publication : 2026-12-10 · Consulté le : 2026-12-13</span>
<a href="https://github.com/SHRINCS/bips/blob/7bfbd444c4dd8b3899413509b4c0fec5a5c3a1de/bip-XXXX.md" target="_blank" rel="noopener noreferrer">Signature et récupération dans la version 0.2.0</a>
<details><summary>Passages et périmètre</summary><p>Overview, tableau des tailles et On Managing State. Signatures seules. Le paramétrage diffère du standard SLH-DSA. La preuve de sécurité est en cours de travail.</p></details>
</li>
<li id="source-S22">
<span class="source-meta">S22 · Ava Chow · Publication : 2026-12-09 · Consulté le : 2026-12-13</span>
<a href="https://delvingbitcoin.org/t/design-for-a-bitcoin-cryptography-upgrade/3338/113" target="_blank" rel="noopener noreferrer">L’objection sur la garde individuelle</a>
<details><summary>Passages et périmètre</summary><p>Message 113. Difficulté de détecter une restauration et éventuel avantage des équipements spécialisés. Le paiement annulé est un exemple de l0g.</p></details>
</li>
<li id="source-S23">
<span class="source-meta">S23 · Gregory Maxwell · Publication : 2026-12-12 · Consulté le : 2026-12-13</span>
<a href="https://delvingbitcoin.org/t/hashcover-safeguard-ecc-break-with-mimimal-change/3559/12" target="_blank" rel="noopener noreferrer">Les retraits des plateformes pendant la migration</a>
<details><summary>Passages et périmètre</summary><p>Message 12. Risque de concurrence pour l’espace des blocs et arguments pour une grande courbe facultative.</p></details>
</li>
<li id="source-S24">
<span class="source-meta">S24 · Coinbase · iShares · Publication : 2024-08-08 · Consulté le : 2026-12-13</span>
<a href="https://www.sec.gov/Archives/edgar/data/1980994/000143774924025406/ex_709945.htm" target="_blank" rel="noopener noreferrer">Le contrat de services avec Coinbase</a>
<details><summary>Passages et périmètre</summary><p>Pièce 10.1 déposée le 8 août. § 18.1 et annexe A, § 2.3. Conditions de suspension et instructions de retrait, recoupées avec le rapport annuel S02.</p></details>
</li>
<li id="source-S25">
<span class="source-meta">S25 · CF Benchmarks · Publication : 2024-11-04 · Consulté le : 2026-12-13</span>
<a href="https://docs.cfbenchmarks.com/CME%20CF%20Hard%20Fork%20Policy.pdf" target="_blank" rel="noopener noreferrer">CME CF et le symbole de l’actif d’origine</a>
<details><summary>Passages et périmètre</summary><p>Version 7.3, p. 4 et 5. Critères d’une scission et définition de l’actif d’origine. Un indice distinct peut suivre le nouvel actif.</p></details>
</li>
<li id="source-S26">
<span class="source-meta">S26 · BIP 361 · Publication : non précisée · Consulté le : 2026-12-13</span>
<a href="https://github.com/bitcoin/bips/blob/master/bip-0361.mediawiki" target="_blank" rel="noopener noreferrer">Retrait progressif des signatures classiques</a>
<details><summary>Passages et périmètre</summary><p>Résumé, phases A et B. Projet informatif dépendant de l’introduction d’un format postquantique.</p></details>
</li>
<li id="source-S27">
<span class="source-meta">S27 · Coinbase Independent Advisory Board · Publication : non précisée · Consulté le : 2026-12-13</span>
<a href="https://assets.ctfassets.net/sygt3q11s4a9/7j0jOXvCOdiLJrSms8XGZX/efa76ca97fd696fd90e9cef7ec8cb1aa/Quantum_Migration_Abandoned_Coins_V5_8June2026.pdf" target="_blank" rel="noopener noreferrer">La migration et les fonds abandonnés</a>
<details><summary>Passages et périmètre</summary><p>Rapport 2026, p. 2 et 8. Le conseil distingue le chantier technique de la décision collective. Plusieurs compromis sont étudiés.</p></details>
</li>
<li id="source-S28">
<span class="source-meta">S28 · mempool.space · Publication : non précisée · Consulté le : 2026-12-13</span>
<a href="https://mempool.space/api/tx/c123066c94dab16ce63f845ab05623b98543fa2a8882c013a6ee9c37e7813efb/outspend/0" target="_blank" rel="noopener noreferrer">État de la nouvelle sortie</a>
<details><summary>Passages et périmètre</summary><p>Relevé dynamique du 13 décembre vers 17 h 39 UTC. Le champ spent valait false. La réponse peut évoluer.</p></details>
</li>
<li id="source-S29">
<span class="source-meta">S29 · Bitcoin BIPs · Publication : 2026-12-10 · Consulté le : 2026-12-13</span>
<a href="https://github.com/bitcoin/bips/pull/2407" target="_blank" rel="noopener noreferrer">Dépôt de SHRINCS pour examen</a>
<details><summary>Passages et périmètre</summary><p>Demande d’intégration 2407, ouverte à la consultation. Son numéro identifie la demande sur GitHub.</p></details>
</li>
<li id="source-S30">
<span class="source-meta">S30 · Strategy · Publication : 2026-12-07 · Consulté le : 2026-12-13</span>
<a href="https://www.sec.gov/Archives/edgar/data/1050446/000119312526488929/mstr-20261207.htm" target="_blank" rel="noopener noreferrer">Achat de bitcoins par Strategy</a>
<details><summary>Passages et périmètre</summary><p>Annonce du 7 décembre, formulaire 8-K. Illustration d’une acquisition par la société pour son propre compte.</p></details>
</li>
</ol>
