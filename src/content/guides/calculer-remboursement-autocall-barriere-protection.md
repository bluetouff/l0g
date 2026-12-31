---
title: "Calculer le remboursement d’un autocall à la barrière de protection"
description: "Un point d’EURO STOXX 50 change le versement de 344,07 dollars pour deux titres JPMorgan. Refaites le calcul du capital et du coupon de part et d’autre du seuil."
summary: "Pour 2 000 dollars de nominal, l’autocall étudié verse 2 043,75 dollars juste au-dessus de la barrière. Un point d’indice plus bas, le porteur reçoit environ 1 699,68 dollars. La même clôture décide du dernier coupon et du capital remboursé."
pubDate: 2026-12-29T08:10:00+01:00
category: marches
tags: ["autocall","produits structurés","marchés","méthodologie"]
draft: false
---

Pour deux titres JPMorgan de 1 000 dollars chacun, une clôture de l’EURO STOXX 50 à **4 862 points** donne droit à **2 043,75 dollars** à l’échéance. À **4 861 points**, le porteur reçoit environ **1 699,68 dollars**. Un seul point d’indice sépare les deux scénarios, mais le dernier versement change de **344,07 dollars**. La cause tient à une ligne du contrat : le capital est remboursé en totalité si la clôture finale atteint **4 861,915 points**. [S01](#source-S01)

Les conditions sont celles d’une émission réelle. Les deux clôtures sont des hypothèses de calcul, sous réserve que les titres n’aient pas déjà été remboursés et que l’émetteur ou son garant honore ses engagements. Les montants sont en dollars américains, avant fiscalité et hors coupons antérieurs.

## Repérer les trois décisions dans les conditions définitives

JPMorgan Chase Financial Company LLC a fixé le 6 mars 2026 les conditions du titre identifié par le **CUSIP 46660MH99**. La maison mère, JPMorgan Chase & Co., garantit les obligations de sa filiale. L’indice de référence est l’**EURO STOXX 50 (SX5E)**. Le supplément de prix fixe son niveau initial à **5 719,90 points**, le nominal à **1 000 dollars par titre** et la date d’échéance prévue au **9 mars 2029**. Sa rubrique *Key Terms* permet de suivre le contrat dans l’ordre où il s’applique. [S01](#source-S01)

1. **Le coupon.** À chaque observation trimestrielle, tant que le titre est en vie, une clôture au moins égale à **85 % du niveau initial** donne droit à **21,875 dollars par titre**. C’est 2,1875 % du nominal pour le trimestre. Sous le seuil, aucun coupon n’est dû pour cette observation. Le contrat ne prévoit pas de rattrapage des coupons manqués. [S01](#source-S01)
2. **Le rappel automatique.** Aux dates de rappel prévues, si l’indice clôture à **5 719,90 points ou davantage**, l’émetteur rembourse le nominal et verse le coupon de l’observation. Le placement s’arrête. Le premier rappel possible est prévu le 7 septembre 2026. La première et la dernière observation sont exclues de ce test. [S01](#source-S01)
3. **La protection à l’échéance.** Pour un titre encore en vie, la clôture du **6 mars 2029**, date d’observation finale prévue, décide du montant à verser. La barrière de capital est ici identique au seuil de coupon : **5 719,90 × 0,85 = 4 861,915**. Une baisse passagère sous cette limite peut faire manquer un coupon si elle coïncide avec une observation. Elle ne désactive pas à elle seule la protection finale. Ces dates suivent le calendrier contractuel, sous réserve des reports qu’il prévoit. [S01](#source-S01)

## Calculer le dernier versement autour de 4 861,915 points

Prenons **2 000 dollars de nominal**, soit deux titres au prix d’émission. Le dernier coupon, lorsqu’il est dû, vaut **2 × 21,875 = 43,75 dollars**. Travailler avec deux titres donne directement le coupon en cents entiers. Conserver les trois décimales de la barrière pour faire le test, puis arrondir le montant affiché au cent. [S01](#source-S01)

| Clôture finale (points) | Versement à l’échéance |
| ---: | ---: |
| 4 862 | **2 043,75 $** |
| 4 861,915 (barrière) | **2 043,75 $** |
| 4 861 | **1 699,68 $** |

**À 4 862**, l’indice a reculé depuis l’émission, mais termine au-dessus de la barrière. Le contrat prévoit le remboursement des 2 000 dollars et le paiement du dernier coupon. À l’égalité exacte, la clause « supérieur ou égal » conduit au même versement. [S01](#source-S01)

**À 4 861**, le coupon final disparaît. Pour le capital, le contrat applique **toute la variation de l’indice depuis 5 719,90**. Le calcul devient **2 000 × 4 861 ÷ 5 719,90 ≈ 1 699,68 dollars**. Sur les **344,07 dollars** d’écart entre les deux versements, **300,32 dollars** correspondent au capital perdu et **43,75 dollars** au dernier coupon. Le porteur supporte ainsi la baisse depuis l’origine, y compris les quinze premiers points de pourcentage. [S01](#source-S01)

<figure class="guide-figure gf-compact">
  <div class="gf-title">Versement à l’échéance · dollars US</div>
  <div class="gf-diagram" style="--gf-w:420;--gf-h:207;--gf-top:13">
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 13 420 207" role="img" aria-labelledby="autocall-fr-title autocall-fr-desc" style="display:block;width:100%;height:auto">
      <title id="autocall-fr-title">Le saut du remboursement à 85 %</title>
      <desc id="autocall-fr-desc">Pour deux titres, le versement tend vers 1 700 dollars sous la barrière. Dès 85 % du niveau initial, il passe à 2 043,75 dollars et reste à ce montant au-dessus du seuil.</desc>
      <path d="M56 178H382 M219 42V193" stroke="var(--color-line-strong)" stroke-dasharray="3 4" fill="none"/>
      <path d="M56 178L219 126" stroke="var(--color-accent)" stroke-width="2.6" fill="none"/>
      <path d="M219 36.625H382" stroke="var(--color-signal)" stroke-width="2.6" fill="none"/>
      <circle cx="219" cy="126" r="4.3" stroke="var(--color-accent)" stroke-width="2.2" fill="var(--color-ink)"/>
      <circle cx="219" cy="36.625" r="4.3" fill="var(--color-signal)"/>
    </svg>
    <span style="--x:56;--y:148">1 500</span>
    <span class="gf-left" style="--x:240;--y:126">1 700</span>
    <span class="gf-right gf-highlight" style="--x:380;--y:61">2 043,75</span>
    <span style="--x:56;--y:203">75 %</span>
    <span class="gf-em" style="--x:219;--y:203">85 %</span>
    <span style="--x:382;--y:203">95 %</span>
  </div>
  <figcaption>En abscisse, clôture finale en proportion du niveau initial. Le cercle vide figure la limite sous le seuil. Le point plein indique le versement dû à la barrière, dernier coupon inclus. Calcul pour deux titres sans rappel préalable, d’après les conditions de JPMorgan.</figcaption>
</figure>

## Distinguer le versement final des coupons déjà encaissés

Le tableau donne le dernier virement. Pour reconstituer le résultat du placement, ajouter les coupons effectivement versés et retrancher le prix d’achat. Supposons que les deux titres aient déjà rapporté **quatre coupons de 43,75 dollars**, soit **175 dollars** au total. Avec la même histoire jusqu’à la dernière observation, le porteur aurait reçu en tout **2 218,75 dollars** dans le scénario haut et environ **1 874,68 dollars** dans le scénario bas. Pour une mise de 2 000 dollars à l’émission, cela représente respectivement **218,75 dollars de gain** et **125,32 dollars de perte**, avant impôts. Les quatre coupons sont une hypothèse illustrative. [S01](#source-S01)

Le calcul se transpose dans un tableur. Avec la clôture finale en A2, saisir la formule suivante dans une feuille configurée en français.

```text
=SI(A2>=4861,915;
    2043,75;
    2000*A2/5719,90)
```

La formule calcule uniquement le paiement final des deux titres restés en vie. Un remboursement anticipé clôt le contrat à sa propre date. En cas de vente avant l’échéance, le montant obtenu dépend du prix de revente. [S01](#source-S01) [S02](#source-S02)

Pour lire un autre autocall, relever dans ses propres conditions le sous-jacent exact, la fréquence d’observation de la barrière, la règle à l’égalité et le sort des coupons impayés. Le choix de l’indice compte autant que le seuil : le dossier sur [les indices à décrément et les produits structurés](/posts/produits-structures-indices-decrement-risque-epargne/) montre comment une déduction prévue par la méthode de l’indice peut influer sur le remboursement.

## Sources

<ol class="sources-list" role="list">
<li id="source-S01">
<span class="source-meta">S01 · JPMorgan Chase Financial Company LLC · SEC EDGAR · Publication : 2026-03-06 · Consulté le : 2026-12-29</span>
<a href="https://www.sec.gov/Archives/edgar/data/1665650/000191870426006842/form424b2.htm" target="_blank" rel="noopener noreferrer">Conditions définitives de l’autocall EURO STOXX 50, CUSIP 46660MH99</a>
<details><summary>Passages et périmètre</summary><p>Supplément daté du 6 mars 2026. Couverture, Key Terms et How the Notes Work. Le niveau initial et le seuil viennent du contrat. Les deux clôtures finales du guide sont simulées.</p></details>
</li>
<li id="source-S02">
<span class="source-meta">S02 · SEC · Investor.gov · Publication : 2015-01-12 · Consulté le : 2026-12-29</span>
<a href="https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-76" target="_blank" rel="noopener noreferrer">Investor Bulletin: Structured Notes</a>
<details><summary>Passages et périmètre</summary><p>Rubriques sur les formules de remboursement, le risque de crédit et la liquidité. Les seuils et montants propres à l’émission viennent du supplément de prix.</p></details>
</li>
</ol>
