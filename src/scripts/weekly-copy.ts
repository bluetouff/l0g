for (const button of document.querySelectorAll<HTMLButtonElement>('[data-copy-value][hidden]')) {
  const label = button.querySelector<HTMLElement>('[data-copy-label]');
  const value = button.dataset.copyValue;
  if (!label || !value) continue;
  const english = document.documentElement.lang === 'en';
  const original = label.textContent;
  let timeout: number;
  button.hidden = false;
  button.addEventListener('click', async () => {
    window.clearTimeout(timeout);
    try {
      await navigator.clipboard.writeText(value);
      label.textContent = english ? 'Copied' : 'Copié';
    } catch {
      const source = button.closest('.credit,.format-item')?.querySelector('.credit-text,pre');
      const selection = window.getSelection();
      if (source && selection) {
        selection.selectAllChildren(source);
        label.textContent = english ? 'Selected · Ctrl+C / ⌘C' : 'Sélectionné · Ctrl+C / ⌘C';
      } else {
        label.textContent = english ? 'Copy unavailable' : 'Copie indisponible';
      }
    }
    timeout = window.setTimeout(() => { label.textContent = original; }, 2500);
  });
}
