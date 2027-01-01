import { DAY, graphData, isoDay, parseDate, position, utcDay, type Reading } from '../lib/history-view.ts';
import { moveTimeline, readingLabel, sheetDays, sheetMoves, sheetPeriods, type SheetPeriod } from '../lib/signal-sheet.ts';

type View = 'overview' | 'moves' | 'verify';
const isView = (value: string): value is View => value === 'overview' || value === 'moves' || value === 'verify';
const PAGE_SIZE = 6;
const all = <T extends HTMLElement = HTMLElement>(parent: ParentNode, selector: string) =>
  Array.from(parent.querySelectorAll<T>(selector));
const one = <T extends HTMLElement = HTMLElement>(parent: ParentNode, selector: string) =>
  parent.querySelector<T>(selector)!;
function text(parent: ParentNode, selector: string, value: string) {
  one(parent, selector).textContent = value;
}
function make<K extends keyof HTMLElementTagNameMap>(tag: K, value = '', css = '') {
  const el = document.createElement(tag);
  el.textContent = value;
  el.className = css;
  return el;
}
function pressed(el: HTMLElement, state: boolean) {
  el.setAttribute('aria-pressed', String(state));
}

function init(root: HTMLElement) {
  const rows = JSON.parse(one(root, '[data-sheet-data]').textContent ?? '[]') as Reading[];
  if (!rows.length) return;
  const labels = readingLabel(root.dataset.locale === 'en');
  const { t, date, short, long, clock, value, count, delta, origin, quality } = labels;
  const mobile = matchMedia('(max-width: 720px)');
  const overview = one(root, '#sheet-overview');
  const motion = one(root, '#sheet-moves');
  const verify = one(root, '#sheet-verify');
  const slider = one<HTMLInputElement>(overview, '[data-cursor]');
  const dayInput = one<HTMLInputElement>(verify, '.jumpdate input');
  const changes = sheetMoves(rows);
  const end = rows.length - 1;
  const firstDay = isoDay(rows[0][0]);
  const lastDay = isoDay(rows[end][0]);
  const indices = new Map(rows.map((row, i) => [row, i]));
  const origins = new Map<Reading[4], number[]>([['archive', []], ['log', []], ['snapshot', []]]);
  const reverse = rows.map((_, i) => i).reverse();
  for (const i of reverse) origins.get(rows[i][4])?.push(i);

  let view: View = 'overview';
  let explicit = false;
  let period: SheetPeriod = '1m';
  let chart = sheetDays(rows, period);
  let min = -1;
  let max = -1;
  let cursor = 0;
  let moveIndex = 0;
  let current = end;
  let filter = 'all';
  const filtered = () => origins.get(filter as Reading[4]) ?? reverse;

  function stamp(el: HTMLTimeElement, row: Reading, label: string) {
    el.dateTime = new Date(row[0]).toISOString();
    el.textContent = label;
  }

  function draw(chartParent: HTMLElement, readings: (Reading | undefined)[], times: number[], stepped: boolean, selected = -1) {
    const graph = one(chartParent, '.graph');
    const { line, fill, low, high, dots } = graphData(readings, times, stepped);
    graph.setAttribute('aria-label', low == null ? t('Aucune valeur disponible', 'No score available')
      : t('Scores sur 100 · ', 'Scores out of 100 · ') + (low === high ? low : low + '–' + high));
    graph.querySelector('[data-line]')!.setAttribute('d', line);
    graph.querySelector('[data-fill]')!.setAttribute('d', fill);
    const scale = one(graph, '.axisY');
    const points = one(graph, '.points');
    scale.replaceChildren();
    points.replaceChildren();
    if (low == null || high == null) {
      text(graph, '.no-data', t('Aucune valeur disponible', 'No score available'));
      one(graph, '.no-data').hidden = false;
      return;
    }
    one(graph, '.no-data').hidden = true;
    const steps = high === low ? [high] : high - low >= 4 ? [high, Math.round((high + low) / 2), low] : [high, low];
    for (const n of steps) {
      const tick = make('span', labels.number(n));
      tick.style.top = (82 - .64 * position(n, low, high)) + '%';
      scale.append(tick);
    }
    const markers = document.createDocumentFragment();
    for (const { index, x, y } of dots) {
      if (times.length > 100 && index !== selected && index !== dots.at(-1)?.index) continue;
      const reading = readings[index]!;
      const dot = make('i', '', 'dot');
      dot.dataset.point = String(index);
      dot.classList.toggle('soft', reading[2] !== 'ok');
      dot.classList.toggle('end', index === dots.at(-1)?.index);
      dot.classList.toggle('ringdot', index === selected);
      dot.style.left = x + '%';
      dot.style.top = y + '%';
      markers.append(dot);
    }
    points.append(markers);
  }

  function cursorAt(index: number) {
    if (!Number.isInteger(index) || index < 0 || index >= chart.times.length) return;
    cursor = index;
    const row = chart.readings[index], time = chart.times[index];
    const x = position(time, chart.times[0], chart.times[chart.times.length - 1]);
    const cross = one(overview, '.cross');
    const scaled = max < 0 || min < 0 || row?.[1] == null ? 50 :
      position(row[1], chart.readings[min]![1]!, chart.readings[max]![1]!);
    cross.style.left = x + '%';
    cross.style.setProperty('--y', (82 - .64 * scaled) + '%');
    cross.classList.toggle('begin', x < 23);
    cross.classList.toggle('end', x > 77);
    cross.classList.toggle('missing', row?.[1] == null);
    cross.hidden = false;
    text(cross, 'output', short(time) + ' · ' + value(row));
    text(overview, '[data-date=cursor]', short(time));
    text(overview, '[data-score=cursor]', value(row));
    slider.value = String(index);
    slider.setAttribute('aria-valuetext', long(time) + ' · ' +
      (row?.[1] == null ? t('Score absent ou ambigu', 'Missing or ambiguous score') : value(row) + '/100 · ' + quality(row)));
    const jump = one<HTMLButtonElement>(overview, '[data-mark=cursor]');
    jump.disabled = !row;
    if (row) jump.setAttribute('aria-label', t('Vérifier le relevé du ', 'Verify the reading on ') + long(row[0]));
  }

  function drawOverview() {
    chart = sheetDays(rows, period);
    const { times, readings, breaks } = chart;
    const valid = readings.filter((p): p is Reading => p?.[1] != null);
    const low = valid.reduce<Reading | undefined>((r, p) => !r || p[1]! < r[1]! ? p : r, undefined);
    const high = valid.reduce<Reading | undefined>((r, p) => !r || p[1]! > r[1]! ? p : r, undefined);
    min = low ? readings.indexOf(low) : -1;
    max = high ? readings.indexOf(high) : -1;
    slider.max = String(times.length - 1);
    cursor = max > 0 && max < times.length - 1 ? max : times.length - 1;
    draw(overview, readings, times, false);
    const points = one(overview, '.points');
    for (const index of breaks) {
      const mark = make('i', '', 'method-break');
      mark.style.left = position(times[index], times[0], times[times.length - 1]) + '%';
      points.append(mark);
    }
    const axis = one(overview, '.xaxis');
    const ticks = [...new Set(Array.from({ length: 7 }, (_, j) => Math.round(j * (times.length - 1) / 6)))];
    axis.replaceChildren(...ticks.map(index => make('span', short(times[index]))));
    text(overview, '[data-period-label]', short(times[0]) + ' → ' + long(times[times.length - 1]));
    for (const b of all(overview, '[data-period]')) pressed(b, b.dataset.period === period);
    for (const [part, index] of [['low', min], ['high', max]] as const) {
      text(overview, '[data-score=' + part + ']', value(readings[index]));
      text(overview, '[data-date=' + part + ']', index < 0 ? '' : short(times[index]));
      one<HTMLButtonElement>(overview, '[data-mark=' + part + ']').disabled = index < 0;
    }
    cursorAt(cursor);
  }

  function pager(panel: HTMLElement, index: number, length: number) {
    const page = Math.floor(index / PAGE_SIZE);
    const pages = Math.ceil(length / PAGE_SIZE);
    one(panel, '.pager').hidden = pages <= 1;
    text(panel, '[data-page-count]', (page + 1) + ' / ' + pages);
    one<HTMLButtonElement>(panel, '[data-page="-1"]').disabled = !page;
    one<HTMLButtonElement>(panel, '[data-page="1"]').disabled = page + 1 >= pages;
    return page * PAGE_SIZE;
  }

  function drawMoves() {
    const move = changes[moveIndex];
    const empty = move === undefined;
    one(motion, '[data-no-moves]').hidden = !empty;
    for (const panel of all(motion, '[data-move-proof]')) panel.hidden = empty;
    const offset = pager(motion, moveIndex, changes.length);
    all<HTMLButtonElement>(motion, '[data-move]').forEach((button, j) => {
      const index = changes[offset + j];
      button.hidden = index === undefined;
      if (index === undefined) return;
      const row = rows[index], before = rows[index - 1];
      const difference = row[1]! - before[1]!;
      button.dataset.move = String(offset + j);
      pressed(button, offset + j === moveIndex);
      const time = one<HTMLTimeElement>(button, 'time');
      time.dateTime = new Date(row[0]).toISOString();
      text(time, 'span', date(row[0]));
      text(time, 'small', clock(row[0], true) + ' UTC');
      text(button, '.pair span', value(before));
      text(button, '.pair b', value(row));
      text(button, '.change', delta(difference));
      button.querySelectorAll('.symbol svg').forEach((el,k) => el.toggleAttribute('hidden', k !== (difference > 0 ? 0 : 1)));
    });
    text(motion, '[data-move-title]', empty ? '' : moveIndex ? t('Mouvement sélectionné','Selected move') : t('Dernier mouvement','Latest move'));
    if (empty) return;
    const row = rows[move], before = rows[move - 1];
    for (const [key, p] of [['before', before], ['after', row]] as const) {
      const group = one(motion, '[data-endpoint=' + key + ']');
      text(group, '[data-value]', value(p));
      stamp(one(group, 'time'), p, short(p[0]) + ' · ' + clock(p[0]));
    }
    text(motion, '[data-delta]', delta(row[1]! - before[1]!));
    text(motion, '[data-version-note]', row[3] && before[3] ? '' : t(
      'La version de la méthode manque pour au moins un des deux relevés.',
      'The method version is missing for at least one of the two readings.'));
    const span = moveTimeline(rows, move);
    const start = span[0][0], finish = span[span.length - 1][0];
    const multiDay = utcDay(start) !== utcDay(finish);
    draw(motion, span, span.map(p => p[0]), true, span.indexOf(row));
    text(motion, '[data-intraday-date]', (multiDay ? short(start) + ' → ' + short(finish) : long(start)) + ' · UTC');
    text(motion, '[data-intraday-count]', count(span.length));
    const axis = one(motion, '.timeaxis');
    const times = multiDay ? [start, finish] : start === finish ? [start] :
      Array.from({ length: 5 }, (_, i) => start + (finish - start) * i / 4);
    axis.replaceChildren(...times.map(ms => make('span', (multiDay ? short(ms) + ' · ' : '') + clock(ms))));
  }

  function drawVerify() {
    const list = filtered();
    if (!list.includes(current)) current = list[0];
    const row = rows[current];
    const offset = pager(verify, list.indexOf(current), list.length);
    const stampText = (r: Reading) => date(r[0]) + ' · ' + clock(r[0], true) + ' UTC';
    text(verify, '[data-verified-score]', value(row));
    stamp(one(verify, '.datecopy time'), row, stampText(row));
    text(verify, '[data-origin]', origin(row));
    text(verify, '[data-proof]', row[4] === 'archive'
      ? t('Inscrite dans la Black Box de l0g.', 'Recorded in the l0g Black Box.')
      : row[4] === 'log' ? t('Entrée du journal, sans attestation individuelle.', 'Log entry without individual attestation.')
        : t('Dernière publication du site.', 'Latest site release.'));
    text(verify, '[data-quality]', quality(row));
    text(verify, '[data-reading-version]', row[3] ? 'v' + row[3] : t('Non renseignée', 'Unrecorded'));
    text(verify, '[data-version-context]', row[3] ? '' : t('Version actuelle de la méthode', 'Current methodology version') + ' · v' + root.dataset.method);
    const day = isoDay(row[0]);
    dayInput.min = firstDay;
    dayInput.max = lastDay;
    dayInput.value = day;
    text(verify, '[data-day-label]', date(row[0]));
    one(verify, '.noneday').hidden = true;
    one<HTMLAnchorElement>(verify, '[data-day-link]').href = root.dataset.historyUrl + '#readings/' + root.dataset.key + '/' + day;
    for (const button of all(verify, '[data-source]')) pressed(button, button.dataset.source === filter);
    all<HTMLButtonElement>(verify, '[data-log]').forEach((button, j) => {
      const index = list[offset + j];
      button.hidden = index === undefined;
      if (index === undefined) return;
      const reading = rows[index];
      button.dataset.log = String(index);
      pressed(button, index === current);
      button.title = stampText(reading) + ' · ' + quality(reading);
      one<HTMLTimeElement>(button, 'time').dateTime = new Date(reading[0]).toISOString();
      text(button, 'time span', date(reading[0]));
      text(button, 'time small', clock(reading[0], true) + ' UTC');
      text(button, 'strong span', value(reading));
      text(button, '[data-item-origin]', origin(reading));
      button.querySelectorAll(':scope>span>svg').forEach((icon,k) =>
        icon.toggleAttribute('hidden', ['archive','log','snapshot'][k] !== reading[4]));
    });
  }

  function share(push = false) {
    const sameTime = view === 'verify' ? rows.filter(row => row[0] === rows[current][0]) : [];
    const detail = sameTime.length ? '/' + rows[current][0] + '/' + sameTime.indexOf(rows[current]) : '';
    const hash = '#' + view + detail;
    for (const link of all<HTMLAnchorElement>(root, '[data-alternate]')) link.hash = explicit ? hash : '';
    for (const link of all<HTMLAnchorElement>(root, '[data-sibling]')) link.hash = explicit ? '#' + view : '';
    if (explicit && location.hash !== hash && (push || !['#series','#citation'].includes(location.hash))) {
      if (push) history.pushState(null, '', hash);
      else history.replaceState(null, '', hash);
    }
  }

  function render() {
    root.dataset.mode = view;
    for (const panel of all(root, '[data-view]')) panel.hidden = panel.dataset.view !== view;
    for (const button of all(root, '.sheet-tabs [data-tab]')) pressed(button, button.dataset.tab === view);
    if (view === 'overview') drawOverview();
    else if (view === 'moves') drawMoves();
    else drawVerify();
  }

  function restore() {
    const [target, time, ordinal, extra] = location.hash.slice(1, 50).split('/');
    explicit = isView(target) && location.hash.length < 50;
    view = explicit && isView(target) ? target : mobile.matches ? 'moves' : 'overview';
    if (view === 'verify') {
      filter = 'all';
      current = end;
      if (time && ordinal && !extra && /^\d{10,15}$/.test(time) && /^\d{1,4}$/.test(ordinal)) {
        const match = rows.filter(row => row[0] === Number(time))[Number(ordinal)];
        if (match) current = indices.get(match)!;
      }
    }
    render();
    share();
    const disclosure = location.hash === '#citation' || location.hash === '#series'
      ? document.getElementById(location.hash.slice(1)) as HTMLDetailsElement | null : null;
    if (disclosure) disclosure.open = true;
  }

  function verifyAt(index: number) {
    if (!rows[index]) return;
    filter = 'all';
    current = index;
    view = 'verify';
  }

  root.addEventListener('click', event => {
    if (!(event.target instanceof Element)) return;
    const button = event.target.closest('button');
    if (!button || button.disabled) return;
    const data = button.dataset, before = view;
    let focus = '';
    if (data.mark === 'low') return cursorAt(min);
    if (data.mark === 'high') return cursorAt(max);
    if (data.mark === 'cursor') verifyAt(indices.get(chart.readings[cursor]!) ?? -1);
    else if (data.tab && isView(data.tab)) view = data.tab;
    else if (data.period && sheetPeriods.includes(data.period as SheetPeriod)) period = data.period as SheetPeriod;
    else if (data.move != null && changes[Number(data.move)] !== undefined) {
      moveIndex = Number(data.move);
      view = 'moves';
      focus = '.move-list [aria-pressed=true]';
    } else if (data.verify != null) verifyAt(Number(data.verify));
    else if (data.endpoint && changes[moveIndex] !== undefined) verifyAt(changes[moveIndex] - (data.endpoint === 'before' ? 1 : 0));
    else if (data.page && view === 'moves') {
      moveIndex = (Math.floor(moveIndex / PAGE_SIZE) + Number(data.page)) * PAGE_SIZE;
      focus = '.moves .pager button:not([disabled])';
    } else if (data.page && view === 'verify') {
      const list = filtered();
      current = list[(Math.floor(list.indexOf(current) / PAGE_SIZE) + Number(data.page)) * PAGE_SIZE];
      focus = '.ledger .pager button:not([disabled])';
    } else if (data.log != null && rows[Number(data.log)]) current = Number(data.log);
    else if (data.source && (data.source === 'all' || origins.has(data.source as Reading[4]))) {
      filter = data.source;
      current = filtered()[0];
    } else return;
    explicit = true;
    render();
    share(before !== view);
    if (before !== view) {
      one(root, '.sheet-tabs [aria-pressed=true]').focus({ preventScroll: true });
      one(root, '.strip').scrollIntoView({ block: 'nearest' });
    } else if (focus) root.querySelector<HTMLElement>(focus)?.focus({ preventScroll: true });
  });

  slider.addEventListener('input', () => cursorAt(Number(slider.value)));
  slider.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse') return;
    const r = slider.getBoundingClientRect();
    const index = Math.round((event.clientX - r.left) / r.width * (chart.times.length - 1));
    if (index !== cursor) cursorAt(index);
  });
  dayInput.addEventListener('change', () => {
    const day = parseDate(dayInput.value);
    const index = day == null ? -1 : rows.findLastIndex(row => utcDay(row[0]) === day);
    if (index < 0) {
      const notice = one(verify, '.noneday');
      notice.textContent = t('Aucun relevé à cette date.', 'No readings on this date.');
      notice.hidden = false;
      return;
    }
    verifyAt(index);
    explicit = true;
    drawVerify();
    share();
  });

  for (const control of all(root, '[data-controls],[data-third]')) control.hidden = false;
  window.addEventListener('hashchange', restore);
  mobile.addEventListener('change', () => { if (!explicit) restore(); });
  restore();
  root.dataset.ready = '';
}
for (const el of all(document, '[data-sheet]')) init(el);
