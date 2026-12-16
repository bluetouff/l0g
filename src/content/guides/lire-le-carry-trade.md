---
title: "Lire le carry trade : emprunter bas, placer haut, et gérer le débouclage"
description: "Comment une hausse du yen peut effacer un an de portage. Un exemple chiffré, le choc d’août 2024 et les trois composantes du Yen Carry Monitor de l0g."
summary: "Le carry trade, ou portage, consiste à emprunter dans une devise à bas taux, comme le yen, pour placer les fonds dans un actif mieux rémunéré. Une hausse du yen peut effacer le revenu tiré de l’écart de taux. Avec un fort effet de levier, les pertes peuvent obliger les investisseurs à vendre leurs actifs pour rembourser leurs emprunts."
pubDate: 2026-07-10T09:00:00+02:00
updatedDate: 2026-12-16T16:31:33+01:00
tags: ["carry trade", "change", "taux", "macro", "marchés"]
category: marches
draft: false
---

*En août 2024, des investisseurs qui avaient emprunté en yens ont racheté la devise en pleine hausse. Pourquoi accepter de payer plus cher pour sortir du marché ? La réponse tient au temps dont ils disposaient pour couvrir leurs pertes, parfois bien plus court que celui nécessaire pour gagner les intérêts du placement.*

## Le principe : capter un écart de rendement

Le [portage](/glossaire/carry-trade/) consiste à emprunter dans une monnaie où le crédit coûte peu, la [devise de financement](/glossaire/devise-de-financement/), puis à changer les fonds pour les placer à un rendement supérieur. La dette reste libellée dans la première monnaie. Au remboursement, le taux de change compte donc autant que les intérêts.

Prenons un **exemple fictif sur un an**. Un investisseur emprunte l’équivalent de 100 dollars en yens au taux fixe de 1 %. Il convertit les yens en dollars et place la somme à 4 %, sans couvrir le risque de change. Le placement rembourse le capital et verse les intérêts prévus. Le calcul exclut les frais et les impôts.

## Les devises de financement et de destination

Au bout d’un an, l’investisseur dispose de **104 dollars**. À change constant, il lui en faut 101 pour racheter les yens dus, intérêts compris. Il lui reste 3 dollars.

Si, entre-temps, chaque yen vaut 5 % de plus en dollars, le remboursement lui coûte 101 × 1,05, soit 106,05 dollars. Il perd **2,05 dollars** malgré le rendement du placement.

<figure class="infographic" style="max-width:26rem;margin-inline:auto;padding-bottom:0.75rem">
<svg viewBox="0 0 360 232" role="img" aria-label="Résultat à un an pour 100 dollars empruntés en yens. Trois dollars gagnés à change constant, équilibre à 2,97 % de hausse du yen, perte de 2,05 dollars à 5 %." xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:var(--font-read,system-ui)">
  <rect width="360" height="232" rx="10" fill="var(--color-surface,#121419)"></rect>
  <text x="18" y="26" fill="var(--color-bright,#f5f6f8)" font-size="15" font-weight="600">Résultat sur un an, en dollars</text>
  <path d="M46 55H316 M46 79H316 M46 103H316 M46 151H316 M46 175H316" stroke="var(--color-line,#2a2c33)" fill="none"></path>
  <path d="M46 127H316" stroke="var(--color-muted,#8b909b)"></path>
  <g fill="var(--color-paper,#e7e9ee)" font-size="13.5" text-anchor="end">
    <text x="36" y="60">+3</text>
    <text x="36" y="84">+2</text>
    <text x="36" y="108">+1</text>
    <text x="36" y="132">0</text>
    <text x="36" y="156">−1</text>
    <text x="36" y="180">−2</text>
  </g>
  <path d="M46 55L206.4 127" stroke="var(--color-signal,#5eead4)" stroke-width="2.5"></path>
  <path d="M206.4 127L316 176.2" stroke="var(--color-down,#ff4d87)" stroke-width="2.5"></path>
  <path d="M206.4 89V182" stroke="var(--color-muted,#8b909b)" stroke-dasharray="3 3"></path>
  <circle cx="46" cy="55" r="3.5" fill="var(--color-signal,#5eead4)"></circle>
  <circle cx="206.4" cy="127" r="4" fill="var(--color-bright,#f5f6f8)"></circle>
  <circle cx="316" cy="176.2" r="3.5" fill="var(--color-down,#ff4d87)"></circle>
  <g fill="var(--color-bright,#f5f6f8)" font-size="13.5" text-anchor="middle">
    <text x="206.4" y="71">Équilibre à +2,97 %</text>
    <text x="46" y="198">0</text>
    <text x="100" y="198">1</text>
    <text x="154" y="198">2</text>
    <text x="208" y="198">3</text>
    <text x="262" y="198">4</text>
    <text x="316" y="198">5</text>
    <text x="180" y="218">Hausse du yen en dollars (%)</text>
  </g>
</svg>
<figcaption>Calcul l0g sur les hypothèses de l’exemple. Pour chaque point de hausse du yen, le remboursement coûte 1,01 dollar de plus. Le gain initial de 3 dollars s’annule à 3 ÷ 101, soit environ 2,97 %.</figcaption>
</figure>

Le choix des devises engage donc l’emprunteur sur deux marchés. Il faut comparer le coût auquel il peut se financer et le rendement du placement pour la même durée. Les taux directeurs des banques centrales servent de repères. Une banque peut facturer à son client une marge au-dessus de son propre coût de financement.

## Un pari sur le calme : le portage comme vente de volatilité

La comparaison avec un vendeur de volatilité tient au profil des pertes. Un mouvement brusque du change peut effacer en quelques heures les intérêts accumulés pendant des mois. Le sens du mouvement reste décisif. Dans notre exemple, une baisse du yen réduit la facture et profite à l’investisseur.

Pour suivre le risque de change, on peut regarder la volatilité implicite des options de change dollar-yen. Elle renseigne sur l’ampleur des mouvements intégrée dans les prix des options. Le [VIX](/glossaire/vix/), lui, se calcule à partir des options sur l’indice américain S&amp;P 500.

## Le levier, accélérateur dans les deux sens

Supposons que l’investisseur ait affecté 10 dollars de fonds propres à l’opération de 100 dollars. Avec cette exposition égale à dix fois sa mise, la perte de 2,05 dollars absorbe **20,5 % de ses fonds propres**. Le levier amplifie aussi le gain quand le change lui est favorable.

Un fonds peut par exemple emprunter en apportant des titres en garantie sur le marché du [repo](/glossaire/repo/). Si la valeur de ces titres baisse, son prêteur peut réclamer un complément de garantie. Cet appel de marge doit être réglé à la date prévue au contrat. Pour trouver du cash, le fonds peut alors vendre les titres les plus faciles à céder, même si leur cours a peu varié.

## Le débouclage : quand tout se dénoue d'un coup

Pour solder l’opération avant son terme, l’investisseur vend son placement en dollars et rachète des yens. Si de nombreux emprunteurs font de même, leurs achats peuvent accentuer la hausse du yen. Les positions encore ouvertes deviennent alors plus coûteuses à rembourser.

Le 5 août 2024, le [Nikkei 225 a perdu 12,4 % en une séance](https://indexes.nikkei.co.jp/en/nkave/archives/summary?dt=08052024&idx=nk225). Selon le [bulletin de la Banque des règlements internationaux](https://www.bis.org/publ/bisbull90.pdf), les investisseurs qui réduisaient leurs positions à effet de levier sur les actions et les devises ont amplifié la réaction initiale à de mauvais chiffres américains. Aux États-Unis, [l’envolée du VIX](https://www.bis.org/publ/bisbull95.pdf) tenait aussi à l’écart grandissant entre les prix proposés à l’achat et à la vente sur les options.

## Les cadrans à surveiller

Quand le yen remonte, les investisseurs qui l’ont emprunté doivent dépenser davantage de dollars pour le racheter. Si l’écart entre les taux de la Réserve fédérale et de la Banque du Japon se resserre, le revenu du portage couvre une part plus faible de cette perte de change.

Le **Yen Carry Monitor** de l0g accorde le plus de poids au positionnement sur le marché à terme. Chaque semaine, la [CFTC](/glossaire/cftc/) publie les positions des opérateurs non commerciaux dans la version *Legacy* de son [rapport COT](/glossaire/cot/). Pour le contrat à terme standard sur le yen, l’indicateur compare leur position nette vendeuse à son niveau maximal sur environ trois ans.

<figure class="infographic" style="max-width:26rem;margin-inline:auto;padding-bottom:0.75rem">
<svg viewBox="0 0 360 184" role="img" aria-label="Pondérations du Yen Carry Monitor. Position nette vendeuse sur le yen, 45 %. Hausse du yen sur quatre semaines, 35 %. Resserrement de l’écart de taux Fed-BoJ, 20 %." xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:var(--font-read,system-ui)">
  <rect width="360" height="184" rx="10" fill="var(--color-surface,#121419)"></rect>
  <text x="20" y="27" fill="var(--color-bright,#f5f6f8)" font-size="15" font-weight="600">Pondérations du Yen Carry Monitor</text>
  <g fill="var(--color-paper,#e7e9ee)" font-size="13.5">
    <text x="20" y="58">Position nette vendeuse sur le yen</text>
    <text x="20" y="102">Hausse du yen sur quatre semaines</text>
    <text x="20" y="146">Resserrement de l’écart de taux Fed-BoJ</text>
  </g>
  <g fill="var(--color-signal,#5eead4)" font-size="14" font-weight="600" text-anchor="end">
    <text x="340" y="58">45 %</text>
    <text x="340" y="102">35 %</text>
    <text x="340" y="146">20 %</text>
  </g>
  <g fill="var(--color-line,#2a2c33)">
    <rect x="20" y="67" width="320" height="7" rx="2"></rect>
    <rect x="20" y="111" width="320" height="7" rx="2"></rect>
    <rect x="20" y="155" width="320" height="7" rx="2"></rect>
  </g>
  <g fill="var(--color-signal,#5eead4)">
    <rect x="20" y="67" width="144" height="7" rx="2"></rect>
    <rect x="20" y="111" width="112" height="7" rx="2"></rect>
    <rect x="20" y="155" width="64" height="7" rx="2"></rect>
  </g>
</svg>
<figcaption>La <a href="/methodologie/yen-carry/">méthode de calcul de l0g</a> ramène chaque composante sur une échelle de 0 à 100 avant d’appliquer ces pondérations. Le score mesure la fragilité du portage.</figcaption>
</figure>

Notre [analyse des contrats à terme sur le yen](/posts/yen-163412-contrats-vendeurs-avant-choc/) montre pourquoi la date du relevé compte autant que celle de sa publication. Le rapport paru après une secousse peut encore décrire les positions prises avant celle-ci.

La volatilité implicite des options de change et l’éventualité d’une [intervention de change](/glossaire/intervention-de-change/) éclairent le contexte de marché. Ni cette volatilité ni un seuil supposé d’intervention n’entrent dans le score.

## Lire le portage en pratique

Revenons à notre emprunteur. À la fin de l’année, il peut comparer la hausse du yen à son seuil d’équilibre de 2,97 %. En cours d’année, il doit surtout savoir combien de liquidités il peut réunir avant le prochain appel de marge.

Le même mouvement de change aura des effets différents chez deux fonds selon leurs garanties et leur trésorerie disponible. Pour interpréter une hausse du thermomètre, regardez la composante qui a bougé, puis la date de son observation. Un nouveau relevé du positionnement et une variation du change peuvent décrire deux moments différents du marché.

## Sources et pour aller plus loin

- [Bank of Japan, décisions de politique monétaire](https://www.boj.or.jp/en/mopo/mpmdeci/index.htm) : trajectoire des taux japonais, socle du portage yen.
- [CFTC, Commitments of Traders](https://www.cftc.gov/MarketReports/CommitmentsofTraders/index.htm) : positionnement spéculatif sur le yen et les devises.
- l0g, [Carry trade yen : la mèche est dans les obligations japonaises](/posts/carry-trade-yen-la-meche-dans-les-obligations-japonaises/) et [Dollar-yen : le risque du débouclage](/posts/dollar-yen-intervention-risque-carry-2026/).
- Guides liés : [Lire la volatilité VIX et MOVE](/guides/lire-la-volatilite-vix-move/), [Lire le COT de la CFTC](/guides/lire-cot-cftc/) et [Lire le dollar : DXY et cross-currency basis](/guides/lire-le-dollar-dxy-cross-currency-basis/).
