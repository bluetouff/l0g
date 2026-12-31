import { glossaryDocument, glossaryQuery, glossaryScore } from '../lib/glossary-search.ts';

function init(root: HTMLElement) {
  const fr = root.dataset.edition === 'fr';
  const form = root.querySelector<HTMLFormElement>('.lex-search')!;
  const input = form.querySelector('input')!;
  const index = root.querySelector<HTMLElement>('#definitions')!;
  const counter = root.querySelector<HTMLElement>('#gloss-count')!;
  const topics = root.querySelector('select')!;
  const rail = root.querySelectorAll<HTMLAnchorElement>('.lex-rail a');
  const letters = root.querySelectorAll<HTMLButtonElement>('[data-letter]');
  const filters = root.querySelectorAll<HTMLButtonElement>('[data-kind]');
  const pane = root.querySelector<HTMLElement>('.lex-preview')!;
  const more = pane.querySelector<HTMLAnchorElement>('.lex-open')!;
  const targets = root.querySelector<HTMLTemplateElement>('[data-links]')!.content.children;
  const icons = root.querySelector<HTMLTemplateElement>('[data-icons]')!.content.children;
  const results = document.createElement('ul');
  const list = root.querySelector<HTMLElement>('#gloss-root')!;
  const items = [...list.querySelectorAll('li')].map(node => {
    const section = node.closest('section')!;
    const link = node.querySelector('a')!;
    const label = link.querySelector('b')!.textContent!;
    const name = link.querySelector('small')?.textContent ?? '';
    const summary = document.createElement('span');
    summary.className = 'lex-summary';
    link.firstElementChild!.append(summary);
    const links: Element[] = [];
    const marks = document.createElement('span');
    for (const [i, key] of ['guide', 'tool'].entries()) {
      if (node.dataset[key] === undefined) continue;
      const resource = targets[Number(node.dataset[key])];
      if (!resource.firstElementChild!.childElementCount) {
        resource.firstElementChild!.append(icons[i].cloneNode(true));
        resource.append(icons[2].cloneNode(true));
      }
      links.push(resource);
      marks.append(icons[i].cloneNode(true));
    }
    if (marks.childElementCount) link.append(marks);
    const doc = glossaryDocument(label, name, '', '', links.map(a => a.textContent).join(' '));
    const initial = doc[0].charAt(0).toUpperCase();
    return { node, link, label, name, summary, links, doc, initial: /^[A-Z]$/.test(initial) ? initial : '#',
      category: section.id.slice(4), topic: section.querySelector('h2')!.textContent! };
  });
  const locale = new Intl.Collator(fr ? 'fr' : 'en', { numeric: true, sensitivity: 'base' });
  items.sort((a, b) => locale.compare(a.label, b.label));
  results.append(...items.map(item => item.node));
  list.append(results);

  type Item = typeof items[number];
  let selected: Item | undefined;
  let letter = '';
  let kind = '';
  const wide = matchMedia('(min-width: 930px)');

  function preview(item?: Item) {
    selected?.link.removeAttribute('aria-current');
    selected = item;
    pane.hidden = !item || (!!input.value.trim() && !item.links.length);
    if (!item) return;
    item.link.setAttribute('aria-current', 'true');
    pane.querySelector('.lex-label')!.textContent = input.value.trim()
      ? (fr ? 'Sur le même sujet · ' : 'Explore ') + item.label : item.topic;
    pane.querySelector('h2')!.textContent = item.label;
    const paragraphs = pane.querySelectorAll('.peek p');
    paragraphs[0].textContent = item.name;
    paragraphs[1].textContent = item.summary.textContent;
    more.href = item.link.href;
    pane.querySelector('.lex-links')!.replaceChildren(...item.links.map(link => link.cloneNode(true)));
  }

  function show(target?: Item) {
    const query = input.value.trim();
    const search = glossaryQuery(query);
    root.toggleAttribute('data-search', !!query);
    const scope = items.filter(item => (!topics.value || item.category === topics.value) && (!kind || item.node.dataset[kind] !== undefined));
    const initials = new Set(scope.map(item => item.initial));
    if (!initials.has(letter)) letter = '';
    letters.forEach(button => {
      button.disabled = !!button.dataset.letter && !initials.has(button.dataset.letter);
      button.setAttribute('aria-pressed', String(letter === button.dataset.letter));
    });
    rail.forEach(a => {
      if (a.hash === (topics.value ? '#sec-' + topics.value : '#definitions')) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
    filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.kind === kind)));
    const matches = query
      ? items.map(item => ({ item, score: glossaryScore(item.doc, search) }))
        .filter(row => row.score > 0).sort((a, b) => b.score - a.score).map(row => row.item)
      : scope.filter(item => !letter || item.initial === letter);
    results.replaceChildren(...matches.map(item => item.node));
    const n = matches.length;
    counter.textContent = n + ' ' + (fr ? (n === 1 ? 'fiche' : 'fiches') : (n === 1 ? 'entry' : 'entries'));
    root.querySelector<HTMLElement>('.lex-empty')!.hidden = n !== 0;
    preview(target ?? matches[0]);
  }

  // A single, same-origin request per edition. Queries never leave the browser.
  let pending = false;
  let loaded = false;
  const message = root.querySelector<HTMLElement>('[data-load-status]')!;
  async function loadDetails() {
    if (loaded || pending) return;
    pending = true;
    message.textContent = fr ? 'Chargement des définitions…' : 'Loading definitions…';
    try {
      const response = await fetch(root.dataset.details!, { mode: 'same-origin', redirect: 'error' });
      if (!response.ok) throw new Error();
      const data = await response.json();
      const rows = items.map(({ node }) => {
        const row = data?.[node.id];
        if (!Array.isArray(row) || row.length !== 2 || row.some(field => typeof field !== 'string')) throw new Error();
        return row;
      });
      items.forEach((item, i) => {
        const [definition, aliases] = rows[i];
        item.summary.textContent = definition;
        item.doc = glossaryDocument(item.label, item.name, aliases, definition, item.doc[4]);
      });
      loaded = true;
      message.textContent = '';
      if (input.value.trim()) show();
      else if (selected) preview(selected);
    } catch {
      message.textContent = fr
        ? 'Définitions indisponibles. La recherche par nom et sigle reste active.'
        : 'Definitions unavailable. You can still search names and acronyms.';
    } finally {
      pending = false;
    }
  }

  function navigate() {
    const hash = location.hash.slice(1);
    const term = hash && items.find(item => item.node.id === hash || item.link.id === hash);
    const section = hash.startsWith('sec-') && [...topics.options].some(o => 'sec-' + o.value === hash);
    const search = hash.startsWith('find=');
    const directory = section || search || !!term || hash === 'definitions' || hash === 'gloss-root';
    root.toggleAttribute('data-index', directory);
    index.hidden = !directory;
    letter = kind = input.value = '';
    topics.value = section ? hash.slice(4) : '';
    if (!directory) {
      root.removeAttribute('data-search');
      if (hash === 'glossary') root.scrollIntoView({ behavior: 'instant' });
      return;
    }
    if (search) {
      input.value = (new URLSearchParams(hash).get('find') ?? '').slice(0, 160);
      history.replaceState(history.state, '', '#definitions');
    }
    void loadDetails();
    show(term || undefined);
    if (term) {
      term.link.focus({ preventScroll: true });
      term.node.scrollIntoView({ block: 'center' });
    } else {
      root.scrollIntoView({ behavior: 'instant' });
      index.focus({ preventScroll: true });
    }
  }

  function search() {
    if (!root.hasAttribute('data-index')) {
      history.pushState(null, '', '#definitions');
      root.setAttribute('data-index', '');
      index.hidden = false;
    }
    void loadDetails();
    topics.value = letter = kind = '';
    show();
  }

  root.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach(a => {
    a.addEventListener('click', event => {
      if (a.hash !== location.hash || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      navigate();
    });
  });
  letters.forEach(button => button.addEventListener('click', () => {
    letter = button.dataset.letter!;
    show();
  }));
  filters.forEach(button => button.addEventListener('click', () => {
    kind = button.dataset.kind === kind ? '' : button.dataset.kind!;
    show();
  }));
  topics.addEventListener('change', () => {
    location.hash = topics.value ? 'sec-' + topics.value : 'definitions';
  });
  results.addEventListener('click', event => {
    if (!wide.matches || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !(event.target instanceof Element)) return;
    const link = event.target.closest('a');
    const item = items.find(row => row.link === link);
    if (!item || item === selected || input.value.trim()) return;
    event.preventDefault();
    preview(item);
  });
  root.querySelectorAll<HTMLButtonElement>('[data-example]').forEach(button => button.addEventListener('click', () => {
    input.value = button.textContent!;
    search();
    input.focus({ preventScroll: true });
    root.scrollIntoView({ behavior: 'instant' });
  }));
  form.addEventListener('submit', event => {
    event.preventDefault();
    search();
    input.blur();
    root.scrollIntoView({ behavior: 'instant' });
  });
  input.addEventListener('focus', loadDetails);
  input.addEventListener('input', search);
  document.addEventListener('keydown', event => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.defaultPrevented) return;
    if (event.key === '/' && !(event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement)) {
      event.preventDefault();
      input.focus();
    }
  });
  window.addEventListener('hashchange', navigate);
  root.setAttribute('data-ready', '');
  form.hidden = false;
  navigate();
}
const library = document.querySelector<HTMLElement>('.lex[data-edition]');
if (library) init(library);
