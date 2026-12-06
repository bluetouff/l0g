---
title: "L’IA sur le compte d’un autre"
seoTitle: "Accès volés à l’IA et faux revendeurs de modèles | l0g"
ogTitle: "L’IA sur le compte d’un autre"
description: "Un faux revendeur peut encaisser le prix d’un accès à l’IA et faire payer le calcul au titulaire d’un compte volé."
tags: ["IA", "Cybersécurité", "Intelligence artificielle", "Cloud", "Fraude"]
pubDate: "2026-12-06T17:32:00+01:00"
draft: false
ogImage: "/illustrations/news/acces-ia-2026-12-06.jpg"
ogLayout: "immersive"
---

Des clients pensaient acheter Claude à prix réduit. Un autre modèle leur répondait. Selon Anthropic, le logiciel distribué par le revendeur dérobait aussi les identifiants de leurs comptes Anthropic. Le groupe qui exploitait la boutique, désigné GTG-50021 dans le rapport de septembre 2026, revendait ensuite ces accès à d’autres intermédiaires. Pour l’acheteur, l’arnaque commençait par un service qui semblait fonctionner. Pour le vendeur, la clientèle était aussi une source de comptes à revendre. [S01](#source-S01)

Mandiant a vu l’autre bout de cette économie en enquêtant sur des entreprises dont les accès avaient été détournés en 2026. Dans certains incidents, les charges de consommation ont dépassé 100 000 dollars en une journée. Pour certaines organisations, le cumul a atteint un million de dollars avant la révocation de l’accès. Ces sommes mesurent la consommation imputée aux comptes. Les dossiers publics laissent inconnue la perte finale, après d’éventuels avoirs ou contestations. [S02](#source-S02)

Les deux enquêtes portent sur des opérations distinctes. Ensemble, elles montrent comment le prix payé par le client et le coût du calcul peuvent se retrouver sur deux comptes différents. Pour comprendre cette économie, il faut suivre aussi bien la requête que le paiement.

## Un client paie et un autre compte reçoit la facture

Une clé API est un secret qu’un logiciel présente pour utiliser un service. Ses droits déterminent les opérations qu’il peut demander. Dans les cas de détournement d’accès à l’IA, ou *LLMjacking*, les opérateurs font travailler un modèle ou d’autres ressources cloud avec les droits d’un tiers. Le fournisseur enregistre l’[usage facturable](/glossaire/usage-facturable/) sur le compte auquel correspondent les identifiants présentés. L’intermédiaire qui revend cet usage encaisse son propre client. [S02](#source-S02) [S20](#source-S20)

<figure class="infographic l0g-access-figure" style="width:100%;max-width:510px;margin:2.1rem auto 2.45rem;padding-bottom:.35rem;overflow:visible">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 436 277" role="img" aria-labelledby="access-ia-1-fr-title access-ia-1-fr-desc" style="display:block;width:100%;height:auto">
<title id="access-ia-1-fr-title">Le prix et la charge se séparent</title>
<desc id="access-ia-1-fr-desc">Un acheteur paie le revendeur. Celui-ci transmet sa requête au fournisseur, qui impute la consommation au compte d’un tiers.</desc>
<g aria-hidden="true">
<rect x="0.6" y="0.6" width="434.8" height="275.8" rx="10" fill="var(--color-ink,#0c0d10)" stroke="var(--color-line-strong,#3a4b53)" stroke-width="0.8"/>
<line x1="18" y1="19" x2="40" y2="19" stroke="var(--color-signal,#5eead4)" stroke-width="1.25" stroke-linecap="round"/>
<text x="18" y="43" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="16.5" font-weight="500" fill="var(--color-bright,#f5f6f8)">Le prix et la charge se séparent</text>
<text x="18" y="64" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="13.1" font-weight="400" fill="var(--color-muted,#8b909b)">Revente d’un accès compromis</text>
<circle cx="403" cy="34" r="11.5" fill="color-mix(in srgb,var(--color-signal,#5eead4) 9%,var(--color-ink,#0c0d10))" stroke="var(--color-line-strong,#3a4b53)" stroke-width=".85"/>
<g transform="translate(403 34)"><path d="M-7 0H4 M0 0L6 -6 M0 0L6 6" fill="none" stroke="var(--color-signal,#5eead4)" stroke-width="1.15" stroke-linejoin="round" stroke-linecap="round"/></g>
<rect x="18" y="98" width="120" height="72" rx="7" fill="color-mix(in srgb,var(--color-signal,#5eead4) 3%,var(--color-ink,#0c0d10))" stroke="var(--color-line-strong,#3a4b53)" stroke-width="0.8" data-panel="circuit-screen"/>
<g transform="translate(78 122)"><path d="M-14 -11H14V8H-14Z M-14 -6H14 M-4 8V13 M4 8V13 M-8 13H8 M-8 -1H2 M-8 3H7" fill="none" stroke="var(--color-signal,#5eead4)" stroke-width="1.15" stroke-linejoin="round" stroke-linecap="round"/></g>
<text x="78" y="155" text-anchor="middle" font-family="var(--font-read,system-ui,sans-serif)" font-size="14" font-weight="400" fill="var(--color-bright,#f5f6f8)" data-bounds="circuit-screen">Acheteur</text>
<rect x="158" y="98" width="120" height="72" rx="7" fill="color-mix(in srgb,var(--color-signal,#5eead4) 3%,var(--color-ink,#0c0d10))" stroke="var(--color-line-strong,#3a4b53)" stroke-width="0.8" data-panel="circuit-server"/>
<g transform="translate(218 122)"><path d="M-14 -12H14V-5H-14Z M-14 -3H14V4H-14Z M-14 6H14V13H-14Z M-9 -8.5H-6 M-9 .5H-6 M-9 9.5H-6 M6 -8.5H9 M6 .5H9 M6 9.5H9" fill="none" stroke="var(--color-signal,#5eead4)" stroke-width="1.15" stroke-linejoin="round" stroke-linecap="round"/></g>
<text x="218" y="155" text-anchor="middle" font-family="var(--font-read,system-ui,sans-serif)" font-size="14" font-weight="400" fill="var(--color-bright,#f5f6f8)" data-bounds="circuit-server">Revendeur</text>
<rect x="298" y="98" width="120" height="72" rx="7" fill="color-mix(in srgb,var(--color-signal,#5eead4) 3%,var(--color-ink,#0c0d10))" stroke="var(--color-line-strong,#3a4b53)" stroke-width="0.8" data-panel="circuit-cloud"/>
<g transform="translate(358 122)"><path d="M-9 10C-18 10 -19 -1 -11 -3C-10 -12 3 -14 7 -6C16 -8 19 2 15 7C14 9 10 10 7 10Z M-5 -2H5 M-5 3H6" fill="none" stroke="var(--color-signal,#5eead4)" stroke-width="1.15" stroke-linejoin="round" stroke-linecap="round"/></g>
<text x="358" y="155" text-anchor="middle" font-family="var(--font-read,system-ui,sans-serif)" font-size="14" font-weight="400" fill="var(--color-bright,#f5f6f8)" data-bounds="circuit-cloud">Fournisseur</text>
<line x1="78" y1="98" x2="78" y2="91" stroke="var(--color-signal,#5eead4)" stroke-width="0.85" stroke-linecap="round"/>
<line x1="358" y1="98" x2="358" y2="91" stroke="var(--color-signal,#5eead4)" stroke-width="0.85" stroke-linecap="round"/>
<line x1="78" y1="91" x2="358" y2="91" stroke="var(--color-signal,#5eead4)" stroke-width="0.85" stroke-linecap="round"/>
<path d="M 354 94 L 358 98 L 362 94 M 214 94 L 218 98 L 222 94" fill="none" stroke="var(--color-signal,#5eead4)" stroke-width="1.15" stroke-linejoin="round" stroke-linecap="round"/>
<line x1="218" y1="91" x2="218" y2="98" stroke="var(--color-signal,#5eead4)" stroke-width="0.85" stroke-linecap="round"/>
<text x="218" y="85" text-anchor="middle" font-family="var(--font-read,system-ui,sans-serif)" font-size="12.8" font-weight="400" fill="var(--color-signal,#5eead4)">Envoi de la demande</text>
<path d="M 78 171 V 204 H 218 V 172 M 214 176 L 218 172 L 222 176" fill="none" stroke="var(--color-amber,#f5b13d)" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="3 3"/>
<text x="148" y="224" text-anchor="middle" font-family="var(--font-read,system-ui,sans-serif)" font-size="13.6" font-weight="400" fill="var(--color-amber,#f5b13d)">Prix payé</text>
<path d="M 358 171 V 197 M 354 193 L 358 197 L 362 193" fill="none" stroke="var(--color-accent,#ff4d87)" stroke-width="1.15" stroke-linejoin="round" stroke-linecap="round"/>
<rect x="274" y="200" width="144" height="63" rx="7" fill="color-mix(in srgb,var(--color-accent,#ff4d87) 6%,var(--color-ink,#0c0d10))" stroke="var(--color-accent,#ff4d87)" stroke-width="0.8" data-panel="circuit-account"/>
<g transform="translate(293 232)"><path d="M-10 -12H9V12H-10Z M-5 -12V12 M-2 -6H5 M-2 -1H5 M-2 4H5" fill="none" stroke="var(--color-accent,#ff4d87)" stroke-width="1.15" stroke-linejoin="round" stroke-linecap="round"/></g>
<text x="310" y="225" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="13.0" font-weight="400" fill="var(--color-bright,#f5f6f8)" data-bounds="circuit-account">Compte tiers</text>
<text x="310" y="245" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="12.8" font-weight="400" fill="var(--color-accent,#ff4d87)" data-bounds="circuit-account">Charge imputée</text>
</g>
</svg>
<figcaption style="margin:.75rem 0 0;font:400 .86rem/1.6 var(--font-read,system-ui,sans-serif);color:var(--color-muted)">Schéma de l0g d’après Mandiant et Microsoft. Le revendeur reçoit le paiement. La consommation est imputée au compte tiers dont l’accès a été compromis. Le règlement final de la charge dépend du traitement de l’incident. <a href="#source-S02">S02</a> <a href="#source-S03">S03</a></figcaption>
</figure>

Mandiant distingue les groupes qui mettent la main sur les accès de ceux qui les transforment en un service utilisable. Ses enquêteurs ont observé deux équipes coordonner ces rôles dans une affaire. Le coût du calcul enregistré chez la victime peut donc être très éloigné du prix affiché à l’acheteur. La durée de vie des accès, les frais du circuit et les recettes des revendeurs restent largement inconnus. [S02](#source-S02)

Microsoft avait déjà décrit une division du travail en 2025, dans l’affaire Storm-2139. L’entreprise, à la fois fournisseur touché et partie demanderesse, attribue au réseau la revente d’un accès obtenu avec des identifiants de clients. En mai 2026, un magistrat fédéral a recommandé un jugement civil par défaut et une injonction permanente contre trois défendeurs qui n’avaient pas comparu. La reproduction publique du rôle indique que la recommandation a été adoptée le 9 juillet. Ce dossier établit une suite judiciaire précise, sur un périmètre distinct de celui des interventions de Mandiant. [S03](#source-S03) [S04](#source-S04) [S05](#source-S05)

## La facture peut grimper en quelques heures

Dans une intervention, Mandiant dit avoir relevé plus de 500 000 appels en moins de huit heures. Le nombre de requêtes mesure la vitesse de l’abus. Une question courte et un long travail confié à un agent demandent des volumes de calcul différents. Avec les chiffres publiés, on ignore le coût moyen d’une requête et la part de la consommation effectivement revendue. [S02](#source-S02)

<figure class="infographic l0g-access-figure" style="width:100%;max-width:510px;margin:2.1rem auto 2.45rem;padding-bottom:.35rem;overflow:visible">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 436 280" role="img" aria-labelledby="access-ia-3-fr-title access-ia-3-fr-desc" style="display:block;width:100%;height:auto">
<title id="access-ia-3-fr-title">Des charges en quelques heures</title>
<desc id="access-ia-3-fr-desc">Dans un cas, plus de 500 000 appels à l’API en moins de huit heures. Dans certains incidents, plus de 100 000 dollars américains de charges sur une journée. Chez certaines organisations, un million de dollars américains de charges cumulées avant révocation de l’accès.</desc>
<g aria-hidden="true">
<rect x="0.6" y="0.6" width="434.8" height="278.8" rx="10" fill="var(--color-ink,#0c0d10)" stroke="var(--color-line-strong,#3a4b53)" stroke-width="0.8"/>
<line x1="18" y1="19" x2="40" y2="19" stroke="var(--color-signal,#5eead4)" stroke-width="1.25" stroke-linecap="round"/>
<text x="18" y="43" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="16.5" font-weight="500" fill="var(--color-bright,#f5f6f8)">Des charges en quelques heures</text>
<text x="18" y="64" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="13.1" font-weight="400" fill="var(--color-muted,#8b909b)">Incidents traités par Mandiant en 2026</text>
<circle cx="403" cy="34" r="11.5" fill="color-mix(in srgb,var(--color-signal,#5eead4) 9%,var(--color-ink,#0c0d10))" stroke="var(--color-line-strong,#3a4b53)" stroke-width=".85"/>
<g transform="translate(403 34)"><path d="M0 -7V0L4 3" fill="none" stroke="var(--color-signal,#5eead4)" stroke-width="1.15" stroke-linejoin="round" stroke-linecap="round"/></g>
<rect x="18" y="80" width="400" height="87" rx="7" fill="color-mix(in srgb,var(--color-signal,#5eead4) 4%,var(--color-ink,#0c0d10))" stroke="var(--color-line-strong,#3a4b53)" stroke-width="0.8" data-panel="observations-main"/>
<text x="32" y="101" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="13.2" font-weight="400" fill="var(--color-muted,#8b909b)" data-bounds="observations-main">Un cas documenté</text>
<text x="32" y="126" text-anchor="start" font-family="var(--font-mono,ui-monospace),monospace" font-size="19" font-weight="500" fill="var(--color-signal,#5eead4)" data-bounds="observations-main">&gt; 500 000</text>
<text x="32" y="150" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="13.2" font-weight="400" fill="var(--color-bright,#f5f6f8)" data-bounds="observations-main">appels à l’API</text>
<text x="403" y="126" text-anchor="end" font-family="var(--font-mono,ui-monospace),monospace" font-size="19" font-weight="500" fill="var(--color-signal,#5eead4)" data-bounds="observations-main">&lt; 8 h</text>
<text x="403" y="150" text-anchor="end" font-family="var(--font-read,system-ui,sans-serif)" font-size="13.2" font-weight="400" fill="var(--color-bright,#f5f6f8)" data-bounds="observations-main">fenêtre observée</text>
<path d="M174 122V130H297V122" fill="none" stroke="var(--color-signal,#5eead4)" stroke-width="0.95" stroke-linejoin="round" stroke-linecap="round"/>
<line x1="185" y1="126" x2="286" y2="126" stroke="var(--color-signal,#5eead4)" stroke-width="0.8" stroke-linecap="round" stroke-dasharray="2 5"/>
<rect x="18" y="178" width="194" height="88" rx="7" fill="color-mix(in srgb,var(--color-amber,#f5b13d) 4%,var(--color-ink,#0c0d10))" stroke="var(--color-line-strong,#3a4b53)" stroke-width="0.8" data-panel="observations-18"/>
<text x="31" y="200" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="13.1" font-weight="400" fill="var(--color-muted,#8b909b)" data-bounds="observations-18">Certains incidents</text>
<text x="31" y="225" text-anchor="start" font-family="var(--font-mono,ui-monospace),monospace" font-size="17.7" font-weight="500" fill="var(--color-amber,#f5b13d)" data-bounds="observations-18">&gt; 100 000 USD</text>
<text x="31" y="248" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="13.1" font-weight="400" fill="var(--color-bright,#f5f6f8)" data-bounds="observations-18">en une journée</text>
<rect x="224" y="178" width="194" height="88" rx="7" fill="color-mix(in srgb,var(--color-accent,#ff4d87) 4%,var(--color-ink,#0c0d10))" stroke="var(--color-line-strong,#3a4b53)" stroke-width="0.8" data-panel="observations-224"/>
<text x="237" y="200" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="13.1" font-weight="400" fill="var(--color-muted,#8b909b)" data-bounds="observations-224">Certaines organisations</text>
<text x="237" y="225" text-anchor="start" font-family="var(--font-mono,ui-monospace),monospace" font-size="17.7" font-weight="500" fill="var(--color-accent,#ff4d87)" data-bounds="observations-224">1 million USD</text>
<text x="237" y="248" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="13.1" font-weight="400" fill="var(--color-bright,#f5f6f8)" data-bounds="observations-224">cumul avant révocation</text>
</g>
</svg>
<figcaption style="margin:.75rem 0 0;font:400 .86rem/1.6 var(--font-read,system-ui,sans-serif);color:var(--color-muted)">Mandiant, 2 novembre 2026. Ces trois repères couvrent des périmètres distincts. Les montants correspondent aux charges enregistrées. Les pertes finales restent inconnues. <a href="#source-S02">S02</a></figcaption>
</figure>

Cette vitesse change la portée d’un budget. Une alerte signale la dépense avec un délai de mesure. Un dispositif de blocage doit pouvoir suspendre l’usage. AWS documente par exemple un blocage de nouvelles requêtes Bedrock dans certaines configurations d’AWS Organizations. Les travaux déjà lancés se poursuivent, et le compte de gestion reste hors du blocage. Au moment d’acheter un service, il vaut la peine de savoir qui peut réellement l’arrêter, sur quels comptes et à quel moment. [S15](#source-S15) [S16](#source-S16)

## Une économie peut s’expliquer par le travail demandé

Les intermédiaires autorisés rendent de vrais services. Un acheteur peut leur confier le choix d’un fournisseur, la disponibilité ou l’arbitrage sur le prix. Notre [enquête sur le prix des logiciels à l’ère des agents](/posts/ia-saas-licences-marges-economie-agents/) montre déjà comment la mesure de l’usage change la facture. Dans l’IA, un tarif bas peut aussi venir des conditions dans lesquelles le modèle travaille. [S08](#source-S08) [S11](#source-S11)

Prenons cent requêtes fictives sur l’API directe de Claude Sonnet 5.5. Chacune apporte 10 000 *tokens*, les unités dans lesquelles le modèle découpe le contenu, et en demande 1 000 en sortie. Au tarif du 6 décembre 2026, cette consommation coûte 3 dollars. La même charge revient à 1,50 dollar en traitement par lots. L’acheteur accepte alors un travail différé, dans une fenêtre de 24 heures. [S08](#source-S08) [S10](#source-S10)

Imaginons maintenant que les cent requêtes reprennent le même document de 9 000 tokens. Le fournisseur peut réutiliser le calcul effectué sur ce début de requête. Dans notre exemple, une première mise en cache et 99 lectures réussies ramènent la consommation à environ 1,31 dollar. Ces deux options sont calculées séparément, hors outils, hébergement, taxes et remises négociées. Elles montrent comment une économie peut venir d’un délai accepté ou d’un travail qu’il devient inutile de répéter. [S08](#source-S08) [S09](#source-S09) [S10](#source-S10)

## Le texte voyage de son côté

Une remise renseigne peu sur la destination d’un document confié au modèle. Une passerelle qui reçoit le texte avant de le retransmettre peut y avoir accès, même si les deux trajets sont protégés par HTTPS. L’éditeur du modèle, l’entreprise qui l’exécute et le service qui vend l’accès peuvent être trois acteurs différents. Lorsque plusieurs interfaces sous-traitent à la même entreprise, leurs clients partagent un [prestataire commun](/posts/apres-cyberattaque-06-prestataire-commun/), parfois sans le savoir. [S21](#source-S21) [S23](#source-S23)

<figure class="infographic l0g-access-figure" style="width:100%;max-width:510px;margin:2.1rem auto 2.45rem;padding-bottom:.35rem;overflow:visible">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 436 262" role="img" aria-labelledby="access-ia-5-fr-title access-ia-5-fr-desc" style="display:block;width:100%;height:auto">
<title id="access-ia-5-fr-title">Le trajet d’un prompt</title>
<desc id="access-ia-5-fr-desc">Le texte est lisible pour l’application côté client, la passerelle qui reçoit la demande et le fournisseur qui l’exécute. Le chiffrement TLS protège séparément le trajet entre le client et la passerelle et le trajet entre la passerelle et le fournisseur.</desc>
<g aria-hidden="true">
<rect x="0.6" y="0.6" width="434.8" height="260.8" rx="10" fill="var(--color-ink,#0c0d10)" stroke="var(--color-line-strong,#3a4b53)" stroke-width="0.8"/>
<line x1="18" y1="19" x2="40" y2="19" stroke="var(--color-signal,#5eead4)" stroke-width="1.25" stroke-linecap="round"/>
<text x="18" y="43" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="16.5" font-weight="500" fill="var(--color-bright,#f5f6f8)">Le trajet d’un prompt</text>
<text x="18" y="64" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="13.1" font-weight="400" fill="var(--color-muted,#8b909b)">Passerelle qui reçoit et relaie le texte</text>
<circle cx="403" cy="34" r="11.5" fill="color-mix(in srgb,var(--color-signal,#5eead4) 9%,var(--color-ink,#0c0d10))" stroke="var(--color-line-strong,#3a4b53)" stroke-width=".85"/>
<g transform="translate(403 34)"><path d="M-4 -1V-4C-4 -9 4 -9 4 -4V-1 M-6 -1H6V7H-6Z M0 2V4" fill="none" stroke="var(--color-signal,#5eead4)" stroke-width="1.15" stroke-linejoin="round" stroke-linecap="round"/></g>
<rect x="24" y="88" width="108" height="90" rx="7" fill="color-mix(in srgb,var(--color-signal,#5eead4) 5%,var(--color-ink,#0c0d10))" stroke="var(--color-line-strong,#3a4b53)" stroke-width="0.8" data-panel="trust-screen"/>
<text x="78" y="111" text-anchor="middle" font-family="var(--font-read,system-ui,sans-serif)" font-size="13.8" font-weight="400" fill="var(--color-bright,#f5f6f8)" data-bounds="trust-screen">Outil client</text>
<g transform="translate(78 140)"><path d="M-14 -11H14V8H-14Z M-14 -6H14 M-4 8V13 M4 8V13 M-8 13H8 M-8 -1H2 M-8 3H7" fill="none" stroke="var(--color-signal,#5eead4)" stroke-width="1.15" stroke-linejoin="round" stroke-linecap="round"/></g>
<circle cx="78" cy="178" r="2.4" fill="var(--color-ink,#0c0d10)" stroke="var(--color-signal,#5eead4)" stroke-width=".85"/>
<line x1="78" y1="182" x2="78" y2="205" stroke="var(--color-line-strong,#3a4b53)" stroke-width="1" stroke-linecap="round" stroke-dasharray="1 3"/>
<path d="M134 138H162 M157 133L162 138L157 143" fill="none" stroke="var(--color-signal,#5eead4)" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<text x="148" y="128" text-anchor="middle" font-family="var(--font-read,system-ui,sans-serif)" font-size="12.5" font-weight="400" fill="var(--color-signal,#5eead4)">TLS</text>
<rect x="164" y="88" width="108" height="90" rx="7" fill="color-mix(in srgb,var(--color-accent,#ff4d87) 5%,var(--color-ink,#0c0d10))" stroke="var(--color-line-strong,#3a4b53)" stroke-width="0.8" data-panel="trust-server"/>
<text x="218" y="111" text-anchor="middle" font-family="var(--font-read,system-ui,sans-serif)" font-size="13.8" font-weight="400" fill="var(--color-bright,#f5f6f8)" data-bounds="trust-server">Passerelle</text>
<g transform="translate(218 140)"><path d="M-14 -12H14V-5H-14Z M-14 -3H14V4H-14Z M-14 6H14V13H-14Z M-9 -8.5H-6 M-9 .5H-6 M-9 9.5H-6 M6 -8.5H9 M6 .5H9 M6 9.5H9" fill="none" stroke="var(--color-accent,#ff4d87)" stroke-width="1.15" stroke-linejoin="round" stroke-linecap="round"/></g>
<circle cx="218" cy="178" r="2.4" fill="var(--color-ink,#0c0d10)" stroke="var(--color-accent,#ff4d87)" stroke-width=".85"/>
<line x1="218" y1="182" x2="218" y2="205" stroke="var(--color-line-strong,#3a4b53)" stroke-width="1" stroke-linecap="round" stroke-dasharray="1 3"/>
<path d="M274 138H302 M297 133L302 138L297 143" fill="none" stroke="var(--color-signal,#5eead4)" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<text x="288" y="128" text-anchor="middle" font-family="var(--font-read,system-ui,sans-serif)" font-size="12.5" font-weight="400" fill="var(--color-signal,#5eead4)">TLS</text>
<rect x="304" y="88" width="108" height="90" rx="7" fill="color-mix(in srgb,var(--color-signal,#5eead4) 5%,var(--color-ink,#0c0d10))" stroke="var(--color-line-strong,#3a4b53)" stroke-width="0.8" data-panel="trust-cloud"/>
<text x="358" y="111" text-anchor="middle" font-family="var(--font-read,system-ui,sans-serif)" font-size="13.8" font-weight="400" fill="var(--color-bright,#f5f6f8)" data-bounds="trust-cloud">Fournisseur</text>
<g transform="translate(358 140)"><path d="M-9 10C-18 10 -19 -1 -11 -3C-10 -12 3 -14 7 -6C16 -8 19 2 15 7C14 9 10 10 7 10Z M-5 -2H5 M-5 3H6" fill="none" stroke="var(--color-signal,#5eead4)" stroke-width="1.15" stroke-linejoin="round" stroke-linecap="round"/></g>
<circle cx="358" cy="178" r="2.4" fill="var(--color-ink,#0c0d10)" stroke="var(--color-signal,#5eead4)" stroke-width=".85"/>
<line x1="358" y1="182" x2="358" y2="205" stroke="var(--color-line-strong,#3a4b53)" stroke-width="1" stroke-linecap="round" stroke-dasharray="1 3"/>
<path d="M78 204V211H358V204" fill="none" stroke="var(--color-line-strong,#3a4b53)" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<line x1="218" y1="212" x2="218" y2="225" stroke="var(--color-line-strong,#3a4b53)" stroke-width="1" stroke-linecap="round"/>
<text x="218" y="244" text-anchor="middle" font-family="var(--font-read,system-ui,sans-serif)" font-size="13.8" font-weight="400" fill="var(--color-bright,#f5f6f8)">Texte lisible aux trois points</text>
</g>
</svg>
<figcaption style="margin:.75rem 0 0;font:400 .86rem/1.6 var(--font-read,system-ui,sans-serif);color:var(--color-muted)">Schéma de l0g, d’après la spécification TLS. Dans ce montage, la passerelle reçoit le contenu en clair avant de le retransmettre. La conservation et les accès dépendent ensuite des règles de chaque service. <a href="#source-S23">S23</a></figcaption>
</figure>

Entre juillet et novembre 2026, la société de sécurité Dragos dit avoir envoyé près de deux millions de requêtes expérimentales portant des marqueurs uniques. Son enquête rapporte des expositions chez des prestataires et des comportements qui contredisaient certaines promesses de confidentialité. Le 22 novembre, OpenRouter a annoncé avoir retiré trois prestataires de son offre et exclu 125 points d’accès de son dispositif de non-conservation des données. Une partie des exclusions était préventive. OpenRouter situe les constats chez des prestataires d’inférence, autrement dit les sociétés qui exécutent les modèles et produisent les réponses. [S12](#source-S12) [S13](#source-S13)

Ce dossier porte sur le traitement des données chez des prestataires, avec un périmètre distinct des affaires d’accès volés. Dans les deux cas, le client doit pouvoir identifier les organisations qui reçoivent sa requête. Une promesse de non-conservation s’applique à des services définis. Chez Anthropic, par exemple, les outils tiers restent soumis à leurs propres politiques. [S13](#source-S13) [S14](#source-S14)

Une entreprise réduit la portée d’un détournement en séparant ses environnements et en limitant les droits de chaque clé. C’est le principe du [moindre privilège](/glossaire/moindre-privilege/). Si un accès est compromis, il faut le révoquer, établir les droits qu’il ouvrait et examiner les événements qui expliquent sa compromission. Pour l’acheteur, le contrat doit préciser le modèle fourni, les organisations qui reçoivent le texte et les conditions du prix. Avant de payer, il faut savoir qui exécute la demande, quel compte est débité et à qui on confie son texte. [S17](#source-S17) [S18](#source-S18) [S22](#source-S22)

## Méthode et limites

L’enquête s’appuie sur des publications d’enquêteurs et d’éditeurs, des pièces d’une procédure civile et de la documentation technique. Les observations de Mandiant proviennent des interventions décrites, et celles d’Anthropic de sa propre enquête. Les sources publiques éclairent le circuit et les risques. La taille du marché, ses recettes et la perte nette des organisations concernées restent inconnues. Le rapport du magistrat a été consulté directement. Pour sa suite en juillet 2026, la source disponible est une reproduction du rôle. L’exemple tarifaire utilise une charge fictive et les barèmes consultés le 6 décembre 2026.

## Sources

<ol class="sources-list" role="list">
<li id="source-S01">
<span class="source-meta">S01 · Anthropic · Publication : 2026-09-10 · Consulté le : 2026-12-06</span>
<a href="https://www.anthropic.com/threat-intelligence-report-september-2026" target="_blank" rel="noopener noreferrer">Countering misuse of AI, September 2026</a>
<details><summary>Passages et périmètre</summary><p>Section sur les faux revendeurs. Anthropic décrit le modèle substitué, le vol d’identifiants et leur revente dans le cas GTG-50021.</p></details>
</li>
<li id="source-S02">
<span class="source-meta">S02 · Google Threat Intelligence Group / Mandiant · Publication : 2026-11-02 · Consulté le : 2026-12-06</span>
<a href="https://cloud.google.com/blog/topics/threat-intelligence/llmjacking-monetizing-compromised-cloud-models" target="_blank" rel="noopener noreferrer">The Rise of LLMJacking</a>
<details><summary>Passages et périmètre</summary><p>Introduction et section sur la consommation détournée. Les charges et les appels rapportés correspondent à des incidents examinés en 2026. La perte nette après règlement reste inconnue.</p></details>
</li>
<li id="source-S03">
<span class="source-meta">S03 · Microsoft Digital Crimes Unit · Publication : 2025-02-27 · Consulté le : 2026-12-06</span>
<a href="https://blogs.microsoft.com/on-the-issues/2025/02/27/disrupting-cybercrime-abusing-gen-ai/" target="_blank" rel="noopener noreferrer">Disrupting a global cybercrime network abusing generative AI</a>
<details><summary>Passages et périmètre</summary><p>Présentation du réseau Storm-2139 et de la division du travail décrite par Microsoft, qui est aussi partie demanderesse.</p></details>
</li>
<li id="source-S04">
<span class="source-meta">S04 · U.S. District Court, Eastern District of Virginia · Publication : 2026-05-26 · Consulté le : 2026-12-06</span>
<a href="https://www.microsoft.com/en-us/corporate-responsibility/customer-security-trust/digital-crimes-unit/notice-of-pleadings/wp-content/uploads/2026/09/Report-and-Recommendation-re-Motion-for-Default-Judgment.pdf" target="_blank" rel="noopener noreferrer">Report and Recommendation re Motion for Default Judgment, document 71</a>
<details><summary>Passages et périmètre</summary><p>Rapport du magistrat William E. Fitzpatrick. La conclusion recommande un jugement par défaut et une injonction permanente. Le cadre civil et l’absence de comparution limitent la portée de la pièce.</p></details>
</li>
<li id="source-S05">
<span class="source-meta">S05 · Dr. Docket · Publication : non précisée · Consulté le : 2026-12-06</span>
<a href="https://www.drdocket.com/case/microsoft-corporation-v-does-4-10-operating-an-azure-abuse-network-vaed-2024" target="_blank" rel="noopener noreferrer">Microsoft Corporation v. Does 4-10, entrée 72</a>
<details><summary>Passages et périmètre</summary><p>Reproduction du rôle, entrée du 9 juillet 2026 dans le dossier 1:24-cv-02323. L’entrée indique l’adoption de la recommandation et l’inscription du jugement par défaut. Le texte intégral de l’ordonnance finale reste hors de notre collecte.</p></details>
</li>
<li id="source-S08">
<span class="source-meta">S08 · Anthropic · Publication : non précisée · Consulté le : 2026-12-06</span>
<a href="https://platform.claude.com/docs/en/about-claude/pricing" target="_blank" rel="noopener noreferrer">Claude Platform Docs, Pricing</a>
<details><summary>Passages et périmètre</summary><p>Barème de l’API directe pour Sonnet 5.5. Par million de tokens, 2 USD en entrée, 10 USD en sortie, 2,50 USD pour une écriture en cache de cinq minutes et 0,10 USD pour une lecture. Les tarifs batch sont de 1 USD en entrée et 5 USD en sortie.</p></details>
</li>
<li id="source-S09">
<span class="source-meta">S09 · Anthropic · Publication : non précisée · Consulté le : 2026-12-06</span>
<a href="https://platform.claude.com/docs/en/build-with-claude/prompt-caching" target="_blank" rel="noopener noreferrer">Claude Platform Docs, Prompt caching</a>
<details><summary>Passages et périmètre</summary><p>Durée du cache et tarifs. La simulation suppose un préfixe partagé, une seule écriture et des lectures avant expiration à chaque réutilisation.</p></details>
</li>
<li id="source-S10">
<span class="source-meta">S10 · Anthropic · Publication : non précisée · Consulté le : 2026-12-06</span>
<a href="https://platform.claude.com/docs/en/build-with-claude/batch-processing" target="_blank" rel="noopener noreferrer">Claude Platform Docs, Batch processing</a>
<details><summary>Passages et périmètre</summary><p>Traitement asynchrone, fenêtre de traitement et conditions de facturation. Les requêtes inachevées à l’échéance expirent.</p></details>
</li>
<li id="source-S11">
<span class="source-meta">S11 · OpenRouter · Publication : non précisée · Consulté le : 2026-12-06</span>
<a href="https://openrouter.ai/docs/guides/routing/provider-selection" target="_blank" rel="noopener noreferrer">Provider Routing</a>
<details><summary>Passages et périmètre</summary><p>Fonctions annoncées de sélection des prestataires selon le prix ou les exigences de l’acheteur. Documentation commerciale du service.</p></details>
</li>
<li id="source-S12">
<span class="source-meta">S12 · Dragos · Publication : 2026-11-19 · Consulté le : 2026-12-06</span>
<a href="https://www.dragos.com/blog/ai-supply-chain-security-canary-tokens" target="_blank" rel="noopener noreferrer">Three breaches, endless leaks: Your AI supply chain needs canaries</a>
<details><summary>Passages et périmètre</summary><p>Expérience menée de juillet à novembre 2026 sur des requêtes munies de marqueurs. Le protocole porte sur les prestataires et les requêtes observés.</p></details>
</li>
<li id="source-S13">
<span class="source-meta">S13 · OpenRouter · Publication : 2026-11-22 · Consulté le : 2026-12-06</span>
<a href="https://openrouter.ai/blog/announcements/data-processing-incidents-on-inference-providers/" target="_blank" rel="noopener noreferrer">Data Processing Incidents on Inference Providers</a>
<details><summary>Passages et périmètre</summary><p>Annonce des retraits et exclusions préventives. OpenRouter attribue les constats à certains prestataires d’inférence.</p></details>
</li>
<li id="source-S14">
<span class="source-meta">S14 · Anthropic · Publication : non précisée · Consulté le : 2026-12-06</span>
<a href="https://platform.claude.com/docs/en/manage-claude/api-and-data-retention" target="_blank" rel="noopener noreferrer">Claude Platform Docs, API and data retention</a>
<details><summary>Passages et périmètre</summary><p>Périmètre de la non-conservation et règles distinctes des outils et services tiers.</p></details>
</li>
<li id="source-S15">
<span class="source-meta">S15 · Amazon Web Services · Publication : non précisée · Consulté le : 2026-12-06</span>
<a href="https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html" target="_blank" rel="noopener noreferrer">Managing your costs with AWS Budgets</a>
<details><summary>Passages et périmètre</summary><p>La documentation distingue les délais de mise à jour des budgets AWS selon leur type.</p></details>
</li>
<li id="source-S16">
<span class="source-meta">S16 · Amazon Web Services · Publication : non précisée · Consulté le : 2026-12-06</span>
<a href="https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-action-block-bedrock.html" target="_blank" rel="noopener noreferrer">Blocking Amazon Bedrock usage with an AI budget</a>
<details><summary>Passages et périmètre</summary><p>Conditions de blocage des nouvelles requêtes, traitement des travaux déjà lancés et exception du compte de gestion.</p></details>
</li>
<li id="source-S17">
<span class="source-meta">S17 · OWASP · Publication : non précisée · Consulté le : 2026-12-06</span>
<a href="https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">Secrets Management Cheat Sheet</a>
<details><summary>Passages et périmètre</summary><p>Gestion des droits et cycle de vie des secrets, y compris révocation et réponse à un incident.</p></details>
</li>
<li id="source-S18">
<span class="source-meta">S18 · Amazon Web Services · Publication : non précisée · Consulté le : 2026-12-06</span>
<a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html" target="_blank" rel="noopener noreferrer">Security best practices in IAM</a>
<details><summary>Passages et périmètre</summary><p>Recommandations sur le moindre privilège et les identifiants temporaires.</p></details>
</li>
<li id="source-S20">
<span class="source-meta">S20 · Anthropic · Publication : non précisée · Consulté le : 2026-12-06</span>
<a href="https://platform.claude.com/docs/en/manage-claude/api-keys" target="_blank" rel="noopener noreferrer">Claude Platform Docs, Developer API keys</a>
<details><summary>Passages et périmètre</summary><p>Fonction des clés et droits associés dans le service d’Anthropic.</p></details>
</li>
<li id="source-S21">
<span class="source-meta">S21 · Amazon Web Services · Publication : non précisée · Consulté le : 2026-12-06</span>
<a href="https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html" target="_blank" rel="noopener noreferrer">Data protection in Amazon Bedrock</a>
<details><summary>Passages et périmètre</summary><p>Répartition des accès entre AWS et les fournisseurs de modèles dans le service documenté.</p></details>
</li>
<li id="source-S22">
<span class="source-meta">S22 · NIST · Publication : 2025-04-03 · Consulté le : 2026-12-06</span>
<a href="https://csrc.nist.gov/pubs/sp/800/61/r3/final" target="_blank" rel="noopener noreferrer">SP 800-61r3, Incident Response Recommendations and Considerations</a>
<details><summary>Passages et périmètre</summary><p>Cadre général pour détecter un incident, établir son périmètre et organiser la réponse.</p></details>
</li>
<li id="source-S23">
<span class="source-meta">S23 · IETF / RFC Editor · Publication : 2026-07 · Consulté le : 2026-12-06</span>
<a href="https://www.rfc-editor.org/info/rfc9846/" target="_blank" rel="noopener noreferrer">RFC 9846, The Transport Layer Security (TLS) Protocol Version 1.3</a>
<details><summary>Passages et périmètre</summary><p>La norme décrit la protection du canal entre ses extrémités. Le schéma applique cette propriété à une passerelle qui reçoit puis transmet un contenu.</p></details>
</li>
</ol>
