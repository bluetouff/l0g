import { readFile, writeFile } from 'node:fs/promises';
import postcss from 'postcss';

const stylesheetPattern = /<link rel="stylesheet" href="(\/_astro\/[^"?#]+\.css)">/g;

// The home has neither a Markdown body nor Pagefind results. Keep their shared
// styles on every other route, without transferring them in the home document.
export function homeCriticalCss(css, html) {
  const root = postcss.parse(css);
  // Tailwind sees the whole corpus, including dates like end-2026. Only trim
  // standalone utilities on the static front page. Preserve state classes,
  // responsive/escaped selectors, mixed rules and all component styles.
  if (html) {
    const classes = new Set(Array.from(html.matchAll(/\bclass=["']([^"']*)["']/g), m => m[1].split(/\s+/)).flat());
    const states = new Set(['hidden', 'visible', 'invisible', 'collapse', 'block', 'grid', 'flex', 'fixed', 'absolute', 'relative', 'static', 'inline', 'inline-block']);
    root.walkAtRules('layer', layer => {
      if (layer.params !== 'utilities') return;
      layer.walkRules(rule => {
        const utility = rule.selector.match(/^\.([a-z][a-z0-9-]*)$/)?.[1];
        if (utility && !states.has(utility) && !classes.has(utility)) rule.remove();
      });
    });
  }
  root.walkRules(rule => {
    // These elements are rendered statically. Keep mixed selectors and any variant in use.
    if (html && rule.selectors?.every(selector => {
      const marker = selector.match(/^\.(glyph-[a-z]+|instrument-plate|link-term|english-header|hero-mark)\b/)?.[1];
      return marker && !html.includes(marker);
    })) {
      rule.remove();
      return;
    }
    if (rule.selectors?.every(selector => /\.prose\b|\.pagefind-ui(?:\b|__)|\.pf-(?:search|page)\b/.test(selector))) rule.remove();
  });
  root.walkAtRules(rule => { if (rule.nodes?.length === 0) rule.remove(); });
  return root.toString();
}

// Tailwind emits initial values for every utility in the corpus. After pruning
// the home utilities, retain registrations used by ANY sheet or inline style.
export function trimHomeDefaults(styles, html) {
  const sources = [html, ...styles.values()].join('\n');
  const used = new Set(Array.from(sources.matchAll(/var\(\s*(--tw-[\w-]+)/g), match => match[1]));
  const unused = name => /^--tw-[a-z0-9-]+$/.test(name) && !used.has(name);
  for (const [href, css] of styles) {
    if (!css.includes('--tw-')) continue;
    const root = postcss.parse(css);
    root.walkAtRules('property', rule => {
      if (unused(rule.params)) rule.remove();
    });
    root.walkAtRules('layer', layer => {
      if (layer.params === 'properties') layer.walkDecls(decl => {
        if (unused(decl.prop)) decl.remove();
      });
    });
    styles.set(href, root.toString());
  }
}

export async function inlineHomeStylesheetLinks(dir) {
  const homeUrl = new URL('index.html', dir);
  const html = await readFile(homeUrl, 'utf8');
  if (/class="[^"]*\b(?:prose|pagefind-ui|pf-search|pf-page)\b/.test(html)) throw new Error('La home contient du contenu nécessitant les styles éditoriaux ou de recherche');
  const hrefs = [...html.matchAll(stylesheetPattern)].map((match) => match[1]);

  if (!hrefs.length) return { count: 0, bytes: 0 };

  const styles = new Map(await Promise.all([...new Set(hrefs)].map(async (href) => {
    const css = await readFile(new URL(`.${href}`, dir), 'utf8');
    return [href, homeCriticalCss(css, html).replace(/<\/style/gi, '<\\/style')];
  })));

  trimHomeDefaults(styles, html);
  let bytes = 0;
  const output = html.replace(stylesheetPattern, (_link, href) => {
    const css = styles.get(href);
    if (typeof css !== 'string') throw new Error(`Feuille critique introuvable : ${href}`);
    bytes += Buffer.byteLength(css);
    return `<style>${css}</style>`;
  });

  await writeFile(homeUrl, output);
  return { count: hrefs.length, bytes };
}

export default function inlineHomeStyles() {
  return {
    name: 'l0g-inline-home-styles',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const result = await inlineHomeStylesheetLinks(dir);
        if (!result.count) throw new Error('Aucune feuille critique trouvée sur la home');
        logger.info(`${result.count} feuilles critiques intégrées à la home (${result.bytes} octets)`);
      },
    },
  };
}
