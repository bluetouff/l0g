# Agrégateur de signaux de risque

Ce répertoire est la source de vérité du service serveur qui alimente
`/risk.json`, `/api/v1/risk.json`, `/api/v1/history.ndjson` et le flux Atom.
Il remplace les copies historiques installées manuellement dans
`/usr/local/bin`.

## Contrat best effort

Pour le yen, un retard identifié d'une seule source (BCE, CFTC ou FRED)
ou une interruption temporaire de lecture de YCT peut laisser visible le dernier
score nominal. `validUntil` reste fixé à douze heures après `sourceCheckedAt`,
jamais après la dernière tentative de l'agrégateur. L'affichage indique
« En attente » et la publication originale. Les API restent en repli dégradé,
le contrôle de production signale l'incident et le point est exclu des
comparaisons et des backtests. Une anomalie d'intégrité, une décision BoJ
non confirmée ou une échéance dépassée suspend cet affichage.

Debt Risk Radar méthode `2.0` publie `methodologyId`, `methodologyVersion`,
`validUntil` et la révision `source_sha` du snapshot. L'agrégateur refuse une
couverture inférieure à 31/31 ou une publication expirée. Une tolérance de
60 secondes permet une publication pendant la requête, sans prolonger l'expiration.
La politique de fraîcheur 3 conserve la distinction des publications trimestrielles FRED
différées mais confirmées : `qualityStatus=official-delayed`, avertissement
explicite et `freshnessPolicyVersion=3`. Cela ne constitue pas un repli de
l'agrégateur et ne dispense jamais du contrôle de `validUntil` ou de couverture.
La home conserve le score et affiche « publication trimestrielle différée ».
Un producteur en `quality.status=cached` reste utilisable uniquement avec couverture
31/31 et `valid_until` futur. L'agrégat porte `cacheUsed=true`, `qualityStatus=degraded`
et `fallbackLayer=producer` ; la home affiche « cache source validé » sans redater
les observations. Ce cas ne doit pas être confondu avec le repli de l'agrégateur,
qui conserve un ancien snapshot après échec et reste indisponible. La home relit
les snapshots statiques toutes les 15 minutes tant qu'elle est visible et retire
un score dette arrivé à expiration, même sans nouvelle réponse du serveur.
Le contrôle horaire existant `risk-producers.yml` reprend les échéances
`quality.expiring_signals` dans ses avertissements GitHub, jusqu'à 14 jours avant
la limite d'âge. Une échéance dépassée ou un retard masqué devient une erreur.
La politique 3 ajoute `quality.cache_expiring_signals` : renouvellement requis
sous 24 heures avant la rupture d'un cache réutilisé, sans prolonger sa validité.
Ces avertissements ne garantissent pas une notification personnelle : leur
lecture dépend du suivi du workflow.
Le journal append-only conserve la méthode dette (schéma 5) ; les archives
existantes ne sont pas réécrites et les variations ne franchissent pas une rupture
de méthode. Les empreintes du manifeste de déploiement sont les cibles à vérifier
à l'activation, pas une preuve à elles seules de l'état actuellement servi.

`generated` et `updated` datent l'assemblage. Ils ne prouvent pas la fraîcheur
de chaque producteur. Chaque entrée d'`indices` publie séparément :

- `sourceStatus` : `ok` ou `fallback` ; une source totalement absente figure
  dans `summary.missing` ;
- `sourceUpdatedAt`, `sourceCheckedAt`, `retrievedAt`, `lastAttemptAt`,
  `lastSuccessAt` ; `sourceUpdatedAt` date la publication des données tandis
  que `sourceCheckedAt` date le dernier contrôle réussi du producteur ;
- `observedAt`, `observedAtMethod`, `observationWindow` et `componentDates` ;
  pour un composite, `observedAt` est le composant économique le plus récent,
  jamais la date de génération du producteur ;
- `staleAfter`, `ageSeconds`, `timelinessStatus` ;
- `qualityStatus`, `fallbackUsed`, `fallbackLayer`, `fallbackReason` et
  `warnings`.
- `producerRepository`, `producerRevision` et `producerRevisionStatus` ; le
  bloc racine `software` publie de même la révision et le SHA-256 du code
  d'agrégation réellement exécuté.

Tous les horodatages de producteurs doivent inclure un fuseau ISO 8601
explicite, de préférence UTC avec le suffixe `Z`. Une date locale naïve est
rejetée afin qu'un changement de fuseau ou d'heure d'été ne puisse pas créer
un snapshot artificiellement futur.

Les scores décimaux sont ramenés à l'entier avec l'arrondi Python vers l'entier
pair en cas de demi-unité. Les contrôles JavaScript doivent reproduire ce même
contrat, notamment `46.5 → 46` et `47.5 → 48`.

Une panne conserve la dernière valeur connue si elle existe. Sa provenance et
son dernier succès sont préservés, tandis que la nouvelle tentative est datée
et le statut global passe à `degraded`. Aucune panne ne peut donc être masquée
par l'horodatage d'assemblage.

Le pétrole est alimenté par le spot quotidien officiel EIA. Un composant
déclaré `official-delayed` conserve ce retard dans l'agrégat. Une série périmée,
absente ou réutilisée après une erreur de collecte impose en revanche
`qualityStatus=degraded`, avec la cause en tête des avertissements. Un retard
EIA ne masque donc pas une panne d'un autre composant.

Le contrôle public exige une collecte Brent/WTI `official-unfiltered-v1` et
vérifie aussi la dernière date commune du spread Brent-WTI. Les dates invalides,
futures ou âgées de plus de dix jours font échouer le contrôle. Après une mise
à jour du producteur, renouveler les caches EIA depuis la source, actualiser le
manifeste de révisions et d'empreintes, puis activer l'agrégateur avant la
vérification publique. Les dates et révisions des anciennes archives restent
inchangées.

## Import du journal opérationnel

Le journal public est append-only. Le build le valide ligne par ligne en flux
et conserve uniquement son dernier snapshot réel par jour UTC dans le cache
local, comme l'échantillonnage déjà appliqué à l'historique canonique. Toutes
les colonnes et la provenance du point sélectionné sont conservées ; le
journal serveur complet n'est ni réécrit ni tronqué. `rows` compte les lignes
sources validées et `sampledRows` les lignes quotidiennes du cache.

Les limites de ressources sont explicites : 64 Kio par ligne, 128 Mio par
téléchargement et 36 600 jours distincts. Le dépassement ou une réponse
invalide bloque le build, même si un ancien cache est conservé. Les erreurs
réseau transitoires disposent de trois tentatives bornées à 60 secondes.
Un succès HTTP du dashboard ne prouve pas le renouvellement des snapshots :
contrôler aussi `sourceUpdatedAt` et `timelinessStatus` de chaque producteur.

## Journal des déclarations 13F

Le collecteur existant lit aussi `https://13flow.eu/api/events/filings` et ajoute
`filingEvents` à `/confluence.json` ainsi qu'au bloc Confluence de l'API risque.
Cette collecte est indépendante du score Confluence et des cinq indices.
Aucun nouveau service, secret, appel direct à EDGAR ou dépendance n'est requis.

Chaque événement conserve `recorded_at` (observation du producteur),
`firstSeenAt` (première réception conservée dans ce miroir l0g), la date de publication SEC au jour,
le trimestre, les états avant/après et les liens SEC contrôlés. Les états
initiaux sont des baselines datées de l'installation, jamais un historique
reconstruit. Les totaux restent en USD ; une chaîne incomplète n'a pas de total
reconstitué exploitable. Ce journal de résumés n'est pas une archive complète
position par position pour backtester.

Le miroir conserve les 100 dernières observations ; la page en affiche 12.
Le curseur reprend au prochain passage, avec au maximum trois pages de
100 observations par exécution. `status` vaut `ok`, `catching_up` ou
`unavailable`. Un échec conserve les observations, le curseur et la date du
dernier succès. Un changement de flux ou un recul de sa séquence après
restauration déclenche une nouvelle lecture depuis zéro et date
`historyResetAt` ; la fenêtre du miroir est alors remplacée explicitement. Les événements encore
connus gardent leur première date de réception ; les événements sortis de la
fenêtre ne disposent plus de cette preuve locale.

Ordre de mise en service : déployer le producteur 13FLOW, initialiser son
journal via son compte d'écriture (`--record-filing-events`, sans réseau), puis
installer l'agrégateur avec la procédure existante et publier la page l0g.
Un ordre différent affiche un journal indisponible sans retirer les scores
Confluence. Conserver le fichier opérationnel `confluence.json` entre releases
pour préserver le curseur et les dates de première réception. Vérifier une
seconde collecte : aucun doublon et aucune modification de `firstSeenAt`.

## Test

```sh
python3 -m unittest ops/risk-aggregator/test_risk_aggregator.py
```

## Correspondance entre GitHub et le serveur

Le manifeste de déploiement conservé sur le serveur relie chaque producteur à une révision Git complète
et aux SHA-256 des fichiers réellement exécutés. Cette déclaration n'est pas
prise sur confiance : `verify-producer-deployment.py` relit les fichiers sous
`/opt` et bloque l'installation au premier écart. Une mise à jour de producteur
doit donc modifier ensemble sa révision et les empreintes de ses points d'entrée
et dépendances locales.

Avant tout arrêt de service ou remplacement de fichiers, l’activateur Euro
contrôle `--published-risk $L0G_RISK_DATA_DIR/risk.json` avec les révisions cibles
des autres producteurs et la release Euro encore active. Il exige les cinq révisions publiées et leur
statut `reported`, ainsi que la révision du snapshot Euro. Un changement limité
au design peut modifier la révision annoncée sans modifier les empreintes des
producteurs ; cet écart bloque aussi la génération de `--env-file`.

Le journal opérationnel de schéma 4 archive aussi, pour chaque signal, la date
économique amont, le dépôt,
la révision déclarée, la révision publiée par le producteur quand elle existe et
son statut de déclaration. Pour Euro, l’agrégateur refuse désormais un
`source_sha` absent ou différent du manifeste : un déploiement indépendant ne
peut plus être présenté sous l’ancienne provenance. La surface canonique n'attribue une
version de méthode que si ces champs correspondent exactement à ce manifeste ;
les anciennes lignes restent explicitement non versionnées.

## Installation serveur

Le profil local fournit `L0G_RISK_DATA_DIR`, `L0G_US_PYTHON` et
`L0G_US_PARQUET` et `L0G_RISK_ENV_FILE`. Le manifeste des révisions et empreintes des producteurs
reste sur le serveur. Le fichier public `producer-revisions.json` conserve
les dépôts et révisions utilisés pour vérifier la provenance des observations.
Fournir le chemin du manifeste local par `L0G_RISK_PRODUCER_MANIFEST`
pour une première installation. Une mise à jour réutilise le manifeste de
la release vérifiée qui tourne déjà. Transmettre ces variables au processus
privilégié selon la procédure d’administration locale.

Le script d'installation effectue une migration atomique et réversible :

1. il vérifie les cinq producteurs avant d'annoncer leurs révisions ;
2. il crée une release immuable dans `/usr/local/lib/l0g-risk-<revision>`, avec
   un fichier `revisions.env` contenant uniquement les révisions publiques ;
3. il remplace le lien `/usr/local/lib/l0g-risk` atomiquement ;
4. il sauvegarde puis retire l'ancien `override.conf`, réinitialise `ExecStart`
   et `ExecStartPost`, puis refuse toute configuration effective qui référence
   encore les scripts de `/usr/local/bin` ;
5. il sauvegarde unités, drop-ins et données, puis restaure l'ensemble si
   systemd ou le contrat de sortie échoue.

Le drop-in versionné lit `revisions.env` après le fichier d’environnement local : systemd
donne priorité aux fichiers `EnvironmentFile` sur les directives `Environment`,
puis au dernier fichier pour une variable identique. Les paramètres privés du
fichier historique restent chargés. La validation contrôle toujours la révision
et l’empreinte réellement publiées, pas seulement la configuration systemd.
Après un rollback Euro, l’agrégateur est recalculé avec le snapshot restauré.

Depuis un checkout propre correspondant au code à activer :

```sh
git status --short
revision=$(git rev-parse HEAD)
sudo ops/risk-aggregator/verify-producer-deployment.py \
  "$L0G_RISK_PRODUCER_MANIFEST"
sudo --preserve-env=L0G_RISK_DATA_DIR,L0G_US_PYTHON,L0G_US_PARQUET,L0G_RISK_ENV_FILE,L0G_RISK_PRODUCER_MANIFEST \
  ops/risk-aggregator/install-server.sh "$revision"
```

Sur Zen, lorsqu'énergie et dette sont préparés dans des répertoires de staging,
la migration coordonnée tient en une commande. Elle vérifie leurs SHA-256,
sauvegarde les fichiers actifs, relance chaque producteur, valide son JSON, puis
appelle l'installateur de l'agrégateur :

```sh
sudo --preserve-env=L0G_RISK_DATA_DIR,L0G_US_PYTHON,L0G_US_PARQUET,L0G_RISK_ENV_FILE,L0G_RISK_PRODUCER_MANIFEST \
  ops/risk-aggregator/activate-zen.sh "$revision" \
  /chemin/stage/energie/builder.py \
  /chemin/stage/debt-risk-radar
```

Le producteur Euro dispose d'un activateur coordonné. Une mise à jour partielle
de `build_snapshot.py` est interdite : l’activateur atteste ensemble le
générateur, le catalogue, le moteur de données, le contrat, le validateur, les
dépendances déclarées et `refresh.sh`. Il sauvegarde le code et les snapshots
actifs, écrit le SHA producteur déclaré dans `DEPLOYED_SHA` et dans l'attestation
root `L0G_ATTESTED_SHA`, exige un snapshot
UTC de qualité nominale portant ce même SHA, puis active l'agrégateur :

```sh
sudo --preserve-env=L0G_RISK_DATA_DIR,L0G_US_PYTHON,L0G_US_PARQUET,L0G_RISK_ENV_FILE,L0G_RISK_PRODUCER_MANIFEST \
  ops/risk-aggregator/activate-euromacro-zen.sh "$revision" \
  /chemin/stage/euromacro-release
```

Le contrôle préliminaire échoue volontairement si un producteur n'a pas encore
été mis à la révision inscrite dans le manifeste. Il faut alors déployer ce
producteur depuis son propre dépôt, le relancer et recommencer la vérification.

Vérifications obligatoires après activation :

```sh
systemctl status l0g-risk.service --no-pager
journalctl -u l0g-risk.service -n 50 --no-pager
systemctl cat l0g-risk.service --no-pager
curl -fsS https://l0g.fr/risk.json | jq '{generated,status,summary,indices}'
curl -fsS https://l0g.fr/api/v1/history.ndjson | tail -n 1 | jq .
```

Le workflow `risk producers` sépare les deux phases : les tests de contrat
tournent à chaque push concerné ; le sondage public complet tourne chaque heure
et peut aussi être déclenché manuellement après une activation. Ce sondage
post-déploiement doit être vert avant de clore la livraison.

Le déploiement ne doit être déclaré réussi que si les cinq signaux sont
présents, les dates sont distinctes et un test de panne contrôlé publie bien
`sourceStatus=fallback` sans modifier `lastSuccessAt`.

`producerRevisionStatus=reported` ne doit être configuré qu'après comparaison
du code réellement activé avec la révision Git correspondante. Une simple
branche distante ou un build vert ne suffit pas.
