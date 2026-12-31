---
title: "Lire les CLO et les prêts à effet de levier : tranches, cascade et vrais risques"
description: "Guide de référence sur les prêts à effet de levier et les CLO : la matière première (prêts syndiqués à taux variable, souvent cov-lite), la mécanique de la titrisation en tranches de l'AAA à l'equity, la cascade des paiements et les tests de protection, la distinction décisive avec les CDO subprime de 2008, les vrais risques (taux variable, faibles covenants, restructurations qui masquent les défauts), et la rivalité montante avec le crédit privé. Un marché de plus de 1 000 milliards de dollars, décodé."
summary: "Un prêt à effet de levier est un crédit syndiqué à taux variable consenti à une entreprise endettée, sous la catégorie investissement. Les CLO regroupent des centaines de ces prêts et émettent des tranches de risque échelonné, de l'AAA payée en premier à l'equity qui absorbe les premières pertes. Premier acheteur de ce marché de plus de 1 000 milliards de dollars, le CLO a mieux résisté que le CDO subprime en 2008, mais concentre le risque de crédit d'aujourd'hui. Le lire suppose de comprendre la cascade, les tests de surcollatéralisation, l'érosion des covenants et les restructurations qui masquent le vrai taux de défaut."
pubDate: 2026-07-11T14:00:00+02:00
updatedDate: 2026-12-31
tags: ["crédit", "titrisation", "marchés", "risque"]
category: marches
draft: false
---

*Un CLO finance un portefeuille de prêts à effet de levier en émettant plusieurs catégories de titres. Les créanciers seniors sont payés en priorité, tandis que les investisseurs subordonnés supportent les premières pertes. Pour comprendre la protection des tranches, il faut suivre le portefeuille, la cascade de paiements et les tests prévus par le contrat.*

## Le prêt à effet de levier, la matière première

Tout commence par le [prêt à effet de levier](/glossaire/pret-a-effet-de-levier/), en anglais leveraged loan. C'est un crédit consenti à une entreprise déjà endettée, dont la note de crédit est inférieure à la catégorie investissement. Trois traits le définissent. Il est syndiqué : une banque l'arrange, puis en revend des parts à des investisseurs institutionnels. Il est senior et garanti : en cas de faillite, ses détenteurs sont remboursés avant les autres créanciers, sur le collatéral. Et il est à taux variable, indexé sur le [SOFR](/glossaire/sofr/) plus une marge, protégeant le prêteur d'une hausse des taux mais fragilisant l'emprunteur quand les taux montent.

Ces prêts financent l'économie du rachat : les [LBO](/glossaire/lbo/), les acquisitions, les refinancements. Le marché américain en compte pour environ 1 200 milliards de dollars. Une évolution lourde de conséquences l'a transformé : la quasi-disparition des covenants. Un prêt [cov-lite](/glossaire/cov-lite/), covenant-lite, n'impose plus à l'emprunteur de respecter des ratios financiers testés régulièrement. Devenus la norme, ces prêts laissent une entreprise s'enfoncer plus longtemps avant que le défaut ne soit constaté, au prix d'un recouvrement moindre pour les créanciers le jour venu.

## Le CLO, une usine à tranches

Seul, un prêt à effet de levier est illiquide et risqué. Regroupé avec des centaines d'autres dans un [CLO](/glossaire/clo/), il change de nature. Le CLO, pour Collateralized Loan Obligation, est un véhicule de [titrisation](/glossaire/titrisation/) : il achète un portefeuille de cent cinquante à trois cents prêts, et finance cet achat en émettant ses propres titres, répartis en tranches de risque croissant. Les CLO figurent parmi les principaux investisseurs du marché des prêts à effet de levier.

<figure class="guide-figure">
  <div class="gf-title">La cascade d&#x27;un CLO : des tranches empilées</div>
  <div class="gf-unit">Les paiements descendent du haut, les pertes remontent du bas.</div>
  <div class="gf-series"><span style="--gf-series-color:var(--color-signal)">Paiements ↓</span><span style="--gf-series-color:var(--color-accent)">Pertes ↑</span></div>
  <dl class="gf-roster">
    <div><dt>Senior AAA</dt><dd>payée en premier, rendement le plus bas environ 60 % de la structure</dd></div>
    <div><dt>Mezzanine AA-A</dt><dd>rendement intermédiaire</dd></div>
    <div><dt>Junior BBB-BB</dt><dd>plus risquée, mieux rémunérée</dd></div>
    <div><dt>Equity, première perte</dt><dd>rendement le plus élevé, encaisse les défauts</dd></div>
  </dl>
  <div class="gf-notes">
    <p>Structure indicative. Sources : S&amp;P Global Ratings, Moody&#x27;s.</p>
  </div>
  <figcaption>Les flux des prêts remboursent d'abord la tranche <strong>senior AAA</strong>, puis descendent la cascade. Les défauts, eux, frappent d'abord l'<strong>equity</strong> en bas, qui protège les tranches supérieures en échange du rendement le plus élevé. Sources : S&P Global, Moody's.</figcaption>
</figure>

La magie apparente de la titrisation tient dans cette hiérarchie. Même si le portefeuille est composé de prêts risqués, la diversification et l'ordre de remboursement font que la tranche du haut ne subit de perte que si une fraction énorme des prêts fait défaut en même temps. D'où sa note AAA, alors qu'aucun des prêts sous-jacents ne la mériterait. La tranche [equity](/glossaire/tranche/), en bas, joue le rôle inverse : elle encaisse les premières pertes et absorbe le choc, en échange du rendement le plus élevé.

## La cascade et les tests de protection

Le cœur d'un CLO est sa cascade, l'ordre dans lequel l'argent circule. Chaque trimestre, les intérêts payés par les prêts remboursent d'abord les frais et la tranche senior, puis descendent tranche par tranche, l'equity ne touchant que le résidu. Les pertes suivent le chemin inverse, du bas vers le haut. Cette structure serait fragile sans garde-fous : les tests de surcollatéralisation.

Le test de surcollatéralisation rapporte la valeur ajustée des prêts au principal des tranches couvertes par le test. Le [Conseil de stabilité financière](https://www.fsb.org/uploads/P220125-1.pdf) indique que les seuils usuels de prêts notés CCC+ ou moins vont de **5 % à 7,5 %**, selon le contrat. Dans cet [exemple de contrat déposé à la SEC](https://www.sec.gov/Archives/edgar/data/1889668/000119312523296697/d509361dex101.htm), l’excédent au-dessus du seuil fait l’objet d’une décote dans le numérateur. Si le ratio ajusté tombe sous le minimum contractuel, la cascade peut rediriger vers le remboursement des tranches senior des flux qui seraient allés aux tranches subordonnées.

## CLO et CDO : des structures distinctes depuis 2008

C'est la confusion la plus répandue, et il faut la dissiper. Le [CDO](/glossaire/cdo/) qui a fait sauter le système en 2008 partageait la technique du CLO, la titrisation en tranches, mais pas sa matière première. Les CDO de la crise étaient adossés à des crédits hypothécaires subprime, fortement corrélés entre eux : quand l'immobilier américain a baissé, tous les prêts se sont dégradés ensemble, et la diversification n'a rien protégé. Pire, on avait re-titrisé des tranches de CDO dans d'autres CDO, empilant l'opacité et le levier.

Le CLO, lui, s'adosse à des prêts d'entreprises réparties dans des dizaines de secteurs, aux difficultés moins synchronisées. Résultat concret : pendant la crise de 2008, aucune tranche AAA de CLO n'a subi de perte, alors que les CDO subprime s'effondraient. Cette robustesse historique est réelle et mérite d'être rappelée face aux comparaisons hâtives. Elle a toutefois une limite : le passé ne garantit pas l'avenir, et un choc qui frapperait simultanément un grand nombre d'entreprises, une récession sévère ou une rupture technologique, testerait la diversification sur laquelle repose toute la confiance dans les tranches senior.

## Les vrais risques

La hausse des taux renchérit le service des prêts à taux variable. Des clauses de protection moins exigeantes peuvent aussi retarder l’intervention des prêteurs. Les [restructurations négociées](/glossaire/lme/), ou LME, ajoutent un enjeu de mesure. Le débiteur peut proposer un échange à certains créanciers ou modifier la priorité des sûretés. Certaines opérations constituent déjà un défaut au sens de l’agence de notation, même si les coupons continuent d’être payés. [S&P Global Ratings](https://www.spglobal.com/content/dam/spglobal/corporate/en/images/general/special-editorial/buying-time-post-default-with-private-credit.pdf#page=8) distingue notamment les défauts de paiement et les échanges de dette en situation de détresse.

**Exemple sur 100 emprunteurs.** Sur douze mois, un emprunteur manque un paiement et deux autres font chacun un échange classé en défaut. Le taux de défaut de paiement est **1 ÷ 100 = 1 %**. Le taux qui inclut les échanges est **(1 + 2) ÷ 100 = 3 %**. Les trois émetteurs sont distincts et le périmètre reste le même. Sur un portefeuille réel, vérifier le dénominateur, le traitement des échanges et si le taux est calculé par emprunteur ou en pondérant les encours.

## La rivalité avec le crédit privé

Le marché des prêts à effet de levier, dit syndiqué ou BSL, ne vit plus seul. Il affronte désormais le [crédit privé](/guides/analyser-credit-prive/), c'est-à-dire les prêts directs consentis par des fonds sans passer par la syndication bancaire. Ce concurrent, longtemps cantonné aux entreprises moyennes, a grossi jusqu'à rivaliser en taille avec le marché syndiqué, et les CLO adossés à ces prêts directs (les middle-market CLO) sont le segment qui croît le plus vite.

<figure class="guide-figure">
  <div class="gf-title">Un marché de plus de 1 000 milliards, et un rival</div>
  <div class="gf-unit">Tailles indicatives des marchés du crédit à effet de levier, 2025-2026.</div>
  <ul class="gf-bars">
    <li class="gf-bar-row">
      <div class="gf-label"><span>Prêts à effet de levier syndiqués (BSL)</span><b>~1 200 Md$</b></div>
      <span class="gf-meter" aria-hidden="true"><span style="--gf-width:100%;--gf-fill:var(--color-signal)"></span></span>
    </li>
    <li class="gf-bar-row">
      <div class="gf-label"><span>CLO adossés au BSL</span><b>plus de 600 Md$</b></div>
      <span class="gf-meter" aria-hidden="true"><span style="--gf-width:50%;--gf-fill:var(--color-amber)"></span></span>
    </li>
    <li class="gf-bar-row">
      <div class="gf-label"><span>Crédit privé / prêts directs</span><b>comparable au BSL</b></div>
      <span class="gf-meter" aria-hidden="true"><span style="--gf-width:91.7%;--gf-fill:var(--color-accent)"></span></span>
    </li>
    <li class="gf-bar-row">
      <div class="gf-label"><span>CLO middle-market</span><b>~150 Md$, en forte croissance</b></div>
      <span class="gf-meter" aria-hidden="true"><span style="--gf-width:12.5%;--gf-fill:var(--color-muted)"></span></span>
    </li>
  </ul>
  <div class="gf-notes">
    <p>Sources : Moody&#x27;s, S&amp;P Global, PitchBook. Ordres de grandeur.</p>
  </div>
  <figcaption>Le marché syndiqué reste le plus gros, mais le <strong>crédit privé</strong> a atteint une taille comparable, et les <strong>CLO middle-market</strong> adossés aux prêts directs sont le segment le plus dynamique. La concurrence pour les bons dossiers assouplit les conditions partout. Sources : Moody's, S&P Global, PitchBook.</figcaption>
</figure>

Cette rivalité a un effet pervers. Pour gagner les meilleurs emprunteurs, syndiqué et privé se livrent une surenchère de souplesse : covenants encore plus légers, intérêts payés en nature plutôt qu'en cash (le PIK), documentation plus permissive. Le risque ne disparaît pas, il se déplace et se dissimule. Nous avons exploré la face privée de cette dynamique dans notre article sur [le crédit privé et ses deux prix](/posts/credit-prive-un-actif-deux-prix/) et notre [guide du crédit privé](/guides/analyser-credit-prive/). Le CLO et le fonds de dette privée sont les deux versants d'une même montagne de dette d'entreprise à effet de levier.

## Lire un CLO en pratique

Pour juger un CLO, plusieurs cadrans se combinent. Le prix des prêts sous-jacents sur le marché secondaire, suivi par des indices comme le Morningstar LSTA, donne le sentiment général sur le crédit à effet de levier. Le coussin des tests de surcollatéralisation dit la marge avant qu'une tranche ne soit affectée. La part de prêts notés CCC signale la dérive de qualité du portefeuille. La proportion de prêts cov-lite mesure la faiblesse des protections. Et surtout, il faut lire le taux de défaut avec le taux de restructuration, car le premier seul ment désormais par omission. La qualité du gérant, enfin, compte, puisque c'est lui qui arbitre le portefeuille en cas de stress.

Une conclusion équilibrée s'impose. Le CLO n'est pas le CDO de 2008, et le répéter est un service rendu à la vérité. Mais il concentre le risque de crédit d'un cycle d'endettement d'entreprise sans précédent, dans des structures que peu d'investisseurs finaux comprennent vraiment, et sur un marché où la statistique reine, le taux de défaut, est devenue trompeuse. La solidité passée des tranches senior est un fait ; la fragilité croissante de la matière première en est un autre. Lire un CLO, c'est tenir les deux à la fois.

## Sources et pour aller plus loin

- [Moody's Ratings, perspectives 2026 sur la finance à effet de levier et les CLO](https://www.moodys.com/web/en/us/insights/credit-risk/outlooks/global-leveraged-finance-and-clos.html) : tailles de marché, émission et tendances de défaut.
- [S&P Global Ratings, mise à jour trimestrielle sur la finance à effet de levier américaine](https://www.spglobal.com/ratings/en/regulatory/article/us-leveraged-finance-q1-2026-update-encouraging-discipline-in-recent-deals-lingering-default-risk-in-legacy-vintages-s101683653) : discipline des dossiers récents et risque des millésimes anciens.
- [PineBridge Investments, « 2026 Leveraged Finance Outlook »](https://www.pinebridge.com/en/insights/2026-leveraged-finance-outlook) : la place des restructurations (LME) dans l'activité de défaut.
- [Congressional Research Service, « Leveraged Loans and Collateralized Loan Obligations »](https://www.congress.gov/crs_external_products/IN/PDF/IN11421/IN11421.2.pdf) : mécanique et enjeux de stabilité financière.
- l0g, [Crédit privé : un actif, deux prix](/posts/credit-prive-un-actif-deux-prix/) et [La contagion silencieuse du crédit privé](/posts/la-contagion-silencieuse-credit-prive/).
- Guides liés : [Comment lire le crédit privé](/guides/analyser-credit-prive/) et [Lire les spreads de crédit](/guides/lire-les-spreads-de-credit/).
</content>
