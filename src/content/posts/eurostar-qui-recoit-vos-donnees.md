---
title: "Eurostar, qui d’autre connaît votre numéro de siège ?"
seoTitle: "Eurostar, qui reçoit vos données de voyage ? | l0g"
ogTitle: "Eurostar, qui connaît votre place ?"
description: "Après l’incident chez Eurostar, nous avons cherché qui reçoit vos données de voyage et comment obtenir les noms."
pubDate: "2026-12-23T12:19:00+01:00"
updatedDate: "2026-12-23T12:19:00+01:00"
tags: ["Voyage","Eurostar","Données personnelles","Cybersécurité","RGPD","Sous-traitance"]
draft: false
ogImage: "/illustrations/news/eurostar-billet-donnees-20261223.jpg"
ogLayout: "immersive"
quickTake:
  fact: "Eurostar situe l’incident du 17 décembre dans l’application d’un prestataire. Des références de réservation et des numéros de siège ont pu être consultés."
  importance: "Une agence, son système de réservation et le service de restauration peuvent chacun traiter des informations sur un même voyage. Le passager peut demander qui a reçu ses données."
  uncertainty: "Le fournisseur concerné, le nombre de voyageurs et le détail des éventuels accès restent inconnus dans les pièces consultées."
---

Un inconnu vous appelle pour vous annoncer que votre Eurostar est annulé. Vous vous méfiez. Il vous donne la date du départ, la référence de votre réservation et, pour lever vos derniers doutes, votre numéro de siège. À quel moment avez-vous commencé à le croire ?

Cet appel est imaginaire. Les trois renseignements, eux, figurent parmi ceux qu’un tiers **a pu consulter** selon le message envoyé par Eurostar à des voyageurs et rapporté par *FrenchBreaches* et *The Record*. Et si la compagnie doit vraiment changer l’horaire de votre train, elle utilise justement les coordonnées de la réservation pour vous écrire par mail ou par SMS. [S03](#source-S03) [S04](#source-S04) [S05](#source-S05)

Dans son communiqué daté du samedi 19 décembre, Eurostar situe l’incident au jeudi 17, dans une application fournie par un prestataire. La compagnie dit avoir prévenu tous les clients concernés et écarte toute compromission des mots de passe, des données de paiement et des informations de passeport. Reuters rapporte sa déclaration le dimanche 20. [S01](#source-S01) [S02](#source-S02)

La notification aux voyageurs apporte un détail que le communiqué laisse de côté. Les équipes opérationnelles d’Eurostar utilisaient cette application. Les noms, adresses électroniques et trajets font partie des données potentiellement exposées. Pour certains voyageurs, la liste comprend aussi un téléphone, une date de naissance ou une demande d’assistance. Selon Eurostar, ces demandes ne comportaient aucune précision médicale. [S03](#source-S03) [S04](#source-S04)

Le nom du prestataire et le nombre de voyageurs concernés restent inconnus. [S04](#source-S04)

Pour comprendre comment un renseignement aussi précis peut se retrouver chez un fournisseur, nous avons remonté le parcours d’un billet. **Qui a besoin de savoir où vous êtes assis pour que votre voyage se passe bien ?** Une partie de la réponse se trouve à la page 19 d’un manuel destiné aux agences. Elle concerne le déjeuner.

## Le déjeuner du premier passager

Prenons un Paris-Londres en Eurostar Plus réservé en agence pour deux personnes, dont une seule souhaite un repas végétalien. Dans son guide de juillet 2026, Eurostar explique comment faire tenir cette demande en quelques caractères dans Amadeus, le système qu’utilise l’agence de notre exemple. [S06](#source-S06)

L’agent commence par ouvrir un dossier de réservation. Il y inscrit notamment un nom et un numéro de téléphone. Il attend que les places soient attribuées, puis saisit `SRVGML/P1`. À la fin de la commande, **P1** désigne le premier passager du dossier. Son voisin peut manger autre chose. L’agent doit encore vérifier que le service a bien été confirmé. [S06](#source-S06)

<figure class="infographic" id="figure-01" style="width:100%;max-width:436px;margin:2.1rem auto 2.45rem;padding-bottom:.4rem">
<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="est1t est1d" viewBox="0 0 400 251" style="display:block;width:100%;height:auto">
<title id="est1t">Un menu spécial pour une seule place</title>
<desc id="est1d">Dans le dossier Amadeus, la demande de repas végétalien vise le premier passager après attribution des sièges.</desc>
<rect x="1" y="1" width="398" height="249" rx="14" stroke="var(--color-line-strong)" fill="var(--color-surface)"/>
<g font-family="var(--font-read,system-ui,sans-serif)" stroke-linejoin="round" stroke-linecap="round" font-weight="400">
<text x="200" y="27" text-anchor="middle" fill="var(--color-bright)" font-size="16">Un menu spécial pour une seule place</text>
<path fill="none" stroke="var(--color-line-strong)" stroke-width="1" d="M18 41H382"/>
<text x="19" y="66" text-anchor="start" fill="var(--color-muted)" font-size="13.7">Dossier commun</text>
<text x="379" y="66" text-anchor="end" fill="var(--color-muted)" font-size="13.7">Places attribuées</text>
<rect x="19" y="81" width="153" height="99" rx="9" stroke="var(--color-line-strong)" fill="var(--color-surface)"/>
<path fill="none" stroke="var(--color-line-strong)" stroke-width="1" stroke-dasharray="4 4" d="M19 143H172"/>
<text x="95" y="104" text-anchor="middle" fill="var(--color-bright)" font-size="15">SRVGML</text>
<text x="95" y="129" text-anchor="middle" fill="var(--color-bright)" font-size="13.7">Repas végétalien</text>
<text x="95" y="167" text-anchor="middle" fill="var(--color-signal)" font-size="16">/P1</text>
<path fill="none" stroke="var(--color-signal)" stroke-width="1.65" d="M172 159H190Q201 159 201 148V113Q201 102 212 102H242M236 97L242 102L236 107"/>
<g transform="translate(270 102)">
<path fill="none" stroke="var(--color-signal)" stroke-width="1.35" d="M-19 -13H-13V9H13V-13H19V12Q19 18 13 18H-13Q-19 18 -19 12Z M-10 -12Q-10 -17 -5 -17H5Q10 -17 10 -12V5H-10Z"/>
</g>
<text x="313" y="107" text-anchor="middle" fill="var(--color-signal)" font-size="14.2">P1</text>
<g transform="translate(358 102)">
<path fill="none" stroke="var(--color-signal)" stroke-width="1.35" d="M-15 7H15M-13 4A13 13 0 0 1 13 4ZM0 -9V-12M-2 -12H2 M-10 1Q-9 -3 -5 -4"/>
</g>
<g transform="translate(270 172)">
<path fill="none" stroke="var(--color-muted)" stroke-width="1.35" d="M-19 -13H-13V9H13V-13H19V12Q19 18 13 18H-13Q-19 18 -19 12Z M-10 -12Q-10 -17 -5 -17H5Q10 -17 10 -12V5H-10Z"/>
</g>
<text x="313" y="177" text-anchor="middle" fill="var(--color-muted)" font-size="14.2">P2</text>
<path fill="none" stroke="var(--color-muted)" stroke-width="1.25" d="M350 172H366"/>
<path fill="none" stroke="var(--color-line-strong)" stroke-width="1" d="M19 207H381"/>
<text x="200" y="232" text-anchor="middle" fill="var(--color-bright)" font-size="13.8">P1 désigne le premier voyageur du dossier.</text>
</g>
</svg>
<figcaption style="font-size:.86rem;line-height:1.55;margin-top:.7rem">Exemple tiré du guide de juillet 2026. La demande vise une personne. L’agent vérifie ensuite sa confirmation. <a href="#source-S06">S06</a></figcaption>
</figure>

Le guide indique comment passer commande. La politique de confidentialité d’Eurostar nous apprend qui en reçoit une partie. Pour servir le repas demandé, la compagnie communique des données à l’entreprise chargée de la restauration à bord. Lesquelles ? Pour livrer un plateau, un numéro de train, une voiture et une place pourraient suffire. Le document laisse ouverte une question toute simple. Le nom arrive-t-il aussi en cuisine ? [S07](#source-S07)

La réponse compte d’autant plus qu’un plateau peut en dire long. Eurostar relève qu’un menu casher ou halal peut suggérer une religion, un repas sans gluten un problème de santé. On peut commander l’un ou l’autre par goût. Le risque tient précisément aux conclusions qu’un tiers pourrait en tirer. **Les choix de repas servent ici à retracer un partage ordinaire** et ne figurent pas dans la liste des données potentiellement touchées rapportée par les deux publications. [S03](#source-S03) [S04](#source-S04) [S07](#source-S07)

## Combien d’entreprises pour un seul billet ?

Dans ce seul exemple, on rencontre déjà **trois intervenants autour d’Eurostar**. L’agence prend la commande, Amadeus la transmet et le prestataire de restauration reçoit les indications utiles au repas. Ce décompte porte sur des fonctions. Une vente directe sur le site de la compagnie enlève l’agence de notre parcours. Une demande d’assistance peut y faire entrer le gestionnaire de la gare. [S06](#source-S06) [S07](#source-S07)

Même en gardant le billet à la main, on aurait du mal à compter les sociétés. Sous la marque Eurostar, la britannique Eurostar International Limited et la belge THI Factory se présentent comme [responsables conjoints du traitement](/glossaire/responsable-du-traitement/). Elles décident ensemble pourquoi et comment utiliser les informations des voyageurs. Elles expliquent aussi qu’une société du groupe peut héberger les bases de l’autre. Pour l’assistance en gare en France, Eurostar décrit une responsabilité partagée avec l’entreprise qui gère la gare et assure cette prestation. [S07](#source-S07)

Quant à la place disponible sur l’écran de l’agence, qui la tient à jour ? L’éditeur Sqills raconte avoir mis en service en mars 2020 le système de réservation et de billetterie S3 Passenger chez Eurostar. Il a raccordé son logiciel aux grands réseaux de distribution utilisés par les agences. Sur la fiche technique du produit, une autre entreprise apparaît. Sqills indique que son logiciel est intégralement hébergé chez Amazon Web Services, ou AWS. [S08](#source-S08) [S09](#source-S09)

<figure class="infographic" id="figure-02" style="width:100%;max-width:436px;margin:2.1rem auto 2.45rem;padding-bottom:.4rem">
<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="est2t est2d" viewBox="0 0 400 293" style="display:block;width:100%;height:auto">
<title id="est2t">Deux chemins pour réserver un train</title>
<desc id="est2d">Une agence via Amadeus ou un client professionnel via Spotnana. Eurostar partage les informations utiles aux services demandés.</desc>
<rect x="1" y="1" width="398" height="291" rx="14" stroke="var(--color-line-strong)" fill="var(--color-surface)"/>
<g font-family="var(--font-read,system-ui,sans-serif)" stroke-linejoin="round" stroke-linecap="round" font-weight="400">
<text x="200" y="27" text-anchor="middle" fill="var(--color-bright)" font-size="16">Deux chemins pour réserver un train</text>
<path fill="none" stroke="var(--color-line-strong)" stroke-width="1" d="M18 41H382"/>
<g transform="translate(95 67)">
<path fill="none" stroke="var(--color-bright)" stroke-width="1.35" d="M-14 -10H14V7H-14ZM-7 11H7M0 7V11M-9 -5H-5M-9 0H-5M0 -5H9M0 0H6"/>
</g>
<text x="95" y="99" text-anchor="middle" fill="var(--color-bright)" font-size="14">Agence de voyages</text>
<path fill="none" stroke="var(--color-signal)" stroke-width="1.65" d="M95 108v22q0 12 12 12H171"/>
<g transform="translate(95 120)">
<path fill="none" stroke="var(--color-signal)" stroke-width="1.35" d="M-4 -5L0 0L4 -5"/>
</g>
<text x="107" y="127" text-anchor="start" fill="var(--color-signal)" font-size="13.7">Amadeus</text>
<g transform="translate(305 67)">
<path fill="none" stroke="var(--color-bright)" stroke-width="1.35" d="M-15 10H15 M-12 10V-3H12V10 M-14 -3L0 -12L14 -3 M-7 1V6M7 1V6M-2 10V2H2V10"/>
</g>
<text x="305" y="99" text-anchor="middle" fill="var(--color-bright)" font-size="14">Entreprise</text>
<path fill="none" stroke="var(--color-signal)" stroke-width="1.65" d="M305 108v22q0 12 -12 12H229"/>
<g transform="translate(305 120)">
<path fill="none" stroke="var(--color-signal)" stroke-width="1.35" d="M-4 -5L0 0L4 -5"/>
</g>
<text x="293" y="127" text-anchor="end" fill="var(--color-signal)" font-size="13.7">Spotnana</text>
<circle cx="200" cy="142" r="24" stroke="var(--color-signal)" fill="var(--color-surface)" stroke-width="1.25"/>
<g transform="translate(200 142)">
<path fill="none" stroke="var(--color-bright)" stroke-width="1.35" d="M-14 3V-8Q-14 -11 -10 -11H0C7 -11 15 0 15 4H-11Q-14 4 -14 3Z M-1 -8H4L10 -2H1Z M-10 -6H-7M-10 -2H-7 M-16 10H16M-10 5A3 3 0 0 0 -4 5M3 5A3 3 0 0 0 9 5"/>
</g>
<text x="200" y="187" text-anchor="middle" fill="var(--color-bright)" font-size="15.2">Eurostar</text>
<path fill="none" stroke="var(--color-muted)" stroke-width="1.2" stroke-dasharray="4 4" d="M200 195V209 M95 228V221Q95 209 107 209H293Q305 209 305 221V228"/>
<g transform="translate(95 228)">
<path fill="none" stroke="var(--color-muted)" stroke-width="1.35" d="M-4 -5L0 0L4 -5"/>
</g>
<g transform="translate(305 228)">
<path fill="none" stroke="var(--color-muted)" stroke-width="1.35" d="M-4 -5L0 0L4 -5"/>
</g>
<g transform="translate(95 251)">
<path fill="none" stroke="var(--color-bright)" stroke-width="1.35" d="M-15 7H15M-13 4A13 13 0 0 1 13 4ZM0 -9V-12M-2 -12H2 M-10 1Q-9 -3 -5 -4"/>
</g>
<g transform="translate(305 251)">
<path fill="none" stroke="var(--color-bright)" stroke-width="1.35" d="M-4 -9A3 3 0 1 1 2 -9A3 3 0 1 1 -4 -9ZM-3 -5L-2 3H6L10 10H14 M-2 -1H5 M-7 -1A7 7 0 1 0 2 7"/>
</g>
<text x="95" y="279" text-anchor="middle" fill="var(--color-bright)" font-size="13.9">Restauration</text>
<text x="305" y="279" text-anchor="middle" fill="var(--color-bright)" font-size="13.9">Assistance en gare</text>
</g>
</svg>
<figcaption style="font-size:.86rem;line-height:1.55;margin-top:.7rem">Deux canaux de vente alternatifs. En pointillés, les services sur demande. Le dessin indique les rôles, sans attribuer l’incident. <a href="#source-S06">S06</a> <a href="#source-S07">S07</a> <a href="#source-S10">S10</a></figcaption>
</figure>

En étudiant un autre circuit de vente, nous avons retrouvé Amazon à l’autre bout de la réservation. Le 16 décembre, Eurostar a publié une annonce de Spotnana, une plateforme de voyages d’affaires. Les entreprises clientes peuvent désormais y réserver les trains Eurostar grâce à une connexion directe avec la compagnie. L’annonce précise que la plateforme permet même de recueillir et de transmettre pendant la réservation les renseignements demandés pour le passage de la frontière. [S10](#source-S10)

À la page 3 de son livre blanc de 2023, Spotnana situait déjà chez AWS les serveurs qui font fonctionner sa plateforme. Ce document décrit son installation de l’époque. Il serait aventureux d’en déduire où a séjourné un dossier de décembre 2026. Deux logiciels hébergés chez le même fournisseur peuvent d’ailleurs conserver des fichiers entièrement séparés. [S11](#source-S11)

Le mot « direct » décrit ici la liaison commerciale et technique entre le vendeur et le transporteur. Pour compter les entreprises qui travaillent derrière le vendeur, il faut ouvrir son contrat. **Les documents sur l’incident ne mettent en cause aucun des prestataires nommés ici.**

## Qui choisit les sous-traitants ?

Dans ses conditions mises à jour en janvier 2026, Spotnana s’engage à tenir une liste de ses propres [sous-traitants](/glossaire/sous-traitant-rgpd/). La plateforme la communique sur demande. Son client professionnel peut aussi s’inscrire pour être prévenu au moins 30 jours avant qu’un nouveau fournisseur commence à traiter ses données. [S12](#source-S12)

C’est à l’entreprise qui achète le service que revient le droit de contester ce choix. Le salarié dont le nom figure sur le billet peut donc très bien ignorer qu’un nouvel intervenant va traiter ses informations.

Le règlement général sur la protection des données (RGPD) donne un sens précis au mot sous-traitant. C’est l’organisme qui traite les données pour le compte d’un autre, selon ses instructions. S’il veut lui-même déléguer une partie du travail, il lui faut une autorisation écrite préalable, qui peut être générale. Dans ce cas, il doit signaler les ajouts ou remplacements prévus et laisser à son client la possibilité de s’y opposer. Il reste responsable devant lui des obligations confiées au suivant. [S13](#source-S13)

En octobre 2024, le Comité européen de la protection des données a précisé jusqu’où le donneur d’ordre doit pouvoir remonter. Selon le Comité, il devrait avoir à tout moment sous la main le nom, l’adresse et un contact pour **chaque échelon de la sous-traitance**. L’ampleur des vérifications dépend ensuite du risque. [S14](#source-S14)

Même un fournisseur rayé de la liste peut garder un fichier. Deezer en a fait l’expérience. La CNIL a établi que son ancien prestataire publicitaire Mobius Solutions avait conservé une copie des données de plus de 46 millions d’utilisateurs au-delà du contrat, alors qu’il devait les effacer. En décembre 2025, la CNIL lui a infligé un million d’euros d’amende. Notre enquête sur [les données qui survivent à la fin d’un contrat](/posts/commerce-traces-donnees-apres-fin-contrat/) revient sur cette affaire. [S15](#source-S15)

## Une fuite le jeudi, une annonce le samedi

Les dates d’Eurostar invitent à sortir le calendrier. On entend souvent qu’une entreprise aurait 72 heures pour prévenir ses clients. Dans le droit européen, ce délai concerne un autre destinataire. [S01](#source-S01) [S13](#source-S13)

Le sous-traitant qui découvre une violation de données personnelles doit alerter le responsable du traitement au plus vite. Dès que ce dernier en prend connaissance, il doit en principe avertir l’autorité compétente dans les meilleurs délais et, si possible, sous 72 heures. Il peut s’en dispenser si la violation est peu susceptible de créer un risque pour les personnes. Au-delà des 72 heures, il lui faut expliquer le retard. [S13](#source-S13)

<figure class="infographic" id="figure-03" style="width:100%;max-width:436px;margin:2.1rem auto 2.45rem;padding-bottom:.4rem">
<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="est3t est3d" viewBox="0 0 400 288" style="display:block;width:100%;height:auto">
<title id="est3t">Qui doit prévenir qui, et quand ?</title>
<desc id="est3d">Le sous-traitant informe le responsable sans délai injustifié. Le délai de 72 heures vise le régulateur. En cas de risque élevé, les personnes sont en principe averties au plus vite.</desc>
<rect x="1" y="1" width="398" height="286" rx="14" stroke="var(--color-line-strong)" fill="var(--color-surface)"/>
<g font-family="var(--font-read,system-ui,sans-serif)" stroke-linejoin="round" stroke-linecap="round" font-weight="400">
<text x="200" y="27" text-anchor="middle" fill="var(--color-bright)" font-size="16">Qui doit prévenir qui, et quand ?</text>
<path fill="none" stroke="var(--color-line-strong)" stroke-width="1" d="M18 41H382"/>
<g transform="translate(47 77)">
<path fill="none" stroke="var(--color-bright)" stroke-width="1.35" d="M-14 -12H14V-2H-14ZM-14 2H14V12H-14ZM-10 -7H-8M-10 7H-8M3 -7H10M3 7H10"/>
</g>
<text x="47" y="111" text-anchor="middle" fill="var(--color-bright)" font-size="13.5">Prestataire</text>
<path fill="none" stroke="var(--color-signal)" stroke-width="1.65" d="M76 77H298M291 72L298 77L291 82"/>
<text x="186" y="65" text-anchor="middle" fill="var(--color-bright)" font-size="13.8">Violation détectée</text>
<text x="186" y="99" text-anchor="middle" fill="var(--color-signal)" font-size="13.5">Sans retard injustifié</text>
<g transform="translate(340 77)">
<path fill="none" stroke="var(--color-bright)" stroke-width="1.35" d="M-15 10H15 M-12 10V-3H12V10 M-14 -3L0 -12L14 -3 M-7 1V6M7 1V6M-2 10V2H2V10"/>
</g>
<text x="340" y="111" text-anchor="middle" fill="var(--color-bright)" font-size="13.5">Responsable</text>
<path fill="none" stroke="var(--color-signal)" stroke-width="1.5" d="M340 119V133Q340 143 330 143H104Q90 143 90 157V174 M302 143V174"/>
<circle cx="302" cy="143" r="3" stroke="var(--color-signal)" fill="var(--color-signal)" stroke-width="1.25"/>
<g transform="translate(90 174)">
<path fill="none" stroke="var(--color-signal)" stroke-width="1.35" d="M-4 -5L0 0L4 -5"/>
</g>
<g transform="translate(302 174)">
<path fill="none" stroke="var(--color-signal)" stroke-width="1.35" d="M-4 -5L0 0L4 -5"/>
</g>
<g transform="translate(90 197)">
<path fill="none" stroke="var(--color-bright)" stroke-width="1.35" d="M-15 10H15 M-12 10V-3H12V10 M-14 -3L0 -12L14 -3 M-7 1V6M7 1V6M-2 10V2H2V10"/>
</g>
<g transform="translate(302 197)">
<path fill="none" stroke="var(--color-bright)" stroke-width="1.35" d="M-5 -7A5 5 0 1 0 5 -7A5 5 0 1 0 -5 -7 M-10 10Q-10 1 0 1Q10 1 10 10"/>
</g>
<text x="90" y="229" text-anchor="middle" fill="var(--color-bright)" font-size="14">Autorité</text>
<text x="302" y="229" text-anchor="middle" fill="var(--color-bright)" font-size="14">Voyageurs</text>
<text x="90" y="252" text-anchor="middle" fill="var(--color-signal)" font-size="13.5">Sous 72 h si possible</text>
<text x="302" y="252" text-anchor="middle" fill="var(--color-signal)" font-size="13.5">Au plus vite</text>
<text x="90" y="272" text-anchor="middle" fill="var(--color-muted)" font-size="13.2">Sauf risque peu probable</text>
<text x="302" y="272" text-anchor="middle" fill="var(--color-muted)" font-size="13.2">Si risque élevé probable</text>
</g>
</svg>
<figcaption style="font-size:.86rem;line-height:1.55;margin-top:.7rem">Règles européennes, sous réserve des exceptions prévues. Le délai pour avertir l’autorité court dès que le responsable prend connaissance de la violation. <a href="#source-S13">S13</a></figcaption>
</figure>

Pour le voyageur, le critère est la probabilité d’un **risque élevé**. Sauf exception prévue par le règlement, il faut alors le prévenir au plus vite. Si le premier indice d’une fraude peut être un appel à propos du départ de demain matin, chaque heure gagnée a un intérêt évident. Les dates du communiqué et de la dépêche ne révèlent ni l’heure à laquelle les différents acteurs ont eu connaissance de la violation, ni les éventuels échanges avec une autorité. [S13](#source-S13)

## Le voyageur doit-il poursuivre tout le monde ?

Imaginons que l’appel du début ait convaincu un voyageur de payer un supplément fictif. Pour obtenir réparation au titre du RGPD, il lui faudrait établir une violation du règlement, le dommage subi et le lien entre les deux. Le reçu bancaire documenterait le paiement. Il resterait notamment à établir d’où venaient les renseignements utilisés au téléphone. La précision de l’appel est un indice d’autant plus difficile à interpréter que la réservation a circulé. [S16](#source-S16) [S17](#source-S17)

La Cour de justice de l’Union européenne a examiné le cas d’une attaque contre l’administration fiscale bulgare. Elle a rappelé que le responsable doit pouvoir démontrer que ses mesures de sécurité étaient adaptées. La seule intrusion ne tranche pas ce point. Elle a aussi reconnu que la crainte fondée de voir ses données utilisées à mauvais escient pouvait constituer à elle seule un dommage moral. [S18](#source-S18)

Un sous-traitant engage sa responsabilité s’il manque aux obligations que le règlement lui impose directement ou s’il sort des instructions licites reçues. Chacun peut s’exonérer en démontrant que le fait à l’origine du dommage ne lui est nullement imputable. Et si plusieurs acteurs du même traitement sont responsables du même dommage, **la victime peut réclamer la totalité à un seul d’entre eux**. À celui qui a payé de se retourner ensuite contre les autres pour récupérer leur part. [S16](#source-S16)

## Le passager peut demander des noms

En janvier 2019, un homme désigné par les initiales RW a demandé à la poste autrichienne à qui elle avait communiqué ses données. Elle lui a parlé de son activité d’édition d’annuaires et de ses partenaires commerciaux. Il voulait leurs noms. Il a porté l’affaire devant les tribunaux. [S19](#source-S19)

Le 12 janvier 2023, la Cour de justice [lui a donné raison sur le principe](https://curia.europa.eu/site/upload/docs/application/pdf/2023-01/cp230004fr.pdf). Lorsqu’une personne exerce son droit d’accès, elle peut obtenir l’identité des destinataires auxquels ses données ont été ou seront communiquées. Les catégories suffisent si les destinataires sont impossibles à identifier ou si le responsable démontre que la demande est manifestement infondée ou excessive. [S19](#source-S19)

C’est une piste très concrète pour qui a reçu le message d’Eurostar. La compagnie accepte une requête à la fois sur son [formulaire de demande de données](https://help.eurostar.com/faq/fr-fr/question/Comment-fonctionne-le-formulaire-de-demande-de-donn%C3%A9es-en-ligne). Pour un billet acheté en agence, le point de vente pourra répondre sur les traitements dont il est responsable. Pour les données gérées conjointement par les deux sociétés d’Eurostar, le voyageur peut exercer ses droits auprès de l’une comme de l’autre. [S07](#source-S07) [S13](#source-S13) [S21](#source-S21)

Voici la demande que nous adresserions à la compagnie, en précisant la date et la référence du voyage dans son formulaire officiel.

> Au titre de l’article 15 du RGPD, je souhaite connaître l’identité des destinataires auxquels vous avez communiqué mes données personnelles pour cette réservation.

La réponse est en principe due sous un mois à compter de la réception. Une prolongation de deux mois est possible si la complexité ou le nombre de demandes le justifie. Elle doit être motivée et annoncée pendant le premier mois. [S20](#source-S20)

Le droit d’accès porte sur les destinataires de vos données. L’enquête sur l’intrusion, elle, doit établir qui a pu s’en emparer. En attendant, si un inconnu vous récite votre billet, raccrochez. Pour vérifier le voyage, Eurostar recommande de passer directement par son application ou son site officiel. **Votre interlocuteur vient de prouver qu’il connaît votre place. Vous ignorez toujours qui il est.** [S01](#source-S01)

## Limites

Enquête arrêtée au 23 décembre 2026. Nous avons reconstitué des circuits possibles à partir des modes d’emploi, notices et conditions publiés. Le trajet en duo et l’appel sont des illustrations. Les accords propres à chaque vente, les journaux d’accès et la liste des destinataires d’un billet précis restent inconnus. L’analyse juridique porte sur le droit de l’Union européenne. Les conditions publiées par Spotnana décrivent sa relation avec ses clients professionnels.

## Sources

<ol class="sources-list" role="list">
<li id="source-S01">
<span class="source-meta">S01 · Eurostar · Publication : 2026-12-19 · Consulté le : 2026-12-23</span>
<a href="https://press.eurostar.com/incident-de-securite-des-donnees/?country=FR&amp;lang=fra" target="_blank" rel="noopener noreferrer">Communiqué et consignes aux voyageurs</a>
<details><summary>Passages et périmètre</summary><p>Incident du 17 décembre. Données écartées par la compagnie, clients prévenus et vérification par les canaux officiels.</p></details>
</li>
<li id="source-S02">
<span class="source-meta">S02 · Reuters · London South East · Publication : 2026-12-20 · Consulté le : 2026-12-23</span>
<a href="https://www.lse.co.uk/news/eurostar-reports-data-security-incident-involving-supplier-app-b2nniffsp6mvtbl.html" target="_blank" rel="noopener noreferrer">La déclaration du dimanche à Reuters</a>
<details><summary>Passages et périmètre</summary><p>Dépêche du 20 décembre à 21 h 29 sur le site de reprise. Cette date est celle de la dépêche.</p></details>
</li>
<li id="source-S03">
<span class="source-meta">S03 · FrenchBreaches · Publication : 2026-12-20 · Consulté le : 2026-12-23</span>
<a href="https://frenchbreaches.com/alertes/eurostar-cyberattaque-fuite-donnees-voyageurs-mxvu0jwi0nmwai30" target="_blank" rel="noopener noreferrer">La notification reçue par des voyageurs</a>
<details><summary>Passages et périmètre</summary><p>Mise à jour le 21 décembre. Paragraphes sur l’application utilisée par les équipes opérationnelles et les champs potentiellement exposés. Pour la date des faits, nous retenons le communiqué d’Eurostar.</p></details>
</li>
<li id="source-S04">
<span class="source-meta">S04 · The Record · Daryna Antoniuk · Publication : 2026-12-21 · Consulté le : 2026-12-23</span>
<a href="https://therecord.media/eurostar-cyberattack-europe-trains" target="_blank" rel="noopener noreferrer">Les données de réservation mentionnées dans le message</a>
<details><summary>Passages et périmètre</summary><p>Début de l’article. Le journal renvoie à la même notification que FrenchBreaches. Le nombre de personnes et le nom du prestataire manquent.</p></details>
</li>
<li id="source-S05">
<span class="source-meta">S05 · Eurostar for Agents · Publication : date non précisée · Consulté le : 2026-12-23</span>
<a href="https://eurostarforagents.com/exclusif/disruption-comms-process/" target="_blank" rel="noopener noreferrer">Quand un train change d’horaire</a>
<details><summary>Passages et périmètre</summary><p>Annulations et changements d’horaire. Coordonnées du dossier utilisées pour les courriels et les SMS.</p></details>
</li>
<li id="source-S06">
<span class="source-meta">S06 · Eurostar for Agents · Version : 2026-07 · Consulté le : 2026-12-23</span>
<a href="https://eurostarforagents.com/wp-content/uploads/2026/02/Amadeus-Guide-2026-1.pdf#page=23" target="_blank" rel="noopener noreferrer">Réserver une place et un repas dans Amadeus</a>
<details><summary>Passages et périmètre</summary><p>Édition datée de juillet en couverture. Pages imprimées 5, 15 et 19, vues 7, 19 et 23 du PDF. Exemple SRVGML/P1 et vérification de la confirmation.</p></details>
</li>
<li id="source-S07">
<span class="source-meta">S07 · Eurostar · Publication : date non précisée · Consulté le : 2026-12-23</span>
<a href="https://www.eurostar.com/us-en/privacy-policy" target="_blank" rel="noopener noreferrer">Les sociétés responsables et le partage des données</a>
<details><summary>Passages et périmètre</summary><p>Notice du groupe en anglais, rubriques 2 à 5, 7 à 9 et 12. Identité des sociétés, données de voyage, restauration, assistance et accès. Le texte décrit plusieurs usages possibles.</p></details>
</li>
<li id="source-S08">
<span class="source-meta">S08 · Sqills · Publication : date non précisée · Consulté le : 2026-12-23</span>
<a href="https://www.sqills.com/cases/eurostar" target="_blank" rel="noopener noreferrer">La mise en service de S3 Passenger chez Eurostar</a>
<details><summary>Passages et périmètre</summary><p>Rubriques Teamwork et Timeless technologies. Récit de l’éditeur sur mars 2020 et la connexion aux systèmes des agences.</p></details>
</li>
<li id="source-S09">
<span class="source-meta">S09 · Sqills · Publication : date non précisée · Consulté le : 2026-12-23</span>
<a href="https://www.sqills.com/s3-passenger/" target="_blank" rel="noopener noreferrer">L’hébergement du logiciel de réservation</a>
<details><summary>Passages et périmètre</summary><p>Présentation de S3 Passenger, passage sur la capacité et l’hébergement intégral sur AWS. Indication générale de l’éditeur.</p></details>
</li>
<li id="source-S10">
<span class="source-meta">S10 · Spotnana · Eurostar · Publication : 2026-12-16 · Consulté le : 2026-12-23</span>
<a href="https://press.eurostar.com/spotnana-announces-industry-first-direct-integration-with-eurostar-to-power-next-generation-rail-travelspotnana-expands-global-rail-offering-with-access-to-western-europes-largest-high-speed-rail-net/?country=UK&amp;lang=eng" target="_blank" rel="noopener noreferrer">Une liaison directe pour les voyages d’affaires</a>
<details><summary>Passages et périmètre</summary><p>Annonce publiée par Eurostar. Réservation et transmission des informations préalables sur les voyageurs. Aucune mention de l’incident.</p></details>
</li>
<li id="source-S11">
<span class="source-meta">S11 · Spotnana · Version : 2023 · Consulté le : 2026-12-23</span>
<a href="https://www.spotnana.com/wp-content/uploads/2023/04/spotnana-security-white-paper-2023.pdf#page=3" target="_blank" rel="noopener noreferrer">Le prestataire cloud cité par Spotnana en 2023</a>
<details><summary>Passages et périmètre</summary><p>Livre blanc sur la sécurité, p. 3. La description technique est celle de 2023. Elle ne localise aucun billet de 2026.</p></details>
</li>
<li id="source-S12">
<span class="source-meta">S12 · Spotnana · Mise à jour : 2026-01-22 · Consulté le : 2026-12-23</span>
<a href="https://www.spotnana.com/legal/data-processing-addendum/" target="_blank" rel="noopener noreferrer">L’accès à la liste des sous-traitants ultérieurs</a>
<details><summary>Passages et périmètre</summary><p>Conditions mises à jour le 22 janvier, clauses sur l’autorisation générale, la liste sur demande, le préavis sur inscription et les objections du client professionnel.</p></details>
</li>
<li id="source-S13">
<span class="source-meta">S13 · CNIL · RGPD · Publication : date non précisée · Consulté le : 2026-12-23</span>
<a href="https://www.cnil.fr/fr/reglement-europeen-protection-donnees/chapitre4" target="_blank" rel="noopener noreferrer">Responsabilités et notification d’une violation</a>
<details><summary>Passages et périmètre</summary><p>Articles 26, 28, 32 à 34. Responsabilité conjointe, autorisations, sécurité, délais et exceptions. La CNIL reproduit le texte du règlement.</p></details>
</li>
<li id="source-S14">
<span class="source-meta">S14 · EDPB · Comité européen de la protection des données · Publication : 2024-10-07 · Consulté le : 2026-12-23</span>
<a href="https://www.edpb.europa.eu/system/files/documents/2024-10/edpb_opinion_202422_relianceonprocessors-sub-processors_en.pdf#page=11" target="_blank" rel="noopener noreferrer">Avis 22/2024 sur la chaîne des sous-traitants</a>
<details><summary>Passages et périmètre</summary><p>Adopté le 7 octobre 2024. Synthèse p. 2, analyse p. 9 à 11. Identification des acteurs et vérification proportionnée au risque.</p></details>
</li>
<li id="source-S15">
<span class="source-meta">S15 · CNIL · Publication : 2025-12-19 · Consulté le : 2026-12-23</span>
<a href="https://www.cnil.fr/fr/violation-de-donnees-sanction-dun-million-deuros-lencontre-de-la-societe-mobius-solutions-ltd" target="_blank" rel="noopener noreferrer">Deezer et la copie conservée par Mobius Solutions</a>
<details><summary>Passages et périmètre</summary><p>Décision du 11 décembre, annonce le 19. Plus de 46 millions d’utilisateurs concernés par la copie. Sanction administrative dans une autre affaire.</p></details>
</li>
<li id="source-S16">
<span class="source-meta">S16 · CNIL · RGPD · Publication : date non précisée · Consulté le : 2026-12-23</span>
<a href="https://www.cnil.fr/fr/reglement-europeen-protection-donnees/chapitre8" target="_blank" rel="noopener noreferrer">Le droit à réparation</a>
<details><summary>Passages et périmètre</summary><p>Article 82, paragraphes 1 à 5. Conditions propres à chaque intervenant, exonération et recours entre les parties responsables.</p></details>
</li>
<li id="source-S17">
<span class="source-meta">S17 · CJUE · C-300/21 · Publication : 2023-05-04 · Consulté le : 2026-12-23</span>
<a href="https://curia.europa.eu/site/upload/docs/application/pdf/2023-05/cp230072fr.pdf" target="_blank" rel="noopener noreferrer">Les conditions d’une indemnisation</a>
<details><summary>Passages et périmètre</summary><p>Österreichische Post, communiqué relatif à l’arrêt du 4 mai 2023. Violation, préjudice et lien de causalité.</p></details>
</li>
<li id="source-S18">
<span class="source-meta">S18 · CJUE · C-340/21 · Publication : 2023-12-14 · Consulté le : 2026-12-23</span>
<a href="https://curia.europa.eu/site/upload/docs/application/pdf/2023-12/cp230191fr.pdf" target="_blank" rel="noopener noreferrer">La crainte d’une utilisation abusive après une attaque</a>
<details><summary>Passages et périmètre</summary><p>Résumé de l’arrêt sur l’administration fiscale bulgare, p. 1. Mesures de protection, preuve et dommage moral possible.</p></details>
</li>
<li id="source-S19">
<span class="source-meta">S19 · CJUE · C-154/21 · Publication : 2023-01-12 · Consulté le : 2026-12-23</span>
<a href="https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX%3A62021CJ0154" target="_blank" rel="noopener noreferrer">RW contre Österreichische Post, l’identité des destinataires</a>
<details><summary>Passages et périmètre</summary><p>Arrêt du 12 janvier 2023, points 17 à 20 et 51. Le dispositif précise les conditions et les exceptions à la communication des noms.</p></details>
</li>
<li id="source-S20">
<span class="source-meta">S20 · CNIL · RGPD · Publication : date non précisée · Consulté le : 2026-12-23</span>
<a href="https://www.cnil.fr/fr/reglement-europeen-protection-donnees/chapitre3" target="_blank" rel="noopener noreferrer">Exercer son droit d’accès</a>
<details><summary>Passages et périmètre</summary><p>Articles 12 et 15. Délais de réponse, destinataires et copie des données. Le droit s’exerce sous réserve des limites prévues par le règlement.</p></details>
</li>
<li id="source-S21">
<span class="source-meta">S21 · Eurostar · Help Centre · Publication : date non précisée · Consulté le : 2026-12-23</span>
<a href="https://help.eurostar.com/faq/fr-fr/question/Comment-fonctionne-le-formulaire-de-demande-de-donn%C3%A9es-en-ligne" target="_blank" rel="noopener noreferrer">Adresser une demande à Eurostar</a>
<details><summary>Passages et périmètre</summary><p>Formulaire, vérifications et renvoi au point de vente pour les informations détenues par celui-ci.</p></details>
</li>
</ol>
