import { parseFragment, type DefaultTreeAdapterMap } from 'parse5';

type Node = DefaultTreeAdapterMap['childNode'];
type Element = DefaultTreeAdapterMap['element'];
const shapes = ['rect', 'path', 'line', 'circle', 'polyline', 'polygon', 'ellipse', 'text', 'tspan', 'g'] as const;
type Shape = typeof shapes[number];
export type Drawing = { tag: Shape; attrs: Record<string, string>; children: (Drawing | string)[] };
const geometry = /^(?:x[12]?|y[12]?|c[xy]|r[xy]?|d[xy]?|points|width|height|opacity|transform|text-anchor|font-(?:size|weight|variant-numeric)|(?:stroke|fill)-opacity|stroke-(?:width|linecap|linejoin|dasharray))$/;
const paint = /^(?:none|currentColor|#[a-f\d]{3,8}|var\(--color-[a-z0-9-]+(?:,\s*#[a-f\d]{3,8})?\))$/i;

function children(el: Element) {
  return el.childNodes.filter((n): n is Element => 'tagName' in n);
}
function text(node: Node): string {
  if ('value' in node) return node.value;
  return 'childNodes' in node ? node.childNodes.map(text).join('') : '';
}

// Return a drawing model, never a fragment of HTML from the article. In particular
// no URL, selector, event, reference, namespace or article id crosses into the page.
function drawing(el: Element, depth = 0): Drawing | null {
  if (!shapes.some(tag => tag === el.tagName) || depth > 6) return null;
  const attrs: Record<string, string> = {};
  for (const { name, value } of el.attrs) {
    if (name.startsWith('data-') || name === 'aria-hidden' || name === 'font-family') continue;
    if (name === 'fill' || name === 'stroke') {
      if (!paint.test(value)) return null;
    } else if (!geometry.test(name) || !/^[a-zA-Z0-9 ,.%()+-]+$/.test(value) || /url/i.test(value)) {
      return null;
    }
    attrs[name] = value;
  }
  const parts: Drawing['children'] = [];
  for (const node of el.childNodes) {
    if ('value' in node && (el.tagName === 'text' || el.tagName === 'tspan')) parts.push(node.value);
    if ('tagName' in node) {
      const child = drawing(node, depth + 1);
      if (!child) return null;
      parts.push(child);
    }
  }
  return { tag: el.tagName as Shape, attrs, children: parts };
}

export function archiveFigure(body: string, preferred = 'figure-01') {
  const candidates = Array.from(body.matchAll(/<figure\b[^>]*\bid="([a-zA-Z][\w-]{0,80})"[^>]*>[\s\S]*?<\/figure>/g));
  candidates.sort((a, b) => Number(b[1] === preferred) - Number(a[1] === preferred));
  for (const [source, id] of candidates) {
    if (source.length > 14000 || !source.includes('<svg')) continue;
    const [figure] = parseFragment(source).childNodes;
    if (!figure || !('tagName' in figure) || !figure.attrs.some(a => a.name === 'id' && a.value === id)) continue;
    const [svg, caption, extra] = children(figure);
    if (svg?.tagName !== 'svg' || caption?.tagName !== 'figcaption' || extra) continue;
    const box = svg.attrs.find(a => a.name === 'viewBox')?.value;
    if (!box || !/^0 0 \d+ \d+$/.test(box)) continue;
    const [, , width, height] = box.split(' ').map(Number);
    if (width < 240 || width > 540 || height < 110 || height > width * .92) continue;
    const [title, desc, ...nodes] = children(svg);
    if (title?.tagName !== 'title' || desc?.tagName !== 'desc' || !nodes.length) continue;
    const parts = nodes.map(node => drawing(node));
    if (parts.some(node => !node)) continue;
    const note = text(caption).replace(/\s+/g, ' ').trim().replace(/(?: (?:· )?(?:S\d+|\[S\d+\]))+\.?$/, '');
    if (!note || note.length > 360) continue;
    return { id, box, title: text(title), description: text(desc), note, parts: parts as Drawing[] };
  }
}
