---
title: "Vérifier un service d’identité numérique dans un registre public"
description: "Comment retrouver le fournisseur réel, le périmètre et les dates d’une certification. Le cas britannique de Post Office EasyID, Yoti et Kantara, avec une fiche annotée et une grille réutilisable."
summary: "Pour vérifier un service d’identité numérique, recherchez sa fiche dans le registre officiel, identifiez le fournisseur et le certificateur, puis comparez l’usage prévu au périmètre et aux dates du certificat. Au Royaume-Uni, la fiche Post Office EasyID permet de distinguer la marque, le fournisseur Yoti Ltd et le certificateur Kantara."
pubDate: 2026-12-27
updatedDate: 2026-12-27
tags: ["identité numérique", "Royaume-Uni", "régulation"]
draft: false
ogImage: "/illustrations/guides/verification-identite-fr-v1.jpg"
---

Un recruteur vous demande de passer par Post Office EasyID pour faire vérifier votre identité. La marque est familière. Pour savoir qui fournit le service et à quel titre il intervient, cherchez la fiche **du service** dans le registre officiel. Celle d’EasyID donne trois noms à retenir. Post Office EasyID est le nom sous lequel le service est proposé, Yoti Ltd est le fournisseur déclaré et Kantara est l’organisme qui évalue sa conformité. [S01](#source-S01) [S02](#source-S02)

Le parcours ci-dessous porte sur le registre britannique. La grille peut servir dans un autre pays en remplaçant le registre, le référentiel et l’autorité compétente.

## Retrouver la fiche du service

Depuis GOV.UK, ouvrez le [registre des services de vérification numérique](https://www.access-dvs-register.service.gov.uk/). Dans la liste des services, cherchez **Post Office EasyID** ou le numéro **021004**. Le registre accepte aussi une recherche par fournisseur. Celle-ci est utile pour retrouver un produit vendu sous une autre marque. Si elle renvoie plusieurs fiches, comparez le nom du service et son numéro à ceux de l’offre ou du parcours qui vous a été communiqué. [S01](#source-S01) [S02](#source-S02)

## La fiche EasyID annotée

La fiche ci-dessous reprend les champs utiles au contrôle. L’entrée officielle indiquait une mise à jour le **17 décembre 2026** lors de la consultation du **27 décembre 2026**. [S02](#source-S02)

| Champ relevé | Comment le lire |
| --- | --- |
| **Post Office EasyID · 021004** | Le nom et le numéro de marque de confiance identifient la fiche du service. Relevez les deux si un fournisseur propose plusieurs produits. |
| **Yoti Ltd · marque blanche** | Yoti Ltd est le fournisseur inscrit. « Marque blanche » signifie ici que le service est proposé sous la marque de la poste britannique. |
| **Kantara · référentiel 1.0** | Kantara est le certificateur déclaré. Le numéro 1.0 désigne la version du référentiel britannique affichée sur la fiche. |
| **Identity, Attribute, Holder** | Ce sont les rôles certifiés. Ils couvrent la vérification d’identité, la vérification ou la fourniture d’attributs (par exemple l’âge), et les fonctions qui permettent au titulaire de conserver et de partager ses preuves. [S06](#source-S06) |
| **Right to Work, Right to Rent, Disclosure and Barring Service** | Ces codes supplémentaires précisent les usages couverts. Pour une embauche, vérifiez la présence de **Right to Work**, le contrôle du droit au travail. |
| **6 octobre 2026 → 4 novembre 2028** | Dates de délivrance et d’expiration affichées pour le certificat. Revenez au registre à la date du contrôle pour vérifier l’état de l’inscription et les dates alors en vigueur. |

<figure style="margin-block:1.35rem 1.6rem">
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 174" role="img" aria-labelledby="easyid-fr-title easyid-fr-desc" style="width:100%;height:auto;max-width:480px;display:block;margin-inline:auto;font-family:var(--font-read)">
    <title id="easyid-fr-title">Le contrôle d’un dossier et la certification du service</title>
    <desc id="easyid-fr-desc">Le candidat présente sa pièce au service EasyID fourni par Yoti. L’employeur reçoit le résultat. Kantara certifie le service et l’OfDIA publie sa fiche au registre.</desc>
    <g fill="none" stroke="var(--color-signal)" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M66 58H208m-6-4 6 4-6 4M232 58H374m-6-4 6 4-6 4"/>
      <circle cx="59" cy="58" r="3.5"/>
      <circle cx="220" cy="58" r="6"/>
      <circle cx="381" cy="58" r="3.5"/>
    </g>
    <g fill="none" stroke="var(--color-muted)" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M59 133v-17h322v17M220 116V72m-4 6 4-6 4 6"/>
      <circle cx="59" cy="137" r="3.5"/>
      <circle cx="381" cy="137" r="3.5"/>
    </g>
    <g fill="var(--color-paper)" font-size="17.5" text-anchor="middle">
      <text x="59" y="34">Candidat</text>
      <text x="220" y="34" fill="var(--color-signal)" font-weight="550">EasyID / Yoti</text>
      <text x="381" y="34">Employeur</text>
      <text x="59" y="162">Kantara</text>
      <text x="381" y="162">OfDIA</text>
    </g>
    <g fill="var(--color-muted)" font-size="16.5" text-anchor="middle">
      <text x="138" y="83">Pièce</text>
      <text x="302" y="83">Résultat</text>
      <text x="138" y="107">Certifie</text>
      <text x="302" y="107">Inscrit</text>
    </g>
  </svg>
  <figcaption>Pour une embauche, EasyID intervient sur le dossier. Kantara et l’Office for Digital Identities and Attributes (OfDIA) interviennent au niveau du service. Sources <a href="#source-S02">S02</a>, <a href="#source-S04">S04</a> et <a href="#source-S05">S05</a>.</figcaption>
</figure>

**Le détail à relever.** La rubrique du service sous-jacent désigne **Yoti Digital ID**, puis indique que le service sous-jacent utilisé par EasyID est absent du registre. Une recherche séparée dans le même registre renvoie pourtant une fiche **Yoti Digital ID**, au nom de Yoti Ltd, avec le numéro **021003**. Relevez les deux liens si cette dépendance compte dans votre décision. Demandez au fournisseur de confirmer le lien entre les fiches et le périmètre applicable au parcours proposé. [S02](#source-S02) [S03](#source-S03)

## La certification et le contrôle à l’embauche

**Kantara certifie le service.** L’OfDIA publie l’inscription. Le UK Accreditation Service (UKAS) accrédite les organismes qui évaluent la conformité dans le périmètre concerné. Si la compétence du certificateur fait partie de votre vérification, consultez aussi l’annuaire de l’organisme d’accréditation et le périmètre qu’il publie. [S01](#source-S01) [S04](#source-S04)

**L’employeur reste responsable du contrôle.** Pour un passeport britannique ou irlandais admissible, le recours à un prestataire numérique est l’une des voies décrites par le Home Office. Lorsqu’il choisit cette voie, l’employeur doit s’assurer que le service est inscrit pour le droit au travail, rapprocher le résultat de la personne qui se présente et conserver les éléments prescrits. Un candidat qui préfère un examen manuel peut demander cette voie lorsque ses documents le permettent. Pour un titulaire d’eVisa, la preuve passe par le service en ligne du Home Office. [S05](#source-S05)

Le prix du service, les délais de traitement et le traitement des dossiers en échec se vérifient dans l’offre et les procédures du prestataire. Pour une démarche qui vous concerne, demandez à votre interlocuteur habituel qui corrige une erreur et quelle autre voie est disponible avant d’envoyer vos documents. [S01](#source-S01) [S05](#source-S05)

## Grille de vérification à réutiliser

Copiez cette grille pour chaque service examiné. Ajoutez la **date du contrôle**, le **lien vers la fiche exacte** et l’**usage recherché**. Pour chaque ligne, notez la pièce consultée et votre conclusion, **confirmé**, **à clarifier** ou **hors périmètre**. La grille sert à documenter le service. Laissez de côté les pièces d’identité et les données des candidats.

| À vérifier | Preuve à consigner |
| --- | --- |
| **Quel registre fait foi ?** | Autorité, juridiction et lien officiel. |
| **Quel produit est proposé ?** | Nom exact, marque et identifiant de la fiche du service. |
| **Qui fournit le service ?** | Raison sociale inscrite. Si une marque blanche ou un intermédiaire intervient, nom du service réellement utilisé et référence qui le relie à l’offre. |
| **Qui l’a évalué ?** | Nom du certificateur, référentiel et version. Si nécessaire, lien vers le périmètre d’accréditation. |
| **Quel usage est couvert ?** | Rôle ou code correspondant à la démarche, puis règle officielle sur les documents ou cas admissibles. |
| **À quelle date ?** | Date de consultation, état de la fiche et dates de délivrance et d’expiration. |
| **Qui reçoit les données et traite les erreurs ?** | Notice applicable au parcours, destinataires, durée de conservation indiquée, contact et voie alternative. |

Une offre qui mentionne le droit au travail alors que la fiche consultée ne couvre que le droit de louer appelle une autre vérification. Demandez la référence du service inscrit pour l’usage voulu avant de poursuivre. Si deux fiches paraissent se contredire, conservez leurs liens et posez une question ciblée sur le champ en cause.

À lire aussi sur l0g. [Qui vérifie les vérificateurs d’identité ?](/posts/le-prix-de-nos-dependances-3-identite/)

## Sources

<ol class="sources-list" role="list">
<li id="source-S01">
<span class="source-meta">S01 · OfDIA et ministères britanniques compétents · Publication : 2024-09-20 · Consulté le : 2026-12-27</span>
<a href="https://www.gov.uk/guidance/find-registered-digital-verification-services" target="_blank" rel="noopener noreferrer">Guide officiel du registre des services de vérification numérique</a>
<details><summary>Passages et périmètre</summary><p>Sections sur les recherches, la validité d’un certificat et les informations commerciales absentes du registre.</p></details>
</li>
<li id="source-S02">
<span class="source-meta">S02 · OfDIA · Publication non précisée · Fiche mise à jour le : 2026-12-17 · Consulté le : 2026-12-27</span>
<a href="https://www.access-dvs-register.service.gov.uk/organisation/2cc4559a-4e5e-487f-a1e4-9033dcd0eb26/service/562c1942-48af-4d65-9cb5-3d5a98a79036/version/latest" target="_blank" rel="noopener noreferrer">Inscription de Post Office EasyID, numéro 021004</a>
<details><summary>Passages et périmètre</summary><p>Informations sur le fournisseur, le service, les codes supplémentaires et le service sous-jacent. Les dates citées sont celles affichées dans la version consultée.</p></details>
</li>
<li id="source-S03">
<span class="source-meta">S03 · OfDIA · Publication non précisée · Fiche mise à jour le : 2026-12-11 · Consulté le : 2026-12-27</span>
<a href="https://www.access-dvs-register.service.gov.uk/organisation/2cc4559a-4e5e-487f-a1e4-9033dcd0eb26/service/6063683b-9af3-4bf8-916a-ced80d1bdd82/version/latest" target="_blank" rel="noopener noreferrer">Inscription de Yoti Digital ID, numéro 021003</a>
<details><summary>Passages et périmètre</summary><p>Fiche distincte qui identifie Yoti Ltd et qualifie Yoti Digital ID de service sous-jacent.</p></details>
</li>
<li id="source-S04">
<span class="source-meta">S04 · OfDIA · Publication : 2025-11-13 · Consulté le : 2026-12-27</span>
<a href="https://enablingdigitalidentity.blog.gov.uk/2025/11/13/building-trust-through-independent-accredited-conformity-assessment/" target="_blank" rel="noopener noreferrer">Annonce de l’accréditation de Kantara par UKAS</a>
<details><summary>Passages et périmètre</summary><p>L’annonce explique la fonction de l’accréditation et de l’évaluation de la conformité dans le cadre britannique.</p></details>
</li>
<li id="source-S05">
<span class="source-meta">S05 · Home Office · Publication : 2026-10-01 · Consulté le : 2026-12-27</span>
<a href="https://www.gov.uk/government/publications/right-to-work-checks-employers-guide" target="_blank" rel="noopener noreferrer">Guide des employeurs sur les contrôles du droit au travail</a>
<details><summary>Passages et périmètre</summary><p>Édition du 1er octobre 2026, p. 19 et 30 à 34. Choix de la voie de contrôle, recours à un service numérique inscrit et étapes à la charge de l’employeur.</p></details>
</li>
<li id="source-S06">
<span class="source-meta">S06 · OfDIA · Publication : 2026-06-09 · Version 1.0 · Consulté le : 2026-12-27</span>
<a href="https://www.gov.uk/government/publications/uk-digital-verification-services-trust-framework-1-0/uk-digital-verification-services-trust-framework-1-0-pre-release" target="_blank" rel="noopener noreferrer">Référentiel britannique des services de vérification numérique, version 1.0</a>
<details><summary>Passages et périmètre</summary><p>Section 4.1 et sections 5 à 7. Définition des rôles et exigences associées. La fiche du registre donne les rôles certifiés pour EasyID.</p></details>
</li>
</ol>
