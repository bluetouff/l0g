import { guideDocument, guideQuery, guideScore } from '../lib/guide-search.ts';

function enhance(root: HTMLElement) {
  const fr = root.dataset.lang === 'fr';
  const get = <T extends HTMLElement = HTMLElement>(selector: string) => root.querySelector<T>(selector)!;
  const panels = [...root.querySelectorAll<HTMLElement>('[data-panel]')];
  const paths = [...root.querySelectorAll<HTMLElement>('[data-path]')];
  const views = new Set([...panels.map(el => el.dataset.panel!), ...paths.map(el => el.dataset.path!)]);
  const edition = get<HTMLAnchorElement>('[data-edition]');
  const directory = get('#guides-all');
  const search = get<HTMLInputElement>('#guide-search');
  const clear = get('[data-clear]');
  const sort = get('[data-sort]');
  const topic = get<HTMLSelectElement>('[data-topic]');
  const subject = get<HTMLSelectElement>('[data-subject]');
  const title = get('.gbar h2');
  const count = get('[data-count]');
  const empty = get('.gempty');
  const note = get('.gsaved');
  const related = get<HTMLAnchorElement>('.grelated');
  const list = get('.grows');
  const children = [...list.children];
  const options = [...subject.options].slice(1);
  const names = new Map([...topic.options, ...options].map(option => [option.value, option.text]));
  const parents = new Map(options.map(option => [option.value, option.dataset.parent!]));
  const rows = [...list.querySelectorAll<HTMLElement>('[data-guide-item]')].map(row => {
    const name = row.querySelector('strong')!.textContent!;
    const description = row.querySelector('.extract')!.textContent!;
    const keywords = row.dataset.keywords + ' ' + row.querySelector('.detail')!.textContent;
    return {
      row, name, id: row.dataset.guideItem!, shelf: row.dataset.shelf!, parent: row.dataset.parent!,
      button: row.querySelector('button')!, number: row.querySelector('.number')!,
      doc: guideDocument(name, description, keywords),
    };
  });

  // One stable source ID per translation pair. Selections never leave this tab.
  const key = 'l0g-guide-favourites';
  const saved = new Set<string>();
  let view = 'top';
  let alphabetical = false;
  function restore() {
    try {
      const raw = sessionStorage.getItem(key);
      const ids: unknown = raw && raw.length < 8192 ? JSON.parse(raw) : [];
      saved.clear();
      if (Array.isArray(ids)) for (const { id } of rows) if (ids.includes(id)) saved.add(id);
    } catch { /* Keep in-memory selections if storage is disabled. */ }
  }

  function updateSavedCount() {
    for (const label of root.querySelectorAll('[data-saved]')) label.textContent = saved.size ? String(saved.size) : '';
  }

  function render() {
    const query = guideQuery(search.value);
    const searching = !!search.value.trim();
    const current = searching ? 'all' : view;
    const activePath = current === 'paths' ? paths[0] : paths.find(path => path.dataset.path === current);
    const panel = activePath ? 'paths' : current;
    const home = views.has(panel);
    const favourites = current === 'saved';
    const parent = parents.get(current) ?? current;
    const flat = searching || alphabetical || favourites || parents.has(current);
    for (const section of panels) section.hidden = section.dataset.panel !== panel;
    for (const path of paths) path.hidden = path !== activePath;
    edition.hash = view === 'top' ? '' : 'guides-' + view;
    directory.hidden = home;
    root.toggleAttribute('data-querying', searching);

    clear.hidden = !searching;
    note.hidden = !favourites;
    sort.setAttribute('aria-pressed', String(alphabetical));
    topic.value = names.has(parent) ? parent : 'all';
    // Detach unavailable options, including on mobile native pickers.
    for (const option of options) {
      if (topic.value === 'all' || option.dataset.parent === parent) subject.append(option);
      else option.remove();
    }
    subject.value = parents.has(current) ? current : 'all';
    subject.hidden = subject.options.length <= 2;
    for (const link of root.querySelectorAll<HTMLElement>('[data-view]')) {
      const selected = link.hasAttribute('data-path-group')
        ? link.dataset.pathGroup === activePath?.dataset.group
        : link.dataset.view === current || (activePath && link.dataset.view === 'paths') ||
          (link.closest('.grail') && link.dataset.view === parent);
      if (selected) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }
    updateSavedCount();
    for (const chips of root.querySelectorAll<HTMLElement>('[data-chips]')) chips.hidden = chips.dataset.chips !== parent;

    if (home) return;

    const matches = [];
    for (const item of rows) {
      item.button.setAttribute('aria-pressed', String(saved.has(item.id)));
      const score = searching ? guideScore(item.doc, query) : 1;
      const show = score > 0 && (current === 'all' || current === item.shelf || current === item.parent || (favourites && saved.has(item.id)));
      item.row.hidden = !show;
      if (show) matches.push({ item, score });
    }
    if (alphabetical) matches.sort((a, b) => a.item.name.localeCompare(b.item.name, root.dataset.lang));
    else if (searching) matches.sort((a, b) => b.score - a.score);
    // Keep the statically rendered links, even for ranked and alphabetic views.
    if (!flat && list.hasAttribute('data-flat')) list.append(...children);
    list.toggleAttribute('data-flat', flat);
    list.toggleAttribute('data-searching', searching);
    list.toggleAttribute('data-single', searching && matches.length === 1);
    sort.hidden = matches.length < 2;
    if (flat) matches.forEach(({ item }, i) => {
      item.number.textContent = String(i + 1).padStart(2, '0');
      list.append(item.row);
    });
    let index = 0;
    for (const child of children) {
      if (child instanceof HTMLHeadingElement) {
        child.hidden = flat || (current !== 'all' && child.dataset.category !== parent);
        index = 0;
      } else if (!flat) child.querySelector('.number')!.textContent = String(++index).padStart(2, '0');
    }
    title.textContent = searching ? (fr ? 'Résultats' : 'Search results') :
      favourites ? (fr ? 'Favoris' : 'Favourites') :
      current === 'all' ? (fr ? 'Tous les guides' : 'All guides') : names.get(current) ?? '';
    count.textContent = String(matches.length);
    empty.hidden = !!matches.length;
    empty.querySelector('p')!.textContent = favourites
      ? (fr ? 'Utilisez le signet à côté d’un guide pour le retrouver ici.' : 'Bookmark a guide to find it here.')
      : (fr ? 'Aucun guide trouvé. Essayez un sigle ou une expression plus courte.' : 'No results. Try an acronym or a shorter phrase.');
    related.hidden = !searching || matches.length !== 1;
    if (!related.hidden) {
      const shelf = matches[0].item.shelf;
      related.href = '#guides-' + shelf;
      related.dataset.view = shelf;
      related.querySelector('span')!.textContent = (fr ? 'Sur le même thème · ' : 'Related guides · ') + names.get(shelf);
    }
    for (const start of root.querySelectorAll<HTMLElement>('[data-start]')) {
      const ids = start.dataset.members!.split(' ');
      start.hidden = !parents.has(current) || !matches.some(({ item }) => ids.includes(item.id));
    }
  }

  function navigate(next: string, push = false) {
    const focus = document.activeElement;
    view = views.has(next) || names.has(next) || next === 'saved' ? next : 'top';
    search.value = '';
    alphabetical = false;
    if (push && location.hash !== '#guides-' + view) history.pushState(null, '', '#guides-' + view);
    render();
    if (push) {
      // Keep focus on the active control when switching panels, without opening the mobile keyboard.
      if (directory.hidden) {
        if (focus?.closest('[hidden]')) {
          const selected = root.querySelector<HTMLElement>('.lesson:not([hidden]) .toggles [aria-current]');
          (selected ?? get('.gtabs [aria-current]')).focus({ preventScroll: true });
        }
      } else title.focus({ preventScroll: true });
      if (root.getBoundingClientRect().top < 0) root.scrollIntoView({ block: 'start' });
    }
  }

  root.addEventListener('click', event => {
    const target = event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a[data-view]');
    if (!target || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    navigate(target.dataset.view!, true);
  });
  for (const item of rows) {
    item.button.addEventListener('click', () => {
      if (saved.has(item.id)) saved.delete(item.id);
      else saved.add(item.id);
      try { sessionStorage.setItem(key, JSON.stringify([...saved])); }
      catch { note.textContent = fr ? 'Favoris disponibles sur cette page uniquement.' : 'Favourites are available on this page only.'; }
      item.button.setAttribute('aria-pressed', String(saved.has(item.id)));
      if (view === 'saved' && !search.value.trim()) { render(); title.focus(); }
      else updateSavedCount();
    });
  }
  function lookup(value: string) {
    if (search.value !== value) search.value = value;
    alphabetical = false;
    render();
  }
  get('[data-guide-search]').addEventListener('submit', event => {
    event.preventDefault();
    if (!directory.hidden) title.focus();
  });
  search.addEventListener('input', () => lookup(search.value));
  clear.addEventListener('click', () => { lookup(''); search.focus(); });
  document.addEventListener('keydown', event => {
    if (event.key !== '/' || event.defaultPrevented || event.repeat || event.metaKey || event.ctrlKey || event.altKey) return;
    if (event.target instanceof HTMLElement && (event.target.isContentEditable || event.target.matches('input,textarea,select'))) return;
    event.preventDefault();
    search.focus();
  }, { capture: true });
  topic.addEventListener('change', () => navigate(topic.value, true));
  subject.addEventListener('change', () => navigate(subject.value === 'all' ? topic.value : subject.value, true));
  sort.addEventListener('click', () => { alphabetical = !alphabetical; render(); });
  const readHash = () => navigate(location.hash.replace(/^#guides-/, ''));
  window.addEventListener('hashchange', readHash);
  window.addEventListener('pageshow', event => {
    if (event.persisted) { restore(); render(); }
  });
  restore();
  readHash();
  root.dataset.ready = '';
}

for (const root of document.querySelectorAll<HTMLElement>('[data-guide-directory]')) enhance(root);
