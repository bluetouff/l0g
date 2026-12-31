export type Mode = 'circuit' | 'register' | 'timeline';
export function atlasModes(root: HTMLElement, change: (mode: Mode) => void) {
  const group = root.querySelector<HTMLElement>('[data-modes]')!;
  const buttons = [...group.querySelectorAll<HTMLButtonElement>('[data-mode]')];
  const show = (mode: Mode) => {
    root.dataset.mode = mode;
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.mode === mode));
    for (const item of root.querySelectorAll<HTMLElement>('[data-pane]')) {
      item.hidden = !item.dataset.pane!.split(' ').includes(mode);
    }
  };
  for (const button of buttons)
    button.addEventListener('click', () => {
      const mode = button.dataset.mode;
      if (mode === 'circuit' || mode === 'register' || mode === 'timeline') change(mode);
    });
  group.hidden = false;
  return show;
}
