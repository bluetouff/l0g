import { moveTimeline, parseSheetLocation, sheetDays, sheetMoves } from '../src/lib/signal-sheet.ts';
import {
  bounds, closing, dailySeries, datesBetween, DAY, graphData, indexReadings, monthStart, parseDate, projectReading, trailingStart, utcDay,
} from '../src/lib/history-view.ts';
import test from 'node:test';
import { deltaText, markerTime, sinceVisit, visitPoints } from '../src/lib/now-visit.ts';
import { nowComparison } from '../src/lib/now-comparison.ts';
import assert from 'node:assert/strict';
import { buildSignalChartSnapshot, compactChartPoints, directionForDelta, chartSelection, frenchChartSummary } from '../src/lib/signal-chart.ts';

const point = (date, value) => ({
  date,
  value,
  evidence: 'attested-archive',
  methodologyVersion: '1.0.0',
});
test('classifie les mouvements avec une zone stable de 0,5 point', () => {
  assert.equal(directionForDelta(0.5), 'flat');
  assert.equal(directionForDelta(-0.5), 'flat');
  assert.equal(directionForDelta(0.51), 'up');
  assert.equal(directionForDelta(-0.51), 'down');
  assert.equal(directionForDelta(null), 'missing');
});

test('compare au dernier point publié au plus tard au début de la fenêtre', () => {
  const start = Date.parse('2026-08-14T00:00:00Z');
  const end = Date.parse('2026-08-21T23:59:59Z');
  const snapshot = buildSignalChartSnapshot([
    {
      key: 'yen',
      name: 'Fragilité carry yen l0g',
      color: '#ffd166',
      points: [
        point('2026-08-07T08:00:00Z', 72),
        point('2026-08-21T17:00:00Z', 39),
      ],
    },
  ], start, end);

  assert.equal(snapshot.moves[0].baseline?.value, 72);
  assert.equal(snapshot.moves[0].latest?.value, 39);
  assert.equal(snapshot.moves[0].delta, -33);
  assert.equal(snapshot.moves[0].direction, 'down');
  assert.equal(snapshot.counts.down, 1);
  assert.equal(snapshot.series[0].visiblePoints.length, 2);
});

test('signale une baseline manquante sans fabriquer de variation', () => {
  const snapshot = buildSignalChartSnapshot([
    {
      key: 'new',
      name: 'Nouvelle série',
      color: '#fff',
      points: [point('2026-08-20T00:00:00Z', 42)],
    },
  ], Date.parse('2026-08-14T00:00:00Z'), Date.parse('2026-08-21T00:00:00Z'));

  assert.equal(snapshot.moves[0].delta, null);
  assert.equal(snapshot.moves[0].direction, 'missing');
  assert.equal(snapshot.counts.missing, 1);
});

test('ne calcule aucun mouvement a travers une rupture de methode, y compris un aller-retour', () => {
  for (const versions of [['1.0.0', '2.0'], [null, '2.0'], ['1.0.0', '2.0', '1.0.0']]) {
    const points = versions.map((version, index) => ({
      ...point(`2026-10-0${index + 1}T00:00:00Z`, 50 + index), methodologyVersion: version,
    }));
    const snapshot = buildSignalChartSnapshot([{ key: 'debt', name: 'Dette US', color: '#fff', points }],
      Date.parse(points[0].date), Date.parse(points.at(-1).date));
    assert.equal(snapshot.moves[0].delta, null);
    assert.equal(snapshot.strongest, null);
    assert.equal(snapshot.series[0].visiblePoints.length, versions.length);
  }
});

test('restaure la série et la période sans accepter une clé ni une date arbitraires', () => {
  const first = Date.parse('2026-02-01T13:00:00Z');
  const last = Date.parse('2026-02-19T15:00:00Z');
  const read = query => chartSelection(new URLSearchParams(query), ['eu', 'us'], first, last);
  assert.deepEqual(read('window=1&signal=eu'), {
    isolatedKey: 'eu', activeWindow: '1', start: Date.parse('2026-02-18T15:00:00Z'), end: last,
  });
  assert.equal(read('window=30').start, Date.parse('2026-01-20T15:00:00Z'));
  assert.deepEqual(read('window=free&from=2026-02-03&to=2026-02-03&signal=us'), {
    isolatedKey: 'us', activeWindow: 'free',
    start: Date.parse('2026-02-03T00:00:00Z'), end: Date.parse('2026-02-03T23:59:59.999Z'),
  });
  for (const invalid of ['window=0&signal=length', 'window=free', 'window=free&from=2026-02-30&to=2026-03-01',
    'window=free&from=2026-02-12&to=2026-02-08', 'window=free&from=2025-01-01&to=2025-01-10']) {
    assert.deepEqual(read(invalid), read(''));
  }
});

test('un relevé unique ne donne pas une fausse stabilité, même en début ou fin de période', () => {
  const end = Date.parse('2026-02-19T15:00:00Z');
  const { start } = chartSelection(new URLSearchParams(), ['us'], end, end);
  assert.equal(start, Date.parse('2026-02-12T15:00:00Z'));
  for (const date of [start, end]) {
    const snapshot = buildSignalChartSnapshot([{
      key: 'us', name: 'Macro', color: '#fff', points: [point(new Date(date).toISOString(), 40)],
    }], start, end);
    assert.equal(snapshot.moves[0].delta, null);
    assert.equal(snapshot.counts.flat, 0);
    assert.equal(snapshot.counts.missing, 1);
    assert.match(frenchChartSummary(snapshot), /Aucune série/);
  }
});

test('Maintenant choisit une comparaison disponible, datée et sans rupture de méthode', () => {
  const change = {
    instrument: 'eu', current: { value: 0, seriesDate: '2026-08-21' },
    baseline: { value: 2, seriesDate: '2026-08-19' }, delta: -2, limitations: [],
  };
  const day = { window: '1d', since: '2026-08-20', signalMoves: { rising: [], falling: [change], flat: [] } };
  const week = { window: '7d', since: '2026-08-14', signalMoves: {
    rising: [], falling: [], flat: [{ ...change, delta: null, limitations: ['Rupture de méthode'] }],
  } };
  const valid = [{ key: 'eu', value: 0 }];
  const daily = nowComparison([day, week], valid);
  assert.equal(daily.selected.window, '1d');
  assert.equal(daily.count, 1);
  assert.equal(daily.example.current.value, 0);
  const old = { ...change, current: { value: 2, seriesDate: day.since }, delta: 0 };
  const unchanged = { ...week, signalMoves: { ...week.signalMoves, flat: [old] } };
  assert.equal(nowComparison([day, unchanged], valid).selected.window, '7d');
  assert.equal(nowComparison([{ ...day, signalMoves: unchanged.signalMoves }], valid).count, 0);
  for (const health of [{ value: null }, { sourceStatus: 'fallback' }, { timelinessStatus: 'stale' }, { fallbackLayer: 'aggregator' }]) {
    const result = nowComparison([day, week], [{ key: 'eu', value: 2, ...health }]);
    assert.equal(result.count, 0);
    assert.equal(result.example, undefined);
    assert.deepEqual(result.moves, []);
  }
  assert.equal(nowComparison([day, week], []).count, 0);
});

test('rolling windows select intraday baselines before drawing daily readings', () => {
  const end = Date.parse('2026-12-16T13:19:50.556Z');
  for (const days of [1, 7, 30]) {
    const start = end - days * 86_400_000;
    const at = (ms, value) => point(new Date(ms).toISOString(), value);
    const points = [
      at(start - 86_400_000, 54), at(start - 60_000, 50), at(start + 60_000, 48),
      at(start + 100_000, 46), at(end, 47),
    ];
    const compact = compactChartPoints(points, end);
    const snapshot = buildSignalChartSnapshot([{ key: 'energie', name: 'Énergie', color: '#fff', points: compact }], start, end);
    assert.equal(snapshot.moves[0].baseline.date, points[1].date);
    assert.equal(snapshot.moves[0].delta, -3);
    assert.deepEqual(snapshot.series[0].visiblePoints.map(p => p.value), [50, 46, 47]);
    assert.ok(!compact.includes(points[2]));
    const shifted = compactChartPoints([...points, at(start, 49)], end);
    assert.equal(buildSignalChartSnapshot([{ points: shifted }], start, end).moves[0].delta, -2);
  }
});

test('a same-day methodology change cannot disappear between daily closing points', () => {
  const start = Date.parse('2026-12-09T12:00:00Z');
  const end = Date.parse('2026-12-16T12:00:00Z');
  const points = compactChartPoints([
    point('2026-12-09T11:00:00Z', 50),
    { ...point('2026-12-10T09:00:00Z', 48), methodologyVersion: null },
    point('2026-12-10T12:00:00Z', 49), point('2026-12-10T15:00:00Z', 51),
    point('2026-12-16T12:00:00Z', 47),
  ], end);
  const snapshot = buildSignalChartSnapshot([{ points }], start, end);
  assert.equal(snapshot.moves[0].delta, null);
  const drawn = snapshot.series[0].visiblePoints;
  assert.deepEqual(drawn.map(p => p.value), [50, 51, 47]);
  assert.equal(drawn[1].breakBefore, true);
  assert.ok(!drawn[2].breakBefore);
});

test('la date de passage doit être un instant ISO enregistré, valide et non futur', () => {
  const now = Date.parse('2026-03-01T00:00:00.000Z');
  assert.equal(markerTime(new Date(now).toISOString(), now), now);
  for (const raw of [null, '', 'not a date', '2026-02-29T00:00:00.000Z', new Date(now + 1).toISOString()]) {
    assert.equal(markerTime(raw, now), null);
  }
});

test('la visite utilise le dernier relevé connu à la date retenue, y compris un zéro', () => {
  const history = visitPoints([0, 0, 3].map((value, i) => ({
    seriesDate: new Date(i + 10).toISOString(), value, scale: 100, sourceStatus: 'ok', methodologyVersion: '1',
  })));
  assert.deepEqual(history, [[10, 0, true], [12, 3, true]]);
  assert.deepEqual(sinceVisit(history, 11, 12, 3), { baseline: 0, delta: 3 });
  assert.deepEqual(sinceVisit(history, 9, 12, 3), { baseline: null, delta: null });
  assert.deepEqual(sinceVisit(history, 12, 12, 3), { baseline: 3, delta: null });
  assert.equal(sinceVisit([[10, 0, true]], 11, 12, 0).delta, 0);
  assert.equal(deltaText(0, false), 'Stable');
  assert.equal(deltaText(null, true), 'N/C');
});

test('une rupture même transitoire, un repli ou une valeur invalide bloquent le calcul', () => {
  const history = visitPoints(['1', '2', '1', '1', '1'].map((methodologyVersion, i) => ({
    seriesDate: new Date(i + 10).toISOString(), value: 42, scale: 100,
    sourceStatus: i === 3 ? 'fallback' : 'ok', methodologyVersion,
  })));
  assert.deepEqual(sinceVisit(history, 10, 14, 42), { baseline: 42, delta: null });
  assert.equal(sinceVisit(history, 12, 14, 42).delta, 0);
  assert.deepEqual(sinceVisit(history, 13, 14, 42), { baseline: null, delta: null });
  for (const bad of [null, '42', 101, -1, NaN, Infinity]) {
    assert.equal(sinceVisit(history, 12, 14, bad).delta, null);
  }
  for (const bad of [null, {}, [[10, 1, 'true']], [[10, 101, true]], [[11, 10, true], [10, 11, true]]]) {
    assert.equal(sinceVisit(bad, 12, 14, 42).delta, null);
  }
});

test('Historique conserve la date UTC de publication, la qualité, la source et les zéros', () => {
  const row = { seriesDate: '2026-01-01T00:01:02.345+01:00', scale: 100, value: 0, qualityStatus: 'nominal',
    sourceStatus: 'ok', methodologyVersion: '1.0', evidenceTier: 'attested-archive' };
  const time = Date.parse('2025-12-31T23:01:02.345Z');
  assert.deepEqual(projectReading(row), [time, 0, 'ok', '1.0', 'archive']);
  assert.equal(utcDay(time), Date.UTC(2025, 11, 31));
  for (const value of [-1, null, undefined, NaN, 100.01, '12']) assert.equal(projectReading({ ...row, value })[1], null);
  assert.equal(projectReading({ ...row, scale: 10 })[1], null);
  assert.equal(projectReading({ ...row, sourceStatus: 'fallback' })[2], 'fallback');
  assert.equal(projectReading({ ...row, qualityStatus: 'official-delayed' })[2], 'delayed');
  assert.equal(projectReading({ ...row, fallbackUsed: true })[2], 'partial');
  assert.equal(projectReading({ ...row, evidenceTier: 'operational-archive' })[4], 'log');
  assert.throws(() => projectReading({ ...row, seriesDate: 'x' }));
});

test('Les dates du calendrier respectent les années bissextiles et la limite de 366 jours', () => {
  assert.equal(parseDate('2024-02-29'), Date.UTC(2024, 1, 29));
  assert.equal(monthStart(parseDate('2026-12', true), 1), parseDate('2027-01-01'));
  for (const bad of ['2025-02-29', '2026-04-31', '2026-12-31T00:00Z', '2026-12', 'x', '#']) assert.equal(parseDate(bad), null);
  assert.equal(trailingStart(parseDate('2024-03-31'), 1), parseDate('2024-03-01'));
  assert.equal(trailingStart(parseDate('2026-12-31'), 3), parseDate('2026-10-01'));
  assert.equal(trailingStart(parseDate('2027-01-03'), 1), parseDate('2026-12-04'));
  assert.deepEqual(datesBetween(0, 0), [0]);
  assert.equal(datesBetween(0, 365 * DAY).length, 366);
  for (const bad of [NaN, -DAY, 3, 366 * DAY, Infinity]) assert.deepEqual(datesBetween(0, bad), []);
});

test('Les relevés restent tous consultables en cas de conflit à la clôture ou de révision intrajournalière', () => {
  const entry = (time, value, version = '1') => [time, value, 'ok', version, 'archive'];
  const first = entry(1, 30), later = entry(DAY + 2, 30);
  const archive = indexReadings([later, first, entry(DAY, 20, '2'), entry(DAY * 3, 15), entry(DAY * 3, 16)]);
  const { readings, breaks } = dailySeries(archive, datesBetween(0, 3 * DAY));
  assert.deepEqual(readings, [first, later, undefined, undefined]);
  assert.deepEqual([...breaks], [1]);
  assert.deepEqual(bounds(readings), { low: first, high: first });
  assert.equal(archive.get(3 * DAY).length, 2);
  const sparse = indexReadings([first, entry(DAY, 25, null), later]);
  assert.equal(dailySeries(sparse, [0, DAY]).breaks.size, 0);
  assert.equal(closing([first, entry(1, 20), later]), later);
  assert.equal(closing([first, entry(1, 20)]), undefined);
});

test('Une lacune interrompt le tracé et le remplissage. Les abscisses suivent les heures réelles', () => {
  const rows = [0, 1, 3, 4].map(t => [t, t, 'ok', '1', 'log']);
  const graph = graphData([rows[0], rows[1], undefined, rows[2], rows[3]], [0, 1, 2, 3, 4], false);
  assert.equal(graph.line.match(/M/g).length, 2);
  assert.equal(graph.fill.match(/Z/g).length, 2);
  assert.deepEqual(graph.dots.map(d => d.x), [0, 25, 75, 100]);
  assert.ok(graph.dots.every(d => d.y >= 0 && d.y <= 100));
  assert.equal(graphData([rows[0]], [0], true).line, 'M50 50');
  assert.equal(graphData([undefined], [0], true).line, '');
  assert.equal(graphData(rows, [0, 1, 3, 4], true).line, 'M0 82H25V66H75V34H100V18');
});

test('Les fiches distinguent variations de score, lacunes et révisions de méthode', () => {
  const reading = (time, value, version = '1') => [time, value, 'ok', version, 'archive'];
  const samples = [
    reading(1, 0), reading(2, 1), reading(3, null), reading(4, 2),
    reading(5, 6, '2'), reading(6, 6, '2'), reading(7, 7, '2'),
    reading(7, 5, '2'), reading(8, 8, '2'), reading(DAY + 9, 9, null),
    reading(3 * DAY, 10), reading(3 * DAY + 1, 9),
  ];
  assert.deepEqual(sheetMoves(samples), [11, 9, 1]);
  assert.deepEqual(moveTimeline(samples, 9), samples.slice(8,10));
  assert.deepEqual(moveTimeline(samples, 11), samples.slice(10));
  assert.deepEqual(moveTimeline(samples, 0), []);
  const { times, readings } = sheetDays(samples, 'all');
  assert.deepEqual(times, [0, DAY, 2 * DAY, 3 * DAY]);
  assert.deepEqual(readings.map(row => row?.[1]), [8, 9, undefined, 9]);
  assert.deepEqual(sheetDays([], '1m').readings, []);
});

test('Les liens de fiche désignent uniquement les trois vues et les relevés publics du même horodatage', () => {
  const ms = Date.UTC(2026, 11, 31, 12);
  const a = [ms, 24, 'ok', '1', 'log'];
  const b = [ms, 27, 'ok', '1', 'archive'];
  const records = [a, b];
  for (const view of ['overview', 'moves', 'verify']) {
    assert.deepEqual(parseSheetLocation('#' + view, records), { view });
  }
  assert.strictEqual(parseSheetLocation('#verify/' + ms + '/0', records)?.reading, a);
  assert.strictEqual(parseSheetLocation('#verify/' + ms + '/1', records)?.reading, b);
  assert.equal(parseSheetLocation('#verify/' + ms + '/2', records)?.reading, undefined);
  assert.equal(parseSheetLocation('#verify/' + (ms + 1) + '/0', records)?.reading, undefined);
  for (const hash of ['', '#series', '#citation', '#other', '#overview/1/0', '#verify/' + ms, '#verify/' + ms + '/-1', '#verify/' + ms + '/0/1', '#verify/' + ms + '/0\n']) {
    assert.equal(parseSheetLocation(hash, records), null);
  }
});
