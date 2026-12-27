// Progressive enhancement of a complete, static document. Only existing records can be selected.
function enhance(root: HTMLElement) {
  const regions = [...root.querySelectorAll<HTMLElement>('[data-region]')];
  const panels = [...root.querySelectorAll<HTMLElement>('[data-panel]')];
  const links = [...root.querySelectorAll<HTMLAnchorElement>('[data-open]')];
  const query = root.querySelector<HTMLInputElement>('#ba-query')!;
  const matches = root.querySelector<HTMLElement>('#ba-matches')!;
  const count = matches.querySelector<HTMLElement>('[data-count]')!;
  const results = [...matches.querySelectorAll<HTMLElement>('[data-terms]')];
  const views = [...root.querySelectorAll<HTMLButtonElement>('[data-view]')];
  const normalize = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[-.,’']/g, ' ');
  const byId = new Map(panels.map(p => [p.id, p]));
  const fallback = panels[0];
  const narrow = () => window.matchMedia('(max-width: 930px)').matches;

  function select(key: string) {
    const active = byId.get(key) ?? fallback;
    const region = active.closest<HTMLElement>('[data-region]')!;
    for (const s of regions) s.hidden = s !== region;
    for (const p of panels) p.hidden = p !== active;
    for (const link of links) {
      const current = link.dataset.case ? link.dataset.case === region.dataset.region : link.dataset.open === active.id;
      if (current) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }
    for (const row of root.querySelectorAll<HTMLElement>('[data-parent]')) {
      row.toggleAttribute('data-selected', !!row.querySelector('[data-order][aria-current]'));
    }
    matches.hidden = true;
    return active;
  }

  for (const link of links) link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
    const key = link.dataset.open!;
    if (key !== 'jwcc' && !byId.has(key)) return;
    event.preventDefault();
    if (location.hash !== '#' + key) history.pushState(null, '', '#' + key);
    const fromSearch = matches.contains(link);
    if (fromSearch) query.value = '';
    const panel = select(key);
    if (!link.dataset.case && (narrow() || fromSearch || event.detail === 0 || link.closest('[data-panel]'))) {
      panel.focus({preventScroll:true});
      panel.scrollIntoView({block: narrow() ? 'start' : 'nearest'});
    } else if (link.dataset.case) {
      root.querySelector('.ba-directory')?.scrollIntoView({block:'nearest'});
    }
  });
  const restore = () => {
    const key = location.hash.slice(1);
    if (key === 'ba-fr-map') select('datasud');
    else if (!key || key === 'jwcc' || key === 'ba-map' || byId.has(key)) select(key);
  };
  window.addEventListener('hashchange', restore);
  window.addEventListener('popstate', restore);

  for (const button of views) button.addEventListener('click', () => {
    for (const other of views) other.setAttribute('aria-pressed', String(other === button));
    root.classList.toggle('ba-list', button.dataset.view === 'list');
  });

  function search() {
    const tokens = normalize(query.value.slice(0, 80)).trim().split(/\s+/);
    matches.hidden = !tokens[0];
    let length = 0;
    for (const row of results) {
      const index = normalize(row.dataset.terms!);
      row.hidden = !tokens.every(token => index.includes(token));
      if (!row.hidden) length++;
    }
    count.textContent = count.dataset.label + ' · ' + length;
  }
  query.addEventListener('input', search);
  query.addEventListener('focus', search);
  root.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !matches.hidden) {
      query.focus();
      matches.hidden = true;
    }
  });
  const dismiss = (e: Event) => {
    if (e.target instanceof Element && !e.target.closest('.ba-search')) matches.hidden = true;
  };
  document.addEventListener('pointerdown', dismiss);
  document.addEventListener('focusin', dismiss);

  for (const panel of panels) {
    const range = panel.querySelector<HTMLInputElement>('input[type=range]');
    if (!range) continue;
    const output = panel.querySelector('output')!;
    const rows = [...panel.querySelectorAll('tbody tr')];
    const points = [...panel.querySelectorAll('circle[data-point]')];
    const cursor = panel.querySelector('[data-cursor]')!;
    function sync() {
      const i = Number(range!.value);
      const row = rows[i];
      if (!row) return;
      const date = row.querySelector('time')!.textContent!;
      const value = row.querySelector<HTMLElement>('[data-value]')!.dataset.value!;
      const x = points[i].getAttribute('cx')!;
      for (const attr of ['x1','x2']) cursor.setAttribute(attr, x);
      points.forEach((point,j) => point.setAttribute('r', i === j ? '4' : '2.5'));
      rows.forEach(r => r.toggleAttribute('data-active', r === row));
      range!.setAttribute('aria-valuetext', date + ', ' + value);
      output.querySelector('span')!.textContent = date;
      output.querySelector('b')!.textContent = value;
    }
    range.addEventListener('input', sync);
    sync();
  }
  for (const item of root.querySelectorAll<HTMLElement>('[data-enhance]')) item.hidden = false;
  select(location.hash === '#ba-fr-map' ? 'datasud' : location.hash.slice(1));
}

const root = document.querySelector<HTMLElement>('[data-beneficiaries]');
if (root) enhance(root);
export {};
