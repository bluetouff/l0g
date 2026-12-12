# Guide de contenu l0g.fr

Guide pratique pour publier sans perdre les garde-fous éditoriaux et techniques.
Trois types de contenu : les **articles** (le journal), les **pages** (contenu
fixe, ex. « à propos »), et la **colonne de droite** (liens et about).

La référence normative est
[`l0g Editorial Protocol 1.0`](../releases/l0g-editorial-protocol-1.0.0/README.md).
Elle fixe le typage des affirmations, le lien vers les preuves, les localisateurs,
les limites, les corrections, les licences et les tests de conformité.

---

## 0. Où vivent les choses

```
src/
├── content/posts/      → les articles (.md ou .mdx)
├── pages/              → les pages fixes (.astro)
├── config/sidebar.ts   → le contenu de la colonne de droite
└── components/         → les composants réutilisables et infographies locales
```

Le flux de publication, en une phrase : tu écris en local, tu prévisualises, tu
`git push`, et le serveur récupère et met en ligne tout seul en 2 minutes.

---

## 1. Publier un article

### 1.1 Créer le fichier

Crée un fichier dans `src/content/posts/`. Le nom du fichier devient l'URL :

```
src/content/posts/private-credit-stress.md   →   https://l0g.fr/posts/private-credit-stress/
```

Choisis l'extension selon le besoin :

- **`.md`** : texte et SVG inline statiques, sans import de composant.
- **`.mdx`** : texte avec imports de composants Astro locaux (voir section 2).

### 1.2 Le frontmatter (obligatoire en tête de fichier)

```yaml
---
title: "Titre de l'article"
description: "Résumé court : sert à la liste, au SEO et au flux RSS."
pubDate: 2026-06-09T14:30:00+02:00
tags: ["macro", "private credit"]
draft: false
---
```

| Champ         | Rôle                                                        |
|---------------|-------------------------------------------------------------|
| `title`       | Titre affiché.                                              |
| `description` | Résumé (liste d'accueil + RSS + partage).                  |
| `pubDate`     | Date de publication. Utilise de préférence le format complet `AAAA-MM-JJTHH:mm:ss+02:00` pour trier correctement plusieurs articles publiés le même jour. Le format court `AAAA-MM-JJ` reste accepté. |
| `updatedDate` | Optionnel, date de mise à jour.                            |
| `tags`        | Liste de tags.                                              |
| `draft`       | `true` = invisible sur le site (brouillon). `false` = publié. |

Pour les analyses consacrées au financement de l’IA, ajouter le tag
`Financement de l’IA` en français et `AI financing` en anglais. Ils rattachent
l’article au sujet `financement-ia` dans le catalogue et le flux de suivi Watch.
Le tag général `IA` reste réservé au classement plus large des marchés.
Les analyses déjà retenues dans le grand dossier sont aussi reconnues par leur
identifiant, avec des correspondances FR/EN testées dans sa configuration.
Les parcours restent une sélection éditoriale des analyses du sujet.

Un nouveau sujet de suivi doit être accepté par Watch avant sa publication dans
le flux l0g : ses validateurs contrôlent la liste des identifiants autorisés.

Pour les nouvelles illustrations OG des articles FR/EN, composer une image de
1200 × 630 px sur tout le cadre. Le fond sous le texte doit rester sombre,
travaillé et lisible : détails discrets, contraste maîtrisé et dégradé translucide.
Choisir `ogLayout: "immersive"` avec une illustration locale dans `ogImage` pour
un titre régulier de 42 px au plus, un écart titre-description de 16 px et une
marge d'au moins 48 px, soit environ 50 px, avant le pied de carte. Préserver les compositions déjà
validées. Vérifier ensemble l'image d'ouverture et les cartes de partage FR/EN,
y compris à l'échelle des aperçus sociaux.

**Consigne permanente, précisée le 16 novembre 2026 : image continue sur toute
la surface des OG.** L’illustration doit aller jusqu’aux quatre bords et rester
présente sous le titre, la description et le pied de carte. Composer le sujet
dès le départ pour le ratio 1200 × 630 et préserver ses éléments importants.
Le bas doit s’assombrir progressivement avec un dégradé translucide qui laisse
percevoir les détails de l’image et garantit la lisibilité du texte. Toute
bande uniforme réservée au texte, rupture horizontale, image arrêtée avant le
bas ou panneau opaque qui tronque visuellement l’illustration est à reprendre.
Cette règle vaut aussi pour un SVG utilisé dans une carte OG. Les prompts de
génération doivent demander une scène continue et sombre derrière le texte,
plutôt qu’une zone vide. Inspecter l’illustration seule, puis les cartes FR/EN
complètes, avant le push. Préserver la marge sous la description sans la
transformer en bande vide dans l’image.

**Rappel du 19 novembre 2026.** À la taille d’un aperçu social, la carte doit
se lire comme une seule image. Le décor reste reconnaissable derrière le
titre et la description, jusque dans le bas de la carte. Un dégradé qui
efface cette partie du décor ou laisse apparaître une ligne de séparation
crée une coupure visuelle et impose de reprendre la composition. Revoir le
cadrage ou alléger le voile avant de régénérer les cartes FR/EN.

### 1.3 Écrire

Sous le frontmatter, du markdown classique :

```markdown
## Un sous-titre

Un paragraphe avec un [lien](https://fred.stlouisfed.org) et du `code inline`.

- une puce
- une autre

> Une citation.
```

Le rendu reprend automatiquement le thème terminal (titres VT323, puces `[*]`,
liens cyan, etc.). Tu n'as rien à styler.

### 1.4 Garde-fous éditoriaux

- distinguer fait, estimation, inférence et scénario ;
- rouvrir la source primaire et vérifier chaque chiffre critique ;
- conserver la date de consultation et, si elle est connue, la date de la source ;
- fournir un localisateur exact pour toute preuve directe ;
- exposer les limites de couverture, de retard, de révision ou d'incertitude ;
- terminer une analyse par des sections `Sources` et `Limites` explicites ;
- appliquer CC BY 4.0 aux textes, données et artefacts éditoriaux ;
- dater toute correction qui change la lecture d'un fait, d'une méthode ou d'une conclusion.

Pour produire ou modifier le paquet de référence conforme :

```bash
npm run test:editorial-protocol
(cd releases/l0g-editorial-protocol-1.0.0 && sha256sum -c SHA256SUMS)
```

Ces tests valident la structure, pas la vérité économique ni la fraîcheur future
d'une source.

### 1.5 Références au format l0g

Pour un article doté de sources numérotées, reprendre le balisage partagé du site.
Le renvoi `[S01](#source-S01)` reste près de l'affirmation. La fiche correspondante
se place dans une liste `<ol class="sources-list" role="list">`, avec :

- un identifiant unique `source-S01` qui correspond exactement au renvoi ;
- une ligne `<span class="source-meta">` : repère, organisme, date de publication
  lorsqu'elle est établie et date réelle de consultation ;
- un lien descriptif vers le document canonique ;
- un bloc `<details>` dont le résumé est « Passages et périmètre » en français,
  « Passages and scope » en anglais, contenant le localisateur et les limites
  utiles à la lecture de la source.

```html
<ol class="sources-list" role="list">
<li id="source-S01">
<span class="source-meta">S01 · SEC · Publication : 2022-10-14 · Consulté le : AAAA-MM-JJ</span>
<a href="https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-17" target="_blank" rel="noopener noreferrer">Investing in an IPO</a>
<details><summary>Passages et périmètre</summary><p>Section Offering price : formation du prix de placement. Guide général ; les modalités de l'offre étudiée se vérifient dans son prospectus.</p></details>
</li>
</ol>
```

`AAAA-MM-JJ` est un emplacement à remplacer par la date de consultation.
Une date de publication inconnue reste indiquée comme non précisée. Distinguer
la consultation d'une reprise, celle d'un extrait et celle du document complet.
Les liens ouverts dans un nouvel onglet conservent `rel="noopener noreferrer"`.

La feuille partagée `public/styles/article-sources-v1.css`, chargée par le
layout des articles, assure la composition et l'échelle typographique. Une
liste HTML nue, des métadonnées en gras et des notes de périmètre déployées
dans chaque ligne ne constituent pas le format l0g. Les liens descriptifs
directs et une bibliographie Markdown restent adaptés aux articles courts
qui n'emploient pas de catalogue numéroté.

Avant livraison, inspecter les fiches FR/EN au rendu réel, en clair et sombre,
sur mobile et ordinateur. Vérifier chaque cible de renvoi et ouvrir les détails.
`npm run publish:check` contrôle les catalogues numérotés des contenus vérifiés.

---

## 2. Ajouter une infographie sans appel tiers

La règle est simple : le navigateur ne doit contacter aucun domaine tiers au
chargement. Utilise l'une de ces formes :

- SVG inline statique dans un fichier `.md` ou `.mdx` ;
- composant Astro interne sans requête réseau ;
- fichier SVG, PNG ou WebP placé dans `public/infographies/`.

Exemple Markdown :

```markdown
<figure>
  <img src="/infographies/mon-graphique.svg" alt="Description factuelle du graphique" />
  <figcaption>Source : organisme, série, date et calcul éventuel.</figcaption>
</figure>
```

Chaque visuel doit indiquer sa source, sa date, son unité et, si nécessaire, la
méthode de calcul. Les scripts externes, iframes, polices distantes et images
chargées depuis un domaine tiers sont interdits. Le contrôle de sécurité du build
échoue si une ressource HTTP(S) tierce est chargée automatiquement.

### 2.1 Composition compacte et typographie proportionnée

Exigence permanente, réaffirmée le 12 novembre 2026 : les figures doivent
expliquer un mécanisme ou des chiffres avec une hauteur contenue et des
polices proportionnées au dessin. Un grand SVG portrait composé de scènes
empilées, de gros titres ou de chiffres dominants doit être recomposé.

Évaluer les tailles en pixels **réellement affichés** dans l'article, après
application du `viewBox`, des transformations et de la largeur CSS. Une valeur
`font-size` isolée du fichier ne suffit pas pour juger la typographie.

Pour une figure simple affichée autour de 520 à 600 pixels de large, viser
en première intention des labels de 12 à 14 pixels et un titre ou une valeur
mise en avant de 16 à 18 pixels. Une composition de 250 à 330 pixels de haut
convient souvent à ce format. Ces repères orientent le dessin ; ils ne
remplacent pas le jugement visuel et ne justifient aucune écriture minuscule.

Sur mobile, raccourcir les libellés, déplacer les explications vers la légende
ou prévoir une composition dédiée. Revoir la disposition avant d'agrandir
toute la typographie. Les poids réguliers dominent ; le gras reste ponctuel.
Conserver les traits fins, les couleurs l0g, des marges équilibrées et un
espacement sous la figure.

Inspecter les versions FR/EN dans la page réelle à largeur mobile et ordinateur,
en clair et sombre. Contrôler les tailles calculées, la hauteur occupée, le
contraste et les débordements. Les tests XML, la géométrie et les diagnostics
de `publish:check` complètent cette inspection esthétique.

Une tolérance ponctuelle sur une ancienne figure ne crée pas de modèle pour
les suivantes. Préserver les SVG approuvés des autres articles ; corriger
seulement ceux concernés par la demande.

---

## 3. Créer une page fixe (hors journal)

Pour une page comme « à propos », « mentions », etc. : crée un fichier `.astro`
dans `src/pages/`. Le nom devient l'URL (`src/pages/a-propos.astro` →
`/a-propos/`).

Modèle minimal :

```astro
---
import BaseLayout from '../layouts/BaseLayout.astro';
---

<BaseLayout title="À propos" description="Qui je suis et ce que je publie ici.">
  <article class="prose max-w-2xl">
    <h2>À propos</h2>
    <p>Ton texte ici.</p>
  </article>
</BaseLayout>
```

La colonne de droite, le header et le footer s'ajoutent automatiquement (gérés
par `BaseLayout`).

### Page fixe avec une infographie locale

Les pages `.astro` peuvent importer les mêmes composants :

```astro
---
import BaseLayout from '../layouts/BaseLayout.astro';
---

<BaseLayout title="Watchlist">
  <article class="prose max-w-2xl">
    <h2>Watchlist</h2>
    <img src="/infographies/watchlist.svg" alt="Évolution de la watchlist" />
  </article>
</BaseLayout>
```

### Ajouter la page au menu

Pour qu'elle apparaisse dans la navigation, ajoute un lien dans le `<nav>` de
`src/layouts/BaseLayout.astro` :

```html
<a href="/a-propos/" class="link-term">à propos</a>
```

---

## 4. Éditer la colonne de droite

Tout le contenu de la colonne se règle dans **un seul fichier** :
`src/config/sidebar.ts`.

```ts
// Liens listés dans la colonne.
export const sidebarLinks = [
  { label: 'US macro dashboard', href: 'https://us.l0g.fr' },
  { label: '13flow', href: 'https://13flow.eu' },
];

// Bloc « about ».
export const sidebarAbout = "Journal de Bluetouff. Macro, crypto, finance...";
```

### Comportement desktop / mobile

- **Desktop (écran large)** : colonne collante à droite du texte, avec les liens
  et le about.
- **Mobile** : la colonne disparaît en tant que colonne. Les **liens** et le
  **about** réapparaissent en bloc compact sous l'article.

Ce comportement est géré par les classes responsive de Tailwind (préfixe `lg:`),
il n'y a pas de fichier `mobile.css` séparé : les styles de base sont déjà ceux
du mobile, et `lg:` ajoute la mise en page desktop par-dessus. Pour ajuster le
point de bascule ou ce qui s'affiche où, c'est dans
`src/layouts/BaseLayout.astro` (le bloc `lg:grid`) et dans
`src/components/SidebarMobile.astro`.

---

## 5. Le processus de publication, pas à pas

### 5.1 Prévisualiser en local

```bash
npm run dev
```

Ouvre http://localhost:4321. La page se recharge à chaque sauvegarde.

> La **recherche** (Pagefind) ne fonctionne qu'après un build. Pour la tester :
> ```bash
> npm run build
> npm run preview
> ```

### 5.2 Publier

Avant chaque push de publication, relis les titres sur les accueils FR et EN
générés pour la version à pousser (`dist/index.html` et `dist/en/index.html`).
Les titres d’article repris sur l’accueil sont soumis à son audit éditorial.
`npm run build` lance déjà cet audit. Si tu génères le site autrement, lance
`npm run test:editorial-headings` sur le `dist` à jour. En cas d’erreur, corrige
le titre, régénère l’accueil et relance le contrôle avant de pousser.

```bash
git status --short
git diff --check
npm run lint:editorial
npm run build
git add chemin/du/fichier.md
git commit -m "post: stress du private credit"
git push origin main
```

Relis toujours le diff indexé avant le commit. À partir du push :

1. GitHub reconstruit le site automatiquement (onglet **Actions** du dépôt pour
   suivre).
2. Si le build passe, l'archive statique complète est attestée puis publiée sur
   la branche `built` avec son bundle de provenance.
3. Le serveur vérifie la correspondance entre `main`, l'attestation et `built`,
   compare les coordonnées intégrées à l'archive, puis extrait celle-ci et
   bascule atomiquement le symlink servi.

### 5.3 Vérifier le déploiement (sur le serveur, optionnel)

```bash
systemctl status l0g-deploy.timer      # le timer tourne
journalctl -u l0g-deploy.service -n 20 # logs du dernier déploiement
cat "$L0G_DEPLOY_BASE/.last_source_sha" # commit main attesté et actif
cat "$L0G_DEPLOY_BASE/.last_built_sha"  # commit de transport built actif
```

### Filet de sécurité

Avec le nouveau déployeur, si un build casse, si l'attestation est absente ou si
`main` et `built` ne convergent pas, **rien n'est activé** : l'ancienne version
reste en ligne. Cette garantie fail-closed est active en production.

---

## 6. Astuces

- **Brouillon** : mets `draft: true` dans le frontmatter. L'article reste
  invisible en ligne mais tu le vois en `npm run dev` si besoin de le rendre
  visible localement (il est exclu du build de prod).
- **Images** : pose-les dans `public/` (ex. `public/img/schema.png`) et
  référence-les par `/img/schema.png`. Elles ne sont pas optimisées
  automatiquement dans cette config, garde-les raisonnables.
- **Visuel absent** : vérifie que le fichier est bien placé dans `public/`, que
  son chemin commence par `/` et que son texte alternatif décrit le contenu.
- **Avant de pousser**, un dernier `npm run build` en local attrape les erreurs
  avant même GitHub.
