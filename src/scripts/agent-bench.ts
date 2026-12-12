export {};
const score = document.querySelector<HTMLElement>('#score')!;
const versions = document.querySelector<HTMLElement>('#versions')!;
const categories = document.querySelector<HTMLElement>('#categories')!;
const en = document.documentElement.lang === 'en';
const labels: Record<string, string> = en ? {
  retrieval: 'Expected document in the top three', parity: 'French and English coverage',
  'primary-source': 'Expected primary source', 'as-of': 'Results as of a given date',
  refusal: 'Declining unsupported requests', freshness: 'Data freshness', classification: 'Claim classification',
} : { retrieval: 'Document attendu dans le top 3', parity: 'Parité FR / EN', 'primary-source': 'Source primaire attendue', 'as-of': 'Comportement asOf', refusal: 'Refus sans preuve', freshness: 'Fraîcheur', classification: 'Typage des claims' };
fetch('/api/v1/agent-bench.json').then((response) => response.json()).then((data) => {
  if (!data.summary) throw new Error('résultat CI indisponible');
  score.textContent = `${data.summary.passed}/${data.summary.total} · ${Math.round(data.summary.score * 100)} %`;
  versions.textContent = `Agent ${data.surfaces.agentSurfaceVersion} · MCP ${data.surfaces.mcpServerVersion}`;
  Object.entries(data.summary.categories as Record<string, { passed: number; total: number }>).forEach(([key, value]) => {
    const row = document.createElement('div');
    row.className = 'flex justify-between gap-4 border border-paper/15 p-4 text-paper';
    const name = document.createElement('span');
    name.textContent = Object.hasOwn(labels, key) ? labels[key] : key;
    const result = document.createElement('strong');
    result.textContent = `${value.passed}/${value.total}`;
    row.append(name, result);
    categories.append(row);
  });
}).catch(() => { score.textContent = en ? 'Awaiting build results' : 'en attente du build CI'; });
