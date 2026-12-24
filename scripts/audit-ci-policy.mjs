import { readdir, readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { preflightScripts, verificationScripts } from './run-build-checks.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const workflowsDir = join(root, '.github', 'workflows');
const rootPackage = JSON.parse(await readFile(join(root, 'package.json'), 'utf8'));

function requireCondition(condition, message) {
  if (!condition) throw new Error(`CI policy: ${message}`);
}

const workflowNames = (await readdir(workflowsDir))
  .filter((name) => name.endsWith('.yml') || name.endsWith('.yaml'))
  .sort();
const workflows = new Map(
  await Promise.all(
    workflowNames.map(async (name) => [
      name,
      await readFile(join(workflowsDir, name), 'utf8'),
    ]),
  ),
);

for (const [name, source] of workflows) {
  const actionRefs = [...source.matchAll(/\buses:\s+([^\s#]+)/g)].map((match) => match[1]);
  const mutableRefs = actionRefs.filter((reference) => !/@[0-9a-f]{40}$/i.test(reference));
  requireCondition(
    mutableRefs.length === 0,
    `${name}: actions non épinglées sur un SHA immuable (${mutableRefs.join(', ')})`,
  );

  const checkoutCount = actionRefs.filter((reference) => reference.startsWith('actions/checkout@')).length;
  const hardenedCheckoutCount = (source.match(/persist-credentials:\s*false/g) || []).length;
  requireCondition(
    checkoutCount === hardenedCheckoutCount,
    `${name}: chaque checkout doit désactiver la persistance des credentials`,
  );
}

const scheduled = [...workflows]
  .filter(([, source]) => /^\s*schedule:\s*$/m.test(source) || /^\s*cron:\s*/m.test(source))
  .map(([name]) => name);
requireCondition(
  scheduled.length === 2
    && scheduled[0] === 'risk-producers.yml'
    && scheduled[1] === 'weekly-edition.yml',
  `seuls risk-producers.yml et weekly-edition.yml peuvent être récurrents, trouvé dans ${scheduled.join(', ') || 'aucun'}`,
);

const weekly = workflows.get('weekly-edition.yml') || '';
requireCondition(weekly.includes("cron: '30 6,7 * * 0'"), 'la double fenêtre UTC de l’Hebdo doit couvrir le changement d’heure parisien');
requireCondition(weekly.includes("if: github.repository == 'bluetouff/l0g'"), 'le cron Hebdo doit être borné au dépôt canonique');
requireCondition(weekly.includes('timeout-minutes: 10'), 'le cron Hebdo doit conserver sa limite de 10 minutes');
requireCondition(weekly.includes('contents: write') && weekly.includes('actions: write'), 'le cron Hebdo doit déclarer ses deux permissions minimales');
requireCondition(weekly.includes('npm run weekly:update'), 'le cron Hebdo doit utiliser le générateur versionné');
requireCondition(weekly.includes('npm run test:hebdo') && weekly.includes('npm run test:secrets'), 'le cron Hebdo doit valider le produit et les secrets avant commit');
requireCondition(weekly.includes('git add -- src/config/weekly-editions.generated.json'), 'le cron Hebdo ne doit indexer que le registre généré');
requireCondition(weekly.includes('gh workflow run build.yml') && weekly.includes('--ref main'), 'le cron Hebdo doit déclencher la chaîne de release signée');
requireCondition(!weekly.includes('pull_request_target:'), 'le cron Hebdo ne doit pas être exposé à pull_request_target');
requireCondition(rootPackage.scripts?.['weekly:update']?.includes('generate-weekly-editions.mjs --write'), 'le script weekly:update doit rester explicite');

const build = workflows.get('build.yml') || '';
requireCondition(
  build.includes('node scripts/publish-static-assets.mjs release publish')
    && !build.includes('bash deploy/prepare-static-transport.sh release publish')
    && build.includes('release/l0g-site.tar.gz')
    && build.includes('release/l0g-site.tar.gz.sigstore.jsonl'),
  'le transport doit publier les assets hors Git sans remplacer l’attestation de l’archive entière',
);
requireCondition(build.includes('branches: [main]'), 'le build doit rester lié à main');
requireCondition(build.includes('pull_request:'), 'le vrai build doit valider les pull requests avant fusion');
requireCondition(build.includes('workflow_dispatch:'), 'le build manuel doit rester disponible');
const job = (name) => build.match(new RegExp(`^  ${name}:\\n[\\s\\S]*?(?=^  [a-z][a-z-]*:|$(?![\\s\\S]))`, 'm'))?.[0] || '';
const publicationJob = job('publish');
const buildJob = job('build');
const sourceJob = job('svg-source');
requireCondition(/^    timeout-minutes: 30$/m.test(buildJob), 'le build statique doit rester borné à 30 minutes');
requireCondition(/^    timeout-minutes: 20$/m.test(publicationJob), 'la publication signée doit rester bornée à 20 minutes');
requireCondition(
  build.includes("cancel-in-progress: ${{ github.event_name == 'pull_request' }}"),
  'les validations PR obsolètes doivent être annulées sans interrompre une publication main',
);
requireCondition(
  build.includes('mcp-server/package-lock.json'),
  'le cache npm doit couvrir le lockfile MCP',
);
requireCondition([buildJob, sourceJob].every(body => body.includes('shell: python3 -I scripts/watch-publication.py {0}') && body.includes('actions: read'))
  && !publicationJob.includes('watch-publication.py') && !build.includes('actions: write'),
  'la surveillance en lecture seule doit couvrir les calculs et préserver la publication atomique');
requireCondition(publicationJob.includes('/deploy/l0g-static-release.py')
  && publicationJob.includes('            release/site-manifest.json.gz\n')
  && buildJob.includes('python3 -I deploy/l0g-static-release.py prepare')
  && buildJob.includes('ENABLE_STATIC_DELTA: ${{ vars.L0G_STATIC_DELTA_ENABLED }}')
  && buildJob.includes('if test "$ENABLE_STATIC_DELTA" = \'1\'; then\n            git fetch --depth=1 --no-tags --filter=blob:none origin refs/heads/built')
  && buildJob.includes('members=(--no-recursion --null -T "$PWD/release/members.nul")'),
  'le transport différentiel doit attester le manifeste et limiter le paquet aux fichiers sélectionnés');
const packaging = buildJob.match(/^      - name: Package deterministic static release\n([\s\S]*?)(?=^      - name:)/mu)?.[1] ?? '';
requireCondition(
  packaging.includes('set -o pipefail')
    && packaging.includes('tar --sort=name --mtime="@${SOURCE_DATE_EPOCH}" --owner=0 --group=0 --numeric-owner')
    && /^            \| gzip -n -[1-9] > release\/l0g-site\.tar\.gz$/mu.test(packaging)
    && packaging.includes('sha256sum l0g-site.tar.gz > l0g-site.tar.gz.sha256'),
  'l’archive doit rester déterministe, contrôlée par SHA-256 et échouer en cas d’erreur du flux tar',
);
const validatePr = job('validate-pr-build');
const finalMainCheck = [
  '      - name: Require the current main commit before publication',
  '        run: |',
  '          test "$GITHUB_REF" = "refs/heads/main"',
  '          git fetch --no-tags origin main:refs/remotes/origin/main',
  '          test "$GITHUB_SHA" = "$(git rev-parse refs/remotes/origin/main)"',
].join('\n');
const finalMainPosition = publicationJob.indexOf(finalMainCheck + '\n');
requireCondition(
  finalMainPosition >= 0 && finalMainPosition < publicationJob.indexOf('uses: actions/download-artifact@'),
  'le publisher doit confirmer la révision de main avant de consommer et attester les artefacts',
);
requireCondition(
  rootPackage.scripts?.['build:preflight'] === 'node scripts/run-build-checks.mjs preflight'
    && [buildJob, validatePr].every(body => /^          npm run build:preflight$/mu.test(body))
    && JSON.stringify([...preflightScripts].sort()) === JSON.stringify([
      'test:ci-policy', 'test:dependencies', 'test:deploy', 'test:editorial-protocol',
    ]),
  'les builds et les PR doivent exécuter le contrôle des dépendances et tous les contrats de publication',
);
requireCondition(
  build.includes('npm run build:ci') && rootPackage.scripts?.['build:verify']?.includes('npm run test:secrets')
    && rootPackage.scripts?.build?.includes('npm run build:verify')
    && rootPackage.scripts?.['build:ci']?.includes('npm run build:verify'),
  'le build doit analyser les secrets accidentels dans les sources et artefacts',
);
requireCondition(
  rootPackage.scripts?.['build:verify']?.includes('pagefind --site dist && node scripts/run-build-checks.mjs verify')
    && verificationScripts.some(([name, ...args]) => name === 'test:security' && args.length === 0),
  'le build doit vérifier la sécurité des artefacts après la génération de l’index de recherche',
);
requireCondition(
  publicationJob.includes('sparse-checkout-cone-mode: false')
    && ['scripts/stage-ci-release.mjs', 'scripts/black-box-archive.mjs',
      'scripts/black-box-contract.mjs', 'scripts/publish-static-assets.mjs',
      'src/lib/black-box-frame.mjs', 'src/lib/public-operations.mjs']
      .every(file => publicationJob.includes(`/${file}`)),
  'le publisher doit charger uniquement les scripts nécessaires à la vérification et au transport',
);
requireCondition(
  !/fetch-depth:\s*0/.test(build)
    && [buildJob, validatePr].every((body) => /fetch-depth:\s*1/.test(body)),
  'les builds doivent utiliser un checkout peu profond sans aspirer les historiques binaires',
);
const sitemapHistoryStep = [
  '      - name: Fetch source history for sitemap lastmod',
  '        run: |',
  '          test "$(git rev-parse HEAD)" = "$GITHUB_SHA"',
  '          if test "$(git rev-parse --is-shallow-repository)" = true; then',
  '            git fetch --no-tags --filter=blob:none --unshallow origin "$GITHUB_SHA"',
  '          fi',
  '          test "$(git rev-parse --is-shallow-repository)" = false',
].join('\n');
requireCondition(
  [buildJob, validatePr].every((body) => {
    const position = body.indexOf(sitemapHistoryStep);
    return position >= 0 && position < body.indexOf('npm run build:preflight');
  }),
  'le sitemap doit utiliser l’historique complet du seul SHA compilé, sans blobs historiques ni tags',
);
requireCondition(
  ['core.compression', 'pack.compression', 'pack.window', 'pack.depth']
    .every((key) => publicationJob.includes(`git config ${key} 0`))
    && publicationJob.includes('git push --progress -f'),
  'le transport gzip doit éviter recompression et recherche de deltas et rendre sa progression visible',
);
requireCondition(
  validatePr.includes("if: github.event_name == 'pull_request'") && validatePr.includes('contents: read') && /^    timeout-minutes: 30$/m.test(validatePr),
  'la validation PR doit être bornée à 30 minutes et en lecture seule',
);
requireCondition(
  validatePr.includes('ref: black-box-archive') && validatePr.includes('persist-credentials: false'),
  'la validation PR doit monter les preuves Black Box sans conserver de credentials',
);
requireCondition(
  validatePr.includes('npm run check') && validatePr.includes('npm run build:ci'),
  'la validation PR doit exécuter les contrôles Astro et le build complet',
);
requireCondition(
  sourceJob.includes('npm run test:inline-svg:source') && sourceJob.includes('contents: read')
    && !sourceJob.includes('needs:') && !buildJob.includes('needs:'),
  'les suites SVG source et le build doivent rester indépendants et en parallèle',
);
const policyCommand = rootPackage.scripts['test:ci-policy'] ?? '';
const sourceStrategy = sourceJob.match(/^    strategy:\n((?: {6,}[^\n]*\n)+)/mu)?.[1];
const sourceScript = sourceJob.match(/^        run: (.+)$/mu)?.[1];
requireCondition(
  sourceStrategy === "      fail-fast: false\n      matrix:\n        shard: ['1/2', '2/2']\n"
    && sourceScript === 'npm run test:inline-svg:source -- --shard "$SVG_SHARD"'
    && /^node --test(?: scripts\/[a-z0-9-]+\.test\.mjs)+ && node scripts\/audit-ci-policy\.mjs$/u.test(policyCommand)
    && policyCommand.split(' ').includes('scripts/svg-test-suites.test.mjs')
    && /^          SVG_SHARD: \$\{\{ matrix\.shard \}\}$/mu.test(sourceJob)
    && !/^\s*(?:if|continue-on-error):/mu.test(sourceJob),
  'les deux partitions SVG fixes doivent toutes être exécutées et obligatoires',
);
requireCondition(
  publicationJob.includes('needs: [build, svg-source]')
    && !publicationJob.includes('always()') && !publicationJob.includes('continue-on-error')
    && publicationJob.includes('node scripts/stage-ci-release.mjs restore')
    && publicationJob.includes('artifact-ids: ${{ needs.build.outputs.artifact-id }}')
    && publicationJob.includes('L0G_CI_BUILD_ATTEMPT: ${{ needs.build.outputs.build-attempt }}'),
  'la publication doit attendre tous les tests et revérifier le transfert de release',
);
const prGate = job('validate-pr');
requireCondition(
  prGate.includes('needs: [validate-pr-build, svg-source]')
    && prGate.includes('always()') && prGate.includes('needs.validate-pr-build.result')
    && prGate.includes('needs.svg-source.result')
    && prGate.includes('test "$BUILD_RESULT" = success && test "$SVG_RESULT" = success'),
  'le check PR historique doit échouer si une des deux suites parallèles échoue',
);
requireCondition(
  !/contents: write|id-token: write|attestations: write/.test(buildJob + sourceJob + validatePr)
    && publicationJob.includes('contents: write') && publicationJob.includes('id-token: write'),
  'seul le job final peut obtenir les droits de publication et attestation',
);
requireCondition(
  buildJob.includes("L0G_APPEND_BLACK_BOX_FRAME: '1'")
    && buildJob.includes('BLACK_BOX_COMPUTED_AT: ${{ env.L0G_BUILD_TIMESTAMP }}')
    && !build.includes('npx astro build') && !build.includes('black-box-archive.mjs append')
    && rootPackage.scripts?.['build:ci']?.split('astro build').length === 2,
  'le build doit préparer sa frame une seule fois avant le rendu Astro unique',
);
requireCondition(
  rootPackage.scripts?.build === 'npm run build:prepare && node scripts/incremental-cache.mjs prepare && astro build && npm run test:inline-svg && npm run build:verify && node scripts/incremental-cache.mjs seal'
    && rootPackage.scripts?.['build:ci'] === 'npm run prebuild && npm run build:prepare && node scripts/check-current-publication.mjs && node scripts/incremental-cache.mjs prepare && astro build && node scripts/check-current-publication.mjs && npm run test:inline-svg:rendered && npm run build:verify && node scripts/check-current-publication.mjs && node scripts/incremental-cache.mjs seal'
    && rootPackage.scripts?.['test:inline-svg'] === 'node scripts/run-svg-tests.mjs'
    && rootPackage.scripts?.['test:inline-svg:source'] === 'node scripts/run-svg-tests.mjs --group source'
    && rootPackage.scripts?.['test:inline-svg:rendered'] === 'node scripts/run-svg-tests.mjs --group rendered',
  'les pipelines locaux et CI doivent conserver les mêmes contrôles complets',
);
requireCondition(
  rootPackage.scripts?.['test:incremental-cache'] === 'node --test scripts/incremental-cache.test.mjs'
    && rootPackage.scripts?.['build:prepare']?.includes('npm run test:incremental-cache'),
  'le build doit tester le repli sûr et l’intégrité du cache incrémental',
);

const cachePaths = [
  '.cache/astro-incremental/incremental-build.json', '.cache/astro-incremental/l0g-integrity.json',
  '.cache/astro-incremental/dist', '.cache/derived-assets',
];
const steps = (body) => body.split(/\n(?=      - )/u);
const cacheStep = (body) => steps(body).filter((step) => /^        id: publication_cache$/mu.test(step));
const pathsIn = (step) => step.match(/^          path: \|\n((?:            [^\n]+\n)+)/mu)?.[1]
  .trim().split('\n').map((line) => line.trim()) ?? [];
for (const [name, body] of [['build', buildJob], ['validate-pr-build', validatePr]]) {
  const restored = cacheStep(body);
  requireCondition(restored.length === 1 && restored[0].includes('actions/cache/restore@')
    && JSON.stringify(pathsIn(restored[0])) === JSON.stringify(cachePaths)
    && restored[0].includes("-editorial-v1-${{ hashFiles('package-lock.json') }}-${{ github.sha }}")
    && restored[0].includes("-editorial-v1-${{ hashFiles('package-lock.json') }}-"),
  `${name}: cache éditorial limité aux manifests et payloads privés vérifiables`);
}
const saved = steps(buildJob).filter((step) => step.includes('name: Save verified editorial build cache on canonical main only'));
requireCondition(saved.length === 1 && saved[0].includes('actions/cache/save@')
  && saved[0].includes("if: github.repository == 'bluetouff/l0g' && github.ref == 'refs/heads/main' && github.event_name != 'pull_request' && steps.publication_cache.outputs.cache-hit != 'true'")
  && saved[0].includes('key: ${{ steps.publication_cache.outputs.cache-primary-key }}')
  && JSON.stringify(pathsIn(saved[0])) === JSON.stringify(cachePaths)
  && buildJob.indexOf(saved[0]) > buildJob.indexOf('name: Transfer release to gated publisher')
  && !saved[0].includes('always()') && !saved[0].includes('continue-on-error'),
  'le cache éditorial doit être sauvé après validation, seulement sur main canonique');
requireCondition(
  !/path: public\/?(?:\s|$)/m.test(build)
    && buildJob.includes("if: github.ref == 'refs/heads/main' && steps.og_cache.outputs.cache-hit != 'true'")
    && !validatePr.includes('actions/cache/save@'),
  'le cache graphique doit exclure les snapshots publics et les écritures PR',
);

const productionInstalls = build
  .split('\n')
  .filter((line) => line.includes('npm ci') && line.includes('--omit=dev'));
requireCondition(
  productionInstalls.length === 2,
  `une installation MCP production est attendue par validation PR et publication, trouvé ${productionInstalls.length}`,
);

const codeql = workflows.get('codeql.yml') || '';
const codeqlBundleEndpoint = 'https://api.github.com/repos/github/codeql-action/releases/assets/692235033';
const codeqlDownloadSteps = steps(codeql.split(/\r?\n/u).join('\n'))
  .filter(body => body.split('\n')[0].trimStart() === '- name: Download verified CodeQL bundle');
const codeqlDownloadLines = codeqlDownloadSteps.length === 1
  ? codeqlDownloadSteps[0].split('\n').map(line => line.trimStart()) : [];
const codeqlCurlStarts = codeqlDownloadLines.flatMap((line, index) => line.startsWith('curl ') ? [index] : []);
// Bind the canonical operand to the existing bounded download command.
// Preserve YAML indentation and comments outside that command.
const codeqlBundleCommand = [
  "curl --proto '=https' --proto-redir '=https' --tlsv1.2 \\",
  "--fail --silent --show-error --location --retry 3 \\",
  "--connect-timeout 10 --max-time 300 --max-filesize 559484083 \\",
  "--header 'Accept: application/octet-stream' \\",
  "https://api.github.com/repos/github/codeql-action/releases/assets/692235033 \\",
  "--output \"$bundle\""
];
const codeqlBundleLine = codeqlDownloadLines[codeqlCurlStarts[0] + 4];
const codeqlBundleUrl = codeqlBundleLine === codeqlBundleCommand[4]
  ? new URL(codeqlBundleLine.slice(0, -2)) : null;
const canonicalCodeqlBundle = codeqlDownloadSteps.length === 1 && codeqlCurlStarts.length === 1
  && codeqlBundleCommand.every((line, offset) => codeqlDownloadLines[codeqlCurlStarts[0] + offset] === line)
  && codeqlBundleUrl?.href === codeqlBundleEndpoint
  && codeqlBundleUrl.protocol === 'https:' && codeqlBundleUrl.hostname === 'api.github.com'
  && codeqlBundleUrl.port === '' && codeqlBundleUrl.username === '' && codeqlBundleUrl.password === ''
  && codeqlBundleUrl.pathname === '/repos/github/codeql-action/releases/assets/692235033'
  && codeqlBundleUrl.search === '' && codeqlBundleUrl.hash === '';
requireCondition(
  canonicalCodeqlBundle
    && codeql.includes("--header 'Accept: application/octet-stream'")
    && codeql.includes("--proto '=https' --proto-redir '=https' --tlsv1.2")
    && codeql.includes('--fail --silent --show-error --location --retry 3')
    && /--connect-timeout 10 --max-time 300 --max-filesize [1-9][0-9]*/.test(codeql)
    && /printf '%s  %s\\n' '[a-f0-9]{64}' "\$bundle" \| sha256sum --check --strict/.test(codeql),
  'le bundle CodeQL officiel doit être téléchargé en HTTPS, borné et vérifié par SHA-256',
);
const codeqlBundle = codeql.match(/bundle="\$\{RUNNER_TEMP\}\/([^"/]+\.tar\.zst)"/);
requireCondition(
  codeqlBundle && codeql.includes(`tools: \${{ runner.temp }}/${codeqlBundle[1]}`),
  'CodeQL doit analyser avec le bundle local vérifié',
);
requireCondition(codeql.includes('pull_request:'), 'CodeQL doit rester actif sur les pull requests');
requireCondition(codeql.includes('push:'), 'CodeQL doit rester actif sur les changements de code');
requireCondition(
  codeql.includes('queries: security-extended'),
  'la suite CodeQL security-extended doit rester active',
);
requireCondition(
  codeql.includes('cancel-in-progress: true'),
  'CodeQL doit annuler les analyses devenues obsolètes',
);

const risk = workflows.get('risk-producers.yml') || '';
requireCondition(risk.includes('workflow_dispatch:'), 'le contrôle risque manuel doit rester disponible');
requireCondition(risk.includes('paths:'), 'le contrôle risque doit rester lié à ses fichiers métier');
requireCondition(risk.includes("cron: '17 * * * *'"), 'le contrôle risque doit rester horaire à la minute 17');
requireCondition(risk.includes("if: github.repository == 'bluetouff/l0g'"), 'le cron risque doit être borné au dépôt canonique');
requireCondition(risk.includes('permissions:\n  contents: read'), 'le contrôle risque doit rester strictement en lecture seule');
requireCondition(risk.includes('timeout-minutes: 5'), 'le contrôle risque doit conserver sa limite de 5 minutes');
requireCondition(
  risk.includes('cancel-in-progress: true'),
  'les contrôles risque obsolètes doivent être annulés',
);
requireCondition(
  /Probe deployed producers[\s\S]*?if: github\.event_name == 'workflow_dispatch' \|\| github\.event_name == 'schedule'[\s\S]*?node scripts\/check-risk-producers\.mjs/.test(risk),
  'le push doit valider le contrat sans sonder une production pas encore activée',
);

const mcpRelease = workflows.get('publish-mcp.yml') || '';
const mcpBuild = mcpRelease.match(/^  build:\n[\s\S]*?(?=^  [a-z][a-z-]*:|$(?![\s\S]))/m)?.[0] || '';
requireCondition(/^    timeout-minutes: 30$/m.test(mcpBuild), 'le build MCP doit rester borné à 30 minutes');
requireCondition(
  mcpRelease.includes('npm run test:dependencies'),
  'la release MCP doit réauditer ses dépendances avant publication',
);

process.stdout.write(
  `CI policy OK: ${workflowNames.length} workflows, crons Hebdo et risque bornés, contrôles sécurité et métier ciblés.\n`,
);
