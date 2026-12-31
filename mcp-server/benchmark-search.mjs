// Compare two local MCP entrypoints on the same built corpus, without network or production data writes.
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';

if (!process.env.L0G_DATA_DIR) throw new Error('Définir L0G_DATA_DIR vers un corpus local construit.');
const entrypoint = process.argv[2] ? pathToFileURL(resolve(process.argv[2])) : new URL('./server.mjs', import.meta.url);
const { buildServer, loadData } = await import(entrypoint);
const fixture = JSON.parse(await readFile(new URL('agent-bench-cases.json', import.meta.url), 'utf8'));
const cases = fixture.cases.filter(test => test.category === 'retrieval');
const client = new Client({ name: 'local-search-benchmark', version: '1' });
const server = buildServer(await loadData(), { surface: 'compact' });
const [clientSide, serverSide] = InMemoryTransport.createLinkedPair();
const warm = [];
let top1 = 0, top3 = 0, firstMs;
const round = value => Number(value.toFixed(2));
try {
  await server.connect(serverSide);
  await client.connect(clientSide);
  for (let pass = 0; pass < 4; pass++) {
    for (const { query, language, expectedCanonicalId } of cases) {
      const cpu = process.cpuUsage();
      const start = performance.now();
      const response = await client.callTool({ name: 'search_l0g', arguments: { query, language, limit: 3 } });
      const ms = performance.now() - start;
      const used = process.cpuUsage(cpu);
      if (response.isError) throw new Error('Search benchmark failed');
      if (pass) {
        warm.push({ ms, cpuMs: (used.user + used.system) / 1000 });
      } else {
        firstMs ??= ms;
        const ids = response.structuredContent.results.map(doc => doc.canonicalId);
        if (ids[0] === expectedCanonicalId) top1++;
        if (ids.includes(expectedCanonicalId)) top3++;
      }
    }
  }
  const percentile = (field, fraction) => round(warm.map(item => item[field]).sort((a, b) => a - b)[Math.ceil(warm.length * fraction) - 1]);
  console.log(JSON.stringify({
    node: process.version, queries: cases.length, top1, top3, firstMs: round(firstMs),
    repeated: warm.length, medianMs: percentile('ms', 0.5), p95Ms: percentile('ms', 0.95),
    medianCpuMs: percentile('cpuMs', 0.5), peakMiB: round(process.resourceUsage().maxRSS / 1024),
  }));
} finally {
  await client.close();
  await server.close();
}
