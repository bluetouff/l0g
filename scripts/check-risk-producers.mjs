import { constants } from 'node:fs';
import { lstat, open, readlink, realpath } from 'node:fs/promises';
import { isAbsolute, relative, resolve, sep } from 'node:path';
import { auditRiskFlow, githubAnnotation, renderRiskAuditMarkdown } from './risk-producer-audit.mjs';

const URLS = {
  aggregate: process.env.L0G_RISK_URL || 'https://l0g.fr/risk.json',
  eu: process.env.L0G_EU_URL || 'https://euro.l0g.fr/snapshot.json',
  yen: process.env.L0G_YEN_URL || 'https://yct.l0g.fr/data.json',
  energy: process.env.L0G_ENERGY_URL || 'https://energie.l0g.fr/snapshot.json',
  debt: process.env.L0G_DEBT_URL || 'https://debt.l0g.fr/latest.json',
  confluence: process.env.L0G_CONFLUENCE_URL || 'https://l0g.fr/confluence.json',
  rawHistory: process.env.L0G_RAW_HISTORY_URL || 'https://l0g.fr/api/v1/history.ndjson',
  canonicalHistory: process.env.L0G_CANONICAL_HISTORY_URL || 'https://l0g.fr/api/v1/signals/history.json',
  currentSignals: process.env.L0G_CURRENT_SIGNALS_URL || 'https://l0g.fr/api/v1/signals/current.json',
};

class CollectionError extends Error {}

async function get(source, type = 'json') {
  const url = source === 'yenStatus' ? new URL('status.json', URLS.yen) : URLS[source];
  let response;
  try {
    response = await fetch(url, {
      signal: AbortSignal.timeout(20_000),
      redirect: 'error',
      headers: { accept: type === 'json' ? 'application/json' : 'application/x-ndjson', 'user-agent': 'l0g-risk-flow-monitor/1.0' },
    });
  } catch {
    throw new CollectionError(`${source} indisponible`);
  }
  if (!response.ok) throw new CollectionError(`${source} HTTP ${response.status}`);
  try {
    if (type === 'json') return await response.json();
    const lines = (await response.text()).split('\n').filter(Boolean);
    return lines.length ? JSON.parse(lines.at(-1)) : null;
  } catch {
    throw new CollectionError(`${source}, réponse invalide`);
  }
}

async function appendSummary(summary) {
  const { GITHUB_ACTIONS, GITHUB_STEP_SUMMARY: file, RUNNER_TEMP: root } = process.env;
  if (GITHUB_ACTIONS !== 'true' || !root || !isAbsolute(root) || !isAbsolute(file)) {
    throw new Error('Contexte GitHub Actions invalide');
  }
  if (Buffer.byteLength(summary, 'utf8') > 100_000) throw new Error('Résumé GitHub trop volumineux');

  const local = relative(root, file);
  if (!local || isAbsolute(local) || local === '..' || local.startsWith(`..${sep}`)) {
    throw new Error('Résumé hors du répertoire temporaire GitHub');
  }
  const path = resolve(await realpath(root), local);
  // Le runner a déjà créé le fichier. Ouvrir sans le créer ni le tronquer,
  // puis contrôler et écrire sur le même descripteur.
  const handle = await open(path, constants.O_WRONLY | constants.O_APPEND | constants.O_NOFOLLOW | constants.O_NONBLOCK);
  try {
    const stat = await handle.stat();
    // Sur le runner Linux, vérifier le chemin du fichier effectivement ouvert,
    // y compris si un répertoire parent a été remplacé.
    const openedPath = process.platform === 'linux'
      ? await readlink(`/proc/self/fd/${handle.fd}`)
      : await realpath(path);
    if (!stat.isFile() || stat.nlink !== 1 || openedPath !== path) {
      throw new Error('Destination du résumé GitHub invalide');
    }
    const current = await lstat(path);
    if (!current.isFile() || current.nlink !== 1 || stat.dev !== current.dev || stat.ino !== current.ino) {
      throw new Error('Fichier de résumé GitHub modifié');
    }
    await handle.writeFile(summary, 'utf8');
  } finally {
    await handle.close();
  }
}

async function collect() {
  const [aggregate, eu, yen, yenStatus, energy, debt, confluence, rawLast, canonicalHistory, currentSignals] = await Promise.all([
    get('aggregate'), get('eu'), get('yen'), get('yenStatus'), get('energy'), get('debt'),
    get('confluence'), get('rawHistory', 'ndjson'), get('canonicalHistory'), get('currentSignals'),
  ]);
  return auditRiskFlow({ aggregate, eu, yen, yenStatus, energy, debt, confluence, rawLast, canonicalHistory, currentSignals });
}

let report;
try {
  report = await collect();
} catch (error) {
  const reason = error instanceof CollectionError ? error.message : 'données invalides';
  report = {
    checkedAt: new Date().toISOString(),
    ok: false,
    errors: [`collecte impossible: ${reason}`],
    warnings: [],
    summary: {},
  };
}

console.log(JSON.stringify(report, null, 2));
for (const error of report.errors) console.error(githubAnnotation('error', error));
for (const warning of report.warnings) console.error(githubAnnotation('warning', warning));
if (!report.ok) process.exitCode = 1;
if (process.env.GITHUB_STEP_SUMMARY) {
  try {
    await appendSummary(renderRiskAuditMarkdown(report));
  } catch {
    console.error(githubAnnotation('error', 'Écriture du résumé GitHub impossible'));
    process.exitCode = 1;
  }
}
