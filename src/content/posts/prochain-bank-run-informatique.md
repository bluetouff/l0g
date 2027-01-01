---
title: "Le prochain bank run sera-t-il informatique ?"
seoTitle: "Bank run informatique : quand une banque solvable ne peut plus payer | l0g"
ogTitle: "Le prochain bank run sera-t-il informatique ?"
description: "Une cyberattaque peut bloquer les virements d’une banque solvable. Trois scénarios pour comprendre comment l’arrêt des paiements peut déclencher une ruée."
pubDate: "2027-01-01"
tags: ["banques", "liquidité", "cybersécurité", "paiements", "BCE", "FDIC"]
draft: false
ogImage: "/illustrations/news/bank-run-informatique-2027-01-01.jpg"
ogLayout: "immersive"
---

**À l’heure de payer les salaires, le compte de l’entreprise affiche toujours le bon montant. La banque a de quoi exécuter le virement. Elle le suspend pourtant : après une intrusion, elle doit vérifier que le solde est fiable et que l’ordre n’a pas déjà été exécuté. Si les clients se pressent ensuite de transférer leurs dépôts dès la réouverture, l’incident peut se doubler d’une crise de liquidité.**

La scène est fictive. En décembre 2026, le Comité européen du risque systémique a placé le risque cyber au premier rang des risques pour le système financier de l’Union européenne. La Réserve fédérale avait déjà décrit un motif de retrait qui survit à la solidité du bilan : les clients peuvent déplacer leur argent par crainte de perdre l’accès à leur compte. Une ruée bancaire, ou *bank run*, commence quand cette décision se propage et que les sorties de dépôts s’accélèrent. Pendant une mise à l’arrêt complète du canal concerné, les demandes peuvent s’accumuler sans que l’argent sorte. [S01](#source-S01) [S02](#source-S02)

## Un solde à l’écran et un virement reçu

Le dépôt est une dette de la banque envers son client. En face, la banque détient notamment des prêts, des titres et de la monnaie auprès de la banque centrale. La **solvabilité** tient à la valeur de ses actifs face à l’ensemble de ses dettes. La **liquidité** tient aux fonds qu’elle peut mobiliser à l’heure où elle doit payer. Les échéances changent tout : un prêt qui sera remboursé dans dix ans peut avoir de la valeur aujourd’hui et rester difficile à transformer en argent ce matin. Notre [guide de lecture du bilan bancaire](/guides/lire-la-solidite-d-une-banque/) détaille cette distinction. [S03](#source-S03) [S04](#source-S04)

La [**disponibilité opérationnelle**](/glossaire/disponibilite-de-service/) se vérifie en suivant le virement. La banque doit pouvoir authentifier le client, s’appuyer sur un registre fiable, puis transmettre l’ordre. Le règlement est le transfert de fonds qui solde l’opération entre les deux banques. La banque du bénéficiaire doit à son tour pouvoir créditer le bon compte. Un écran peut afficher le dernier solde connu alors que les écritures plus récentes restent à vérifier. Au retour du service, une question importe autant que le solde : parmi les opérations saisies juste avant l’arrêt, lesquelles sont déjà arrivées à destination ? Rejouer un ordre sans le vérifier peut faire payer deux fois. [S05](#source-S05) [S06](#source-S06) [S07](#source-S07)

## Trois chocs, le même lot de virements

La banque fictive part avec 120 millions d’euros d’actifs, 100 millions de dettes et 20 millions de fonds immédiatement mobilisables, compris dans ses actifs. Plusieurs clients demandent des virements pour un total de 15 millions. On arrête la simulation à la première échéance, avant toute intervention extérieure. [S03](#source-S03) [S04](#source-S04) [S05](#source-S05)

<figure class="bank-run-figure" style="margin:1.55rem 0 1.75rem;padding-bottom:0.35rem;">
<svg class="bank-run-desktop" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 304" role="img" aria-labelledby="bank-simulation-title bank-simulation-desc" style="width:100%;height:auto;max-width:540px;margin-inline:auto;border-radius:12px;">
<title id="bank-simulation-title">Un même lot de virements de 15 M€</title>
<desc id="bank-simulation-desc">Dans cette simulation fictive, après une perte sur prêts, les fonds propres sont négatifs et 15 millions peuvent matériellement être réglés. Après les sorties antérieures, la banque reste solvable et règle 8 millions. Après la cyberattaque, elle reste solvable et dispose de 20 millions, mais le canal suspendu ne règle rien.</desc>
<rect x="1" y="1" width="478" height="302" rx="11" fill="var(--color-surface)" stroke="var(--color-line-strong)"/>
<g font-family="system-ui, sans-serif" font-weight="400">
<text x="17" y="29" text-anchor="start" font-size="20" fill="var(--color-bright)">Un même lot de virements de 15 M€</text>
<path d="M17 44H463" fill="none" stroke="var(--color-line)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<text x="17" y="67" text-anchor="start" font-size="16" fill="var(--color-muted)">Choc initial</text>
<text x="198" y="67" text-anchor="start" font-size="16" fill="var(--color-muted)">Capacité</text>
<text x="342" y="67" text-anchor="start" font-size="16" fill="var(--color-muted)">À l’échéance</text>
<path d="M17 81H463" fill="none" stroke="var(--color-line)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="31" cy="112" r="14" fill="var(--color-surface)" stroke="var(--color-accent)" stroke-width="1.25"/>
<g transform="translate(31 112)"><path d="M-9 5h18M-8 1v-9h16v7M-6-3l4 4 3-4 5 5m-4 2h6" fill="none" stroke="var(--color-accent)" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></g>
<text x="53" y="108" text-anchor="start" font-size="17" fill="var(--color-bright)">Pertes sur prêts</text>
<text x="53" y="130" text-anchor="start" font-size="15" fill="var(--color-accent)">Actif net −10 M€</text>
<path d="M178 115h9m-4-4 4 4-4 4" fill="none" stroke="var(--color-line-strong)" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
<text x="198" y="108" text-anchor="start" font-size="17" fill="var(--color-bright)">20 M€ liquides</text>
<text x="198" y="130" text-anchor="start" font-size="15" fill="var(--color-muted)">Circuit ouvert</text>
<path d="M323 115h9m-4-4 4 4-4 4" fill="none" stroke="var(--color-line-strong)" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
<text x="342" y="102" text-anchor="start" font-size="17" fill="var(--color-signal)">15 M€ réglés</text>
<rect x="343" y="110" width="115" height="8" rx="5" fill="none" stroke="var(--color-line-strong)"/>
<rect x="343" y="110" width="115.0" height="8" rx="5" fill="var(--color-signal)"/>
<text x="342" y="138" text-anchor="start" font-size="15" fill="var(--color-muted)">0 M€ en attente</text>
<path d="M17 157H463" fill="none" stroke="var(--color-line)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="31" cy="188" r="14" fill="var(--color-surface)" stroke="var(--color-amber)" stroke-width="1.25"/>
<g transform="translate(31 188)"><path d="M-8-7h14v14H-8zM-5-3h8m-8 3h7m3-4 4 4-4 4" fill="none" stroke="var(--color-amber)" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></g>
<text x="53" y="184" text-anchor="start" font-size="17" fill="var(--color-bright)">Sorties de fonds</text>
<text x="53" y="206" text-anchor="start" font-size="15" fill="var(--color-amber)">Actif net +20 M€</text>
<path d="M178 191h9m-4-4 4 4-4 4" fill="none" stroke="var(--color-line-strong)" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
<text x="198" y="184" text-anchor="start" font-size="17" fill="var(--color-bright)">8 M€ liquides</text>
<text x="198" y="206" text-anchor="start" font-size="15" fill="var(--color-muted)">Circuit ouvert</text>
<path d="M323 191h9m-4-4 4 4-4 4" fill="none" stroke="var(--color-line-strong)" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
<text x="342" y="178" text-anchor="start" font-size="17" fill="var(--color-signal)">8 M€ réglés</text>
<rect x="343" y="186" width="115" height="8" rx="5" fill="none" stroke="var(--color-line-strong)"/>
<rect x="343" y="186" width="61.33" height="8" rx="5" fill="var(--color-signal)"/>
<text x="342" y="214" text-anchor="start" font-size="15" fill="var(--color-muted)">7 M€ en attente</text>
<path d="M17 233H463" fill="none" stroke="var(--color-line)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="31" cy="264" r="14" fill="var(--color-surface)" stroke="var(--color-topic-blue)" stroke-width="1.25"/>
<g transform="translate(31 264)"><path d="M-7 0h-4m22 0H7M-8-4v8m16-8v8M-5 5l4-10m1 10 4-10" fill="none" stroke="var(--color-topic-blue)" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></g>
<text x="53" y="260" text-anchor="start" font-size="17" fill="var(--color-bright)">Cyberattaque</text>
<text x="53" y="282" text-anchor="start" font-size="15" fill="var(--color-topic-blue)">Actif net +20 M€</text>
<path d="M178 267h9m-4-4 4 4-4 4" fill="none" stroke="var(--color-line-strong)" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
<text x="198" y="260" text-anchor="start" font-size="17" fill="var(--color-bright)">20 M€ liquides</text>
<text x="198" y="282" text-anchor="start" font-size="15" fill="var(--color-muted)">Circuit suspendu</text>
<path d="M323 267h9m-4-4 4 4-4 4" fill="none" stroke="var(--color-topic-blue)" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2 2"/>
<text x="342" y="254" text-anchor="start" font-size="17" fill="var(--color-bright)">0 M€ réglé</text>
<rect x="343" y="262" width="115" height="8" rx="5" fill="none" stroke="var(--color-line-strong)"/>
<text x="342" y="290" text-anchor="start" font-size="15" fill="var(--color-muted)">15 M€ en attente</text>
</g>
</svg>
<svg class="bank-run-mobile" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 282" role="img" aria-labelledby="bank-simulation-mobile-title bank-simulation-mobile-desc" style="width:100%;height:auto;max-width:390px;margin-inline:auto;border-radius:12px;">
<title id="bank-simulation-mobile-title">Un même lot de virements de 15 M€</title>
<desc id="bank-simulation-mobile-desc">Dans cette simulation fictive, après une perte sur prêts, les fonds propres sont négatifs et 15 millions peuvent matériellement être réglés. Après les sorties antérieures, la banque reste solvable et règle 8 millions. Après la cyberattaque, elle reste solvable et dispose de 20 millions, mais le canal suspendu ne règle rien.</desc>
<rect x="1" y="1" width="298" height="280" rx="11" fill="var(--color-surface)" stroke="var(--color-line-strong)"/>
<g font-family="system-ui, sans-serif" font-weight="400">
<text x="12" y="26" text-anchor="start" font-size="17" fill="var(--color-bright)">15 M€ de virements</text>
<path d="M12 37H288" fill="none" stroke="var(--color-line)" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
<text x="12" y="56" text-anchor="start" font-size="13" fill="var(--color-muted)">Choc initial</text>
<text x="179" y="56" text-anchor="start" font-size="13" fill="var(--color-muted)">À l’échéance</text>
<path d="M12 65H288" fill="none" stroke="var(--color-line)" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="24" cy="96" r="11" fill="var(--color-surface)" stroke="var(--color-accent)" stroke-width="1.25"/>
<g transform="translate(24 96)"><path d="M-6 5H6M-6 1v-8H6v6M-5-3l3 3 2-3 5 5" fill="none" stroke="var(--color-accent)" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"/></g>
<text x="42" y="85" text-anchor="start" font-size="14" fill="var(--color-bright)">Pertes sur prêts</text>
<text x="42" y="104" text-anchor="start" font-size="13" fill="var(--color-accent)">Actif net −10 M€</text>
<text x="42" y="122" text-anchor="start" font-size="13" fill="var(--color-muted)">20 M€ liquides</text>
<path d="M162 96h9m-4-4 4 4-4 4" fill="none" stroke="var(--color-line-strong)" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
<text x="179" y="85" text-anchor="start" font-size="14" fill="var(--color-signal)">15 M€ réglés</text>
<rect x="180" y="94" width="103" height="7" rx="3" fill="none" stroke="var(--color-line-strong)"/>
<rect x="180" y="94" width="103.0" height="7" rx="3" fill="var(--color-signal)"/>
<text x="179" y="122" text-anchor="start" font-size="13" fill="var(--color-muted)">0 M€ en attente</text>
<path d="M12 135H288" fill="none" stroke="var(--color-line)" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="24" cy="166" r="11" fill="var(--color-surface)" stroke="var(--color-amber)" stroke-width="1.25"/>
<g transform="translate(24 166)"><path d="M-6-5h10v10H-6zM-4-2h6m-6 3h4m4-3 3 3-3 3" fill="none" stroke="var(--color-amber)" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"/></g>
<text x="42" y="155" text-anchor="start" font-size="14" fill="var(--color-bright)">Sorties de fonds</text>
<text x="42" y="174" text-anchor="start" font-size="13" fill="var(--color-amber)">Actif net +20 M€</text>
<text x="42" y="192" text-anchor="start" font-size="13" fill="var(--color-muted)">8 M€ liquides</text>
<path d="M162 166h9m-4-4 4 4-4 4" fill="none" stroke="var(--color-line-strong)" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
<text x="179" y="155" text-anchor="start" font-size="14" fill="var(--color-signal)">8 M€ réglés</text>
<rect x="180" y="164" width="103" height="7" rx="3" fill="none" stroke="var(--color-line-strong)"/>
<rect x="180" y="164" width="54.93" height="7" rx="3" fill="var(--color-signal)"/>
<text x="179" y="192" text-anchor="start" font-size="13" fill="var(--color-muted)">7 M€ en attente</text>
<path d="M12 205H288" fill="none" stroke="var(--color-line)" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="24" cy="236" r="11" fill="var(--color-surface)" stroke="var(--color-topic-blue)" stroke-width="1.25"/>
<g transform="translate(24 236)"><path d="M-8 0h4m8 0h4M-5-3v6m10-6v6M-2 4l4-8" fill="none" stroke="var(--color-topic-blue)" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"/></g>
<text x="42" y="225" text-anchor="start" font-size="14" fill="var(--color-bright)">Cyberattaque</text>
<text x="42" y="244" text-anchor="start" font-size="13" fill="var(--color-topic-blue)">Actif net +20 M€</text>
<text x="42" y="262" text-anchor="start" font-size="13" fill="var(--color-muted)">Circuit suspendu</text>
<path d="M162 236h9m-4-4 4 4-4 4" fill="none" stroke="var(--color-topic-blue)" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
<text x="179" y="225" text-anchor="start" font-size="14" fill="var(--color-bright)">0 M€ réglé</text>
<rect x="180" y="234" width="103" height="7" rx="3" fill="none" stroke="var(--color-line-strong)"/>
<text x="179" y="262" text-anchor="start" font-size="13" fill="var(--color-muted)">15 M€ en attente</text>
</g>
</svg>
<figcaption style="max-width:540px;margin-inline:auto;">Banque fictive à la première échéance. Montants en millions d’euros. La partie pleine représente les virements réglés sur le même lot de 15 millions.</figcaption>
</figure>

Dans le premier scénario, une perte de 30 millions sur les prêts ramène la valeur des actifs à 90 millions face à 100 millions de dettes. Les 15 millions peuvent encore partir sur le plan matériel : les réserves et le système fonctionnent à cet instant. La perte, elle, demeure. C’est une capacité de paiement dans le modèle, avant intervention. La décision de traiter ou de suspendre ces ordres relève ensuite de l’autorité compétente. [S03](#source-S03)

Dans le deuxième, des sorties de dépôts antérieures ont déjà absorbé 12 millions de réserves et réduit d’autant la dette envers les déposants. Il reste 108 millions d’actifs face à 88 millions de dettes : la marge de 20 millions subsiste. À l’échéance, la banque peut régler 8 millions. Faute de nouveau financement à temps, les 7 millions restants attendent. Dans le troisième, le doute sur le registre conduit la banque à suspendre le canal de bout en bout. Les 20 millions mobilisables sont toujours là et l’intégralité du lot reste à régler. [S03](#source-S03) [S04](#source-S04) [S05](#source-S05)

## Les retraits et les paiements manquants empruntent des chemins différents

Le 9 mars 2023, les clients de Silicon Valley Bank ont retiré **42 milliards de dollars en une journée**. Après la vente de titres à perte et l’annonce d’un projet de levée de capital, les clients ont pu faire sortir leurs fonds. La Fed indique qu’environ **100 milliards de dollars** de retraits supplémentaires étaient déjà programmés ou attendus pour le lendemain. Ce montant décrit la pression à venir au moment de la fermeture, le 10 mars. Les problèmes de taux et de financement sont au cœur des comptes rendus de la Fed et de la FDIC. La [crise des banques régionales américaines](/posts/banques-regionales-us-liquidite-lcr/) revient sur ce passage du bilan à la trésorerie. [S03](#source-S03) [S08](#source-S08)

L’épisode étudié par les économistes Antonis Kotidis et Stacey Schreft suit le trajet inverse. Une cyberattaque de plusieurs jours chez un prestataire a perturbé les envois de banques clientes sur Fedwire, le système de règlement de gros de la Réserve fédérale. Les auteurs estiment qu’au cours de l’incident les réserves des banques utilisatrices étaient environ **18 % plus élevées** qu’en l’absence de cette perturbation, d’après leur comparaison avec les banques non utilisatrices. De l’argent restait chez certains expéditeurs tandis que leurs contreparties recevaient moins que prévu. Pour régler à leur tour, les banques destinataires ont puisé dans leurs réserves ou emprunté. Selon l’étude, ces ajustements ont endigué la propagation au-delà des premiers destinataires. [S09](#source-S09)

<figure class="bank-run-figure" style="margin:1.55rem 0 1.75rem;padding-bottom:0.35rem;">
<svg class="bank-run-desktop" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 220" role="img" aria-labelledby="bank-fedwire-title bank-fedwire-desc" style="width:100%;height:auto;max-width:540px;margin-inline:auto;border-radius:12px;">
<title id="bank-fedwire-title">Un paiement manquant déplace le besoin de fonds</title>
<desc id="bank-fedwire-desc">Les paiements émis par les banques qui dépendent du prestataire attaqué ralentissent. Les banques destinataires compensent les entrées manquantes par des réserves ou de nouveaux emprunts et maintiennent leurs paiements.</desc>
<rect x="1" y="1" width="478" height="218" rx="11" fill="var(--color-surface)" stroke="var(--color-line-strong)"/>
<g font-family="system-ui, sans-serif" font-weight="400">
<text x="17" y="29" text-anchor="start" font-size="20" fill="var(--color-bright)">Le manque de fonds se déplace</text>
<path d="M17 43H463" fill="none" stroke="var(--color-line)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M98 88h61m14 0h36m-5-4 5 4-5 4" fill="none" stroke="var(--color-amber)" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M264 88h114m-5-4 5 4-5 4" fill="none" stroke="var(--color-signal)" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M163 94l7-12" fill="none" stroke="var(--color-amber)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M156 172V119Q156 109 166 109H222m-5-4 5 4-5 4" fill="none" stroke="var(--color-signal)" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="74" cy="88" r="22" fill="var(--color-surface)" stroke="var(--color-amber)" stroke-width="1.25"/>
<g transform="translate(74 88)"><path d="M-12 8h24m-22-3h20m-17-1v-10m7 10v-10m7 10v-10m-19-2 12-6 12 6z" fill="none" stroke="var(--color-amber)" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></g>
<circle cx="240" cy="88" r="22" fill="var(--color-surface)" stroke="var(--color-topic-blue)" stroke-width="1.25"/>
<g transform="translate(240 88)"><path d="M-11-8h22v16h-22zM-7-3h14m-14 5h6m4 0h4" fill="none" stroke="var(--color-topic-blue)" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></g>
<circle cx="405" cy="88" r="22" fill="var(--color-surface)" stroke="var(--color-signal)" stroke-width="1.25"/>
<g transform="translate(405 88)"><path d="M-12 8h24m-22-3h20m-17-1v-10m7 10v-10m7 10v-10m-19-2 12-6 12 6z" fill="none" stroke="var(--color-signal)" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></g>
<text x="74" y="133" text-anchor="middle" font-size="17" fill="var(--color-bright)">Émetteur</text>
<text x="74" y="153" text-anchor="middle" font-size="15" fill="var(--color-muted)">Envois ralentis</text>
<text x="240" y="133" text-anchor="middle" font-size="17" fill="var(--color-bright)">Destinataire</text>
<text x="240" y="153" text-anchor="middle" font-size="15" fill="var(--color-muted)">Entrées en baisse</text>
<text x="405" y="133" text-anchor="middle" font-size="17" fill="var(--color-bright)">Banque suivante</text>
<text x="405" y="153" text-anchor="middle" font-size="15" fill="var(--color-muted)">Règlements émis</text>
<rect x="137" y="172" width="206" height="34" rx="5" fill="var(--color-surface)" stroke="var(--color-signal)" stroke-width="1"/>
<text x="240" y="194" text-anchor="middle" font-size="16" fill="var(--color-signal)">Réserves ou emprunts</text>
</g>
</svg>
<svg class="bank-run-mobile" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 191" role="img" aria-labelledby="bank-fedwire-mobile-title bank-fedwire-mobile-desc" style="width:100%;height:auto;max-width:390px;margin-inline:auto;border-radius:12px;">
<title id="bank-fedwire-mobile-title">Un paiement manquant déplace le besoin de fonds</title>
<desc id="bank-fedwire-mobile-desc">Les paiements émis par les banques qui dépendent du prestataire attaqué ralentissent. Les banques destinataires compensent les entrées manquantes par des réserves ou de nouveaux emprunts et maintiennent leurs paiements.</desc>
<rect x="1" y="1" width="298" height="189" rx="11" fill="var(--color-surface)" stroke="var(--color-line-strong)"/>
<g font-family="system-ui, sans-serif" font-weight="400">
<text x="12" y="26" text-anchor="start" font-size="17" fill="var(--color-bright)">Le besoin de fonds se déplace</text>
<path d="M12 38H288" fill="none" stroke="var(--color-line)" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M67 71H91m12 0h25m-4-4 4 4-4 4M95 76l5-10" fill="none" stroke="var(--color-amber)" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M167 71h66m-4-4 4 4-4 4" fill="none" stroke="var(--color-signal)" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M94 150v-56q0-9 9-9h35m-4-4 4 4-4 4" fill="none" stroke="var(--color-signal)" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="50" cy="71" r="16" fill="var(--color-surface)" stroke="var(--color-amber)" stroke-width="1.25"/>
<g transform="translate(50 71)"><path d="M-10 7h20M-8 4h16m-12-1v-9m4 9v-9m4 9v-9m-14-1 10-5 10 5Z" fill="none" stroke="var(--color-amber)" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"/></g>
<circle cx="150" cy="71" r="16" fill="var(--color-surface)" stroke="var(--color-topic-blue)" stroke-width="1.25"/>
<g transform="translate(150 71)"><path d="M-9-6h18v12H-9zM-6-2H6m-12 4h5m3 0h4" fill="none" stroke="var(--color-topic-blue)" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"/></g>
<circle cx="251" cy="71" r="16" fill="var(--color-surface)" stroke="var(--color-signal)" stroke-width="1.25"/>
<g transform="translate(251 71)"><path d="M-10 7h20M-8 4h16m-12-1v-9m4 9v-9m4 9v-9m-14-1 10-5 10 5Z" fill="none" stroke="var(--color-signal)" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"/></g>
<text x="50" y="111" text-anchor="middle" font-size="13" fill="var(--color-bright)">Émetteur</text>
<text x="50" y="128" text-anchor="middle" font-size="13" fill="var(--color-muted)">Envoie moins</text>
<text x="150" y="111" text-anchor="middle" font-size="13" fill="var(--color-bright)">Destinataire</text>
<text x="150" y="128" text-anchor="middle" font-size="13" fill="var(--color-muted)">Reçoit moins</text>
<text x="251" y="111" text-anchor="middle" font-size="13" fill="var(--color-bright)">Autre banque</text>
<text x="251" y="128" text-anchor="middle" font-size="13" fill="var(--color-muted)">Est réglée</text>
<rect x="46" y="150" width="208" height="29" rx="5" fill="var(--color-surface)" stroke="var(--color-signal)"/>
<text x="150" y="169" text-anchor="middle" font-size="14" fill="var(--color-signal)">Réserves ou emprunts</text>
</g>
</svg>
<figcaption style="max-width:540px;margin-inline:auto;">Fedwire pendant l’incident étudié par Kotidis et Schreft (2022). Les flèches suivent les paiements. La branche inférieure montre comment les destinataires touchés ont financé leurs propres virements. <a href="#source-S09">S09</a></figcaption>
</figure>

Pour les ménages, le dossier Synapse montre pourquoi la qualité des registres compte autant que le retour d’une interface. Après le dépôt de bilan de cet intermédiaire entre des applications financières et des banques américaines en avril 2024, des clients ont été privés d’accès à leurs fonds pendant des semaines ou des mois. Le CFPB, l’autorité américaine de protection financière des consommateurs, a mis en cause la tenue des registres. Les banques partenaires ont constaté que le total des fonds qu’elles détenaient était inférieur au montant inscrit dans les registres transmis par Synapse. Ce dossier de faillite d’un intermédiaire illustre un problème de rapprochement, aggravé par un manque de fonds. Le scénario de la banque solvable, lui, suppose que les sommes sont toujours là. [S10](#source-S10)

## Le risque de ruée se déplace vers la réouverture

Une entreprise qui vient de manquer l’échéance de paie peut vouloir changer de banque dès que les virements reprennent, même si elle croit au remboursement intégral de son dépôt. Elle cherche à réduire le risque que la prochaine échéance tombe pendant une nouvelle interruption. Si beaucoup de clients décident la même chose, la banque doit financer à la fois la reprise des ordres en souffrance et les nouveaux transferts. Une sortie peut aussi commencer plus tôt sur un autre canal qui fonctionne encore. Le risque dépend alors de la proportion de clients en mesure de partir, de leurs besoins immédiats et de la confiance dans la reprise. [S02](#source-S02) [S06](#source-S06)

La banque centrale peut préparer la reprise des paiements. Dans la zone euro, l’assistance de liquidité d’urgence vise les établissements solvables confrontés à un besoin temporaire. Elle peut financer des règlements lorsque le circuit fonctionne et que les conditions d’octroi sont réunies. Pour rouvrir le circuit en sécurité, il faut retrouver un état fiable des comptes et rapprocher les écritures de la banque avec les confirmations de ses contreparties. Le FSB distingue la remise en service et la validation de la reprise. Dans l’Union européenne, l’article 12 de DORA encadre les sauvegardes, la restauration et les contrôles d’intégrité, dont les rapprochements nécessaires lors de la reprise. [S04](#source-S04) [S05](#source-S05) [S07](#source-S07)

La BCE a testé cette capacité en 2024 auprès de **109 banques sous sa supervision directe**. Dans son scénario fictif, les bases de données des systèmes centraux étaient gravement touchées. Toutes les banques ont remis des documents. **28** ont en plus dû effectuer un test de reprise informatique, fournir des preuves et recevoir une visite des superviseurs. La BCE a notamment demandé des progrès dans la gestion des dépendances critiques et le respect des objectifs de reprise. Le résultat public décrit les capacités examinées à l’échelle de l’exercice. [S06](#source-S06)

La garantie des dépôts répond à une autre échéance. En France, le Fonds de garantie des dépôts et de résolution (FGDR) intervient quand l’Autorité de contrôle prudentiel et de résolution (ACPR) constate l’indisponibilité des dépôts. La couverture ordinaire atteint **100 000 euros par client et par établissement**, avec un délai de principe de **sept jours ouvrables** après le déclenchement. Aux États-Unis, le plafond standard de la FDIC est de **250 000 dollars par déposant, par banque assurée et par catégorie de détention** en cas de défaillance de la banque. Ces protections réduisent le risque de perdre un dépôt couvert. Le versement d’une paie prévue aujourd’hui dépend, lui, de la [continuité du service](/glossaire/continuite-de-service/) ou d’un moyen de substitution. [S11](#source-S11) [S12](#source-S12)

Le prochain *bank run* peut donc commencer dans un service informatique. Pour prendre la forme d’une ruée, il faut encore que les clients veuillent partir et disposent d’un moyen de transférer leurs dépôts. C’est le moment que doit préparer une banque solide : rendre les virements fiables au moment même où les clients risquent de lui en demander davantage. [S02](#source-S02) [S05](#source-S05) [S09](#source-S09)

## Limites

Les trois chocs sont isolés sur une seule échéance. Le modèle ignore la liquidation, l’ordre de priorité des créanciers, les entrées de fonds et les réactions qui changeraient les résultats au fil du temps. L’étude de Fedwire porte sur les paiements interbancaires d’un incident précis, avec des données confidentielles. Les publications consultées documentent les maillons du scénario. La fréquence d’une ruée de déposants déclenchée par la compromission du registre d’une banque solvable reste indéterminée dans ce corpus. [S02](#source-S02) [S06](#source-S06) [S09](#source-S09)

## Sources

<ol class="sources-list" role="list">
<li id="source-S01">
<span class="source-meta">S01 · CERS · Publication : 2026-12-03 · Consulté le : 2027-01-01</span>
<a href="https://www.esrb.europa.eu/news/outcomes/html/esrb.gbm261203.en.html" target="_blank" rel="noopener noreferrer">Risques systémiques prioritaires dans l’Union européenne</a>
<details><summary>Passages et périmètre</summary><p>Compte rendu du conseil général du 26 novembre, premiers paragraphes. Classement des risques pour le système financier de l’Union.</p></details>
</li>
<li id="source-S02">
<span class="source-meta">S02 · Federal Reserve · Publication : 2021-11 · Consulté le : 2027-01-01</span>
<a href="https://www.federalreserve.gov/publications/2021-november-financial-stability-report-near-term-risks.htm" target="_blank" rel="noopener noreferrer">Les canaux de transmission du risque cyber</a>
<details><summary>Passages et périmètre</summary><p>Encadré Cyber Risk and Financial Stability. Décrit le risque de retraits motivés par la crainte de perdre l’accès aux fonds.</p></details>
</li>
<li id="source-S03">
<span class="source-meta">S03 · FDIC · Publication : 2023-05-01 · Consulté le : 2027-01-01</span>
<a href="https://archive.fdic.gov/view/fdic/14379/fdic_14379_DS1.pdf" target="_blank" rel="noopener noreferrer">Réforme de l’assurance des dépôts et ruées bancaires</a>
<details><summary>Passages et périmètre</summary><p>Section 2, Background, p. 6–7, et section 4, Objectives, p. 25–27. Les retraits du 9 mars et les mécanismes de fragilité du financement bancaire.</p></details>
</li>
<li id="source-S04">
<span class="source-meta">S04 · BCE · Publication : 2024-09-27 · Consulté le : 2027-01-01</span>
<a href="https://www.ecb.europa.eu/pub/pdf/other/ecb.agreementemergencyliquidityassistance202410~b8b78cd4f5.en.pdf" target="_blank" rel="noopener noreferrer">Accord sur l’assistance de liquidité d’urgence</a>
<details><summary>Passages et périmètre</summary><p>Introduction et section 4. Objet de l’ELA, responsabilités des banques centrales nationales et critères de solvabilité.</p></details>
</li>
<li id="source-S05">
<span class="source-meta">S05 · FSB · Publication : 2020-10-19 · Consulté le : 2027-01-01</span>
<a href="https://www.fsb.org/2020/10/effective-practices-for-cyber-incident-response-and-recovery-final-report/" target="_blank" rel="noopener noreferrer">Pratiques de réponse à un incident cyber et de reprise</a>
<details><summary>Passages et périmètre</summary><p>Introduction et volet Restoration and Recovery, notamment la pratique 34, du rapport final. Pratiques de préparation, de restauration et de validation, et canaux possibles de propagation.</p></details>
</li>
<li id="source-S06">
<span class="source-meta">S06 · BCE · Publication : 2024-07-26 · Consulté le : 2027-01-01</span>
<a href="https://www.bankingsupervision.europa.eu/press/pr/date/2024/html/ssm.pr240726~06d5776a02.en.html" target="_blank" rel="noopener noreferrer">Résultats du test de cyberrésilience des banques</a>
<details><summary>Passages et périmètre</summary><p>Communiqué, scénario, périmètre et modalités de test. L’échantillon approfondi fait partie des banques participantes.</p></details>
</li>
<li id="source-S07">
<span class="source-meta">S07 · Union européenne · Publication : 2022-12-27 · Consulté le : 2027-01-01</span>
<a href="https://eur-lex.europa.eu/eli/reg/2022/2554/oj/fra" target="_blank" rel="noopener noreferrer">Règlement sur la résilience opérationnelle numérique (DORA)</a>
<details><summary>Passages et périmètre</summary><p>Article 12, notamment paragraphes 2 et 7. Essais de restauration, contrôles et rapprochements pour préserver l’intégrité des données.</p></details>
</li>
<li id="source-S08">
<span class="source-meta">S08 · Federal Reserve · Publication : 2023-05 · Consulté le : 2027-01-01</span>
<a href="https://www.federalreserve.gov/publications/2023-may-financial-stability-report-leverage.htm" target="_blank" rel="noopener noreferrer">Chronologie de la défaillance de Silicon Valley Bank</a>
<details><summary>Passages et périmètre</summary><p>Encadré The Bank Stresses since March 2023 et note 3. Retraits du 9 mars et retraits programmés ou anticipés pour le 10 mars.</p></details>
</li>
<li id="source-S09">
<span class="source-meta">S09 · A. Kotidis et S. L. Schreft / FEDS · Publication : 2022-05 · Consulté le : 2027-01-01</span>
<a href="https://www.federalreserve.gov/econres/feds/cyberattacks-and-financial-stability-evidence-from-a-natural-experiment.htm" target="_blank" rel="noopener noreferrer">Étude de la propagation d’une cyberattaque par Fedwire</a>
<details><summary>Passages et périmètre</summary><p>Sections 5 à 7 et tableau 2, colonne 1. Estimation des réserves de fin de journée chez les banques utilisatrices et effets sur leurs contreparties. Les données détaillées et les dates exactes de l’incident sont confidentielles.</p></details>
</li>
<li id="source-S10">
<span class="source-meta">S10 · CFPB · Publication : date non précisée · Consulté le : 2027-01-01</span>
<a href="https://www.consumerfinance.gov/enforcement/actions/synapse-financial-technologies-inc/" target="_blank" rel="noopener noreferrer">Affaire Synapse Financial Technologies</a>
<details><summary>Passages et périmètre</summary><p>Fiche de procédure et plainte déposée le 21 août 2025, paragraphes 40 à 51. Le tribunal a entériné un accord le 12 septembre 2025. Les difficultés de rapprochement coexistent avec un déficit de fonds identifié par les banques partenaires.</p></details>
</li>
<li id="source-S11">
<span class="source-meta">S11 · FGDR · Publication : date non précisée · Consulté le : 2027-01-01</span>
<a href="https://garantiedesdepots.fr/fr/connaitre-la-procedure-dindemnisation/je-detiens-des-comptes-et-des-livrets-bancaires-une-procedure-dindemnisation-en-4-etapes" target="_blank" rel="noopener noreferrer">Déclenchement et délais de la garantie des dépôts en France</a>
<details><summary>Passages et périmètre</summary><p>Introduction et première étape. Le délai court à partir du constat d’indisponibilité. Des règles spécifiques peuvent s’appliquer à certains dépôts.</p></details>
</li>
<li id="source-S12">
<span class="source-meta">S12 · FDIC · Publication : date non précisée · Consulté le : 2027-01-01</span>
<a href="https://www.fdic.gov/deposit-insurance/deposit-insurance-glance-brochure-english.pdf" target="_blank" rel="noopener noreferrer">Périmètre et plafond standard de l’assurance des dépôts</a>
<details><summary>Passages et périmètre</summary><p>Rubriques Deposit Insurance Coverage et If a Bank Fails. Plafond ordinaire, calcul par catégorie de détention et contexte de défaillance.</p></details>
</li>
</ol>
