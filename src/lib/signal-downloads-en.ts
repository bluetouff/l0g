import { buildSignalSeriesSurface, type SignalKey } from './signal-history.ts';
import { englishFallback, englishLevel } from './dashboard-en.ts';
import { englishSeries, signalNamesEn } from './signal-series-en.ts';

const notes = new Map([
  ['Dernier score yen conservé : aucune nouvelle observation validée.', 'Last verified yen score retained. No new reading was validated.'],
  ['Point sans provenance méthodologique vérifiable pour cette observation ; il reste explicitement non versionné.', 'The methodology could not be verified for this observation. Its version remains unspecified.'],
  ['Date de publication de la source amont non exposée par le snapshot historique.', 'The archived snapshot omits the original publication date.'],
  ['Point issu du journal opérationnel append-only serveur, non attesté individuellement par la CI.', 'This entry comes from the append-only server log and has no individual CI attestation.'],
  ['Snapshot du build courant, attesté seulement après publication de la frame Black Box correspondante.', 'This build snapshot awaits attestation when its Black Box frame is published.'],
  ['Publication archivée antérieure à une date source ou de collecte : point conservé pour audit mais exclu des backtests sans biais.', 'The archived publication predates the source or retrieval date. Retained for audit and excluded from bias-free backtests.'],
  ['Date économique amont absente : point conservé pour audit mais exclu des backtests sans biais.', 'The underlying observation date is missing. Retained for audit and excluded from bias-free backtests.'],
  ['Aucune interpolation ; le journal brut reste disponible dans /api/v1/history.ndjson.', 'No interpolation. The raw log is available at /api/v1/history.ndjson.'],
  ['Date économique amont absente : point exclu des backtests sans biais.', 'The underlying observation date is missing. Excluded from bias-free backtests.'],
  ['Score normalisé par instrument, pas une probabilité.', 'This score is normalised for each instrument. It measures stress, not probability.'],
  ['seriesDate date la publication l0g ; observedAt date le composant économique le plus récent du composite.', 'seriesDate records publication by l0g. observedAt dates the most recent economic input in the composite.'],
  ['Événement de franchissement de seuil, pas une observation complète.', 'This event records a threshold crossing rather than a full observation.'],
  ['Utiliser observations pour un backtest, levelChanges pour les alertes.', 'Use observations for backtesting and levelChanges for alerts.'],
]);

function translateNote(text: string) {
  const day = /^Échantillon quotidien : dernier snapshot opérationnel disponible le (\d{4}-\d\d-\d\d) UTC\.$/.exec(text);
  return day ? `Daily sample using the last operational snapshot available on ${day[1]} UTC.` : notes.get(text) ?? text;
}

export function englishHistory(key: SignalKey) {
  const data = buildSignalSeriesSurface(key);
  const series = englishSeries(data.series);
  const { name, shortName } = signalNamesEn[key];
  const common = { name, label: shortName, methodologyUrl: series.methodology };
  const observations = data.observations.map((item) => ({
    ...item, ...common, shortName, citationName: name,
    methodologyChangelogUrl: series.methodologyChangelog,
    level: englishLevel(item.level),
    fallbackReason: englishFallback(item.fallbackReason),
    limitations: item.limitations.map(translateNote),
  }));
  return {
    ...data, series, observations,
    current: observations.find((item) => item.recordId === data.current?.recordId) ?? null,
    levelChanges: data.levelChanges.map((item) => ({
      ...item, ...common, previousLevel: englishLevel(item.previousLevel),
      currentLevel: englishLevel(item.currentLevel), limitations: item.limitations.map(translateNote),
    })),
    policy: {
      ...data.policy,
      purpose: 'Combined public signal history for audit, citation, replay, visualisation and backtesting.',
      appendOnlyTarget: 'The operational server log provides continuity. black-box-archive/frames/*.json provides attested evidence.',
      dateDiscipline: 'seriesDate records archived publication by l0g, observedAt the economic observation, sourcePublishedAt the upstream release, retrievedAt collection and computedAt calculation.',
      methodologyDiscipline: 'methodologyVersion is set when the producer revision matches the verified manifest. Missing or divergent provenance is marked unversioned-legacy.',
      noRetroactiveBackfill: 'Missing values remain empty. Imported history comes from the published operational log. Attestation begins with the first Black Box frame.',
      backtestRule: 'Use observations and seriesDate, filtering by evidenceTier as needed. levelChanges records derived alerts.',
      caveat: 'operational-archive entries lack individual CI attestation. attested-archive carries Black Box evidence. current-snapshot awaits its frame.',
    },
  };
}
