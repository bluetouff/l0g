const SIGNALS = ['us', 'eu', 'yen', 'energie', 'debt'];

function iso(value) {
  if (!value) return null;
  const raw = String(value).trim();
  if (!/(?:Z|[+-]\d{2}:\d{2})$/i.test(raw)) return null;
  if (Number.isNaN(Date.parse(raw))) return null;
  return new Date(raw).toISOString();
}

function ageHours(value, now) {
  const parsed = iso(value);
  return parsed ? (Date.parse(now) - Date.parse(parsed)) / 3_600_000 : null;
}

function roundHalfEven(value) {
  const lower = Math.floor(value);
  if (value - lower !== 0.5) return Math.round(value);
  return lower % 2 === 0 ? lower : lower + 1;
}

const EIA_SERIES = ['brent', 'wti', 'henry_hub', 'crude_stocks_us'];

function legacyOilDelay(item) {
  return item?.sourceStatus === 'ok' && item.qualityStatus === 'official-delayed'
    && item.fallbackUsed === true && item.fallbackLayer === 'producer' && item.cacheUsed !== true
    && !item.componentSources?.energy
    && item.fallbackReason === 'Brent et WTI utilisent le spot quotidien EIA officiel différé.';
}

function auditEnergy(energy, item, newer, now, errors, warnings) {
  const series = energy?.series || {};
  const rows = Object.values(series);
  const extended = EIA_SERIES.some((key) => series[key]?.source_check_status != null || series[key]?.fallback_used != null);
  const critical = extended ? EIA_SERIES : ['brent', 'wti'];
  const details = item?.componentSources?.energy;
  const reused = (row) => row?.fallback_used === true || row?.quality_status === 'cached-current';
  const excluded = (row) => row?.stale === true || ['stale', 'unavailable', 'invalidated'].includes(row?.quality_status);
  const fallback = rows.some(reused);
  const delayed = rows.some((row) => row?.quality_status === 'official-delayed');
  const degraded = fallback || rows.some(excluded);

  for (const key of [...critical, 'brent_wti_spread']) {
    const row = series[key];
    if (!row) {
      errors.push(`energie: ${key} absent`);
      continue;
    }
    const status = row.quality_status;
    if (key !== 'brent_wti_spread') {
      if (row.tip_source !== 'eia') errors.push(`energie: source EIA absente pour ${key}`);
      if (row.source_data_policy !== 'official-unfiltered-v1') {
        errors.push(`energie: ${key} sans preuve de collecte EIA non filtrée`);
      }
      if (extended) {
        const check = row.source_check_status;
        if (check === 'divergent') errors.push(`energie: ${key}, divergence entre les deux fenêtres EIA`);
        else if (check === 'regressed') errors.push(`energie: ${key}, régression de la date EIA`);
        else if (!['confirmed', 'not-required', 'unavailable'].includes(check)) {
          errors.push(`energie: ${key}, contrôle EIA absent ou invalide`);
        } else if (check === 'unavailable' && (reused(row) || excluded(row))) {
          warnings.push(`energie: ${key}, collecte EIA indisponible`);
        } else {
          if (row.source_history_date !== row.date
            || (check === 'confirmed' ? row.source_recent_date !== row.date : row.source_recent_date != null)) {
            errors.push(`energie: ${key}, dates du contrôle EIA incohérentes`);
          }
          if (check === 'unavailable') warnings.push(`energie: ${key}, contrôle secondaire EIA indisponible`);
        }
      }
    }
    if (extended && !['nominal', 'official-delayed', 'cached-current', 'unavailable', 'stale', 'invalidated'].includes(status)) {
      errors.push(`energie: ${key}, qualité absente ou invalide`);
    }
    if (extended && (typeof row.fallback_used !== 'boolean'
      || (!excluded(row) && row.fallback_used !== (status === 'cached-current')))) {
      errors.push(`energie: ${key}, état de repli producteur incohérent`);
    }
    if (excluded(row)) {
      const problem = ['unavailable', 'invalidated'].includes(status) ? 'indisponible' : 'périmé';
      errors.push(`energie: ${key} déclaré ${problem} par le producteur`);
    }
    const day = typeof row.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(row.date)
      ? iso(`${row.date}T00:00:00Z`) : null;
    if (!day || day.slice(0, 10) !== row.date) {
      errors.push(`energie: date absente/invalide pour ${key}`);
      continue;
    }
    const age = ageHours(day, `${now.slice(0, 10)}T00:00:00Z`) / 24;
    const limit = key === 'henry_hub' ? 7 : 10;
    if (age < 0) errors.push(`energie: ${key} daté dans le futur (${row.date})`);
    else if (age > limit) errors.push(`energie: ${key} âgé de plus de ${limit} jours (${row.date})`);
    else if (age > 5 && key !== 'crude_stocks_us') warnings.push(`energie: ${key} âgé de plus de 5 jours (${row.date})`);
    if (extended && ['brent', 'wti', 'brent_wti_spread'].includes(key)
      && ['nominal', 'official-delayed'].includes(status)) {
      const published = iso(energy.generated)?.slice(0, 10);
      if (published && (ageHours(day, `${published}T00:00:00Z`) > 72) !== (status === 'official-delayed')) {
        errors.push(`energie: ${key}, différé incohérent à la date de publication`);
      }
    }
    if (newer || !details) continue;
    const component = details[key];
    if (!component || component.date !== row.date || component.fallbackUsed !== reused(row)
      || (status && component.status !== status)
      || (extended && key !== 'brent_wti_spread' && (component.checkStatus !== row.source_check_status
        || component.historyDate !== row.source_history_date || component.recentDate !== row.source_recent_date))) {
      errors.push(`energie: ${key}, provenance agrégée différente du producteur`);
    }
    if (excluded(row) && item.componentDates?.[key] != null) {
      errors.push(`energie: ${key} exclu figure encore dans les dates du score`);
    }
  }

  // Les erreurs du producteur restent visibles pendant le décalage entre deux collectes.
  if (newer || !item || item.sourceStatus === 'fallback') return;
  if (degraded && item.qualityStatus !== 'degraded') errors.push('energie: qualité agrégée masquant un composant dégradé');
  if (fallback && (item.fallbackUsed !== true || item.fallbackLayer !== 'producer' || !item.fallbackReason)) {
    errors.push('energie: repli technique du producteur masqué');
  }
  if (!degraded && delayed && !['official-delayed', 'degraded'].includes(item.qualityStatus)) errors.push('energie: différé officiel masqué');
  if (item.qualityStatus === 'official-delayed' && extended && !delayed) errors.push('energie: différé officiel sans observation différée');
  if (legacyOilDelay(item)) {
    warnings.push('energie: ancien marquage du différé officiel EIA');
  } else if (!fallback && (details || item.qualityStatus === 'official-delayed')
    && (item.fallbackUsed !== false || item.fallbackLayer != null || item.fallbackReason != null)) {
    errors.push('energie: repli annoncé sans réutilisation');
  }
}

function auditYen(data, status, now, errors, warnings) {
  const age = ageHours(status?.checked_at, now);
  if (status?.status !== 'ok' || age == null || age < -5 / 60 || age > 8) {
    errors.push('yen: contrôle YCT dégradé, absent ou périmé');
  }
  if (!iso(data?.generated) || iso(data.generated) !== iso(status?.last_successful_publication_at)) {
    errors.push('yen: publication et contrôle YCT désynchronisés');
  }
  const day = (value) => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)
    && iso(value + 'T00:00:00Z')?.slice(0, 10) === value;
  const boj = status?.sources?.boj;
  const fx = status?.sources?.fx;
  const fixing = Array.isArray(data?.fx) ? data.fx.at(-1)?.d : null;
  if (fx?.status !== 'fresh' || !day(fixing) || fixing !== fx.data_as_of || fixing !== data?.data_as_of?.fx) {
    const dates = day(fx?.observed_as_of) && day(fx?.expected_as_of)
      ? ` (reçue : ${fx.observed_as_of}, attendue : ${fx.expected_as_of})` : '';
    errors.push('yen: référence BCE absente, en retard ou désynchronisée' + dates);
  }
  if (boj?.status !== 'verified-config') {
    if (boj?.error_code === 'boj-source-hash') {
      errors.push('yen: document officiel BoJ modifié, revue requise');
    } else if (['boj-new-decision', 'boj-stale-config'].includes(boj?.error_code)) {
      errors.push('yen: décision BoJ à vérifier, confirmer le taux et sa date d’effet');
    } else {
      errors.push('yen: contrôle de la décision BoJ absent ou en échec');
    }
  } else if (day(boj.next_review_due)) {
    const days = (Date.parse(boj.next_review_due) - Date.parse(now.slice(0, 10))) / 86_400_000;
    if (days >= -1 && days <= 2) {
      warnings.push(`yen: décision BoJ attendue le ${boj.next_review_due}, vérifier sa date d’effet en cas de changement`);
    }
  }
  for (const key of ['cot', 'tff']) {
    const meta = status?.sources?.[key];
    const latest = Array.isArray(data?.[key]) ? data[key].at(-1)?.d : null;
    if (meta?.status !== 'fresh' || !day(latest) || latest !== data?.data_as_of?.[key]
      || latest !== meta.data_as_of || latest !== data?.data_as_of?.cot
      || !day(meta.expected_as_of) || !day(meta.released_as_of)
      || ![meta.expected_as_of, meta.released_as_of].includes(latest)
      || meta.expected_as_of > meta.released_as_of || meta.released_as_of > now.slice(0, 10)) {
      errors.push(`yen: relevé CFTC ${key} absent, hors calendrier ou non concordant`);
    }
  }
  const end = status?.sources?.cot?.calendar_valid_through;
  if (!day(end) || end !== status?.sources?.tff?.calendar_valid_through) {
    errors.push('yen: couverture du calendrier CFTC absente ou incohérente');
  } else {
    const days = (Date.parse(end) - Date.parse(now)) / 86_400_000;
    if (days < 14) errors.push('yen: renouveler le calendrier CFTC sous 14 jours ou échéance dépassée');
    else if (days < 45) warnings.push('yen: renouveler le calendrier CFTC sous 45 jours');
  }
}

export function auditRiskFlow(input, now = new Date().toISOString()) {
  const errors = [];
  const warnings = [];
  const aggregate = input.aggregate || {};
  const byKey = new Map((aggregate.indices || []).map((item) => [item.key, item]));

  if (String(aggregate.version) !== '2') errors.push('agrégateur: contrat v2 absent');
  if (!['ok', 'degraded'].includes(aggregate.status)) errors.push(`agrégateur: status=${aggregate.status || 'absent'}`);
  if (aggregate.software?.revisionStatus !== 'reported' || !aggregate.software?.revision) {
    errors.push('agrégateur: révision Git déployée non déclarée');
  }
  if (!/^[a-f0-9]{64}$/.test(aggregate.software?.sourceSha256 || '')) {
    errors.push('agrégateur: SHA-256 du code déployé absent');
  }
  for (const key of SIGNALS) {
    const item = byKey.get(key);
    if (!item) {
      errors.push(`${key}: absent de l’agrégat`);
      continue;
    }
    if (!iso(item.lastAttemptAt)) errors.push(`${key}: lastAttemptAt absent/invalide`);
    if (!iso(item.lastSuccessAt)) errors.push(`${key}: lastSuccessAt absent/invalide`);
    if (!iso(item.sourceUpdatedAt)) errors.push(`${key}: sourceUpdatedAt absent/invalide`);
    if (!iso(item.observedAt)) errors.push(`${key}: observedAt absent/invalide`);
    if (!['fresh', 'stale', 'unknown'].includes(item.timelinessStatus)) errors.push(`${key}: timelinessStatus invalide`);
    if (item.producerRevisionStatus !== 'reported' || !item.producerRevision) errors.push(`${key}: révision producteur déployée non déclarée`);
    if (item.sourceStatus === 'fallback') errors.push(`${key}: repli agrégateur actif (${item.fallbackReason || 'cause absente'})`);
    if (item.timelinessStatus === 'stale') errors.push(`${key}: producteur ancien (${item.sourceUpdatedAt || 'date absente'})`);
    if (item.qualityStatus === 'official-delayed') warnings.push(`${key}: source officielle différée acceptée`);
    if (item.qualityStatus === 'degraded') {
      const detail = item.warnings?.[0] || item.fallbackReason || 'cause détaillée dans le snapshot producteur';
      warnings.push(`${key}: qualité producteur dégradée (${detail})`);
    }
    if (item.fallbackUsed && item.fallbackLayer === 'producer' && !(key === 'energie' && legacyOilDelay(item))) {
      warnings.push(`${key}: repli interne producteur visible`);
    }
  }

  const producerDates = {
    eu: input.eu?.generated_at,
    yen: input.yen?.generated,
    energie: input.energy?.generated,
    debt: input.debt?.generated_at,
  };
  const normalizedProducerDates = Object.fromEntries(
    Object.entries(producerDates).map(([key, value]) => [key, iso(value)]),
  );
  const producerPublishedAfterAttempt = new Set();
  for (const [key, value] of Object.entries(normalizedProducerDates)) {
    if (!value) {
      const raw = producerDates[key];
      errors.push(raw
        ? `${key}: date producteur sans fuseau explicite ou invalide (${raw})`
        : `${key}: date producteur publique absente`);
    }
    const item = byKey.get(key);
    const aggregateDate = iso(item?.sourceUpdatedAt);
    if (value && Date.parse(value) - Date.parse(now) > 5 * 60_000) {
      errors.push(`${key}: date producteur située à plus de cinq minutes dans le futur (${value})`);
    } else if (value && aggregateDate && value !== aggregateDate) {
      const attemptDate = iso(item?.lastAttemptAt);
      if (attemptDate && Date.parse(value) > Date.parse(attemptDate)) {
        producerPublishedAfterAttempt.add(key);
        warnings.push(`${key}: nouveau snapshot publié après la tentative d’agrégation ; rattrapage attendu (${attemptDate} -> ${value})`);
      } else {
        errors.push(`${key}: date agrégée différente du producteur (${aggregateDate} != ${value})`);
      }
    }
  }

  const expectedValues = {
    eu: typeof input.eu?.global_score === 'number' ? roundHalfEven(input.eu.global_score) : null,
    energie: typeof input.energy?.composite?.score === 'number' ? roundHalfEven(input.energy.composite.score) : null,
    debt: typeof input.debt?.score?.current_stress === 'number' ? roundHalfEven(input.debt.score.current_stress) : null,
  };
  for (const [key, expected] of Object.entries(expectedValues)) {
    if (expected == null) errors.push(`${key}: score producteur absent`);
    else if (byKey.get(key)?.value !== expected && !producerPublishedAfterAttempt.has(key)) {
      errors.push(`${key}: valeur agrégée ${byKey.get(key)?.value} != producteur ${expected}`);
    }
  }

  const debtQuality = input.debt?.quality;
  if (['2', '3', '4'].includes(debtQuality?.policy_version)) {
    const debtExpiry = iso(input.debt?.valid_until);
    if (!debtExpiry || Date.parse(debtExpiry) <= Date.parse(now)) {
      errors.push('debt: publication expirée ou échéance absente');
    }
    if (debtQuality.status === 'official-delayed' && byKey.get('debt')?.qualityStatus !== 'official-delayed'
      && !producerPublishedAfterAttempt.has('debt')) {
      errors.push('debt: publication trimestrielle différée masquée dans l’agrégat');
    }
    if (debtQuality.status === 'cached' && !producerPublishedAfterAttempt.has('debt')) {
      if (byKey.get('debt')?.cacheUsed !== true || byKey.get('debt')?.qualityStatus !== 'degraded') {
        errors.push('debt: réutilisation du cache source masquée dans l’agrégat');
      } else {
        warnings.push('debt: cache source validé réutilisé dans ses limites publiées');
      }
    }
    for (const signal of Array.isArray(debtQuality.cache_expiring_signals) ? debtQuality.cache_expiring_signals : []) {
      const deadline = iso(signal?.expires_at);
      const identifier = typeof signal?.series_id === 'string' ? signal.series_id : 'signal inconnu';
      if (!deadline || Date.parse(deadline) <= Date.parse(now)) {
        errors.push(`debt: cache expiré ou échéance invalide pour ${identifier}`);
      } else {
        warnings.push(`debt: renouvellement requis pour ${identifier} avant ${deadline}`);
      }
    }
    for (const signal of Array.isArray(debtQuality.expiring_signals) ? debtQuality.expiring_signals : []) {
      const deadline = iso(signal?.limit_at);
      const identifier = typeof signal?.series_id === 'string' ? signal.series_id : 'signal inconnu';
      if (!deadline || Date.parse(deadline) <= Date.parse(now)) {
        errors.push(`debt: limite de fraîcheur atteinte ou invalide pour ${identifier}`);
      } else {
        warnings.push(`debt: ${identifier}, limite de fraîcheur le ${deadline} sans nouvelle publication`);
      }
    }
  }

  auditYen(input.yen, input.yenStatus, now, errors, warnings);
  auditEnergy(input.energy, byKey.get('energie'), producerPublishedAfterAttempt.has('energie'), now, errors, warnings);

  const confluence = input.confluence || {};
  const confluenceItems = Array.isArray(confluence.items) ? confluence.items : [];
  if (String(confluence.version) !== '2') errors.push('confluence: contrat v2 absent');
  if (!confluenceItems.length) errors.push('confluence: aucune ligne publique');
  if (!iso(confluence.lastAttemptAt)) errors.push('confluence: lastAttemptAt absent/invalide');
  if (!iso(confluence.lastSuccessAt)) errors.push('confluence: lastSuccessAt absent/invalide');
  if (confluence.sourceStatus === 'fallback') {
    errors.push(`confluence: repli actif (${confluence.fallbackReason || 'cause absente'})`);
  }
  const confluenceAge = ageHours(confluence.lastSuccessAt, now);
  if (confluenceAge == null || confluenceAge > 1) {
    errors.push(`confluence: dernière récupération trop ancienne (${confluence.lastSuccessAt || 'absente'})`);
  }
  const confluenceFreshness = confluence.freshness || {};
  if (confluenceFreshness.institutionalReportDate && !/^\d{4}-\d{2}-\d{2}$/.test(confluenceFreshness.institutionalReportDate)) {
    errors.push(`confluence: date 13F invalide (${confluenceFreshness.institutionalReportDate})`);
  }
  if (confluenceFreshness.edgarRefreshVerified !== true) {
    warnings.push('confluence: fraîcheur EDGAR amont non attestée');
  }
  if (confluenceFreshness.upstreamServedFromCache === true) {
    warnings.push('confluence: réponse 13FLOW servie depuis son cache');
  }

  const operational = input.canonicalHistory?.coverage?.operationalImport;
  if (!operational || operational.status !== 'ok') errors.push(`historique fusionné: import opérationnel ${operational?.status || 'absent'}`);
  if (!SIGNALS.every((key) => input.canonicalHistory?.coverage?.instruments?.includes(key))) {
    errors.push('historique fusionné: couverture incomplète des cinq signaux');
  }
  if (!input.rawLast?.snapshot || ageHours(input.rawLast.snapshot, now) > 1) {
    errors.push(`journal brut: dernier snapshot trop ancien ou absent (${input.rawLast?.snapshot || 'absent'})`);
  }
  if (!Object.prototype.hasOwnProperty.call(input.rawLast || {}, 'debt')) {
    errors.push('journal brut: colonne debt absente du dernier snapshot');
  }

  const currentSignals = input.currentSignals || {};
  if (String(currentSignals.version) !== '2') errors.push('signaux courants: contrat v2 absent');
  const currentKeys = Object.keys(currentSignals.current || {}).filter((key) => SIGNALS.includes(key));
  if (currentKeys.length !== SIGNALS.length) {
    errors.push(`signaux courants: ${currentKeys.length} instruments exposés != ${SIGNALS.length}`);
  }
  if (!SIGNALS.every((key) => currentSignals.coverage?.instruments?.includes(key))) {
    errors.push('signaux courants: couverture incomplète des cinq instruments');
  }
  for (const key of SIGNALS) {
    const item = currentSignals.current?.[key];
    if (!item) {
      errors.push(`signaux courants: ${key} absent`);
      continue;
    }
    if (!iso(item.observedAt)) errors.push(`signaux courants: ${key} observedAt absent/invalide`);
    const seriesDate = iso(item.seriesDate);
    if (!seriesDate) errors.push(`signaux courants: ${key} seriesDate absent/invalide`);
    if (item.pointInTime !== true) errors.push(`signaux courants: ${key} chronologie non vérifiée`);
    if (seriesDate && [item.observedAt, item.sourcePublishedAt, item.retrievedAt]
      .some((date) => iso(date) && iso(date) > seriesDate)) {
      errors.push(`signaux courants: ${key} publication antérieure aux données sources ou à leur collecte`);
    }
    if (item.backtestUsable !== true) errors.push(`signaux courants: ${key} non exploitable pour backtest`);
    if (item.sourceStatus === 'fallback') errors.push(`signaux courants: ${key} encore en fallback`);
  }

  return {
    checkedAt: now,
    ok: errors.length === 0,
    errors,
    warnings,
    summary: {
      signals: SIGNALS.length,
      aggregateStatus: aggregate.status || null,
      aggregateGenerated: aggregate.generated || aggregate.updated || null,
      rawHistoryLast: input.rawLast?.snapshot || null,
      canonicalObservations: input.canonicalHistory?.coverage?.observations || 0,
      currentSignalsGenerated: currentSignals.generated || null,
      confluenceStatus: confluence.sourceStatus || null,
      confluenceRetrievedAt: confluence.lastSuccessAt || null,
      confluenceItems: confluenceItems.length,
    },
  };
}

// Le résumé est un fichier Markdown. Seuls des libellés locaux, des nombres
// et des dates normalisées y figurent. Les annotations conservent les détails.
function summaryDate(value) {
  return typeof value === 'string' && value.length <= 40 ? iso(value) ?? 'n/d' : 'n/d';
}

function summaryCount(value) {
  return Number.isSafeInteger(value) && value >= 0 ? value.toFixed(0) : 'n/d';
}

const SUMMARY_SCOPES = [
  'agrégateur', ...SIGNALS, 'confluence', 'historique fusionné',
  'journal brut', 'signaux courants', 'collecte impossible',
];

function summaryFindings(messages) {
  const counts = new Map();
  for (const message of messages) {
    const scope = SUMMARY_SCOPES.find((name) => message.startsWith(`${name}:`)) ?? 'autre contrôle';
    const contract = `${scope}: contrat v2 absent`;
    const label = message === contract ? contract : scope;
    counts.set(label, (counts.get(label) ?? 0) + 1);
  }
  return Array.from(counts, ([label, count]) => `- ${label} (${count})`);
}

export function renderRiskAuditMarkdown(report) {
  const summary = report.summary || {};
  const aggregate = summary.aggregateStatus === 'ok' ? 'ok' : summary.aggregateStatus === 'degraded' ? 'degraded' : 'n/d';
  const confluence = summary.confluenceStatus === 'ok' ? 'ok' : summary.confluenceStatus === 'fallback' ? 'fallback' : 'n/d';
  const rows = [
    ['Résultat', report.ok ? 'OK' : 'ÉCHEC'],
    ['Contrôlé à', summaryDate(report.checkedAt)],
    ['Statut agrégé', aggregate],
    ['Génération agrégée', summaryDate(summary.aggregateGenerated)],
    ['Dernière ligne brute', summaryDate(summary.rawHistoryLast)],
    ['Observations fusionnées', summaryCount(summary.canonicalObservations)],
    ['Signaux courants générés', summaryDate(summary.currentSignalsGenerated)],
    ['Confluence', `${summaryCount(summary.confluenceItems)} lignes · ${confluence}`],
    ['Dernière récupération Confluence', summaryDate(summary.confluenceRetrievedAt)],
  ];
  const lines = [
    '## Contrôle des producteurs de risque',
    '',
    '| Champ | Valeur |',
    '| --- | --- |',
    ...rows.map(([label, value]) => `| ${label} | ${value} |`),
  ];
  if (report.errors?.length) {
    lines.push('', '### Erreurs', '', ...summaryFindings(report.errors));
  }
  if (report.warnings?.length) {
    lines.push('', '### Avertissements', '', ...summaryFindings(report.warnings));
  }
  if (report.errors?.length || report.warnings?.length) {
    lines.push('', 'Les annotations du contrôle détaillent chaque incident.');
  }
  lines.push('');
  return lines.join('\n');
}

export function githubAnnotation(level, message) {
  const escaped = String(message)
    .replaceAll('%', '%25')
    .replaceAll('\r', '%0D')
    .replaceAll('\n', '%0A');
  return `::${level}::${escaped}`;
}
