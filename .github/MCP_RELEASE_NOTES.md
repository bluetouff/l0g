# Serveur MCP l0g.fr 1.25.0

## Recherche et lecture bilingues

La recherche couvre désormais les publications, les dossiers, les atlas,
les séries, les outils et les éditions hebdomadaires. Les pages complémentaires
sont indexées par leurs titres, descriptions et intertitres.

Passez l’URL d’un résultat à `get_document` pour lire le texte par pages,
retrouver sa traduction et suivre les liens vers d’autres contenus.
Pour vérifier une affirmation, utilisez son identifiant avec `get_evidence`.
Les suggestions de lecture sont présentées séparément des preuves.

## Historiques et performances

Les recherches répétées bénéficient d’un cache borné. Les ressources
`l0g://black-box` et `l0g://signals/history` présentent respectivement les
30 derniers relevés et les 500 dernières observations au maximum. En cas de
troncature, `fullUrl` renvoie vers l’historique complet. Sur la surface
complète, `get_black_box` conserve l’accès aux relevés par date.

## Accès

Le serveur en lecture seule utilise le transport Streamable HTTP.
Le point d’accès recommandé est `https://l0g.fr/api/mcp/compact`.
Le nom du serveur dans le registre MCP est `io.github.bluetouff/l0g`.

[Documentation du serveur MCP](https://l0g.fr/mcp/)

## Licence

- Le code du serveur, les tests et les scripts de déploiement sont sous licence MIT.
- Les textes, données et publications de l0g.fr sont sous licence CC BY 4.0 avec attribution.
- Les titulaires des droits sur les éléments tiers conservent leurs droits.

## Vérification de l’archive

L’archive Linux/Node pour l0g.fr contient la licence MIT, les notices, la
politique de sécurité, le README, le fichier de verrouillage des dépendances,
les dépendances d’exécution et un inventaire CycloneDX.

Télécharger l’archive, son fichier `.sha256` et son attestation
`.sigstore.jsonl`, puis vérifier la somme et la provenance GitHub/Sigstore
avec `sha256sum -c` et `gh attestation verify` avant exécution.
