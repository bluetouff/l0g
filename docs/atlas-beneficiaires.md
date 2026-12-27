# Atlas des bénéficiaires

Ce pilote fait partie de la collection Atlas de l0g. Les pages françaises et anglaises partagent le même composant, les mêmes calculs et les mêmes ancres. Les données sont figées au 27 décembre 2026. Aucune actualisation automatique, collecte navigateur ou transmission vers un autre service.

## Rejouer sur le poste de développement

Avec les dépendances du projet et Node compatible avec node:sqlite et la suppression des types, lancer à la racine du dépôt.

```sh
npm run atlas:register
npm run test:atlas
npm run check
npm run dev -- --host 127.0.0.1
```

Ouvrir les chemins suivants sur le port annoncé par Astro.

- `/atlas/beneficiaires/` et `/en/atlas/beneficiaries/`
- `/atlas/beneficiaires/#HQ003423F0021` pour la commande AWS
- `/atlas/beneficiaires/#sous-traitance` pour l’attribution encore ouverte
- `/atlas/jwcc.csv` pour les variations signées, sans sous-totaux

Le serveur de développement emploie les mécanismes de rechargement d’Astro. Pour tester la politique du site, préférer le rendu compilé avec l’en-tête du site principal et la balise CSP des layouts. Le contenu et les sources sont présents sans JavaScript. Le script externe active la sélection, la recherche locale, la vue liste et le curseur. L’interaction n’envoie ni le texte saisi ni la sélection à une API.

## Périmètre du registre

La source versionnée est un instantané de champs publics dans `src/data/beneficiary-atlas.json`. La fonction `project` est le point de contrôle commun au rendu, à l’export et au registre. L’empreinte porte sur les données JSON sérialisées dans l’ordre des clés. Elle bloque une modification silencieuse, sans attester l’authenticité de la collecte. Une nouvelle édition exige de contrôler les pièces, revoir les invariants et les tests, puis changer explicitement l’empreinte. Une pièce indisponible ou une page incomplète doit laisser la dernière édition intacte.

La commande `atlas:register` crée hors du répertoire publié `.cache/beneficiaries/register.sqlite`. Chaque édition complète comporte les pièces et leurs localisateurs, les entités, les instruments, les relations qualifiées et les montants entiers en centimes. Une transaction inscrit une édition ou rejoue sans dupliquer. Les dates d’action et d’observation sont distinctes. L’heure UTC de création du registre appartient au poste local. La date de première disponibilité publique des actes est inconnue. Les changements de libellé et les liens incertains demandent une revue humaine. Le pilote conserve les versions par édition complète. Il ne propose ni interface de validation, ni suivi automatique des corrections.

Pour examiner une édition, utiliser la valeur de `edition` du module TypeScript comme paramètre SQL. Restreindre chaque requête à cette édition. Plusieurs projections d’un même jour peuvent coexister. La base est reconstructible pour la version courante. Elle ne sert pas d’archive durable et ne contient aucune donnée Watch.

```sql
SELECT a.instrument, a.role, a.reason, e.url, e.locator
FROM assertion a JOIN evidence e
  ON e.edition = a.edition AND e.id = a.evidence
WHERE a.edition = :edition AND a.verdict = 'unresolved';

SELECT instrument, action_date, id, minor_units, currency
FROM amount_event
WHERE edition = :edition AND instrument = 'HQ003423F0021' AND kind = 'obligation'
ORDER BY action_date, id;
```

## France

Dans l’[avis BOAMP 24-138487](https://www.boamp.fr/telechargements/FILES/PDF/2024/12/24-138487.pdf), relire les prix page 2, les reconductions page 3, puis le marché 2024241198 et le lot LOT-0000 page 4. La valeur de 228 400 € HT comprend un forfait de 98 400 € HT et un maximum de 130 000 € HT sur bons pour toute la durée. Ne jamais multiplier ce montant par le nombre d’années possibles. Les 70 000 € déclarés en sous-traitance restent sans destinataire identifié. Rechercher un acte nominatif correspondant au lot, au montant et à la période avant de lever cette réserve.

Les [mentions du portail DataSud](https://www.datasud.fr/portal/mentions-legales/) documentent l’hébergeur et le développement de One Geo Suite. Les identifiants de rôle sont propres à chaque pièce. Un nom commun aux deux pièces ne suffit pas à produire un SIRET. Lier le montant à ATARAXIE est interdit en l’état des sources. L’avis prévoit deux reconductions possibles, à vérifier sur pièces.

## États-Unis

Les quatre numéros de contrat proviennent de [l’avis du 7 décembre 2022](https://www.war.gov/News/Contracts/Contract/Article/3239197/contracts-for-dec-7-2022/). Le [plafond commun](https://www.war.gov/News/Transcripts/Transcript/Article/2982986/dod-officials-hold-a-press-briefing-on-the-joint-warfighting-cloud-capability-p/) figure une seule fois dans le registre. La [déclaration du 22 mars 2024](https://www.war.gov/News/News-Stories/Article/Article/3716413/pentagon-technology-officials-focus-on-maintaining-us-edge/) couvre des commandes liées au programme au sens large. Elle exclut de présenter l’extrait direct comme exhaustif. La commande ne s’identifie jamais par le seul nom de l’entreprise.

Pour refaire la collecte depuis [USAspending](https://api.usaspending.gov/docs/endpoints/), employer les identifiants complets présents dans le fichier, sous https://api.usaspending.gov/api/v2/. Limiter la collecte aux quatre parents prévus. Conserver les décimales telles que transmises, sans conversion intermédiaire en flottants.

1. GET `awards/{id}/` pour le PIID, le nom observé et l’UEI du titulaire du cadre. La divergence Google Support Services LLC et Google Public Sector LLC est rattachée au contrat HQ003423D0017.
2. GET `idvs/amounts/{id}/` pour les champs `child_award_count` et `child_award_total_obligation`.
3. POST `idvs/awards/` avec `{"award_id":"<id>","type":"child_awards","limit":50,"page":1}`. La première requête du pilote utilisait une limite de 10. Vérifier `generated_unique_award_id`, `description`, `piid`, `obligated_amount` et l’absence de page suivante.
4. POST `transactions/` pour chaque enfant avec `{"award_id":"<id enfant>","limit":100,"page":1,"sort":"action_date","order":"asc"}`. Vérifier `id`, `action_date`, `federal_action_obligation` et la pagination. Les réponses ont été obtenues successivement.
5. Contrôler chaque cumul par commande, puis chaque ensemble de commandes par cadre. La somme de contrôle des seuls mouvements de cet extrait est de 9 993 041 407 cents USD. Elle ne mesure ni les paiements ni le coût du programme. Une mise à jour des sources doit donner lieu à une nouvelle observation.

## Recette fonctionnelle

- Chercher AWS. Lire les deux actes du 7 décembre 2022 et du 24 janvier 2023. Les variations de +100 000 puis −100 000 USD ramènent l’engagement net à zéro.
- Chercher un UEI, passer en liste, sélectionner une autre commande et revenir avec le navigateur. Les lignes sans variation restent accessibles dans le journal. Le curseur avance par acte, le tracé suit les dates civiles.
- Ouvrir DataSud, puis la sous-traitance et le rôle de l’hébergeur. Vérifier qu’aucun montant ne lui est affecté. Relire les pièces séparément.
- Vérifier les deux langues, le clavier, les thèmes, une largeur de 320 px et le rendu sans script. Contrôler les 60 lignes CSV, l’absence de paiement ou de classement et l’absence de violation CSP.
