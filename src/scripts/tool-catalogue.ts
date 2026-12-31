import { collectionMatches, collectionQuery } from '../lib/collection-filter.ts';

function enhance(root: HTMLElement) {
  const fr = document.documentElement.lang === 'fr';
  const atlas = root.querySelector<HTMLElement>('#tools-atlas')!;
  const directory = root.querySelector<HTMLElement>('#tools-all')!;
  const search = root.querySelector<HTMLInputElement>('input[type=search]')!;
  const topic = root.querySelector<HTMLSelectElement>('[data-topic-select]')!;
  const format = root.querySelector<HTMLSelectElement>('[data-format]')!;
  const sort = root.querySelector<HTMLButtonElement>('.sort')!;
  const title = root.querySelector<HTMLHeadingElement>('.count h2')!;
  const total = root.querySelector<HTMLElement>('.count small')!;
  const empty = root.querySelector<HTMLElement>('.empty')!;
  const note = root.querySelector<HTMLElement>('.saved-note')!;
  const savedCount = root.querySelector<HTMLElement>('[data-saved-count]')!;
  const links = Array.from(root.querySelectorAll<HTMLAnchorElement>('[data-view]'));
  const labels = new Map(Array.from(topic.options, option => [option.value, option.text]));
  const list = root.querySelector<HTMLElement>('.rows')!;
  const rows = Array.from(list.querySelectorAll<HTMLElement>('[data-tool]'), row => ({
    row,
    id: row.dataset.tool!,
    button: row.querySelector<HTMLButtonElement>('.bookmark')!,
    name: row.querySelector('strong')!.textContent!,
    text: [labels.get(row.dataset.topic!), row.dataset.tool, row.dataset.keywords, row.textContent].join(' '),
  }));
  const alphabetical = [...rows].sort((a, b) => a.name.localeCompare(b.name, fr ? 'fr' : 'en'));
  const storageKey = 'l0g-tool-favourites';
  const saved = new Set<string>();
  let view = 'atlas';

  function restore() {
    try {
      const raw = sessionStorage.getItem(storageKey);
      const ids: unknown = raw && raw.length < 8192 ? JSON.parse(raw) : [];
      saved.clear();
      if (Array.isArray(ids)) {
        for (const { id } of rows) if (ids.includes(id)) saved.add(id);
      }
    } catch { /* Storage may be disabled. Keep in-memory selections. */ }
  }

  function render() {
    const words = collectionQuery(search.value);
    const home = view === 'atlas' && !words.length;
    const favourites = view === 'saved';
    const current = home ? 'atlas' : view === 'atlas' ? 'all' : view;
    atlas.hidden = !home;
    directory.hidden = home;
    for (const link of links) {
      const selected = link.dataset.view === current || (link.dataset.view === 'atlas' && labels.has(current) && current !== 'all');
      if (selected) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }
    topic.value = labels.has(view) ? view : 'all';
    note.hidden = !favourites;
    savedCount.textContent = saved.size ? String(saved.size) : '';
    let count = 0;
    for (const { row, id, button, text } of rows) {
      button.setAttribute('aria-pressed', String(saved.has(id)));
      const match = (!favourites || saved.has(id)) &&
        (topic.value === 'all' || topic.value === row.dataset.topic) &&
        (format.value === 'all' || format.value === row.dataset.placement) &&
        (!words.length || collectionMatches(text, words));
      row.hidden = !match;
      if (match) count++;
    }
    title.textContent = favourites ? (fr ? 'Favoris' : 'Favourites') :
      topic.value !== 'all' ? labels.get(topic.value)! :
      words.length ? (fr ? 'Recherche' : 'Search results') : (fr ? 'Tous les outils' : 'All tools');
    total.textContent = String(count);
    empty.hidden = count > 0;
    empty.querySelector('p')!.textContent = count ? '' : favourites && !saved.size
      ? (fr ? 'Utilisez le marque-page à côté d’un outil pour le retrouver ici.' : 'Bookmark a tool to find it here.')
      : (fr ? 'Aucun outil ne correspond à ces critères.' : 'No tools match these filters.');
  }

  function reorder(byName: boolean) {
    sort.setAttribute('aria-pressed', String(byName));
    for (const { row } of byName ? alphabetical : rows) list.append(row);
  }

  function navigate(next: string, push: boolean) {
    view = next;
    search.value = '';
    format.value = 'all';
    if (sort.getAttribute('aria-pressed') === 'true') reorder(false);
    for (const detail of list.querySelectorAll('details[open]')) detail.removeAttribute('open');
    if (push && location.hash !== '#tools-' + view) {
      history.pushState(null, '', '#tools-' + view);
    }
    render();
  }

  function readHash() {
    const key = location.hash.replace(/^#tools-/, '');
    if (key === 'crypto') return 'payments';
    if (key === 'economics' || key === 'macro') return 'all';
    return labels.has(key) || key === 'saved' ? key : 'atlas';
  }

  for (const link of links) {
    link.addEventListener('click', event => {
      if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      navigate(link.dataset.view!, true);
      if (view === 'atlas') atlas.querySelector('a')?.focus({ preventScroll: true });
      else title.focus({ preventScroll: true });
      if (root.getBoundingClientRect().top < 0) root.scrollIntoView({ block: 'start' });
    });
  }
  for (const { id, button } of rows) {
    button.hidden = false;
    button.addEventListener('click', () => {
      if (saved.has(id)) saved.delete(id);
      else saved.add(id);
      try { sessionStorage.setItem(storageKey, JSON.stringify([...saved])); }
      catch { note.textContent = fr ? 'Favoris disponibles sur cette page uniquement.' : 'Favourites are available on this page only.'; }
      render();
      if (view === 'saved') title.focus();
    });
  }
  search.addEventListener('input', () => {
    if (view === 'atlas' && !search.value.trim()) {
      format.value = 'all';
      if (sort.getAttribute('aria-pressed') === 'true') reorder(false);
    }
    render();
  });
  format.addEventListener('change', render);
  topic.addEventListener('change', () => navigate(topic.value, true));
  sort.addEventListener('click', () => reorder(sort.getAttribute('aria-pressed') !== 'true'));
  window.addEventListener('hashchange', () => navigate(readHash(), false));
  window.addEventListener('pageshow', event => {
    if (event.persisted) { restore(); render(); }
  });

  restore();
  navigate(readHash(), false);
  root.dataset.ready = '';
}

for (const root of document.querySelectorAll<HTMLElement>('[data-catalogue]')) enhance(root);
