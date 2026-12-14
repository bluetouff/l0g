---
title: "Comment OpenAI se rembourse sur les factures de Cerebras"
seoTitle: "OpenAI et Cerebras, le prêt remboursé en calcul | l0g"
ogTitle: "OpenAI se rembourse sur la facture"
description: "OpenAI a prêté un milliard de dollars à Cerebras. Son fournisseur rembourse en faisant tourner des modèles d’IA. Que coûte un retard de livraison ?"
pubDate: "2026-12-14T16:09:37+01:00"
tags: ["OpenAI", "Cerebras", "Financement de l’IA", "Data centers", "Crédit", "États-Unis"]
draft: false
ogImage: "/illustrations/news/cerebras-openai-factures-2026-12-14.jpg"
ogLayout: "immersive"
quickTake:
  fact: "Entre juillet et septembre 2026, Cerebras a déduit 89,2 millions de dollars de factures de sa dette envers OpenAI. Ses ventes à ce client s’élèvent à 72,4 millions sur la période."
  importance: "OpenAI a financé les machines en amont. Pour la part déduite du prêt, leur mise en service rapporte des ventes à Cerebras sans apporter d’argent frais au moment du règlement."
  uncertainty: "Les tarifs et le plafond de remboursement en services restent confidentiels. Un autre écart de 700 000 dollars subsiste entre les ventes trimestrielles et le total semestriel publié."
---

Quand Cerebras envoie une facture à OpenAI, il arrive que **le client se fasse rembourser**. Au [30 septembre 2026](https://www.sec.gov/Archives/edgar/data/2021728/000162828026073494/cbrs-20260930.htm), le fabricant de puces avait déjà rendu de cette façon 175,5 millions de dollars à l’entreprise derrière ChatGPT, sans lui verser un centime au titre du remboursement. [S01](#source-S01)

Les comptes de l’été réservent une autre surprise. De juillet à septembre, Cerebras déclare avoir vendu pour **72,4 millions de dollars** à OpenAI. Sur les mêmes trois mois, ses factures ont effacé **89,2 millions** de dette. Comment un fournisseur peut-il rembourser davantage qu’il ne vend ? [S01](#source-S01) [S05](#source-S05)

Dans notre [enquête sur le financement des achats de calcul d’OpenAI](/posts/openai-financement-calcul-tresorerie/), nous avions laissé les deux entreprises avec un prêt d’un milliard de dollars. Les trois rapports trimestriels de Cerebras permettent de reconstituer les premiers remboursements. En vérifiant les additions, nous avons aussi trouvé un écart de 700 000 dollars dans les ventes publiées. Parmi les explications possibles, nous avons examiné la remise très particulière qui a fait du client un actionnaire. [S04](#source-S04) [S05](#source-S05) [S01](#source-S01)

## Le milliard de janvier

Le 12 février, OpenAI ouvre aux abonnés ChatGPT Pro une version expérimentale de [Codex-Spark](https://openai.com/fr-FR/index/introducing-gpt-5-3-codex-spark/). Quand un développeur demande au modèle d’écrire du code, une puce de Cerebras se charge du calcul. Les ingénieurs appellent cette étape l’inférence. C’est la prestation qu’OpenAI achète. [S10](#source-S10)

Pour que les machines soient là au moment voulu, OpenAI a accepté d’en financer la fabrication. Le 5 janvier, Cerebras signe une [reconnaissance de dette](https://www.sec.gov/Archives/edgar/data/2021728/000162828026025762/exhibit1012-sx1.htm) de **1 004 571 259 dollars** au profit d’OpenAI OpCo. Neuf jours plus tard, OpenAI annonce un accord pour 750 mégawatts de capacité de calcul. L’argent arrive en janvier sur un compte au nom de Cerebras. [S02](#source-S02) [S09](#source-S09) [S01](#source-S01)

OpenAI garde un œil sur les dépenses. Cerebras doit lui envoyer une copie des ordres de paiement adressés à la banque et faire certifier l’usage des fonds par un dirigeant. Le prêt doit financer le matériel, les logiciels et l’infrastructure du service. À l’article 7.f.iii de [l’accord du 24 décembre 2025](https://www.sec.gov/Archives/edgar/data/2021728/000162828026025762/exhibit1011-sx1.htm), la liste des dépenses autorisées tient en quatre lignes. À la place de chacune, le lecteur trouve trois astérisques. [S02](#source-S02) [S03](#source-S03)

Supposons que Cerebras facture 100 dollars de calcul et que la totalité de cette facture puisse servir au remboursement. OpenAI doit 100 dollars à son fournisseur. Celui-ci lui doit encore une bonne partie du milliard. Les deux entreprises retranchent 100 dollars de leurs dettes respectives. On appelle cela une **compensation**. [S02](#source-S02) [S03](#source-S03)

<figure class="infographic" id="figure-01" style="width:100%;max-width:436px;margin:2.1rem auto 2.45rem;padding-bottom:.35rem">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 258" style="display:block;width:100%;height:auto" role="img" aria-labelledby="cbr-fr-1-title cbr-fr-1-desc">
<title id="cbr-fr-1-title">Une facture qui efface 100 $ de dette</title>
<desc id="cbr-fr-1-desc">OpenAI prête à Cerebras en janvier. Une facture de 100 dollars entièrement imputée réduit le capital de 100 dollars sans nouvel encaissement.</desc>
<rect x="1" y="1" width="398" height="256" rx="15" fill="var(--color-surface)" stroke="var(--color-line-strong)"/>
<g font-family="var(--font-read,system-ui,sans-serif)" font-weight="400" stroke-linecap="round" stroke-linejoin="round">
<text x="17" y="28" text-anchor="start" font-size="15.5" fill="var(--color-bright)">Une facture qui efface 100 $ de dette</text>
<text x="17" y="49" text-anchor="start" font-size="13.4" fill="var(--color-muted)">Contrat de 2026 · exemple hors intérêts</text>
<path d="M17 61H383" fill="none" stroke="var(--color-line-strong)" stroke-width="1"/>
<text x="52" y="150" text-anchor="middle" font-size="14.5" fill="var(--color-bright)">OpenAI</text>
<text x="347" y="150" text-anchor="middle" font-size="14.5" fill="var(--color-bright)">Cerebras</text>
<path d="M32 98L52 86L72 98ZM36 103H68M38 104V123M47 104V123M57 104V123M66 104V123M34 124H70M31 129H73" fill="none" stroke="var(--color-signal)" stroke-width="1.45"/>
<path d="M327 86h40v11h-40zM332 91.5h15" fill="none" stroke="var(--color-topic-blue)" stroke-width="1.3"/>
<circle cx="361" cy="91.5" r="1.6" fill="var(--color-topic-blue)"/>
<path d="M327 101h40v11h-40zM332 106.5h15" fill="none" stroke="var(--color-topic-blue)" stroke-width="1.3"/>
<circle cx="361" cy="106.5" r="1.6" fill="var(--color-topic-blue)"/>
<path d="M327 116h40v11h-40zM332 121.5h15" fill="none" stroke="var(--color-topic-blue)" stroke-width="1.3"/>
<circle cx="361" cy="121.5" r="1.6" fill="var(--color-topic-blue)"/>
<path d="M92 98H308M300 93L308 98L300 103" fill="none" stroke="var(--color-signal)" stroke-width="1.4"/>
<path d="M92 139H308M100 134L92 139L100 144" fill="none" stroke="var(--color-topic-blue)" stroke-width="1.4"/>
<text x="200" y="88" text-anchor="middle" font-size="13.5" fill="var(--color-paper)">Janvier · prêt de 1 Md$</text>
<text x="200" y="129" text-anchor="middle" font-size="13.5" fill="var(--color-paper)">Calcul livré et facturé</text>
<path d="M200 141V164M105 179V164H295V179M100 174L105 179L110 174M290 174L295 179L300 174" fill="none" stroke="var(--color-muted)" stroke-width="1.1"/>
<text x="105" y="201" text-anchor="middle" font-size="13.4" fill="var(--color-paper)">Dette de Cerebras</text>
<text x="295" y="201" text-anchor="middle" font-size="13.4" fill="var(--color-paper)">Nouvel encaissement</text>
<text x="105" y="231" text-anchor="middle" font-size="17" fill="var(--color-signal)">−100 $</text>
<text x="295" y="231" text-anchor="middle" font-size="17" fill="var(--color-bright)">0 $</text>
</g>
</svg>
<figcaption style="font-size:.875rem;line-height:1.55">Si la facture est entièrement déduite du prêt, le règlement se fait par compensation. <a href="/images/cerebras-openai/01-circuit-fr.svg">Le circuit détaillé.</a> <a href="#source-S01">S01</a> <a href="#source-S02">S02</a> <a href="#source-S03">S03</a></figcaption>
</figure>

Cerebras a eu l’argent assez tôt pour commander ses machines. Quand elles tournent, il faut encore payer le loyer du centre de données et son électricité. Une facture ainsi réglée libère Cerebras d’une partie de sa dette, mais le fournisseur d’électricité, lui, attend un virement. Dans son rapport, le groupe prévient ses investisseurs qu’il compte poursuivre les compensations et qu’il encaissera donc moins d’argent sur le contrat. [S01](#source-S01) [S07](#source-S07)

## Les 89 millions de l’été

Sous le tableau des flux de trésorerie, Cerebras indique le total des factures déduites du prêt depuis janvier. La même somme réapparaît dans la note 10, en diminution du capital emprunté. Fin juin, le compteur marquait 86,327 millions de dollars. Fin septembre, il affichait 175,489 millions. La différence donne les **89,162 millions du trimestre**. [S04](#source-S04) [S05](#source-S05) [S01](#source-S01)

<figure class="infographic" id="figure-02" style="width:100%;max-width:436px;margin:2.1rem auto 2.45rem;padding-bottom:.35rem">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 272" style="display:block;width:100%;height:auto" role="img" aria-labelledby="cbr-fr-2-title cbr-fr-2-desc">
<title id="cbr-fr-2-title">Les factures dépassent les ventes déclarées</title>
<desc id="cbr-fr-2-desc">Au troisième trimestre, 89,162 millions déduits du capital et 72,4 millions de ventes à OpenAI.</desc>
<rect x="1" y="1" width="398" height="270" rx="15" fill="var(--color-surface)" stroke="var(--color-line-strong)"/>
<g font-family="var(--font-read,system-ui,sans-serif)" font-weight="400" stroke-linecap="round" stroke-linejoin="round">
<text x="17" y="28" text-anchor="start" font-size="15.5" fill="var(--color-bright)">Les factures dépassent les ventes déclarées</text>
<text x="17" y="49" text-anchor="start" font-size="13.4" fill="var(--color-muted)">Cerebras · 2026 · millions de dollars par trimestre</text>
<path d="M17 61H383" fill="none" stroke="var(--color-line-strong)" stroke-width="1"/>
<rect x="20.00" y="76" width="15.00" height="8" rx="1.5" fill="var(--color-signal)" opacity="1"/>
<text x="42" y="85" text-anchor="start" font-size="13.4" fill="var(--color-paper)">Dette remboursée</text>
<rect x="201.00" y="76" width="15.00" height="8" rx="1.5" fill="var(--color-topic-blue)" opacity="1"/>
<text x="223" y="85" text-anchor="start" font-size="13.4" fill="var(--color-paper)">Ventes à OpenAI</text>
<path d="M50.0 99V238" fill="none" stroke="var(--color-line-strong)" stroke-width="0.85" stroke-dasharray="2 4"/>
<text x="50.0" y="257" text-anchor="middle" font-size="13.2" fill="var(--color-muted)">0</text>
<path d="M107.6 99V238" fill="none" stroke="var(--color-line-strong)" stroke-width="0.85" stroke-dasharray="2 4"/>
<text x="107.6" y="257" text-anchor="middle" font-size="13.2" fill="var(--color-muted)">20</text>
<path d="M165.2 99V238" fill="none" stroke="var(--color-line-strong)" stroke-width="0.85" stroke-dasharray="2 4"/>
<text x="165.2" y="257" text-anchor="middle" font-size="13.2" fill="var(--color-muted)">40</text>
<path d="M222.79999999999998 99V238" fill="none" stroke="var(--color-line-strong)" stroke-width="0.85" stroke-dasharray="2 4"/>
<text x="222.79999999999998" y="257" text-anchor="middle" font-size="13.2" fill="var(--color-muted)">60</text>
<path d="M280.4 99V238" fill="none" stroke="var(--color-line-strong)" stroke-width="0.85" stroke-dasharray="2 4"/>
<text x="280.4" y="257" text-anchor="middle" font-size="13.2" fill="var(--color-muted)">80</text>
<path d="M338.0 99V238" fill="none" stroke="var(--color-line-strong)" stroke-width="0.85" stroke-dasharray="2 4"/>
<text x="338.0" y="257" text-anchor="middle" font-size="13.2" fill="var(--color-muted)">100</text>
<text x="18" y="126" text-anchor="start" font-size="13.4" fill="var(--color-paper)">T1</text>
<rect x="50.00" y="105" width="62.35" height="10" rx="1.5" fill="var(--color-signal)" opacity="1"/>
<text x="118.34624" y="115" text-anchor="start" font-size="13.4" fill="var(--color-bright)">21,648</text>
<rect x="50.00" y="124" width="48.67" height="10" rx="1.5" fill="var(--color-topic-blue)" opacity="1"/>
<text x="104.672" y="134" text-anchor="start" font-size="13.4" fill="var(--color-bright)">16,9</text>
<text x="18" y="174" text-anchor="start" font-size="13.4" fill="var(--color-paper)">T2</text>
<rect x="50.00" y="153" width="186.28" height="10" rx="1.5" fill="var(--color-signal)" opacity="1"/>
<text x="242.27552" y="163" text-anchor="start" font-size="13.4" fill="var(--color-bright)">64,679</text>
<rect x="50.00" y="172" width="163.58" height="10" rx="1.5" fill="var(--color-topic-blue)" opacity="1"/>
<text x="219.58399999999997" y="182" text-anchor="start" font-size="13.4" fill="var(--color-bright)">56,8</text>
<text x="18" y="222" text-anchor="start" font-size="13.4" fill="var(--color-paper)">T3</text>
<rect x="50.00" y="201" width="256.79" height="10" rx="1.5" fill="var(--color-signal)" opacity="1"/>
<text x="312.78656" y="211" text-anchor="start" font-size="13.4" fill="var(--color-bright)">89,162</text>
<rect x="50.00" y="220" width="208.51" height="10" rx="1.5" fill="var(--color-topic-blue)" opacity="1"/>
<text x="264.512" y="230" text-anchor="start" font-size="13.4" fill="var(--color-bright)">72,4</text>
</g>
</svg>
<figcaption style="font-size:.875rem;line-height:1.55">Les remboursements résultent de la différence entre les cumuls successifs. Les ventes sont celles de la note 3 de chaque trimestre. <a href="/images/cerebras-openai/03-ecart-fr.svg">Vérifier le semestre.</a> <a href="#source-S04">S04</a> <a href="#source-S05">S05</a> <a href="#source-S01">S01</a></figcaption>
</figure>

Pour retrouver les ventes, il faut remonter à la note 3. Cerebras les enregistre au rythme où il rend le service. Prenons le loyer d’un centre de données qu’il refacture à OpenAI. L’entreprise explique qu’elle comptabilise cette recette à mesure qu’elle met la capacité correspondante à disposition. Le prêt, lui, diminue quand les deux parties lui imputent une facture admissible au tarif convenu. S’y ajoute une remise d’un genre particulier, accordée au client en actions. [S07](#source-S07) [S01](#source-S01) [S02](#source-S02)

Sur neuf mois, les factures déduites du prêt dépassent d’environ 28,7 millions les 146,8 millions de ventes à OpenAI. Pour attribuer un montant à chacune des causes possibles, il faudrait les dates de facturation, les prestations couvertes et le détail des règlements. La version publique du contrat masque la grille tarifaire de l’annexe B et le plafond de remboursement en services. [S01](#source-S01) [S02](#source-S02) [S03](#source-S03)

La note 3 offre tout de même un indice. Le « client B » représente 34 % des ventes du trimestre et 25 % des ventes depuis janvier. Page 47, Cerebras donne exactement les mêmes pourcentages pour OpenAI. Il s’agit vraisemblablement du même acheteur. B concentre à lui seul 64 % des sommes que les clients doivent encore à Cerebras au 30 septembre. Le tableau donne le solde d’un jour. Le montant des virements reçus d’OpenAI sur neuf mois reste inconnu. [S01](#source-S01)

## Dix millions d’actions pour le client

À la [première page du contrat](https://www.sec.gov/Archives/edgar/data/2021728/000162828026025762/exhibit1013-sx1.htm), Cerebras explique pourquoi il offre à son client un [bon de souscription](/glossaire/warrant/). Il s’agit de convaincre OpenAI de signer et de lui donner envie de passer de grosses commandes. Le bon donne le droit d’acheter des actions aux conditions fixées en décembre. Le prix d’exercice initial est fixé à **0,00001 dollar par action**. [S06](#source-S06)

Le versement du prêt a ouvert à OpenAI des droits sur 4 459 337 actions. En juin, une deuxième tranche portant sur 5 574 171 actions est devenue disponible. Une valorisation de Cerebras supérieure à 40 milliards de dollars, calculée sur trente séances de Bourse, suffisait à la débloquer. Un paiement aux conditions masquées pouvait produire le même effet. Les comptes indiquent la date, sans préciser laquelle des deux conditions a été remplie. En juillet, OpenAI a exercé une partie du bon et reçu [10 033 508 actions de classe N](/images/cerebras-openai/05-actions-fr.svg), sans droit de vote. [S06](#source-S06) [S01](#source-S01)

Accorder un tel avantage à un acheteur a un coût. Cerebras a estimé chaque droit à 82,02 dollars lors de l’attribution. Appliquée aux deux tranches acquises, cette valeur donne environ **822,9 millions de dollars**. Le fabricant inscrit cette somme à son actif, puis en déduit une fraction de ses ventes à chaque livraison concernée. À fin septembre, la réduction cumulée atteint 6,5 millions, déjà décomptés dans les 146,8 millions publiés. [S01](#source-S01) [S07](#source-S07)

À l’heure de présenter ses résultats, la direction propose aussi une [autre mesure des ventes](/images/cerebras-openai/06-revenus-fr.svg), baptisée [core revenue](https://www.sec.gov/Archives/edgar/data/2021728/000162828026073366/cbrsannouncesfinancialresu.htm). Elle réintègre le coût des bons accordés à l’ensemble des clients et retire les frais de centre de données refacturés. Pour le groupe entier, les revenus des neuf premiers mois passent ainsi de 584,3 millions de dollars selon les normes américaines à 632,1 millions en données ajustées. L’actionnaire qui veut connaître le prix payé pour décrocher le contrat a tout intérêt à garder les bons dans son calcul. [S08](#source-S08) [S01](#source-S01)

## Les 700 000 dollars de la note 3

Cette remise en actions pourrait-elle expliquer le deuxième écart ? Cette fois, nous avons comparé uniquement les ventes à OpenAI. Le [rapport du premier trimestre](https://www.sec.gov/Archives/edgar/data/2021728/000162828026044981/cbrs-20260331.htm) donne 16,9 millions de dollars. Dans une seule et même phrase, [celui de juin](https://www.sec.gov/Archives/edgar/data/2021728/000162828026056357/cbrs-20260630.htm) annonce 56,8 millions pour le deuxième trimestre et 74,4 millions pour le semestre. L’addition des deux trimestres donne **73,7 millions**. [S04](#source-S04) [S05](#source-S05)

Nous avons vérifié les étiquettes numériques que Cerebras joint aux trois montants. Elles désignent le même client, le même poste de ventes et les périodes attendues. Pour un montant arrondi aux 100 000 dollars les plus proches, la marge est de 50 000 dollars. Même en cumulant les trois écarts dans le sens le plus favorable, on arrive à 150 000 dollars. [S04](#source-S04) [S05](#source-S05)

Quant aux bons, les déductions trimestrielles de 0,8 et 2,5 millions retombent bien sur les 3,3 millions du semestre. Les rajouter des deux côtés laisse les 700 000 dollars intacts. Cerebras mentionne des reclassements dans la note 2, sans leur attribuer cette différence. Le premier trimestre vaut donc 16,9 millions dans le rapport de mars et, par soustraction, 17,6 millions dans celui de juin. L’origine de cet écart reste à expliquer. Nous retenons le cumul publié en septembre, qui reprend bien les 74,4 millions du semestre. [S04](#source-S04) [S05](#source-S05) [S01](#source-S01) [S13](#source-S13)

## Le taux du prêt et le prix de l’avance

Autre curiosité du contrat, le choix du mode de remboursement change le sort des intérêts. Le [prêt](https://www.sec.gov/Archives/edgar/data/2021728/000162828026025762/exhibit1012-sx1.htm) porte intérêt à 6 % par an. Quand une prestation admissible rembourse une part du capital, les intérêts correspondants sont réputés payés selon les termes convenus. Si Cerebras rembourse cette part en argent avant l’échéance, il doit verser les intérêts courus encore impayés. [S02](#source-S02)

Sur les neuf premiers mois, les comptes font apparaître une charge d’intérêts de **57,17 millions de dollars**, sans décaissement. Même en laissant le prêt intact du 1er janvier au 30 septembre, soit 273 jours, le taux de 6 % sur la base contractuelle de 360 jours donnerait [45,7 millions](/images/cerebras-openai/04-interets-fr.svg). D’où vient la différence ? [S01](#source-S01) [S02](#source-S02)

Cerebras évalue aussi l’avantage que lui procure un client qui paie longtemps à l’avance. Pour cela, sa méthode comptable retient le taux auquel le groupe aurait lui-même pu emprunter dans des conditions comparables. Les documents consultés laissent le taux précis en suspens. En face de la charge d’intérêts, Cerebras inscrit la même somme dans les recettes qu’il comptabilisera au fil des livraisons. Le capital dû à OpenAI, lui, reste à **829,1 millions de dollars**. [S07](#source-S07) [S01](#source-S01)

Sur ce solde, [706,5 millions sont classés à court terme](/images/cerebras-openai/02-capital-fr.svg). Si les factures couvraient toute cette part en douze mois à rythme constant, il faudrait en déduire 176,6 millions par trimestre, presque le double du montant de l’été. Le contrat autorise les remboursements anticipés. Le calendrier régulier sur trois ans doit commencer après la livraison de la dernière tranche des 250 premiers mégawatts, avec une date limite de remboursement au 31 décembre 2032. [S01](#source-S01) [S02](#source-S02)

## Un retard peut coûter deux fois à Cerebras

En août, OpenAI présente [Ultrafast](https://openai.com/fr-FR/index/previewing-ultrafast/), un mode accéléré de son modèle GPT‑5.6 Sol qui tourne sur du matériel Cerebras. En novembre, Andrew Feldman, le patron du fabricant, explique à Reuters qu’il lui manque des capacités pour proposer le service à grande échelle. [S11](#source-S11) [S12](#source-S12)

Dans son [rapport du 12 novembre](https://www.sec.gov/Archives/edgar/data/2021728/000162828026073494/cbrs-20260930.htm), Cerebras reconnaît avoir livré moins de capacité que prévu à fin septembre, avant prise en compte des retards que le contrat permet d’excuser. La direction estime alors que les difficultés pourraient se prolonger en 2027. Elle laisse ouverte une question essentielle à quelques semaines du premier palier annuel. Combien de mégawatts OpenAI a-t-il déjà réceptionnés ? [S01](#source-S01) [S03](#source-S03) [S13](#source-S13)

<figure class="infographic" id="figure-03" style="width:100%;max-width:436px;margin:2.1rem auto 2.45rem;padding-bottom:.35rem">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 280" style="display:block;width:100%;height:auto" role="img" aria-labelledby="cbr-fr-3-title cbr-fr-3-desc">
<title id="cbr-fr-3-title">Le prix d’un retard de livraison</title>
<desc id="cbr-fr-3-desc">250 MW fin 2026, 500 fin 2027, 750 fin 2028. Un retard non excusé peut entraîner des avoirs à 30 jours et une résiliation à 90 jours.</desc>
<rect x="1" y="1" width="398" height="278" rx="15" fill="var(--color-surface)" stroke="var(--color-line-strong)"/>
<g font-family="var(--font-read,system-ui,sans-serif)" font-weight="400" stroke-linecap="round" stroke-linejoin="round">
<text x="17" y="28" text-anchor="start" font-size="15.5" fill="var(--color-bright)">Le prix d’un retard de livraison</text>
<text x="17" y="49" text-anchor="start" font-size="13.4" fill="var(--color-muted)">Capacité cumulée promise à OpenAI · fin d’année</text>
<path d="M17 61H383" fill="none" stroke="var(--color-line-strong)" stroke-width="1"/>
<rect x="27.00" y="141" width="98.00" height="19" rx="3" fill="var(--color-signal)" opacity="0.11"/>
<path d="M30 141h92q3 0 3 3v13q0 3 -3 3h-92q-3 0 -3 -3v-13q0 -3 3 -3Z" fill="none" stroke="var(--color-signal)" stroke-width="0.9"/>
<path d="M35 146v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M40 146v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M45 146v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M50 146v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M55 146v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M60 146v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M65 146v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M70 146v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M75 146v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M80 146v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M85 146v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M90 146v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M95 146v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<circle cx="114" cy="150.5" r="2.2" fill="var(--color-signal)"/>
<text x="76" y="133" text-anchor="middle" font-size="14.5" fill="var(--color-bright)">250 MW</text>
<text x="76" y="179" text-anchor="middle" font-size="13.4" fill="var(--color-paper)">2026</text>
<rect x="149.00" y="141" width="98.00" height="19" rx="3" fill="var(--color-signal)" opacity="0.11"/>
<path d="M152 141h92q3 0 3 3v13q0 3 -3 3h-92q-3 0 -3 -3v-13q0 -3 3 -3Z" fill="none" stroke="var(--color-signal)" stroke-width="0.9"/>
<path d="M157 146v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M162 146v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M167 146v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M172 146v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M177 146v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M182 146v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M187 146v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M192 146v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M197 146v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M202 146v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M207 146v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M212 146v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M217 146v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<circle cx="236" cy="150.5" r="2.2" fill="var(--color-signal)"/>
<rect x="149.00" y="118" width="98.00" height="19" rx="3" fill="var(--color-signal)" opacity="0.11"/>
<path d="M152 118h92q3 0 3 3v13q0 3 -3 3h-92q-3 0 -3 -3v-13q0 -3 3 -3Z" fill="none" stroke="var(--color-signal)" stroke-width="0.9"/>
<path d="M157 123v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M162 123v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M167 123v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M172 123v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M177 123v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M182 123v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M187 123v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M192 123v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M197 123v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M202 123v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M207 123v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M212 123v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M217 123v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<circle cx="236" cy="127.5" r="2.2" fill="var(--color-signal)"/>
<text x="198" y="110" text-anchor="middle" font-size="14.5" fill="var(--color-bright)">500 MW</text>
<text x="198" y="179" text-anchor="middle" font-size="13.4" fill="var(--color-paper)">2027</text>
<rect x="271.00" y="141" width="98.00" height="19" rx="3" fill="var(--color-signal)" opacity="0.11"/>
<path d="M274 141h92q3 0 3 3v13q0 3 -3 3h-92q-3 0 -3 -3v-13q0 -3 3 -3Z" fill="none" stroke="var(--color-signal)" stroke-width="0.9"/>
<path d="M279 146v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M284 146v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M289 146v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M294 146v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M299 146v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M304 146v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M309 146v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M314 146v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M319 146v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M324 146v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M329 146v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M334 146v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M339 146v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<circle cx="358" cy="150.5" r="2.2" fill="var(--color-signal)"/>
<rect x="271.00" y="118" width="98.00" height="19" rx="3" fill="var(--color-signal)" opacity="0.11"/>
<path d="M274 118h92q3 0 3 3v13q0 3 -3 3h-92q-3 0 -3 -3v-13q0 -3 3 -3Z" fill="none" stroke="var(--color-signal)" stroke-width="0.9"/>
<path d="M279 123v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M284 123v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M289 123v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M294 123v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M299 123v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M304 123v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M309 123v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M314 123v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M319 123v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M324 123v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M329 123v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M334 123v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M339 123v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<circle cx="358" cy="127.5" r="2.2" fill="var(--color-signal)"/>
<rect x="271.00" y="95" width="98.00" height="19" rx="3" fill="var(--color-signal)" opacity="0.11"/>
<path d="M274 95h92q3 0 3 3v13q0 3 -3 3h-92q-3 0 -3 -3v-13q0 -3 3 -3Z" fill="none" stroke="var(--color-signal)" stroke-width="0.9"/>
<path d="M279 100v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M284 100v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M289 100v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M294 100v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M299 100v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M304 100v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M309 100v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M314 100v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M319 100v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M324 100v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M329 100v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M334 100v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<path d="M339 100v9" fill="none" stroke="var(--color-signal)" stroke-width="1"/>
<circle cx="358" cy="104.5" r="2.2" fill="var(--color-signal)"/>
<text x="320" y="87" text-anchor="middle" font-size="14.5" fill="var(--color-bright)">750 MW</text>
<text x="320" y="179" text-anchor="middle" font-size="13.4" fill="var(--color-paper)">2028</text>
<path d="M17 190H383" fill="none" stroke="var(--color-line-strong)" stroke-width="1"/>
<text x="18" y="211" text-anchor="start" font-size="13.3" fill="var(--color-paper)">Retard persistant sans motif d’exonération</text>
<path d="M25 242H375" fill="none" stroke="var(--color-amber)" stroke-width="1.4"/>
<circle cx="25" cy="242" r="3.65" fill="var(--color-amber)"/>
<text x="25" y="233" text-anchor="start" font-size="13.2" fill="var(--color-bright)">Jour 0</text>
<text x="25" y="263" text-anchor="start" font-size="13.2" fill="var(--color-paper)">Date prévue</text>
<circle cx="141.667" cy="242" r="3.65" fill="var(--color-amber)"/>
<text x="141.667" y="233" text-anchor="middle" font-size="13.2" fill="var(--color-bright)">30 jours</text>
<text x="141.667" y="263" text-anchor="middle" font-size="13.2" fill="var(--color-paper)">Avoirs</text>
<circle cx="375" cy="242" r="3.65" fill="var(--color-amber)"/>
<text x="375" y="233" text-anchor="end" font-size="13.2" fill="var(--color-bright)">90 jours</text>
<text x="375" y="263" text-anchor="end" font-size="13.2" fill="var(--color-paper)">Résiliation possible</text>
</g>
</svg>
<figcaption style="font-size:.875rem;line-height:1.55">Les délais courent à partir de la date propre à chaque tranche. Le haut du graphique indique des engagements de capacité. <a href="/images/cerebras-openai/07-retard-fr.svg">Voir le calendrier et l’option.</a> <a href="#source-S01">S01</a> <a href="#source-S03">S03</a></figcaption>
</figure>

Chaque jour de retard raccourcit d’un jour la durée du contrat sur la tranche concernée. Au bout de trente jours, si le retard persiste sans motif d’exonération, OpenAI a droit à des avoirs sur les factures suivantes. Cerebras fait partir leur calcul du 1er octobre, sous réserve de ces exceptions. Selon l’ordre dans lequel les deux sociétés appliquent les avoirs et les remboursements, une facture réduite pourrait aussi laisser moins d’argent à déduire du prêt. [S01](#source-S01) [S02](#source-S02) [S03](#source-S03)

Après 90 jours, chacune peut renoncer à la tranche en souffrance. En novembre, Cerebras estimait que moins de 5 % des 750 mégawatts fermes pourraient ainsi devenir résiliables en 2026. Encore faudrait-il que l’une des deux entreprises décide de s’en passer. [S01](#source-S01)

## Si OpenAI reprend la main sur le compte

Chez [CoreWeave, à Dalton](/posts/fed-credit-ia-coreweave-oracle/), les prêteurs comptent sur les paiements du client une fois les machines en service. Chez Cerebras, le client est lui-même en mesure de donner des ordres à la banque si l’accord entier prend fin dans les conditions prévues. Le prêt devient alors immédiatement exigible. Le contrat réserve notamment le cas d’un manquement grave d’OpenAI resté sans remède. Au 30 septembre, Cerebras se déclarait en règle sur le prêt. [S02](#source-S02) [S03](#source-S03) [S01](#source-S01)

OpenAI dispose d’une [garantie de premier rang](/images/cerebras-openai/08-garantie-fr.svg) sur le compte et son contenu. Elle exclut expressément les machines achetées au titre des dépenses autorisées. Une clause distincte permet toutefois au client d’exiger, dans certains cas de rupture, le transfert de biens et de droits financés par ce compte. L’accord déduit de la somme due le montant payé depuis le compte bloqué pour les biens ou droits transférés, ainsi que les espèces restituées depuis ce compte. La reconnaissance de dette retient la valeur de marché des biens ou droits transférés pour vérifier que le total récupéré, paiements compris, ne dépasse pas le capital restant dû et les intérêts courus impayés. [S02](#source-S02) [S03](#source-S03)

Pour mesurer le poids de cette garantie, on peut rapprocher les 829 millions restant dus des réserves du groupe. Fin septembre, Cerebras détenait 7,36 milliards de dollars de trésorerie, d’équivalents et de titres négociables. Il disposait aussi d’une ligne de crédit de 850 millions. En neuf mois, ses achats d’immobilisations ont à eux seuls absorbé plus d’un milliard de dollars, tous clients confondus. [S01](#source-S01)

Au prochain arrêté, il vaudra la peine de revenir à la ligne sous le tableau de trésorerie. Elle dira combien de factures ont encore servi à rendre le milliard. OpenAI a avancé l’argent pour gagner du temps. Chaque jour de retard laisse à Cerebras un jour de moins pour rembourser son client en faisant travailler les machines qu’il a financées. [S01](#source-S01) [S02](#source-S02)

## Méthode et limites

Les montants sont en dollars américains. Nous avons rapproché les notes des trois rapports trimestriels des données financières déposées auprès de la SEC, l’autorité américaine des marchés. Le dernier trimestre disponible dans le registre consulté le 14 décembre 2026 s’arrête au 30 septembre. Les calculs par différence utilisent les montants publiés avant arrondi dans le texte. [S04](#source-S04) [S05](#source-S05) [S01](#source-S01) [S13](#source-S13)

Le contrat de services pose à l’article 3.a une règle générale qui exclut la compensation, sous une réserve masquée. L’article 3.a de la reconnaissance de dette autorise le remboursement en services et renvoie à l’annexe B. Les comptes confirment les déductions effectuées. Le détail des exceptions reste confidentiel, d’où notre choix d’illustrer le mécanisme avec une facture fictive de 100 dollars entièrement admissible. [S03](#source-S03) [S02](#source-S02) [S01](#source-S01)

## Sources

<ol class="sources-list" role="list">
<li id="source-S01">
<span class="source-meta">S01 · Cerebras Systems · SEC · 10-Q · Publication : 2026-11-12 · Consulté le : 2026-12-14</span>
<a href="https://www.sec.gov/Archives/edgar/data/2021728/000162828026073494/cbrs-20260930.htm" target="_blank" rel="noopener noreferrer">Cerebras au 30 septembre 2026, ventes, dette et retards</a>
<details><summary>Passages et périmètre</summary><p>Trimestre clos le 30 septembre 2026. Bilan et flux de trésorerie, notes 3, 9, 10 et 12, liquidités p. 39–40, risques p. 47–48 et partie II, rubrique 2. Comptes intermédiaires non audités.</p></details>
</li>
<li id="source-S02">
<span class="source-meta">S02 · Cerebras Systems · SEC · S-1 · Exhibit 10.12 · Publication : 2026-04-17 · Consulté le : 2026-12-14</span>
<a href="https://www.sec.gov/Archives/edgar/data/2021728/000162828026025762/exhibit1012-sx1.htm" target="_blank" rel="noopener noreferrer">Le billet signé le 5 janvier 2026 par Cerebras et OpenAI OpCo</a>
<details><summary>Passages et périmètre</summary><p>Secured Promissory Note du 5 janvier 2026. Montant et échéance en préambule, intérêts § 2, compensations, plafond et exigibilité § 3, sûreté § 4, défaut et recours §§ 7–8.</p></details>
</li>
<li id="source-S03">
<span class="source-meta">S03 · Cerebras Systems · SEC · S-1 · Exhibit 10.11 · Publication : 2026-04-17 · Consulté le : 2026-12-14</span>
<a href="https://www.sec.gov/Archives/edgar/data/2021728/000162828026025762/exhibit1011-sx1.htm" target="_blank" rel="noopener noreferrer">Accord de fourniture de capacité du 24 décembre 2025</a>
<details><summary>Passages et périmètre</summary><p>Master Relationship Agreement du 24 décembre 2025. Capacité § 2, paiement § 3, compte dédié § 7.f et transfert § 7.h. Calendrier détaillé, tarifs et fournisseurs occultés dans les annexes A à C.</p></details>
</li>
<li id="source-S04">
<span class="source-meta">S04 · Cerebras Systems · SEC · 10-Q · Publication : 2026-06-24 · Consulté le : 2026-12-14</span>
<a href="https://www.sec.gov/Archives/edgar/data/2021728/000162828026044981/cbrs-20260331.htm" target="_blank" rel="noopener noreferrer">Cerebras au 31 mars 2026, premier remboursement en services</a>
<details><summary>Passages et périmètre</summary><p>Trimestre clos le 31 mars 2026. Note 3, revenus d’OpenAI et coût du bon. Note 10, prêt et compensations. Complément au tableau de trésorerie. Date de dépôt EDGAR.</p></details>
</li>
<li id="source-S05">
<span class="source-meta">S05 · Cerebras Systems · SEC · 10-Q · Publication : 2026-08-12 · Consulté le : 2026-12-14</span>
<a href="https://www.sec.gov/Archives/edgar/data/2021728/000162828026056357/cbrs-20260630.htm" target="_blank" rel="noopener noreferrer">Cerebras au 30 juin 2026, ventes du trimestre et du semestre</a>
<details><summary>Passages et périmètre</summary><p>Trimestre et semestre clos le 30 juin 2026. Reclassements en note 2, montant trimestriel et cumul en note 3, dette en note 10, bon en note 12 et événements postérieurs.</p></details>
</li>
<li id="source-S06">
<span class="source-meta">S06 · Cerebras Systems · SEC · S-1 · Exhibit 10.13 · Publication : 2026-04-17 · Consulté le : 2026-12-14</span>
<a href="https://www.sec.gov/Archives/edgar/data/2021728/000162828026025762/exhibit1013-sx1.htm" target="_blank" rel="noopener noreferrer">Conditions d’acquisition et d’exercice des droits sur les actions de classe N</a>
<details><summary>Passages et périmètre</summary><p>Bon de souscription de classe N du 24 décembre 2025. Nombre maximal initial, prix d’exercice, exercice net § 1.2 et conditions d’acquisition en annexe A.</p></details>
</li>
<li id="source-S07">
<span class="source-meta">S07 · Cerebras Systems · SEC · S-1 · Publication : 2026-04-17 · Consulté le : 2026-12-14</span>
<a href="https://www.sec.gov/Archives/edgar/data/2021728/000162828026025762/cerebras-sx1april2026.htm" target="_blank" rel="noopener noreferrer">Documents d’introduction en Bourse et méthodes de comptabilisation du revenu</a>
<details><summary>Passages et périmètre</summary><p>Méthodes comptables, p. F-12. Taux d’emprunt marginal, composante de financement et avantages consentis aux clients. F-21, loyers, énergie et comptabilisation des coûts refacturés à OpenAI.</p></details>
</li>
<li id="source-S08">
<span class="source-meta">S08 · Cerebras Systems · SEC · 8-K · Exhibit 99.1 · Publication : 2026-11-12 · Consulté le : 2026-12-14</span>
<a href="https://www.sec.gov/Archives/edgar/data/2021728/000162828026073366/cbrsannouncesfinancialresu.htm" target="_blank" rel="noopener noreferrer">Résultats du troisième trimestre et passage au chiffre d’affaires ajusté</a>
<details><summary>Passages et périmètre</summary><p>Résultats au 30 septembre 2026. Tableaux de rapprochement entre ventes GAAP et core revenue, puis entre marges brutes. Prévisions de la direction.</p></details>
</li>
<li id="source-S09">
<span class="source-meta">S09 · OpenAI · Publication : 2026-01-14 · Consulté le : 2026-12-14</span>
<a href="https://openai.com/index/cerebras-partnership/" target="_blank" rel="noopener noreferrer">Annonce du partenariat avec Cerebras</a>
<details><summary>Passages et périmètre</summary><p>Annonce commerciale. Objet de l’accord et capacité annoncée de 750 MW.</p></details>
</li>
<li id="source-S10">
<span class="source-meta">S10 · OpenAI · Publication : 2026-02-12 · Consulté le : 2026-12-14</span>
<a href="https://openai.com/fr-FR/index/introducing-gpt-5-3-codex-spark/" target="_blank" rel="noopener noreferrer">La préversion de Codex-Spark sur les puces de Cerebras</a>
<details><summary>Passages et périmètre</summary><p>Présentation du modèle, matériel Cerebras et accès expérimental dans ChatGPT Pro.</p></details>
</li>
<li id="source-S11">
<span class="source-meta">S11 · OpenAI · Publication : 2026-08-13 · Consulté le : 2026-12-14</span>
<a href="https://openai.com/fr-FR/index/previewing-ultrafast/" target="_blank" rel="noopener noreferrer">Présentation du mode Ultrafast de GPT‑5.6 Sol</a>
<details><summary>Passages et périmètre</summary><p>Présentation du mode Ultrafast pour GPT‑5.6 Sol et rôle de Cerebras.</p></details>
</li>
<li id="source-S12">
<span class="source-meta">S12 · Reuters · via Investing.com · Publication : 2026-11-12 · Consulté le : 2026-12-14</span>
<a href="https://www.investing.com/news/stock-market-news/cerebras-raises-annual-sales-forecast-on-strong-ailinked-demand-5023203" target="_blank" rel="noopener noreferrer">Andrew Feldman évoque les limites du déploiement d’Ultrafast</a>
<details><summary>Passages et périmètre</summary><p>Propos d’Andrew Feldman rapportés par Reuters sur la capacité nécessaire au déploiement d’Ultrafast. La disponibilité reste une appréciation du dirigeant.</p></details>
</li>
<li id="source-S13">
<span class="source-meta">S13 · SEC · EDGAR · CIK 0002021728 · Publication : non précisée · Consulté le : 2026-12-14</span>
<a href="https://data.sec.gov/submissions/CIK0002021728.json" target="_blank" rel="noopener noreferrer">Dépôts de Cerebras Systems auprès de la SEC</a>
<details><summary>Passages et périmètre</summary><p>Registre de dépôts de Cerebras, consulté le 14 décembre 2026. Les champs filingDate et reportDate distinguent dépôt et période couverte.</p></details>
</li>
</ol>
