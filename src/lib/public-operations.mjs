import { isIP } from 'node:net';

const localPath = /(?:\bfile\s*:|(?:^|[^\w:/])\/(?:home|users|root|var|etc|opt|run|tmp|private|srv|mnt|proc|sys|dev|usr)\/[^\s]+|\b[A-Z]:[\\/][^\s]+|(?:^|\s)\\\\[^\s]+\\[^\s]+)/i;
const redactedDiagnostic = 'Détail technique retiré de la publication.';

// Only the provenance surfaces already published for the risk series.
const snapshotHosts = new Set([
  'l0g.fr', 'us.l0g.fr', 'euro.l0g.fr', 'yct.l0g.fr', 'energie.l0g.fr', 'debt.l0g.fr', '13flow.eu',
]);

function webUrl(value) {
  if (typeof value !== 'string' || /[\s\\]/.test(value)) return null;
  try {
    const url = new URL(value);
    const host = url.hostname.replace(/\.$/, '');
    if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password ||
        !host.includes('.') || isIP(host) || /\.(?:localhost|local|lan|internal|home\.arpa)$/.test(host)) return null;
    return url;
  } catch {
    return null;
  }
}

export function publicSnapshotUrl(value) {
  const url = webUrl(value);
  return url && snapshotHosts.has(url.hostname) ? value : null;
}

export function publicDiagnosticText(value) {
  if (typeof value !== 'string') return value;
  const normalized = value.replace(/\\u002f|\\\/|%(?:25)?2f|&#(?:x2f|47);/gi, '/');
  if (localPath.test(normalized)) return redactedDiagnostic;
  const urls = normalized.match(/https?:\/\/[^\s<>"']+/gi) || [];
  return urls.some(url => !webUrl(url)) ? redactedDiagnostic : value;
}

// Keep the public data and schema intact. Only operational metadata can be
// replaced, including diagnostics inherited from a previous snapshot.
export function publicOperationalData(value) {
  if (Array.isArray(value)) {
    const items = value.map(publicOperationalData);
    return items.some((item, index) => item !== value[index]) ? items : value;
  }
  if (!value || typeof value !== 'object') return value;
  const entries = Object.entries(value).map(([key, field]) => {
    if (key === 'sourceSnapshotUrl') return [key, publicSnapshotUrl(field)];
    if (key === 'fallbackReason' || key === 'reason') return [key, publicDiagnosticText(field)];
    if (key === 'warnings' && Array.isArray(field)) {
      const warnings = field.map(publicDiagnosticText);
      return [key, warnings.some((item, index) => item !== field[index]) ? warnings : field];
    }
    return [key, publicOperationalData(field)];
  });
  return entries.some(([key, field]) => field !== value[key]) ? Object.fromEntries(entries) : value;
}
