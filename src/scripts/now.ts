import { deltaText, markerTime, sinceVisit, validScore } from '../lib/now-visit.ts';

function initVisits(page: HTMLElement) {
  const key = 'l0g:last-visit-v1';
  const en = document.documentElement.lang === 'en';
  const t = (fr: string, english: string) => en ? english : fr;
  const title = page.querySelector<HTMLElement>('#visit-title')!;
  const detail = page.querySelector<HTMLElement>('#visit-detail')!;
  const mark = page.querySelector<HTMLButtonElement>('#visit-mark')!;
  const subject = page.querySelector<HTMLElement>('.journal .subject')!;
  const defaultSubject = subject.textContent;
  const news = page.querySelector<HTMLElement>('[data-unread]')!;
  const earlier = page.querySelector<HTMLElement>('.earlier')!;
  const posts = [...page.querySelectorAll<HTMLAnchorElement>('[data-now-article]')];
  const next = Date.parse(page.querySelector<HTMLElement>('[data-next-article]')?.dataset.nextArticle ?? '');
  const rows = [...page.querySelectorAll<HTMLElement>('[data-history]')];

  function render(marker: number | null, marked = false, blocked = false) {
    let count = 0;
    let comparable = 0;
    let fresh = false;
    for (const row of rows) {
      const current = row.dataset.current ? Number(row.dataset.current) : null;
      const asOf = Date.parse(row.dataset.asOf ?? '');
      const seen = marker !== null && asOf <= marker;
      let points: unknown = [];
      try { points = JSON.parse(row.dataset.history ?? '[]'); } catch { /* No comparison. */ }
      const { baseline, delta } = sinceVisit(points, marker ?? NaN, asOf, current);
      if (marker !== null && asOf > marker) fresh = true;
      if (delta !== null) {
        comparable++;
        if (delta !== 0) count++;
      }
      row.querySelector('[data-before]')!.textContent = baseline === null ? '—' : String(baseline);
      const label = row.querySelector<HTMLElement>('[data-variation]')!;
      label.className = 'delta ' + (delta === null ? 'gap' : delta > 0 ? 'rise' : delta < 0 ? 'fall' : 'flat');
      label.textContent = marker === null ? '—' : seen && validScore(current)
        ? t('Lu', 'Seen') : deltaText(delta, en);
    }

    const unread = posts.filter(a => marker !== null && Date.parse(a.dataset.published ?? '') > marker);
    const total = String(unread.length) + (marker !== null && next > marker ? '+' : '');
    const summary = en ? total + (unread.length === 1 ? ' new or revised article' : ' new or revised articles')
      : total + (unread.length === 1 ? ' analyse nouvelle ou révisée' : ' analyses nouvelles ou révisées');
    news.replaceChildren();
    for (const post of posts) {
      const newPost = unread.includes(post);
      post.className = newPost ? 'priority' : 'recent';
      (newPost ? news : earlier).append(post);
    }
    earlier.hidden = posts.length === unread.length;
    earlier.querySelector('h3')!.textContent = unread.length ? t('Analyses précédentes', 'Earlier analysis') : t('Dernières analyses', 'Latest analysis');
    page.querySelector<HTMLElement>('.newslead')!.hidden = !unread.length;
    page.querySelector('[data-news-count]')!.textContent = summary;
    const scores = en ? count + (count === 1 ? ' score has changed' : ' scores have changed')
      : count + (count === 1 ? ' score a changé' : ' scores ont changé');
    const status = !comparable ? t('Aucune comparaison disponible', 'No comparison available')
      : count ? scores : t('Aucun écart sur les scores comparables', 'Comparable scores are unchanged');
    title.textContent = blocked ? t('Repère local indisponible', 'Local marker unavailable')
      : marker === null ? t('Votre premier passage', 'Your first visit')
      : marked ? t('Lecture à jour', 'All caught up')
      : !fresh ? t('Aucun nouveau relevé', 'No new reading')
      : status + t(' depuis votre passage', ' since your last visit');
    subject.textContent = marker === null ? defaultSubject : marked || (!fresh && !unread.length)
      ? t('Lecture à jour', 'All caught up') : [fresh ? status : '', unread.length ? summary : ''].filter(Boolean).join(' · ');
    detail.textContent = blocked ? t('Le navigateur refuse le stockage local. Les analyses restent accessibles.', 'Local storage is blocked. You can still read the articles.')
      : marker === null ? t('La date de cette visite sert de repère dans ce navigateur.', 'This visit sets your starting point in this browser.')
      : t('Repère local du ', 'Local marker set on ') + new Date(marker).toLocaleString(en ? 'en-GB' : 'fr-FR', { timeZone: 'Europe/Paris', dateStyle: 'medium', timeStyle: 'short' }) +
        t(' · Paris', ' · Paris time') + (fresh ? ' · ' + comparable + '/5 ' + t('comparables', 'comparable') : '');
    mark.hidden = blocked;
  }
  function load() {
    try {
      const now = Date.now();
      const marker = markerTime(localStorage.getItem(key), now);
      if (marker === null) localStorage.setItem(key, new Date(now).toISOString());
      render(marker);
    } catch { render(null, false, true); }
  }
  mark.addEventListener('click', () => {
    const now = Date.now();
    try { localStorage.setItem(key, new Date(now).toISOString()); }
    catch { render(null, false, true); return; }
    render(now, true);
  });
  window.addEventListener('storage', e => { if (e.key === key || e.key === null) load(); });
  window.addEventListener('pageshow', e => { if (e.persisted) load(); });
  load();
}

function enhance(page: HTMLElement) {
  const mobile = matchMedia('(max-width: 720px)');
  const all = (s: string) => [...page.querySelectorAll<HTMLElement>(s)];
  const signals = all('[data-signal]');
  const choices = all('.chooser a');
  const panels = all('[data-view]');
  const periods = all('[data-period]');
  const tabs = all('[data-tab]');
  const windows = all('[data-window]');
  const cells = all('[data-cell]');
  const language = page.querySelector<HTMLAnchorElement>('.other')!;
  const current = (value: string) => signals.find(d => d.id === value);
  let picked = current('signal-yen') ?? signals[0];
  const initial = page.dataset.defaultWindow!;
  let period = initial;
  let previous = '';

  function show() {
    const [target, win] = location.hash.slice(1).split('/');
    const signal = current(target);
    if (signal) picked = signal;
    period = periods.some(b => b.dataset.period === win) ? win : initial;
    const defaultMode = mobile.matches ? 'changes' : 'brief';
    const mode = signal || target === 'verify' ? 'verify'
      : target === 'changes-title' || target === 'changes' ? 'changes'
      : target === 'since-last-visit' || target === 'latest-title' ? 'visit'
      : target === 'brief' ? 'brief' : defaultMode;
    page.dataset.mode = mode;
    for (const panel of panels) panel.hidden = panel.dataset.view !== mode;
    for (const card of signals) card.hidden = card !== picked;
    for (const a of choices) {
      if (a.dataset.pick === picked.dataset.signal) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    }
    for (const b of tabs) b.setAttribute('aria-pressed', String(mode === b.dataset.tab));
    for (const b of periods) b.setAttribute('aria-pressed', String(period === b.dataset.period));
    for (const el of windows) el.hidden = el.dataset.window !== period;
    for (const cell of cells) cell.classList.toggle('chosen', period === cell.dataset.cell);
    page.querySelector<HTMLElement>('.windows')!.hidden = mode === 'visit';
    page.querySelector<HTMLElement>('.journal')!.hidden = mode === 'visit';
    page.querySelector<HTMLElement>('[data-back]')!.hidden = mode !== 'visit';
    language.hash = target || win ? route(mode) : '';
  }
  function route(mode: string) {
    const id = mode === 'verify' ? picked.id : mode === 'visit' ? 'since-last-visit' : mode;
    return id + (period === initial ? '' : '/' + period);
  }
  function go(target: string) {
    const hash = target ? '#' + target : '';
    if (location.hash !== hash) history.pushState(null, '', location.pathname + location.search + hash);
    show();
  }
  page.addEventListener('click', e => {
    if (!(e.target instanceof Element) || e.altKey || e.ctrlKey || e.shiftKey || e.metaKey || e.button !== 0) return;
    const b = e.target.closest<HTMLElement>('[data-pick],[data-tab],[data-period],[data-go],[data-back]');
    if (!b) return;
    const mode = page.dataset.mode!;
    e.preventDefault();
    if (b.dataset.period) {
      period = b.dataset.period;
      go(route(mode));
      return;
    }
    const card = current('signal-' + b.dataset.pick);
    if (card) picked = card;
    if (b.dataset.go === 'visit') previous = route(mode);
    const next = card ? 'verify' : b.dataset.tab ?? b.dataset.go;
    go(b.hasAttribute('data-back') ? previous : route(next!));
    if (mode !== page.dataset.mode && !b.dataset.tab) {
      const focus = page.dataset.mode === 'visit' ? page.querySelector<HTMLElement>('[data-back]')
        : page.dataset.mode === 'verify' ? choices.find(a => a.hasAttribute('aria-current'))
        : tabs.find(tab => tab.getAttribute('aria-pressed') === 'true');
      focus?.focus({ preventScroll: true });
      page.scrollIntoView({ block: 'start' });
    }
  });
  window.addEventListener('hashchange', show);
  mobile.addEventListener('change', show);
  show();
  page.dataset.ready = '';
  initVisits(page);
}
const page = document.querySelector<HTMLElement>('[data-now]');
if (page) enhance(page);
export {};
