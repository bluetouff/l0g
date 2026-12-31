import { dashboardCards } from '../config/dashboard-copy.ts';
import { SIGNAL_KEYS } from '../config/risk-signals.ts';
import { englishLevel } from './dashboard-en.ts';
import { nowComparison } from './now-comparison.ts';
import { validScore, visitPoints } from './now-visit.ts';
import type { buildRiskDiffSurface } from './risk-diff.ts';
import type { riskReadings } from './risk-readings.ts';
import type { SignalSurface } from './signal-history.ts';

type Diff = ReturnType<typeof buildRiskDiffSurface>;
type Readings = ReturnType<typeof riskReadings>;

export function nowIndicators(diff: Diff, history: SignalSurface, readings: Readings, english: boolean) {
  const t = (fr: string, en: string) => english ? en : fr;
  const cards = dashboardCards(english);
  const indicators = SIGNAL_KEYS.map((key) => {
    const card = cards.find(c => c.key === key)!;
    const item = readings.items.find(m => m.key === key)!;
    const signal = item.signal;
    const points = history.observations.filter(p => p.instrument === key)
      .sort((a, b) => a.seriesDate.localeCompare(b.seriesDate));
    const last = points.at(-1);
    const score = signal && !item.unavailable && (signal.scale ?? 100) === 100 && validScore(signal.value)
      ? signal.value : null;
    const comparable = score !== null && !item.retained && last && last.scale === 100 &&
      last.value === score && last.sourceStatus !== 'fallback';
    const name = {
      us: t('Le stress macro américain', 'US macro stress'),
      eu: t('Le stress en zone euro', 'Euro area stress'),
      yen: t('La fragilité du portage en yens', 'Yen carry trade vulnerability'),
      energie: t('L’indice de tension énergétique', 'Energy stress'),
      debt: t('Le stress de la dette américaine', 'US debt stress'),
    }[key];
    const reason = item.retained ? t('En attente', 'Update pending') :
      score === null ? t('Indisponible', 'Unavailable') : '';
    const level = reason || (english ? englishLevel(signal?.level ?? null) : signal?.level) || t('Non classé', 'Unrated');
    const tone = score === null ? 'muted' :
      ({ moderate: 'amb', calm: 'ok', elevated: 'hot', stress: 'high', crisis: 'high' } as Record<string, string>)[signal?.tone ?? ''] ?? 'muted';
    const periods = diff.windows.map(w => {
      const { rising, falling, flat, missingBaseline } = w.signalMoves;
      const move = [...rising, ...falling, ...flat, ...missingBaseline].find(m => m.instrument === key);
      const start = move?.baseline;
      const latest = move?.current;
      const range = start && latest ? points.filter(p => p.seriesDate >= start.seriesDate && p.seriesDate <= latest.seriesDate) : [];
      const broken = range.find(p => p.methodologyVersion !== range[0].methodologyVersion);
      const partial = range.some(p => p.fallbackUsed || p.qualityStatus !== 'nominal');
      const issue = !comparable || latest?.seriesDate !== last?.seriesDate
        ? t('Relevé indisponible pour la comparaison', 'Reading unavailable for comparison')
        : !start || !validScore(start.value) ? t('Repère absent', 'No baseline')
        : !latest || latest.seriesDate <= w.since ? t('Aucun nouveau relevé', 'No new reading')
        : broken ? t('Rupture de méthode', 'Method break')
        : !move || move.limitations.length || range.some(p => p.scale !== 100) || range[0]?.sourceStatus === 'fallback'
          ? t('Non comparable', 'Not comparable') : '';
      const delta = !issue && move?.delta != null ? Number(move.delta.toFixed(8)) : null;
      const explanation = broken && comparable
        ? t('La version de la méthode change ou manque dans les relevés. Le calcul de l’écart est suspendu sur cette période.',
          'A change or a gap in the recorded method version prevents a comparison over this period.')
        : issue ? t('La série ne fournit pas deux scores comparables sur cette période.', 'The series lacks two comparable readings for this period.')
        : card.explain;
      const verb = delta === 0 ? t('reste stable', 'is unchanged') : (delta ?? 0) > 0 ? t('gagne', 'rises') : t('perd', 'falls');
      const n = Math.abs(delta ?? 0);
      const amount = n ? ' ' + n.toLocaleString(english ? 'en-GB' : 'fr-FR', { maximumFractionDigits: 8 }) +
        (n > 1 ? ' points' : ' point') : '';
      return { window: w.window, delta, start, latest, range, broken, partial, issue, explanation,
        title: name + ' ' + verb + amount };
    });
    const series = history.instruments.find(s => s.key === key);
    if (!series) throw new Error('Missing series: ' + key);
    return {
      ...card, key, periods, signal, score, level, tone, reason, series,
      source: signal?.sourceUpdatedAt ?? signal?.sourcePublishedAt,
      status: signal ? readings.statusText(signal) : t('Source indisponible', 'Source unavailable'),
      warning: signal?.qualityStatus === 'official-delayed' ? t('Données différées', 'Delayed data')
        : readings.isDegraded(signal) ? t('Données partielles', 'Partial data') : '',
      asOf: last?.seriesDate, visit: visitPoints(points), comparable,
    };
  });

  const periods = diff.windows.map((w, index) => {
    const { moves, example } = nowComparison([w], indicators.flatMap(d => d.signal && d.comparable ? [d.signal] : []));
    const available = indicators.filter(c => c.periods[index].delta !== null);
    const lead = [...moves, example].map(move => available.find(c => c.key === move?.instrument))
      .find(Boolean) ?? available[0];
    const [label, duration] = w.window === '1d' ? ['24 h', t('24 heures', '24 hours')] :
      w.window === '7d' ? [t('7 j', '7d'), t('7 jours', '7 days')] : [t('30 j', '30d'), t('30 jours', '30 days')];
    const confidence = english ? ({ haut: 'high', moyen: 'medium', 'limité': 'limited' } as Record<string, string>)[w.confidence.label] : w.confidence.label;
    return { key: w.window, label, duration, lead, index, confidence, count: available.length };
  });
  return { indicators, periods };
}
