---
title: "L’heure des satellites et le prix du secours"
seoTitle: "L’heure des satellites et le prix du secours | l0g"
ogTitle: "L’heure des satellites"
description: "Antennes mobiles, réseaux électriques, marchés. Une enquête sur l’heure que les satellites distribuent et sur le coût d’une référence de secours au sol."
pubDate: "2026-12-25T15:40:00+01:00"
tags: ["Le prix de nos dépendances", "Satellites", "Synchronisation", "Infrastructures", "Résilience"]
draft: false
ogImage: "/illustrations/news/dependances-02-heure-satellite-v1.jpg"
ogLayout: "immersive"
quickTake:
  fact: "En janvier 2016, quinze satellites GPS ont diffusé des paramètres UTC erronés, décalant des horloges d’environ 13 microsecondes."
  importance: "Une référence commune sert à faire alterner les antennes mobiles, à comparer des mesures électriques et à reconstituer la chronologie des ordres en Bourse."
  uncertainty: "Le Royaume-Uni vise une première capacité opérationnelle terrestre en 2027. La continuité dépendra de la desserte et des tolérances de chaque site."
---

*Le prix de nos dépendances · II. Le temps · 2/6. Une enquête en six volets sur les infrastructures invisibles du quotidien. [Lire le premier volet sur les espèces](/posts/le-prix-de-nos-dependances-1-especes/).*

Dans la nuit du 25 au 26 janvier 2016, des récepteurs GPS suivis par l’Institut national américain des normes et de la technologie (NIST) enregistrent la même anomalie. **Quinze satellites** diffusent une correction erronée pour passer de l’heure GPS au temps universel coordonné, l’UTC. Les horloges qui appliquent la correction présentent un écart d’environ **13 microsecondes**. Elles reçoivent toujours le signal et peuvent continuer à distribuer une heure fausse. [S01](#source-S01)

Une microseconde vaut un millionième de seconde. La différence échappe à quiconque regarde l’heure sur son téléphone. Elle compte pour des machines qui doivent déterminer quand émettre un signal, comparer des mesures prises loin les unes des autres ou retracer le passage d’un ordre dans plusieurs systèmes. L’intérêt économique du GPS tient aussi à cette faculté de distribuer une référence commune à des sites dispersés. [S02](#source-S02) [S03](#source-S03)

## Les satellites transportent l’heure

Le Bureau international des poids et mesures (BIPM) calcule l’UTC à partir de comparaisons entre horloges de laboratoires. Les laboratoires entretiennent en continu leurs propres réalisations de cette référence, désignées **UTC(k)**. Le BIPM publie ensuite les écarts entre ces réalisations et l’UTC. À Paris, la réalisation de l’Observatoire porte le nom UTC(OP). [S04](#source-S04) [S05](#source-S05)

Le GPS américain et le système européen Galileo exploitent chacun leur propre échelle de temps et diffusent de quoi la ramener à l’UTC. Au bout de la chaîne, un récepteur tient compte de la propagation du signal et fournit une référence à l’horloge locale. L’équipement qui date un événement ou déclenche une transmission est souvent encore un cran plus loin. La qualité de l’heure dépend alors aussi du chemin entre le récepteur et cet équipement. [S02](#source-S02) [S03](#source-S03) [S06](#source-S06)

<figure class="infographic" id="figure-01" style="width:100%;max-width:480px;margin:2rem auto 1.65rem;padding-bottom:.45rem">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 424 252" role="img" aria-labelledby="time-1-fr-title time-1-fr-desc" style="display:block;width:100%;height:auto">
<title id="time-1-fr-title">De l’UTC à l’équipement</title>
<desc id="time-1-fr-desc">La référence de laboratoire peut arriver à l’horloge du site par satellite ou par une liaison terrestre. En cas de perte de référence, un oscillateur local continue de produire l’heure pendant une durée limitée. Le site distribue l’heure à ses équipements.</desc>
<rect x="1" y="1" width="422" height="250" rx="14" fill="var(--color-surface)" stroke="var(--color-line-strong)"/>
<g font-family="var(--font-read,system-ui,sans-serif)" font-weight="400" stroke-linejoin="round" stroke-linecap="round">
<text x="16" y="28" fill="var(--color-bright)" font-size="17">De l’UTC à l’équipement</text>
<path d="M16 43H408M16 193H408" fill="none" stroke="var(--color-line-strong)" stroke-width="1"/>
<path d="M99 117h34V85h36M133 117v37h36M251 85h38v32h36M251 154h38v-37m31-4 5 4-5 4" fill="none" stroke="var(--color-line-strong)" stroke-width="1.25"/>
<path d="M364 145v50m-4-5 4 5 4-5M244 177h91m-5-4 5 4-5 4" fill="none" stroke="var(--color-signal)" stroke-width="1.2"/>
<circle cx="133" cy="117" r="2" fill="var(--color-muted)"/><circle cx="289" cy="117" r="2" fill="var(--color-muted)"/>
<g fill="none" stroke="var(--color-signal)" stroke-width="1.25">
<rect x="54" y="93" width="35" height="27" rx="4"/><circle cx="71.5" cy="106.5" r="8"/><path d="M71.5 101v6h4m-18 17h27"/>
<path d="M204 67l9 9m-15-3 9 9m-12-3 15-15 9 9-15 15z M193 76l-6-6 7-7 6 6m14 14 6 6 7-7-6-6"/>
<path d="M197 158h13l9-10m-9 10 7 6m-7-6 13-2m-5-7 4-3m-5 18 5 2m2-10h4"/>
<rect x="341" y="94" width="45" height="28" rx="4"/><path d="M347 108h5l4-6 4 12 4-9 3 3h7m5 0h1"/>
</g>
<text x="71" y="141" text-anchor="middle" fill="var(--color-paper)" font-size="14">Référence UTC</text>
<text x="207" y="106" text-anchor="middle" fill="var(--color-paper)" font-size="14">Satellites</text>
<text x="208" y="139" text-anchor="middle" fill="var(--color-paper)" font-size="14">Fibre terrestre</text>
<text x="364" y="141" text-anchor="middle" fill="var(--color-paper)" font-size="14">Horloge du site</text>
<text x="234" y="181" text-anchor="end" fill="var(--color-signal)" font-size="13">Oscillateur local en secours</text>
<text x="16" y="217" text-anchor="start" fill="var(--color-muted)" font-size="13.5">Usages de l’heure distribuée</text>
<text x="408" y="238" text-anchor="end" fill="var(--color-paper)" font-size="14">Antennes mobiles · Capteurs électriques · Marchés</text>
</g>
</svg>
<figcaption style="font-size:.82rem;line-height:1.45;margin-top:.55rem">Chemins de distribution possibles. Une fibre de secours doit conduire à une référence indépendante de l’antenne locale. Schéma l0g d’après le BIPM, le NIST et REFIMEVE.</figcaption>
</figure>

Galileo a connu une perturbation d’une autre nature en juillet 2019. Son rapport de performance retrace une interruption des services initiaux de navigation et de synchronisation, dont la reprise a commencé après environ six jours. Le rétablissement définitif a été annoncé le 22 juillet. L’incident est parti du segment sol pendant une période de redondance réduite. Recevoir plusieurs constellations peut aider quand un fournisseur rencontre un problème de ce type. Au niveau d’un site, un récepteur qui les capte toutes par la même antenne dépend encore de cette antenne. [S02](#source-S02) [S07](#source-S07)

## Une même référence, trois usages

**Télécoms.** Pour certaines fréquences de la 5G, les terminaux et les antennes émettent à tour de rôle sur la même bande. Si des antennes voisines suivent le même découpage du temps, une station évite d’émettre au moment où une autre écoute un téléphone. La décision française encadrant la synchronisation dans la bande **3,4 à 3,8 GHz** en métropole fixe, pour le cadre de référence, une marge de **±1,5 microseconde** par rapport à l’UTC sur les instants de transition entre émission et réception. [S03](#source-S03) [S08](#source-S08)

**Électricité.** RTE utilise des unités de mesure synchronisées pour observer les oscillations entre zones du réseau. Elles donnent notamment l’angle de phase d’une tension, c’est-à-dire la position de cette tension dans son cycle. Sur un réseau à **50 Hz**, une erreur relative de **1 milliseconde** entre deux mesures produit un écart apparent de **18 degrés** entre leurs phases. C’est le résultat du calcul 360 × 50 × 0,001. L’écart affecte la comparaison entre les capteurs. La tension du réseau, elle, suit toujours sa dynamique physique. [S02](#source-S02) [S09](#source-S09)

**Marchés.** Un [horodatage](/glossaire/horodatage/) sert à reconstituer la chronologie d’ordres, de modifications et d’annulations enregistrés par différents systèmes. Les dispositions européennes sur les horloges, applicables depuis le **2 mars 2026**, fixent, pour les membres, participants ou utilisateurs de plateformes qui pratiquent le trading algorithmique à haute fréquence, un écart maximal de **100 microsecondes** à l’UTC et une granularité de **0,1 microseconde** ou plus fine. La granularité est le plus petit pas que l’enregistrement sait afficher. Une marque peut donc comporter des décimales très fines alors que l’horloge qui la produit s’est décalée. Le texte exige une traçabilité à l’UTC. Il autorise la synchronisation à partir d’un signal satellitaire si l’écart à l’UTC est pris en compte et retiré de l’horodatage. [S10](#source-S10)

## Après la perte du signal, la marge s’épuise

Lorsqu’il perd sa référence, un site équipé pour le *maintien autonome* (*holdover*) continue à produire son heure à partir de son oscillateur local. Le temps disponible dépend de la dérive de cet oscillateur, de l’écart de départ et de l’erreur tolérée par l’usage. Dans un exemple publié par le NIST, une horloge au rubidium préalablement réglée sur le GPS est restée synchronisée à une microseconde près pendant environ **73 heures** après la déconnexion de l’antenne. Ce résultat appartient à l’équipement et aux conditions de l’essai. [S02](#source-S02)

À tolérance et écart de départ égaux, une dérive plus lente donne davantage de temps pour rétablir l’arrivée d’une référence. Le graphique prend **100 microsecondes** comme point de comparaison avec le cas financier. Il représente des dérives constantes choisies pour le calcul, sans tenir compte des autres erreurs de la chaîne. Un autre problème se pose si le signal continue d’arriver avec une correction fausse. Avant de passer sur sa réserve locale, le site doit encore détecter que la référence est devenue douteuse. [S01](#source-S01) [S02](#source-S02) [S10](#source-S10)

<figure class="infographic" id="figure-02" style="width:100%;max-width:480px;margin:2rem auto 1.65rem;padding-bottom:.45rem">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 424 277" role="img" aria-labelledby="time-2-fr-title time-2-fr-desc" style="display:block;width:100%;height:auto">
<title id="time-2-fr-title">Combien de temps avant 100 µs d’écart ?</title>
<desc id="time-2-fr-desc">Sur deux axes logarithmiques, le modèle à dérive constante part d’un écart initial nul. À 1 partie par million, l’écart atteint 100 microsecondes à 100 secondes. À 0,01 partie par million, il l’atteint à 10 000 secondes.</desc>
<rect x="1" y="1" width="422" height="275" rx="14" fill="var(--color-surface)" stroke="var(--color-line-strong)"/>
<g font-family="var(--font-read,system-ui,sans-serif)" font-weight="400" stroke-linejoin="round" stroke-linecap="round">
<text x="16" y="28" fill="var(--color-bright)" font-size="17">Combien de temps avant 100 µs d’écart ?</text>
<path d="M16 42H408" fill="none" stroke="var(--color-line-strong)" stroke-width="1"/>
<path d="M18 60h16" stroke="var(--color-signal)" stroke-width="1.6"/><path d="M215 60h16" stroke="var(--color-amber)" stroke-width="1.6" stroke-dasharray="4 3"/>
<text x="42" y="65" text-anchor="start" fill="var(--color-paper)" font-size="13.2">1 ppm · 1 min 40 s</text>
<text x="239" y="65" text-anchor="start" fill="var(--color-paper)" font-size="13.2">0,01 ppm · 2 h 46 min 40 s</text>
<text x="16" y="90" text-anchor="start" fill="var(--color-muted)" font-size="13.2">Écart (µs)</text>
<path d="M63 108H384M63 136H384M63 164H384M63 192H384M63 220H384M63 108V220M143 108V220M223 108V220M303 108V220M383 108V220" fill="none" stroke="var(--color-line-strong)" stroke-width=".75" opacity=".8"/>
<path d="M63 108H384" fill="none" stroke="var(--color-muted)" stroke-width="1.25" stroke-dasharray="3 4"/>
<path d="M223 108v112" fill="none" stroke="var(--color-signal)" stroke-width=".85" stroke-dasharray="2 4" opacity=".85"/>
<path d="M383 108v112" fill="none" stroke="var(--color-amber)" stroke-width=".85" stroke-dasharray="2 4" opacity=".85"/>
<path d="M63 164L223 108" fill="none" stroke="var(--color-signal)" stroke-width="2"/><circle cx="223" cy="108" r="3.6" fill="var(--color-signal)"/>
<path d="M63 220L383 108" fill="none" stroke="var(--color-amber)" stroke-width="2" stroke-dasharray="5 3"/><circle cx="383" cy="108" r="3.6" fill="var(--color-amber)"/>
<text x="53" y="112" text-anchor="end" fill="var(--color-muted)" font-size="13">100</text>
<text x="53" y="140" text-anchor="end" fill="var(--color-muted)" font-size="13">10</text>
<text x="53" y="168" text-anchor="end" fill="var(--color-muted)" font-size="13">1</text>
<text x="53" y="196" text-anchor="end" fill="var(--color-muted)" font-size="13">0,1</text>
<text x="53" y="224" text-anchor="end" fill="var(--color-muted)" font-size="13">0,01</text>
<text x="63" y="240" text-anchor="middle" fill="var(--color-muted)" font-size="13">1</text>
<text x="143" y="240" text-anchor="middle" fill="var(--color-muted)" font-size="13">10</text>
<text x="223" y="240" text-anchor="middle" fill="var(--color-muted)" font-size="13">100</text>
<text x="303" y="240" text-anchor="middle" fill="var(--color-muted)" font-size="13">1 000</text>
<text x="383" y="240" text-anchor="middle" fill="var(--color-muted)" font-size="13">10 000</text>
<text x="16" y="263" text-anchor="start" fill="var(--color-muted)" font-size="13">Temps écoulé (s) · chaque graduation ×10</text>
</g>
</svg>
<figcaption style="font-size:.82rem;line-height:1.45;margin-top:.55rem">Exemple l0g à écart initial nul et dérives constantes, en parties par million (ppm). L’écart en microsecondes vaut la durée en secondes multipliée par la dérive en ppm. Les axes commencent à des valeurs positives.</figcaption>
</figure>

## Un secours qui doit arriver jusqu’au site

En mars 2026, le gouvernement britannique a annoncé **180 millions de livres** pour la prochaine phase de son National Timing Centre, conduite avec le National Physical Laboratory. En novembre, le ministre Chris McDonald situait en **2027** la première capacité opérationnelle attendue. Le gouvernement prévoit de diffuser le signal gratuitement par radio, par internet et par fibre. La somme finance une phase nationale. Pour le site qui reçoit l’heure, il reste à payer le raccordement ou le récepteur, puis à vérifier la qualité du signal jusqu’à l’équipement qui en a besoin. [S11](#source-S11) [S12](#source-S12)

En France, le réseau scientifique REFIMEVE travaille au transfert de l’heure de l’Observatoire de Paris sur fibre. En septembre 2026, une expérience publiée dans *Physical Review Research* a montré comment des liaisons optiques ont servi à comparer les fréquences de sept horloges optiques entre des laboratoires de quatre pays. *Le Monde* a retracé en octobre le rôle de REFIMEVE dans ces travaux. La comparaison de fréquences concerne le rythme des horloges. Distribuer une heure commune en continu à des équipements dispersés demande en plus de maîtriser le délai que chaque liaison introduit. [S05](#source-S05) [S13](#source-S13) [S14](#source-S14)

Le Royaume-Uni prévoit aussi de distribuer une référence par des émetteurs radio terrestres. Les comptes du ministère de la Science font état de **71 millions de livres** pour le programme eLoran, en complément du National Timing Centre. L’agence britannique des garde-côtes situe en **2028** la capacité initiale visée pour l’heure d’eLoran. C’est une échéance propre à cette voie de distribution. [S15](#source-S15) [S16](#source-S16)

Le prix du secours se joue ainsi jusqu’au point où l’heure est utilisée. Une fibre peut apporter une autre référence lorsque l’antenne ne reçoit plus rien, à condition que la source au bout du trajet dispose elle-même d’une référence indépendante et que la liaison reste disponible. L’oscillateur local couvre, lui, une durée limitée. Pour juger la continuité d’un service, les critères utiles sont l’écart mesuré sur l’équipement, le temps pendant lequel il le tient et la capacité à repérer une heure plausible devenue fausse. [S01](#source-S01) [S02](#source-S02) [S05](#source-S05)

*Lire le volet 3/6, [Qui vérifie les vérificateurs d’identité ?](/posts/le-prix-de-nos-dependances-3-identite/).*

## Sources

<ol class="sources-list" role="list">
<li id="source-S01">
<span class="source-meta">S01 · NIST, Yao et al. · Publication : 2017-01-31 · Consulté le : 2026-12-25</span>
<a href="https://www.nist.gov/publications/effects-january-2016-utc-offset-anomaly-gps-clocks-monitored-nist" target="_blank" rel="noopener noreferrer">L’anomalie de correction UTC du GPS en janvier 2016</a>
<details><summary>Passages et périmètre</summary><p>Mesures du décalage d’environ −13 µs et identification des quinze satellites qui ont diffusé les paramètres UTC erronés.</p></details>
</li>
<li id="source-S02">
<span class="source-meta">S02 · NIST, Michael A. Lombardi · Publication : 2021-11-01 · Consulté le : 2026-12-25</span>
<a href="https://www.nist.gov/publications/evaluation-dependencies-critical-infrastructure-timing-systems-global-positioning" target="_blank" rel="noopener noreferrer">La dépendance des infrastructures critiques à l’heure GPS</a>
<details><summary>Passages et périmètre</summary><p>Note technique 2189, principes de transfert et de maintien autonome, cas du rubidium à la figure 9 et usages dans les télécoms, les marchés et les réseaux électriques. Les exigences américaines du rapport ont leur propre périmètre.</p></details>
</li>
<li id="source-S03">
<span class="source-meta">S03 · EUSPA · Publication non précisée · Consulté le : 2026-12-25</span>
<a href="https://www.euspa.europa.eu/gnss-timing-and-synchronisation" target="_blank" rel="noopener noreferrer">Mesure et distribution du temps par satellite</a>
<details><summary>Passages et périmètre</summary><p>Présentation des usages, dont la coordination TDD des réseaux mobiles, et de l’échelle de temps de Galileo et de sa relation à l’UTC.</p></details>
</li>
<li id="source-S04">
<span class="source-meta">S04 · BIPM · Publication non précisée · Consulté le : 2026-12-25</span>
<a href="https://www.bipm.org/en/time-department/utc" target="_blank" rel="noopener noreferrer">Le calcul de l’UTC et les réalisations UTC(k)</a>
<details><summary>Passages et périmètre</summary><p>Le BIPM calcule l’UTC à partir des données des laboratoires. La Circulaire T publie les différences entre l’UTC et les réalisations locales UTC(k).</p></details>
</li>
<li id="source-S05">
<span class="source-meta">S05 · REFIMEVE · Publication non précisée · Consulté le : 2026-12-25</span>
<a href="https://www.refimeve.fr/refimeve/notre-expertise/transfert-de-temps-et-de-frequence-par-white-rabbit/" target="_blank" rel="noopener noreferrer">Le transfert de l’heure de Paris sur fibre</a>
<details><summary>Passages et périmètre</summary><p>Présentation du transfert de UTC(OP) avec White Rabbit, le protocole de synchronisation utilisé sur la fibre. La page décrit un objectif de diffusion et des travaux sur le transfert.</p></details>
</li>
<li id="source-S06">
<span class="source-meta">S06 · NIST · Publication non précisée · Consulté le : 2026-12-25</span>
<a href="https://www.nist.gov/pml/time-and-frequency-division/time-services/one-way-gnss-time-transfer" target="_blank" rel="noopener noreferrer">La propagation du signal et le transfert de temps</a>
<details><summary>Passages et périmètre</summary><p>Présentation du transfert unidirectionnel par satellite et des délais dont doit tenir compte la mesure de temps.</p></details>
</li>
<li id="source-S07">
<span class="source-meta">S07 · European GNSS Service Centre · Publication non précisée · Consulté le : 2026-12-25</span>
<a href="https://www.gsc-europa.eu/sites/default/files/sites/all/files/Galileo-IS-OS-Quarterly-Performance_Report-Q3-2019.pdf#page=37" target="_blank" rel="noopener noreferrer">Le rapport de performance Galileo du troisième trimestre 2019</a>
<details><summary>Passages et périmètre</summary><p>L’annexe A documente l’incident de juillet et les six jours de remise en service. Le tableau 6 distingue la reprise, assortie d’un risque d’instabilité, du rétablissement annoncé ensuite.</p></details>
</li>
<li id="source-S08">
<span class="source-meta">S08 · Arcep · Publication : 2019-08-01 · Consulté le : 2026-12-25</span>
<a href="https://www.arcep.fr/uploads/tx_gsavis/19-0862.pdf" target="_blank" rel="noopener noreferrer">La référence française de synchronisation dans la bande 3,4–3,8 GHz</a>
<details><summary>Passages et périmètre</summary><p>Décision du 2 juillet 2019, publiée au Journal officiel le 1er août. L’article 1 et l’annexe fixent la trame de référence et les conditions de dérogation. L’annexe donne la précision de ±1,5 µs aux instants de transition.</p></details>
</li>
<li id="source-S09">
<span class="source-meta">S09 · RTE · Publication : 2026-09-18 · Consulté le : 2026-12-25</span>
<a href="https://assets.rte-france.com/prod/public/2026-11/2026-11-03-bilan-surete-2025.pdf#page=44" target="_blank" rel="noopener noreferrer">Bilan sûreté 2025 du réseau de transport d’électricité</a>
<details><summary>Passages et périmètre</summary><p>Bilan publié en français le 18 septembre. Le passage sur la stabilité du système décrit le suivi des oscillations interzones à l’aide de mesures synchronisées. Le calcul à 50 Hz dans l’article est un exemple l0g.</p></details>
</li>
<li id="source-S10">
<span class="source-meta">S10 · Commission européenne / European Commission · Publication : 2025-11-03 · Consulté le : 2026-12-25</span>
<a href="https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ:L_202501155" target="_blank" rel="noopener noreferrer">Le règlement délégué (UE) 2025/1155 sur l’horodatage des marchés</a>
<details><summary>Passages et périmètre</summary><p>Les articles 11 et 16 portent sur la référence UTC et sa traçabilité. Le tableau 2 de l’annexe IV donne les paramètres de l’activité à haute fréquence. Les articles 11 à 16 s’appliquent à compter du 2 mars 2026.</p></details>
</li>
<li id="source-S11">
<span class="source-meta">S11 · GOV.UK, DSIT · Publication : 2026-03-07 · Consulté le : 2026-12-25</span>
<a href="https://www.gov.uk/government/news/cutting-edge-timing-technology-to-protect-vital-services" target="_blank" rel="noopener noreferrer">L’annonce des 180 millions de livres du National Timing Centre</a>
<details><summary>Passages et périmètre</summary><p>Annonce de financement de la nouvelle phase, avec le National Physical Laboratory. Le périmètre annoncé inclut la résilience, le développement technologique et les compétences.</p></details>
</li>
<li id="source-S12">
<span class="source-meta">S12 · GOV.UK, Chris McDonald · Publication : 2026-11-26 · Consulté le : 2026-12-25</span>
<a href="https://www.gov.uk/government/speeches/science-minister-speech-at-royal-institute-of-navigation" target="_blank" rel="noopener noreferrer">L’échéance annoncée pour une première capacité opérationnelle</a>
<details><summary>Passages et périmètre</summary><p>Discours au Royal Institute of Navigation. Le ministre situe en 2027 la première capacité attendue et rappelle le financement de 180 millions de livres.</p></details>
</li>
<li id="source-S13">
<span class="source-meta">S13 · Pizzocaro et al., Physical Review Research · Publication : 2026-09-01 · Consulté le : 2026-12-25</span>
<a href="https://doi.org/10.1103/l4bh-ryxs" target="_blank" rel="noopener noreferrer">Comparaison de sept horloges optiques par le réseau de fibre européen</a>
<details><summary>Passages et périmètre</summary><p>Campagne scientifique dans quatre instituts nationaux de métrologie. Les auteurs comparent les fréquences d’horloges sur des liaisons optiques.</p></details>
</li>
<li id="source-S14">
<span class="source-meta">S14 · Le Monde · Publication : 2026-10-12 · Consulté le : 2026-12-25</span>
<a href="https://www.lemonde.fr/sciences/article/2026/10/12/la-folle-course-des-physiciens-pour-mesurer-le-temps-jusqu-a-envisager-une-redefinition-de-la-seconde_6792691_1650684.html" target="_blank" rel="noopener noreferrer">Reportage sur les horloges optiques et la fibre de REFIMEVE</a>
<details><summary>Passages et périmètre</summary><p>Reportage sur la comparaison d’horloges, la perspective d’une redéfinition de la seconde et les liaisons optiques de REFIMEVE.</p></details>
</li>
<li id="source-S15">
<span class="source-meta">S15 · GOV.UK, DSIT · Publication : 2026-07-14 · Consulté le : 2026-12-25</span>
<a href="https://www.gov.uk/government/publications/dsit-annual-report-and-accounts-2025-to-2026/dsit-annual-report-and-accounts-2025-to-2026" target="_blank" rel="noopener noreferrer">Rapport annuel et comptes 2025–2026 du ministère britannique</a>
<details><summary>Passages et périmètre</summary><p>La section sur la résilience indique que 71 millions de livres complètent le programme de 180 millions pour créer un système eLoran britannique.</p></details>
</li>
<li id="source-S16">
<span class="source-meta">S16 · GOV.UK, Maritime and Coastguard Agency · Publication : 2026-10-01 · Consulté le : 2026-12-25</span>
<a href="https://www.gov.uk/government/publications/mgn-719-mf-operating-in-gnss-denied-and-degraded-environments/mgn-719-mf-operating-in-gnss-denied-and-degraded-environments" target="_blank" rel="noopener noreferrer">Objectifs de déploiement d’eLoran au Royaume-Uni</a>
<details><summary>Passages et périmètre</summary><p>Le paragraphe 6.1 présente un calendrier prévisionnel distinct pour l’heure (2028) et la capacité complète de positionnement et de navigation (2030).</p></details>
</li>
</ol>
