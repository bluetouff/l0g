# Serveur MCP l0g.fr 1.24.15

## Mise à jour de sécurité

Le serveur MCP embarque Hono 4.13.28. Cette mise à jour inclut le correctif
de l’[avis de sécurité GHSA-fchq-xxfc-3c5m](https://github.com/advisories/GHSA-fchq-xxfc-3c5m).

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
