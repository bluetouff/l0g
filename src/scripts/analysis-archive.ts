function enhance(root: HTMLElement) {
  const narrow = matchMedia('(max-width: 880px)');
  const en = root.dataset.lang === 'en';
  const side = root.querySelector<HTMLElement>('.archive-side')!;
  const related = root.querySelector<HTMLElement>('[data-after]');
  const rows = root.querySelectorAll<HTMLElement>('.archive-row, [data-discovery-results] > [data-discovery-card]');
  const panels = Array.from(side.querySelectorAll<HTMLElement>('.archive-panel'));
  const gallery = side.querySelector<HTMLElement>('.archive-panels');
  const dialog = root.querySelector<HTMLDialogElement>('.archive-dialog');
  if (!dialog?.showModal || !gallery) return;
  const detail = dialog.querySelector<HTMLElement>('[data-detail]')!;
  const zoom = dialog.querySelector<HTMLButtonElement>('[data-zoom]')!;
  const stepper = side.querySelector<HTMLElement>('.archive-steps');
  if (stepper) stepper.hidden = false;
  const controls = panels.map(panel => {
    const link = root.querySelector<HTMLAnchorElement>('[data-chart="' + panel.dataset.position + '"]')!;
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-controls', panel.id);
    button.append(...link.childNodes);
    link.replaceWith(button);
    return { button, label: button.querySelector('span')!, initial: button.textContent!.trim() };
  });
  let current = 0;
  let enlarged = 0;

  function select(index: number) {
    current = index;
    panels.forEach((panel, i) => {
      const active = i === current;
      panel.hidden = !active;
      const { button, label, initial } = controls[i];
      button.setAttribute(narrow.matches ? 'aria-expanded' : 'aria-pressed', String(active));
      button.removeAttribute(narrow.matches ? 'aria-pressed' : 'aria-expanded');
      label.textContent = !active ? initial : narrow.matches
        ? (en ? 'Hide chart' : 'Masquer le graphique') : (en ? 'Enlarge chart' : 'Agrandir le graphique');
      button.setAttribute('aria-label', label.textContent + ' · ' + panel.querySelector('title')?.textContent);
    });
    const counter = side.querySelector('[data-counter]');
    if (counter) counter.textContent = (index + 1) + '/' + panels.length;
  }

  const layout = () => {
    if (dialog.open) dialog.close();
    if (related) {
      const row = rows[Number(related.dataset.after)];
      if (narrow.matches && row) row.append(related);
      else side.prepend(related);
    }
    panels.forEach((panel, i) => {
      if (narrow.matches) controls[i].button.after(panel);
      else gallery.append(panel);
    });
    root.classList.add('archive-ready');
    select(Math.max(0, current));
  };

  function setZoom(on: boolean) {
    const pan = detail.querySelector<HTMLElement>('.archive-pan')!;
    pan.classList.toggle('zoomed', on);
    pan.tabIndex = on ? 0 : -1;
    pan.scrollLeft = pan.scrollTop = 0;
    zoom.setAttribute('aria-pressed', String(on));
    zoom.textContent = on ? 'Zoom −' : 'Zoom +';
  }
  const showDetail = (index: number) => {
    enlarged = index;
    const copy = panels[index].cloneNode(true) as HTMLElement;
    copy.removeAttribute('id');
    copy.hidden = false;
    copy.querySelector('.archive-chart-heading')?.remove();
    detail.replaceChildren(copy);
    dialog.querySelector('h2')!.textContent = copy.querySelector('title')!.textContent;
    const counter = dialog.querySelector('[data-counter]');
    if (counter) counter.textContent = (index + 1) + '/' + panels.length;
    setZoom(false);
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
  };
  const reveal = (index: number) => {
    const box = gallery.getBoundingClientRect();
    if (box.top < 0 || box.height > innerHeight - 80 || box.top > innerHeight - 100) {
      showDetail(index);
    } else if (box.bottom > innerHeight - 10) {
      window.scrollBy(0, box.bottom - innerHeight + 10);
    }
  };

  panels.forEach((panel, i) => {
    const enlarge = panel.querySelector<HTMLButtonElement>('.archive-enlarge')!;
    enlarge.hidden = false;
    enlarge.onclick = () => showDetail(i);
    const { button } = controls[i];
    button.onclick = () => {
      if (narrow.matches) {
        const y = button.getBoundingClientRect().top;
        select(current === i ? -1 : i);
        const delta = button.getBoundingClientRect().top - y;
        const overflow = Math.max(0, panel.getBoundingClientRect().bottom - delta - innerHeight + 12);
        window.scrollBy(0, delta + Math.min(Math.max(0, y - 10), overflow));
      } else if (current === i) showDetail(i);
      else { select(i); reveal(i); }
    };
  });
  const next = (index: number, step: number) => (index + step + panels.length) % panels.length;
  for (const button of root.querySelectorAll<HTMLButtonElement>('[data-step]')) {
    button.onclick = () => {
      const step = Number(button.dataset.step);
      if (dialog.open) showDetail(next(enlarged, step));
      else { select(next(current, step)); reveal(current); }
    };
  }
  zoom.onclick = () => setZoom(zoom.getAttribute('aria-pressed') !== 'true');
  dialog.querySelector<HTMLButtonElement>('[data-close]')!.onclick = () => dialog.close();
  dialog.addEventListener('keydown', event => {
    if (event.target instanceof Element && event.target.closest('.zoomed')) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showDetail(next(enlarged, event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  dialog.addEventListener('close', () => detail.replaceChildren());
  narrow.addEventListener('change', layout);
  layout();
}

const archive = document.querySelector<HTMLElement>('[data-archive]');
if (archive) enhance(archive);
