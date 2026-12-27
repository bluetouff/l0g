# Actualisation des adjudications du Trésor américain

Les pages [FR](https://l0g.fr/outils/adjudications-tresor-us/) et [EN](https://l0g.fr/en/tools/us-treasury-auctions/) partent d’une archive embarquée. Dès que la réponse de même origine `/api/v1/treasury-auctions.json` est valide, les courbes, le tableau croisé, l’historique et ses exports se calent sur cette version. Le CSV de l’archive est disponible sans JavaScript. Le CSV vivant est servi à `/api/v1/treasury-auctions.csv`.

Le producteur lit les deux jeux TreasuryDirect, notes nominales à 2, 5, 7 et 10 ans et obligations nominales à 30 ans. Les résultats d’adjudication sont classés par maturité d’origine. Perspective 5.13.1 fonctionne dans le producteur Node. Le navigateur exploite les agrégats précalculés avec les composants Astro.

## Vérification locale

Depuis la racine du dépôt, avec Node LTS et npm.

```sh
npm --prefix scripts/treasury-perspective ci --ignore-scripts --no-audit --no-fund
npm --prefix scripts/treasury-perspective test
node --test scripts/treasury-auctions.test.mjs
treasury_state="$(mktemp -d)"
node scripts/treasury-perspective/refresh.mjs --state-dir "$treasury_state"
ls -l "$treasury_state/current/"
```

Le test réel requiert un accès HTTPS à `www.treasurydirect.gov`. En dehors du serveur Apache configuré pour le flux vivant, l’aperçu Astro indique que l’archive intégrée est utilisée.

Pour mettre à jour l’archive embarquée à partir de deux exports officiels.

```sh
node scripts/import-treasury-auctions.mjs notes.json obligations.json
npm --prefix scripts/treasury-perspective run generate
node --test scripts/treasury-auctions.test.mjs
```

## Activation accompagnant une publication autorisée

1. Préparer l’installation du producteur dans `/usr/local/lib/l0g-treasury` avec les chemins relatifs ci-dessous. Installer le paquet local à partir de son verrou avec `npm --prefix scripts/treasury-perspective ci --ignore-scripts --omit=dev --no-audit --no-fund`, dans une zone de préparation non privilégiée. Le répertoire final et ses dépendances sont en lecture seule pour le compte du producteur.
2. Créer le compte système `l0gtreasury` avec le groupe du même nom. Utiliser le Node LTS du serveur déjà référencé par les unités l0g. Installer les deux unités archivées dans `deploy/` sous `/etc/systemd/system/` et recharger les unités. Systemd crée `/var/lib/l0g-treasury` pour ce service.
3. Démarrer `l0g-treasury-auctions.service` seul. Vérifier son résultat et la présence de `current/treasury-auctions.json` et de `current/treasury-auctions.csv`. Le premier contrôle réussi précède l’exposition des alias.
4. Valider et charger la configuration Apache préparée par le chemin d’installation habituel. Exposer les deux alias, vérifier les réponses JSON et CSV, puis contrôler les pages FR et EN dans la release statique. Activer ensuite `l0g-treasury-auctions.timer`.

Fichiers à installer dans l’arborescence du producteur.

```text
scripts/import-treasury-auctions.mjs
scripts/treasury-perspective/{refresh.mjs,generate.mjs,package.json,package-lock.json,node_modules/}
src/lib/{treasury-auction-row.ts,treasury-tenors.mjs,treasury-pivot-config.mjs}
src/data/{treasury-auctions.json,treasury-pivots.json}
```

La collecte est programmée en semaine à 21 h 40 UTC, avec un décalage aléatoire de cinq minutes au maximum. Chaque exécution valide les deux réponses avant d’échanger le pointeur `current` vers un couple JSON et CSV complet. Une réponse partielle conserve l’archive vérifiée et affiche l’échec du contrôle sur la page. Les corrections de valeurs sont admises. Une disparition de lignes déjà publiées interrompt l’actualisation pour examen. Le verrou `.refresh.lock` empêche deux écritures simultanées. Après une interruption forcée, vérifier que le processus est arrêté avant de retirer un verrou orphelin.
