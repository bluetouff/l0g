import { followAtlasProofLink } from '../lib/atlas-proof-navigation.ts';
import { atlasUi } from '../config/atlas-ui.ts';
import {
  assertAtlasDataset,
  atlasAt,
  atlasSelection,
  atlasSourceUrl,
  formatAtlasDate,
  type AtlasDataset,
  type AtlasVisibleRelation,
} from '../lib/engagement-atlas.ts';
import { atlasModes, type Mode } from './atlas-modes';

function element<K extends keyof HTMLElementTagNameMap>(tag: K, text = '', className = '') {
  const e = document.createElement(tag);
  e.textContent = text;
  e.className = className;
  return e;
}
const normalize = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
function initAtlas(root: HTMLElement) {
  const get = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s)!;
  const all = <T extends Element = HTMLElement>(s: string) => [...root.querySelectorAll<T>(s)];
  let d: AtlasDataset;
  try {
    const parsed: unknown = JSON.parse(get('[data-atlas-data]').textContent ?? '');
    assertAtlasDataset(parsed);
    d = parsed;
  } catch {
    return;
  }
  const language = root.dataset.atlasLanguage === 'en' ? 'en' : 'fr',
    en = language === 'en',
    ui = atlasUi[language];
  const t = (fr: string, english: string) => (en ? english : fr);
  const format = (iso: string) => formatAtlasDate(iso, language);
  const latest = d.milestones.at(-1)!.date,
    first = root.dataset.atlasInitialRelation;
  const query = get<HTMLInputElement>('[data-search]'),
    actor = get<HTMLSelectElement>('[data-actor]');
  const list = get('[data-atlas-relation-list]'),
    proof = get('[data-atlas-proof]'),
    title = get('[data-title]');
  const narrow = () => matchMedia('(max-width: 1040px)').matches;
  const scenarioIds = ['openai-sb-lease', 'nvidia-sb-guarantee', 'openai-nvidia-indemnity'];
  const cards = all('[data-synopsis]');
  const dates = all<HTMLButtonElement>('[data-atlas-date]');
  const put = (key: string, value: string) => {
    get(key).textContent = value;
  };
  let state = atlasSelection(d, '', first);
  let mode: Mode = 'circuit';
  let snapshot = atlasAt(d, state.date);
  const node = (id: string) => d.nodes.find((n) => n.id === id)!;
  const label = (id: string) => (id === 'aip' && state.date < '2025-03-19' ? 'GAIIP' : node(id).label);
  const pair = (r: AtlasVisibleRelation) => label(r.from) + ' → ' + label(r.to);
  const show = atlasModes(root, (next) => {
    mode = next;
    render();
  });
  function clear() {
    query.value = '';
    actor.value = '';
  }
  function locationFor() {
    const p = new URLSearchParams({ date: state.date, relation: state.relation });
    if (state.scenario) p.set('scenario', 'default');
    if (mode !== 'register') p.set('mode', mode);
    return '#' + p;
  }
  function link(r: AtlasVisibleRelation, text: string, css = 'source') {
    const a = element('a', text, css);
    a.href = '#preuve-' + r.id;
    a.dataset.atlasRelation = r.id;
    return a;
  }
  function renderList() {
    const tokens = normalize(query.value.slice(0, 80)).trim().split(/\s+/);
    const filtered = snapshot.relations
      .filter((r) => {
        if (actor.value && r.from !== actor.value && r.to !== actor.value) return false;
        const index = normalize([pair(r), r.observation.label, r.observation.claim].join(' '));
        return tokens.every((token) => index.includes(token));
      })
      .sort((a, b) => b.observation.publishedOn.localeCompare(a.observation.publishedOn));
    list.replaceChildren();
    for (const r of filtered) {
      const row = link(r, '', 'record');
      if (r.id === state.relation) row.setAttribute('aria-current', 'true');
      const info = element('div');
      info.append(element('b', pair(r)), element('p', r.observation.label));
      const date = element('time', format(r.observation.publishedOn));
      date.dateTime = r.observation.publishedOn;
      row.append(info, date);
      list.append(row);
    }
    put('[data-count]', String(filtered.length));
    get('[data-empty]').hidden = !!filtered.length;
    proof.hidden = !filtered.length;
    get('[data-atlas-reset]').hidden = !query.value && !actor.value;
    return filtered;
  }
  function record(r: AtlasVisibleRelation) {
    const o = r.observation;
    put('[data-proof-title]', pair(r));
    put('[data-proof-label]', o.label);
    put('[data-proof-kind]', ui.kinds[o.kind]);
    put(
      '[data-proof-date]',
      ui.published + ' ' + format(o.publishedOn) + ' · ' + ui.reviewed + ' ' + format(o.recordedOn),
    );
    for (const key of ['claim', 'watch', 'limit'] as const) put('[data-proof-' + key + ']', o[key]);
    put('[data-proof-amount]', o.amount?.label ?? '');
    get('[data-proof-amount]').hidden = !o.amount;
    const versions = get('[data-versions]');
    versions.replaceChildren();
    const history = d.relations
      .find((item) => item.id === r.id)!
      .observations.filter((v) => v.review === 'reviewed');
    if (history.length > 1)
      for (const v of history) {
        const button = element('button', format(v.publishedOn), 'revision');
        button.type = 'button';
        button.dataset.version = v.publishedOn;
        button.setAttribute('aria-pressed', String(v.publishedOn === o.publishedOn));
        versions.append(button);
      }
    const sources = get('[data-proof-sources]');
    sources.replaceChildren();
    for (const id of o.sources) {
      const s = snapshot.sources.find((item) => item.id === id)!;
      const a = element('a', s.title + ' ↗');
      a.href = atlasSourceUrl(s.url);
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      if (id === o.sources[0]) get<HTMLAnchorElement>('[data-original]').href = a.href;
      const li = element('li');
      li.append(a, element('p', s.locator));
      sources.append(li);
    }
    const reading = get('[data-atlas-reading]');
    reading.hidden = !r.reading;
    const a = reading.querySelector('a')!;
    a.removeAttribute('href');
    if (r.reading) {
      a.href = r.reading.href;
      a.textContent = r.reading.label + ' →';
    }
    const scenario = root.querySelector<HTMLElement>('[data-atlas-scenario]');
    if (scenario) {
      scenario.hidden =
        !scenarioIds.includes(r.id) || !snapshot.relations.some((item) => item.id === 'nvidia-sb-guarantee');
      get('[data-scenario-toggle]').setAttribute('aria-pressed', String(state.scenario));
      put('[data-scenario-toggle]', state.scenario ? ui.scenarioClose : ui.scenarioOpen);
      get('[data-scenario-text]').hidden = !state.scenario;
      get('[data-scenario-links]').replaceChildren(
        ...snapshot.relations
          .filter((item) => scenarioIds.includes(item.id))
          .map((item) => link(item, pair(item))),
      );
    }
    put('[data-copy-status]', '');
    put(
      '[data-switch]',
      mode === 'circuit' ? t('Voir le registre', 'Open register') : t('Voir le circuit', 'View circuit'),
    );
  }
  function neighbors(r: AtlasVisibleRelation) {
    const grid = get('.pair');
    grid.replaceChildren();
    for (const id of [r.from, r.to]) {
      const column = element('div', '', 'neighbor'),
        head = element('div', '', 'entity'),
        text = element('div');
      text.append(element('h2', label(id)), element('p', node(id).role));
      head.append(element('span', id === r.from ? 'A' : 'B', 'code'), text);
      const branch = element('div', '', 'branch');
      const links = snapshot.relations.filter((x) => x.id !== r.id && (x.from === id || x.to === id));
      branch.append(element('p', t('Autres liens', 'Other links') + ' · ' + links.length, 'kicker'));
      for (const x of links) {
        const a = link(x, '', 'hop'),
          info = element('div');
        info.append(
          element('b', x.from === id ? t('Vers ', 'To ') + label(x.to) : t('Depuis ', 'From ') + label(x.from)),
          element('p', x.observation.label),
        );
        a.append(info, element('span', '→'));
        branch.append(a);
      }
      column.append(head, branch);
      grid.append(column);
      if (id === r.from) grid.append(element('span', '→', 'axis'));
    }
  }
  function timeline(r: AtlasVisibleRelation) {
    const index = d.milestones.findIndex((m) => m.date === state.date);
    dates.forEach((button, i) => {
      button.setAttribute('aria-pressed', String(i === index));
      for (const size of [1, 2, 3, 5]) {
        const start = Math.min(Math.max(index - Math.floor(size / 2), 0), dates.length - size);
        button.classList.toggle('show' + size, i >= start && i < start + size);
      }
    });
    get<HTMLButtonElement>('[data-shift="-1"]').disabled = index === 0;
    get<HTMLButtonElement>('[data-shift="1"]').disabled = index === dates.length - 1;
    put('[data-position]', index + 1 + ' / ' + dates.length + ' · ' + format(state.date));
    put('[data-headline]', snapshot.milestone!.label);
    put('[data-atlas-change]', snapshot.milestone!.change);
    const changed = snapshot.relations.filter((item) => item.changed);
    const updates = get('[data-updates]');
    updates.replaceChildren();
    for (const item of changed.length ? changed : [r]) {
      const row = element('div'),
        detail = link(item, pair(item) + ' · ' + item.observation.label);
      const source = snapshot.sources.find((s) => s.id === item.observation.sources[0])!;
      const a = element('a', 'Source ↗');
      a.href = atlasSourceUrl(source.url);
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      row.append(detail, a);
      updates.append(row);
    }
  }
  function render(write = true) {
    snapshot = atlasAt(d, state.date);
    const selected = snapshot.relations.find((item) => item.id === state.relation) ?? snapshot.relations.at(-1)!;
    state.relation = selected.id;
    const featured =
      mode === 'circuit' && state.date === latest && cards.some((c) => c.dataset.synopsis === selected.id);
    show(mode);
    proof.hidden = false;
    get('[data-featured]').hidden = !featured;
    get('[data-feature-links]').hidden = !featured;
    get('[data-book]').hidden = featured || mode === 'timeline';
    title.textContent =
      mode === 'circuit' ? (featured ? title.dataset.question! : title.dataset.pair!) : title.dataset[mode]!;
    get('[data-period]').hidden = state.date === latest || mode === 'timeline';
    put('[data-asof]', t('Documents publiés au ', 'Documents published by ') + format(state.date));
    put('[data-all]', ui.allRelations + ' (' + snapshot.relations.length + ') →');
    for (const row of all('[data-record-date]')) row.hidden = row.dataset.recordDate! > state.date;
    for (const row of all('[data-record-relation]'))
      row.hidden = !snapshot.relations.some((r) => r.id === row.dataset.recordRelation);
    for (const card of cards) card.hidden = card.dataset.synopsis !== selected.id;
    for (const item of all('[data-step]'))
      if (item.tagName === 'A') item.setAttribute('aria-current', String(item.dataset.step === selected.id));
    for (const path of all<SVGElement>('[data-wire]'))
      path.classList.toggle('hot', path.dataset.wire === selected.id);
    if (mode === 'timeline') timeline(selected);
    if (mode === 'register') {
      const filter = actor.value;
      actor.replaceChildren(actor.options[0]);
      const priority = actor.dataset.priority?.split(' ') ?? [];
      const groups = [t('Acteurs principaux', 'Key actors'), t('Autres acteurs', 'Other actors')].map((name) => {
        const group = element('optgroup');
        group.label = name;
        return group;
      });
      for (const n of snapshot.nodes.slice().sort((a, b) => label(a.id).localeCompare(label(b.id), language))) {
        groups[priority.includes(n.id) ? 0 : 1].append(new Option(label(n.id), n.id));
      }
      for (const group of groups) if (group.childElementCount) actor.append(group);
      if (snapshot.nodes.some((n) => n.id === filter)) actor.value = filter;
      renderList();
      const row = list.querySelector<HTMLElement>('[aria-current=true]');
      if (
        row &&
        (row.offsetTop < list.scrollTop || row.offsetTop + row.offsetHeight > list.scrollTop + list.clientHeight)
      )
        list.scrollTop = row.offsetTop;
    } else if (!featured && mode === 'circuit') neighbors(selected);
    record(selected);
    proof.scrollTop = 0;
    if (write)
      try {
        history.replaceState(null, '', locationFor());
      } catch {}
  }
  function restore() {
    const hash = location.hash.slice(0, 1200),
      params = new URLSearchParams(hash.slice(1));
    const native = hash.startsWith('#preuve-') ? d.relations.find((r) => '#preuve-' + r.id === hash) : null;
    state = atlasSelection(d, native ? '#relation=' + native.id : hash, first);
    const value = params.get('mode');
    mode =
      value === 'timeline' || value === 'circuit'
        ? value
        : native ||
            params.has('relation') ||
            params.has('date') ||
            hash === '#atlas-relations' ||
            hash === '#atlas-inspector-title'
          ? 'register'
          : 'circuit';
    clear();
    render(false);
    if (native || hash === '#atlas-inspector-title') proof.scrollIntoView({ block: 'nearest' });
  }
  function filter() {
    const visible = renderList();
    list.scrollTop = 0;
    if (visible.length && !visible.some((r) => r.id === state.relation)) {
      state.relation = visible[0].id;
      state.scenario = false;
      render();
    }
  }
  query.addEventListener('input', filter);
  actor.addEventListener('change', filter);
  root.addEventListener('click', async (event) => {
    if (
      !(event.target instanceof Element) ||
      event.button !== 0 ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    const target = event.target.closest<HTMLElement>('button,a');
    if (!target || !root.contains(target)) return;
    const { step, detail, atlasRelation, atlasEntry, atlasDate, shift, version } = target.dataset;
    if (step || detail || atlasRelation || atlasEntry) {
      event.preventDefault();
      const id = step || detail || atlasRelation || atlasEntry!;
      const oldMode = mode;
      if (step || target.closest('.pair')) mode = 'circuit';
      else mode = 'register';
      if (mode !== oldMode || atlasEntry || detail || !target.closest('.results')) clear();
      const params = new URLSearchParams({
        relation: id,
        date: target.dataset.entryDate ?? state.date,
        scenario: target.dataset.entryScenario ?? '',
      });
      state = atlasSelection(d, '#' + params, first);
      render();
      const to =
        mode === 'register'
          ? get('[data-proof-title]')
          : (cards.find((el) => !el.hidden) ?? get('[data-proof-title]'));
      if (narrow() || event.detail === 0 || target.closest('.directions') || mode !== oldMode || atlasEntry) {
        to.focus({ preventScroll: true });
        to.scrollIntoView({ block: narrow() ? 'start' : 'nearest' });
      }
      if (atlasEntry && !narrow()) root.scrollIntoView({ block: 'start' });
    } else if (shift || atlasDate || version) {
      const index = dates.findIndex((b) => b.dataset.atlasDate === state.date);
      const date = version || atlasDate || dates[index + Number(shift)]?.dataset.atlasDate;
      if (!date) return;
      clear();
      state.date = date;
      state.scenario = false;
      if (!version) state.relation = atlasAt(d, date).relations.find((r) => r.changed)?.id ?? '';
      render();
      if (version) get('[data-versions] [aria-pressed=true]').focus({ preventScroll: true });
    } else if (target.hasAttribute('data-atlas-proof-link')) {
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      followAtlasProofLink(event, proof, get('[data-proof-title]'), reduced);
    } else if (target.hasAttribute('data-expand')) {
      const wide = get('[data-featured]').classList.toggle('wide');
      target.setAttribute('aria-pressed', String(wide));
      target.textContent = wide ? t('Réduire ↙', 'Reduce ↙') : t('Agrandir ⤢', 'Enlarge ⤢');
    } else if (
      target.hasAttribute('data-switch') ||
      target.hasAttribute('data-all') ||
      target.hasAttribute('data-changed')
    ) {
      mode = target.hasAttribute('data-switch') && mode === 'register' ? 'circuit' : 'register';
      clear();
      render();
      root.scrollIntoView({ block: 'start' });
      get('[data-modes] [aria-pressed=true]').focus({ preventScroll: true });
    } else if (target.hasAttribute('data-home') || target.hasAttribute('data-latest')) {
      state = atlasSelection(d, '', target.hasAttribute('data-home') ? first : state.relation);
      clear();
      render();
    } else if (target.hasAttribute('data-atlas-reset')) {
      clear();
      filter();
      query.focus();
    } else if (target.hasAttribute('data-scenario-toggle')) {
      state.scenario = !state.scenario;
      render();
    } else if (target.hasAttribute('data-atlas-copy')) {
      try {
        await navigator.clipboard.writeText(location.href.split('#')[0] + locationFor());
        put('[data-copy-status]', ui.copied);
      } catch {
        put('[data-copy-status]', ui.copyFallback + ' ' + location.href.split('#')[0] + locationFor());
      }
    }
  });
  window.addEventListener('hashchange', restore);
  restore();
  for (const item of all('[data-atlas-controls],[data-expand]')) item.hidden = false;
}
document.querySelectorAll<HTMLElement>('[data-engagement-atlas]').forEach(initAtlas);
