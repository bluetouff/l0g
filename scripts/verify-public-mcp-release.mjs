#!/usr/bin/env node

function argument(name, fallback = null) {
  const index = process.argv.indexOf(name);
  return index >= 0 ? process.argv[index + 1] : fallback;
}

const production = 'https://l0g.fr/api/mcp/compact';
const endpoint = argument('--endpoint', production);
const expectedVersion = argument('--version');
const expectedSha = argument('--sha');
const attempts = Number.parseInt(argument('--attempts', '1'), 10);
const delayMs = Number.parseInt(argument('--delay-ms', '10000'), 10);
if (!expectedVersion || !expectedSha) throw new Error('--version et --sha sont requis');
if (!/^[0-9a-f]{40}$/i.test(expectedSha)) throw new Error('SHA attendu invalide');

async function request(method, params) {
  const response = await fetch(endpoint, {
    method: 'POST',
    redirect: 'error',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json, text/event-stream',
      'User-Agent': 'l0g-mcp-release-verifier/1',
    },
    body: JSON.stringify({
      jsonrpc: '2.0',
      id: 1,
      method,
      params,
    }),
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const payload = await response.json();
  if (payload.error || payload.result?.isError) throw new Error('Réponse MCP indisponible');
  return payload.result;
}

async function checkCurrentRisk() {
  const [response, result] = await Promise.all([
    fetch('https://l0g.fr/api/v1/risk.json', { redirect: 'error', signal: AbortSignal.timeout(15_000) }),
    request('tools/call', { name: 'get_risk_state', arguments: { mode: 'current' } }),
  ]);
  if (!response.ok) throw new Error(`API de risque HTTP ${response.status}`);
  const api = await response.json();
  const current = result?.structuredContent;
  const feed = api.confluence?.filingEvents;
  const observed = current?.confluence?.filingEvents;
  const age = Date.now() - Date.parse(api.snapshot);
  if (!(age >= 0 && age < 30 * 60_000) || api.snapshot !== current?.snapshot || current.asOf !== api.snapshot
      || current.generated !== api.generated || current.freshness?.generated !== api.generated
      || feed?.status !== 'ok' || !Number.isSafeInteger(feed.cursor) || feed.cursor < 1
      || !/^[0-9a-f]{32}$/.test(feed.streamId) || observed?.status !== 'ok'
      || observed.streamId !== feed.streamId || observed.cursor !== feed.cursor) {
    throw new Error('Décalage entre le connecteur, le relevé courant et le journal 13F');
  }
}

let lastError;
for (let attempt = 1; attempt <= attempts; attempt += 1) {
  try {
    const resource = await request('resources/read', { uri: 'l0g://mcp/server' });
    const server = JSON.parse(resource?.contents?.[0]?.text || '{}');
    if (server.version !== expectedVersion || server.sha !== expectedSha || server.shaStatus !== 'verified-hex' || server.releaseAttested !== true) {
      throw new Error(`vivant=${server.version || 'unknown'}@${server.sha || 'unknown'}, attested=${server.releaseAttested === true}, attendu=${expectedVersion}@${expectedSha}`);
    }
    if (endpoint === production) await checkCurrentRisk();
    process.stdout.write(`${JSON.stringify({ ok: true, endpoint, version: server.version, sha: server.sha })}\n`);
    process.exit(0);
  } catch (error) {
    lastError = error;
    process.stderr.write(`Tentative ${attempt}/${attempts}: ${error.message}\n`);
    if (attempt < attempts) await new Promise((resolve) => setTimeout(resolve, delayMs));
  }
}
throw lastError;
