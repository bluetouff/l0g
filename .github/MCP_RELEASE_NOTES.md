# Serveur MCP l0g.fr 1.24.13

## Actualisation des indicateurs de risque

Les vues courantes suivent désormais chaque mise à jour de l’agrégateur,
y compris entre deux publications du site. Dans `get_risk_state`, `asOf`
date le relevé et `generated` la génération du fichier de l’API. Les dates
des observations économiques restent propres à chaque indicateur.

Si le relevé a atteint 30 minutes ou si le fichier est illisible, la vue
courante signale son indisponibilité. Les observations historiques
restent consultables avec leurs propres dates.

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
