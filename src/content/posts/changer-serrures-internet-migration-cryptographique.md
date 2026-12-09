---
title: "Changer les serrures d’Internet"
seoTitle: "Migration postquantique du Web : Chrome, TLS et certificats | l0g"
ogTitle: "Changer les serrures d’Internet"
description: "Chrome fixe une échéance. Du certificat à la puce, chaque maillon doit pouvoir changer de clé."
tags: ["Cryptographie", "Cybersécurité", "Postquantique", "Infrastructures"]
quickTake: {"fact": "Chrome prévoit d’écarter certaines chaînes de certificats à partir du 15 mars 2027.", "importance": "L’échange de clés, la preuve d’identité d’un site et la signature d’une mise à jour migrent à des rythmes différents.", "uncertainty": "Les découvertes annoncées par OpenAI et Anthropic le 5 décembre restent confidentielles."}
pubDate: "2026-12-09T15:01:37+01:00"
draft: false
ogImage: "/illustrations/news/migration-cryptographique-2026-12-09.jpg"
ogLayout: "immersive"
---

À partir du **15 mars 2027**, Chrome prévoit d’afficher un avertissement pleine page devant les sites dont la chaîne de certificats dépend de certaines clés d’autorités de certification. Le serveur pourra tourner, le site répondre, et les visiteurs se heurter à l’alerte. Pour rester accessible sans cet avertissement, le site devra présenter une chaîne que Chrome accepte. C’est le premier problème concret derrière une annonce qui, depuis quelques jours, parle surtout de mathématiques. [S14](#source-S14)

Le **5 décembre 2026**, Anthropic et OpenAI ont déclaré avoir découvert séparément, en testant des modèles encore inédits, des faiblesses dans certains mécanismes cryptographiques. Les laboratoires comptent terminer la migration de leurs propres systèmes au **premier semestre 2027**, en traitant les plus critiques plus tôt. Le calendrier de Chrome concerne, lui, les opérateurs de sites et les autorités qui leur délivrent des certificats. [S01](#source-S01) [S14](#source-S14)

## Les découvertes gardées confidentielles

Les deux laboratoires déclarent les standards postquantiques du NIST épargnés et jugent la menace pour le public non immédiate. Ils distinguent ces découvertes des travaux qu’Anthropic a publiés sur les réseaux euclidiens, une famille de structures mathématiques. Les méthodes, les mécanismes précis et les dates auxquelles les résultats ont été obtenus restent confidentiels. [S01](#source-S01)

Le **2 décembre**, trois autorités américaines, dont la NSA et la CISA, avaient déjà appelé à accélérer le remplacement des mécanismes existants après des échanges avec des entreprises d’IA. Leur communiqué retrace cette décision. Par ailleurs, les travaux publiés sur les réseaux ont pu être examinés par des cryptographes extérieurs. [S02](#source-S02) [S04](#source-S04) [S05](#source-S05)

Le **30 novembre**, le groupe de cryptographes CIRG a expliqué que la nouvelle méthode publiée demanderait, aux paramètres des standards NIST actuels, davantage de calcul que les meilleures attaques déjà connues. Le coût reste hors de portée pratique. L’ANSSI a repris cette analyse le **4 décembre**. Elle porte sur l’étude publiée et précède le communiqué commun des deux laboratoires. [S04](#source-S04) [S05](#source-S05)

## Un canal privé et un site qui prouve son identité

Dans une connexion HTTPS, le protocole **TLS** permet au navigateur et au serveur de convenir des moyens de protéger leurs échanges. Lors d’une connexion complète authentifiée par certificat, plusieurs opérations concourent à ce résultat. [S09](#source-S09)

L’**établissement de clés** permet au client et au serveur de construire du matériel secret commun à partir d’informations qu’ils échangent. L’**authentification** relie la connexion à l’interlocuteur attendu : le navigateur vérifie notamment une chaîne de certificats et une preuve de possession de la clé privée. Le **chiffrement symétrique authentifié** utilise des clés secrètes dérivées pour protéger les données échangées et leur intégrité. [S09](#source-S09)

<figure class="infographic l0g-pqc-figure" style="width:100%;max-width:510px;margin:2.1rem auto 2.45rem;padding-bottom:.35rem;overflow:visible">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 281" role="img" aria-labelledby="pqc-01-fr-title pqc-01-fr-desc" style="display:block;width:100%;height:auto">
<title id="pqc-01-fr-title">Trois protections dans une connexion</title>
<desc id="pqc-01-fr-desc">Établissement des clés et authentification du serveur par certificat sont deux fonctions de TLS 1.3. Les clés dérivées servent ensuite au chiffrement symétrique authentifié des données.</desc>
<g aria-hidden="true">
<rect x="0.6" y="0.6" width="438.8" height="279.8" rx="9" fill="var(--color-ink,#0c0d10)" stroke="var(--color-line-strong,#3a4b53)" stroke-width=".8"/>
<path d="M17 17H41" fill="none" stroke="var(--color-signal,#5eead4)" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/>
<text x="17" y="44" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="17.2" font-weight="500" fill="var(--color-bright,#f5f6f8)">Trois protections dans une connexion</text>
<text x="17" y="64" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="12.2" font-weight="400" fill="var(--color-muted,#8b909b)">TLS 1.3 · schéma fonctionnel</text>
<rect x="17" y="84" width="193" height="81" rx="5" fill="var(--color-surface,#121419)" stroke="var(--color-line-strong,#3a4b53)" stroke-width=".8" data-panel="keys"/>
<g transform="translate(35 108)"><path d="M0 5A4 4 0 1 1 2 -1L8 -7M5 -4L8 -1M7 -6L10 -3" fill="none" stroke="var(--color-signal,#5eead4)" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"/></g>
<text x="50" y="112" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="13.8" font-weight="500" fill="var(--color-bright,#f5f6f8)" data-bounds="keys">Accord de clés</text>
<text x="29" y="142" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="12.6" font-weight="400" fill="var(--color-muted,#8b909b)" data-bounds="keys">Établir un secret partagé</text>
<rect x="230" y="84" width="193" height="81" rx="5" fill="var(--color-surface,#121419)" stroke="var(--color-line-strong,#3a4b53)" stroke-width=".8" data-panel="cert"/>
<g transform="translate(248 108)"><path d="M-6 -7H4L7 -4V7H-6ZM4 -7V-4H7M-3 -2H3M-3 1H3M-3 4H1" fill="none" stroke="var(--color-topic-blue,#7aa2f7)" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"/></g>
<text x="264" y="112" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="13.8" font-weight="500" fill="var(--color-bright,#f5f6f8)" data-bounds="cert">Authentification</text>
<text x="242" y="142" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="12.2" font-weight="400" fill="var(--color-muted,#8b909b)" data-bounds="cert">Vérifier l’identité du serveur</text>
<path d="M113 165V179H220M326 165V179H220M220 179V192M216 188L220 192L224 188" fill="none" stroke="var(--color-line-strong,#3a4b53)" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/>
<rect x="66" y="197" width="308" height="65" rx="5" fill="var(--color-surface,#121419)" stroke="var(--color-line-strong,#3a4b53)" stroke-width=".8" data-panel="data"/>
<g transform="translate(89 226)"><path d="M-7 -1H7V7H-7ZM-4 -1V-4A4 4 0 0 1 4 -4V-1M0 3V5" fill="none" stroke="var(--color-signal,#5eead4)" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"/></g>
<text x="107" y="221" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="14.2" font-weight="500" fill="var(--color-bright,#f5f6f8)" data-bounds="data">Canal applicatif protégé</text>
<text x="107" y="244" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="12.2" font-weight="400" fill="var(--color-muted,#8b909b)" data-bounds="data">Données chiffrées et intégrité vérifiée</text>
</g>
</svg>
<figcaption>Vue des fonctions de TLS 1.3 avec authentification du serveur par certificat. <a href="#source-S09">RFC 9846, sections 2 et 4</a>.</figcaption>
</figure>

Ces fonctions peuvent employer des familles mathématiques différentes et évoluer à des rythmes distincts. Le NIST a ainsi standardisé **ML-KEM** pour établir des secrets, et **ML-DSA** ainsi que **SLH-DSA** pour les signatures numériques. Une signature permet au destinataire de vérifier qu’un message provient du détenteur de la clé attendue et que son contenu a été conservé. Le chiffrement des données garde son rôle propre. [S06](#source-S06) [S07](#source-S07) [S08](#source-S08)

La [cryptographie postquantique](/glossaire/cryptographie-postquantique/) emploie, sur des ordinateurs classiques, des mécanismes conçus pour résister aux attaques quantiques connues. La transition touche donc aussi bien la manière d’établir un secret que les signatures qui attestent une identité. [S04](#source-S04) [S06](#source-S06) [S07](#source-S07) [S08](#source-S08)

## L’accord hybride change aussi la taille des messages

Pour établir le secret, un navigateur et un serveur peuvent associer un mécanisme classique à un mécanisme postquantique. Le profil normalisé **X25519MLKEM768** combine les deux secrets avant que TLS en dérive ses clés. Bien mise en œuvre, cette construction vise à rester sûre si l’un des deux mécanismes résiste. [S10](#source-S10)

Même au début de la connexion, la différence se voit dans les messages. La contribution hybride du navigateur occupe **1 216 octets**, celle du serveur **1 120 octets**. Ces tailles mesurent les deux champs qui transportent les contributions, une partie seulement de la négociation. [S06](#source-S06) [S10](#source-S10) [S11](#source-S11)

L’incidence sur la vitesse dépend du trajet. Cloudflare décrit le cas où le serveur d’origine demande une autre contribution cryptographique à l’intermédiaire qui le connecte. Cet échange supplémentaire coûte un aller-retour sur le réseau. Le choix du premier message peut l’éviter. [S18](#source-S18)

## Cloudflare observe une partie du trajet

Le **3 décembre 2026**, Cloudflare indique que **73 % des connexions de navigateurs vers son réseau** utilisent déjà un échange de clés postquantique. Leur authentification repose encore sur des certificats classiques, précise l’entreprise. La fenêtre exacte de mesure et le nombre de connexions comptées ne figurent pas dans son billet. [S16](#source-S16)

<figure class="infographic l0g-pqc-figure" style="width:100%;max-width:510px;margin:2.1rem auto 2.45rem;padding-bottom:.35rem;overflow:visible">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 282" role="img" aria-labelledby="pqc-03-fr-title pqc-03-fr-desc" style="display:block;width:100%;height:auto">
<title id="pqc-03-fr-title">Les 73 % de Cloudflare</title>
<desc id="pqc-03-fr-desc">Cloudflare annonce 73 % d’accords de clés postquantiques pour les connexions de navigateurs vers son réseau. Les 27 % restants sont calculés par différence. Le chiffre ne couvre pas le segment vers le serveur d’origine. Ces connexions utilisent encore des certificats classiques.</desc>
<g aria-hidden="true">
<rect x="0.6" y="0.6" width="438.8" height="280.8" rx="9" fill="var(--color-ink,#0c0d10)" stroke="var(--color-line-strong,#3a4b53)" stroke-width=".8"/>
<path d="M17 17H41" fill="none" stroke="var(--color-signal,#5eead4)" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/>
<text x="17" y="44" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="17.2" font-weight="500" fill="var(--color-bright,#f5f6f8)">Les 73 % de Cloudflare</text>
<text x="17" y="64" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="12.2" font-weight="400" fill="var(--color-muted,#8b909b)">Connexions de navigateurs · chiffre publié le 3 déc. 2026</text>
<text x="17" y="106" text-anchor="start" font-family="var(--font-mono,monospace)" font-size="18.4" font-weight="400" fill="var(--color-signal,#5eead4)">73 %</text>
<text x="423" y="106" text-anchor="end" font-family="var(--font-mono,monospace)" font-size="15.0" font-weight="400" fill="var(--color-muted,#8b909b)">27 %</text>
<rect x="17" y="119" width="403" height="13" rx="2" fill="var(--color-line,#30353f)"/>
<rect x="17" y="119" width="294.19" height="13" rx="2" fill="var(--color-signal,#5eead4)"/>
<text x="17" y="152" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="12.6" font-weight="400" fill="var(--color-bright,#f5f6f8)">Accord de clés postquantique</text>
<text x="423" y="152" text-anchor="end" font-family="var(--font-read,system-ui,sans-serif)" font-size="11.6" font-weight="400" fill="var(--color-muted,#8b909b)">Autres connexions</text>
<path d="M62 195H220" fill="none" stroke="var(--color-signal,#5eead4)" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M220 195H378" fill="none" stroke="var(--color-line-strong,#3a4b53)" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="3 4"/>
<rect x="46" y="179" width="32" height="32" rx="7" fill="var(--color-surface,#121419)" stroke="var(--color-line-strong,#3a4b53)" stroke-width=".8"/>
<rect x="204" y="179" width="32" height="32" rx="7" fill="var(--color-surface,#121419)" stroke="var(--color-line-strong,#3a4b53)" stroke-width=".8"/>
<rect x="362" y="179" width="32" height="32" rx="7" fill="var(--color-surface,#121419)" stroke="var(--color-line-strong,#3a4b53)" stroke-width=".8"/>
<g transform="translate(62 195)"><path d="M-8 -6H8V6H-8ZM-8 -2H8M-5 -4H-4M-2 -4H-1" fill="none" stroke="var(--color-signal,#5eead4)" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"/></g>
<g transform="translate(220 195)"><path d="M-4 5H5A4 4 0 0 0 6 -3A5 5 0 0 0 -3 -3A4 4 0 1 0 -4 5Z" fill="none" stroke="var(--color-signal,#5eead4)" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"/></g>
<g transform="translate(378 195)"><path d="M-8 -7H8V7H-8ZM-8 0H8M-5 -3H-4M-5 4H-4M2 -3H5M2 4H5" fill="none" stroke="var(--color-muted,#8b909b)" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"/></g>
<text x="62" y="230" text-anchor="middle" font-family="var(--font-read,system-ui,sans-serif)" font-size="12.6" font-weight="400" fill="var(--color-bright,#f5f6f8)">Navigateur</text>
<text x="220" y="230" text-anchor="middle" font-family="var(--font-read,system-ui,sans-serif)" font-size="12.6" font-weight="400" fill="var(--color-bright,#f5f6f8)">Cloudflare</text>
<text x="378" y="230" text-anchor="middle" font-family="var(--font-read,system-ui,sans-serif)" font-size="12.6" font-weight="400" fill="var(--color-muted,#8b909b)">Serveur d’origine</text>
<text x="17" y="263" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="12.1" font-weight="400" fill="var(--color-muted,#8b909b)">Certificats classiques sur les connexions observées</text>
</g>
</svg>
<figcaption>Périmètre du taux publié : navigateur vers Cloudflare. Les 27 % sont calculés par différence. Fenêtre et effectif non publiés. <a href="#source-S16">Cloudflare, 3 décembre 2026</a>.</figcaption>
</figure>

Le trajet peut aussi comporter plusieurs segments. Lorsqu’un service passe par un intermédiaire qui termine la connexion TLS, le navigateur dialogue avec cet intermédiaire, lequel établit une autre connexion vers le serveur d’origine. Chaque segment possède ses paramètres et ses clés. Leur avancement doit être observé séparément. [S18](#source-S18)

Le même jour, Mozilla annonce **52 %** de négociations TLS protégées par un échange postquantique parmi celles qu’initie Firefox. Mozilla part de son navigateur, Cloudflare des connexions qui lui parviennent. Un serveur peut prendre en charge le nouvel échange sur un segment du trajet et continuer à employer l’ancien sur l’autre. Cloudflare vise désormais une migration complète en **2027**, contre 2029 précédemment. [S16](#source-S16) [S18](#source-S18) [S22](#source-S22)

## Le certificat que Chrome devra accepter

Le changement annoncé par Google vise les chaînes qui remontent à une racine du magasin de confiance de Chrome et contiennent une clé d’autorité **ECDSA P-256**. Le navigateur vérifie la chaîne de signatures qui relie le site à cette racine de confiance. La clé propre au serveur et l’accord de clés relèvent de recommandations distinctes. [S09](#source-S09) [S14](#source-S14)

Google Trust Services a annoncé le **7 décembre** qu’il ramènerait de **90 à 60 jours** la durée maximale et par défaut des nouveaux certificats ECDSA émis par ses autorités intermédiaires P-256. La mesure doit éviter que de nouveaux certificats dépendent encore de ces intermédiaires quand ils seront retirés. Côté site, le renouvellement dépend de l’hébergeur et de l’émetteur, même si le serveur fonctionne déjà. [S14](#source-S14) [S23](#source-S23)

L’expérience de **2024** donne un précédent utile. Google avait alors annoncé le remplacement, dans Chrome, d’une version expérimentale de Kyber par ML-KEM standardisé. Les deux versions étaient incompatibles. Les serveurs pouvaient temporairement accepter les deux pour accompagner le passage des clients à la nouvelle version. Une transition cryptographique demande donc aussi de gérer des générations successives d’un même chantier. [S15](#source-S15)

## L’appareil doit reconnaître sa propre mise à jour

Sur un équipement, une mise à jour signée rencontre une dépendance supplémentaire : **le composant déjà installé doit pouvoir vérifier ce qu’on lui propose d’installer**. Le fabricant produit une signature, un format la transporte, puis un logiciel ou un circuit la contrôle avant d’accepter le nouveau programme. La capacité de chacun à comprendre le nouveau mécanisme devient déterminante. [S03](#source-S03) [S13](#source-S13)

La NSA attire l’attention sur les signatures de firmware, le logiciel interne d’un appareil, et sur les racines matérielles de confiance. Certaines peuvent être difficiles à faire évoluer pendant la vie du produit. Le choix au moment de l’achat peut alors déterminer les possibilités de mise à jour, voire conduire à remplacer du matériel. L’ANSSI décrit également les dépendances entre algorithmes, formats et sous-systèmes. [S03](#source-S03) [S13](#source-S13)

<figure class="infographic l0g-pqc-figure" style="width:100%;max-width:510px;margin:2.1rem auto 2.45rem;padding-bottom:.35rem;overflow:visible">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 280" role="img" aria-labelledby="pqc-04-fr-title pqc-04-fr-desc" style="display:block;width:100%;height:auto">
<title id="pqc-04-fr-title">Une mise à jour dépend du vérificateur</title>
<desc id="pqc-04-fr-desc">L’appareil reçoit du code et une signature. Le vérificateur installé doit reconnaître l’algorithme et la clé autorisée. S’il doit évoluer, le fabricant peut le mettre à jour par un chemin de confiance existant, ou intervenir sur le composant ou le matériel selon l’architecture.</desc>
<g aria-hidden="true">
<rect x="0.6" y="0.6" width="438.8" height="278.8" rx="9" fill="var(--color-ink,#0c0d10)" stroke="var(--color-line-strong,#3a4b53)" stroke-width=".8"/>
<path d="M17 17H41" fill="none" stroke="var(--color-signal,#5eead4)" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/>
<text x="17" y="44" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="17.2" font-weight="500" fill="var(--color-bright,#f5f6f8)">Une mise à jour dépend du vérificateur</text>
<text x="17" y="64" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="12.2" font-weight="400" fill="var(--color-muted,#8b909b)">Dépendances d’une mise à jour signée</text>
<rect x="17" y="82" width="153" height="66" rx="5" fill="var(--color-surface,#121419)" stroke="var(--color-line-strong,#3a4b53)" stroke-width=".8" data-panel="update"/>
<g transform="translate(34 104)"><path d="M-8 -6H8V6H-8ZM-3 3L0 0 3 3M0 0V5M-5 -3H5" fill="none" stroke="var(--color-signal,#5eead4)" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"/></g>
<text x="49" y="108" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="13" font-weight="500" fill="var(--color-bright,#f5f6f8)" data-bounds="update">Nouvelle version</text>
<text x="29" y="131" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="12.4" font-weight="400" fill="var(--color-muted,#8b909b)" data-bounds="update">Code et signature</text>
<path d="M172 116H199M195 112L199 116L195 120" fill="none" stroke="var(--color-signal,#5eead4)" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/>
<rect x="205" y="82" width="218" height="66" rx="5" fill="var(--color-surface,#121419)" stroke="var(--color-line-strong,#3a4b53)" stroke-width=".8" data-panel="verify"/>
<g transform="translate(223 104)"><path d="M0 -8L7 -5V1C7 4 3 7 0 8C-3 7 -7 4 -7 1V-5ZM-3 0L-1 2L3 -2" fill="none" stroke="var(--color-signal,#5eead4)" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"/></g>
<text x="240" y="108" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="13.6" font-weight="500" fill="var(--color-bright,#f5f6f8)" data-bounds="verify">Vérificateur installé</text>
<text x="218" y="131" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="11.7" font-weight="400" fill="var(--color-muted,#8b909b)" data-bounds="verify">Reconnaît l’algorithme et la clé</text>
<text x="220" y="175" text-anchor="middle" font-family="var(--font-read,system-ui,sans-serif)" font-size="12.6" font-weight="400" fill="var(--color-muted,#8b909b)">Si le vérificateur doit changer</text>
<path d="M314 148V157M220 181V188M113 188H326M113 188V200M326 188V200" fill="none" stroke="var(--color-line-strong,#3a4b53)" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="3 4"/>
<rect x="17" y="202" width="193" height="57" rx="5" fill="var(--color-surface,#121419)" stroke="var(--color-line-strong,#3a4b53)" stroke-width=".8" data-panel="upgrade"/>
<g transform="translate(35 222)"><path d="M-8 -6H8V6H-8ZM-3 3L0 0 3 3M0 0V5M-5 -3H5" fill="none" stroke="var(--color-signal,#5eead4)" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"/></g>
<text x="50" y="226" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="13.2" font-weight="500" fill="var(--color-bright,#f5f6f8)" data-bounds="upgrade">Mise à jour prévue</text>
<text x="29" y="246" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="11.7" font-weight="400" fill="var(--color-muted,#8b909b)" data-bounds="upgrade">Par un chemin de confiance</text>
<rect x="230" y="202" width="193" height="57" rx="5" fill="var(--color-surface,#121419)" stroke="var(--color-line-strong,#3a4b53)" stroke-width=".8" data-panel="replace"/>
<g transform="translate(247 222)"><path d="M-6 -6H6V6H-6ZM-3 -3H3V3H-3ZM-3 -9V-6M3 -9V-6M-3 6V9M3 6V9M-9 -3H-6M-9 3H-6M6 -3H9M6 3H9" fill="none" stroke="var(--color-topic-blue,#7aa2f7)" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"/></g>
<text x="262" y="226" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="13.2" font-weight="500" fill="var(--color-bright,#f5f6f8)" data-bounds="replace">Intervention matérielle</text>
<text x="242" y="246" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="11.7" font-weight="400" fill="var(--color-muted,#8b909b)" data-bounds="replace">Selon le composant en place</text>
</g>
</svg>
<figcaption>Exemple générique. Les options dépendent du produit et de ses mécanismes de confiance. <a href="#source-S03">NSA, recommandation du 2 décembre 2026</a> · <a href="#source-S13">ANSSI, crypto-agilité</a>.</figcaption>
</figure>

L’[agilité cryptographique](/glossaire/agilite-cryptographique/) consiste à préparer cette capacité de remplacement. Elle suppose de pouvoir reconnaître les nouveaux formats, d’authentifier les mises à jour et de contrôler le retour éventuel à l’ancien mécanisme. Une mise à jour peut simplifier le passage pour des millions de clients. Là où le vérificateur est inscrit dans le matériel, certaines décisions remontent à la conception de l’appareil. [S03](#source-S03) [S13](#source-S13)

Les logiciels évoluent eux aussi par vagues. La documentation Apple rappelle qu’une connexion postquantique suppose un serveur compatible, même lorsque le système du client prend déjà la fonction en charge. Signal décrit, dans son déploiement publié en **2025**, la coexistence d’interlocuteurs mis à jour à des moments différents, avec une négociation protégée et un choix conservé pour la session. Ces exemples illustrent un travail de transition. Ils fournissent peu d’éléments pour chiffrer la couverture de tous les utilisateurs en décembre 2026. [S19](#source-S19) [S20](#source-S20)

## Des délais de migration jusqu’au matériel

L’ANSSI recommande de faire migrer les **systèmes sensibles d’ici fin 2030**. Son avis du 4 décembre annonce aussi la prise en compte de la menace quantique dans les exigences de qualification dès **2027 pour les produits les plus critiques**, puis **2028 pour les autres produits**. Ces dates portent sur les champs définis par l’agence. [S04](#source-S04)

Aux États-Unis, le rapport final **NIST IR 8547** d’octobre 2026 fixait une trajectoire pour ses standards et guides. Il prévoyait de déprécier les mécanismes à clé publique vulnérables au quantique après **2030**, puis de les retirer après **2035**, avec des exigences plus précoces pour certains systèmes fédéraux sensibles. Le **3 décembre**, le NIST a annoncé qu’il réviserait et accélérerait ce calendrier. Il n’a pas donné de nouvelles dates dans ce communiqué. [S12](#source-S12) [S21](#source-S21)

Dans les paiements, le **PCI Security Standards Council** adopte le **8 décembre** une position adaptée à son périmètre : ses minima cryptographiques acceptables restent inchangés, tandis que l’urgence de préparer les migrations augmente. Il insiste sur les formats, les signatures de logiciels, les canaux sécurisés et la distribution des clés. La préparation doit préserver la sécurité pendant le changement. [S17](#source-S17)

Même une communication bien protégée aujourd’hui peut rester sensible pendant des années. Si une copie est conservée et que l’ancien mécanisme cède plus tard, sa valeur peut subsister. La durée du secret et celle du chantier déterminent donc le moment où il faut agir. C’est déjà un problème pour [les systèmes fédéraux américains](/posts/secrets-americains-migration-post-quantique/). Il prend une forme différente pour [les anciennes clés de Bitcoin](/posts/bitcoin-quantique-prix-changement-cles/), où la migration dépend aussi de l’accord de la communauté. [S03](#source-S03) [S12](#source-S12)

En mars, l’un des résultats les plus visibles tiendra à un détail très ordinaire. Le visiteur qui ouvre un site obtiendra sa page habituelle si toute la chaîne a été renouvelée à temps. Ailleurs, le changement se jouera dans un appareil qui doit encore reconnaître la signature de son fabricant. Le calendrier des laboratoires peut avancer en quelques jours. Les équipements et les organisations qui doivent se mettre d’accord imposent leur propre rythme. [S01](#source-S01) [S03](#source-S03) [S13](#source-S13) [S14](#source-S14)

## Sources

<ol class="sources-list" role="list">
<li id="source-S01">
<span class="source-meta">S01 · Anthropic et OpenAI · Publication : 2026-12-05 · Consulté le : 2026-12-09</span>
<a href="https://www.anthropic.com/news/joint-statement-cryptography" target="_blank" rel="noopener noreferrer">Joint statement from Anthropic and OpenAI on recent advances in cryptography</a>
<details><summary>Passages et périmètre</summary><p>Paragraphes 1 à 6 du communiqué ; versions identiques consultées chez les deux entreprises. Annonce de faiblesses mathématiques dans certains mécanismes, périmètre déclaré distinct des publications sur les réseaux, appréciation du risque et calendrier de migration propre aux entreprises. Les méthodes et dates exactes de découverte sont confidentielles. Les deux copies du communiqué constituent une seule déclaration, pas deux validations indépendantes. Les affirmations sur la portée technique sont attribuées aux auteurs ; la migration future reste un engagement.</p></details>
</li>
<li id="source-S02">
<span class="source-meta">S02 · Office of the National Cyber Director ; National Security Agency ; CISA · Publication : 2026-12-02 · Consulté le : 2026-12-09</span>
<a href="https://www.whitehouse.gov/wp-content/uploads/2026/12/Encryption-Statement.pdf" target="_blank" rel="noopener noreferrer">Joint Statement on Recent Advances in Cryptographic and Cybersecurity Capabilities</a>
<details><summary>Passages et périmètre</summary><p>Page 1, section Government-Industry Collaboration ; page 2, coordination. Prise en compte de découvertes transmises par des entreprises d’IA, appréciation concertée de la menace et appel à accélérer la modernisation. L’évaluation est décrite comme élaborée en consultation avec les entreprises. Le document ne fournit ni preuve reproductible d’attaque, ni détail des algorithmes et paramètres concernés. Le vocabulaire politique sur la superintelligence n’est pas repris comme constat scientifique dans l’article.</p></details>
</li>
<li id="source-S03">
<span class="source-meta">S03 · National Security Agency · Publication : 2026-12-02 · Consulté le : 2026-12-09</span>
<a href="https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/" target="_blank" rel="noopener noreferrer">NSA Advises Immediate Transition to Post-Quantum Cryptography to Protect National Security Systems</a>
<details><summary>Passages et périmètre</summary><p>Paragraphes sur les signatures de firmware et racines matérielles ; liste d’actions de modernisation. Difficulté possible de faire évoluer les mécanismes de vérification pendant la durée de vie d’un équipement ; intérêt de traiter ces capacités lors de l’acquisition et de prévoir, au besoin, le remplacement matériel. Le champ prescriptif est celui des National Security Systems américains. L’article reprend le mécanisme de dépendance, sans étendre les exigences CNSA à toute entreprise ni certifier un équipement particulier.</p></details>
</li>
<li id="source-S04">
<span class="source-meta">S04 · ANSSI · Publication : 2026-12-04 · Consulté le : 2026-12-09</span>
<a href="https://cyber.gouv.fr/actualites/avis-de-lanssi-sur-avancees-permises-par-lia-et-leur-impact-sur-la-cryptographie/" target="_blank" rel="noopener noreferrer">Avis de l’ANSSI sur les publications récentes concernant les avancées permises par l’IA et leur impact sur la cryptographie</a>
<details><summary>Passages et périmètre</summary><p>Présentation ; section sur les réseaux euclidiens ; rappels des recommandations. Appréciation publique des travaux du 1er décembre : portée théorique, absence d’implication pratique immédiate selon les connaissances de l’ANSSI, maintien de la transition, de l’hybridation et de l’agilité ; horizons ANSSI 2027/2028 et fin 2030. Publié avant la déclaration commune du 5 décembre : ne confirme pas automatiquement des résultats distincts ou non publics de cette déclaration. Les échéances distinguent qualification des produits et recommandation pour systèmes sensibles.</p></details>
</li>
<li id="source-S05">
<span class="source-meta">S05 · Cryptography Incident Review Group (CIRG) · Publication : 2026-11-30 · Consulté le : 2026-12-09</span>
<a href="https://cirg.org/statements/1/" target="_blank" rel="noopener noreferrer">Initial Assessment of Anthropic’s Findings on Lattice Cryptography</a>
<details><summary>Passages et périmètre</summary><p>Sections NIST structured-lattice PQC standards et Recommendations ; notes 2 et 3. Distinction entre avancée asymptotique et coût d’attaque aux paramètres actuels ; recommandations de poursuivre la transition, diversifier les fondements et préparer le remplacement des mécanismes. L’avis porte sur les travaux de réseaux remis au groupe et publiés séparément. Il ne valide pas les découvertes confidentielles mentionnées par le communiqué commun du 5 décembre. L’enquête ne reproduit pas elle-même les preuves mathématiques.</p></details>
</li>
<li id="source-S06">
<span class="source-meta">S06 · NIST · Publication : 2024-08-13 · Consulté le : 2026-12-09</span>
<a href="https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.203.pdf" target="_blank" rel="noopener noreferrer">FIPS 203, Module-Lattice-Based Key-Encapsulation Mechanism Standard</a>
<details><summary>Passages et périmètre</summary><p>Description générale, figure 1 page imprimée 12 ; tableau 3 page imprimée 39, page PDF 48. Définit ML-KEM et ses trois jeux de paramètres. Taille ML-KEM-768 : clé publique 1184 octets, clé privée 2400, ciphertext 1088, secret partagé 32. Standard algorithmique ; les tailles excluent les enveloppes réseau. Le niveau de sécurité ne se lit pas dans le seul nombre d’octets. La page de publication signale une future correction ; aucune taille différente observée dans le tableau lu.</p></details>
</li>
<li id="source-S07">
<span class="source-meta">S07 · NIST · Publication : 2024-08-13 · Consulté le : 2026-12-09</span>
<a href="https://nvlpubs.nist.gov/nistpubs/fips/NIST.FIPS.204.pdf" target="_blank" rel="noopener noreferrer">FIPS 204, Module-Lattice-Based Digital Signature Standard</a>
<details><summary>Passages et périmètre</summary><p>Définition générale ; tableau 2 page imprimée 16, page PDF 26. Définit ML-DSA et les tailles de clés/signatures. ML-DSA-44 : clé publique 1312 octets, signature 2420 ; -65 : 1952/3309 ; -87 : 2592/4627. Objets bruts ; un certificat ajoute d’autres éléments. Les jeux de paramètres visent des niveaux différents. La page de publication annonce des corrections mineures futures.</p></details>
</li>
<li id="source-S08">
<span class="source-meta">S08 · NIST · Publication : 2024-08-13 · Consulté le : 2026-12-09</span>
<a href="https://csrc.nist.gov/pubs/fips/205/final" target="_blank" rel="noopener noreferrer">FIPS 205, Stateless Hash-Based Digital Signature Standard</a>
<details><summary>Passages et périmètre</summary><p>Résumé officiel et historique de publication. SLH-DSA est un standard de signature sans état fondé sur le hachage ; final depuis le 13 août 2024. Page de présentation lue ; aucun résultat de performance ni tableau de tailles de SLH-DSA utilisé dans ce dossier.</p></details>
</li>
<li id="source-S09">
<span class="source-meta">S09 · IETF / RFC Editor · Publication : 2026-07 · Consulté le : 2026-12-09</span>
<a href="https://www.rfc-editor.org/rfc/rfc9846.html" target="_blank" rel="noopener noreferrer">RFC 9846, The Transport Layer Security (TLS) Protocol Version 1.3</a>
<details><summary>Passages et périmètre</summary><p>§1 ; §2 et figure 1 ; §4.2.1 ; §§4.5, 5 et 7. Spécification TLS 1.3 actuelle, remplaçant RFC 8446. Distingue handshake et record ; choix indépendants du groupe de clés, de la signature/certificat et de la protection du contenu dans le cas sans PSK. Le schéma pédagogique doit représenter des fonctions sans inventer leur ordre : le handshake complet échange les clés avant les messages d’authentification ; ceux-ci sont déjà chiffrés après ServerHello. Les reprises et PSK suivent des variantes.</p></details>
</li>
<li id="source-S10">
<span class="source-meta">S10 · IETF / RFC Editor · Publication : 2026-08 · Consulté le : 2026-12-09</span>
<a href="https://www.rfc-editor.org/rfc/rfc10024.html" target="_blank" rel="noopener noreferrer">RFC 10024, Post-Quantum Traditional (PQ/T) Hybrid Key Agreement Mechanisms for TLS 1.3</a>
<details><summary>Passages et périmètre</summary><p>§§3, 4.1, 4.2, 4.3 et 6. Spécifie X25519MLKEM768 : key_exchange client 1216 octets (1184+32), serveur 1120 (1088+32), secret combiné 64 (32+32). La composante ML-KEM précède X25519 dans les trois concaténations. Périmètre key_exchange, non ClientHello ou handshake entier. Les 64 octets sont du matériel secret combiné avant dérivation, non une clé AES de 64 octets. L’analyse repose sur la transcription TLS 1.3 et ne peut être extrapolée à tout protocole.</p></details>
</li>
<li id="source-S11">
<span class="source-meta">S11 · IRTF / RFC Editor · Publication : 2016-01 · Consulté le : 2026-12-09</span>
<a href="https://www.rfc-editor.org/rfc/rfc7748.html" target="_blank" rel="noopener noreferrer">RFC 7748, Elliptic Curves for Security</a>
<details><summary>Passages et périmètre</summary><p>§5 : encodage X25519 ; §6.1 : échange Diffie-Hellman. Les entrées et sorties X25519 sont des chaînes de 32 octets ; chaque partie envoie sa contribution publique et calcule un secret partagé. RFC de catégorie Informational. La longueur de sortie ne constitue pas un nombre équivalent de bits de résistance.</p></details>
</li>
<li id="source-S12">
<span class="source-meta">S12 · NIST · Publication : 2026-10-27 · Consulté le : 2026-12-09</span>
<a href="https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf" target="_blank" rel="noopener noreferrer">NIST IR 8547, Transition to Post-Quantum Cryptography Standards</a>
<details><summary>Passages et périmètre</summary><p>§2.2 pp.5–7 : composants ; §3 pp.8–12 : usages, temporalité, hybride ; §4 pp.13–20 : calendrier. Rapport final décrivant les dépendances de migration, la différence entre confidentialité et authentification, les limites de l’hybridation et les horizons de dépréciation après 2030 et d’interdiction sous standards NIST après 2035. Échéances de standards et de périmètres fédéraux, non prévisions du quantique. Les textes EO/OMB cités ne sont pas analysés séparément ici. Le rapport cite des délais plus précoces pour les systèmes fédéraux sensibles.</p></details>
</li>
<li id="source-S13">
<span class="source-meta">S13 · ANSSI · Publication : 2026-01-19 · Consulté le : 2026-12-09</span>
<a href="https://messervices.cyber.gouv.fr/documents-guides/ANSSI-views-on-crypto-agility.pdf" target="_blank" rel="noopener noreferrer">ANSSI’s views on crypto-agility</a>
<details><summary>Passages et périmètre</summary><p>Pages PDF 2–6 ; définition, contextes statiques/mis à jour, recommandations 2–6. Définit la capacité à remplacer les composants en préservant la fonctionnalité et minimisant l’interruption. Explique les contraintes de ROM, formats, tailles, signatures, mises à jour et risques de rétrogradation. La date provient de la page de publication, le PDF ne porte pas de date précise visible. Recommandations d’architecture, pas mesure de coût ni preuve qu’un produit particulier est agile.</p></details>
</li>
<li id="source-S14">
<span class="source-meta">S14 · Google / Chrome Security Team · Publication : 2026-12-03 · Consulté le : 2026-12-09</span>
<a href="https://blog.google/security/keeping-https-connections-safe-in-chrome/" target="_blank" rel="noopener noreferrer">Keeping HTTPS Connections Safe in Chrome</a>
<details><summary>Passages et périmètre</summary><p>Paragraphes sur les clés d’autorités de certification, les chaînes et le changement prévu le 15 mars 2027. Chrome prévoit de retirer sa confiance aux clés d’autorités de certification ECDSA P-256 à partir du 15 mars 2027. Une chaîne concernée devra être remplacée ; Google prévoit un avertissement pleine page. Le texte encourage séparément la migration des clés de serveurs. Plan futur au 9 décembre 2026. La portée du changement concerne les clés d’autorités de la chaîne, distinctes de la seule clé du serveur. L’annonce ne fournit pas de preuve publique d’une cassure générale de la famille ECDSA.</p></details>
</li>
<li id="source-S15">
<span class="source-meta">S15 · Google Online Security Blog · Publication : 2024-09-13 · Consulté le : 2026-12-09</span>
<a href="https://security.googleblog.com/2024/09/a-new-path-for-kyber-on-web.html" target="_blank" rel="noopener noreferrer">A new path for Kyber on the web</a>
<details><summary>Passages et périmètre</summary><p>Article principal et liste des changements annoncés pour Chrome 131. Le passage de la version expérimentale de Kyber à ML-KEM standardisé implique une incompatibilité et de nouveaux identifiants. Google décrit une période où les serveurs peuvent accepter les deux versions. Exemple historique publié en septembre 2024. Le taux d’activation dans Chrome Desktop mentionné par la source ne mesure pas la part de toutes les connexions négociant effectivement une protection postquantique.</p></details>
</li>
<li id="source-S16">
<span class="source-meta">S16 · Cloudflare · Publication : 2026-12-03 · Consulté le : 2026-12-09</span>
<a href="https://blog.cloudflare.com/project-quantum-leap/" target="_blank" rel="noopener noreferrer">Project Quantum Leap: Cloudflare will be fully post-quantum in 2027</a>
<details><summary>Passages et périmètre</summary><p>Passages sur les connexions issues des navigateurs, les certificats classiques et les jalons de migration. Cloudflare déclare 73 % de connexions issues des navigateurs vers son réseau utilisant la protection postquantique pour l’établissement du secret, avec des certificats encore classiques. Son objectif de migration complète passe de 2029 à 2027. Indicateur déclaré par le fournisseur, sans fenêtre exacte ni effectif publié. Il ne couvre ni tout Internet ni nécessairement tout le trajet vers l’origine. Les jalons de 2027 restent des engagements futurs.</p></details>
</li>
<li id="source-S17">
<span class="source-meta">S17 · PCI Security Standards Council · Publication : 2026-12-08 · Consulté le : 2026-12-09</span>
<a href="https://blog.pcisecuritystandards.org/pci-ssc-issues-statement-on-acceptable-cryptography" target="_blank" rel="noopener noreferrer">PCI SSC Issues Statement on Acceptable Cryptography</a>
<details><summary>Passages et périmètre</summary><p>Sections PCI DSS and Cryptographic Threats, Recommendations, et position finale. Le PCI SSC maintient ses minima et algorithmes acceptables tout en renforçant l’urgence de préparer les migrations. Il souligne les formats, canaux sécurisés, signatures de logiciels, distribution et rotation des clés. Position sectorielle publiée le 8 décembre 2026. Elle ne certifie pas tous les déploiements de paiement et ne crée pas une échéance légale générale. Le guide technique associé n’a pas été analysé séparément.</p></details>
</li>
<li id="source-S18">
<span class="source-meta">S18 · Cloudflare · Publication : 2026-09-08 · Consulté le : 2026-12-09</span>
<a href="https://blog.cloudflare.com/automatic-key-exchange-for-origins/" target="_blank" rel="noopener noreferrer">Automatic Key Exchange: faster, post-quantum secure origin handshakes for 45 billion daily connections (and counting)</a>
<details><summary>Passages et périmètre</summary><p>Sections consacrées au handshake TLS 1.3, au choix initial et aux résultats de déploiement. Un reverse proxy termine une connexion visiteur et en établit une autre vers l’origine. Une HelloRetryRequest ajoute un aller-retour ; un meilleur choix initial du partage de clé peut l’éviter. Les chiffres de performance de la source concernent une cohorte d’origines scannées. Le dossier reprend le mécanisme de négociation, sans convertir les tailles de champs en latence universelle ni reprendre la mesure de performance comme un résultat indépendant.</p></details>
</li>
<li id="source-S19">
<span class="source-meta">S19 · Apple Platform Security · Publication : 2026-01-28 · Consulté le : 2026-12-09</span>
<a href="https://support.apple.com/en-gb/guide/security/secc7c82e533/web" target="_blank" rel="noopener noreferrer">Quantum-secure cryptography in Apple operating systems</a>
<details><summary>Passages et périmètre</summary><p>Approche Apple, prise en charge TLS/HTTPS, API et note finale sur la compatibilité serveur. Apple décrit la prise en charge de mécanismes hybrides dans ses systèmes et rappelle qu’une connexion postquantique exige aussi un serveur compatible. Le support de la plateforme n’établit pas le taux d’utilisation par chaque application ou connexion. Guide daté de janvier 2026, utilisé pour la condition d’interopérabilité, sans mesure de couverture en décembre.</p></details>
</li>
<li id="source-S20">
<span class="source-meta">S20 · Signal · Publication : 2025-10-02 · Consulté le : 2026-12-09</span>
<a href="https://signal.org/blog/spqr/" target="_blank" rel="noopener noreferrer">Signal Protocol and Post-Quantum Ratchets</a>
<details><summary>Passages et périmètre</summary><p>Sections Mixing Things Up et Heterogeneous Rollout. Signal décrit un déploiement compatible avec des interlocuteurs mis à jour à des moments différents, une négociation authentifiée et un choix conservé pour la session. Le billet d’octobre 2025 explique une conception de migration ; il ne fournit pas un taux de couverture vérifié au 9 décembre 2026. Les propriétés dépendent des hypothèses et de la bonne implémentation.</p></details>
</li>
<li id="source-S21">
<span class="source-meta">S21 · NIST · Publication : 2026-12-03 · Consulté le : 2026-12-09</span>
<a href="https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security" target="_blank" rel="noopener noreferrer">NIST Statement on Implications of Recent Research on Cryptographic Security</a>
<details><summary>Passages et périmètre</summary><p>Le NIST maintient sa confiance dans ses standards postquantiques et annonce la révision de son calendrier de transition. Communiqué antérieur à la déclaration conjointe des laboratoires du 5 décembre. Aucune nouvelle date de retrait annoncée.</p></details>
</li>
<li id="source-S22">
<span class="source-meta">S22 · Mozilla · Publication : 2026-12-03 · Consulté le : 2026-12-09</span>
<a href="https://blog.mozilla.org/en/mozilla/post-quantum-transition/" target="_blank" rel="noopener noreferrer">Accelerating our post-quantum transition</a>
<details><summary>Passages et périmètre</summary><p>Mozilla indique que 52 % des négociations TLS initiées par Firefox profitent de la protection postquantique. Certains serveurs ne prennent pas encore en charge les mécanismes correspondants. Mesure de Mozilla sur son navigateur. Périmètre distinct de celui de Cloudflare.</p></details>
</li>
<li id="source-S23">
<span class="source-meta">S23 · Google Trust Services · Publication : 2026-12-07 · Consulté le : 2026-12-09</span>
<a href="https://developers.google.com/public-key-infrastructure/updates/december2026-ecdsa-certificate-lifetime" target="_blank" rel="noopener noreferrer">December 2026 ECDSA Certificate Lifetime Change</a>
<details><summary>Passages et périmètre</summary><p>Réduction annoncée de 90 à 60 jours de la durée maximale et par défaut des certificats ECDSA émis par les autorités intermédiaires P-256 de Google Trust Services. Mesure de préparation circonscrite à ces chaînes. Aucun passage à des certificats postquantiques à cette date.</p></details>
</li>
</ol>
