---
title: "Comment la CAF choisit les allocataires à contrôler"
seoTitle: "CAF : le nouvel algorithme des contrôles, expliqué sur pièces | l0g"
ogTitle: "La CAF classe les dossiers avant de les contrôler"
description: "Une correction de revenus peut faire monter le score. Le code de la CAF, les chiffres et les recours éclairent le tri des dossiers."
pubDate: "2026-12-28T05:51:00+01:00"
tags: ["France", "Protection sociale", "Algorithmes", "Données personnelles", "Enquête"]
draft: false
ogImage: "/illustrations/news/caf-benefit-checks-v1.jpg"
ogLayout: "immersive"
quickTake: {"fact": "Depuis janvier 2026, la CNAF utilise un nouveau score pour orienter une partie des contrôles des caisses d’allocations familiales.", "importance": "Le code montre que certaines corrections à la baisse d’une déclaration préremplie peuvent faire monter le score, même si le bien-fondé de la correction reste à vérifier.", "uncertainty": "Les pièces publiques consultées documentent les profils classés en tête en simulation. Elles ne donnent pas les taux de contrôle observés par profil en 2026."}
---

**La CAF vous demande de corriger les revenus préremplis s’ils sont faux. Depuis janvier 2026, certaines corrections à la baisse, répétées et non examinées par la cellule chargée de les vérifier, peuvent faire monter le score qui aide les agents à choisir les dossiers à contrôler. Les deux consignes viennent de la même institution. La première sert à calculer la prestation. La seconde vient du code qui classe les dossiers pour un éventuel contrôle.** [S01](#source-S01) [S02](#source-S02) [S10](#source-S10)

*Enquête documentaire l0g · Pièces consultées le 28 décembre 2026.*

## Certaines corrections de revenus relèvent le score

Depuis mars 2025, les caisses d’allocations familiales (CAF) préremplissent une partie des déclarations trimestrielles du revenu de solidarité active (RSA) et de la prime d’activité. Les salaires et certaines prestations arrivent notamment des employeurs et des organismes sociaux. Si un montant est erroné, la CAF invite l’allocataire à le corriger et à joindre un justificatif. La Caisse nationale des allocations familiales (CNAF) a refait son modèle de ciblage pour tenir compte de cette réforme. [S01](#source-S01) [S10](#source-S10)

L’outil, appelé **DMDE 2026** (*datamining données entrantes*), cherche la trace probable d’un trop-perçu, ou *indu*, d’au moins **600 euros**, ayant couru pendant **au moins six mois**. Cette cible était déjà celle de l’ancien modèle. Le nouveau combine deux calculs, pour les périodes avant et après le préremplissage. Leur poids dépend des mois du dossier couverts par chaque régime. La CNAF prévoit la disparition du calcul « avant » en mars 2027. [S01](#source-S01) [S02](#source-S02)

Dans le programme publié pour les périodes préremplies, la variable de signalement reçoit un coefficient de **1,079** environ lorsqu’elle est active. Le code additionne ce coefficient aux autres puis convertit la somme en probabilité estimée. En pratique, cela multiplie par **2,94** le rapport entre la probabilité d’un trop-perçu entrant dans la cible et la probabilité de son absence, toutes choses égales par ailleurs. Sur le même calcul, une valeur hypothétique de **10 %** passe à environ **25 %**. L’effet sur le score combiné dépend ensuite de la période couverte et celui sur le contrôle dépend du choix de la caisse. [S01](#source-S01) [S02](#source-S02)

<figure class="infographic" id="figure-01" style="width:100%;max-width:455px;margin:1.75rem auto 1.55rem;padding-bottom:.45rem">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 262" width="400" height="262" style="display:block;width:100%;height:auto" role="img" aria-labelledby="caf-odds-title caf-odds-desc">
<title id="caf-odds-title">Quand une correction fait monter le score</title>
<desc id="caf-odds-desc">Deux exemples dans le modèle après préremplissage. Une probabilité de départ de 10 % passe à environ 25 %, une autre de 30 % à environ 56 %, les autres variables restant fixes.</desc>
<rect x=".5" y=".5" width="399" height="261" rx="12" fill="var(--color-surface)" stroke="var(--color-line)" />
<path d="M20 100H380M20 160H380" fill="none" stroke="var(--color-line)" />
<path d="M100 110V220M184 110V220M268 110V220M352 110V220" fill="none" stroke="var(--color-line)" />
<path d="M142 135H204M226 194H334" fill="none" stroke="var(--color-line-strong)" stroke-width="2" />
<path d="M195 131l8 4-8 4M325 190l8 4-8 4" fill="none" stroke="var(--color-line-strong)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
<g fill="var(--color-surface)" stroke="var(--color-muted)" stroke-width="1.5">
<circle cx="30" cy="78" r="4.5"/><circle cx="142" cy="135" r="5"/><circle cx="226" cy="194" r="5"/>
</g>
<g fill="var(--color-signal)">
<path d="M189 72l6 6-6 6-6-6zM203 128l7 7-7 7-7-7zM334 187l7 7-7 7-7-7z"/>
</g>
<g font-family="var(--font-read,system-ui,sans-serif)">
<text x="22" y="28" font-size="17" font-weight="600" fill="var(--color-bright)">Quand une correction fait monter le score</text>
<text x="22" y="50" font-size="14.5" fill="var(--color-muted)">Probabilité estimée d’un indu dans la cible</text>
<text x="42" y="83" font-size="14.5" fill="var(--color-muted)">Sans le signalement</text>
<text x="201" y="83" font-size="14.5" fill="var(--color-muted)">Avec le signalement</text>
<text x="22" y="140" font-size="14" fill="var(--color-bright)">Exemple A</text>
<text x="22" y="199" font-size="14" fill="var(--color-bright)">Exemple B</text>
<text x="142" y="123" font-size="14.5" text-anchor="middle" fill="var(--color-muted)">10 %</text>
<text x="203" y="123" font-size="15" text-anchor="middle" fill="var(--color-signal)">≈ 25 %</text>
<text x="226" y="182" font-size="14.5" text-anchor="middle" fill="var(--color-muted)">30 %</text>
<text x="334" y="182" font-size="15" text-anchor="middle" fill="var(--color-signal)">≈ 56 %</text>
<text x="100" y="241" font-size="14.5" text-anchor="middle" fill="var(--color-muted)">0 %</text>
<text x="184" y="241" font-size="14.5" text-anchor="middle" fill="var(--color-muted)">20 %</text>
<text x="268" y="241" font-size="14.5" text-anchor="middle" fill="var(--color-muted)">40 %</text>
<text x="352" y="241" font-size="14.5" text-anchor="middle" fill="var(--color-muted)">60 %</text>
</g>
</svg>
<figcaption>DMDE 2026, modèle après préremplissage. Exemples hypothétiques, arrondis au point. <a href="#source-S01">S01</a> <a href="#source-S02">S02</a>.</figcaption>
</figure>

Le modèle retient aussi le niveau de revenu et les passages successifs dans le RSA. La CNAF indique avoir écarté la nationalité, le genre et le lieu de résidence. La perception d’une prestation liée au handicap a été examinée puis écartée des modèles finaux. La note technique indique par ailleurs que l’apprentissage s’appuie sur **12 000 dossiers** issus d’enquêtes avec contrôles aléatoires. Le calcul part ainsi d’un échantillon sélectionné autrement que par les scores des années précédentes. [S01](#source-S01) [S02](#source-S02) [S03](#source-S03)

## Le score prépare la liste de travail des agents

Le chiffre de **moins de 1 %** avancé par la CNAF prend pour référence **31,5 millions de contrôles en 2024**, dont la grande majorité consistait en rapprochements automatiques de données. Le modèle alors en vigueur a orienté **166 000 contrôles**. Si l’on se limite aux contrôles sur pièces ou sur place menés par les agents, la CNAF donne **6,5 %**. Ces deux chiffres décrivent l’ancien modèle. Le premier situe le tri statistique dans l’ensemble des vérifications. Le second le situe dans le travail des agents. [S01](#source-S01) [S03](#source-S03)

La CNAF rappelle que le contrôle est engagé par un agent. Le Défenseur des droits a regardé comment les caisses s’y prennent. Pour les visites, un responsable peut arbitrer après le classement, notamment selon les contraintes de déplacement. Pour les contrôles sur pièces, la caisse doit vérifier en principe tous les dossiers de la liste définitive, sauf exceptions comme certains contrôles déjà effectués. Cette marge de choix varie selon la manière dont la caisse examine le dossier. Le contrôle peut confirmer les droits, aboutir à un rappel de prestations ou faire apparaître un trop-perçu à rembourser. La qualification de fraude intervient dans une procédure distincte. [S01](#source-S01) [S04](#source-S04) [S09](#source-S09)

## Les mêmes profils remontent dans les simulations

La CNAF reconnaît que les ménages à faibles revenus sont davantage ciblés que les plus aisés. Elle invoque les règles de prestations elles-mêmes. Des revenus faibles et variables peuvent compliquer le calcul des droits, tandis qu’un foyer sans ressources à déclarer présente moins de risque d’erreur sur ce point. Les associations contestent la proportionnalité du tri et soutiennent qu’il crée une discrimination indirecte. Elles demandent au Conseil d’État d’annuler le refus de la CNAF de mettre fin au traitement. Leur mémoire du 30 janvier 2026 discute aussi la version nouvellement déployée. [S01](#source-S01) [S06](#source-S06)

La Quadrature du Net cite une étude interne de la CNAF produite au contentieux. Dans les comparaisons qu’elle rapporte, les bénéficiaires du RSA représentent **13 %** des allocataires en 2024 et **39 % à 41 %** du groupe réunissant les **5 %** des scores les plus élevés dans les simulations du nouveau modèle. Pour les mères isolées, ces proportions sont **14 %** et **37 % à 40 %**. Il s’agit de la composition d’un groupe de scores simulés. Pour savoir combien de personnes ont été contrôlées dans chaque population, il faut suivre les dossiers effectivement retenus par les caisses. [S06](#source-S06) [S07](#source-S07)

Un compte rendu du comité d’éthique de la CNAF donne une autre comparaison. Les familles monoparentales représentaient **43 %** des dossiers parmi les **5 %** de scores les plus élevés de l’ancien modèle, autant dans le nouveau calcul avant préremplissage, et **40 %** dans le calcul après préremplissage. La baisse mesurée porte sur le classement. Les membres du comité demandent de suivre les contrôles une fois le modèle déployé. [S13](#source-S13)

La note de la CNAF prévoit précisément ce suivi, ainsi qu’une comparaison avec une sélection aléatoire et un relevé des dossiers bien classés qui n’ont finalement pas été contrôlés. Le Défenseur des droits recommande aussi de mesurer les erreurs du modèle par groupe. Ces chiffres permettraient de voir si le ciblage repère les trop-perçus recherchés et sur quels ménages il fait peser des vérifications qui aboutissent sans trouver l’indu recherché. [S01](#source-S01) [S04](#source-S04)

## Quand le courrier arrive

Selon des observations du Défenseur des droits, une allocataire contrôlée en février 2018 a vu ses aides suspendues pendant l’instruction. Elle en a reçu les conclusions onze mois après le contrôle. Sa CAF lui reprochait des versements de sa mère qu’elle n’avait pas déclarés. La Défenseure des droits a contesté la qualification de fraude. En juillet 2024, le tribunal judiciaire de Bayonne a validé le recouvrement. Le juge a estimé que les manœuvres délibérées n’étaient pas caractérisées par la caisse et a retenu la répétition des omissions ainsi que les indications du formulaire. [S08](#source-S08)

Dans un autre dossier, la CAF avait estimé qu’un allocataire du RSA s’était remis en couple avec son ex-compagne. Le Défenseur des droits a relevé qu’ils partageaient les charges de la maison dont ils étaient copropriétaires et disposaient chacun de leur espace. Après un nouveau contrôle sur place, la caisse a annulé l’indu et la sanction, puis rétabli ses droits au RSA. Dans ces deux affaires, les pièces décrivent le contrôle et le recours. Le motif qui a déclenché le premier contrôle demeure inconnu. [S08](#source-S08) [S15](#source-S15)

L’allocataire peut demander à sa caisse pourquoi son dossier a été choisi et sur quels documents elle s’appuie. Pour accéder à ses données personnelles ou les faire rectifier, il peut s’adresser à sa caisse ou au délégué à la protection des données de la CNAF. Lorsqu’un traitement algorithmique fonde tout ou partie d’une décision individuelle, le code des relations entre le public et l’administration prévoit une information explicite et, sur demande, la communication de ses principales caractéristiques, sous réserve des secrets protégés. Le Défenseur des droits recommande d’informer l’allocataire dès le ciblage algorithmique. Pour contester un trop-perçu ou une sanction, les voies et délais figurent sur la notification et dépendent de la décision et de la prestation concernée. [S04](#source-S04) [S05](#source-S05) [S09](#source-S09)

Dans une question publiée le 24 décembre, la sénatrice Dominique Santoni demande au gouvernement quand seraient pris les textes d’application de la loi de juin sur les fraudes sociales et fiscales. Elle vise notamment l’accès des agents départementaux chargés du RSA à de nouvelles données. C’est une procédure distincte du DMDE. Elle pose à nouveau une question très concrète. Quand une administration dispose de plus de données pour vérifier un dossier, de quelles informations dispose l’allocataire pour corriger les siennes ? [S11](#source-S11) [S12](#source-S12)

## Limites de l’enquête

Les exports publics permettent de vérifier le sens et l’ampleur de l’effet d’une variable dans le calcul publié. Les documents de la CNAF divergent dans la formulation du seuil appliqué aux corrections. Le programme qui les classe est distinct de celui qui calcule le score et sa consultation n’a pas abouti. Les données individuelles utilisées pour construire le modèle et les résultats des contrôles par profil en 2026 manquent au corpus. Les chiffres de simulation cités viennent des requérants, qui les attribuent à une étude interne de la CNAF. Au 28 décembre, le moteur public des décisions de la justice administrative ne renvoyait aucun résultat pour l’affaire **498440**. [S01](#source-S01) [S02](#source-S02) [S04](#source-S04) [S06](#source-S06) [S07](#source-S07) [S14](#source-S14)

**À lire aussi** · [Corriger une erreur dans un dossier de recouvrement](/posts/ia-recouvrement-4-corriger-dossier/).

## Sources

<ol class="sources-list" role="list">
<li id="source-S01">
<span class="source-meta">S01 · CNAF · Publication: 2026-01-15 · Consulté le: 2026-12-28</span>
<a href="https://www.caf.fr/sites/default/files/medias/cnaf/Note_explicative_datamining.pdf" target="_blank" rel="noopener noreferrer">Note technique de présentation du modèle DMDE 2026</a>
<details><summary>Passages et périmètre</summary><p>P. 3 pour les contrôles de 2024. P. 4–9 pour les réformes, les données, la cible et la coexistence des modèles. P. 11 et 19 pour les corrections. P. 14–15 pour les indicateurs de suivi annoncés.</p></details>
</li>
<li id="source-S02">
<span class="source-meta">S02 · CNAF · Publication: 2026-01-15 · Consulté le: 2026-12-28</span>
<a href="https://www.caf.fr/professionnels/etudes-et-international/donnees-et-outils/modele-de-datamining-donnees-entrantes" target="_blank" rel="noopener noreferrer">Variables et programmes de calcul du score</a>
<details><summary>Passages et périmètre</summary><p>La page répertorie les quatre exports. Dans le <a href="https://www.caf.fr/sites/default/files/medias/cnaf/Professionnels/Etudes_statistiques/modele_datamaning/Programme_3_modele_avec_pre-remplissage.html" target="_blank" rel="noopener noreferrer">Programme 3</a>, la variable de signalement vaut zéro pour la catégorie de référence et ajoute environ 1,079 au total si elle est active. La section de calcul applique la fonction logistique. Le Programme 3 calcule le modèle après préremplissage.</p></details>
</li>
<li id="source-S03">
<span class="source-meta">S03 · CNAF · Publication: 2026-01-15 · Consulté le: 2026-12-28</span>
<a href="https://www.caf.fr/professionnels/presse/publications/transparence-et-garanties-ethiques-autour-de-l-algorithme-d-appui-aux-controles-des-caf" target="_blank" rel="noopener noreferrer">Dossier de presse sur le nouveau ciblage des contrôles</a>
<details><summary>Passages et périmètre</summary><p>Dossier PDF, p. 6–9, notamment la comparaison des parts de contrôles, les variables écartées et la position de la CNAF sur l’intervention de l’agent. Les chiffres p. 7 portent sur 2024.</p></details>
</li>
<li id="source-S04">
<span class="source-meta">S04 · Défenseur des droits · Publication: 2026-04-23 · Consulté le: 2026-12-28</span>
<a href="https://www.defenseurdesdroits.fr/sites/default/files/2026-05/ddd_rapport_fraude-prestations-sociales-2026_20260430_0.pdf" target="_blank" rel="noopener noreferrer">La lutte contre la fraude aux prestations sociales à l’ère de son industrialisation</a>
<details><summary>Passages et périmètre</summary><p>Rapport annoncé le 23 avril. P. 13–14 sur les pratiques de sélection et les consignes nationales. P. 24–28 sur l’information des allocataires. P. 34–40 sur les effets du ciblage et les mesures d’équité. P. 44–46 sur les recours et la motivation des notifications.</p></details>
</li>
<li id="source-S05">
<span class="source-meta">S05 · Légifrance · Date de publication non précisée · Consulté le: 2026-12-28</span>
<a href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000033205535" target="_blank" rel="noopener noreferrer">Obligations d’information prévues à l’article L. 311-3-1 du CRPA</a>
<details><summary>Passages et périmètre</summary><p>Disposition en vigueur depuis le 9 octobre 2016. <a href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000034195881" target="_blank" rel="noopener noreferrer">L’article R. 311-3-1-2</a> précise le contenu communicable. Le dispositif vise une décision individuelle fondée sur un traitement algorithmique, sous la réserve de L. 311-5.</p></details>
</li>
<li id="source-S06">
<span class="source-meta">S06 · Requérants au Conseil d’État · Version du document: 2026-01-30 · Consulté le: 2026-12-28</span>
<a href="https://www.laquadrature.net/wp-content/uploads/sites/8/2026/02/08_LQDN_Cnaf_Observations.pdf" target="_blank" rel="noopener noreferrer">Observations des requérants dans l’affaire 498440</a>
<details><summary>Passages et périmètre</summary><p>Mémoire daté du 30 janvier et publié par les requérants en février. Première page et p. 12–18 sur l’objet du recours et le moyen tiré du nouveau modèle. La pièce 22 est citée dans le bordereau. Le mémoire expose la position d’une partie.</p></details>
</li>
<li id="source-S07">
<span class="source-meta">S07 · La Quadrature du Net · Publication: 2026-02-26 · Consulté le: 2026-12-28</span>
<a href="https://www.laquadrature.net/2026/02/26/notation-des-allocataires-la-cnaf-publie-son-code-mais-omet-lessentiel/" target="_blank" rel="noopener noreferrer">Publication des requérants sur les simulations attribuées à la CNAF</a>
<details><summary>Passages et périmètre</summary><p>La section sur la persistance du ciblage détaille les comparaisons concernant le RSA et les mères isolées. Les chiffres sont attribués à une étude interne de la CNAF. Le texte émane d’une partie au contentieux.</p></details>
</li>
<li id="source-S08">
<span class="source-meta">S08 · Défenseur des droits et tribunal judiciaire de Bayonne · Version du document: 2024-07-05 · Consulté le: 2026-12-28</span>
<a href="https://juridique.defenseurdesdroits.fr/index.php?id=51449&amp;lvl=notice_display&amp;opac_view=-1" target="_blank" rel="noopener noreferrer">Jugement du 5 juillet 2024 sur la contestation de dettes auprès de la CAF</a>
<details><summary>Passages et périmètre</summary><p>Date du jugement, consulté via la notice et le résumé du Défenseur des droits. Les <a href="https://juridique.defenseurdesdroits.fr/doc_num.php?explnum_id=22186" target="_blank" rel="noopener noreferrer">observations du 27 mars 2024</a> retracent le contrôle, la suspension et les démarches de l’allocataire, p. 1–3. Elles défendent un point de vue distinct de celui retenu par le tribunal.</p></details>
</li>
<li id="source-S09">
<span class="source-meta">S09 · CAF · Date de publication non précisée · Consulté le: 2026-12-28</span>
<a href="https://www.caf.fr/allocataires/actualites/la-caf-et-vous/tout-savoir-sur-les-controles-la-caf" target="_blank" rel="noopener noreferrer">Les contrôles de la CAF et les droits des allocataires</a>
<details><summary>Passages et périmètre</summary><p>Sections sur le déroulement et les résultats des contrôles. La page <a href="https://www.caf.fr/allocataires/la-caf-et-vos-donnees-personnelles" target="_blank" rel="noopener noreferrer">La CAF et vos données personnelles</a> indique comment demander l’accès à ses données et leur rectification auprès de sa caisse ou du délégué à la protection des données.</p></details>
</li>
<li id="source-S10">
<span class="source-meta">S10 · CAF · Date de publication non précisée · Consulté le: 2026-12-28</span>
<a href="https://caf.fr/professionnels/actualites/retrouvez-ici-toutes-les-questions-reponses-liees-aux-declarations-trimestrielles-pre-remplies" target="_blank" rel="noopener noreferrer">Questions-réponses sur les déclarations trimestrielles préremplies</a>
<details><summary>Passages et périmètre</summary><p>Le guide décrit la vérification des revenus préremplis, la correction et l’envoi du justificatif. L’application nationale en mars 2025 est datée dans la note technique (S01).</p></details>
</li>
<li id="source-S11">
<span class="source-meta">S11 · Journal officiel · Publication: 2026-06-26 · Consulté le: 2026-12-28</span>
<a href="https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000054309429" target="_blank" rel="noopener noreferrer">Loi du 25 juin 2026 relative à la lutte contre les fraudes sociales et fiscales</a>
<details><summary>Passages et périmètre</summary><p>Article 3, accès aux données pour des missions de contrôle, et dispositions relatives aux agents départementaux. Le <a href="https://www.senat.fr/application-des-lois/pjl25-024.html" target="_blank" rel="noopener noreferrer">suivi du Sénat au 30 novembre</a> distingue les dispositions légales des textes d’application attendus.</p></details>
</li>
<li id="source-S12">
<span class="source-meta">S12 · Sénat · Publication: 2026-12-24 · Consulté le: 2026-12-28</span>
<a href="https://www.senat.fr/questions/base/2026/qSEQ261211380.html" target="_blank" rel="noopener noreferrer">Question écrite de Dominique Santoni sur le retard des décrets</a>
<details><summary>Passages et périmètre</summary><p>Question 11380 sur la mise en œuvre de la loi de juin, notamment pour le contrôle du RSA par les départements. Elle porte sur les moyens de contrôle et ne documente pas un changement du modèle DMDE.</p></details>
</li>
<li id="source-S13">
<span class="source-meta">S13 · CNAF · Version du document: 2025-11-20 · Consulté le: 2026-12-28</span>
<a href="https://www.caf.fr/sites/default/files/medias/cnaf/Professionnels/Nous_connaitre/comite_d_ethique/041125_CR_GT_comite_ethique.pdf" target="_blank" rel="noopener noreferrer">Compte rendu du groupe de travail du comité d’éthique du 4 novembre 2025</a>
<details><summary>Passages et périmètre</summary><p>P. 4–5. Comparaison de la part de familles monoparentales au sein des scores les plus élevés et discussion des données de suivi à collecter après déploiement.</p></details>
</li>
<li id="source-S14">
<span class="source-meta">S14 · Justice administrative · Date de publication non précisée · Consulté le: 2026-12-28</span>
<a href="https://opendata.justice-administrative.fr/recherche" target="_blank" rel="noopener noreferrer">Moteur des décisions publiques de la justice administrative</a>
<details><summary>Passages et périmètre</summary><p>Recherche par numéro 498440. Aucun résultat à la date de consultation. Le moteur renseigne les décisions publiées.</p></details>
</li>
<li id="source-S15">
<span class="source-meta">S15 · Défenseur des droits · Publication: 2024-09-02 · Consulté le: 2026-12-28</span>
<a href="https://juridique.defenseurdesdroits.fr/index.php?id=51848&amp;lvl=notice_display" target="_blank" rel="noopener noreferrer">Règlement amiable RA-2024-076 sur la reprise présumée d’une vie commune</a>
<details><summary>Passages et périmètre</summary><p>Notice du règlement amiable. Le Défenseur des droits retrace le nouveau contrôle sur place, l’annulation de l’indu et de la pénalité, et le rétablissement du RSA.</p></details>
</li>
</ol>
