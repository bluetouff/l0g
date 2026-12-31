import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { isRiskSignalExpired, isRiskSignalUnavailable, retainedYen } from '../config/risk-signals.ts';
import { englishDashboard } from './dashboard-en.ts';

type RiskSignal = {
  key: string;
  value?: number | null;
  scale?: number | null;
  level?: string | null;
  tone?: string | null;
  sourceStatus?: string | null;
  qualityStatus?: string | null;
  fallbackUsed?: boolean;
  fallbackLayer?: string | null;
  cacheUsed?: boolean;
  methodologyVersion?: string | null;
  validUntil?: string | null;
  timelinessStatus?: string | null;
  sourceUpdatedAt?: string | null;
  sourcePublishedAt?: string | null;
  lastSuccessAt?: string | null;
  retrievedAt?: string | null;
  warnings?: string[];
  componentSources?: { energy?: Record<string, { status?: string }> } | null;
  componentDates?: { brent?: string; wti?: string } | null;
};

type RiskSnapshot = {
  updated?: string | null;
  aggregateGeneratedAt?: string | null;
  generated?: string | null;
  status?: string | null;
  indices?: RiskSignal[];
};

type DebtSnapshot = {
  generated?: string | null;
  provenance?: { generatedAt?: string | null } | null;
  signal?: RiskSignal | null;
};

function readJson<T>(relativePath: string, fallback: T): T {
  try {
    return JSON.parse(readFileSync(join(process.cwd(), relativePath), 'utf8')) as T;
  } catch {
    return fallback;
  }
}

// Shared build-time fallback. The same risk.js refreshes both surfaces after load.
export function riskReadings(english: boolean) {
  const t = (fr:string, en:string) => english ? en : fr;
  const snapshot = readJson<RiskSnapshot>('public/risk.json', {});
  const debtSnapshot = readJson<DebtSnapshot>('public/debt-latest.json', {});
  const signals = new Map((snapshot.indices ?? []).map((signal) => [signal.key, signal]));
  if (!signals.has('debt') && debtSnapshot.signal?.key === 'debt') {
    signals.set('debt', debtSnapshot.signal);
  }

  const TONE: Record<string, string> = {
    calm: 'var(--color-signal)',
    moderate: 'var(--color-amber)',
    elevated: 'var(--color-elevated)',
    stress: 'var(--color-accent)',
    crisis: 'var(--color-accent)',
  };

  function clampPct(value?: number | null, scale?: number | null) {
    const percentage = (Number(value) / (Number(scale) || 100)) * 100;
    if (Number.isNaN(percentage)) return 0;
    return Math.max(0, Math.min(100, percentage));
  }

  function formatDate(value?: string | null, withTime = false) {
    if (!value) return null;
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return null;
    return date.toLocaleString(t('fr-FR', 'en-GB'), {
      day: '2-digit',
      month: '2-digit',
      timeZone: 'Europe/Paris',
      ...(withTime ? { hour: '2-digit', minute: '2-digit' } : {}),
    });
  }

  function statusText(signal: RiskSignal) {
    if (retainedYen(signal)) {
      return t('Dernier score vérifié · ', 'Last verified score · ') + formatDate(signal.sourcePublishedAt, true);
    }
    const sourceDate = formatDate(signal.sourceUpdatedAt || signal.sourcePublishedAt, true);
    const brentDate = signal.componentDates?.brent;
    const wtiDate = signal.componentDates?.wti;
    const componentDate = brentDate === wtiDate ? formatDate(brentDate)
      : ['Brent ' + (formatDate(brentDate) || '?'), 'WTI ' + (formatDate(wtiDate) || '?')].join(' · ');
    const energy = signal.key === 'energie' && signal.componentSources?.energy;
    const excluded = energy && Object.values(energy).some(row => row?.status === 'stale');
    const oilFallback = energy && (energy.brent?.status === 'cached-current' || energy.wti?.status === 'cached-current');
    const retained = signal.key === 'energie' && signal.fallbackUsed && signal.qualityStatus !== 'official-delayed';
    if (english) {
      const date = sourceDate || 'date unknown';
      if (signal.sourceStatus === 'fallback' || signal.fallbackLayer === 'aggregator') {
        return 'Fallback · last successful update ' + (formatDate(signal.lastSuccessAt, true) || 'unknown');
      }
      if (isRiskSignalExpired(signal)) return 'Expired · calculated ' + date;
      if (signal.cacheUsed === true) return 'Validated cache · calculated ' + date;
      if (signal.timelinessStatus === 'stale') return 'Stale data · ' + date;
      if (excluded) return 'Stale series excluded · ' + date;
      if (retained && oilFallback && componentDate) {
        return 'Fallback · ' + (brentDate === wtiDate ? 'Brent & WTI ' : '') + componentDate;
      }
      if (retained) return 'Last valid data retained · ' + date;
      if (signal.qualityStatus === 'official-delayed') {
        return signal.key === 'us' || signal.key === 'debt'
          ? 'Delayed quarterly release · ' + date
          : 'Delayed EIA oil data · ' + (componentDate || 'date unknown');
      }
      if (signal.qualityStatus === 'degraded') return 'Reduced coverage · ' + date;
      if (signal.qualityStatus === 'unknown') return 'Partial provenance · date unknown';
      return 'Source · ' + date;
    }
    if (signal.sourceStatus === 'fallback' || signal.fallbackLayer === 'aggregator') {
      return `repli best effort · dernier succès ${formatDate(signal.lastSuccessAt, true) || 'inconnu'}`;
    }
    if (isRiskSignalExpired(signal)) {
      return `publication expirée · calcul ${sourceDate || 'non daté'}`;
    }
    if (signal.cacheUsed === true) {
      return `cache source validé · calcul ${sourceDate || 'non daté'}`;
    }
    if (signal.timelinessStatus === 'stale') {
      return `source ancienne · donnée ${sourceDate || 'non datée'}`;
    }
    if (excluded) return 'série périmée exclue · ' + (sourceDate || 'calcul non daté');
    if (retained && oilFallback && componentDate) {
      return 'repli · ' + (brentDate === wtiDate ? 'Brent et WTI au ' : '') + componentDate;
    }
    if (retained) return 'repli sur données vérifiées · ' + (sourceDate || 'calcul non daté');
    if (signal.qualityStatus === 'official-delayed') {
      if (signal.key === 'us' || signal.key === 'debt') return `publication trimestrielle différée · source ${sourceDate || 'non datée'}`;
      return `pétrole EIA différé · ${componentDate || 'jour publié'}`;
    }
    if (signal.qualityStatus === 'degraded') {
      return `couverture dégradée · donnée ${sourceDate || 'non datée'}`;
    }
    if (signal.qualityStatus === 'unknown') {
      return 'provenance partielle · date source inconnue';
    }
    return `source ${sourceDate || 'non datée'}`;
  }

  function isDegraded(signal?: RiskSignal) {
    return Boolean(signal && (
      signal.sourceStatus === 'fallback'
      || signal.fallbackLayer === 'aggregator'
      || signal.timelinessStatus === 'stale'
      || signal.qualityStatus === 'degraded'
      || signal.qualityStatus === 'unknown'
      || (signal.fallbackUsed && signal.qualityStatus !== 'official-delayed')
    ));
  }

  const items = [
    { key: 'us', label: 'US Macro', href: 'https://us.l0g.fr' },
    { key: 'eu', label: 'EU Macro', href: 'https://euro.l0g.fr' },
    { key: 'yen', label: 'Yen Carry', href: 'https://yct.l0g.fr' },
    { key: 'energie', label: t('Énergie', 'Energy'), href: 'https://energie.l0g.fr' },
    { key: 'debt', label: t('Dette US', 'US debt'), href: 'https://debt.l0g.fr' },
  ].map((item) => {
    const signal = signals.get(item.key);
    const retained = retainedYen(signal);
    const unavailable = signal?.value == null || (isRiskSignalUnavailable(signal) && !retained);
    return {
      ...item,
      retained,
      href: english ? englishDashboard(item.href) : item.href,
      signal,
      unavailable,
      color: unavailable ? 'var(--color-muted)' : TONE[signal?.tone ?? ''] || 'var(--color-muted)',
    };
  });

  const aggregateDate = formatDate(
    snapshot.aggregateGeneratedAt
    || snapshot.updated
    || snapshot.generated
    || debtSnapshot.generated
    || debtSnapshot.provenance?.generatedAt,
    true,
  );
  const degradedCount = items.filter((item) => isDegraded(item.signal)).length;
  const officialDelayedCount = items.filter((item) => (
    item.signal?.qualityStatus === 'official-delayed' && !isDegraded(item.signal)
  )).length;
  const aggregateStatus = aggregateDate
    ? ` ${t('Assemblage', 'Assembled')} ${aggregateDate}${snapshot.status === 'degraded'
        ? degradedCount
          ? ` · ${t('état dégradé visible', 'reduced coverage')} (${degradedCount})`
          : officialDelayedCount
            ? ` · ${t('source officielle différée', 'delayed official release')} (${officialDelayedCount})`
            : t(' · état dégradé déclaré', ' · flagged as degraded')
        : ''}.`
    : '';
  return { items, aggregateStatus, statusText, isDegraded, clampPct };
}
