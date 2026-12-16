import { exportableNode, figureReference, licence } from '../lib/figure-citation.ts';

function element<K extends keyof HTMLElementTagNameMap>(tag: K, text = '', className = '') {
  const node = document.createElement(tag);
  node.textContent = text;
  node.className = className;
  return node;
}

async function png(svg: SVGSVGElement, credit: string, source: string) {
  const { width, height } = svg.viewBox.baseVal;
  if (!(width >= 200 && width <= 1200 && height >= 100 && height <= 1400)) throw new Error();
  const copy = svg.cloneNode(true) as SVGSVGElement;
  // Drop responsive page styles. The approved drawings carry their own colours.
  const mono = copy.style.fontFamily.includes('monospace');
  copy.removeAttribute('style');
  if (mono) copy.setAttribute('font-family', 'monospace');
  for (const node of [copy, ...copy.querySelectorAll('*')]) {
    if (node.namespaceURI !== 'http://www.w3.org/2000/svg' || !exportableNode(node.localName, node.attributes)) throw new Error();
  }
  copy.setAttribute('width', String(width * 2));
  copy.setAttribute('height', String(height * 2));
  const image = new Image();
  image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(copy));
  await image.decode();
  const canvas = element('canvas');
  canvas.width = width * 2;
  canvas.height = height * 2 + 96;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error();
  ctx.fillStyle = '#0c0d10';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(image, 0, 0);
  ctx.font = '20px sans-serif';
  ctx.fillStyle = '#f5f6f8';
  ctx.fillText(source, 28, height * 2 + 32, canvas.width - 56);
  ctx.fillStyle = '#5eead4';
  ctx.fillText(credit + ' · CC BY 4.0', 28, height * 2 + 66, canvas.width - 56);
  const data = canvas.toDataURL('image/png');
  if (!data.startsWith('data:image/png;base64,')) throw new Error();
  return data;
}

function embed(data: string, alt: string, ref: ReturnType<typeof figureReference>, source: string) {
  const figure = element('figure');
  const img = element('img');
  img.src = data;
  img.alt = alt;
  img.style.cssText = 'max-width:100%;height:auto';
  const caption = element('figcaption');
  const link = element('a', ref.credit);
  link.href = ref.url;
  const rights = element('a', 'CC BY 4.0');
  rights.href = licence;
  rights.rel = 'license';
  caption.append(link, ' · ', source, ' · ', rights);
  figure.append(img, caption);
  return figure.outerHTML;
}

export function openCitation(row: HTMLElement, article: HTMLElement, en: boolean) {
  if (document.querySelector('dialog[open]')) return;
  const tr = (fr: string, english: string) => en ? english : fr;
  const figure = row.nextElementSibling;
  const svg = figure instanceof SVGSVGElement ? figure : figure?.querySelector('svg');
  const title = svg?.querySelector('title')?.textContent?.trim() || svg?.getAttribute('aria-label') || row.querySelector('span')!.textContent!;
  const source = figure?.matches('figure[id][data-reuse-source]') ? figure.getAttribute('data-reuse-source')?.trim() : '';
  const ref = figureReference(article.dataset.readerPath!, source ? figure!.id : row.id, title,
    article.dataset.readerTitle!, article.dataset.readerDate!, source);
  const dialog = element('dialog', '', 'at-dialog');
  const head = element('div', '', 'at-dialog-header');
  const heading = element('h2', title);
  heading.id = 'figure-citation-title';
  dialog.setAttribute('aria-labelledby', heading.id);
  const controls = element('div', '', 'at-zoom-controls');
  const preview = element('div', '', 'at-dialog-content');
  const status = element('p');
  status.setAttribute('role', 'status');
  const fallback = element('textarea', '', 'at-copy-fallback');
  fallback.hidden = fallback.readOnly = true;
  fallback.setAttribute('aria-label', tr('Texte à copier', 'Text to copy'));

  function button(label: string, action: () => void) {
    const node = element('button', label, 'at-action');
    node.type = 'button';
    node.onclick = action;
    return node;
  }
  async function copy(value: string) {
    fallback.hidden = true;
    try {
      await navigator.clipboard.writeText(value);
      status.textContent = tr('Copié dans le presse-papiers.', 'Copied to clipboard.');
    } catch {
      fallback.value = value;
      fallback.hidden = false;
      fallback.focus();
      fallback.select();
      status.textContent = tr('Copiez le texte sélectionné.', 'Copy the selected text.');
    }
  }

  head.append(heading, button(tr('Fermer', 'Close'), () => dialog.close()));
  const details = element('p', article.dataset.readerTitle);
  const link = element('a', ref.credit);
  link.href = ref.url;
  details.append(element('br'), link);
  if (ref.reusable && source) {
    const rights = element('a', 'CC BY 4.0');
    rights.href = licence;
    rights.rel = 'license';
    details.append(element('br'), source, ' · ', rights);
  }
  preview.append(details);
  controls.append(
    button(tr('Copier la référence', 'Copy citation'), () => copy(ref.text)),
    button(tr('Copier le lien', 'Copy link'), () => copy(ref.url)),
  );
  if (typeof navigator.share === 'function') {
    controls.append(button(tr('Partager', 'Share'), async () => {
      try { await navigator.share({ title, text: title, url: ref.url }); }
      catch (error) {
        if (!(error instanceof DOMException && error.name === 'AbortError')) await copy(ref.url);
      }
    }));
  }
  dialog.append(head, preview, controls, status, fallback);
  dialog.addEventListener('close', () => dialog.remove(), { once: true });
  document.body.append(dialog);
  dialog.showModal();

  if (!ref.reusable || !source || !svg) return;
  const note = element('small', tr('Créditez l’auteur et signalez les modifications. Les sources tierces conservent leurs droits.',
    'Credit the author and indicate changes. Third-party sources retain their rights.'));
  dialog.append(note);
  void png(svg, ref.credit, source).then(data => {
    const download = element('a', tr('Télécharger le PNG', 'Download PNG'), 'at-action');
    download.href = data;
    download.download = `l0g-${article.dataset.readerPath!.split('/').at(-2)}-${figure!.id}.png`;
    const description = svg.querySelector('desc')?.textContent?.trim();
    const alt = description ? title + '. ' + description : title;
    controls.append(download, button(tr('Copier le code HTML', 'Copy embed code'), () => copy(embed(data, alt, ref, source))));
  }).catch(() => {
    note.textContent = tr('Image indisponible. Vous pouvez citer le graphique par son lien.', 'Image unavailable. You can still cite the figure by linking to it.');
  });
}
