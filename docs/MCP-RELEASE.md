# Releases et déploiement du daemon MCP

## État courant

La version active, son SHA source et son statut d'attestation sont publiés par
la ressource MCP `l0g://mcp/server`. Le dépôt ne duplique pas ici cet état
volatile. La convergence entre le tag, la GitHub Release, le runtime public et
le Registry se contrôle avec :

```bash
VERSION="$(node -p "require('./mcp-server/package.json').version")"
SHA="$(git rev-list -n 1 "mcp-v${VERSION}")"
node scripts/verify-public-mcp-release.mjs --version "$VERSION" --sha "$SHA"
node scripts/verify-mcp-registry.mjs --version "$VERSION"
```

Le daemon MCP suit une chaîne distincte du déploiement statique du site. Le Registry reste un
canal de découverte en preview, principalement destiné aux agrégateurs downstream ; il n'est ni
la source du binaire de production ni une preuve que la version annoncée est vivante.

## Invariants

- Un tag stable a la forme `mcp-vX.Y.Z` et pointe sur un commit de `main`.
- `src/config/agent-contract.mjs` est la source unique de version ; `server.json`,
  `mcp-server/package.json` et son lockfile doivent rester alignés, tandis que le serveur
  et le placeholder Agent Bench importent directement cette source.
- Une version du Registry n'est jamais republiée : ses métadonnées sont immuables.
- La GitHub Release contient une archive déterministe, son SHA-256, le texte MIT, le README,
  les notices, la politique de sécurité, un SBOM CycloneDX et le bundle d'attestation
  GitHub/Sigstore.
- `zen` n'exécute ni `git pull` ni `npm ci`. Il télécharge les trois assets publics et refuse
  l'archive si l'empreinte, l'identité du workflow, le tag, le SHA source ou le manifeste interne
  ne convergent pas.
- Le Registry est mis à jour par OIDC uniquement après que
  `https://l0g.fr/api/mcp/compact` expose la version et le SHA attendus avec
  `releaseAttested: true`, puis que ses six outils et le contrat de
  `get_risk_state` sont validés. Les deux remotes sont déclarés au Registry :
  façade compacte en premier pour les intégrations normales, surface complète
  ensuite pour les workflows de recherche et la compatibilité.

Documentation officielle :

- [publication Registry via GitHub Actions et OIDC](https://modelcontextprotocol.io/registry/github-actions) ;
- [versioning immuable du Registry](https://modelcontextprotocol.io/registry/versioning) ;
- [rôle du Registry et statut preview](https://modelcontextprotocol.io/registry/about).

## Flux de publication

1. Le tag `mcp-vX.Y.Z` déclenche `.github/workflows/publish-mcp.yml`.
2. Le workflow refuse un tag hors de `main` ou des versions désalignées.
3. Il reconstruit l'Agent Surface, exécute le test client et l'Agent Bench, puis produit
   `l0g-mcp-X.Y.Z.tar.gz` avec ses dépendances runtime et son SBOM.
4. GitHub signe la provenance avec un certificat OIDC éphémère et publie les assets de release.
5. Le timer `l0g-mcp-deploy.timer` détecte la nouvelle release. Le script vérifie d'abord
   SHA-256 et Sigstore, contrôle l'archive, la démarre sur un port de smoke test, puis bascule
   `$L0G_MCP_BASE/current` atomiquement.
6. Si le service ou `/healthz` ne renvoie pas la bonne version et le bon SHA, le lien revient
   immédiatement sur la release précédente.
7. GitHub Actions observe la ressource publique `l0g://mcp/server`. Elle publie ensuite
   `server.json` dans le Registry avec `github-oidc`, sans secret permanent, puis vérifie la
   convergence du Registry.

## Préparer une release

Mettre à jour ensemble les quatre coordonnées de version, puis vérifier :

```bash
npm run mcp:release:check
npm run build
```

Après revue, commit et push de `main`, créer un tag annoté sur le commit déjà validé :

```bash
VERSION="$(node -p "require('./mcp-server/package.json').version")"
git tag -a "mcp-v${VERSION}" -m "l0g MCP ${VERSION}"
git push origin "mcp-v${VERSION}"
```

Le tag ne doit pas être déplacé. Une correction crée une nouvelle version SemVer.

## Configuration locale du service

Conserver le profil de déploiement sur le serveur. Il fournit `L0G_MCP_BASE`,
`L0G_DEPLOY_BASE` et `L0G_RISK_DATA_DIR`. Ce dernier doit désigner le même
répertoire de publications que les alias Apache de l’agrégateur.
Pour la migration vers 1.24.13, avant de publier le tag, mettre à jour
les deux unités et le script de déploiement depuis le commit vérifié.
Conserver leurs sauvegardes et les surcharges locales. Vérifier la lecture
de `api-risk.json` et `confluence.json` par le service sans élargir les droits.
Le contrôle du candidat refuse un agrégat absent ou expiré.
Comparer après activation le champ `snapshot` et le curseur du journal de
`get_risk_state` à ceux de `/api/v1/risk.json`, puis répéter après une collecte.

Générer les unités `l0g-mcp.service` et
`l0g-mcp-deploy.service` à partir des modèles de la version vérifiée depuis le checkout Git vérifié de la même version avec
`python3 deploy/render-local-config.py <modèle>`. Vérifier les unités rendues
avec `systemd-analyze verify` avant de les installer. Le timer ne déploie
que des releases attestées et le service écrit ses statistiques dans le
répertoire d’état créé par systemd.

Après activation, contrôler `systemctl status l0g-mcp.service` et la réponse
MCP publique. La procédure de publication habituelle conserve le retour
vers la release précédente si le contrôle de santé échoue.

## Budget mémoire du daemon

Le heap V8 est borné à 384 Mio, le seuil de pression systemd à 640 Mio et la
limite totale du processus à 768 Mio. Le corpus public du 9 novembre 2026 a
passé trois cycles des six outils compacts avec ce heap, dans un processus
isolé sur le serveur : pic résident de 500 376 Kio, sans swap. La limite
historique de 256 Mio provoquait un épuisement du heap sur `get_risk_state`.

L'unité versionnée porte ces limites. Pour un serveur déjà installé, le drop-in
`mcp-server/deploy/30-memory-budget.conf` permet de les appliquer sans remplacer
l'unité ni le chemin du runtime Node. Vérifier la mémoire disponible et l'absence
d'un `NODE_OPTIONS` personnalisé avant installation. Sauvegarder un éventuel
drop-in existant avant de le remplacer.

Depuis un checkout vérifié sur le serveur :

```bash
sudo install -D -o root -g root -m 0644 \
  mcp-server/deploy/30-memory-budget.conf \
  /etc/systemd/system/l0g-mcp.service.d/30-memory-budget.conf
sudo systemctl daemon-reload
sudo systemctl restart l0g-mcp.service
```

Contrôler ensuite les limites effectives avec `systemctl show l0g-mcp.service`,
puis exécuter `mcp-server/test-compact-client.mjs` avec `COMPACT_URL` pointant sur
la surface publique. Le contrôle doit inclure `get_risk_state` ; `/healthz` seul
ne prouve pas que la charge complète tient dans le budget mémoire.

Pour revenir à l'état précédent, restaurer le drop-in sauvegardé, ou supprimer
uniquement ce drop-in s'il était absent, puis recharger systemd et redémarrer le
daemon. Le runtime et les releases de rollback restent indépendants de ce réglage.
