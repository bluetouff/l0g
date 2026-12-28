---
title: "How France’s welfare offices choose whose benefits to check"
seoTitle: "How France’s CAF algorithm flags claims for review | l0g"
ogTitle: "How France’s welfare offices rank claims for review"
description: "Correcting reported income can raise a risk score. We examine the code behind France’s welfare checks and the evidence on who gets flagged."
pubDate: "2026-12-28T05:51:00+01:00"
sourceUpdatedDate: "2026-12-28T05:51:00+01:00"
sourceArticle: "caf-algorithme-controles-allocataires"
tags: ["France", "Social Security", "Algorithms", "Personal Data", "Investigation"]
draft: false
ogImage: "/illustrations/news/caf-benefit-checks-v1.jpg"
ogLayout: "immersive"
quickTake: {"fact": "Since January 2026, France’s national family benefits agency has used a new risk score to help local offices select claims for some of their checks.", "importance": "The published code shows that some downward corrections to prefilled income can raise the score when the specialist team has not examined the correction.", "uncertainty": "Public records show who ranked highest in simulations. They give no breakdown of actual 2026 checks by claimant group."}
---

**France’s welfare offices ask claimants to correct income figures that have been filled in for them. Since January 2026, some repeated downward corrections that the specialist team has not examined can raise the score staff use to select claims for review. Both processes are run by the same agency. The first helps it calculate the benefit payment. The second ranks claims for a possible check.** [S01](#source-S01) [S02](#source-S02) [S10](#source-S10)

*l0g investigation · Records reviewed December 28, 2026.*

## An income correction can raise the score

Since March 2025, France’s local family benefits offices, known as CAFs, have filled in part of the quarterly income declaration for two benefits. The first is the RSA, a minimum-income benefit. The other, the *prime d’activité*, supplements low earnings. Employers and social security bodies supply much of the information. If a figure is wrong, the CAF asks claimants to correct it and provide evidence. The national agency, the CNAF, rebuilt its screening model to account for the new forms. [S01](#source-S01) [S10](#source-S10)

The model, known as **DMDE 2026**, looks for the likelihood of an overpayment totalling at least **€600** and lasting **at least six months**. That was also the target of the previous model. The new system combines two calculations, one for the months before the rollout of prefilled forms and one for the months after it. Their weight depends on how many months of the record fall under each system. The CNAF expects to phase out the first calculation in March 2027. [S01](#source-S01) [S02](#source-S02)

In the published code for the post-rollout period, the adjustment associated with qualifying corrections is about **1.079**. The program adds it to the other factors and converts the sum into an estimated probability. With the other inputs held fixed, the change multiplies the odds of an overpayment meeting the model’s definition by **2.94**. On that same calculation, a hypothetical probability of **10%** rises to about **25%**. The effect on the combined score depends on the months covered. Whether a review follows depends on the local office. [S01](#source-S01) [S02](#source-S02)

<figure class="infographic" id="figure-01" style="width:100%;max-width:455px;margin:1.75rem auto 1.55rem;padding-bottom:.45rem">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 262" width="400" height="262" style="display:block;width:100%;height:auto" role="img" aria-labelledby="caf-odds-title caf-odds-desc">
<title id="caf-odds-title">When a correction changes the score</title>
<desc id="caf-odds-desc">Two illustrative comparisons in the post-prefill model. A baseline of 10 percent rises to about 25 percent and a baseline of 30 percent to about 56 percent. Other variables are held fixed.</desc>
<rect x=".5" y=".5" width="399" height="261" rx="12" fill="var(--color-surface)" stroke="var(--color-line)" />
<path d="M20 100H380M20 160H380" fill="none" stroke="var(--color-line)" />
<path d="M100 110V220M184 110V220M268 110V220M352 110V220" fill="none" stroke="var(--color-line)" />
<path d="M142 135H204M226 194H334" fill="none" stroke="var(--color-line-strong)" stroke-width="2" />
<path d="M195 131l8 4-8 4M325 190l8 4-8 4" fill="none" stroke="var(--color-line-strong)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
<g fill="var(--color-surface)" stroke="var(--color-muted)" stroke-width="1.5">
<circle cx="30" cy="78" r="4.5"/><circle cx="142" cy="135" r="5"/><circle cx="226" cy="194" r="5"/>
</g>
<g fill="var(--color-signal)">
<path d="M189 72l6 6-6 6-6-6zM203 128l7 7-7 7-7-7zM334 187l7 7-7 7-7-7z"/>
</g>
<g font-family="var(--font-read,system-ui,sans-serif)">
<text x="22" y="28" font-size="17" font-weight="600" fill="var(--color-bright)">When a correction changes the score</text>
<text x="22" y="50" font-size="14.5" fill="var(--color-muted)">Estimated chance of a qualifying overpayment</text>
<text x="42" y="83" font-size="14.5" fill="var(--color-muted)">Without the flag</text>
<text x="201" y="83" font-size="14.5" fill="var(--color-muted)">With the flag</text>
<text x="22" y="140" font-size="14" fill="var(--color-bright)">Example A</text>
<text x="22" y="199" font-size="14" fill="var(--color-bright)">Example B</text>
<text x="142" y="123" font-size="14.5" text-anchor="middle" fill="var(--color-muted)">10%</text>
<text x="203" y="123" font-size="15" text-anchor="middle" fill="var(--color-signal)">≈ 25%</text>
<text x="226" y="182" font-size="14.5" text-anchor="middle" fill="var(--color-muted)">30%</text>
<text x="334" y="182" font-size="15" text-anchor="middle" fill="var(--color-signal)">≈ 56%</text>
<text x="100" y="241" font-size="14.5" text-anchor="middle" fill="var(--color-muted)">0%</text>
<text x="184" y="241" font-size="14.5" text-anchor="middle" fill="var(--color-muted)">20%</text>
<text x="268" y="241" font-size="14.5" text-anchor="middle" fill="var(--color-muted)">40%</text>
<text x="352" y="241" font-size="14.5" text-anchor="middle" fill="var(--color-muted)">60%</text>
</g>
</svg>
<figcaption>DMDE 2026, post-prefill calculation. Hypothetical examples, rounded to the nearest percentage point. <a href="#source-S01">S01</a> <a href="#source-S02">S02</a>.</figcaption>
</figure>

The model also takes account of income and repeated moves on and off the RSA. The CNAF says it excluded nationality, gender and place of residence. Receipt of disability benefits was considered and left out of the final models. The agency’s technical note says it trained the model on **12,000 records** from surveys in which claims were randomly selected for verification. That gave it a sample drawn independently of previous risk rankings. [S01](#source-S01) [S02](#source-S02) [S03](#source-S03)

## The scores give staff a list to work from

The CNAF’s headline figure of **less than 1%** is a share of **31.5 million checks in 2024**. Most were automated comparisons across databases. The model then in use prompted **166,000 checks**. Looking just at documentary reviews and visits conducted by staff, the CNAF puts the share at **6.5%**. Both figures refer to the previous model. One measures its share of all verification activity, the other its share of checks run by staff. [S01](#source-S01) [S03](#source-S03)

The CNAF says a member of staff initiates each review. France’s public services ombudsman, the Defender of Rights, looked at how local offices make that decision. Managers deciding on visits can exercise judgment after seeing the ranking and take travel logistics into account. Documentary reviews generally cover every case on the final list, with some exceptions for claims that have already been checked. The scope for discretion varies with how the office reviews the claim. A review can confirm entitlement, find that the claimant is owed money or uncover an overpayment to be repaid. A finding of fraud follows a separate procedure. [S01](#source-S01) [S04](#source-S04) [S09](#source-S09)

## The same groups still rank high in simulations

The CNAF acknowledges that households on low incomes are more likely to be flagged than better-off households. It points to the rules for calculating benefits. Low and irregular income can complicate the calculation, while a household with no income to report leaves less room for error on that point. Advocacy groups argue that the targeting is disproportionate and leads to indirect discrimination. They asked France’s highest administrative court, the Conseil d’État, to overturn the CNAF’s refusal to stop the practice. Their January 30, 2026 submission also examines the new version. [S01](#source-S01) [S06](#source-S06)

One of the groups, La Quadrature du Net, cites an internal CNAF study submitted in the case. In the comparisons the group reports, RSA recipients made up **13%** of claimants in 2024 and **39% to 41%** of the group with the **5%** highest scores in simulations of the new model. The corresponding figures for single mothers were **14%** and **37% to 40%**. The figures describe how the simulated rankings were divided. Counting checks by claimant group requires data on the cases local offices actually selected. [S06](#source-S06) [S07](#source-S07)

Minutes from the CNAF’s ethics committee give another comparison. Single-parent households accounted for **43%** of the claims in the highest-scoring **5%** under the old model. Their share was the same in the new calculation for the period before prefilling. In the calculation after prefilling their share fell to **40%**. The committee asked the agency to track actual reviews once the new model went live. [S13](#source-S13)

The CNAF’s technical note calls for precisely that monitoring, as well as a comparison with random selection and a count of how many high-scoring cases were left unchecked. The Defender of Rights also recommends measuring the model’s mistakes by group. Those figures could show how well the system finds the overpayments it was built to detect and which households bear the burden of reviews that do not find the overpayment the model was designed to detect. [S01](#source-S01) [S04](#source-S04)

## When a letter arrives

According to the Defender of Rights, a woman who underwent a check in February 2018 had her benefits suspended during the investigation. The findings reached her eleven months after the check. Her local office said she had failed to report payments from her mother. The Defender of Rights challenged the finding of fraud. In July 2024, the Bayonne court upheld the recovery orders. It found the agency had failed to establish deliberate deception and cited repeated omissions and the instructions on the declaration form. [S08](#source-S08)

In another case, a CAF concluded that an RSA claimant had resumed his relationship with his former partner. The Defender of Rights found they shared the costs of a house they jointly owned and occupied separate living spaces. After a second visit, the CAF withdrew the repayment demand and penalty and restored his RSA. In both cases the records describe the review and challenge. The records leave the trigger for the initial check in each case unknown. [S08](#source-S08) [S15](#source-S15)

Claimants can ask their local office why their case was selected and which records it relied on. They can contact their office or the CNAF’s data protection officer to seek access to personal data or have inaccurate information corrected. When an individual decision relies in whole or in part on an algorithm, French administrative law requires an explicit notice. On request, the agency must provide key details of the process, subject to legally protected confidentiality. The Defender of Rights recommends informing claimants when an algorithm is used to select their case. For a challenge to a repayment demand or a penalty, the notice specifies the procedure and deadline, which vary with the type of decision and benefit. [S04](#source-S04) [S05](#source-S05) [S09](#source-S09)

In a written question published on December 24, Senator Dominique Santoni asked the government when it would issue regulations under a law passed in June to combat tax and benefits fraud. She focused in part on expanded access to data for local government staff who check RSA claims. That process is separate from DMDE. It raises a question families know well. When an agency gets more data to check a claim, how much information does the claimant get to set the record straight? [S11](#source-S11) [S12](#source-S12)

## Limits of this investigation

The published code lets us verify the direction and size of the effect of one input in the model. The CNAF’s documents differ in how they describe the threshold for qualifying corrections. The separate program that classifies them was unavailable for inspection. The public material also lacks individual training records and a breakdown of actual 2026 reviews by claimant group. The simulation figures come from the claimants in the legal challenge, who attribute them to an internal CNAF study. As of December 28, the official public database of administrative court decisions returned no results for case **498440**. [S01](#source-S01) [S02](#source-S02) [S04](#source-S04) [S06](#source-S06) [S07](#source-S07) [S14](#source-S14)

**Related reading** · [Correcting the record in a debt collection case](/en/analysis/ai-debt-collection-4-correcting-the-record/).

## Sources

<ol class="sources-list" role="list">
<li id="source-S01">
<span class="source-meta">S01 · CNAF · Published: 2026-01-15 · Accessed: 2026-12-28</span>
<a href="https://www.caf.fr/sites/default/files/medias/cnaf/Note_explicative_datamining.pdf" target="_blank" rel="noopener noreferrer">Technical note on the DMDE 2026 model</a>
<details><summary>Passages and scope</summary><p>Page 3 gives the 2024 check figures. Pages 4–9 cover the policy changes, training data, target and overlapping models. Pages 11 and 19 cover corrections. Pages 14–15 set out proposed monitoring.</p></details>
</li>
<li id="source-S02">
<span class="source-meta">S02 · CNAF · Published: 2026-01-15 · Accessed: 2026-12-28</span>
<a href="https://www.caf.fr/professionnels/etudes-et-international/donnees-et-outils/modele-de-datamining-donnees-entrantes" target="_blank" rel="noopener noreferrer">Variables and programs used to calculate the score</a>
<details><summary>Passages and scope</summary><p>The page lists four code exports. In <a href="https://www.caf.fr/sites/default/files/medias/cnaf/Professionnels/Etudes_statistiques/modele_datamaning/Programme_3_modele_avec_pre-remplissage.html" target="_blank" rel="noopener noreferrer">Program 3</a>, the baseline correction category contributes zero and the flagged category adds about 1.079 to the total. The scoring section applies the logistic function. Program 3 covers the period after prefilling.</p></details>
</li>
<li id="source-S03">
<span class="source-meta">S03 · CNAF · Published: 2026-01-15 · Accessed: 2026-12-28</span>
<a href="https://www.caf.fr/professionnels/presse/publications/transparence-et-garanties-ethiques-autour-de-l-algorithme-d-appui-aux-controles-des-caf" target="_blank" rel="noopener noreferrer">Press briefing on the new screening model</a>
<details><summary>Passages and scope</summary><p>Press pack, pp. 6–9, on how checks are counted, the variables excluded and the CNAF’s position on staff discretion. Figures on p. 7 are for 2024.</p></details>
</li>
<li id="source-S04">
<span class="source-meta">S04 · Defender of Rights · Published: 2026-04-23 · Accessed: 2026-12-28</span>
<a href="https://www.defenseurdesdroits.fr/sites/default/files/2026-05/ddd_rapport_fraude-prestations-sociales-2026_20260430_0.pdf" target="_blank" rel="noopener noreferrer">The industrialisation of welfare fraud detection</a>
<details><summary>Passages and scope</summary><p>Report announced on April 23. See pp. 13–14 for selection practices and national instructions, pp. 24–28 for claimant notice, pp. 34–40 for targeting effects and fairness measures, and pp. 44–46 for notices and appeals.</p></details>
</li>
<li id="source-S05">
<span class="source-meta">S05 · Légifrance · Publication date not stated · Accessed: 2026-12-28</span>
<a href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000033205535" target="_blank" rel="noopener noreferrer">Disclosure requirements under Article L. 311-3-1 of France’s administrative relations code</a>
<details><summary>Passages and scope</summary><p>Provision in force since October 9, 2016. <a href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000034195881" target="_blank" rel="noopener noreferrer">Article R. 311-3-1-2</a> specifies the information to be disclosed. The rules apply to individual decisions based on an algorithmic process, subject to the exception in L. 311-5.</p></details>
</li>
<li id="source-S06">
<span class="source-meta">S06 · Applicants in the Conseil d’État case · Version: 2026-01-30 · Accessed: 2026-12-28</span>
<a href="https://www.laquadrature.net/wp-content/uploads/sites/8/2026/02/08_LQDN_Cnaf_Observations.pdf" target="_blank" rel="noopener noreferrer">Applicants’ submission in Conseil d’État case 498440</a>
<details><summary>Passages and scope</summary><p>Submission dated January 30 and published by the applicants in February. Opening page and pp. 12–18 describe the challenge and the argument concerning the new model. Exhibit 22 is listed. The submission states one side’s case.</p></details>
</li>
<li id="source-S07">
<span class="source-meta">S07 · La Quadrature du Net · Published: 2026-02-26 · Accessed: 2026-12-28</span>
<a href="https://www.laquadrature.net/2026/02/26/notation-des-allocataires-la-cnaf-publie-son-code-mais-omet-lessentiel/" target="_blank" rel="noopener noreferrer">Advocacy group’s account of simulations attributed to the CNAF</a>
<details><summary>Passages and scope</summary><p>The section on persistent targeting gives comparisons for RSA recipients and single mothers. It attributes these figures to an internal CNAF study. La Quadrature is a party to the case.</p></details>
</li>
<li id="source-S08">
<span class="source-meta">S08 · Defender of Rights and Bayonne court · Version: 2024-07-05 · Accessed: 2026-12-28</span>
<a href="https://juridique.defenseurdesdroits.fr/index.php?id=51449&amp;lvl=notice_display&amp;opac_view=-1" target="_blank" rel="noopener noreferrer">July 5, 2024 judgment on a challenge to CAF recovery orders</a>
<details><summary>Passages and scope</summary><p>Judgment date, consulted through the Defender of Rights catalogue and case summary. Its <a href="https://juridique.defenseurdesdroits.fr/doc_num.php?explnum_id=22186" target="_blank" rel="noopener noreferrer">observations of March 27, 2024</a>, pp. 1–3, trace the check, suspension and claimant’s subsequent steps. They express a view that differs from the court’s ruling.</p></details>
</li>
<li id="source-S09">
<span class="source-meta">S09 · CAF · Publication date not stated · Accessed: 2026-12-28</span>
<a href="https://www.caf.fr/allocataires/actualites/la-caf-et-vous/tout-savoir-sur-les-controles-la-caf" target="_blank" rel="noopener noreferrer">The CAF’s guide to reviews and claimant rights</a>
<details><summary>Passages and scope</summary><p>Sections on how checks proceed and their possible outcomes. The <a href="https://www.caf.fr/allocataires/la-caf-et-vos-donnees-personnelles" target="_blank" rel="noopener noreferrer">CAF personal data guide</a> explains how to request access or correction from a local office or the data protection officer.</p></details>
</li>
<li id="source-S10">
<span class="source-meta">S10 · CAF · Publication date not stated · Accessed: 2026-12-28</span>
<a href="https://caf.fr/professionnels/actualites/retrouvez-ici-toutes-les-questions-reponses-liees-aux-declarations-trimestrielles-pre-remplies" target="_blank" rel="noopener noreferrer">Frequently asked questions on prefilled quarterly declarations</a>
<details><summary>Passages and scope</summary><p>Explains how to check prefilled income, make corrections and attach evidence. The March 2025 national rollout is dated in the technical note (S01).</p></details>
</li>
<li id="source-S11">
<span class="source-meta">S11 · Official Journal of France · Published: 2026-06-26 · Accessed: 2026-12-28</span>
<a href="https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000054309429" target="_blank" rel="noopener noreferrer">June 25, 2026 law on tax and benefits fraud</a>
<details><summary>Passages and scope</summary><p>Article 3 concerns data access for checks and addresses local government staff. The <a href="https://www.senat.fr/application-des-lois/pjl25-024.html" target="_blank" rel="noopener noreferrer">Senate’s November 30 tracker</a> distinguishes the law from the regulations still to be issued.</p></details>
</li>
<li id="source-S12">
<span class="source-meta">S12 · French Senate · Published: 2026-12-24 · Accessed: 2026-12-28</span>
<a href="https://www.senat.fr/questions/base/2026/qSEQ261211380.html" target="_blank" rel="noopener noreferrer">Dominique Santoni’s written question on delayed regulations</a>
<details><summary>Passages and scope</summary><p>Question 11380 on implementation of the June law, including municipal-level and departmental checks of RSA eligibility. It addresses enforcement powers and identifies no change to the DMDE model.</p></details>
</li>
<li id="source-S13">
<span class="source-meta">S13 · CNAF · Version: 2025-11-20 · Accessed: 2026-12-28</span>
<a href="https://www.caf.fr/sites/default/files/medias/cnaf/Professionnels/Nous_connaitre/comite_d_ethique/041125_CR_GT_comite_ethique.pdf" target="_blank" rel="noopener noreferrer">Minutes of the ethics committee working group, November 4, 2025</a>
<details><summary>Passages and scope</summary><p>Pages 4–5 compare single-parent households’ share of the highest scoring claims and discuss monitoring after rollout.</p></details>
</li>
<li id="source-S14">
<span class="source-meta">S14 · French administrative courts · Publication date not stated · Accessed: 2026-12-28</span>
<a href="https://opendata.justice-administrative.fr/recherche" target="_blank" rel="noopener noreferrer">Public administrative court decisions database</a>
<details><summary>Passages and scope</summary><p>A search by case number 498440 yielded no results on the access date. The database covers published decisions.</p></details>
</li>
<li id="source-S15">
<span class="source-meta">S15 · Defender of Rights · Published: 2024-09-02 · Accessed: 2026-12-28</span>
<a href="https://juridique.defenseurdesdroits.fr/index.php?id=51848&amp;lvl=notice_display" target="_blank" rel="noopener noreferrer">Settlement RA-2024-076 over a claimant’s presumed return to living as a couple</a>
<details><summary>Passages and scope</summary><p>The ombudsman’s case summary describes the second visit, withdrawal of the repayment demand and penalty, and the restoration of RSA entitlement.</p></details>
</li>
</ol>
