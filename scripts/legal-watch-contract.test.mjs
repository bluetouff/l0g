import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

test("publie les conditions Watch validées pour l’ouverture", async () => {
  const [terms, privacy, footer, eligibility] = await Promise.all([
    readFile(new URL("src/pages/cgv.astro", root), "utf8"),
    readFile(new URL("src/pages/rgpd.astro", root), "utf8"),
    readFile(new URL("src/components/SiteFooter.astro", root), "utf8"),
    readFile(new URL("src/config/watch-terms.ts", root), "utf8"),
  ]);

  assert.match(
    terms,
    /data-l0gwatch-commercial-terms=\{commercialReady \? 'ready-v1' : 'blocked-v1'\}/,
  );
  assert.ok(terms.includes("import { consumerMediatorContractActive, commercialReady } from '../config/watch-terms.ts'"));
  assert.match(eligibility, /const consumerMediatorContractActive = true/);
  assert.match(eligibility, /const salesActivationApproved = true/);
  assert.match(
    eligibility,
    /const commercialReady = consumerMediatorContractActive && salesActivationApproved/,
  );
  assert.match(terms, /Abonnements non disponibles/);
  assert.doesNotMatch(
    terms,
    /mentions signalées|coordonnées contractuelles complètes|L’ouverture reste bloquée/,
  );
  assert.match(terms, /12 €/);
  assert.match(terms, /120 €/);
  assert.match(terms, /\/\/ 01 service et prix/);
  assert.match(terms, /\/\/ 02 commande, paiement et activation/);
  assert.match(terms, /\/\/ 03 opérateur et périmètre/);
  assert.match(
    terms,
    /href="#service"[\s\S]*href="#commande"[\s\S]*href="#operateur"/,
  );
  assert.ok(
    terms.indexOf('<section id="service"') <
      terms.indexOf('<section id="commande"') &&
      terms.indexOf('<section id="commande"') <
        terms.indexOf('<section id="operateur"') &&
      terms.indexOf('<section id="operateur"') <
        terms.indexOf('<section id="retractation"'),
    "l’opérateur doit être la troisième section",
  );
  assert.match(terms, /valable 30 jours/);
  assert.doesNotMatch(terms, /valable 30 minutes/);
  assert.match(terms, /TVA non applicable, article 293 B du CGI/);
  assert.match(terms, /5 rue de la Volaille, 28000 Chartres, France/);
  assert.match(terms, /Quatorze jours pour changer d’avis/);
  assert.match(terms, /remboursement intégral/);
  assert.match(terms, /Modèle de formulaire de rétractation/);
  assert.match(terms, /article L215-1-1/);
  assert.match(terms, /articles L224-25-12/);
  assert.match(terms, /médiateur de la consommation/);
  assert.match(terms, /Centre de la Médiation de la Consommation des Conciliateurs de/);
  assert.match(terms, /Justice \(CM2C\), 49 rue de Ponthieu, 75008 Paris/);
  assert.match(terms, /litiges@cm2c\.net/);
  assert.match(terms, /01 89 47 00 14/);
  assert.ok(terms.includes('https://www.cm2c.net/declarer-un-litige.php'));
  assert.match(terms, /https:\/\/watch\.l0g\.fr\/conditions/);
  assert.doesNotMatch(terms, /—/);

  assert.match(privacy, /Contribution volontaire via Stripe/);
  assert.match(privacy, /https:\/\/watch\.l0g\.fr\/confidentialite/);
  assert.match(privacy, /href="\/cgv\/"/);
  assert.match(privacy, /aucune base de données de comptes ni liste de diffusion/);

  assert.match(footer, /\['\/cgv\/', 'Conditions Watch', 'proof'\]/);
});

test('English Watch terms cover every section and refer to the authoritative French contract', async () => {
  const [terms, privacy, footer] = await Promise.all([
    readFile(new URL('src/pages/en/watch-terms/index.astro', root), 'utf8'),
    readFile(new URL('src/pages/en/privacy/index.astro', root), 'utf8'),
    readFile(new URL('src/components/EnglishFooter.astro', root), 'utf8'),
  ]);
  assert.ok(terms.includes("import { consumerMediatorContractActive, commercialReady } from '../../../config/watch-terms.ts'"));
  assert.ok(terms.includes('!commercialReady && ('));
  assert.ok(terms.includes('consumerMediatorContractActive ? ('));
  assert.ok(terms.includes('href="/cgv/" lang="fr" hreflang="fr"'));
  assert.match(terms, /for information only/);
  assert.match(terms, /authoritative terms/);
  assert.doesNotMatch(terms, /data-l0gwatch-commercial-terms/);
  assert.match(terms, /robots="noindex,follow"/);
  assert.equal(terms.split('class="legal-section"').length - 1, 10);
  for (const phrase of ['€12<', '€120<', 'Article 293 B', 'valid for 30 days', 'litiges@cm2c.net', 'https://www.cm2c.net/declarer-un-litige.php']) {
    assert.ok(terms.includes(phrase), phrase);
  }
  assert.ok(privacy.includes('href="/en/watch-terms/"'));
  assert.ok(footer.includes("href: '/en/privacy/'"));
  assert.ok(footer.includes("href: '/en/watch-terms/'"));
});
