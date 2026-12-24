# Transport de la release statique par GitHub Releases

GitHub Releases distribue le paquet, sa somme SHA-256, le manifeste complet
`site-manifest.json.gz` et le bundle Sigstore. La branche `built` transmet les
métadonnées nécessaires au lecteur. Le publisher journalise le volume du paquet.

## Séquence et sécurité

Le job de publication reste conditionné au build complet et à la suite SVG. Il
revérifie la release transférée, atteste l'archive et les manifestes, puis publie
les assets sous `static-<SHA complet>-<run>-<tentative du build>`.

Une reprise ne remplace jamais un asset existant. Les empreintes des assets déjà
présents doivent correspondre ; un bundle existant est retéléchargé et vérifié
avec le workflow, la ref, le SHA et le refus des runners auto-hébergés. Une erreur
réseau ou un refus d'accès ne sont pas assimilés à une release absente. Les drafts
interrompus sont repris par leur tag en utilisant la résolution officielle de `gh`.

Les releases statiques sont des préreleases, jamais marquées `Latest`. Elles
n'interfèrent pas avec le poller des versions MCP. Le statut prérelease sert à
séparer les canaux de distribution ; les contrôles de production restent complets.

Le serveur n'accepte aucune URL dans le manifeste Git. Il construit une URL HTTPS
GitHub canonique depuis les coordonnées contrôlées, télécharge avec bornes de
durée et de taille, vérifie SHA-256 et Sigstore avant même de lister l'archive,
puis applique les protections d'extraction et le contrôle des coordonnées internes.
Les références distantes sont relues avant la bascule atomique. Un échec conserve
le site actif en place si la reconstruction ou la vérification échoue.

## Mise en service du différentiel

1. Publier le workflow en mode complet. Tant que la variable de dépôt GitHub
   Actions `L0G_STATIC_DELTA_ENABLED` est absente ou vaut `0`, chaque
   publication crée un point de reprise complet compatible avec le lecteur précédent.
2. Installer le lecteur et son module Python 3.9 ou ultérieur. Lors d’une mise à
   niveau, comparer au préalable le lecteur installé à la version du dépôt et
   conserver les adaptations locales. Vérifier les empreintes installées et le timer.
3. Régler `L0G_STATIC_DELTA_ENABLED` à `1`. À la publication suivante, vérifier
   le mode annoncé par le build, le volume des assets et le commit effectivement
   servi. Remettre la variable à `0` permet au prochain build de créer un point
   de reprise complet.

Le build vérifie l’attestation de l’inventaire de référence avant de l’utiliser.
Il crée un nouveau point de reprise après sept jours, si plus de la moitié des
octets ont changé ou si la référence est indisponible. Le serveur lit chaque
fichier réutilisé dans la version active et contrôle son empreinte en le copiant.
S’il manque des données, il les récupère dans l’archive complète attestée.
Les fichiers absents du nouvel inventaire disparaissent à la bascule.

## Validation

`npm run test:ci-policy` teste notamment la fermeture des dépendances du checkout
minimal du publisher. `npm run test:deploy` couvre les transports historiques et le différentiel, la
préservation de la release courante et les refus de téléchargement absent, vide,
trop grand, altéré ou ambigu, de marqueur malformé et de signature incorrecte.
Les tests du publisher couvrent publication, reprise de draft, idempotence,
coordonnées étrangères, erreurs réseau et refus d'accès, digests et attestations.

Les assets et leurs tags ne sont pas purgés par cette migration. La rétention des
répertoires activés sur le serveur et le rollback existant sont conservés.
