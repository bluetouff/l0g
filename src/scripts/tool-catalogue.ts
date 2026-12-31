import { collectionMatches, collectionQuery } from '../lib/collection-filter.ts';

function enhance(root: HTMLElement) {
  const fr = document.documentElement.lang === 'fr';
  const atlas = root.querySelector<HTMLElement>('#tools-atlas')!;
  const questions = root.querySelector<HTMLElement>('#tools-questions')!;
  const panels = Array.from(questions.querySelectorAll<HTMLElement>('[data-question]'));
  const clear = root.querySelector<HTMLButtonElement>('[data-clear]')!;
  const shortcut = root.querySelector<HTMLElement>('kbd')!;
  const directory = root.querySelector<HTMLElement>('#tools-all')!;
  const search = root.querySelector<HTMLInputElement>('input[type=search]')!;
  const format = root.querySelector<HTMLSelectElement>('[data-format]')!;
  const sort = root.querySelector<HTMLButtonElement>('.sort')!;
  const title = root.querySelector<HTMLHeadingElement>('.count h2')!;
  const total = root.querySelector<HTMLElement>('.count small')!;
  const empty = root.querySelector<HTMLElement>('.empty')!;
  const note = root.querySelector<HTMLElement>('.saved-note')!;
  const savedCount = root.querySelector<HTMLElement>('[data-saved-count]')!;
  const links = Array.from(root.querySelectorAll<HTMLAnchorElement>('[data-view]'));
  const topics = Array.from(root.querySelectorAll<HTMLAnchorElement>('.rail [data-view]'));
  const labels = new Map(topics.map(link => [link.dataset.view!, link.querySelector('b')!.textContent!]));
  const firstTopic = topics[0].dataset.view!;
  const tabs = root.querySelector('.tabs')!;
  const routes = new Set(links.map(link => link.dataset.view!));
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
    const panel = view === 'questions' ? panels[0] : panels.find(el => el.dataset.question === view);
    const home = view === 'atlas' && !words.length;
    const asking = !!panel && !words.length;
    const favourites = view === 'saved';
    const inTopic = labels.has(view);
    const tab = home ? 'atlas' : asking ? 'questions' : favourites ? 'saved' : inTopic ? firstTopic : 'all';
    atlas.hidden = !home;
    questions.hidden = !asking;
    directory.hidden = home || asking;
    for (const section of panels) section.hidden = section !== panel;
    clear.hidden = !search.value;
    shortcut.hidden = !clear.hidden;
    for (const link of links) {
      const current = tabs.contains(link) ? tab : asking ? panel?.dataset.question : inTopic ? view : undefined;
      if (link.dataset.view === current && !atlas.contains(link)) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }
    note.hidden = !favourites;
    savedCount.textContent = saved.size ? String(saved.size) : '';
    let count = 0;
    for (const { row, id, button, text } of rows) {
      button.setAttribute('aria-pressed', String(saved.has(id)));
      const match = (!favourites || saved.has(id)) &&
        (!inTopic || view === row.dataset.topic) &&
        (format.value === 'all' || format.value === row.dataset.placement) &&
        (!words.length || collectionMatches(text, words));
      row.hidden = !match;
      if (match) count++;
    }
    title.textContent = favourites ? (fr ? 'Favoris' : 'Favourites') :
      inTopic ? labels.get(view)! :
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
    format.value = next === 'standalone' ? 'standalone' : 'all';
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
    return routes.has(key) ? key : 'atlas';
  }

  for (const link of links) {
    link.addEventListener('click', event => {
      if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      navigate(link.dataset.view!, true);
      const target = !atlas.hidden ? atlas.querySelector('a') :
        !questions.hidden ? questions.querySelector<HTMLElement>('[data-question]:not([hidden]) h2') : title;
      target?.focus({ preventScroll: true });
      const active = root.querySelector<HTMLElement>('.rail [aria-current], .cases [aria-current]');
      if (active && active.parentElement!.scrollWidth > active.parentElement!.clientWidth) {
        active.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      }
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
    if ((view === 'atlas' || view === 'questions' || view.startsWith('question-')) && !search.value.trim()) {
      format.value = 'all';
      if (sort.getAttribute('aria-pressed') === 'true') reorder(false);
    }
    render();
  });
  clear.addEventListener('click', () => {
    search.value = '';
    search.dispatchEvent(new Event('input'));
    search.focus();
  });
  document.addEventListener('keydown', event => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return;
    if (event.key === 'Escape' && event.target === search && search.value) {
      event.preventDefault();
      clear.click();
    }
    if (event.key !== '/' || event.repeat || !(event.target instanceof HTMLElement) ||
        event.target.isContentEditable || event.target.closest('input,textarea,select,dialog')) return;
    event.preventDefault();
    search.focus();
  }, { capture: true });
  format.addEventListener('change', () => {
    if (view === 'standalone' && format.value !== 'standalone') {
      view = 'all';
      history.replaceState(null, '', '#tools-all');
    }
    render();
  });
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
