# Serveur MCP l0g.fr 1.24.12

## Indicateurs en différé officiel

Quand la publication d’une composante prend du retard, le serveur distingue
le dernier score publié de la valeur utilisable comme donnée courante.
Pour l’indicateur énergie, le résumé donne les dates du Brent et du WTI
lorsqu’elles sont disponibles. La date de la composante la plus récente
peut correspondre à un autre marché.

Dans `get_risk_state` en mode `current` et dans `get_risk_indices`,
`availabilityReasons` précise les motifs d’indisponibilité. La mention
`official-delayed` signale un différé de publication. Les incidents de
collecte, les données périmées et les lacunes de couverture sont signalés
séparément. Le champ `missing` ne signale plus une date d’observation
manquante au seul motif que la valeur courante est indisponible.

Le dernier score reste consultable dans `lastKnownValue`. Les champs
`lastKnownObservedAt` et `lastKnownPublishedAt` donnent les dates d’observation
et de publication lorsqu’elles sont connues. Le détail des composantes
figure dans `componentDates`. En différé officiel, `value` reste à `null`
et `backtestUsable` à `false`.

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
