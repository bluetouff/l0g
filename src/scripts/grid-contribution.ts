import { grid, scenario } from '../lib/grid-contribution';

const range = document.querySelector<HTMLInputElement>('#field-mw');
if (range) {
  const panel = range.closest('figure')!;
  const en = document.documentElement.lang === 'en';
  const format = new Intl.NumberFormat(en ? 'en-GB' : 'fr-FR', {
    style: 'currency', currency: 'EUR', maximumFractionDigits: 0,
  });
  const mw = panel.querySelector<HTMLElement>('[data-mw]')!;
  const euros = panel.querySelector<HTMLElement>('[data-euros]')!;
  const detail = panel.querySelector<HTMLElement>('[data-formula]')!;
  const fill = panel.querySelector('rect[data-fill]')!;
  const update = () => {
    const current = scenario(range.valueAsNumber);
    mw.textContent = current.mw + ' MW';
    euros.textContent = format.format(current.euros);
    detail.textContent = current.remaining + ' MW × ' + format.format(grid.perMW) + '/MW';
    fill.setAttribute('width', String(current.mw - grid.requests));
    range.setAttribute('aria-valuetext', current.mw + ' MW');
  };
  range.addEventListener('input', update);
  update();
  range.hidden = false;
}
