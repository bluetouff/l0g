function enhanceDashboards(board: HTMLElement) {
  const mobile = window.matchMedia('(max-width: 680px)');
  const cards = [...board.querySelectorAll<HTMLElement>('.instrument')];
  const choices = [...board.querySelectorAll<HTMLAnchorElement>('.picker a')];
  const tabs = [...board.querySelectorAll<HTMLButtonElement>('[data-tab]')];
  const language = board.querySelector<HTMLAnchorElement>('.other');
  const current = (slug: string) => cards.find(card => card.id === slug);
  let selection = current('yen-carry') ?? cards[0];

  // Only permanent IDs already present on the page can select a card.
  function show() {
    const hash = location.hash.slice(1);
    const match = current(hash);
    if (match) selection = match;
    const mode = match || hash === 'details' ? 'details' :
      hash === 'gallery' || hash === 'overview' ? hash :
      mobile.matches ? 'overview' : 'gallery';
    board.dataset.mode = mode;
    for (const tab of tabs) tab.setAttribute('aria-pressed', String(mode === tab.dataset.tab));
    for (const link of choices) {
      if (link.dataset.choice === selection.id) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }
    for (const card of cards) card.hidden = mode === 'details' && selection !== card;
    if (language) language.hash = match?.id ?? (hash === mode ? mode : '');
  }

  function select(key: string) {
    if (location.hash !== '#' + key) history.pushState(null, '', '#' + key);
    show();
  }

  for (const tab of tabs) {
    tab.addEventListener('click', () => {
      if (tab.dataset.tab === 'details') select(selection.id);
      else if (tab.dataset.tab === 'overview' || tab.dataset.tab === 'gallery') select(tab.dataset.tab);
    });
  }
  for (const link of board.querySelectorAll<HTMLAnchorElement>('[data-choice]')) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || event.button !== 0) return;
      const card = current(link.dataset.choice ?? '');
      if (!card) return;
      event.preventDefault();
      select(card.id);
      if (link.classList.contains('more')) {
        choices.find(choice => choice.dataset.choice === card.id)?.focus({ preventScroll: true });
        board.scrollIntoView({ block: 'start' });
      }
    });
  }

  // The risk client owns the displayed number, including expiry and fallback.
  // Never show a gauge for a missing reading, or interpret it as a zero.
  for (const value of board.querySelectorAll<HTMLElement>('[data-value]')) {
    function paint() {
      const raw = value.textContent?.trim() ?? '';
      const points = Number(raw);
      const valid = raw !== '' && Number.isFinite(points) && points >= 0 && points <= 100;
      value.toggleAttribute('data-missing', !valid);
      if (valid) {
        value.style.setProperty('--reading', points + '%');
      } else {
        value.style.removeProperty('--reading');
      }
    }
    new MutationObserver(paint).observe(value, { childList: true, characterData: true, subtree: true });
    paint();
  }
  window.addEventListener('hashchange', show);
  mobile.addEventListener('change', show);
  show();
  board.dataset.ready = '';
}
const board = document.querySelector<HTMLElement>('[data-dashboard]');
if (board) enhanceDashboards(board);
export {};
