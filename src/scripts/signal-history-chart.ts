import {
  bounds, closing, dailySeries, datesBetween, DAY, graphData, indexReadings, isoDay,
  monthStart, parseDate, position, trailingStart, utcDay, type Reading,
} from '../lib/history-view.ts';

type View = 'charts' | 'calendar' | 'readings';
type Point = Reading | undefined;
const en = document.documentElement.lang === 'en';
const t = (fr: string, english: string) => en ? english : fr;
const locale = en ? 'en-GB' : 'fr-FR';
const dateFormat = (options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat(locale, { timeZone: 'UTC', ...options }).format;
const brief = dateFormat({ day: 'numeric', month: 'short' });
const long = dateFormat({ day: 'numeric', month: 'long', year: 'numeric' });
const month = dateFormat({ month: 'long', year: 'numeric' });
const clock = (ms: number) => new Date(ms).toISOString().slice(11, 16);
const amount = (n: number) => n.toLocaleString(locale) + ' ' + (n === 1 ? t('relevé', 'reading') : t('relevés', 'readings'));
const score = (p: Point) => p?.[1] == null ? '·' : p[1].toLocaleString(locale, { maximumFractionDigits: 8 });
const version = (p: Reading) => p[3] ? 'v' + p[3] : t('Version inconnue', 'Unversioned');
const missing = t('Aucun relevé', 'No readings');
const quality = (p: Reading) => ({
  ok: t('nominale', 'normal'), partial: t('réduite', 'partial'), delayed: t('différée', 'delayed'),
  fallback: t('repli', 'fallback'), unknown: t('inconnue', 'unknown'),
})[p[2]];
const origin = (p: Reading) => ({
  archive: t('Archive attestée', 'Attested archive'), log: t('Journal opérationnel', 'Operational log'),
  snapshot: t('Publication courante', 'Current release'),
})[p[4]];
const info = (p: Point) => p ? [long(p[0]), clock(p[0]) + ' UTC', score(p) + '/100', quality(p), version(p), origin(p)].join(' · ')
  : t('Relevé absent ou ambigu', 'Missing or ambiguous reading');

const one = <E extends HTMLElement = HTMLElement>(root: ParentNode, selector: string) => root.querySelector<E>(selector)!;
const all = (root: ParentNode, selector: string) => [...root.querySelectorAll<HTMLElement>(selector)];
const text = (root: ParentNode, selector: string, value: string) => { one(root, selector).textContent = value; };
function element<K extends keyof HTMLElementTagNameMap>(tag: K, value = '', css = '') {
  const node = document.createElement(tag);
  node.className = css;
  node.textContent = value;
  return node;
}

function plot(root: HTMLElement, points: Point[], times: number[], stepped: boolean, breaks: Set<number>, label: string) {
  const graph = one(root, '.graph');
  const { line, fill, dots, low, high } = graphData(points, times, stepped);
  const empty = low == null || high == null;
  graph.setAttribute('aria-label', label + ' · ' + (empty ? missing : low + ' / ' + high));
  const axis = one(graph, '.axisY');
  axis.replaceChildren();
  if (!empty) {
    axis.append(element('b', String(high)));
    if (high !== low) axis.append(element('b', String(low)));
  }
  text(graph, '.no-data', missing);
  one(graph, '.no-data').hidden = !empty;
  one(graph, '.plot').classList.toggle('dense', times.length > 65);
  graph.querySelector('[data-line]')!.setAttribute('d', line);
  graph.querySelector('[data-fill]')!.setAttribute('d', fill);
  const children = document.createDocumentFragment();
  for (const index of breaks) {
    const marker = element('span', '', 'break');
    marker.style.left = position(times[index], times[0], times[times.length - 1]) + '%';
    children.append(marker);
  }
  for (const { index, x, y } of dots) {
    const row = points[index]!;
    const dot = element('i', '', 'pt');
    dot.dataset.index = String(index);
    dot.style.left = x + '%';
    dot.style.top = y + '%';
    dot.classList.toggle('soft', row[2] !== 'ok');
    dot.classList.toggle('end', index === points.length - 1);
    dot.title = info(row);
    children.append(dot);
  }
  one(graph, '.points').replaceChildren(children);
}

function selectPoint(root: HTMLElement, index: number) {
  root.querySelector('.pt.on')?.classList.remove('on');
  root.querySelector('[data-index="' + index + '"]')?.classList.add('on');
}

function init(root: HTMLElement) {
  const mobile = matchMedia('(max-width: 720px)');
  const registry = document.querySelector<HTMLDetailsElement>('#series')!;
  const lanes = all(root, '.lane').map(node => {
    const points: Reading[] = JSON.parse(one(node, '[data-chart-data]').textContent ?? '[]');
    return { node, key: node.dataset.key!, name: one(node, '[data-name]').textContent!, points,
      archive: indexReadings(points), readings: [] as Point[] };
  });
  const starts = lanes.flatMap(l => l.points[0]?.[0] ?? []);
  const ends = lanes.flatMap(l => l.points.at(-1)?.[0] ?? []);
  if (!starts.length) { text(root, '[data-dates]', missing); return; }
  const first = utcDay(Math.min(...starts)), latest = Math.max(...ends), last = utcDay(latest);
  const slider = one<HTMLInputElement>(root, '.ruler input');
  const from = one<HTMLInputElement>(root, '[name=from]');
  const to = one<HTMLInputElement>(root, '[name=to]');
  const date = one<HTMLInputElement>(root, '.dates input');
  const issue = one(root, '[data-issue]');
  const panel = one(root, '.ledger');
  const stack = one(root, '.stack');
  const calendar = one(root, '.calendar');
  const previous = one<HTMLButtonElement>(root, '[data-shift="-1"]');
  const next = one<HTMLButtonElement>(root, '[data-shift="1"]');
  const selectedTab = () => mobile.matches ? 'calendar' : 'charts';
  let view: View = selectedTab();
  let selected = lanes.find(l => l.key === 'energie') ?? lanes[0];
  let at = last, start = first, end = last, period = '1m';
  let times: number[] = [];
  let logIndex = -1;
  let explicit = false;
  const hourly = () => period === '24h';
  const batch = (day: number) => selected.archive.get(day) ?? [];
  const controls = all(root, '[data-period]');

  function setPeriod(value: string) {
    period = value;
    if (period !== 'custom') {
      end = last;
      const begin = period === '7d' ? end - 6 * DAY : period === '24h' ? end - DAY
        : trailingStart(end, period === '3m' ? 3 : 1);
      start = Math.max(first, begin);
    }
    at = Math.max(start, Math.min(end, at));
  }

  function rangeText() {
    return hourly() ? brief(latest - DAY) + ' → ' + brief(latest) + ' · ' + clock(latest) + ' UTC'
      : brief(start) + ' → ' + long(end);
  }

  function setCursor(index: number) {
    if (!Number.isInteger(index) || index < 0 || index >= times.length) return;
    const time = times[index];
    at = utcDay(time);
    const label = hourly() ? clock(time) : brief(time);
    slider.value = String(index);
    slider.setAttribute('aria-valuetext', hourly() ? long(time) + ' ' + label + ' UTC' : long(time));
    stack.style.setProperty('--cursor', position(time, times[0], times[times.length - 1]) + '%');
    const tag = one(root, '[data-tag]');
    tag.textContent = label;
    const rect = tag.getBoundingClientRect();
    for (const tick of all(root, '.ticks small')) {
      const box = tick.getBoundingClientRect();
      tick.style.visibility = box.left < rect.right + 6 && box.right > rect.left - 6 ? 'hidden' : '';
    }
    const spoken = [];
    for (const lane of lanes) {
      const row = lane.readings[index];
      const picked = one(lane.node, '.picked');
      picked.textContent = score(row);
      picked.title = info(row);
      spoken.push(lane.name + ' ' + score(row));
      one(lane.node, '.compare').setAttribute('aria-label', lane.name + ' · ' + picked.title);
      selectPoint(lane.node, index);
    }
    slider.setAttribute('aria-valuetext', slider.getAttribute('aria-valuetext') + ' · ' + spoken.join(', '));
  }

  function renderCharts() {
    const custom = period === 'custom';
    one(root, '.custom').hidden = !custom;
    text(root, '.custom [role=status]', '');
    from.min = isoDay(first); from.max = isoDay(end); from.value = isoDay(start);
    to.min = isoDay(start); to.max = isoDay(last); to.value = isoDay(end);
    for (const b of controls) b.setAttribute('aria-pressed', String(b.dataset.period === period));
    const short = hourly();
    // In the 24 h view the cursor visits actual publication times, including
    // intraday changes. Never interpolate a missing value in another series.
    times = short ? [...new Set(lanes.flatMap(l => l.points.filter(p => p[0] >= latest - DAY).map(p => p[0])))].sort((a,b) => a - b)
      : datesBetween(start, end);
    slider.max = String(times.length - 1);
    const ticks = one(root, '.ticks');
    ticks.replaceChildren();
    const length = Math.min(times.length, mobile.matches ? 3 : 6);
    for (let j = 0; j < length; j++) {
      const frac = length === 1 ? 0 : j / (length - 1);
      const time = times[0] + frac * (times[times.length - 1] - times[0]);
      const tick = element('small', short ? clock(time) : brief(times[Math.round(frac * (times.length - 1))]));
      tick.style.left = (short ? frac * 100 : position(Math.round(frac * (times.length - 1)), 0, times.length - 1)) + '%';
      ticks.append(tick);
    }
    text(root, '[data-end]', short ? clock(latest) : brief(end));
    text(root, '[data-legend]', (short
      ? t('Publications des dernières 24 heures en UTC.', 'Releases over the past 24 hours in UTC.')
      : t('Dernier relevé de chaque jour UTC.', 'Last reading of each UTC day.')) +
      t(' Chaque courbe va de son minimum à son maximum. Un point médian (·) indique une valeur absente ou ambiguë.',
        ' Each chart uses its own minimum and maximum. A dot (·) marks a missing or ambiguous value.'));
    for (const lane of lanes) {
      let { readings, breaks } = dailySeries(lane.archive, short ? [] : times);
      if (short) {
        const byTime = new Map<number, Reading[]>();
        for (const p of lane.points) {
          if (p[0] < latest - DAY) continue;
          const group = byTime.get(p[0]) ?? [];
          group.push(p);
          byTime.set(p[0], group);
        }
        readings = times.map(time => closing(byTime.get(time) ?? []));
        readings.forEach((p,i) => {
          if (p && i && readings[i-1] && p[3] !== readings[i-1]?.[3]) breaks.add(i);
        });
      }
      lane.readings = readings;
      text(lane.node, '.compare>span', score(readings.at(-1)));
      plot(lane.node, readings, times, short, breaks, lane.name + ' · ' + rangeText());
    }
    const initial = times.findIndex(time => utcDay(time) === at);
    setCursor(short || initial < 0 ? times.length - 1 : initial);
  }

  function seek(event: PointerEvent) {
    if (!(event.target instanceof Element) || view !== 'charts') return;
    const graph = event.target.closest('.lane .plot');
    if (!graph) return;
    const box = graph.getBoundingClientRect();
    const time = times[0] + (event.clientX - box.left) / box.width * (times[times.length - 1] - times[0]);
    const index = nearest(times, time);
    if (index !== Number(slider.value)) {
      setCursor(index);
      remember(false, false);
    }
  }

  function nearest(values: number[], target: number) {
    return values.reduce((best, x, i) => Math.abs(x - target) < Math.abs(values[best] - target) ? i : best, 0);
  }

  function renderMonth() {
    const days = one(calendar, '.days');
    const beginning = monthStart(at);
    const dates = datesBetween(beginning, monthStart(at, 1) - DAY);
    const rows = dates.map(d => closing(batch(d)));
    const { low, high } = bounds(rows);
    const lo = low?.[1], hi = high?.[1];
    const valid = lo != null && hi != null;
    const blanks = (new Date(beginning).getUTCDay() + 6) % 7;
    const grid = document.createDocumentFragment();
    for (let n = 0; n < blanks; n++) grid.append(element('div'));
    dates.forEach((day, i) => {
      const p = rows[i];
      const button = element('button');
      button.type = 'button';
      button.dataset.day = isoDay(day);
      button.disabled = !batch(day).length;
      button.setAttribute('aria-pressed', String(day === at));
      button.setAttribute('aria-label', long(day) + ' · ' + score(p) + ' / 100 · ' + (p ? quality(p) : info(p)));
      button.title = info(p);
      if (valid && p?.[1] != null) {
        const rank = Math.round(position(p[1], lo, hi) / 10);
        button.dataset.rank = String(rank);
        button.style.setProperty('--pct', (8 + 7.4 * rank) + '%');
      } else button.className = 'no-score';
      button.append(element('span', String(i+1)), element('b', score(p)));
      if (p && p[2] !== 'ok') button.append(element('i', '', 'ring'));
      grid.append(button);
    });
    days.replaceChildren(grid);
    one(calendar, '.heatkey').hidden = !valid;
    text(calendar, '[data-min]', score(low));
    text(calendar, '[data-max]', score(high));
    for (const [kind,row] of [['low', low], ['high', high]] as const) {
      const b = one<HTMLButtonElement>(root, '[data-extreme=' + kind + ']');
      b.disabled = !row;
      b.dataset.day = row ? isoDay(row[0]) : '';
      text(b, 'b', score(row));
      text(b, 'small', row ? brief(row[0]) : '');
    }
    renderDay();
  }

  function renderDay() {
    for (const cell of all(calendar, '[data-day]')) cell.setAttribute('aria-pressed', String(cell.dataset.day === isoDay(at)));
    const rows = batch(at);
    const p = closing(rows);
    text(root, '.focusname h2', selected.name);
    text(root, '.focusname p', long(at));
    text(root, '.focusname [data-score]', score(p));
    text(root, '.today span', (p ? clock(p[0]) + ' UTC · ' : '') + (rows.length ? amount(rows.length) : missing));
    text(root, '.quality', p ? t('Couverture', 'Coverage') + ' · ' + quality(p) + ' · ' + version(p)
      : rows.length ? t('Plusieurs scores à la même heure', 'Conflicting scores at the same time') : '');
    one<HTMLButtonElement>(root, '.primary').disabled = !rows.length;
  }


  function renderLog() {
    const rows = batch(at);
    const files = all(panel, '[data-files]');
    for (const nav of files) nav.hidden = nav.dataset.files !== selected.key;
    text(panel, '[data-short]', selected.name);
    text(panel, 'h2', files.find(nav => !nav.hidden)!.dataset.label!);
    text(panel, '[data-count]', amount(rows.length));
    for (const group of all(panel, '.fact,.timeline,.logs')) group.hidden = !rows.length;
    one(panel, '[data-empty]').hidden = !!rows.length;
    if (!rows.length) return;
    if (logIndex < 0 || logIndex >= rows.length) logIndex = rows.length - 1;
    const active = rows[logIndex];
    text(panel, '[data-score]', score(active));
    const time = one<HTMLTimeElement>(panel, '.fact time');
    time.dateTime = new Date(active[0]).toISOString();
    time.textContent = clock(active[0]) + ' UTC';
    text(panel, '[data-status]', t('Couverture ', 'Coverage · ') + quality(active));
    one(panel, '.fact').title = info(active);
    const changes = new Set<number>();
    rows.forEach((p, i) => { if (i && rows[i - 1][3] !== p[3]) changes.add(i); });
    one(panel, '[data-revisions]').hidden = !changes.size;
    plot(panel, rows, rows.map(p => p[0]), true, changes, selected.name + ' · ' + long(at));
    selectPoint(panel, logIndex);
    const axis = one(panel, '.times');
    axis.replaceChildren();
    const startTime = rows[0][0], span = rows[rows.length - 1][0] - startTime;
    for (let j = 0; j <= (span ? 4 : 0); j++) axis.append(element('span', clock(startTime + j * span / 4)));
    const buttons = all(panel, '[data-log]');
    const page = Math.floor((rows.length - 1 - logIndex) / buttons.length);
    const pages = Math.ceil(rows.length / buttons.length);
    const offset = page * buttons.length;
    text(panel, '.stepper span', (offset + 1) + '–' + Math.min(rows.length, offset + buttons.length) + ' / ' + rows.length);
    one<HTMLButtonElement>(panel, '[data-step="-1"]').disabled = !page;
    one<HTMLButtonElement>(panel, '[data-step="1"]').disabled = page + 1 === pages;
    buttons.forEach((button,j) => {
      const i = rows.length - 1 - offset - j;
      button.hidden = i < 0;
      if (i < 0) return;
      const row = rows[i];
      button.dataset.log = String(i);
      button.setAttribute('aria-pressed', String(i === logIndex));
      button.title = info(row);
      const stamp = one<HTMLTimeElement>(button, 'time');
      stamp.dateTime = new Date(row[0]).toISOString();
      stamp.textContent = clock(row[0]);
      text(button, 'span:first-child small', stamp.dateTime.slice(16, 19));
      text(button, 'b>span', score(row));
      text(button, '[data-origin]', origin(row));
      text(button, '[data-version]', version(row));
      button.querySelectorAll('span > svg').forEach((icon,n) => icon.toggleAttribute('hidden', (n === 0) !== (row[4] === 'archive')));
    });
  }

  function render() {
    const charts = view === 'charts', monthly = view === 'calendar';
    root.dataset.mode = view;
    for (const b of all(root, '[data-tab]')) b.setAttribute('aria-pressed', String(b.dataset.tab === view));
    for (const group of all(root, '[data-view]')) group.hidden = group.dataset.view !== view;
    one(root, '.windows').hidden = !charts;
    one(root, '.dates').hidden = charts;
    const inspect = one(root, '.inspect');
    inspect.hidden = charts;
    const label = monthly ? month(at) : long(at);
    const title = label[0].toLocaleUpperCase(locale) + label.slice(1);
    text(root, '[data-dates]', charts ? rangeText() : title);
    if (charts) {
      at = Math.max(start, Math.min(end, at));
      renderCharts();
      return;
    }
    text(root, '.dates label span', title);
    date.type = monthly ? 'month' : 'date';
    const value = (d: number) => isoDay(d).slice(0, monthly ? 7 : 10);
    date.min = value(first); date.max = value(last); date.value = value(at);
    previous.disabled = date.value === date.min;
    next.disabled = date.value === date.max;
    inspect.classList.toggle('detail', !monthly);
    one(root, '.picker').classList.toggle('vertical', !monthly);
    for (const b of all(root, '[data-pick]')) b.setAttribute('aria-pressed', String(b.dataset.pick === selected.key));
    const surface = monthly ? one(root, '.monthview') : panel;
    surface.dataset.accent = inspect.dataset.accent = selected.node.dataset.accent!;
    one(surface, '[data-art]').replaceChildren(one(selected.node, '.engraving').cloneNode(true));
    if (monthly) renderMonth();
    else renderLog();
  }

  function remember(push = false, update = true) {
    const hash = '#' + (view === 'charts'
      ? [view, period, isoDay(at), ...(period === 'custom' ? [isoDay(start), isoDay(end)] : [])]
      : [view, selected.key, isoDay(at)]).join('/');
    one<HTMLAnchorElement>(root, '.other').hash = hash;
    if (update && explicit && location.hash !== hash) {
      if (push) history.pushState(null, '', hash);
      else history.replaceState(null, '', hash);
    }
  }

  const allowed = (d: number | null): d is number => d !== null && d >= first && d <= last;
  function restore() {
    view = selectedTab();
    selected = lanes.find(l => l.key === 'energie') ?? lanes[0];
    logIndex = -1;
    explicit = false;
    setPeriod('1m');
    at = view === 'charts' ? Math.max(start, end - 7 * DAY) : last;
    const parts = location.hash.slice(1, 96).split('/');
    const [mode, key, day, a, b] = parts;
    const d = parseDate(day);
    if (allowed(d) && location.hash.length <= 96) {
      const lane = lanes.find(l => l.key === key);
      if ((mode === 'calendar' || mode === 'readings') && lane && parts.length === 3) {
        view = mode; selected = lane; at = d; explicit = true;
      } else if (mode === 'charts' && controls.some(c => c.dataset.period === key)) {
        const lo = parseDate(a), hi = parseDate(b);
        if (key === 'custom' && parts.length === 5 && allowed(lo) && allowed(hi) &&
          lo <= d && d <= hi && datesBetween(lo, hi).length) {
          start = lo; end = hi; period = key; view = mode; at = d; explicit = true;
        } else if (key !== 'custom' && parts.length === 3) {
          view = mode; at = d; setPeriod(key); explicit = true;
        }
      }
    }
    registry.open = location.hash === '#series';
    render();
    remember();
  }

  function changeMonth(beginning: number) {
    const max = Math.min(monthStart(beginning, 1) - DAY, last);
    at = max;
    for (let d = max; d >= Math.max(beginning, first); d -= DAY) {
      if (batch(d).length) { at = d; break; }
    }
  }

  root.addEventListener('click', event => {
    if (!(event.target instanceof Element)) return;
    const button = event.target.closest('button');
    if (!button || button.disabled) return;
    const data = button.dataset;
    const before = view;
    const target = data.tab ?? data.open ?? (data.inspect ? 'calendar' : null);
    logIndex = -1;
    if (data.pick || data.inspect) selected = lanes.find(l => l.key === (data.pick ?? data.inspect)) ?? selected;
    if (target === 'charts' || target === 'calendar' || target === 'readings') view = target;
    // Keep an older day selected when returning from the calendar or ledger.
    if (before !== 'charts' && view === 'charts' && (at < start || at > end || hourly())) {
      start = Math.max(first, monthStart(at));
      end = Math.min(last, monthStart(at, 1) - DAY);
      period = 'custom';
    }
    if (data.period) setPeriod(data.period);
    if (data.shift) {
      const direction = Number(data.shift);
      if (view === 'calendar') changeMonth(monthStart(at, direction));
      else at = Math.max(first, Math.min(last, at + direction * DAY));
    }
    explicit = true;
    if (data.day) {
      const day = parseDate(data.day);
      if (!allowed(day)) return;
      at = day;
      date.value = isoDay(at).slice(0, 7);
      renderDay();
    } else if (data.log || data.step) {
      if (data.log) logIndex = Number(data.log);
      else {
        const active = Number(one(panel, '[data-log][aria-pressed=true]').dataset.log);
        const size = all(panel, '[data-log]').length;
        const count = batch(at).length;
        logIndex = count - 1 - (Math.floor((count - 1 - active) / size) + Number(data.step)) * size;
      }
      renderLog();
    } else render();
    if (before !== view && (data.open || data.inspect)) {
      one(root, '[data-tab="' + view + '"]').focus({ preventScroll: true });
      one(root, '.strip').scrollIntoView({ block: 'nearest' });
    }
    remember(before !== view);
  });

  date.addEventListener('change', () => {
    const monthly = view === 'calendar';
    const d = parseDate(date.value, monthly);
    if (monthly && d !== null && monthStart(first) <= d && d <= last) changeMonth(d);
    else if (!monthly && allowed(d)) at = d;
    logIndex = -1;
    explicit = true;
    render();
    remember();
  });

  function customDates() {
    const a = parseDate(from.value), b = parseDate(to.value);
    if (!allowed(a) || !allowed(b) || !datesBetween(a, b).length) {
      from.value = isoDay(start);
      to.value = isoDay(end);
      text(root, '.custom [role=status]', t('Choisissez de 1 à 366 jours dans les archives.',
        'Choose 1 to 366 days within the archive.'));
      return;
    }
    start = a; end = b;
    explicit = true;
    render();
    remember();
  }
  from.addEventListener('change', customDates);
  to.addEventListener('change', customDates);
  slider.addEventListener('input', () => { explicit = true; setCursor(Number(slider.value)); remember(); });
  stack.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') seek(e); });
  stack.addEventListener('pointerdown', seek);
  one(panel, '.plot').addEventListener('click', e => {
    const times = batch(at).map(row => row[0]);
    if (!times.length) return;
    const box = one(panel, '.plot').getBoundingClientRect();
    logIndex = nearest(times, times[0] + (e.clientX - box.left) / box.width * (times[times.length - 1] - times[0]));
    renderLog();
  });
  window.addEventListener('hashchange', restore);
  mobile.addEventListener('change', () => {
    if (!explicit) restore();
    else if (view === 'charts') renderCharts();
  });
  try {
    one(root, '[data-ui]').hidden = false;
    restore();
    root.dataset.ready = '';
  } catch {
    one(root, '[data-ui]').hidden = true;
    registry.open = true;
    issue.hidden = false;
    issue.textContent = t('Graphiques indisponibles. Consultez les séries ci-dessous.',
      'Charts unavailable. Browse the series below.');
  }
}
document.querySelectorAll<HTMLElement>('[data-history]').forEach(init);
