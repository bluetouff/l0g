import { isReadingPath } from './reading-position.ts';
import { validFigureAnchor } from './reader-workspace.ts';

export const licence = 'https://creativecommons.org/licenses/by/4.0/';

export function figureReference(path: string, anchor: string, title: string, article: string, date: string, source?: string) {
  const reusable = Boolean(source?.trim()) && /^fig-[a-z0-9-]{1,60}$/.test(anchor);
  if (!isReadingPath(path) || (!reusable && !validFigureAnchor(anchor))
      || !/^\d{4}-\d{2}-\d{2}$/.test(date) || !title.trim() || !article.trim()) {
    throw new Error('Invalid figure reference');
  }
  const url = new URL(path, 'https://l0g.fr');
  url.hash = anchor;
  const credit = `Olivier Laurelli / l0g.fr · ${date}`;
  const attribution = reusable ? `\n${source} · CC BY 4.0 · ${licence}` : '';
  return { url: url.href, credit, reusable, text: `${title}\n${article}\n${credit}${attribution}\n${url.href}` };
}

// Only simple, self-contained drawings can be exported. Never ship SVG markup
// or active content in a reader's copy of an illustration.
export function exportableNode(tag: string, attributes: Iterable<{ name: string; value: string }>) {
  if (!['svg','title','desc','rect','text','line','circle','path'].includes(tag)) return false;
  for (const { name, value } of attributes) {
    if (!/^(?:xmlns|viewBox|preserveAspectRatio|id|role|aria-labelledby|data-(?:panel|figure|rate)|x[12]?|y[12]?|cx|cy|rx|r|width|height|d|stroke-width|fill|stroke|font-(?:size|weight|family)|text-anchor)$/.test(name)) return false;
    if ((name === 'stroke' || name === 'fill') && !/^(?:none|#[a-f\d]{3,8})$/i.test(value)) return false;
  }
  return true;
}
