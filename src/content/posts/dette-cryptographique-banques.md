---
title: "Dette cryptographique : combien coûtera la migration post-quantique des banques ?"
seoTitle: "Banques : le coût de la migration post-quantique | l0g"
ogTitle: "La dette cryptographique des banques"
description: "Boston Consulting Group estime la migration des banques à 12 ou 25 milliards de dollars selon le rythme. Un essai sur T2 montre où se joue la dépense."
pubDate: "2027-01-02T00:00:00+01:00"
tags: ["banques", "paiements", "cybersécurité", "cryptographie", "quantique", "BRI"]
draft: false
ogImage: "/illustrations/news/dette-cryptographique-banques-2027-01-02.jpg"
ogLayout: "immersive"
---

**La signature était valide. L’argent, lui, n’a pas bougé. Dans un essai du système de paiement T2 de l’Eurosystème, une instruction de transfert de liquidité signée avec la nouvelle cryptographie a franchi le contrôle de la passerelle. Il manquait encore le certificat correspondant dans le référentiel de T2. Le transfert s’est arrêté avant le règlement, comme le prévoyait l’essai.** [S01](#source-S01)

Le prix du chantier se joue dans cet écart entre un message accepté et de l’argent effectivement transféré. Pour l’industrie bancaire mondiale, Boston Consulting Group (BCG) estime la facture à **environ 12 milliards de dollars avec une transition organisée, contre 25 milliards sur un calendrier resserré**, selon le *Financial Times*. Le cabinet donne deux scénarios pour les banques. Le coût total pour la finance mondiale, opérateurs de marché compris, reste à établir. [S02](#source-S02) [S03](#source-S03)

## Un ordre de paiement voyage avec sa preuve

Sur un canal chiffré, les deux extrémités établissent les secrets nécessaires pour protéger leurs échanges. La signature numérique répond à une autre question. À la réception d’un ordre, elle permet de vérifier son origine et son intégrité à partir d’une clé de vérification reconnue. Le certificat aide à rattacher cette clé à une identité. Enfin, le règlement transfère les fonds entre les comptes des participants, une fois remplis les contrôles du système. La [cryptographie post-quantique](/glossaire/cryptographie-postquantique/) remplace certaines briques de ces protections par des méthodes conçues pour résister aux menaces quantiques connues et utilisables sur des ordinateurs classiques. [S01](#source-S01) [S04](#source-S04) [S05](#source-S05)

<figure style="max-width:450px;margin:1.55rem auto 1.65rem;padding-bottom:0.35rem;">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 390 260" style="width:100%;height:auto;display:block;" role="img" aria-labelledby="pqc-transfer-title pqc-transfer-desc">
<title id="pqc-transfer-title">Un ordre, deux protections</title>
<desc id="pqc-transfer-desc">La banque signe le message. Le canal chiffré le transporte à la passerelle, qui vérifie la signature. L’infrastructure règle le transfert après ses propres contrôles. Les logiciels, les modules de clés et les certificats doivent évoluer avec le flux.</desc>
<rect x="1" y="1" width="388" height="258" rx="13" fill="var(--color-surface)" stroke="var(--color-line-strong)"/>
<g font-family="system-ui, sans-serif" font-weight="400" fill="var(--color-bright)">
<text x="19" y="32" font-size="19">Un ordre, deux protections</text>
<path d="M19 48H371" fill="none" stroke="var(--color-line)"/>
<g text-anchor="middle" font-size="17">
<text x="66" y="72">Banque</text>
<text x="195" y="72">Passerelle</text>
<text x="324" y="72">Infrastructure</text>
</g>
<rect x="62" y="94" width="136" height="57" rx="18" fill="var(--color-topic-blue)" fill-opacity=".08" stroke="var(--color-topic-blue)" stroke-opacity=".53"/>
<path d="M89 110H171M218 110H301" stroke="var(--color-signal)" fill="none" stroke-width="1.7" stroke-linecap="round"/>
<path d="m164 105 6 5-6 5m130-10 6 5-6 5" stroke="var(--color-signal)" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
<g fill="var(--color-surface)" stroke="var(--color-line-strong)">
<circle cx="66" cy="111" r="22"/><circle cx="195" cy="111" r="22"/><circle cx="324" cy="111" r="22"/>
</g>
<g fill="none" stroke="var(--color-signal)" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round">
<path d="M58 121h12l5-5v-15H58z M70 121v-5h5m-13-10h8m-8 5h8"/>
<path d="M188 103h14v16h-14z m-3 4v-7h6m8 0h6v7m0 8v7h-6m-8 0h-6v-7m6-4 3 3 5-6"/>
<path d="M313 107l11-6 11 6zm2 3h18m-15 0v9m6-9v9m6-9v9m-17 2h22"/>
<path d="M122 103h18v13h-18zm0 1 9 6 9-6"/>
</g>
<text x="132" y="141" text-anchor="middle" fill="var(--color-topic-blue)" font-size="16">Canal chiffré</text>
<g text-anchor="middle" fill="var(--color-muted)" font-size="16">
<text x="66" y="172">Signe l’ordre</text>
<text x="195" y="172">Vérifie la preuve</text>
<text x="324" y="172">Règle les fonds</text>
</g>
<path d="M66 180v22m129-22v22m129-22v22" stroke="var(--color-amber)" stroke-opacity=".7" stroke-dasharray="2 3" fill="none"/>
<rect x="11" y="204" width="368" height="43" rx="9" fill="var(--color-amber)" fill-opacity=".065" stroke="var(--color-amber)" stroke-opacity=".54"/>
<path d="M129 206v39m132-39v39" stroke="var(--color-amber)" stroke-opacity=".31" fill="none"/>
<g text-anchor="middle" font-size="16" fill="var(--color-bright)">
<text x="66" y="231">Module de clés</text>
<text x="195" y="231">Vérificateur</text>
<text x="324" y="231">Certificats</text>
</g>
<text x="195" y="196" text-anchor="middle" fill="var(--color-amber)" font-size="15.5" stroke="var(--color-surface)" stroke-width="5" paint-order="stroke">Chantiers liés</text>
</g>
</svg>
<figcaption>Schéma de principe d’un transfert interbancaire, d’après Project Leap, phases 1 et 2. <a href="#source-S04">S04</a> <a href="#source-S01">S01</a></figcaption>
</figure>

Ces fonctions expliquent le déroulé de Project Leap. En 2023, le centre d’innovation de la Banque des règlements internationaux (BRI) a testé la confidentialité des échanges entre deux banques centrales. La deuxième phase, publiée en décembre 2025, s’est concentrée sur les signatures dans un environnement de test existant de T2. Avec la Banque de France, la Banque d’Italie, la Bundesbank, Nexi-Colt et Swift, elle a mobilisé les interfaces des participants, les prestataires réseau et la passerelle de l’infrastructure. Un essai d’interopérabilité entre bibliothèques différentes a réussi. Le certificat manquant dans le référentiel montre le chemin qu’il restait à parcourir jusqu’au règlement. [S01](#source-S01) [S04](#source-S04)

Le rapport livre aussi deux mesures. La vérification d’une signature a pris en moyenne **28,1 millisecondes avec la méthode classique et 209,9 millisecondes avec la méthode post-quantique testée**. Le banc d’essai utilisait des clés générées par logiciel. Il faudra d’autres mesures avec les équipements matériels de protection des clés et sur les différents flux de paiement. Les chiffres portent sur une étape. Pour dimensionner un service, l’exploitant doit encore savoir comment elle se comporte avec les autres contrôles, aux heures de pointe. [S01](#source-S01)

## L’échéance se négocie aussi avec les fournisseurs

Une banque peut connaître les applications dont elle a la charge et dépendre d’un prestataire pour la date de livraison du produit compatible. Si le réseau, le logiciel de signature et le système destinataire évoluent à des rythmes différents, il faut organiser les périodes de coexistence et prouver que les ordres circulent encore entre les participants. Dans Leap, l’équipe jugeait nécessaire de faire évoluer sensiblement le système de test pour accepter des signatures hybrides associant les deux générations. La date de disponibilité d’un composant et celle d’une bascule sûre sont deux jalons distincts. [S01](#source-S01) [S06](#source-S06)

L’Autorité bancaire européenne a reçu les réponses de **85 banques européennes** à son questionnaire d’août et septembre 2026. **66 %** visaient 2030 pour leurs usages critiques ou à haut risque. À la date de l’enquête, **8 %** déclaraient une feuille de route déjà opérationnelle et **73 %** disposaient au mieux d’informations informelles sur le calendrier de leurs fournisseurs. Les réponses décrivent l’état de préparation déclaré. L’écart entre l’objectif et le travail engagé importe davantage qu’une date annoncée seule. [S07](#source-S07)

Pour un exploitant de paiements, le test décisif inclut la reprise. Si une bascule interrompt la chaîne, l’établissement doit savoir quels ordres ont été acceptés, lesquels ont été réglés et lesquels peuvent repartir. Avec une échéance de paiement proche, une file d’ordres en attente peut retarder l’arrivée des fonds dont d’autres participants comptaient se servir. Le risque porte sur la continuité et la synchronisation des règlements, comme dans notre [analyse du bank run informatique](/posts/prochain-bank-run-informatique/). [S06](#source-S06) [S08](#source-S08)

Sur les marchés de titres, un autre risque se loge dans le calendrier. T2S, la plateforme de règlement de titres de l’Eurosystème, conditionne normalement la livraison des titres et le paiement l’un à l’autre lorsqu’ils sont liés. Lors d’une migration, l’exercice de continuité doit donc couvrir les deux côtés de la transaction et les participants qui les alimentent. C’est une conséquence du fonctionnement de T2S. Les mesures de Leap, recueillies sur T2, portent sur un autre système. [S01](#source-S01) [S15](#source-S15)

## La facture augmente quand le renouvellement se transforme en urgence

Le renouvellement normal des équipements et des contrats offre une occasion de migrer. Une banque peut profiter du prochain changement de passerelle pour requalifier le canal, puis faire tester les échanges avec les autres participants. Si le calendrier se resserre, elle peut devoir remplacer un équipement avant la fin de sa durée de service, mobiliser davantage d’équipes au même moment ou faire vivre plus longtemps une solution transitoire quand un fournisseur prend du retard. Même un logiciel facile à mettre à jour peut demander un exercice commun de reprise, avec des créneaux réservés chez plusieurs opérateurs. C’est le mécanisme économique derrière le surcoût possible d’une migration accélérée. [S01](#source-S01) [S06](#source-S06) [S09](#source-S09)

La facture se répartit aussi entre institutions. L’opérateur d’une infrastructure doit financer les changements communs et les essais avec ses participants. Chaque banque doit adapter sa propre connexion. Un fournisseur peut livrer une version à plusieurs clients, tandis que chaque client garde ses interfaces et son calendrier à vérifier. Pour estimer le coût du chantier, il faut séparer le travail commun des adaptations locales, puis repérer la part de la dépense déjà prévue au titre du renouvellement courant. [S01](#source-S01) [S06](#source-S06)

Les estimations de **12 et 25 milliards de dollars** proviennent du même cabinet. Les hypothèses détaillées des deux scénarios bancaires, dont le calendrier chiffré et la part de modernisation qui aurait eu lieu de toute façon, restent absentes des documents publics consultés. BCG a publié séparément un repère général pour les entreprises, de **2,5 % à 5 % d’une année de dépenses informatiques**, pour un investissement ponctuel étalé sur plusieurs années. Ce repère éclaire l’ordre de grandeur proposé par le cabinet. Les dépenses annuelles réelles des banques et le budget des infrastructures communes restent à documenter. [S02](#source-S02) [S03](#source-S03) [S09](#source-S09)

L’administration américaine offre un autre point de comparaison. En juillet 2024, l’OMB et l’ONCD ont estimé à **7,1 milliards de dollars aux prix de 2024** la migration des systèmes fédéraux prioritaires sur **2025–2035**, avec un chiffrage séparé prévu pour les systèmes de sécurité nationale. Le rapport souligne l’incertitude de l’inventaire et la difficulté de dénombrer les équipements à remplacer. Cette estimation éclaire un autre type d’acheteur, dans un périmètre que notre [enquête sur la migration fédérale](/posts/secrets-americains-migration-post-quantique/) détaille. L’additionner à la fourchette bancaire brouillerait la distinction entre administration fédérale et finance mondiale. [S10](#source-S10)

## Trois calendriers se croisent

Le groupe cyber du G7 propose **2030–2032** comme horizon indicatif pour traiter les systèmes financiers les plus critiques et cite **2035** comme repère général de planification. En Europe, les règles techniques de [DORA](/glossaire/dora/) imposent aux entités concernées une politique de mise à jour de la cryptographie selon l’évolution du risque, des mesures d’atténuation et de suivi quand la mise à jour est impossible, ainsi qu’une gestion des clés sur tout leur cycle de vie. Ces obligations de gestion coexistent avec les horizons indicatifs du G7. Le 9 décembre 2026, Frank Elderson a indiqué que la BCE avait engagé des échanges avec les banques pour jauger leur préparation et organiser le suivi prudentiel. [S06](#source-S06) [S08](#source-S08) [S11](#source-S11)

Aux États-Unis, le NIST a publié ses trois premières normes finales en août 2024. Sa grille révisée prévoit désormais le retrait général, après fin **2032**, des mécanismes à clé publique concernés, avec des échéances plus proches selon les usages et des exceptions pour certaines opérations sur des données déjà protégées. Le **30 décembre 2026**, la NSA et quatre autres organismes fédéraux ont réitéré leur appel à accélérer les migrations pour les données et systèmes sensibles. Le programme CNSA 2.0 de la NSA relève, lui, du cadre des systèmes américains de sécurité nationale. Une banque internationale doit lire ces textes en fonction des systèmes qu’elle exploite, des règles qui s’appliquent à elle et des engagements de ses partenaires. [S05](#source-S05) [S12](#source-S12) [S13](#source-S13) [S14](#source-S14)

La dépense la plus durable est celle qui rendra le changement suivant moins lourd. L’[agilité cryptographique](/glossaire/agilite-cryptographique/) consiste à pouvoir remplacer une protection sans reconstruire à chaque fois le système qui l’utilise. Pour une banque, elle se vérifie avec ses partenaires, en suivant un ordre jusqu’au règlement et en répétant la reprise. Tant que ce parcours dépend d’un certificat, d’un équipement ou d’un contrat sans échéance de remplacement maîtrisée, la dette cryptographique reste à payer. [S01](#source-S01) [S06](#source-S06) [S11](#source-S11)

## Sources

<ol class="sources-list" role="list">
<li id="source-S01"><span class="source-meta">S01 · BRI Innovation Hub · Publication : 2025-12-11 · Consulté le : 2027-01-02</span><a href="https://www.bis.org/publications/project-leap-phase-2-quantum-proofing-payment-systems.pdf" target="_blank" rel="noopener noreferrer">Project Leap, phase 2 · Signatures dans un système de paiement</a><details><summary>Passages et périmètre</summary><p>Sections 3 à 5 et graphique 5. Essai sur T2, traitement du message, certificat absent du référentiel, temps de vérification et limites du banc d’essai.</p></details></li>
<li id="source-S02"><span class="source-meta">S02 · Financial Times · Publication : 2026-12-03 · Consulté le : 2027-01-02</span><a href="https://www.ft.com/content/be0d5e23-34eb-475b-aa24-fe9092d4145b" target="_blank" rel="noopener noreferrer">Le coût d’une modernisation accélérée des banques</a><details><summary>Passages et périmètre</summary><p>Les deux montants sont attribués à BCG. Article sur abonnement. Les passages chiffrés ont aussi été consultés en reprise et recoupés via S03.</p></details></li>
<li id="source-S03"><span class="source-meta">S03 · S&amp;P Global Market Intelligence · Publication : 2026-12-14 · Consulté le : 2027-01-02</span><a href="https://www.spglobal.com/market-intelligence/en/news-insights/articles/2026/12/banks-timely-preparation-for-quantum-risk-is-critical-ing-ciso-110589132" target="_blank" rel="noopener noreferrer">Préparation bancaire et deux scénarios de coût de BCG</a><details><summary>Passages et périmètre</summary><p>Passage sur le coût et le rythme de la bascule. S&amp;P Global reprend le chiffrage de BCG cité par le Financial Times.</p></details></li>
<li id="source-S04"><span class="source-meta">S04 · BRI Innovation Hub · Publication : 2023-06-05 · Consulté le : 2027-01-02</span><a href="https://www.bis.org/publications/project-leap-phase-1-quantum-proofing-financial-system" target="_blank" rel="noopener noreferrer">Project Leap, phase 1 · Protection du canal</a><details><summary>Passages et périmètre</summary><p>Expérimentation sur la confidentialité d’échanges entre deux banques centrales. La phase 2 porte sur les signatures.</p></details></li>
<li id="source-S05"><span class="source-meta">S05 · NIST · Publication : 2024-08-13 · Consulté le : 2027-01-02</span><a href="https://csrc.nist.gov/projects/post-quantum-cryptography" target="_blank" rel="noopener noreferrer">Le projet post-quantique et les normes FIPS 203, 204 et 205</a><details><summary>Passages et périmètre</summary><p>La date correspond aux trois normes finales. La grille révisée des transitions est en S12.</p></details></li>
<li id="source-S06"><span class="source-meta">S06 · G7 Cyber Expert Group · Publication : 2026-01-12 · Consulté le : 2027-01-02</span><a href="https://home.treasury.gov/system/files/136/G7-CEG-Quantum-Roadmap.pdf" target="_blank" rel="noopener noreferrer">Feuille de route de la transition pour la finance</a><details><summary>Passages et périmètre</summary><p>Étapes de coordination et de qualification. Page 4 pour le caractère indicatif de l’horizon 2030–2032 pour les systèmes les plus critiques et du repère général 2035.</p></details></li>
<li id="source-S07"><span class="source-meta">S07 · Autorité bancaire européenne · Publication : 2026-11 · Consulté le : 2027-01-02</span><a href="https://eba.europa.eu/sites/default/files/2026-11/828f300c-6a34-45c0-bbad-82ea626bf8fa/Risk%20Assessment%20Report%20-%20Autumn%202026_0.pdf" target="_blank" rel="noopener noreferrer">Rapport des risques bancaires · Préparation post-quantique</a><details><summary>Passages et périmètre</summary><p>Rapport daté de novembre. Pages 41–43, figures 36–40 et commentaire associé. Page 77 pour les dates et la taille de l’échantillon du questionnaire. Les pourcentages cités suivent les agrégats publiés par l’ABE.</p></details></li>
<li id="source-S08"><span class="source-meta">S08 · Union européenne · Publication : 2024-06-25 · Consulté le : 2027-01-02</span><a href="https://eur-lex.europa.eu/eli/reg_del/2024/1774/oj/fra" target="_blank" rel="noopener noreferrer">DORA · Règlement délégué sur la gestion du risque informatique</a><details><summary>Passages et périmètre</summary><p>Articles 6 et 7 sur les contrôles cryptographiques et le cycle de vie des clés. Article 17 sur la gestion des changements et les procédures de repli.</p></details></li>
<li id="source-S09"><span class="source-meta">S09 · Boston Consulting Group · Publication : 2026-12-15 · Consulté le : 2027-01-02</span><a href="https://www.bcg.com/publications/2026/ai-accelerates-post-quantum-cryptography-migration" target="_blank" rel="noopener noreferrer">Estimation générale du coût et dépendances des entreprises</a><details><summary>Passages et périmètre</summary><p>Le repère de 2,5 % à 5 % d’une année de dépenses informatiques repose sur des migrations technologiques comparables. L’investissement est unique et pluriannuel. Cette publication ne détaille pas le modèle bancaire cité en S02.</p></details></li>
<li id="source-S10"><span class="source-meta">S10 · OMB et ONCD · Publication : 2024-07 · Consulté le : 2027-01-02</span><a href="https://bidenwhitehouse.archives.gov/wp-content/uploads/2024/07/REF_PQC-Report_FINAL_Send.pdf" target="_blank" rel="noopener noreferrer">Rapport au Congrès sur le coût de la migration fédérale</a><details><summary>Passages et périmètre</summary><p>Pages 10–12. Estimation initiale en dollars de 2024 pour les systèmes fédéraux prioritaires, incertitude sur le renouvellement des équipements et chiffrage distinct prévu pour la sécurité nationale.</p></details></li>
<li id="source-S11"><span class="source-meta">S11 · BCE · Publication : 2026-12-09 · Consulté le : 2027-01-02</span><a href="https://www.bankingsupervision.europa.eu/press/speeches/date/2026/html/ssm.sp261209~f9285d8a10.en.html" target="_blank" rel="noopener noreferrer">Frank Elderson sur la résilience bancaire et la transition</a><details><summary>Passages et périmètre</summary><p>Discours au Grand Continent Summit. Passages sur les échanges engagés par la supervision bancaire, l’agilité et les investissements pluriannuels.</p></details></li>
<li id="source-S12"><span class="source-meta">S12 · NIST · Publication : non précisée · Consulté le : 2027-01-02</span><a href="https://csrc.nist.gov/projects/crypto-transitions/timelines" target="_blank" rel="noopener noreferrer">Grille révisée de retrait des mécanismes cryptographiques</a><details><summary>Passages et périmètre</summary><p>Grille par mécanisme et usage. Elle distingue retrait, dépréciation et usages hérités sur des informations déjà protégées.</p></details></li>
<li id="source-S13"><span class="source-meta">S13 · ODNI, ONCD, NSA, CISA et NIST · Publication : 2026-12-30 · Consulté le : 2027-01-02</span><a href="https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4687735/usg-follow-up-joint-statement-on-post-quantum-cryptography/" target="_blank" rel="noopener noreferrer">Déclaration commune sur l’accélération de la migration</a><details><summary>Passages et périmètre</summary><p>Recommandations de priorisation pour les informations et systèmes sensibles, avec un régime distinct pour les systèmes de sécurité nationale.</p></details></li>
<li id="source-S14"><span class="source-meta">S14 · NSA · Publication : 2026-10-13 · Consulté le : 2027-01-02</span><a href="https://www.nsa.gov/Cybersecurity/Cybersecurity-Advisories-Guidance/quantum-computing-cybersecurity-preparedness/" target="_blank" rel="noopener noreferrer">Ressources CNSA 2.0 pour les systèmes de sécurité nationale</a><details><summary>Passages et périmètre</summary><p>La liste de la NSA renvoie notamment à la FAQ CNSA 2.0 mise à jour en octobre 2026. Son calendrier concerne le périmètre américain de sécurité nationale.</p></details></li>
<li id="source-S15"><span class="source-meta">S15 · BCE · Publication : 2026-12 · Consulté le : 2027-01-02</span><a href="https://www.ecb.europa.eu/press/intro/publications/pdf/ecb.discl202612.en.pdf" target="_blank" rel="noopener noreferrer">Évaluation des infrastructures T2, TIPS et T2S</a><details><summary>Passages et périmètre</summary><p>Principe 12, section T2S. La BCE décrit le règlement des deux volets, espèces et titres, quand ils sont liés dans une opération de livraison contre paiement.</p></details></li>
</ol>
