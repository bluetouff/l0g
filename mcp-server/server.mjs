/**
 * Serveur MCP de l0g.fr — lecture seule, transport Streamable HTTP (stateless, JSON).
 *
 * Spec : Model Context Protocol 2025-11-25, transport Streamable HTTP (remplace SSE).
 * SDK  : @modelcontextprotocol/sdk (McpServer + StreamableHTTPServerTransport).
 *
 * Sécurité :
 *   - écoute en 127.0.0.1 uniquement, exposé par Apache en HTTPS.
 *   - valide l'en-tête Host et l'Origin (anti DNS rebinding, exigé par la spec).
 *   - corpus en lecture seule : slugs en allowlist, taille de corps bornée.
 *   - télémétrie optionnelle limitée à des compteurs agrégés sans IP ni identifiant.
 *   - un serveur + un transport neufs par requête (mode stateless, isolation).
 *
 * Le corpus éditorial est mis en cache par release. En production, les signaux
 * courants sont relus dans les fichiers publics de l’agrégateur à chaque requête.
 */
import http from 'node:http';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { constants, realpathSync } from 'node:fs';
import { open, readFile, realpath } from 'node:fs/promises';
import { isAbsolute, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { McpServer, ResourceTemplate } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { ErrorCode, McpError } from '@modelcontextprotocol/sdk/types.js';
// Keep the published MCP schemas and validation semantics on the versioned v3 API.
import { z } from 'zod/v3';
import { html as html5, parse as parseHtml } from 'parse5';
import { agentPrompts, renderAgentPrompt } from '../src/lib/agent-prompts.mjs';
import { MCP_PROTOCOL_VERSION, MCP_VERSION } from '../src/config/agent-contract.mjs';
import { SignalFreshnessSchema } from './schemas/signal-freshness.mjs';
import { buildSignalFreshness, SIGNAL_FRESHNESS_KEYS } from '../src/config/signal-freshness-contract.mjs';
import { createMcpUsageStore, classifyMcpFailure } from './usage-telemetry.mjs';
import { readBlackBox, readFrames } from './black-box-reader.mjs';
import { createReleaseCache } from './release-cache.mjs';
import { contentIndex, contentRoute, contentTypes, localPath } from './content-index.mjs';
import { evidenceGraphIndex } from './evidence-graph-index.mjs';

const NODE_MAJOR = Number.parseInt(process.versions.node.split('.')[0], 10);
if (!Number.isInteger(NODE_MAJOR) || NODE_MAJOR < 22) {
  process.stderr.write('Node.js 22 ou supérieur est requis pour exécuter le serveur MCP.\n');
  process.exit(1);
}

// --- configuration (variables d'environnement, valeurs par défaut sûres) ---
const HOST = process.env.MCP_HOST || '127.0.0.1';
const PORT = parsePositiveInteger(process.env.MCP_PORT, 8848, { min: 1, max: 65535 });
const MCP_PATH = process.env.MCP_PATH || '/mcp';
const MCP_COMPACT_PATH = process.env.MCP_COMPACT_PATH || `${MCP_PATH.replace(/\/$/, '')}/compact`;
const MCP_USAGE_PATH = process.env.MCP_USAGE_PATH || '';
const DATA_DIR = process.env.L0G_DATA_DIR || fileURLToPath(new URL('../dist/', import.meta.url));
const RISK_DIR = process.env.L0G_RISK_DATA_DIR;
const LIVE_RISK = Boolean(RISK_DIR) || process.env.NODE_ENV === 'production';
const SITE = (process.env.L0G_SITE || 'https://l0g.fr').replace(/\/$/, '');
const ALLOWED_HOSTS = new Set(
  (process.env.MCP_ALLOWED_HOSTS || 'l0g.fr,127.0.0.1,localhost')
    .split(',').map((s) => s.trim().toLowerCase()).filter(Boolean)
);
const ALLOWED_ORIGINS = new Set(
  (process.env.MCP_ALLOWED_ORIGINS || 'https://l0g.fr')
    .split(',').map((s) => {
      const value = s.trim().toLowerCase();
      if (!value) return '';
      try {
        return new URL(value).origin;
      } catch {
        return value;
      }
    }).filter(Boolean)
);
const MAX_BODY = parsePositiveInteger(process.env.MCP_MAX_BODY_BYTES, 1024 * 1024, { min: 16_384, max: 25_000_000 });
const RATE_MAX = parsePositiveInteger(process.env.MCP_RATE_MAX, 120); // requêtes / minute / IP
const RATE_WIN = 60_000;
const MCP_HEADER_TIMEOUT = parsePositiveInteger(process.env.MCP_HEADER_TIMEOUT, 10_000); // ms
const MCP_REQUEST_TIMEOUT = parsePositiveInteger(process.env.MCP_REQUEST_TIMEOUT, 15_000); // ms
const MCP_KEEP_ALIVE_TIMEOUT = parsePositiveInteger(process.env.MCP_KEEP_ALIVE_TIMEOUT, 5_000); // ms
const MCP_MAX_HEADERS_COUNT = parsePositiveInteger(process.env.MCP_MAX_HEADERS_COUNT, 64); // sécurité parser headers
const MCP_RATE_WINDOW_SECONDS = Math.max(1, Math.round(RATE_WIN / 1000));
const SECURE_HEADERS = {
  'Cache-Control': 'no-store',
  'Pragma': 'no-cache',
  'Referrer-Policy': 'same-origin',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Permissions-Policy': 'geolocation=(), microphone=(), camera=()',
  'Cross-Origin-Resource-Policy': 'same-origin',
  'Cross-Origin-Opener-Policy': 'same-origin',
};
function activeGitSha() {
  if (process.env.MCP_GIT_SHA) return process.env.MCP_GIT_SHA;
  if (process.env.GITHUB_SHA) return process.env.GITHUB_SHA;
  try {
    return execFileSync('git', ['rev-parse', 'HEAD'], {
      cwd: process.cwd(),
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
  } catch {
    return 'unknown';
  }
}

function parsePositiveInteger(value, fallback, options = {}) {
  const parsed = Number.parseInt(value ?? '', 10);
  const min = Number(options.min ?? 1);
  const max = Number(options.max ?? Number.MAX_SAFE_INTEGER);
  if (!Number.isFinite(parsed) || parsed < min || parsed > max) return fallback;
  return parsed;
}
const CURRENT_SHA = activeGitSha();
const SHA_STATUS = /^[0-9a-f]{40}$/i.test(CURRENT_SHA) ? 'verified-hex' : 'unknown';
const RELEASE_ATTESTED = process.env.MCP_RELEASE_ATTESTED === '1';
const MCP_SERVER_INFO = {
  name: 'l0g.fr',
  version: MCP_VERSION,
  sha: CURRENT_SHA,
  shaStatus: SHA_STATUS,
  releaseAttested: RELEASE_ATTESTED,
  transport: 'streamable-http',
  path: MCP_PATH,
  compactPath: MCP_COMPACT_PATH,
  protocolVersion: MCP_PROTOCOL_VERSION,
};
const usageStore = createMcpUsageStore({
  path: MCP_USAGE_PATH,
  onError: (error) => console.error('[l0g-mcp] usage telemetry failed', error?.message || error),
});
const NDJSON_FEEDS = {
  catalog: { path: 'api/v1/catalog.ndjson', role: 'catalogue complet pour ingestion RAG' },
  claims: { path: 'api/v1/claims.ndjson', role: 'claims typées avec références embarquées' },
  evidenceGraph: { path: 'api/v1/evidence-graph.ndjson', role: 'evidence graph en nœuds et arêtes ligne à ligne' },
  changes: { path: 'api/v1/changes.ndjson', role: 'changefeed machine incrémental' },
  signalHistory: { path: 'api/v1/signals/history.ndjson', role: 'historique point-in-time des signaux pour backtests' },
};

// --- limiteur de débit par IP (fenêtre glissante simple, en mémoire) ---
const buckets = new Map();
function rateLimited(ip) {
  const now = Date.now();
  let b = buckets.get(ip);
  if (!b || now - b.start >= RATE_WIN) { b = { start: now, n: 0 }; buckets.set(ip, b); }
  b.n++;
  return b.n > RATE_MAX;
}
function clientIp(req) {
  const socketIp = req.socket?.remoteAddress || 'unknown';
  const xff = req.headers['x-forwarded-for'];
  if ((socketIp === '127.0.0.1' || socketIp === '::1') && xff) {
    const forwarded = String(xff).split(',').map((s) => s.trim()).filter(Boolean);
    if (forwarded.length === 1) return forwarded[0];
  }
  return socketIp;
}
setInterval(() => {
  const now = Date.now();
  for (const [k, v] of buckets) if (now - v.start >= RATE_WIN) buckets.delete(k);
}, 5 * RATE_WIN).unref();

// --- cache des données du site ---
// Le catalogue et son index normalisé peuvent être libérés ensemble au rechargement.
const searchIndexCache = new WeakMap();
const claimIndexes = new WeakMap();
function indexClaims(list) {
  if (claimIndexes.has(list)) return claimIndexes.get(list);
  const byId = new Map(), byArticle = new Map();
  for (const claim of list) {
    byId.set(claim.id, claim);
    if (!byArticle.has(claim.articleSlug)) byArticle.set(claim.articleSlug, []);
    byArticle.get(claim.articleSlug).push(claim);
  }
  const index = { byId, byArticle };
  claimIndexes.set(list, index);
  return index;
}
async function resolveDataDir() {
  try {
    return await realpath(DATA_DIR);
  } catch {
    return DATA_DIR;
  }
}
async function readJson(baseDir, rel) {
  return JSON.parse(await readFile(join(baseDir, rel), 'utf-8'));
}
async function readText(baseDir, rel) {
  return readFile(join(baseDir, rel), 'utf-8');
}
const loadCorpus = createReleaseCache(resolveDataDir, async (dataDir) => {
  // Keep only the frame directory in the release cache.
  let blackBox = null;
  try {
    blackBox = await readBlackBox(dataDir);
  } catch { /* black box optionnelle */ }
  const agent = await readJson(dataDir, 'agents.json');
  const openapi = await readJson(dataDir, 'openapi.json');
  const catalog = await readJson(dataDir, 'api/v1/catalog.json');
  const searchIndex = await readJson(dataDir, 'api/v1/search-index.json');
  try {
    searchIndex.navigation = await readJson(dataDir, 'api/v1/content-links.json');
  } catch (error) {
    if (error.code !== 'ENOENT') throw error; // Compatibility with earlier static releases.
  }
  const claims = await readJson(dataDir, 'api/v1/claims.json');
  const sources = await readJson(dataDir, 'api/v1/sources.json');
  const freshness = await readJson(dataDir, 'api/v1/freshness.json');
  const integrity = await readJson(dataDir, 'api/v1/integrity.json');
  const changes = await readJson(dataDir, 'api/v1/changes.json');
  let riskDiff = null;
  try {
    riskDiff = await readJson(dataDir, 'api/v1/risk-diff.json');
  } catch { /* risk diff optionnel */ }
  const evidenceGraph = await readJson(dataDir, 'api/v1/evidence-graph.json');
  let risk = null;
  try {
    if (!LIVE_RISK) risk = await readJson(dataDir, 'api/v1/risk.json');
  } catch { /* risk optionnel */ }
  let debtRisk = null;
  try {
    if (!LIVE_RISK) debtRisk = await readJson(dataDir, 'api/v1/debt-risk.json');
  } catch { /* dette US optionnelle */ }
  let signalHistory = null;
  try {
    signalHistory = await readJson(dataDir, 'api/v1/signals/history.json');
  } catch { /* historique signaux optionnel */ }
  let riskEvents = null;
  try {
    riskEvents = await readJson(dataDir, 'risk-events.json');
  } catch { /* historique optionnel */ }
  let confluence = null;
  try {
    if (!LIVE_RISK) confluence = await readJson(dataDir, 'confluence.json');
  } catch { /* confluence optionnelle */ }
  return { dataDir, agent, openapi, catalog, searchIndex, claims, sources, freshness, integrity, changes, riskDiff, blackBox, evidenceGraph, risk, debtRisk, signalHistory, riskEvents, confluence };
});

// Publishers use atomic rename. Bound and read the same descriptor, never a
// symlink or an arbitrary path supplied in a request.
async function readPublished(directory, name) {
  if (!directory || !isAbsolute(directory)) return null;
  const file = await open(join(directory, name), constants.O_RDONLY | constants.O_NOFOLLOW | constants.O_NONBLOCK);
  try {
    const stat = await file.stat();
    if (!stat.isFile() || !stat.size || stat.size > 2_000_000) return null;
    const bytes = Buffer.alloc(stat.size);
    const { bytesRead } = await file.read(bytes, 0, bytes.length, 0);
    return bytesRead === bytes.length ? JSON.parse(bytes.toString('utf8')) : null;
  } finally {
    await file.close();
  }
}

export async function withLiveRisk(corpus, directory, now = Date.now()) {
  const [api, detail] = await Promise.all([
    readPublished(directory, 'api-risk.json').catch(() => null),
    readPublished(directory, 'confluence.json').catch(() => null),
  ]);
  const snapshot = Date.parse(signalTimestamp(api?.snapshot));
  const generated = Date.parse(signalTimestamp(api?.generated));
  const current = api?.version === '2' && api.staleAfter === 'PT30M'
    && ['ok', 'degraded'].includes(api.status) && api.indices && typeof api.indices === 'object'
    && !Array.isArray(api.indices) && snapshot <= generated && generated <= now && now - snapshot < 30 * 60_000;
  const rows = current ? SIGNAL_FRESHNESS_KEYS.filter(key => api.indices[key]?.key === key)
    .map(key => api.indices[key]) : [];
  const signalFreshness = buildSignalFreshness({ indices: rows }, new Date(now).toISOString());
  const indices = {};
  for (const health of signalFreshness) {
    const { key } = health;
    const row = rows.find(item => item.key === key);
    if (!row) continue;
    const oldest = signalTimestamp(row.observationWindow?.oldest);
    const latest = signalTimestamp(row.observationWindow?.latest);
    const dated = row.observedAtMethod === 'latest-component-observation'
      && oldest && latest && signalTimestamp(row.observedAt)
      && Date.parse(oldest) <= Date.parse(latest) && Date.parse(latest) === Date.parse(row.observedAt);
    const requiresDeadline = (key === 'debt' && row.methodologyVersion === '2.0')
      || (key === 'us' && row.qualityStatus === 'official-delayed');
    if ((requiresDeadline || row.validUntil != null) && !(Date.parse(signalTimestamp(row.validUntil)) > now)) {
      health.timelinessStatus = 'stale';
    }
    if (row.timelinessStatus !== 'fresh' && health.timelinessStatus === 'fresh') health.timelinessStatus = 'unknown';
    const covered = dated && health.coverageStatus === 'complete'
      && (row.coverageStatus === undefined || row.coverageStatus === 'complete');
    indices[key] = {
      ...row, methodology: health.methodology, timelinessStatus: health.timelinessStatus,
      coverageStatus: covered ? 'complete' : 'partial',
      missing: row.missing === undefined ? health.missing : row.missing,
      backtestUsable: Boolean(covered && (row.backtestUsable === undefined || row.backtestUsable === true)),
    };
  }
  // The detail and API are written separately. Never join two generations.
  const summary = current && api.confluence?.generated === api.snapshot ? api.confluence : null;
  const confluence = summary && detail?.generated === summary.generated
    && detail?.filingEvents?.streamId === summary.filingEvents?.streamId
    && detail?.filingEvents?.cursor === api.confluence.filingEvents?.cursor
    && detail?.sourceStatus === 'ok' && detail.fallbackUsed === false && Array.isArray(detail.items)
    ? detail : null;
  return {
    ...corpus, liveRisk: true, debtRisk: null, confluence,
    risk: current ? { ...api, indices, confluence: summary } : null,
    freshness: { ...corpus.freshness, signalFreshness },
  };
}

export async function loadData() {
  const corpus = await loadCorpus();
  return LIVE_RISK ? withLiveRisk(corpus, RISK_DIR) : corpus;
}

// --- helpers ---
const norm = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
function score(item, tokens) {
  const t = norm(item.title), d = norm(item.description), g = norm((item.tags || []).join(' ') + ' ' + (item.topics || []).join(' '));
  let s = 0;
  for (const tok of tokens) {
    if (t.includes(tok)) s += 3;
    if (g.includes(tok)) s += 2;
    if (d.includes(tok)) s += 1;
  }
  return s;
}
const commonWords = new Set(('le la les de des du dans pour par sur un une et en au aux est sont que quelle quel quelles quels comment pourquoi avec ' +
  'the and to for of in on are is what why how does with from').split(' '));
function tokensOf(query) {
  // Preserve the punctuation of financial identifiers such as H.8, H.4.1, S&P and 10-K.
  const parts = norm(query).match(/\b[a-z](?:\.\d)+\b|\b[a-z]&[a-z]\b|\b\d+-[a-z]\b|[\p{L}\p{N}]+/gu) || [];
  const tokens = [...new Set(parts.filter(token => token.length > 1))];
  const meaningful = tokens.filter(token => !commonWords.has(token));
  return (meaningful.length ? meaningful : tokens).slice(0, 12);
}
// Acronyms such as IA and AI must not match the middle of an unrelated word.
function tokenPosition(text, token, start = 0) {
  let pos = text.indexOf(token, start);
  if (token.length > 2 && !/^\d+$/.test(token) && !/[.&-]/.test(token)) return pos;
  while (pos !== -1) {
    if (!/[\p{L}\p{N}]/u.test(text[pos - 1] || '') && !/[\p{L}\p{N}]/u.test(text[pos + token.length] || '')) break;
    pos = text.indexOf(token, pos + 1);
  }
  return pos;
}
function* walkHtml(root, { htmlOnly = false } = {}) {
  const pending = [root];
  while (pending.length) {
    const node = pending.pop();
    if (htmlOnly && node.namespaceURI && node.namespaceURI !== html5.NS.HTML) continue;
    if (['script', 'style', 'noscript', 'nav', 'footer', 'dialog'].includes(node.tagName)
      || node.attrs?.some(a => a.name === 'hidden' || (a.name === 'aria-hidden' && a.value === 'true'))) continue;
    yield node;
    // Keep glossary definitions in excerpts while excluding template markup from section selection.
    const children = (!htmlOnly && node.content?.childNodes) || node.childNodes || [];
    for (let index = children.length - 1; index >= 0; index--) {
      pending.push(children[index]);
    }
  }
}

function documentElements(html) {
  let articleHeading, heading, title, pagefind, prose, article, main;
  for (const node of walkHtml(parseHtml(html), { htmlOnly: true })) {
    if (node.namespaceURI !== html5.NS.HTML) continue;

    switch (node.tagName) {
      case 'h1':
        heading ??= node;
        if (!articleHeading) {
          for (let parent = node.parentNode; parent; parent = parent.parentNode) {
            if (parent.tagName === 'article' && parent.namespaceURI === html5.NS.HTML) {
              articleHeading = node;
              break;
            }
          }
        }
        break;
      case 'title':
        title ??= node;
        break;
      case 'article':
        article ??= node;
        break;
      case 'main':
        main ??= node;
        break;
    }

    if (!pagefind && node.attrs.some(({ name }) => name === 'data-pagefind-body')) {
      pagefind = node;
    }
    if (!prose && node.attrs.some(({ name, value }) =>
      name === 'class' && value.split(/[\t\n\f\r ]+/).includes('prose'))) {
      prose = node;
    }
  }
  return { heading: articleHeading ?? heading, title, pagefind, prose, article, main };
}

function textOf(node) {
  if (!node) return '';
  const text = [];
  for (const child of walkHtml(node)) {
    if (child.nodeName === '#text') text.push(child.value);
    else if (['p', 'div', 'section', 'br', 'li', 'td', 'th', 'h1', 'h2', 'h3', 'h4'].includes(child.tagName)) text.push(' ');
  }
  return text.join('').replace(/\s+/g, ' ').trim();
}
// Join for normalization and for the selected excerpts only. Keeping a second
// raw copy for every page would retain an additional corpus per release.
function searchText(description, body) {
  return description && body ? description + ' ' + body : description || body || '';
}
function excerptFor(doc, tokens) {
  const text = searchText(doc.description, doc.text);
  if (!text) return '';
  const positions = tokens.map(token => tokenPosition(doc.normText, token)).filter(i => i >= 0);
  const first = positions.length ? Math.min(...positions) : 0;
  const start = Math.max(0, first - 160);
  const end = Math.min(text.length, first + 360);
  return (start ? '...' : '') + text.slice(start, end).replace(/\s+/g, ' ').trim() + (end < text.length ? '...' : '');
}
function encodeCursor(cursor) {
  return Buffer.from(JSON.stringify(cursor), 'utf8').toString('base64url');
}
function decodeCursor(cursor) {
  if (!cursor) return null;
  try {
    const parsed = JSON.parse(Buffer.from(String(cursor), 'base64url').toString('utf8'));
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)
      || !['body', 'head', 'tail', 'sources'].includes(parsed.section)
      || !Number.isSafeInteger(parsed.offset) || parsed.offset < 0
      || !Number.isSafeInteger(parsed.limit) || parsed.limit < 1000 || parsed.limit > 50000) return null;
    return parsed;
  } catch {
    return null;
  }
}
function articleChunk(text, options = {}) {
  const full = String(text || '');
  const totalChars = full.length;
  const totalWords = full ? full.split(/\s+/).filter(Boolean).length : 0;
  const cursor = decodeCursor(options.cursor);
  if (options.cursor && !cursor) {
    throw new McpError(ErrorCode.InvalidParams, 'Curseur invalide', { reason: 'invalid_cursor' });
  }
  const section = cursor?.section || options.section || 'body';
  const requestedLength = Number.isFinite(cursor?.limit)
    ? cursor.limit
    : Number.isFinite(options.limit)
      ? options.limit
      : Number.isFinite(options.length)
        ? options.length
        : 16000;
  const length = Math.max(1000, Math.min(50000, requestedLength));
  let offset = Math.max(0, Math.min(Number.isFinite(cursor?.offset) ? cursor.offset : Number.isFinite(options.offset) ? options.offset : 0, totalChars));
  let sectionFound = true;

  if (!cursor && section === 'head') {
    offset = 0;
  } else if (!cursor && section === 'tail') {
    offset = Math.max(0, totalChars - length);
  } else if (!cursor && section === 'sources') {
    const normalized = norm(full);
    const markers = ['sources principales', 'sources', 'references', 'références'];
    const positions = markers.map((marker) => normalized.lastIndexOf(norm(marker))).filter((index) => index >= 0);
    if (positions.length) {
      offset = Math.min(...positions);
    } else {
      sectionFound = false;
      offset = Math.max(0, totalChars - length);
    }
  }

  const end = Math.min(totalChars, offset + length);
  const chunk = full.slice(offset, end);
  const nextOffset = end < totalChars ? end : null;
  const nextCursor = nextOffset === null ? null : encodeCursor({ section, offset: nextOffset, limit: length });
  return {
    text: chunk,
    section,
    sectionFound,
    totalChars,
    totalWords,
    textChars: chunk.length,
    words: chunk ? chunk.split(/\s+/).filter(Boolean).length : 0,
    offset,
    limit: length,
    length,
    nextOffset,
    nextCursor,
    hasMore: nextOffset !== null,
    truncated: nextOffset !== null,
  };
}
async function readPage(dataDir, path) {
  if (!contentRoute(path)) throw new Error('Invalid public route');
  const root = await realpath(dataDir);
  const target = join(root, path, 'index.html');
  if (await realpath(target) !== target) throw new Error('Unexpected public path');
  const file = await open(target, constants.O_RDONLY | constants.O_NOFOLLOW | constants.O_NONBLOCK);
  try {
    const stat = await file.stat();
    if (!stat.isFile() || !stat.size || stat.size > 4_000_000) throw new Error('Invalid page size');
    const buffer = Buffer.alloc(stat.size);
    const { bytesRead } = await file.read(buffer, 0, stat.size, 0);
    if (bytesRead !== stat.size) throw new Error('Incomplete page');
    return buffer.toString('utf8');
  } finally {
    await file.close();
  }
}
async function readSearchDocument(dataDir, candidate) {
  let bodyText = '';
  let pageTitle = candidate.title;
  try {
    const html = await readPage(dataDir, localPath(candidate.url, SITE));
    const elements = documentElements(html);
    pageTitle = textOf(elements.heading ?? elements.title) || candidate.title;
    bodyText = textOf(elements.pagefind ?? elements.prose ?? elements.article ?? elements.main);
  } catch {
    bodyText = '';
  }
  const description = candidate.description || '';
  const tags = candidate.tags || [];
  const topics = candidate.topics || [];
  return {
    ...candidate,
    title: pageTitle,
    description,
    tags,
    topics,
    text: bodyText,
    normTitle: norm(pageTitle),
    normDescription: norm(description),
    normMeta: norm([...tags, ...topics, candidate.category, candidate.shortName, candidate.name].filter(Boolean).join(' ')),
    normText: norm(searchText(description, bodyText)),
  };
}
async function buildSearchIndex(dataDir, catalog, sharedSearchIndex) {
  const cached = searchIndexCache.get(catalog);
  if (cached?.dataDir === dataDir && cached.shared === sharedSearchIndex) {
    return cached.index;
  }
  const candidates = Array.isArray(sharedSearchIndex?.documents) && sharedSearchIndex.documents.length
    ? [...sharedSearchIndex.documents, ...contentIndex(catalog, sharedSearchIndex, SITE).extra]
    : [
    ...(catalog.articles || []).map((item) => ({
      ...item,
      type: 'article',
      rel: `posts/${item.slug}/index.html`,
    })),
    ...(catalog.guides || []).map((item) => ({
      ...item,
      type: 'guide',
      rel: `guides/${item.slug}/index.html`,
    })),
    ...(catalog.glossary || []).map((item) => ({
      ...item,
      type: 'glossary',
      title: `${item.sigle || item.name} - ${item.name || item.sigle}`,
      description: item.definition,
      tags: [item.category, item.sigle, item.name].filter(Boolean),
      rel: `glossaire/${item.slug}/index.html`,
    })),
    ...(catalog.methodologies || []).map((item) => ({
      ...item,
      type: 'methodology',
      tags: [item.label, item.dashboard].filter(Boolean),
      rel: `methodologie/${item.slug}/index.html`,
    })),
    ...(catalog.primarySources || []).map((item) => ({
      ...item,
      type: 'source',
      title: item.shortName ? `${item.shortName} - ${item.name}` : item.name,
      tags: [item.category, item.shortName, item.officialUrl].filter(Boolean),
      rel: `sources/${item.slug}/index.html`,
    })),
    ];
  const index = [];
  for (const candidate of candidates) {
    const path = localPath(candidate.url, SITE);
    const route = contentRoute(path);
    if (route?.type !== candidate.type || route.language !== (candidate.language || 'fr') || route.slug !== candidate.slug) continue;
    if (candidate.rel) index.push(await readSearchDocument(dataDir, candidate));
    else {
      index.push({
        ...candidate,
        normTitle: norm(candidate.title),
        normDescription: norm(candidate.description),
        normMeta: norm([...(candidate.tags || []), ...(candidate.topics || [])].join(' ')),
        normText: norm(searchText(candidate.description, candidate.text)),
      });
    }
  }
  const search = { documents: index, terms: new Map() };
  searchIndexCache.set(catalog, { dataDir, shared: sharedSearchIndex, index: search });
  return search;
}

// One byte per page and term. Only fingerprints and hit counts survive a request.
// Release-scoped and bounded even for high-cardinality queries.
function termHits(index, token, language) {
  const key = createHash('sha256').update(language || '*').update('\0').update(token).digest('hex');
  const cached = index.terms.get(key);
  if (cached) return cached;
  const hits = new Uint8Array(index.documents.length);
  for (let i = 0; i < hits.length; i++) {
    const doc = index.documents[i];
    if (language && (doc.language || 'fr') !== language) continue;
    let count = 0;
    for (let pos = tokenPosition(doc.normText, token); pos >= 0 && count < 12;
      pos = tokenPosition(doc.normText, token, pos + token.length)) count++;
    hits[i] = count
      | (tokenPosition(doc.normTitle, token) >= 0 ? 16 : 0)
      | (tokenPosition(doc.normMeta, token) >= 0 ? 32 : 0)
      | (tokenPosition(doc.normDescription, token) >= 0 ? 64 : 0);
  }
  if (index.terms.size >= 128) index.terms.delete(index.terms.keys().next().value);
  index.terms.set(key, hits);
  return hits;
}

async function searchFullText(dataDir, catalog, sharedSearchIndex, query, limit, language, options = {}) {
  const tokens = tokensOf(query);
  if (!tokens.length) return [];
  const queryNorm = tokens.join(' ');
  const index = await buildSearchIndex(dataDir, catalog, sharedSearchIndex);
  const library = contentIndex(catalog, sharedSearchIndex, SITE);
  const hits = tokens.map(token => termHits(index, token, language));
  // An explicit year or number is a constraint for evidence, not a dispensable keyword.
  const numeric = options.minimum ? hits.filter((_, n) => /^\d+$/.test(tokens[n])) : [];
  const ranked = [];
  for (let i = 0; i < index.documents.length; i++) {
    const doc = index.documents[i];
    if (options.type && doc.type !== options.type) continue;
    if (numeric.some(column => !column[i])) continue;
    if (options.asOf && (!/^\d{4}-\d\d-\d\d$/.test(doc.date) || doc.date > options.asOf
      || (/^\d{4}-\d\d-\d\d$/.test(doc.updated) && doc.updated > options.asOf))) continue;
    let score = 0, matched = 0, fields = 0;
    for (const column of hits) {
      const flags = column[i];
      if (!flags) continue;
      matched++;
      fields |= flags;
      score += (flags & 15) + (flags & 16 ? 30 : 0) + (flags & 32 ? 12 : 0) + (flags & 64 ? 8 : 0);
    }
    if (matched < (options.minimum || 1)) continue;
    if (matched === tokens.length) {
      if (doc.normTitle.includes(queryNorm)) score += 80;
      if (tokens.length === 1 ? fields & 15 : doc.normText.includes(queryNorm)) score += 40;
    }
    ranked.push({ i, doc, fields, score: score + Math.min(matched, 6) * 3 });
  }
  return ranked
    .sort((a, b) => b.score - a.score || String(b.doc.date || '').localeCompare(String(a.doc.date || '')))
    .slice(0, limit)
    .map(({ i, doc, fields, score }) => ({
      type: doc.type,
      slug: doc.slug,
      canonicalId: doc.canonicalId,
      alternateUrl: options.asOf ? undefined : library.resolve(doc.url)?.alternateUrl,
      language: doc.language || 'fr',
      translationStatus: doc.translationStatus,
      title: doc.title,
      url: doc.url,
      date: doc.date || doc.updated || null,
      description: doc.description,
      excerpt: excerptFor(doc, tokens),
      score,
      matchedTerms: tokens.filter((_, n) => hits[n][i]),
      matchedFields: ['title', 'tags', 'description', 'body'].filter((_, n) => fields & [16, 32, 64, 15][n]),
    }));
}
// Reuse the same recursive schema at each level, including large filing journals.
const JsonValue = z.lazy(() => JsonNode);
const JsonNode = z.union([
  z.string(),
  z.number(),
  z.boolean(),
  z.null(),
  z.array(JsonValue),
  z.record(JsonValue),
]);
const AnyRecord = z.record(z.string(), JsonValue);
const ToolOutput = z.object({ error: z.string().optional() }).catchall(JsonValue);
const CompositeToolOutput = z.object({ error: z.string().optional() }).passthrough();
const UrlString = z.string();
const NullableString = z.string().nullable().optional();
const ClaimKindSchema = z.enum(['fait', 'estimation', 'inférence', 'scénario']);
const LanguageSchema = z.enum(['fr', 'en']);
const EvidenceReferenceSchema = z.object({
  label: z.string(),
  href: z.string(),
  host: NullableString,
  kind: NullableString,
  date: NullableString,
  dateLabel: NullableString,
  sourcePublicationDate: NullableString,
  sourcePublicationDateLabel: NullableString,
  retrievedAt: NullableString,
  indexedAt: NullableString,
}).strict();
const CompactClaimSchema = z.object({
  id: z.string(),
  canonicalId: z.string(),
  language: LanguageSchema,
  articleSlug: z.string(),
  articleTitle: z.string().optional(),
  articleUrl: UrlString.optional(),
  kind: ClaimKindSchema,
  claim: z.string(),
  date: NullableString,
  dateLabel: NullableString,
  claimDate: NullableString,
  claimDateLabel: NullableString,
  observationDate: NullableString,
  observationDateLabel: NullableString,
  observationStart: NullableString,
  observationEnd: NullableString,
  temporalPrecision: z.enum(['day', 'month', 'quarter', 'year', 'range', 'unknown']).optional(),
  confidence: z.string().optional(),
  reviewStatus: z.enum(['unreviewed', 'reviewed']).optional(),
  reviewedAt: NullableString,
  reviewedBy: NullableString,
  reviewNote: NullableString,
  reviewedProofDepth: z.enum(['direct-proof', 'reproduction']).nullable().optional(),
  evidenceLocator: z.object({
    type: z.enum(['page', 'paragraph', 'section', 'table', 'series', 'cell', 'form', 'accession', 'doi', 'calculation', 'other']),
    value: z.string(),
  }).nullable().optional(),
  reviewSourceUrl: NullableString,
  reviewSourceDate: NullableString,
  reviewSourceType: z.enum(['primary', 'secondary', 'issuer', 'dataset']).nullable().optional(),
  reproductionArtifact: NullableString,
  classifier: AnyRecord.optional(),
  references: z.array(EvidenceReferenceSchema),
}).strict();
const ContentType = z.enum(contentTypes);
const ConnectionSchema = z.object({
  relation: z.enum(['translation', 'linksTo', 'linkedFrom']),
  type: ContentType,
  slug: z.string(),
  canonicalId: z.string().optional(),
  language: LanguageSchema,
  translationStatus: z.string().optional(),
  title: z.string(),
  url: UrlString,
}).strict();
const SearchResultSchema = z.object({
  type: ContentType,
  slug: z.string().optional(),
  alternateUrl: UrlString.optional(),
  canonicalId: z.string().optional(),
  language: LanguageSchema,
  translationStatus: z.enum(['source', 'current', 'stale', 'missing-source']).optional(),
  title: z.string(),
  url: UrlString.optional(),
  date: NullableString,
  description: z.string().optional(),
  excerpt: z.string().optional(),
  score: z.number(),
  matchedTerms: z.array(z.string()).optional(),
  matchedFields: z.array(z.enum(['title', 'tags', 'description', 'body'])).optional(),
}).strict();
const EvidenceGraphNodeSchema = z.object({
  id: z.string(),
  type: z.enum(['article', 'claim', 'reference', 'host', 'primarySource', 'dataset']),
  label: z.string(),
  url: z.string().nullable().optional(),
  meta: AnyRecord.optional(),
}).strict();
const EvidenceGraphEdgeSchema = z.object({
  id: z.string(),
  from: z.string(),
  to: z.string(),
  type: z.enum(['contains', 'cites', 'hostedBy', 'matchesPrimarySource', 'providesDataset']),
  meta: AnyRecord.optional(),
}).strict();
const GraphSectionSchema = z.object({
  scope: z.enum(['directEvidence', 'relatedContent']),
  policy: z.string(),
  returned: AnyRecord.optional(),
  nodes: z.array(EvidenceGraphNodeSchema),
  edges: z.array(EvidenceGraphEdgeSchema),
}).strict();
const SnapshotSchema = z.object({
  path: z.string(),
  url: UrlString.optional(),
  role: z.string().optional(),
  mediaType: z.string().optional(),
  canonicalSha256: z.string(),
  canonicalBytes: z.number().optional(),
}).strict();
const ChangefeedReplacementSchema = z.object({
  objectId: z.string(),
  version: z.string(),
  hash: z.string().nullable(),
}).strict();
const ChangeEntrySchema = z.object({
  id: z.string(),
  objectId: z.string(),
  date: z.string(),
  type: z.enum(['article-published', 'article-revised', 'guide-published', 'guide-revised', 'editorial-change']),
  contentType: z.enum(['article', 'guide', 'policy']),
  language: LanguageSchema,
  slug: z.string(),
  title: z.string(),
  url: UrlString,
  changedFields: z.array(z.string()),
  summary: z.string(),
  previousVersion: z.string().nullable(),
  currentVersion: z.string(),
  previousHash: z.string().nullable(),
  currentHash: z.string().nullable(),
  replaces: ChangefeedReplacementSchema.nullable(),
  semanticChange: z.enum(['publication', 'content-revision', 'source-update', 'evidence-update', 'editorial-policy-change']),
  correctionReason: z.string().nullable(),
  diffStatus: z.enum(['current-only', 'previous-version-known-without-hash', 'historical-version-without-hash', 'full-diff']),
}).strict();
const PrimarySourceSchema = z.object({
  type: z.literal('primarySource').optional(),
  slug: z.string(),
  url: UrlString.optional(),
  name: z.string(),
  shortName: z.string().optional(),
  category: z.string().optional(),
  officialUrl: UrlString.optional(),
  description: z.string().optional(),
  datasets: z.array(AnyRecord).optional(),
  limits: z.array(z.string()).optional(),
  verification: z.array(z.string()).optional(),
}).catchall(JsonValue);
const ReferenceHostSchema = z.object({
  type: z.literal('referenceHost').optional(),
  host: z.string(),
  references: z.number().optional(),
  articles: z.number().optional(),
  kinds: z.array(z.string()).optional(),
}).strict();
const AgentManifestOutput = ToolOutput.extend({
  version: z.string().optional(),
  name: z.string().optional(),
  description: z.string().optional(),
  capabilities: z.array(z.string()).optional(),
  endpoints: AnyRecord.optional(),
  counts: AnyRecord.optional(),
  proofPolicy: AnyRecord.optional(),
  server: AnyRecord.optional(),
}).passthrough();
const RiskIndicesOutput = ToolOutput.extend({
  snapshot: z.string().nullable().optional(),
  generated: z.string().nullable().optional(),
  indices: AnyRecord.optional(),
  confluence: z.any().optional(),
  source: z.string().optional(),
}).passthrough();
const SignalHistoryOutput = ToolOutput.extend({
  version: z.string().optional(),
  generated: z.string().nullable().optional(),
  updated: z.string().nullable().optional(),
  coverage: AnyRecord.optional(),
  filters: AnyRecord.optional(),
  instruments: z.array(AnyRecord).optional(),
  current: AnyRecord.optional(),
  observations: z.array(z.any()).optional(),
  levelChanges: z.array(z.any()).optional(),
  events: z.array(z.any()).optional(),
  policy: AnyRecord.optional(),
  confluence: AnyRecord.optional(),
  caveat: z.string().optional(),
}).passthrough();
const RiskDiffOutput = ToolOutput.extend({
  version: z.string().optional(),
  generated: z.string().optional(),
  anchorDate: z.string().optional(),
  filters: AnyRecord.optional(),
  windows: z.array(z.any()).optional(),
  selectedWindow: z.any().optional(),
  freshness: z.any().optional(),
  limitations: z.array(z.string()).optional(),
}).passthrough();
const BlackBoxOutput = ToolOutput.extend({
  version: z.string().optional(),
  generated: z.string().optional(),
  coverage: AnyRecord.optional(),
  replay: AnyRecord.optional(),
  requestedDate: z.string().nullable().optional(),
  replayable: z.boolean().optional(),
  frame: z.any().nullable().optional(),
  latestFrame: z.any().nullable().optional(),
  frames: z.array(z.any()).optional(),
  policy: AnyRecord.optional(),
}).passthrough();
const RiskStateOutput = ToolOutput.extend({
  mode: z.enum(['current', 'diff', 'history', 'replay']),
  primary: z.literal(true),
  request: z.object({
    instrument: z.enum(['us', 'eu', 'yen', 'energie', 'debt']).nullable(),
    window: z.enum(['1d', '7d', '30d']).nullable(),
    date: z.string().nullable(),
    limit: z.number().int(),
  }).strict(),
  asOf: z.string().nullable(),
  source: z.string(),
  methodology: z.string(),
  interpretation: z.array(z.string()),
}).passthrough();
// The SDK calls safeParseAsync, which makes Zod v3 allocate every branch
// of the recursive JSON union at once. Both views contain the filing journal
// and have synchronous checks, including validation of nested numeric values.
for (const schema of [RiskStateOutput, SignalHistoryOutput]) {
  schema.safeParseAsync = async (value, options) => schema.safeParse(value, { ...options, async: false });
}
const OpenapiOutput = ToolOutput.extend({
  openapi: z.string().optional(),
  info: AnyRecord.optional(),
  servers: z.array(z.any()).optional(),
  pathCount: z.number().optional(),
  paths: z.any().optional(),
  schemas: z.array(z.string()).optional(),
}).passthrough();
const NdjsonOutput = ToolOutput.extend({
  feed: z.string().optional(),
  path: z.string().optional(),
  role: z.string().optional(),
  totalLines: z.number().optional(),
  totalMatches: z.number().optional(),
  count: z.number().optional(),
  truncated: z.boolean().optional(),
  recordType: z.string().nullable().optional(),
  records: z.array(z.any()).optional(),
}).passthrough();
const FreshnessOutput = ToolOutput.extend({
  version: z.string().optional(),
  generated: z.string().optional(),
  latest: z.array(z.any()).optional(),
  corpus: AnyRecord.optional(),
  endpoints: z.array(z.any()).optional(),
  signalFreshness: z.array(SignalFreshnessSchema).optional(),
  freshnessPolicy: AnyRecord.optional(),
}).passthrough();
const SearchOutput = ToolOutput.extend({
  query: z.string().optional(),
  language: LanguageSchema.nullable().optional(),
  mode: z.enum(['fulltext', 'catalog']).optional(),
  backend: z.enum(['shared-agent-search-index', 'catalog-weighted-lexical']).optional(),
  coverage: z.array(z.enum(['title', 'tags', 'topics', 'description', 'body'])).optional(),
  count: z.number().optional(),
  results: z.array(SearchResultSchema).optional(),
}).strict();
const ResearchPackOutput = ToolOutput.extend({
  version: z.string().optional(),
  query: z.string().optional(),
  language: LanguageSchema.optional(),
  parameters: AnyRecord.optional(),
  asOf: AnyRecord.optional(),
  documents: z.array(z.any()).optional(),
  claims: z.array(z.any()).optional(),
  primarySources: z.array(z.any()).optional(),
  claimEvidence: z.array(z.any()).optional(),
  freshness: AnyRecord.optional(),
  riskDiff: z.any().nullable().optional(),
  adversarialFindings: z.array(z.any()).optional(),
  knownLimitations: z.array(z.string()).optional(),
  citationUrls: z.array(z.string()).optional(),
}).passthrough();
const ClaimsOutput = ToolOutput.extend({
  version: z.string().optional(),
  count: z.number().optional(),
  filters: AnyRecord.optional(),
  claimKinds: z.array(ClaimKindSchema).optional(),
  claims: z.array(CompactClaimSchema).optional(),
  claimId: z.string().optional(),
  sourceId: z.string().optional(),
  source: z.union([PrimarySourceSchema, ReferenceHostSchema]).nullable().optional(),
  evidence: AnyRecord.optional(),
  directEvidence: GraphSectionSchema.optional(),
  relatedContent: GraphSectionSchema.optional(),
  policy: AnyRecord.optional(),
}).strict();
const EvidenceGraphOutput = ToolOutput.extend({
  version: z.string().optional(),
  generated: z.string().optional(),
  counts: AnyRecord.optional(),
  returned: AnyRecord.optional(),
  filters: AnyRecord.optional(),
  graphPolicy: AnyRecord.optional(),
  directEvidence: GraphSectionSchema.optional(),
  relatedContent: GraphSectionSchema.optional(),
  nodes: z.array(EvidenceGraphNodeSchema).optional(),
  edges: z.array(EvidenceGraphEdgeSchema).optional(),
}).strict();
const SourcesOutput = ToolOutput.extend({
  version: z.string().optional(),
  counts: AnyRecord.optional(),
  sourcePolicy: AnyRecord.optional(),
  primarySources: z.array(PrimarySourceSchema).optional(),
  referenceHosts: z.array(ReferenceHostSchema).optional(),
  sourceId: z.string().optional(),
  sourceType: z.enum(['primarySource', 'referenceHost', 'referenceMatch']).optional(),
  source: z.union([PrimarySourceSchema, ReferenceHostSchema]).nullable().optional(),
  claimsCount: z.number().optional(),
  claims: z.array(CompactClaimSchema.extend({ matchingReferences: z.array(EvidenceReferenceSchema) })).optional(),
}).strict();
const IntegrityOutput = ToolOutput.extend({
  version: z.string().optional(),
  generated: z.string().optional(),
  algorithm: z.string().optional(),
  canonicalization: AnyRecord.optional(),
  count: z.number().optional(),
  snapshots: z.array(SnapshotSchema).optional(),
  verification: AnyRecord.optional(),
}).strict();
const ChangefeedOutput = ToolOutput.extend({
  version: z.string().optional(),
  generated: z.string().optional(),
  count: z.number().optional(),
  feedPolicy: AnyRecord.optional(),
  entries: z.array(ChangeEntrySchema).optional(),
}).strict();
const AnalysisListOutput = ToolOutput.extend({
  count: z.number().optional(),
  analyses: z.array(z.any()).optional(),
}).passthrough();
const GuideListOutput = ToolOutput.extend({
  count: z.number().optional(),
  guides: z.array(z.any()).optional(),
}).passthrough();
const TopicOutput = AnalysisListOutput.extend({
  topic: z.string().optional(),
  label: z.string().optional(),
  requested: z.string().optional(),
  topics: z.array(z.any()).optional(),
}).passthrough();
const ArticleOutput = ToolOutput.extend({
  slug: z.string().optional(),
  canonicalId: z.string().optional(),
  language: LanguageSchema.nullable().optional(),
  translationStatus: z.enum(['source', 'current', 'stale', 'missing-source']).optional(),
  type: ContentType.optional(),
  connections: z.array(ConnectionSchema).optional(),
  claimIds: z.array(z.string()).optional(),
  url: z.string().optional(),
  title: z.string().optional(),
  words: z.number().optional(),
  totalWords: z.number().optional(),
  totalChars: z.number().optional(),
  textChars: z.number().optional(),
  offset: z.number().optional(),
  limit: z.number().optional(),
  length: z.number().optional(),
  nextOffset: z.number().nullable().optional(),
  nextCursor: z.string().nullable().optional(),
  hasMore: z.boolean().optional(),
  section: z.enum(['body', 'head', 'tail', 'sources']).optional(),
  sectionFound: z.boolean().optional(),
  truncated: z.boolean().optional(),
  text: z.string().optional(),
  references: z.array(EvidenceReferenceSchema).optional(),
}).strict();
const ClaimOutput = ToolOutput.extend({
  claimId: z.string().optional(),
  claim: CompactClaimSchema.optional(),
  resource: z.string().optional(),
  articleResource: z.string().optional(),
  evidenceTool: AnyRecord.optional(),
}).strict();
const ClaimEvidenceOutput = ToolOutput.extend({
  claimId: z.string().optional(),
  claim: CompactClaimSchema.optional(),
  evidence: AnyRecord.optional(),
  references: z.array(EvidenceReferenceSchema).optional(),
  directEvidence: GraphSectionSchema.optional(),
  relatedContent: GraphSectionSchema.optional(),
  nodes: z.array(EvidenceGraphNodeSchema).optional(),
  edges: z.array(EvidenceGraphEdgeSchema).optional(),
  returned: AnyRecord.optional(),
}).strict();
const ArticleClaimsOutput = ToolOutput.extend({
  articleSlug: z.string().optional(),
  article: AnyRecord.optional(),
  count: z.number().optional(),
  filters: AnyRecord.optional(),
  claims: z.array(CompactClaimSchema).optional(),
  resources: z.array(z.string()).optional(),
}).strict();
const ClaimsBySourceOutput = ToolOutput.extend({
  sourceId: z.string().optional(),
  source: z.union([PrimarySourceSchema, ReferenceHostSchema]).nullable().optional(),
  count: z.number().optional(),
  filters: AnyRecord.optional(),
  claims: z.array(CompactClaimSchema.extend({ matchingReferences: z.array(EvidenceReferenceSchema) })).optional(),
}).strict();
const SourceOutput = ToolOutput.extend({
  sourceId: z.string().optional(),
  sourceType: z.enum(['primarySource', 'referenceHost', 'referenceMatch']).optional(),
  source: z.union([PrimarySourceSchema, ReferenceHostSchema]).nullable().optional(),
  claimsCount: z.number().optional(),
  claims: z.array(CompactClaimSchema.extend({ matchingReferences: z.array(EvidenceReferenceSchema) })).optional(),
}).strict();
const VerifyArtifactOutput = ToolOutput.extend({
  path: z.string().optional(),
  verified: z.boolean().nullable().optional(),
  algorithm: z.string().optional(),
  expectedSha256: z.string().optional(),
  providedSha256: z.string().nullable().optional(),
  snapshot: SnapshotSchema.optional(),
  canonicalization: AnyRecord.optional(),
  verification: AnyRecord.optional(),
  knownPaths: z.array(z.string()).optional(),
}).strict();
const ChangesOutput = ToolOutput.extend({
  version: z.string().optional(),
  generated: z.string().optional(),
  count: z.number().optional(),
  filters: AnyRecord.optional(),
  feedPolicy: AnyRecord.optional(),
  entries: z.array(ChangeEntrySchema).optional(),
}).strict();

const signalTime = z.string().datetime({ offset: true });
const componentDay = z.string().date();

function signalTimestamp(value) {
  return signalTime.safeParse(value).success && Number.isFinite(Date.parse(value)) ? value : null;
}

// The previous aggregator flagged this specific EIA delay as a producer
// fallback. Other fallback markers take priority over a reporting delay.
function isLegacyOilDelay(key, signal) {
  return key === 'energie' && signal.sourceStatus === 'ok'
    && signal.qualityStatus === 'official-delayed' && signal.fallbackUsed === true
    && signal.fallbackLayer === 'producer' && signal.cacheUsed !== true
    && !signal.componentSources?.energy
    && signal.fallbackReason === 'Brent et WTI utilisent le spot quotidien EIA officiel différé.';
}

function publishSignal(key, signal) {
  const observedAt = signalTimestamp(signal?.observedAt);
  const knownValue = Number.isFinite(signal?.value) ? signal.value : null;
  const missing = new Set(Array.isArray(signal?.missing) ? signal.missing : []);
  if (observedAt) missing.delete('observedAt');
  else missing.add('observedAt');
  const legacyDelay = signal && observedAt && knownValue !== null && isLegacyOilDelay(key, signal);
  const reasons = [];
  if (!signal) reasons.push('missing-signal');
  else {
    if (signal.sourceStatus !== 'ok' || signal.fallbackLayer === 'aggregator') reasons.push('source-unavailable');
    if (signal.timelinessStatus !== 'fresh') reasons.push(signal.timelinessStatus === 'stale' ? 'stale' : 'unknown-timeliness');
    if (!observedAt) reasons.push('undated-observation');
    if (knownValue === null) reasons.push('missing-value');
    if (signal.coverageStatus !== 'complete' || !Array.isArray(signal.missing) || signal.missing.length > 0) {
      reasons.push('incomplete-coverage');
    }
    if (signal.cacheUsed === true || (signal.fallbackUsed === true && !legacyDelay)) {
      reasons.push('fallback');
    }
    if (signal.qualityStatus === 'official-delayed') reasons.push('official-delayed');
    else if (!['ok', 'nominal'].includes(signal.qualityStatus)) reasons.push('non-nominal-quality');
    if (signal.backtestUsable !== true) reasons.push('backtest-ineligible');
  }
  if (!reasons.length) return { ...signal, key, availabilityStatus: 'available', availabilityReasons: [] };

  const publishedAt = signalTimestamp(signal?.sourcePublishedAt);
  const delayed = reasons[0] === 'official-delayed';
  return {
    ...(signal || {}),
    ...(legacyDelay ? {
      fallbackUsed: false,
      fallbackLayer: null,
      fallbackReason: null,
      warnings: [...new Set([signal.fallbackReason, ...(Array.isArray(signal.warnings) ? signal.warnings : [])])].slice(0, 10),
    } : {}),
    key,
    lastKnownValue: knownValue,
    lastKnownObservedAt: knownValue === null ? null : observedAt,
    lastKnownPublishedAt: knownValue === null ? null : publishedAt,
    value: null,
    rawValue: null,
    level: 'INDISPONIBLE',
    tone: 'unavailable',
    sourceStatus: signal?.sourceStatus || 'unavailable',
    qualityStatus: signal?.qualityStatus || 'failed',
    timelinessStatus: signal?.timelinessStatus || 'unknown',
    observedAt,
    coverageStatus: signal?.coverageStatus || 'partial',
    missing: [...missing],
    backtestUsable: false,
    availabilityStatus: 'unavailable',
    availabilityReasons: reasons,
    limitations: [
      ...new Set([
        ...(Array.isArray(signal?.limitations) ? signal.limitations : []),
        delayed
          ? 'Publication officielle différée. Le dernier score est consultable avec les dates de ses composantes. Il reste exclu des usages exigeant une valeur courante et des backtests stricts.'
          : 'Valeur courante masquée tant que le signal ne satisfait pas le contrat de fraîcheur et de provenance.',
      ]),
    ],
  };
}

function summarizePayload(payload) {
  if (payload?.error) return `Erreur : ${payload.error}.`;
  if (payload?.claim && payload?.evidence) return `Preuve de claim : ${payload.claim.id} (${payload.evidence.proofDepth}).`;
  if (payload?.claim && payload?.claimId) return `Claim ${payload.claimId} : ${payload.claim.kind}.`;
  if (payload?.source && payload?.claims) return `${payload.claimsCount ?? payload.count ?? payload.claims.length} claim(s) liées à cette source.`;
  if (payload?.verified !== undefined && payload?.path) return `Artefact ${payload.path} : ${payload.verified === null ? 'empreinte publiée' : payload.verified ? 'empreinte vérifiée' : 'empreinte différente'}.`;
  if (payload?.indices) {
    const parts = Object.entries(payload.indices)
      .map(([key, item]) => {
        if (item?.availabilityReasons?.[0] === 'official-delayed' && item.lastKnownValue !== null) {
          const publication = item.lastKnownPublishedAt ? ` publié le ${item.lastKnownPublishedAt}` : '';
          const oil = key === 'energie' ? ['brent', 'wti']
            .filter(name => componentDay.safeParse(item.componentDates?.[name]).success)
            .map(name => `${name === 'brent' ? 'Brent' : 'WTI'} du ${item.componentDates[name]}`) : [];
          return [
            `${key === 'energie' ? 'Énergie' : key} en différé officiel, dernier score ${item.lastKnownValue}/100${publication}`,
            `composante la plus récente du ${item.lastKnownObservedAt}`,
            ...oil,
            'hors usage strict',
          ].join(', ');
        }
        return `${key}: ${item?.value ?? 'n/a'} (${item?.level ?? item?.tone ?? 'n/a'})`;
      });
    return `Signaux l0g : ${parts.join(', ')}.`;
  }
  if (payload?.selectedWindow) return `Risk Diff ${payload.selectedWindow.window} : confiance ${payload.selectedWindow.confidence?.label ?? 'n/a'}.`;
  if (payload?.windows) return `Risk Diff : ${payload.windows.length} fenêtre(s) disponibles.`;
  if (payload?.replayable !== undefined && payload?.requestedDate) return payload.replayable ? `Black Box : frame rejouée pour ${payload.requestedDate}.` : `Black Box : ${payload.requestedDate} non rejouable.`;
  if (payload?.latestFrame && payload?.coverage) return `Black Box : ${payload.coverage.frames ?? 0} frame(s), dernière date ${payload.latestFrame.date ?? 'n/a'}.`;
  if (payload?.claims) return `${payload.count ?? payload.claims.length} claim(s) structurée(s) avec références.`;
  if (payload?.nodes && payload?.edges) return `Sous-graphe de preuve : ${payload.returned?.nodes ?? payload.nodes.length} nœud(s), ${payload.returned?.edges ?? payload.edges.length} arête(s).`;
  if (payload?.entries) return `${payload.count ?? payload.entries.length} changement(s) dans le changefeed.`;
  if (payload?.analyses) return `${payload.count ?? payload.analyses.length} analyse(s) trouvée(s).`;
  if (payload?.guides) return `${payload.count ?? payload.guides.length} guide(s) disponible(s).`;
  if (payload?.records) return `${payload.count ?? payload.records.length} ligne(s) NDJSON structurée(s).`;
  if (payload?.latest) return `${payload.latest.length} contenu(s) récent(s), snapshot ${payload.generated ?? 'non daté'}.`;
  if (payload?.snapshots) return `${payload.count ?? payload.snapshots.length} empreinte(s) d’intégrité.`;
  if (payload?.text && payload?.title) return `${payload.title} — ${payload.words ?? 0} mots${payload.truncated ? ' (tronqué)' : ''}.`;
  return 'Réponse structurée disponible dans structuredContent.';
}
function resourceLink(uri, name, description, options = {}) {
  const rawLastModified = options.lastModified ? String(options.lastModified) : '';
  const lastModified = /^\d{4}-\d{2}-\d{2}$/.test(rawLastModified)
    ? `${rawLastModified}T00:00:00Z`
    : /^\d{4}-\d{2}-\d{2}T/.test(rawLastModified)
      ? rawLastModified
      : '';
  return {
    type: 'resource_link',
    uri,
    name,
    title: options.title || name,
    description,
    mimeType: options.mimeType || 'application/json',
    annotations: {
      audience: ['assistant'],
      priority: options.priority ?? 0.7,
      ...(lastModified ? { lastModified } : {}),
    },
  };
}
function resourceLinksForPayload(payload) {
  const links = [];
  const seen = new Set();
  const add = (link) => {
    if (!link?.uri || seen.has(link.uri) || links.length >= 12) return;
    seen.add(link.uri);
    links.push(link);
  };
  for (const document of payload?.documents || payload?.results || []) {
    if (!document?.url) continue;
    add(resourceLink(document.url, document.canonicalId || document.title || 'document', 'Document canonique l0g.', {
      mimeType: 'text/html', priority: 0.9, lastModified: document.date || undefined,
    }));
  }
  if (payload?.url && payload?.title) {
    add(resourceLink(payload.url, payload.canonicalId || payload.title, 'Document canonique l0g.', {
      mimeType: 'text/html', priority: 0.95,
    }));
  }
  for (const id of payload?.claimIds || []) {
    add(resourceLink(`l0g://claims/${encodeURIComponent(id)}`, id, 'Affirmation et références directes.', { priority: 0.95 }));
  }
  for (const item of payload?.connections || []) {
    add(resourceLink(item.url, item.title, item.relation, { mimeType: 'text/html', priority: 0.7 }));
  }
  for (const claim of payload?.claims || []) {
    if (!claim?.id) continue;
    add(resourceLink(`l0g://claims/${encodeURIComponent(claim.id)}`, claim.id, 'Claim structurée et provenance directe.', {
      priority: 0.95, lastModified: claim.reviewedAt || claim.date || undefined,
    }));
  }
  for (const source of payload?.primarySources || []) {
    if (!source?.slug) continue;
    add(resourceLink(`l0g://sources/${encodeURIComponent(source.slug)}`, source.shortName || source.name || source.slug, 'Source primaire suivie par l0g.', { priority: 0.85 }));
  }
  if (payload?.methodology) {
    add(resourceLink(payload.methodology, 'methodology', 'Méthodologie applicable.', { mimeType: 'text/html', priority: 0.8 }));
  }
  return links;
}
function reply(payload, text, links = resourceLinksForPayload(payload)) {
  return {
    content: [{ type: 'text', text: text || summarizePayload(payload) }, ...links],
    structuredContent: payload,
  };
}
function errorReply(payload, text) {
  return {
    content: [{ type: 'text', text: text || summarizePayload(payload) }],
    structuredContent: payload,
    isError: true,
  };
}
function resourceNotFound(kind, id) {
  throw new McpError(ErrorCode.InvalidParams, `${kind} introuvable`, { id });
}
function compactClaim(claim) {
  return {
    id: claim.id,
    canonicalId: claim.canonicalId,
    language: claim.language || 'fr',
    articleSlug: claim.articleSlug,
    articleTitle: claim.articleTitle,
    articleUrl: claim.articleUrl,
    kind: claim.kind,
    claim: claim.claim,
    date: claim.date,
    dateLabel: claim.dateLabel,
    claimDate: claim.claimDate,
    claimDateLabel: claim.claimDateLabel,
    observationDate: claim.observationDate,
    observationDateLabel: claim.observationDateLabel,
    observationStart: claim.observationStart,
    observationEnd: claim.observationEnd,
    temporalPrecision: claim.temporalPrecision,
    confidence: claim.confidence,
    reviewStatus: claim.reviewStatus,
    reviewedAt: claim.reviewedAt,
    reviewedBy: claim.reviewedBy,
    reviewNote: claim.reviewNote,
    reviewedProofDepth: claim.reviewedProofDepth,
    evidenceLocator: claim.evidenceLocator,
    reviewSourceUrl: claim.reviewSourceUrl,
    reviewSourceDate: claim.reviewSourceDate,
    reviewSourceType: claim.reviewSourceType,
    reproductionArtifact: claim.reproductionArtifact,
    classifier: claim.classifier,
    references: (claim.references || []).map((r) => ({
      label: r.label,
      href: r.href,
      host: r.host,
      kind: r.kind,
      date: r.date,
      dateLabel: r.dateLabel,
      sourcePublicationDate: r.sourcePublicationDate,
      sourcePublicationDateLabel: r.sourcePublicationDateLabel,
      retrievedAt: r.retrievedAt,
      indexedAt: r.indexedAt,
    })),
  };
}
function compactSnapshot(snapshot) {
  return {
    path: snapshot.path,
    url: snapshot.url,
    role: snapshot.role,
    mediaType: snapshot.mediaType,
    canonicalSha256: snapshot.canonicalSha256,
    canonicalBytes: snapshot.canonicalBytes,
  };
}
// The HTTP transport serializes JSON resource text a second time. Keep a
// bounded window in MCP and link to the complete public feed.
function archiveWindow(payload, field, limit, file) {
  const rows = payload?.[field];
  if (!Array.isArray(rows) || rows.length <= limit) return payload;
  const { schema, ...metadata } = payload;
  const date = row => String((field === 'frames' ? row.date : row.seriesDate) || row.observedAt || '');
  const recent = [...rows].sort((a, b) => date(a).localeCompare(date(b))).slice(-limit);
  return {
    ...metadata, [field]: recent, sourceSchema: schema,
    truncated: true, total: rows.length, returned: recent.length, fullUrl: `${SITE}/api/v1/${file}.json`,
  };
}
function resourceJson(uri, payload) {
  return {
    contents: [{
      uri,
      mimeType: 'application/json',
      text: JSON.stringify(payload, null, 2),
    }],
  };
}
function uriValue(value) {
  return decodeURIComponent(String(value || '').trim());
}
function summarizeOpenapi(openapi, path) {
  const paths = openapi.paths || {};
  const selectedPaths = path ? Object.fromEntries(Object.entries(paths).filter(([key]) => key === path)) : paths;
  const httpMethods = new Set(['get', 'put', 'post', 'delete', 'options', 'head', 'patch', 'trace']);
  return {
    openapi: openapi.openapi,
    info: openapi.info,
    servers: openapi.servers || [],
    pathCount: Object.keys(paths).length,
    paths: Object.entries(selectedPaths).map(([key, value]) => {
      const operations = Object.entries(value || {}).filter(([method]) => httpMethods.has(method));
      return {
        path: key,
        methods: operations.map(([method]) => method.toUpperCase()),
        summary: value?.summary || value?.description || operations[0]?.[1]?.summary || operations[0]?.[1]?.description || null,
      };
    }),
    schemas: Object.keys(openapi.components?.schemas || {}),
  };
}
async function readNdjsonFeed(dataDir, feed, limit, recordType) {
  const spec = NDJSON_FEEDS[feed];
  const raw = await readText(dataDir, spec.path);
  const records = [];
  let total = 0;
  let matches = 0;
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    total++;
    let parsed;
    try {
      parsed = JSON.parse(trimmed);
    } catch {
      parsed = { parseError: true, raw: trimmed.slice(0, 500) };
    }
    if (recordType && parsed.recordType !== recordType) continue;
    matches++;
    if (records.length < limit) records.push(parsed);
  }
  return { spec, totalLines: total, totalMatches: matches, records };
}

function removeLiveNotificationCapabilities(server) {
  const capabilities = server.server.getCapabilities();
  for (const scope of ['resources', 'tools', 'prompts']) {
    if (!capabilities[scope]) continue;
    delete capabilities[scope].listChanged;
  }
  if (capabilities.resources) delete capabilities.resources.subscribe;
}

// --- fabrique d'un serveur MCP (neuf par requête) ---
export function buildServer(data, options = {}) {
  const surface = options.surface === 'compact' ? 'compact' : 'full';
  const { agent, openapi, catalog, searchIndex: sharedSearchIndex, claims, sources, freshness, integrity, changes, riskDiff, blackBox, evidenceGraph, risk, debtRisk, signalHistory, riskEvents, confluence } = data;
  const server = new McpServer({ name: surface === 'compact' ? 'l0g.fr compact' : 'l0g.fr', version: MCP_VERSION });
  const registeredTools = new Map();
  const originalRegisterTool = server.registerTool.bind(server);
  server.registerTool = (name, config, handler) => {
    const normalizedConfig = {
      ...config,
      title: config.title || name.split('_').map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(' '),
      annotations: {
        readOnlyHint: true,
        destructiveHint: false,
        idempotentHint: true,
        openWorldHint: false,
        ...(config.annotations || {}),
      },
    };
    const handle = originalRegisterTool(name, normalizedConfig, handler);
    registeredTools.set(name, { config: normalizedConfig, handler, handle });
    return handle;
  };
  const originalRegisterResource = server.registerResource.bind(server);
  server.registerResource = (name, uriOrTemplate, config, handler) => originalRegisterResource(name, uriOrTemplate, {
    ...config,
    annotations: {
      audience: ['assistant'],
      priority: name === 'agent-manifest' || name === 'freshness' || name === 'integrity' ? 0.95 : 0.75,
      ...(freshness?.generated ? { lastModified: freshness.generated } : {}),
      ...(config.annotations || {}),
    },
  }, handler);
  const dataDir = data.dataDir || DATA_DIR;
  const library = contentIndex(catalog, sharedSearchIndex, SITE);
  const articles = catalog.articles || [];
  const guides = catalog.guides || [];
  const articlesFr = articles.filter((item) => item.language !== 'en');
  const articlesEn = articles.filter((item) => item.language === 'en');
  const guidesFr = guides.filter((item) => item.language !== 'en');
  const guidesEn = guides.filter((item) => item.language === 'en');
  const topicsList = catalog.topics || [];
  const claimKinds = ['fait', 'estimation', 'inférence', 'scénario'];
  const claimsList = claims.claims || [];
  const { byId: claimsById, byArticle: claimsByArticle } = indexClaims(claimsList);
  const methodologies = catalog.methodologies || [];
  const primarySources = sources.primarySources || [];
  const referenceHosts = sources.referenceHosts || [];
  const expectedSignalKeys = ['us', 'eu', 'yen', 'energie', 'debt'];
  const historyCurrent = signalHistory?.current && typeof signalHistory.current === 'object'
    ? signalHistory.current
    : {};
  const signalCandidates = data.liveRisk ? (risk?.indices ?? {}) : { ...historyCurrent, ...(risk?.indices || {}) };
  if (!data.liveRisk && debtRisk?.signal?.key === 'debt') {
    signalCandidates.debt = {
      ...debtRisk.signal,
      label: debtRisk.provenance?.label || 'Debt Risk Radar',
      source: debtRisk.provenance?.source || `${SITE}/api/v1/debt-risk.json`,
      methodology: debtRisk.provenance?.methodology || `${SITE}/methodologie/debt-risk-radar/`,
      provenance: debtRisk.provenance || null,
    };
  }
  const signals = Object.fromEntries(expectedSignalKeys.map((key) => [key, publishSignal(key, signalCandidates[key])]));

  function referencesForArticle(articleClaims) {
    const seen = new Set();
    const references = [];
    for (const claim of articleClaims) {
      for (const reference of claim.references || []) {
        const key = `${reference.href || ''}|${reference.label || ''}`;
        if (seen.has(key)) continue;
        seen.add(key);
        references.push({
          label: reference.label,
          href: reference.href,
          host: reference.host,
          kind: reference.kind,
          date: reference.date,
          dateLabel: reference.dateLabel,
          sourcePublicationDate: reference.sourcePublicationDate,
          sourcePublicationDateLabel: reference.sourcePublicationDateLabel,
          retrievedAt: reference.retrievedAt,
          indexedAt: reference.indexedAt,
        });
      }
    }
    return references;
  }

  function readOptionsFromUri(uri, variables = {}) {
    const query = uri?.searchParams;
    const section = uriValue(variables.section || query?.get('section') || 'body');
    const offset = Number.parseInt(uriValue(variables.offset || query?.get('offset') || '0'), 10);
    const limit = Number.parseInt(uriValue(variables.limit || query?.get('limit') || ''), 10);
    const cursor = uriValue(variables.cursor || query?.get('cursor') || '');
    return {
      section: ['body', 'head', 'tail', 'sources'].includes(section) ? section : 'body',
      offset: Number.isFinite(offset) ? offset : 0,
      limit: Number.isFinite(limit) ? limit : undefined,
      cursor: cursor || undefined,
    };
  }

  async function readDocument(slug, type, options = {}) {
    const record = library.resolve(slug, type, options.language);
    if (!record) resourceNotFound(type, slug);
    const path = localPath(record.url, SITE);
    const html = await readPage(dataDir, path);
    const elements = documentElements(html);
    const editorial = type === 'guide' || type === 'article';
    const body = editorial ? elements.prose ?? elements.pagefind ?? elements.article
      : elements.pagefind ?? elements.main ?? elements.article;
    const text = textOf(body);
    if (!text) resourceNotFound(type, slug);
    const canonicalSlug = record.evidenceRef?.articleSlug || record.canonicalId?.replace(/^article:/, '') || record.slug;
    const directClaims = type === 'article' ? claimsByArticle.get(canonicalSlug) || [] : [];
    return {
      ...record,
      type,
      title: elements.heading ? textOf(elements.heading) : record.title,
      ...articleChunk(text, options),
      references: referencesForArticle(directClaims),
      claimIds: directClaims.map(claim => claim.id).filter(Boolean),
      connections: library.connections(record.url, options.connectionLimit),
    };
  }

  function cleanSlug(value) {
    return String(value || '').trim().replace(/^https?:\/\/[^/]+/i, '').replace(/[?#].*$/, '').replace(/^\/+|\/+$/g, '').replace(/^(?:posts|guides|en\/analysis|en\/guides)\//, '');
  }

  function resolveCatalogDocument(value, type, language) {
    return library.resolve(value, type, language);
  }

  function normalizeId(value, prefix) {
    return uriValue(value).replace(new RegExp(`^l0g://${prefix}/`, 'i'), '');
  }

  function hostFromUrl(value) {
    try {
      return new URL(value).hostname.replace(/^www\./, '').toLowerCase();
    } catch {
      return '';
    }
  }

  function findClaimById(claimId) {
    const id = normalizeId(claimId, 'claims');
    return { id, claim: claimsById.get(id) };
  }

  function findSource(sourceId) {
    const id = normalizeId(sourceId, 'sources');
    const raw = norm(id);
    if (!raw) return { id, sourceType: null, source: null };
    const primary = primarySources.find((source) => {
      const aliases = [source.slug, source.name, source.shortName, hostFromUrl(source.officialUrl)];
      return aliases.some((alias) => norm(alias) === raw);
    }) || primarySources.find((source) => {
      const aliases = [source.slug, source.name, source.shortName, source.officialUrl, hostFromUrl(source.officialUrl)];
      return aliases.some((alias) => alias && (norm(alias).includes(raw) || raw.includes(norm(alias))));
    });
    if (primary) return { id, sourceType: 'primarySource', source: primary };
    const host = referenceHosts.find((item) => norm(item.host) === raw)
      || referenceHosts.find((item) => norm(item.host).includes(raw) || raw.includes(norm(item.host)));
    if (host) return { id, sourceType: 'referenceHost', source: host };
    return { id, sourceType: null, source: null };
  }

  function referenceMatchesSource(reference, sourceId, resolvedSource) {
    const raw = norm(sourceId);
    if (!raw) return false;
    const refHost = norm(reference.host || hostFromUrl(reference.href));
    const refUrlHost = norm(hostFromUrl(reference.href));
    const haystack = norm([reference.label, reference.href, reference.host, reference.kind].filter(Boolean).join(' '));
    if (raw && (refHost === raw || refUrlHost === raw || haystack.includes(raw))) return true;
    if (resolvedSource?.sourceType === 'primarySource') {
      const source = resolvedSource.source;
      const sourceHost = norm(hostFromUrl(source.officialUrl));
      const aliases = [source.slug, source.name, source.shortName, sourceHost].map(norm).filter(Boolean);
      return aliases.some((alias) => refHost === alias || refUrlHost === alias || haystack.includes(alias));
    }
    if (resolvedSource?.sourceType === 'referenceHost') {
      const host = norm(resolvedSource.source.host);
      return refHost === host || refUrlHost === host || haystack.includes(host);
    }
    return false;
  }

  function claimsForSource(sourceId, options = {}) {
    const { kind, limit = 20 } = options;
    const resolved = findSource(sourceId);
    const list = [];
    for (const claim of claimsList) {
      if (kind && claim.kind !== kind) continue;
      const matchingReferences = (claim.references || []).filter((reference) => referenceMatchesSource(reference, resolved.id, resolved));
      if (!matchingReferences.length) continue;
      list.push({ ...compactClaim(claim), matchingReferences });
      if (list.length >= limit) break;
    }
    return { resolved, claims: list };
  }

  function proofDepthForClaim(claim) {
    const refs = claim.references || [];
    const externallyLinkedRefs = refs.filter((reference) => reference.href && reference.kind !== 'publication interne');
    const linked = externallyLinkedRefs.length;
    const primaryRefs = refs.filter((reference) => norm(reference.kind).includes('primaire'));
    const datedRefs = refs.filter((reference) => reference.sourcePublicationDate || reference.date);
    const datedPrimaryRefs = primaryRefs.filter((reference) => reference.href && (reference.sourcePublicationDate || reference.date));
    const hosts = new Set(refs.map((reference) => reference.host || hostFromUrl(reference.href)).filter(Boolean));
    const reviewedDirect = claim.reviewStatus === 'reviewed' && claim.reviewedProofDepth === 'direct-proof';
    const reviewedReproduction = claim.reviewStatus === 'reviewed' && claim.reviewedProofDepth === 'reproduction';
    let label = 'mention';
    if (reviewedReproduction) label = 'reproduction';
    else if (reviewedDirect) label = 'preuve directe';
    else if (datedPrimaryRefs.length) label = 'source primaire liée et datée';
    else if (linked && datedRefs.length) label = 'source liée et datée';
    else if (linked) label = 'source liée';
    else if (refs.length) label = 'référence';
    return {
      proofDepth: label,
      proofDepthStatus: reviewedDirect || reviewedReproduction ? 'revue humaine' : 'automatique',
      directProofReservedFor: [
        'relation explicitement encodée',
        'relecture humaine',
        'localisation précise dans la source',
        'calcul ou donnée reproductible',
      ],
      caveat:
        "Une source primaire liée et datée indique une proximité documentaire vérifiable ; elle ne prouve pas automatiquement que la source soutient précisément la proposition.",
      references: refs.length,
      linkedReferences: linked,
      datedReferences: datedRefs.length,
      primaryReferences: primaryRefs.length,
      datedPrimaryReferences: datedPrimaryRefs.length,
      uniqueHosts: hosts.size,
      claimKind: claim.kind,
      confidence: claim.confidence || null,
      reviewStatus: claim.reviewStatus || 'unreviewed',
      reviewedProofDepth: claim.reviewedProofDepth || null,
      reviewNote: claim.reviewNote || null,
    };
  }

  const graphIndex = evidenceGraphIndex(evidenceGraph);

  function graphSection(scope, policy, nodes, edges, limit) {
    const limitedNodes = nodes.slice(0, limit);
    const ids = new Set(limitedNodes.map((node) => node.id));
    const limitedEdges = edges
      .filter((edge) => ids.has(edge.from) && ids.has(edge.to))
      .slice(0, Math.max(limit * 3, 20));
    return {
      scope,
      policy,
      returned: {
        nodes: limitedNodes.length,
        edges: limitedEdges.length,
        truncated: nodes.length > limitedNodes.length || edges.length > limitedEdges.length,
      },
      nodes: limitedNodes,
      edges: limitedEdges,
    };
  }

  function graphNodesFromIds(ids) {
    return [...ids].map((id) => graphIndex.node(id)).filter(Boolean);
  }

  function claimArticleEdge(claimId) {
    return graphIndex.to(claimId, 'contains')[0];
  }

  function addEdgeToScope(edge, ids, edgeMap) {
    if (!edge) return;
    ids.add(edge.from);
    ids.add(edge.to);
    edgeMap.set(edge.id, edge);
  }

  function directEvidenceForClaims(claimIds, limit = 80) {
    const ids = new Set();
    const edgeMap = new Map();
    const anchors = { hosts: new Set(), primarySources: new Set(), datasets: new Set(), references: new Set(), claims: new Set(), articles: new Set() };

    for (const claimId of claimIds) {
      ids.add(claimId);
      anchors.claims.add(claimId);
      const contains = claimArticleEdge(claimId);
      if (contains) {
        addEdgeToScope(contains, ids, edgeMap);
        anchors.articles.add(contains.from);
      }

      for (const cites of graphIndex.from(claimId, 'cites')) {
        addEdgeToScope(cites, ids, edgeMap);
        anchors.references.add(cites.to);

        for (const hostedBy of graphIndex.from(cites.to, 'hostedBy')) {
          addEdgeToScope(hostedBy, ids, edgeMap);
          anchors.hosts.add(hostedBy.to);
        }
        for (const sourceMatch of graphIndex.from(cites.to, 'matchesPrimarySource')) {
          addEdgeToScope(sourceMatch, ids, edgeMap);
          anchors.primarySources.add(sourceMatch.to);
          for (const dataset of graphIndex.from(sourceMatch.to, 'providesDataset')) {
            addEdgeToScope(dataset, ids, edgeMap);
            anchors.datasets.add(dataset.to);
          }
        }
      }
    }

    return {
      section: graphSection(
        'directEvidence',
        'Sous-graphe directionnel limité à article -> claim -> référence -> hôte/source primaire -> dataset. Aucune autre claim attirée par hôte commun.',
        graphNodesFromIds(ids),
        [...edgeMap.values()],
        limit
      ),
      anchors,
    };
  }

  function relatedContentForAnchors(anchors, limit = 80) {
    const ids = new Set();
    const edgeMap = new Map();
    const excludedClaims = anchors.claims || new Set();
    const excludedArticles = anchors.articles || new Set();
    const addRelatedClaimPath = (referenceEdge, anchorEdge) => {
      for (const cites of graphIndex.to(referenceEdge.from, 'cites')) {
        if (excludedClaims.has(cites.from)) continue;
        const contains = claimArticleEdge(cites.from);
        if (contains && excludedArticles.has(contains.from)) continue;
        addEdgeToScope(anchorEdge, ids, edgeMap);
        addEdgeToScope(cites, ids, edgeMap);
        addEdgeToScope(contains, ids, edgeMap);
      }
    };

    for (const hostId of anchors.hosts || []) {
      for (const hostedBy of graphIndex.to(hostId, 'hostedBy')) {
        if ((anchors.references || new Set()).has(hostedBy.from)) continue;
        addRelatedClaimPath(hostedBy, hostedBy);
      }
    }
    for (const sourceId of anchors.primarySources || []) {
      for (const sourceMatch of graphIndex.to(sourceId, 'matchesPrimarySource')) {
        if ((anchors.references || new Set()).has(sourceMatch.from)) continue;
        addRelatedClaimPath(sourceMatch, sourceMatch);
      }
    }
    return graphSection(
      'relatedContent',
      'Claims et articles reliés par le même hôte, la même source primaire ou le même dataset. Ce contexte n’est pas une preuve directe de la claim initiale.',
      graphNodesFromIds(ids),
      [...edgeMap.values()],
      limit
    );
  }

  function filterChanges({ contentType, slug, since, limit }) {
    let entries = changes.entries || [];
    if (contentType) entries = entries.filter((entry) => entry.contentType === contentType);
    if (slug) entries = entries.filter((entry) => entry.slug === cleanSlug(slug));
    if (since) {
      const sinceDate = new Date(since);
      if (!Number.isNaN(sinceDate.getTime())) entries = entries.filter((entry) => new Date(entry.date).getTime() >= sinceDate.getTime());
    }
    return entries.slice(0, limit);
  }

  function registerStaticResource(name, uri, config, payload) {
    server.registerResource(name, uri, config, async () => resourceJson(uri, typeof payload === 'function' ? await payload() : payload));
  }

  registerStaticResource('agent-manifest', 'l0g://agent-manifest', {
    title: 'Agent manifest',
    description: 'Manifeste Agent Surface : capacités, endpoints, règles d’usage et politiques de preuve.',
    mimeType: 'application/json',
  }, () => agent);
  registerStaticResource('mcp-server', 'l0g://mcp/server', {
    title: 'MCP server runtime',
    description: 'Version, SHA et transport du serveur MCP actif.',
    mimeType: 'application/json',
  }, () => MCP_SERVER_INFO);
  registerStaticResource('openapi', 'l0g://openapi', {
    title: 'OpenAPI',
    description: 'Contrat OpenAPI 3.1 public de l’Agent Surface.',
    mimeType: 'application/json',
  }, () => openapi);
  registerStaticResource('freshness', 'l0g://freshness', {
    title: 'Freshness',
    description: 'Fraîcheur du corpus, derniers contenus, compteurs et endpoints disponibles.',
    mimeType: 'application/json',
  }, () => freshness);
  registerStaticResource('integrity', 'l0g://integrity', {
    title: 'Integrity',
    description: 'Empreintes SHA-256 canoniques des surfaces JSON et NDJSON.',
    mimeType: 'application/json',
  }, () => integrity);
  registerStaticResource('changes-latest', 'l0g://changes/latest', {
    title: 'Latest changes',
    description: 'Dernières publications, révisions et changements éditoriaux structurants.',
    mimeType: 'application/json',
  }, () => ({ ...changes, entries: (changes.entries || []).slice(0, 50) }));
  registerStaticResource('risk-diff', 'l0g://risk-diff', {
    title: 'Risk Diff',
    description: 'Diff du risque sur 1, 7 et 30 jours : signaux, sources, claims, modèles, articles et confiance.',
    mimeType: 'application/json',
  }, () => riskDiff || {
    schema: `${SITE}/openapi.json#/components/schemas/RiskDiffSurface`,
    windows: [],
    limitations: ['Risk Diff indisponible dans ce build.'],
  });
  registerStaticResource('black-box', 'l0g://black-box', {
    title: 'Black Box Recorder',
    description: 'Les 30 dernières frames de risque. Pour une date précise utiliser get_black_box, pour la série complète suivre fullUrl.',
    mimeType: 'application/json',
  }, async () => {
    const page = archiveWindow(blackBox, 'frames', 30, 'black-box');
    if (!page) return {
      schema: `${SITE}/openapi.json#/components/schemas/BlackBoxSurface`,
      coverage: { frames: 0 },
      frames: [],
      policy: { noPostHoc: 'Une frame absente reste absente.' },
    };
    return { ...page, frames: await readFrames(page.frames) };
  });
  registerStaticResource('signals-current', 'l0g://signals/current', {
    title: 'Current signals',
    description: 'État courant des signaux de risque normalisés par instrument.',
    mimeType: 'application/json',
  }, () => ({
    snapshot: risk?.snapshot ?? null,
    generated: risk?.generated ?? null,
    indices: signals,
    confluence: risk?.confluence ?? null,
    caveat: "Les scores 0-100 sont normalisés par instrument et ne sont pas comparables comme probabilités.",
  }));
  registerStaticResource('signals-history', 'l0g://signals/history', {
    title: 'Signal history',
    description: 'Les 500 observations les plus récentes. Pour un instrument utiliser get_signal_history, pour la série complète suivre fullUrl.',
    mimeType: 'application/json',
  }, () => archiveWindow(signalHistory, 'observations', 500, 'signals/history') || {
    schema: `${SITE}/api/v1/signals/schema.json`,
    observations: [],
    levelChanges: riskEvents?.events || [],
    caveat: 'Historique signaux non disponible dans ce build.',
  });

  server.registerResource(
    'article',
    new ResourceTemplate('l0g://articles/{slug}', {
      complete: { slug: (value) => articlesFr.map((article) => article.slug).filter((slug) => slug.startsWith(value)).slice(0, 20) },
    }),
    {
      title: 'Article',
      description: 'Analyse l0g lue comme document ressource paginé, avec métadonnées, références et texte.',
      mimeType: 'application/json',
    },
    async (uri, variables) => resourceJson(uri.toString(), await readDocument(variables.slug, 'article', { ...readOptionsFromUri(uri, variables), language: 'fr' })),
  );

  server.registerResource(
    'article-page',
    new ResourceTemplate('l0g://articles/{slug}{?section,offset,limit}', {
      complete: { slug: (value) => articlesFr.map((article) => article.slug).filter((slug) => slug.startsWith(value)).slice(0, 20) },
    }),
    {
      title: 'Article page',
      description: 'Page ciblée d’une analyse l0g : section, offset et limit explicites.',
      mimeType: 'application/json',
    },
    async (uri, variables) => resourceJson(uri.toString(), await readDocument(variables.slug, 'article', { ...readOptionsFromUri(uri, variables), language: 'fr' })),
  );

  server.registerResource(
    'article-cursor',
    new ResourceTemplate('l0g://articles/{slug}{?cursor}', {
      complete: { slug: (value) => articlesFr.map((article) => article.slug).filter((slug) => slug.startsWith(value)).slice(0, 20) },
    }),
    {
      title: 'Article cursor',
      description: 'Continuation opaque d’une analyse l0g via nextCursor.',
      mimeType: 'application/json',
    },
    async (uri, variables) => resourceJson(uri.toString(), await readDocument(variables.slug, 'article', { ...readOptionsFromUri(uri, variables), language: 'fr' })),
  );

  server.registerResource(
    'article-en',
    new ResourceTemplate('l0g://en/articles/{slug}', {
      complete: { slug: (value) => articlesEn.map((article) => article.slug).filter((slug) => slug.startsWith(value)).slice(0, 20) },
    }),
    { title: 'English article', description: 'Published English l0g analysis with canonical French evidence references.', mimeType: 'application/json' },
    async (uri, variables) => resourceJson(uri.toString(), await readDocument(variables.slug, 'article', { ...readOptionsFromUri(uri, variables), language: 'en' })),
  );

  server.registerResource(
    'article-en-page',
    new ResourceTemplate('l0g://en/articles/{slug}{?section,offset,limit}', {
      complete: { slug: (value) => articlesEn.map((article) => article.slug).filter((slug) => slug.startsWith(value)).slice(0, 20) },
    }),
    { title: 'English article page', description: 'Paginated English analysis.', mimeType: 'application/json' },
    async (uri, variables) => resourceJson(uri.toString(), await readDocument(variables.slug, 'article', { ...readOptionsFromUri(uri, variables), language: 'en' })),
  );

  server.registerResource(
    'article-en-cursor',
    new ResourceTemplate('l0g://en/articles/{slug}{?cursor}', {
      complete: { slug: (value) => articlesEn.map((article) => article.slug).filter((slug) => slug.startsWith(value)).slice(0, 20) },
    }),
    { title: 'English article cursor', description: 'Opaque continuation cursor for an English analysis.', mimeType: 'application/json' },
    async (uri, variables) => resourceJson(uri.toString(), await readDocument(variables.slug, 'article', { ...readOptionsFromUri(uri, variables), language: 'en' })),
  );

  server.registerResource(
    'guide',
    new ResourceTemplate('l0g://guides/{slug}', {
      complete: { slug: (value) => guidesFr.map((guide) => guide.slug).filter((slug) => slug.startsWith(value)).slice(0, 20) },
    }),
    {
      title: 'Guide',
      description: 'Guide de référence l0g lu comme document ressource paginé.',
      mimeType: 'application/json',
    },
    async (uri, variables) => resourceJson(uri.toString(), await readDocument(variables.slug, 'guide', { ...readOptionsFromUri(uri, variables), language: 'fr' })),
  );

  server.registerResource(
    'guide-page',
    new ResourceTemplate('l0g://guides/{slug}{?section,offset,limit}', {
      complete: { slug: (value) => guidesFr.map((guide) => guide.slug).filter((slug) => slug.startsWith(value)).slice(0, 20) },
    }),
    {
      title: 'Guide page',
      description: 'Page ciblée d’un guide l0g : section, offset et limit explicites.',
      mimeType: 'application/json',
    },
    async (uri, variables) => resourceJson(uri.toString(), await readDocument(variables.slug, 'guide', { ...readOptionsFromUri(uri, variables), language: 'fr' })),
  );

  server.registerResource(
    'guide-cursor',
    new ResourceTemplate('l0g://guides/{slug}{?cursor}', {
      complete: { slug: (value) => guidesFr.map((guide) => guide.slug).filter((slug) => slug.startsWith(value)).slice(0, 20) },
    }),
    {
      title: 'Guide cursor',
      description: 'Continuation opaque d’un guide l0g via nextCursor.',
      mimeType: 'application/json',
    },
    async (uri, variables) => resourceJson(uri.toString(), await readDocument(variables.slug, 'guide', { ...readOptionsFromUri(uri, variables), language: 'fr' })),
  );

  server.registerResource(
    'guide-en',
    new ResourceTemplate('l0g://en/guides/{slug}', {
      complete: { slug: (value) => guidesEn.map((guide) => guide.slug).filter((slug) => slug.startsWith(value)).slice(0, 20) },
    }),
    { title: 'English guide', description: 'Published English l0g reference guide.', mimeType: 'application/json' },
    async (uri, variables) => resourceJson(uri.toString(), await readDocument(variables.slug, 'guide', { ...readOptionsFromUri(uri, variables), language: 'en' })),
  );

  server.registerResource(
    'guide-en-page',
    new ResourceTemplate('l0g://en/guides/{slug}{?section,offset,limit}', {
      complete: { slug: (value) => guidesEn.map((guide) => guide.slug).filter((slug) => slug.startsWith(value)).slice(0, 20) },
    }),
    { title: 'English guide page', description: 'Paginated English reference guide.', mimeType: 'application/json' },
    async (uri, variables) => resourceJson(uri.toString(), await readDocument(variables.slug, 'guide', { ...readOptionsFromUri(uri, variables), language: 'en' })),
  );

  server.registerResource(
    'guide-en-cursor',
    new ResourceTemplate('l0g://en/guides/{slug}{?cursor}', {
      complete: { slug: (value) => guidesEn.map((guide) => guide.slug).filter((slug) => slug.startsWith(value)).slice(0, 20) },
    }),
    { title: 'English guide cursor', description: 'Opaque continuation cursor for an English guide.', mimeType: 'application/json' },
    async (uri, variables) => resourceJson(uri.toString(), await readDocument(variables.slug, 'guide', { ...readOptionsFromUri(uri, variables), language: 'en' })),
  );

  server.registerResource(
    'claim',
    new ResourceTemplate('l0g://claims/{claim_id}', {
      complete: { claim_id: (value) => claimsList.map((claim) => claim.id).filter((id) => id.startsWith(value)).slice(0, 20) },
    }),
    {
      title: 'Claim',
      description: 'Relation affirmation-source avec références datées quand détectable et cliquables.',
      mimeType: 'application/json',
    },
    async (uri, variables) => {
      const id = uriValue(variables.claim_id);
      const claim = claimsById.get(id);
      if (!claim) resourceNotFound('claim', id);
      return resourceJson(uri.toString(), compactClaim(claim));
    },
  );

  server.registerResource(
    'source',
    new ResourceTemplate('l0g://sources/{source_id}', {
      complete: {
        source_id: (value) => [
          ...primarySources.map((source) => source.slug),
          ...referenceHosts.map((host) => host.host),
        ].filter((id) => id.startsWith(value)).slice(0, 20),
      },
    }),
    {
      title: 'Source',
      description: 'Source primaire suivie par l0g ou hôte effectivement cité par les claims.',
      mimeType: 'application/json',
    },
    async (uri, variables) => {
      const id = uriValue(variables.source_id);
      const source = primarySources.find((item) => item.slug === id) || referenceHosts.find((item) => item.host === id);
      if (!source) resourceNotFound('source', id);
      return resourceJson(uri.toString(), { id, ...source });
    },
  );

  server.registerResource(
    'signal-current',
    new ResourceTemplate('l0g://signals/{instrument}/current', {
      complete: { instrument: (value) => expectedSignalKeys.filter((key) => key.startsWith(value)).slice(0, 20) },
    }),
    {
      title: 'Current signal',
      description: 'Signal de risque courant pour un instrument.',
      mimeType: 'application/json',
    },
    async (uri, variables) => {
      const instrument = uriValue(variables.instrument);
      if (!expectedSignalKeys.includes(instrument)) resourceNotFound('signal', instrument);
      return resourceJson(uri.toString(), {
        instrument,
        snapshot: risk?.snapshot ?? null,
        generated: risk?.generated ?? null,
        current: signals[instrument],
        history: (riskEvents?.events || []).filter((event) => event.key === instrument),
        caveat: "Signal normalisé par instrument ; ne pas lire comme probabilité ou indice global comparable.",
      });
    },
  );

  server.registerResource(
    'methodology',
    new ResourceTemplate('l0g://methodologies/{instrument}', {
      complete: { instrument: (value) => methodologies.map((item) => item.slug).filter((slug) => slug.startsWith(value)).slice(0, 20) },
    }),
    {
      title: 'Methodology',
      description: 'Fiche méthodologique d’un dashboard ou signal l0g.',
      mimeType: 'application/json',
    },
    async (uri, variables) => {
      const instrument = uriValue(variables.instrument);
      const methodology = methodologies.find((item) => item.slug === instrument);
      if (!methodology) resourceNotFound('méthodologie', instrument);
      return resourceJson(uri.toString(), methodology);
    },
  );

  for (const prompt of agentPrompts) {
    const argsSchema = Object.fromEntries(prompt.arguments.map((argument) => {
      let schema = argument.values
        ? z.enum(argument.values)
        : z.string().min(argument.required ? 1 : 0).max(argument.maxLength || 4000);
      if (argument.pattern) schema = schema.regex(new RegExp(argument.pattern));
      if (!argument.required) schema = schema.optional();
      return [argument.name, schema.describe(argument.description)];
    }));
    server.registerPrompt(
      prompt.name,
      {
        title: prompt.title,
        description: prompt.description,
        argsSchema,
      },
      async (args) => renderAgentPrompt(prompt.name, args),
    );
  }

  server.registerTool(
    'get_agent_manifest',
    {
      description:
        "Renvoie le manifeste Agent Surface de l0g.fr : capacités, endpoints, règles d'usage, politiques de preuve et compteurs. " +
        "Point d'entrée recommandé pour découvrir les surfaces machine sans scraper.",
      inputSchema: {},
      outputSchema: AgentManifestOutput,
      annotations: { readOnlyHint: true },
    },
    async () => reply({
      version: agent.version,
      name: agent.name,
      description: agent.description,
      capabilities: agent.capabilities,
      endpoints: agent.endpoints,
      preferredUse: agent.preferredUse,
      prohibitedUse: agent.prohibitedUse,
      counts: agent.counts,
      proofPolicy: agent.proofPolicy,
      server: MCP_SERVER_INFO,
    })
  );

  server.registerTool(
    'get_risk_indices',
    {
      description:
        "Indices de risque publiés par l0g.fr (tableaux de bord macro US et zone euro, Yen Carry, Energie, Dette US) " +
        "à la cadence des snapshots, plus un résumé de la confluence 13F. Pas de temps réel strict, pas un conseil en investissement.",
      inputSchema: {},
      outputSchema: RiskIndicesOutput,
      annotations: { readOnlyHint: true },
    },
    async () => {
      if (!risk) return errorReply({ error: 'indices indisponibles' });
      return reply({
        snapshot: risk.snapshot ?? null,
        generated: risk.generated ?? null,
        indices: signals,
        complete: Object.values(signals).every((signal) => signal.availabilityStatus === 'available'),
        unavailable: Object.entries(signals)
          .filter(([, signal]) => signal.availabilityStatus !== 'available')
          .map(([key]) => key),
        confluence: risk.confluence ?? null,
        source: SITE + '/api/',
      });
    }
  );

  server.registerTool(
    'get_signal_history',
    {
      description:
        "Renvoie les observations datées des séries l0g, leur identité citable, leur version méthodologique, " +
        "les changements de niveau, l'état courant des scores et la confluence 13FLOW.",
      inputSchema: {
        key: z.enum(['us', 'eu', 'yen', 'energie', 'debt']).optional().describe('Signal optionnel : us, eu, yen, energie ou debt.'),
        limit: z.number().int().min(1).max(500).default(100).describe("Nombre maximum d'observations et d'événements retournés."),
      },
      outputSchema: SignalHistoryOutput,
      annotations: { readOnlyHint: true },
    },
    async ({ key, limit }) => {
      const history = signalHistory || {};
      let observations = Array.isArray(history.observations) ? history.observations.slice() : [];
      let levelChanges = Array.isArray(history.levelChanges)
        ? history.levelChanges.slice()
        : Array.isArray(riskEvents?.events)
          ? riskEvents.events.slice()
          : [];
      if (key) {
        observations = observations.filter((item) => item.instrument === key || item.key === key);
        levelChanges = levelChanges.filter((item) => item.instrument === key || item.key === key);
      }
      observations.sort((a, b) => String(b.seriesDate || b.observedAt).localeCompare(String(a.seriesDate || a.observedAt)));
      levelChanges.sort((a, b) => String(b.observedAt || b.ts).localeCompare(String(a.observedAt || a.ts)));
      const instruments = Array.isArray(history.instruments)
        ? history.instruments.filter((item) => !key || item.key === key)
        : [];
      return reply({
        version: history.version || '2',
        generated: history.generated || null,
        updated: history.generated || riskEvents?.updated || risk?.snapshot || risk?.generated || null,
        coverage: history.coverage || {},
        filters: { key: key || null },
        instruments,
        current: key ? { [key]: signals[key] ?? null } : signals,
        observations: observations.slice(0, limit),
        levelChanges: levelChanges.slice(0, limit),
        events: levelChanges.slice(0, limit),
        policy: history.policy || {},
        confluence: {
          updated: confluence?.updated || risk?.confluence?.updated || null,
          items: (confluence?.items || []).slice(0, 20),
          summary: risk?.confluence || null,
        },
        caveat: "Les scores 0-100 sont normalisés par instrument. Utiliser seriesDate pour la publication l0g et observedAt pour la date économique amont lorsqu'elle existe.",
      });
    }
  );

  server.registerTool(
    'get_risk_diff',
    {
      description:
        "Renvoie le Risk Diff l0g : ce qui a changé dans le risque depuis 1, 7 ou 30 jours. " +
        "Inclut signaux, sources fraîches ou stale, claims, modèles, articles reliés et niveau de confiance.",
      inputSchema: {
        window: z.enum(['1d', '7d', '30d']).optional().describe('Fenêtre optionnelle : 1d, 7d ou 30d.'),
      },
      outputSchema: RiskDiffOutput,
      annotations: { readOnlyHint: true },
    },
    async ({ window }) => {
      if (!riskDiff) return errorReply({ error: 'risk diff indisponible', url: `${SITE}/api/v1/risk-diff.json` });
      const windows = Array.isArray(riskDiff.windows) ? riskDiff.windows : [];
      if (window) {
        const selectedWindow = windows.find((item) => item.window === window);
        if (!selectedWindow) {
          return errorReply({
            error: 'fenêtre inconnue',
            requestedWindow: window,
            availableWindows: windows.map((item) => item.window),
          });
        }
        return reply({
          version: riskDiff.version,
          generated: riskDiff.generated,
          anchorDate: riskDiff.anchorDate,
          filters: { window },
          selectedWindow,
          freshness: riskDiff.freshness,
          limitations: riskDiff.limitations,
        });
      }
      return reply({
        version: riskDiff.version,
        generated: riskDiff.generated,
        anchorDate: riskDiff.anchorDate,
        filters: { window: null },
        windows,
        freshness: riskDiff.freshness,
        limitations: riskDiff.limitations,
      });
    }
  );

  server.registerTool(
    'get_black_box',
    {
      description:
        "Renvoie le Black Box Recorder l0g : frames point-in-time hashées des signaux de risque. " +
        "Avec une date, sélectionne la dernière frame publiée avant ou le jour demandé, sans reconstruction rétroactive.",
      inputSchema: {
        date: z.string().optional().describe('Date à rejouer au format YYYY-MM-DD. Si absente, renvoie la dernière frame.'),
        limitFrames: z.number().int().min(1).max(30).default(5).describe('Nombre de frames récentes à inclure quand date est absente.'),
      },
      outputSchema: BlackBoxOutput,
      annotations: { readOnlyHint: true },
    },
    async ({ date, limitFrames }) => {
      if (!blackBox) return errorReply({ error: 'black box indisponible', url: `${SITE}/api/v1/black-box.json` });
      const frames = Array.isArray(blackBox.frames) ? blackBox.frames : [];
      const sortedFrames = [...frames].sort((a, b) => String(a.date).localeCompare(String(b.date)));
      if (date) {
        const requestedDate = String(date).trim().slice(0, 10);
        if (!/^\d{4}-\d{2}-\d{2}$/.test(requestedDate)) {
          return errorReply({ error: 'date invalide', requestedDate: date, acceptedDateFormat: 'YYYY-MM-DD' });
        }
        const frame = sortedFrames.filter((item) => String(item.date) <= requestedDate).at(-1) || null;
        return reply({
          version: blackBox.version,
          generated: blackBox.generated,
          coverage: blackBox.coverage,
          replay: blackBox.replay,
          requestedDate,
          replayable: Boolean(frame),
          frame: frame ? (await readFrames([frame]))[0] : null,
          policy: blackBox.policy,
        });
      }
      const recent = await readFrames(sortedFrames.slice(-limitFrames));
      return reply({
        version: blackBox.version,
        generated: blackBox.generated,
        coverage: blackBox.coverage,
        replay: blackBox.replay,
        requestedDate: null,
        latestFrame: recent.at(-1) || null,
        frames: recent,
        policy: blackBox.policy,
      });
    }
  );

  server.registerTool(
    'get_openapi_schema',
    {
      description:
        "Expose le contrat OpenAPI public de l'Agent Surface l0g. Permet à un agent de découvrir les chemins, méthodes et schémas " +
        "sans récupérer tout le fichier si un résumé suffit.",
      inputSchema: {
        mode: z.enum(['summary', 'path', 'full']).default('summary').describe('summary pour index, path pour un endpoint, full pour le contrat complet.'),
        path: z.string().optional().describe('Requis avec mode=path : chemin OpenAPI exact, par exemple /api/v1/claims.json, sans domaine ni query string.'),
      },
      outputSchema: OpenapiOutput,
      annotations: { readOnlyHint: true },
    },
    async ({ mode, path }) => {
      if (mode === 'full') return reply(openapi);
      if (mode === 'path') {
        const clean = String(path || '').trim();
        if (!clean.startsWith('/')) return errorReply({
          error: 'path invalide',
          errorCode: 'invalid_arguments',
          nextAction: 'Utiliser mode=summary pour découvrir les chemins, puis mode=path avec un chemin exact commençant par /, sans domaine ni query string.',
        });
        const summary = summarizeOpenapi(openapi, clean);
        if (!summary.paths.length) return errorReply({
          error: 'path inconnu',
          errorCode: 'invalid_arguments',
          path: clean,
          knownPaths: Object.keys(openapi.paths || {}),
          nextAction: 'Reprendre un chemin exact de knownPaths, sans domaine ni query string.',
        });
        return reply(summary);
      }
      return reply(summarizeOpenapi(openapi));
    }
  );

  server.registerTool(
    'get_ndjson_feed',
    {
      description:
        "Lit les variantes NDJSON publiques de l'Agent Surface : catalog, claims, evidenceGraph, changes ou signalHistory. " +
        "Le feed est allowlisté ; aucun chemin arbitraire n'est accepté.",
      inputSchema: {
        feed: z.enum(['catalog', 'claims', 'evidenceGraph', 'changes', 'signalHistory']).describe('Flux NDJSON à lire.'),
        recordType: z.string().optional().describe('Filtre recordType optionnel, par exemple claim, article, node, edge ou change.'),
        limit: z.number().int().min(1).max(200).default(50).describe('Nombre maximum de lignes renvoyées.'),
      },
      outputSchema: NdjsonOutput,
      annotations: { readOnlyHint: true },
    },
    async ({ feed, recordType, limit }) => {
      const { spec, totalLines, totalMatches, records } = await readNdjsonFeed(dataDir, feed, limit, recordType);
      return reply({
        feed,
        path: `/${spec.path}`,
        role: spec.role,
        totalLines,
        totalMatches,
        count: records.length,
        truncated: records.length < totalMatches,
        recordType: recordType || null,
        records,
      });
    }
  );

  server.registerTool(
    'get_freshness',
    {
      description:
        "Renvoie la fraîcheur du corpus l0g : derniers contenus, compteurs, endpoints disponibles et politique de fraîcheur. " +
        "À appeler avant de présenter un snapshot comme actuel.",
      inputSchema: {
        limit: z.number().int().min(1).max(20).default(10).describe('Nombre de derniers contenus à renvoyer.'),
      },
      outputSchema: FreshnessOutput,
      annotations: { readOnlyHint: true },
    },
    async ({ limit }) => reply({
      version: freshness.version,
      generated: freshness.generated,
      latest: (freshness.latest || []).slice(0, limit),
      corpus: freshness.corpus,
      endpoints: freshness.endpoints,
      signalFreshness: freshness.signalFreshness,
      freshnessPolicy: freshness.freshnessPolicy,
    })
  );

  server.registerTool(
    'search_content',
    {
      description:
        "Recherche locale sur l0g.fr par type. Texte des analyses et guides, index des références et métadonnées des autres pages. " +
        "Par défaut, le serveur utilise l'index bilingue canonique partagé avec l'Agent Surface et WebMCP, sans fournisseur externe. " +
        "Le mode catalog conserve l'ancien scoring léger sur titre, tags, topics et description.",
      inputSchema: {
        query: z.string().min(1).max(200).describe('Termes de recherche.'),
        type: ContentType.optional().describe('Famille de contenus. Le mode catalog couvre uniquement article et guide.'),
        language: LanguageSchema.optional().describe('Langue optionnelle : fr ou en. Sans filtre, recherche bilingue.'),
        mode: z.enum(['fulltext', 'catalog']).default('fulltext').describe('fulltext pour le corps des pages, catalog pour le scoring catalogue historique.'),
        limit: z.number().int().min(1).max(10).default(5).describe('Nombre maximum de résultats.'),
      },
      outputSchema: SearchOutput,
      annotations: { readOnlyHint: true },
    },
    async ({ query, language, mode, limit, type }) => {
      const tokens = norm(query).split(/\s+/).filter(Boolean);
      if (!tokens.length) return reply({ query, mode: mode || 'fulltext', count: 0, results: [] });
      if ((mode || 'fulltext') === 'fulltext') {
        const results = await searchFullText(dataDir, catalog, sharedSearchIndex, query, limit, language, { type });
        return reply({
          query,
          language: language || null,
          mode: 'fulltext',
          backend: 'shared-agent-search-index',
          coverage: ['title', 'tags', 'topics', 'description', 'body'],
          count: results.length,
          results,
        });
      }
      const pool = [
        ...articles.map((a) => ({ ...a, type: 'article' })),
        ...guides.map((g) => ({ ...g, type: 'guide' })),
      ].filter((item) => (!language || item.language === language) && (!type || item.type === type));
      const ranked = pool
        .map((it) => ({ it, s: score(it, tokens) }))
        .filter((x) => x.s > 0)
        .sort((a, b) => b.s - a.s || String(b.it.date).localeCompare(String(a.it.date)))
        .slice(0, limit)
        .map((x) => ({
          type: x.it.type, slug: x.it.slug, title: x.it.title, url: x.it.url,
          canonicalId: x.it.canonicalId, language: x.it.language || 'fr', translationStatus: x.it.translationStatus,
          date: x.it.date, description: x.it.description, score: x.s,
        }));
      return reply({
        query,
        language: language || null,
        mode: 'catalog',
        backend: 'catalog-weighted-lexical',
        coverage: ['title', 'tags', 'topics', 'description'],
        count: ranked.length,
        results: ranked,
      });
    }
  );

  server.registerTool(
    'build_research_pack',
    {
      description:
        "Compose en un appel un paquet de recherche déterministe : documents classés, claims canoniques, sources primaires, " +
        "liens claim -> preuve, fraîcheur, Risk Diff, éléments adverses, limites et URLs citables. Ne produit aucune opinion d’investissement.",
      inputSchema: {
        query: z.string().min(2).max(200).describe('Question ou thème de recherche.'),
        language: LanguageSchema.describe('Langue des documents recherchés : fr ou en.'),
        asOf: z.string().optional().describe('Date point-in-time optionnelle au format YYYY-MM-DD.'),
        riskWindow: z.enum(['1d', '7d', '30d']).default('7d').describe('Fenêtre Risk Diff.'),
        limit: z.number().int().min(1).max(10).default(5).describe('Nombre maximum de documents.'),
      },
      outputSchema: ResearchPackOutput,
      annotations: { readOnlyHint: true },
    },
    async ({ query, language, asOf, riskWindow, limit }) => {
      const requestedAsOf = asOf ? String(asOf).trim() : null;
      if (requestedAsOf && (!/^\d{4}-\d{2}-\d{2}$/.test(requestedAsOf)
        || !Number.isFinite(Date.parse(`${requestedAsOf}T00:00:00Z`))
        || new Date(`${requestedAsOf}T00:00:00Z`).toISOString().slice(0, 10) !== requestedAsOf)) {
        return errorReply({ error: 'asOf invalide', errorCode: 'invalid_date', acceptedDateFormat: 'YYYY-MM-DD' });
      }
      const queryTokens = tokensOf(query);
      if (!queryTokens.length) return errorReply({ error: 'requête sans terme de recherche', errorCode: 'invalid_arguments' });
      const minimum = Math.min(queryTokens.length, Math.max(2, Math.ceil(queryTokens.length * 0.6)));
      const documents = await searchFullText(dataDir, catalog, sharedSearchIndex, query, limit, language, {
        minimum, asOf: requestedAsOf,
      });
      if (!requestedAsOf) {
        for (const doc of documents) doc.connections = library.connections(doc.url, 4);
      }
      const canonicalArticleSlugs = new Set(documents
        .filter((document) => document.type === 'article' && String(document.canonicalId || '').startsWith('article:'))
        .map((document) => String(document.canonicalId).slice('article:'.length)));
      const rankedClaims = [...canonicalArticleSlugs].flatMap(slug => claimsByArticle.get(slug) || [])
        .map((claim) => {
          const text = norm(`${claim.claim} ${claim.articleTitle}`);
          const relevance = queryTokens.reduce((total, token) => total + (text.includes(token) ? 1 : 0), 0);
          return { claim, relevance };
        })
        .sort((a, b) => b.relevance - a.relevance || String(a.claim.id).localeCompare(String(b.claim.id)))
        .slice(0, Math.min(30, Math.max(limit * 4, limit)))
        .map(({ claim }) => compactClaim(claim));
      const referenceMap = new Map();
      for (const claim of rankedClaims) {
        for (const reference of claim.references || []) {
          if (reference.href && !referenceMap.has(reference.href)) referenceMap.set(reference.href, reference);
        }
      }
      const referenceHostsUsed = new Set([...referenceMap.values()].map((reference) => reference.host || hostFromUrl(reference.href)).filter(Boolean));
      const selectedPrimarySources = primarySources.filter((source) => {
        const sourceHost = hostFromUrl(source.officialUrl);
        return [...referenceHostsUsed].some((host) => host === sourceHost || host.endsWith(`.${sourceHost}`));
      });
      const claimEvidence = rankedClaims.map((claim) => ({
        claimId: claim.id,
        claimResource: `l0g://claims/${encodeURIComponent(claim.id)}`,
        evidenceTool: { name: surface === 'compact' ? 'get_evidence' : 'get_claims', arguments: { claimId: claim.id, includeEvidence: true } },
        articleUrl: claim.articleUrl,
        references: (claim.references || []).map((reference) => reference.href),
      }));
      const selectedRiskWindow = (riskDiff?.windows || []).find((item) => item.window === riskWindow) || null;
      const archiveFrames = Array.isArray(blackBox?.frames) ? [...blackBox.frames].sort((a, b) => String(a.date).localeCompare(String(b.date))) : [];
      const selectedFrame = requestedAsOf ? archiveFrames.filter((frame) => String(frame.date) <= requestedAsOf).at(-1) || null : archiveFrames.at(-1) || null;
      const adversePattern = /\b(?:risque|baisse|contraction|stress|dégradation|degradation|incertitude|inversement|adverse|downside|decline|contraction|uncertainty|contradiction|counterpoint)\b/iu;
      const adversarialFindings = rankedClaims
        .filter((claim) => ['inférence', 'scénario'].includes(claim.kind) || adversePattern.test(claim.claim))
        .slice(0, 10)
        .map((claim) => ({
          claimId: claim.id,
          kind: claim.kind,
          text: claim.claim,
          status: 'candidate-not-verified-contradiction',
          basis: ['inférence', 'scénario'].includes(claim.kind) ? 'claim prospective ou inférentielle' : 'marqueur lexical adverse',
        }));
      const knownLimitations = [
        'Composition déterministe de surfaces existantes ; aucune opinion ni recommandation d’investissement.',
        'Les claims anglaises ne sont pas dupliquées : les documents EN pointent vers les claims canoniques françaises.',
        'Les éléments adverses sont des candidats lexicaux ou typés, pas des contradictions validées automatiquement.',
        ...(riskDiff?.limitations || []),
      ];
      if (requestedAsOf) knownLimitations.push('Les pages sans date de publication ISO et les révisions datées après la date demandée sont écartées.');
      if (requestedAsOf && !selectedFrame) knownLimitations.push('Aucune frame Black Box archivée avant asOf : le paquet est filtré par date mais ne constitue pas un replay point-in-time probant.');
      if (requestedAsOf && selectedFrame) knownLimitations.push('La frame asOf atteste les hashes et l’état Black Box archivés ; les documents et claims renvoyés restent le corpus courant filtré par date, pas une copie historique de leurs octets.');
      const citationUrls = [...new Set([
        ...documents.map((document) => document.url),
        ...rankedClaims.map((claim) => claim.articleUrl),
        ...referenceMap.keys(),
        ...selectedPrimarySources.map((source) => source.officialUrl),
      ].filter(Boolean))];
      return reply({
        version: '1', query, language,
        parameters: { asOf: requestedAsOf, riskWindow, limit },
        asOf: {
          requested: requestedAsOf,
          replayable: requestedAsOf ? Boolean(selectedFrame) : null,
          scope: requestedAsOf ? 'black-box-frame-only' : null,
          frameId: selectedFrame?.frameId || null,
          frameHash: selectedFrame?.frameHash || null,
          archiveStartDate: blackBox?.replay?.archiveStartDate || null,
        },
        documents,
        claims: rankedClaims,
        primarySources: selectedPrimarySources,
        claimEvidence,
        freshness: {
          generated: freshness.generated,
          corpus: freshness.corpus,
          signalFreshness: freshness.signalFreshness,
          translations: documents.filter((document) => document.language === 'en').map((document) => ({ canonicalId: document.canonicalId, status: document.translationStatus ?? null })),
        },
        riskDiff: selectedRiskWindow ? { anchorDate: riskDiff.anchorDate, window: selectedRiskWindow, freshness: riskDiff.freshness } : null,
        adversarialFindings,
        knownLimitations,
        citationUrls,
      });
    }
  );


  server.registerTool(
    'get_claims',
    {
      description:
        "Interroge les trois relations affirmation-source structurantes au maximum par article l0g. Filtrage par article, type de claim " +
        "(fait, estimation, inférence ou scénario) et texte. Renvoie les références cliquables, datées quand détectable.",
      inputSchema: {
        claimId: z.string().optional().describe('Identifiant exact pour obtenir une claim unique.'),
        articleSlug: z.string().optional().describe("Slug d'article optionnel."),
        language: LanguageSchema.optional().describe('Langue du slug fourni. Une claim reste canonique en français.'),
        sourceId: z.string().optional().describe('Slug de source, nom ou hôte cité.'),
        kind: ClaimKindSchema.optional().describe('Type de claim optionnel.'),
        query: z.string().optional().describe('Filtre texte optionnel dans la claim ou le titre article.'),
        includeEvidence: z.boolean().default(false).describe("Inclut le voisinage de preuve quand une seule claim est renvoyée."),
        limit: z.number().int().min(1).max(50).default(10).describe('Nombre maximum de claims.'),
      },
      outputSchema: ClaimsOutput,
      annotations: { readOnlyHint: true },
    },
    async ({ claimId, articleSlug, language, sourceId, kind, query, includeEvidence, limit }) => {
      let list = claims.claims || [];
      let resolvedSource = null;
      if (claimId) {
        const found = findClaimById(claimId);
        if (!found.claim) return errorReply({ error: 'claim inconnue', claimId: found.id });
        list = [found.claim];
      }
      if (articleSlug) {
        const record = resolveCatalogDocument(articleSlug, 'article', language);
        const clean = record?.evidenceRef?.articleSlug || cleanSlug(articleSlug);
        list = list.filter((claim) => claim.articleSlug === clean);
      }
      if (sourceId) {
        resolvedSource = findSource(sourceId);
        list = list.filter(claim => (claim.references || []).some(ref => referenceMatchesSource(ref, resolvedSource.id, resolvedSource)));
      }
      if (kind) list = list.filter((claim) => claim.kind === kind);
      if (query) {
        const tokens = norm(query).split(/\s+/).filter(Boolean);
        list = list.filter((claim) => tokens.every((tok) => norm(`${claim.claim} ${claim.articleTitle}`).includes(tok)));
      }
      list = list.slice(0, limit).map(compactClaim);
      let evidence = null;
      let directEvidence = null;
      let relatedContent = null;
      if (includeEvidence && list.length === 1) {
        const fullClaim = findClaimById(list[0].id).claim;
        const direct = directEvidenceForClaims([`claim:${list[0].id}`], 80);
        evidence = proofDepthForClaim(fullClaim);
        directEvidence = direct.section;
        relatedContent = relatedContentForAnchors(direct.anchors, 80);
      }
      return reply({
        version: claims.version,
        count: list.length,
        filters: { claimId: claimId || null, articleSlug: articleSlug || null, language: language || null, sourceId: sourceId || null, kind: kind || null, query: query || null },
        claimId: list.length === 1 ? list[0].id : undefined,
        sourceId: resolvedSource?.id,
        source: resolvedSource?.source || undefined,
        claimKinds,
        claims: list,
        evidence: evidence || undefined,
        directEvidence: directEvidence || undefined,
        relatedContent: relatedContent || undefined,
        policy: claims.policy,
      });
    }
  );

  if (process.env.MCP_ENABLE_LEGACY_CLAIM_TOOLS === '1') server.registerTool(
    'get_claim',
    {
      description:
        "Renvoie une claim précise par identifiant, avec ses références cliquables, datées quand détectable. " +
        "Utiliser list_article_claims ou get_claims pour découvrir les identifiants.",
      inputSchema: {
        claimId: z.string().min(1).describe("Identifiant de claim, par exemple dollar-yen-intervention-risque-carry-2026:claim-a1b2c3d4e5f6a7."),
      },
      outputSchema: ClaimOutput,
      annotations: { readOnlyHint: true },
    },
    async ({ claimId }) => {
      const { id, claim } = findClaimById(claimId);
      if (!claim) return errorReply({ error: 'claim inconnue', claimId: id });
      return reply({
        claimId: id,
        claim: compactClaim(claim),
        resource: `l0g://claims/${encodeURIComponent(id)}`,
        articleResource: `l0g://articles/${encodeURIComponent(claim.articleSlug)}`,
        evidenceTool: { name: 'get_claim_evidence', arguments: { claimId: id } },
      });
    }
  );

  if (process.env.MCP_ENABLE_LEGACY_CLAIM_TOOLS === '1') server.registerTool(
    'get_claim_evidence',
    {
      description:
        "Renvoie la preuve d'une claim : affirmation, type, références, profondeur de preuve et voisinage du graphe " +
        "article -> claim -> référence -> source. Les contenus reliés par hôte/source commune sont séparés de la preuve directe.",
      inputSchema: {
        claimId: z.string().min(1).describe("Identifiant de claim."),
        limit: z.number().int().min(10).max(160).default(80).describe('Nombre maximum de nœuds dans le voisinage de preuve.'),
      },
      outputSchema: ClaimEvidenceOutput,
      annotations: { readOnlyHint: true },
    },
    async ({ claimId, limit }) => {
      const { id, claim } = findClaimById(claimId);
      if (!claim) return errorReply({ error: 'claim inconnue', claimId: id });
      const direct = directEvidenceForClaims([`claim:${id}`], limit);
      const related = relatedContentForAnchors(direct.anchors, limit);
      return reply({
        claimId: id,
        claim: compactClaim(claim),
        evidence: proofDepthForClaim(claim),
        references: (claim.references || []).map((reference) => ({
          label: reference.label,
          href: reference.href,
          host: reference.host,
          kind: reference.kind,
          date: reference.date,
          dateLabel: reference.dateLabel,
          sourcePublicationDate: reference.sourcePublicationDate,
          sourcePublicationDateLabel: reference.sourcePublicationDateLabel,
          retrievedAt: reference.retrievedAt,
          indexedAt: reference.indexedAt,
          })),
        returned: {
          directEvidence: direct.section.returned,
          relatedContent: related.returned,
        },
        directEvidence: direct.section,
        relatedContent: related,
        nodes: direct.section.nodes,
        edges: direct.section.edges,
      });
    }
  );

  if (process.env.MCP_ENABLE_LEGACY_CLAIM_TOOLS === '1') server.registerTool(
    'list_article_claims',
    {
      description:
        "Liste les claims d'un article donné, avec filtrage optionnel par type. " +
        "C'est le chemin recommandé pour passer d'un article à ses affirmations vérifiables.",
      inputSchema: {
        articleSlug: z.string().min(1).describe("Slug d'article."),
        language: LanguageSchema.optional().describe('Langue du slug fourni. Les claims renvoyées restent canoniques en français.'),
        kind: ClaimKindSchema.optional().describe('Type de claim optionnel.'),
        limit: z.number().int().min(1).max(100).default(50).describe('Nombre maximum de claims.'),
      },
      outputSchema: ArticleClaimsOutput,
      annotations: { readOnlyHint: true },
    },
    async ({ articleSlug, language, kind, limit }) => {
      const article = resolveCatalogDocument(articleSlug, 'article', language);
      const slug = article?.evidenceRef?.articleSlug || cleanSlug(articleSlug);
      if (!article) return errorReply({ error: 'article inconnu', articleSlug: slug });
      let list = claimsByArticle.get(slug) || [];
      if (kind) list = list.filter((claim) => claim.kind === kind);
      list = list.slice(0, limit).map(compactClaim);
      return reply({
        articleSlug: slug,
        article,
        count: list.length,
        filters: { language: language || null, kind: kind || null },
        claims: list,
        resources: list.map((claim) => `l0g://claims/${encodeURIComponent(claim.id)}`),
      });
    }
  );

  if (process.env.MCP_ENABLE_LEGACY_CLAIM_TOOLS === '1') server.registerTool(
    'find_claims_by_source',
    {
      description:
        "Trouve les claims liées à une source primaire ou à un hôte cité. Accepte un slug de source l0g " +
        "(ex: federal-reserve-fred), un nom ou un host (ex: fred.stlouisfed.org).",
      inputSchema: {
        sourceId: z.string().min(1).describe('Slug de source, nom ou host.'),
        kind: ClaimKindSchema.optional().describe('Type de claim optionnel.'),
        limit: z.number().int().min(1).max(100).default(20).describe('Nombre maximum de claims.'),
      },
      outputSchema: ClaimsBySourceOutput,
      annotations: { readOnlyHint: true },
    },
    async ({ sourceId, kind, limit }) => {
      const { resolved, claims: sourceClaims } = claimsForSource(sourceId, { kind, limit });
      return reply({
        sourceId: resolved.id,
        source: resolved.source ? { type: resolved.sourceType, ...resolved.source } : null,
        count: sourceClaims.length,
        filters: { kind: kind || null },
        claims: sourceClaims,
      });
    }
  );

  if (process.env.MCP_ENABLE_LEGACY_CLAIM_TOOLS === '1') server.registerTool(
    'get_source',
    {
      description:
        "Renvoie une source primaire l0g ou un hôte cité, puis les claims qui s'y rattachent. " +
        "Complète list_sources quand un agent veut auditer une institution ou un domaine précis.",
      inputSchema: {
        sourceId: z.string().min(1).describe('Slug de source, nom ou host.'),
        limit: z.number().int().min(1).max(50).default(10).describe('Nombre maximum de claims liées.'),
      },
      outputSchema: SourceOutput,
      annotations: { readOnlyHint: true },
    },
    async ({ sourceId, limit }) => {
      const { resolved, claims: sourceClaims } = claimsForSource(sourceId, { limit });
      if (!resolved.source && !sourceClaims.length) return errorReply({ error: 'source inconnue', sourceId: resolved.id });
      return reply({
        sourceId: resolved.id,
        sourceType: resolved.sourceType || 'referenceMatch',
        source: resolved.source,
        claimsCount: sourceClaims.length,
        claims: sourceClaims,
      });
    }
  );

  server.registerTool(
    'verify_artifact',
    {
      description:
        "Vérifie un artefact Agent Surface à partir du manifeste d'intégrité publié. " +
        "Le chemin doit correspondre à un snapshot connu ; aucune lecture de chemin arbitraire n'est faite.",
      inputSchema: {
        path: z.string().min(1).describe('Chemin public, par exemple /api/v1/evidence-graph.json.'),
        sha256: z.string().optional().describe('Empreinte SHA-256 optionnelle à comparer au snapshot canonique.'),
      },
      outputSchema: VerifyArtifactOutput,
      annotations: { readOnlyHint: true },
    },
    async ({ path, sha256 }) => {
      const cleanPath = String(path || '').trim();
      const snapshot = (integrity.snapshots || []).find((item) => item.path === cleanPath);
      if (!snapshot) {
        return reply({
          error: 'artefact inconnu',
          path: cleanPath,
          knownPaths: (integrity.snapshots || []).map((item) => item.path),
        });
      }
      const expected = String(snapshot.canonicalSha256 || '').toLowerCase();
      const provided = sha256 ? String(sha256).trim().toLowerCase() : null;
      return reply({
        path: cleanPath,
        verified: provided ? provided === expected : null,
        algorithm: integrity.algorithm,
        expectedSha256: expected,
        providedSha256: provided,
        snapshot: compactSnapshot(snapshot),
        canonicalization: integrity.canonicalization,
        verification: integrity.verification,
      });
    }
  );

  server.registerTool(
    'get_changes',
    {
      description:
        "Interroge le changefeed machine avec filtres de type, slug et date minimale. " +
        "Inclut objectId, version/hash courant, statut de diff et type de changement sémantique.",
      inputSchema: {
        contentType: z.enum(['article', 'guide', 'policy']).optional().describe('Type de contenu optionnel.'),
        slug: z.string().optional().describe('Slug optionnel pour cibler un contenu.'),
        since: z.string().optional().describe('Date ISO optionnelle, incluse, par exemple 2026-06-27.'),
        limit: z.number().int().min(1).max(100).default(20).describe("Nombre maximum d'entrées."),
      },
      outputSchema: ChangesOutput,
      annotations: { readOnlyHint: true },
    },
    async ({ contentType, slug, since, limit }) => {
      const entries = filterChanges({ contentType, slug, since, limit });
      return reply({
        version: changes.version,
        generated: changes.generated,
        count: entries.length,
        filters: { contentType: contentType || null, slug: slug ? cleanSlug(slug) : null, since: since || null },
        feedPolicy: changes.feedPolicy,
        entries,
      });
    }
  );

  server.registerTool(
    'get_evidence_graph',
    {
      description:
        "Renvoie un sous-graphe de preuve l0g : articles, claims, références, hôtes, sources primaires et datasets. " +
        "Avec articleSlug, la preuve directe est séparée des contenus reliés par hôte/source/dataset commun.",
      inputSchema: {
        articleSlug: z.string().optional().describe("Slug d'article optionnel pour extraire son voisinage de graphe."),
        language: LanguageSchema.optional().describe('Langue du slug fourni. Le graphe de preuve reste canonique en français.'),
        nodeType: z.enum(['article', 'claim', 'reference', 'host', 'primarySource', 'dataset']).optional().describe('Type de nœud optionnel.'),
        limit: z.number().int().min(1).max(200).default(80).describe('Nombre maximum de nœuds renvoyés.'),
      },
      outputSchema: EvidenceGraphOutput,
      annotations: { readOnlyHint: true },
    },
    async ({ articleSlug, language, nodeType, limit }) => {
      let nodes = evidenceGraph.nodes || [];
      const edges = evidenceGraph.edges || [];
      let directSection = null;
      let relatedSection = null;
      if (articleSlug) {
        const record = resolveCatalogDocument(articleSlug, 'article', language);
        const clean = record?.evidenceRef?.articleSlug || cleanSlug(articleSlug);
        const articleId = `article:${clean}`;
        const articleClaimIds = edges
          .filter((edge) => edge.type === 'contains' && edge.from === articleId)
          .map((edge) => edge.to);
        const direct = directEvidenceForClaims(articleClaimIds, limit);
        directSection = direct.section;
        relatedSection = relatedContentForAnchors(direct.anchors, limit);
        nodes = directSection.nodes;
        if (nodeType) {
          nodes = nodes.filter((node) => node.type === nodeType);
          const typedIds = new Set(nodes.map((node) => node.id));
          const typedEdges = directSection.edges.filter((edge) => typedIds.has(edge.from) && typedIds.has(edge.to));
          directSection = graphSection(
            'directEvidence',
            directSection.policy,
            nodes,
            typedEdges,
            limit
          );
        }
        const selectedIds = new Set(directSection.nodes.map((node) => node.id));
        const selectedEdges = directSection.edges.filter((edge) => selectedIds.has(edge.from) && selectedIds.has(edge.to));
        return reply({
          version: evidenceGraph.version,
          generated: evidenceGraph.generated,
          counts: evidenceGraph.counts,
          returned: {
            nodes: selectedIds.size,
            edges: selectedEdges.length,
            directEvidence: directSection.returned,
            relatedContent: relatedSection.returned,
          },
          filters: { articleSlug: clean, requestedLanguage: language || null, canonicalLanguage: 'fr', nodeType: nodeType || null },
          graphPolicy: {
            ...evidenceGraph.graphPolicy,
            traversal:
              'Le filtre articleSlug renvoie uniquement la preuve directe de l’article. Les contenus reliés par hôte/source/dataset commun sont isolés dans relatedContent.',
          },
          directEvidence: directSection,
          relatedContent: relatedSection,
          nodes: directSection.nodes.slice(0, limit),
          edges: selectedEdges,
        });
      }
      if (nodeType) nodes = nodes.filter((node) => node.type === nodeType);
      const candidateIds = new Set(nodes.map((node) => node.id));
      const candidateEdges = edges.filter((edge) => candidateIds.has(edge.from) && candidateIds.has(edge.to));
      let selectedEdges = [];
      let selectedIds = new Set();
      if (!nodeType && candidateEdges.length) {
        const articleId = articleSlug
          ? `article:${String(articleSlug).trim().replace(/^https?:\/\/[^/]+/i, '').replace(/^\/+|\/+$/g, '').replace(/^posts\//, '')}`
          : null;
        const rank = (edge) => {
          if (articleId && (edge.from === articleId || edge.to === articleId)) return 0;
          if (edge.type === 'contains') return 1;
          if (edge.type === 'cites') return 2;
          if (edge.type === 'hostedBy') return 3;
          if (edge.type === 'matchesPrimarySource') return 4;
          return 5;
        };
        for (const edge of [...candidateEdges].sort((a, b) => rank(a) - rank(b))) {
          const next = new Set(selectedIds);
          next.add(edge.from);
          next.add(edge.to);
          if (next.size > limit && selectedEdges.length > 0) continue;
          selectedIds = next;
          selectedEdges.push(edge);
          if (selectedIds.size >= limit) break;
        }
        nodes = nodes.filter((node) => selectedIds.has(node.id));
      } else {
        selectedIds = new Set(nodes.slice(0, limit).map((node) => node.id));
        selectedEdges = candidateEdges.filter((edge) => selectedIds.has(edge.from) && selectedIds.has(edge.to));
        nodes = nodes.slice(0, limit);
      }
      selectedEdges = selectedEdges.slice(0, Math.max(limit * 3, 20));
      return reply({
        version: evidenceGraph.version,
        generated: evidenceGraph.generated,
        counts: evidenceGraph.counts,
        returned: { nodes: selectedIds.size, edges: selectedEdges.length },
        filters: { articleSlug: articleSlug || null, nodeType: nodeType || null },
        graphPolicy: evidenceGraph.graphPolicy,
        nodes: nodes.slice(0, limit),
        edges: selectedEdges,
      });
    }
  );

  server.registerTool(
    'list_sources',
    {
      description:
        "Liste les sources primaires institutionnelles suivies par l0g et les hôtes effectivement cités par les claims. " +
        "Utile pour auditer l'origine des preuves.",
      inputSchema: {
        sourceId: z.string().optional().describe('Source précise à résoudre, par slug, nom ou hôte.'),
        mode: z.enum(['primary', 'hosts', 'both']).default('both').describe('Type de sources à renvoyer.'),
        includeClaims: z.boolean().default(false).describe('Inclut les claims associées quand sourceId est fourni.'),
        limit: z.number().int().min(1).max(100).default(30).describe('Nombre maximum de sources ou hôtes.'),
      },
      outputSchema: SourcesOutput,
      annotations: { readOnlyHint: true },
    },
    async ({ sourceId, mode, includeClaims, limit }) => {
      if (sourceId) {
        const found = claimsForSource(sourceId, { limit });
        if (!found.resolved.source && !found.claims.length) return errorReply({ error: 'source inconnue', sourceId: found.resolved.id });
        return reply({
          version: sources.version,
          sourceId: found.resolved.id,
          sourceType: found.resolved.sourceType || 'referenceMatch',
          source: found.resolved.source,
          claimsCount: found.claims.length,
          claims: includeClaims ? found.claims : [],
        });
      }
      return reply({
        version: sources.version,
        counts: sources.counts,
        sourcePolicy: sources.sourcePolicy,
        primarySources: mode === 'hosts' ? [] : (sources.primarySources || []).slice(0, limit),
        referenceHosts: mode === 'primary' ? [] : (sources.referenceHosts || []).slice(0, limit),
      });
    }
  );

  server.registerTool(
    'get_integrity',
    {
      description:
        "Renvoie les empreintes SHA-256 canoniques des surfaces Agent Surface, JSON et NDJSON. " +
        "Utile pour vérifier qu'un agent a ingéré un snapshot précis.",
      inputSchema: {
        path: z.string().optional().describe('Chemin optionnel, par exemple /api/v1/claims.ndjson.'),
      },
      outputSchema: IntegrityOutput,
      annotations: { readOnlyHint: true },
    },
    async ({ path }) => {
      let snapshots = integrity.snapshots || [];
      if (path) snapshots = snapshots.filter((snapshot) => snapshot.path === path);
      return reply({
        version: integrity.version,
        generated: integrity.generated,
        algorithm: integrity.algorithm,
        canonicalization: integrity.canonicalization,
        count: snapshots.length,
        snapshots: snapshots.map(compactSnapshot),
        verification: integrity.verification,
      });
    }
  );

  server.registerTool(
    'get_changefeed',
    {
      description:
        "Renvoie les dernières publications, révisions et politiques avec objectId, version/hash courant, statut de diff et changement sémantique. " +
        "À utiliser pour surveiller le corpus sans tout rescanner.",
      inputSchema: {
        contentType: z.enum(['article', 'guide', 'policy']).optional().describe('Type de contenu optionnel.'),
        limit: z.number().int().min(1).max(100).default(20).describe("Nombre maximum d'entrées."),
      },
      outputSchema: ChangefeedOutput,
      annotations: { readOnlyHint: true },
    },
    async ({ contentType, limit }) => {
      let entries = changes.entries || [];
      if (contentType) entries = entries.filter((entry) => entry.contentType === contentType);
      entries = entries.slice(0, limit);
      return reply({
        version: changes.version,
        generated: changes.generated,
        count: entries.length,
        feedPolicy: changes.feedPolicy,
        entries,
      });
    }
  );

  server.registerTool(
    'list_recent_analyses',
    {
      description:
        "Liste les analyses (articles) les plus récentes de l0g.fr, de la plus récente à la plus ancienne, " +
        "avec titre, URL, date, description et thèmes.",
      inputSchema: {
        language: LanguageSchema.optional().describe('Langue optionnelle : fr ou en. Sans filtre, liste bilingue.'),
        limit: z.number().int().min(1).max(20).default(5).describe("Nombre d'analyses à renvoyer."),
      },
      outputSchema: AnalysisListOutput,
      annotations: { readOnlyHint: true },
    },
    async ({ language, limit }) => {
      const list = articles.filter((a) => !language || a.language === language).slice(0, limit).map((a) => ({
        canonicalId: a.canonicalId, language: a.language, translationStatus: a.translationStatus,
        title: a.title, url: a.url, date: a.date, description: a.description, tags: a.tags,
      }));
      return reply({ language: language || null, count: list.length, analyses: list });
    }
  );

  server.registerTool(
    'list_guides',
    {
      description:
        "Liste les guides de référence de l0g.fr (pages piliers durables : 13F, Form 4, GENIUS Act, OFAC, MiCA...), " +
        "avec titre, URL, description et résumé définitionnel.",
      inputSchema: {
        language: LanguageSchema.optional().describe('Langue optionnelle : fr ou en. Sans filtre, liste bilingue.'),
      },
      outputSchema: GuideListOutput,
      annotations: { readOnlyHint: true },
    },
    async ({ language }) => {
      const list = guides.filter((g) => !language || g.language === language).map((g) => ({
        canonicalId: g.canonicalId, language: g.language, translationStatus: g.translationStatus,
        title: g.title, url: g.url, date: g.date, description: g.description, summary: g.summary, tags: g.tags,
      }));
      return reply({ language: language || null, count: list.length, guides: list });
    }
  );

  server.registerTool(
    'search_by_topic',
    {
      description:
        "Liste les analyses rattachées à un sujet (hub thématique) de l0g.fr. " +
        "Accepte un slug ou un libellé approchant ; les sujets disponibles sont renvoyés avec une erreur de résolution.",
      inputSchema: {
        topic: z.string().describe('Slug ou libellé du sujet.'),
        language: LanguageSchema.optional().describe('Langue optionnelle : fr ou en. Sans filtre, recherche bilingue.'),
        limit: z.number().int().min(1).max(20).default(10).describe("Nombre maximum d'analyses."),
      },
      outputSchema: TopicOutput,
      annotations: { readOnlyHint: true },
    },
    async ({ topic, language, limit }) => {
      const raw = norm(topic);
      if (!raw) return errorReply({ error: 'sujet vide', topics: topicsList });
      let match = topicsList.find((t) => t.slug === raw);
      if (!match) match = topicsList.find((t) => norm(t.label).includes(raw) || t.slug.includes(raw) || raw.includes(t.slug));
      if (!match) return errorReply({ error: 'sujet inconnu', requested: topic, topics: topicsList });
      const list = articles
        .filter((a) => (!language || a.language === language) && (a.topics || []).includes(match.slug))
        .slice(0, limit)
        .map((a) => ({ canonicalId: a.canonicalId, language: a.language, translationStatus: a.translationStatus, title: a.title, url: a.url, date: a.date, description: a.description }));
      return reply({ topic: match.slug, label: match.label, language: language || null, count: list.length, analyses: list });
    }
  );

  server.registerTool(
    'get_article',
    {
      description:
        "Lit une page du catalogue par URL ou slug avec sa traduction et ses liens éditoriaux. " +
        "Le résultat est paginable par offset/length et expose nextOffset pour récupérer la suite. " +
        "Utiliser section=tail ou section=sources pour atteindre rapidement conclusion, limites, méthodologie et sources. " +
        "Pour lire le document complet comme objet, utiliser aussi la ressource l0g://articles/{slug} ou l0g://guides/{slug}.",
      inputSchema: {
        slug: z.string().min(1).max(512).describe('URL canonique du résultat ou slug local.'),
        type: ContentType.optional().describe('Famille pour lever les ambiguïtés entre slugs.'),
        connectionLimit: z.number().int().min(0).max(12).default(8).describe('Liens de lecture et traduction, distincts des preuves. Zéro pour les désactiver.'),
        language: LanguageSchema.optional().describe('Langue optionnelle : fr ou en. Une URL /en/... permet aussi de l’inférer.'),
        offset: z.number().int().min(0).default(0).describe('Position de départ en caractères pour paginer le texte.'),
        cursor: z.string().max(512).optional().describe('Curseur opaque nextCursor renvoyé par un appel précédent.'),
        limit: z.number().int().min(1000).max(50000).optional().describe('Alias de length, recommandé pour les clients agents.'),
        length: z.number().int().min(1000).max(50000).default(16000).describe('Longueur maximale du segment renvoyé.'),
        section: z.enum(['body', 'head', 'tail', 'sources']).default('body').describe('Section pratique : body avec offset, head, tail ou sources.'),
      },
      outputSchema: ArticleOutput,
      annotations: { readOnlyHint: true },
    },
    async ({ slug, language, offset, cursor, limit, length, section: requestedSection, type, connectionLimit }) => {
      const record = library.resolve(slug, type, language);
      if (!record) return errorReply({ error: 'document inconnu', errorCode: 'document_not_found', language: language || null });
      try {
        const document = await readDocument(record.url, record.type, {
          connectionLimit,
          language: record.language || language || 'fr',
          offset,
          cursor,
          limit: limit ?? length,
          section: requestedSection || 'body',
        });
        return reply({
          slug: document.slug,
          canonicalId: document.canonicalId,
          language: document.language,
          translationStatus: document.translationStatus,
          type: document.type,
          connections: document.connections,
          url: document.url,
          title: document.title,
          words: document.words,
          totalWords: document.totalWords,
          totalChars: document.totalChars,
          textChars: document.textChars,
          offset: document.offset,
          limit: document.limit,
          length: document.length,
          nextOffset: document.nextOffset,
          nextCursor: document.nextCursor,
          hasMore: document.hasMore,
          section: document.section,
          sectionFound: document.sectionFound,
          truncated: document.truncated,
          text: document.text,
          references: document.references,
          claimIds: document.claimIds,
        });
      } catch (error) {
        if (error instanceof McpError && error.data?.reason === 'invalid_cursor') {
          return errorReply({ error: 'curseur invalide', errorCode: 'invalid_cursor', nextAction: 'Reprendre avec le slug et sans cursor, puis utiliser le nextCursor renvoyé.' });
        }
        const missing = error?.code === 'ENOENT';
        return errorReply({
          error: missing ? 'contenu indisponible' : 'lecture du document impossible',
          errorCode: missing ? 'content_unavailable' : 'internal_error',
          slug: record.slug, language: record.language, url: record.url,
        });
      }
    }
  );

  if (surface === 'compact') {
    const fullTools = new Map(registeredTools);
    for (const { handle } of fullTools.values()) handle.remove();
    registeredTools.clear();
    const invoke = async (name, args) => {
      const definition = fullTools.get(name);
      if (!definition) throw new McpError(ErrorCode.MethodNotFound, `tool interne introuvable: ${name}`);
      return definition.handler(args || {});
    };

    server.registerTool(
      'discover_l0g',
      {
        title: 'Discover l0g',
        description: 'Point d’entrée compact : capacités, versions, fraîcheur, contrats, règles de preuve et chemins MCP complet/compact.',
        inputSchema: {
          latestLimit: z.number().int().min(1).max(10).default(5).describe('Nombre de contenus récents à inclure.'),
        },
        outputSchema: CompositeToolOutput,
      },
      async ({ latestLimit }) => {
        const manifest = (await invoke('get_agent_manifest', {})).structuredContent;
        const freshnessState = (await invoke('get_freshness', { limit: latestLimit })).structuredContent;
        return reply({
          surface: 'compact',
          reading: {
            types: contentTypes,
            indexedPages: (sharedSearchIndex?.documents?.length || 0) + library.extra.length,
            linksAvailable: sharedSearchIndex?.navigation?.version === 1,
            follow: 'search_l0g → get_document(slug = url). Les liens de lecture ne constituent pas une preuve.',
          },
          server: MCP_SERVER_INFO,
          agentSurface: manifest,
          freshness: freshnessState,
          contracts: {
            toolsetManifest: `${SITE}/api/v1/toolset-manifest.json`,
            openapi: `${SITE}/openapi.json`,
            recommendedMcp: `${SITE}/api/mcp/compact`,
            primaryTool: 'get_risk_state',
            researchMcp: `${SITE}/api/mcp`,
          },
        }, undefined, [
          resourceLink(`${SITE}/agents.json`, 'agents.json', 'Manifeste de découverte Agent Surface.', { priority: 1, lastModified: freshnessState.generated }),
          resourceLink(`${SITE}/api/v1/toolset-manifest.json`, 'toolset-manifest.json', 'Empreintes anti-dérive des tools MCP.', { priority: 1 }),
          resourceLink(`${SITE}/api/v1/freshness.json`, 'freshness.json', 'État de fraîcheur du corpus.', { priority: 0.95, lastModified: freshnessState.generated }),
        ]);
      },
    );

    server.registerTool(
      'search_l0g',
      {
        ...fullTools.get('search_content').config,
        title: 'Search l0g',
        description: 'Recherche FR/EN par type, y compris outils, atlas et publications. Passer l’URL du résultat à get_document pour poursuivre la lecture.',
      },
      async (args) => invoke('search_content', args),
    );

    server.registerTool(
      'get_document',
      {
        ...fullTools.get('get_article').config,
        title: 'Get document',
        description: 'Lit une page l0g par URL ou slug avec pagination. Les connexions indiquent traduction, liens sortants et pages qui citent le document. Seules les références documentent les affirmations.',
      },
      async (args) => invoke('get_article', args),
    );

    server.registerTool(
      'get_evidence',
      {
        title: 'Get evidence',
        description: 'Interroge les claims et leurs sources, un sous-graphe de preuve ou le registre de sources avec une seule primitive compacte.',
        inputSchema: {
          mode: z.enum(['claims', 'graph', 'sources']).default('claims').describe('Vue de preuve : claims, graph ou sources.'),
          claimId: z.string().optional().describe('Identifiant exact de claim.'),
          articleSlug: z.string().optional().describe('Slug d’article à auditer.'),
          sourceId: z.string().optional().describe('Source primaire ou hôte cité.'),
          query: z.string().optional().describe('Filtre textuel sur les claims.'),
          kind: ClaimKindSchema.optional().describe('Type de claim.'),
          language: LanguageSchema.optional().describe('Langue du slug : fr ou en.'),
          includeEvidence: z.boolean().default(true).describe('Inclut le voisinage de preuve pour une claim unique.'),
          limit: z.number().int().min(1).max(100).default(20).describe('Nombre maximum d’objets.'),
        },
        outputSchema: CompositeToolOutput,
      },
      async ({ mode, claimId, articleSlug, sourceId, query, kind, language, includeEvidence, limit }) => {
        if (mode === 'graph') return invoke('get_evidence_graph', { articleSlug, language, limit });
        if (mode === 'sources') return invoke('list_sources', { sourceId, mode: 'both', includeClaims: includeEvidence, limit });
        return invoke('get_claims', { claimId, articleSlug, language, sourceId, kind, query, includeEvidence, limit: Math.min(limit, 50) });
      },
    );

    server.registerTool(
      'build_research_pack',
      {
        ...fullTools.get('build_research_pack').config,
        title: 'Build research pack',
      },
      async (args) => invoke('build_research_pack', args),
    );

    server.registerTool(
      'get_risk_state',
      {
        title: 'Get l0g risk state (primary)',
        description: 'Produit agentique principal de l0g. Renvoie un contrat stable et sourcé pour l’état courant, le diff 1/7/30 jours, l’historique d’un instrument ou un replay Black Box point-in-time. Commencer ici pour toute question sur le risque.',
        inputSchema: {
          mode: z.enum(['current', 'diff', 'history', 'replay']).default('current').describe('Vue de risque demandée.'),
          instrument: z.enum(['us', 'eu', 'yen', 'energie', 'debt']).optional().describe('Instrument requis lorsque mode=history.'),
          window: z.enum(['1d', '7d', '30d']).default('7d').describe('Fenêtre de diff.'),
          date: z.string().optional().describe('Date YYYY-MM-DD requise lorsque mode=replay.'),
          limit: z.number().int().min(1).max(200).default(50).describe('Nombre maximum d’observations ou frames.'),
        },
        outputSchema: RiskStateOutput,
      },
      async ({ mode, instrument, window, date, limit }) => {
        const request = {
          instrument: instrument || null,
          window: mode === 'diff' || mode === 'current' ? window : null,
          date: mode === 'replay' ? date || null : null,
          limit,
        };
        if (mode === 'history' && !instrument) {
          return errorReply({
            error: 'instrument requis pour mode=history',
            mode,
            primary: true,
            request,
            asOf: null,
            source: `${SITE}/api/v1/signals/history.json`,
            methodology: `${SITE}/series/`,
            interpretation: ['Choisir us, eu, yen, energie ou debt.', 'Les scores 0-100 sont normalisés par instrument.'],
          });
        }
        const parsedReplayDate = date && /^\d{4}-\d{2}-\d{2}$/.test(date)
          ? new Date(`${date}T00:00:00Z`)
          : null;
        if (mode === 'replay' && (!parsedReplayDate || Number.isNaN(parsedReplayDate.getTime()) || parsedReplayDate.toISOString().slice(0, 10) !== date)) {
          return errorReply({
            error: 'date YYYY-MM-DD valide requise pour mode=replay',
            mode,
            primary: true,
            request,
            asOf: null,
            source: `${SITE}/api/v1/black-box.json`,
            methodology: `${SITE}/black-box/`,
            interpretation: ['Le replay utilise uniquement une frame déjà publiée.', 'Aucune reconstruction rétroactive n’est produite.'],
          });
        }

        let result;
        let source;
        let methodology;
        let variation = null;
        if (mode === 'diff') {
          result = await invoke('get_risk_diff', { window });
          source = `${SITE}/api/v1/risk-diff.json`;
          methodology = `${SITE}/risk-diff/`;
        } else if (mode === 'history') {
          result = await invoke('get_signal_history', { key: instrument, limit });
          source = `${SITE}/api/v1/signals/history.json`;
          methodology = `${SITE}/series/`;
        } else if (mode === 'replay') {
          result = await invoke('get_black_box', { date, limitFrames: Math.min(limit, 30) });
          source = `${SITE}/api/v1/black-box.json`;
          methodology = `${SITE}/black-box/`;
        } else {
          result = await invoke('get_risk_indices', {});
          source = `${SITE}/api/v1/risk.json`;
          methodology = `${SITE}/methodologie/`;
          const diff = await invoke('get_risk_diff', { window });
          if (!diff.isError) {
            const diffPayload = diff.structuredContent || {};
            variation = {
              window,
              anchorDate: diffPayload.anchorDate || null,
              generated: diffPayload.generated || null,
              ...(diffPayload.selectedWindow || {}),
            };
          }
        }

        const original = result.structuredContent || {};
        const asOf = (mode === 'current' && original.snapshot)
          || original.frame?.date
          || original.latestFrame?.date
          || original.anchorDate
          || original.updated
          || original.generated
          || original.snapshot
          || null;
        const currentIndices = Array.isArray(original.indices)
          ? original.indices
          : original.indices && typeof original.indices === 'object'
            ? Object.entries(original.indices).map(([key, value]) => ({
                key,
                ...(value && typeof value === 'object' ? value : {}),
              }))
            : [];
        const freshnessSummary = mode === 'current' ? {
          generated: original.generated || null,
          asOf,
          instruments: currentIndices.map((item) => ({
            instrument: item.key || null,
            timelinessStatus: item.timelinessStatus || null,
            qualityStatus: item.qualityStatus || null,
            sourceStatus: item.sourceStatus || null,
            sourceUpdatedAt: item.sourceUpdatedAt || null,
            sourcePublishedAt: item.sourcePublishedAt || null,
            staleAfter: item.staleAfter || null,
          })),
          policy: freshness?.freshnessPolicy || null,
        } : original.freshness || null;
        const canonicalSources = currentIndices
          .filter((item) => typeof item.sourceSnapshotUrl === 'string' && /^https:\/\//.test(item.sourceSnapshotUrl))
          .map((item) => ({
            instrument: item.key || null,
            url: item.sourceSnapshotUrl,
            updatedAt: item.sourceUpdatedAt || null,
          }));
        const payload = {
          ...original,
          mode,
          primary: true,
          request,
          asOf,
          source,
          methodology,
          freshness: freshnessSummary,
          variation,
          canonical: {
            url: source,
            methodology,
            upstreamSources: canonicalSources,
          },
          attribution: {
            publisher: 'l0g.fr',
            requiredLabel: 'Source : l0g.fr',
            canonicalUrl: source,
            license: 'CC BY 4.0',
          },
          interpretation: [
            'Les scores 0-100 sont normalisés séparément par instrument et ne sont pas directement comparables.',
            'Les dates, la fraîcheur, la couverture et les limites font partie du résultat.',
            'Ce résultat décrit un état de risque public, pas une probabilité ni un conseil en investissement.',
          ],
        };
        const originalText = result.content?.find((item) => item.type === 'text')?.text;
        if (result.isError) return errorReply(payload, originalText);
        const links = [
          ...(result.content || []).filter((item) => item.type === 'resource_link'),
          resourceLink(source, `risk-state-${mode}`, 'Source JSON canonique de cette vue de risque.', { priority: 1 }),
          resourceLink(methodology, 'risk-methodology', 'Méthodologie et limites de lecture.', { mimeType: 'text/html', priority: 0.95 }),
        ];
        return reply(payload, originalText, links);
      },
    );
  }

  removeLiveNotificationCapabilities(server);
  return server;
}

// --- validation de sécurité (Host + Origin) ---
function hostAllowed(req) {
  let host = String(req.headers.host || '')
    .trim()
    .toLowerCase();
  while (host.endsWith('.')) host = host.slice(0, -1);
  const ipv6Match = host.match(/^\[(.+)\](?::\d+)?$/);
  host = ipv6Match ? ipv6Match[1] : host.split(':')[0];
  return ALLOWED_HOSTS.has(host);
}
function originAllowed(req) {
  const origin = req.headers.origin;
  if (!origin) return true; // clients natifs : pas d'Origin
  try {
    const normalized = new URL(String(origin)).origin.toLowerCase();
    return ALLOWED_ORIGINS.has(normalized);
  } catch {
    return false;
  }
}

function send(res, code, obj, extraHeaders = {}) {
  const body = JSON.stringify(obj);
  res.writeHead(code, { ...SECURE_HEADERS, ...extraHeaders, 'Content-Type': 'application/json; charset=utf-8' });
  res.end(body);
}

function observeResponse(res, captureLimit = 1_048_576) {
  const originalWrite = res.write;
  const originalEnd = res.end;
  let bytes = 0;
  let capturedBytes = 0;
  const captured = [];

  function measure(chunk, encoding) {
    if (chunk === undefined || chunk === null || typeof chunk === 'function') return;
    const buffer = Buffer.isBuffer(chunk)
      ? chunk
      : Buffer.from(chunk, typeof encoding === 'string' ? encoding : undefined);
    bytes += buffer.length;
    if (capturedBytes >= captureLimit) return;
    const remaining = captureLimit - capturedBytes;
    const fragment = buffer.subarray(0, remaining);
    captured.push(fragment);
    capturedBytes += fragment.length;
  }

  res.write = function measuredWrite(chunk, ...args) {
    measure(chunk, args[0]);
    return originalWrite.call(this, chunk, ...args);
  };
  res.end = function measuredEnd(chunk, ...args) {
    measure(chunk, args[0]);
    return originalEnd.call(this, chunk, ...args);
  };

  return {
    responseBytes() {
      return bytes;
    },
    failureReason(statusCode) {
      let payload;
      try { payload = JSON.parse(Buffer.concat(captured).toString('utf8')); } catch { /* No response text is retained. */ }
      return classifyMcpFailure({ statusCode, payload });
    },
    outcome(statusCode) {
      if (statusCode < 200 || statusCode >= 400) return 'error';
      if (!captured.length) return 'success';
      try {
        const payload = JSON.parse(Buffer.concat(captured).toString('utf8'));
        const messages = Array.isArray(payload) ? payload : [payload];
        return messages.some((message) => message?.error || message?.result?.isError === true)
          ? 'error'
          : 'success';
      } catch {
        return 'success';
      }
    },
  };
}

function isLocalRequest(req) {
  const address = req.socket?.remoteAddress;
  return (address === '127.0.0.1' || address === '::1') && !req.headers['x-forwarded-for'];
}

function rateLimitHeaders() {
  return {
    'Retry-After': String(MCP_RATE_WINDOW_SECONDS),
    'X-RateLimit-Limit': String(RATE_MAX),
    'X-RateLimit-Window': `${MCP_RATE_WINDOW_SECONDS}s`,
  };
}

// Count bytes even without Content-Length. Keep the socket available for the 413 response.
export async function readMcpBody(request, maxBytes) {
  let buffer = Buffer.alloc(0);
  let length = 0;
  for await (const chunk of request.iterator({ destroyOnReturn: false })) {
    const next = length + chunk.length;
    if (next > maxBytes) return null;
    if (next > buffer.length) {
      const capacity = Math.min(maxBytes, Math.max(next, buffer.length * 2, 1024));
      const grown = Buffer.alloc(capacity);
      buffer.copy(grown, 0, 0, length);
      buffer = grown;
    }
    chunk.copy(buffer, length);
    length = next;
  }
  return new TextDecoder('utf-8', { fatal: true }).decode(buffer.subarray(0, length));
}

// --- serveur HTTP ---
const httpServer = http.createServer(async (req, res) => {
  let url;
  try {
    url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  } catch {
    return send(res, 400, { error: 'requête invalide' });
  }
  const acceptHeader = req.headers.accept;
  if (typeof acceptHeader === 'undefined' || !/text\/event-stream/i.test(acceptHeader) || !/application\/json/i.test(acceptHeader)) {
    req.headers.accept = `${acceptHeader ? `${acceptHeader}, ` : ''}application/json, text/event-stream`;
  }

  // sonde de santé
  if (req.method === 'GET' && url.pathname === '/healthz') {
    try {
      const data = await loadData();
      return send(res, 200, {
        ok: !LIVE_RISK || Boolean(RISK_DIR && isAbsolute(RISK_DIR)),
        server: MCP_SERVER_INFO,
        agentSurface: {
          version: data.agent?.version || null,
          generated: data.agent?.generated || null,
        },
        data: {
          freshnessVersion: data.freshness?.version || null,
          freshnessGenerated: data.freshness?.generated || null,
          riskSnapshot: data.risk?.snapshot ?? null,
          claimsVersion: data.claims?.version || null,
          claimsGenerated: data.claims?.generated || null,
        },
        usage: usageStore.status(),
      });
    } catch (error) {
      console.error('[l0g-mcp] healthz failed', error);
      return send(res, 503, {
        ok: false,
        server: MCP_SERVER_INFO,
        error: 'service indisponible',
      });
    }
  }

  if (url.pathname === '/_l0g/mcp-client-taxonomy') {
    if (req.method !== 'GET' || !isLocalRequest(req)) return send(res, 404, { error: 'not found' });
    try {
      return send(res, 200, await usageStore.privateClientTaxonomyReport());
    } catch (error) {
      console.error('[l0g-mcp] private taxonomy report failed', error?.message || error);
      return send(res, 503, { error: 'taxonomy report unavailable' });
    }
  }

  const usageEndpoint = `${MCP_PATH.replace(/\/$/, '')}/usage`;
  if (url.pathname !== MCP_PATH && url.pathname !== MCP_COMPACT_PATH && url.pathname !== usageEndpoint) return send(res, 404, { error: 'not found' });

  let telemetryBody;
  if (req.method === 'POST' && (url.pathname === MCP_PATH || url.pathname === MCP_COMPACT_PATH)) {
    const startedAt = performance.now();
    const responseObservation = observeResponse(res);
    let telemetryRecorded = false;
    const recordTelemetry = (forcedOutcome = null) => {
      if (telemetryRecorded) return;
      telemetryRecorded = true;
      usageStore.recordRequest({
        surface: url.pathname === MCP_COMPACT_PATH ? 'compact' : 'full',
        body: telemetryBody,
        statusCode: res.statusCode,
        outcome: forcedOutcome || responseObservation.outcome(res.statusCode),
        failureReason: forcedOutcome ? 'connection_closed' : responseObservation.failureReason(res.statusCode),
        durationMs: performance.now() - startedAt,
        responseBytes: responseObservation.responseBytes(),
        userAgent: req.headers['user-agent'],
      });
    };
    res.once('finish', () => recordTelemetry());
    res.once('close', () => {
      if (!res.writableFinished) recordTelemetry('error');
    });
  }

  if (!hostAllowed(req)) return send(res, 421, { error: 'host non autorisé' });
  if (!originAllowed(req)) return send(res, 403, { error: 'origin non autorisée' });

  if (url.pathname === usageEndpoint) {
    if (req.method !== 'GET') return send(res, 405, { error: 'method not allowed' }, { Allow: 'GET' });
    try {
      return send(res, 200, await usageStore.publicReport(), {
        'Cache-Control': 'public, max-age=60, stale-while-revalidate=300',
      });
    } catch (error) {
      console.error('[l0g-mcp] usage report failed', error?.message || error);
      return send(res, 503, { error: 'usage report unavailable' });
    }
  }

  const contentLength = Number(req.headers['content-length']);
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY) {
    return send(res, 413, { error: 'payload too large' }, { Connection: 'close' });
  }

  // Streamable HTTP stateless : seul POST est utile (pas de flux serveur en mode JSON).
  if (req.method === 'GET' || req.method === 'DELETE') {
    return send(res, 405, { jsonrpc: '2.0', error: { code: -32000, message: 'Method Not Allowed' }, id: null }, { Allow: 'POST' });
  }
  if (req.method !== 'POST') return send(res, 405, { error: 'method not allowed' }, { Allow: 'POST' });
  if (rateLimited(clientIp(req))) {
    return send(res, 429, {
      error: 'too many requests',
      retryAfter: MCP_RATE_WINDOW_SECONDS,
      limitPerMinute: RATE_MAX,
    }, rateLimitHeaders());
  }
  const contentType = req.headers['content-type'];
  if (!contentType || !/^application\/json\s*(?:;|$)/i.test(String(contentType))) {
    return send(res, 415, { error: 'unsupported content type' });
  }

  let body;
  try {
    const raw = await readMcpBody(req, MAX_BODY);
    if (raw === null) return send(res, 413, { error: 'payload too large' }, { Connection: 'close' });
    body = JSON.parse(raw);
    telemetryBody = body;
  } catch {
    if (!res.destroyed) send(res, 400, { jsonrpc: '2.0', error: { code: -32700, message: 'Parse error' }, id: null });
    return;
  }
  try {
    const data = await loadData();
    if (res.destroyed) return;
    const server = buildServer(data, { surface: url.pathname === MCP_COMPACT_PATH ? 'compact' : 'full' });
    const transport = new StreamableHTTPServerTransport({
      sessionIdGenerator: undefined,
      enableJsonResponse: true,
    });
    res.once('close', () => { transport.close(); server.close(); });
    await server.connect(transport);
    await transport.handleRequest(req, res, body);
  } catch {
    console.error('[l0g-mcp] streamable request failed');
    if (!res.headersSent && !res.destroyed) send(res, 500, { jsonrpc: '2.0', error: { code: -32603, message: 'internal error' }, id: null });
  }
});

function resolvesToCurrentModule(entrypoint) {
  if (!entrypoint) return false;
  try {
    return realpathSync(entrypoint) === realpathSync(fileURLToPath(import.meta.url));
  } catch {
    return false;
  }
}

const isMainModule = resolvesToCurrentModule(process.argv[1]);
if (isMainModule) {
  httpServer.listen(PORT, HOST, () => {
    httpServer.maxHeadersCount = MCP_MAX_HEADERS_COUNT;
    httpServer.headersTimeout = MCP_HEADER_TIMEOUT;
    httpServer.requestTimeout = MCP_REQUEST_TIMEOUT;
    httpServer.keepAliveTimeout = MCP_KEEP_ALIVE_TIMEOUT;
    console.error(`[l0g-mcp] écoute sur http://${HOST}:${PORT}${MCP_PATH} et ${MCP_COMPACT_PATH} — données : ${DATA_DIR}`);
  });
}

let shuttingDown = false;
async function shutdown(signal) {
  if (shuttingDown) return;
  shuttingDown = true;
  const deadline = setTimeout(() => process.exit(1), 5_000);
  deadline.unref();
  try {
    await new Promise((resolve, reject) => {
      httpServer.close((error) => error ? reject(error) : resolve());
    });
    await usageStore.flush();
    clearTimeout(deadline);
  } catch (error) {
    console.error(`[l0g-mcp] arrêt ${signal} incomplet`, error?.message || error);
    process.exitCode = 1;
  }
}

if (isMainModule) {
  process.once('SIGINT', () => void shutdown('SIGINT'));
  process.once('SIGTERM', () => void shutdown('SIGTERM'));
}
