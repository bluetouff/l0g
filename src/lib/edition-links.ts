type Alternate = { hreflang: string; href: string };

/** Use the same translation as the page metadata, never a third-party URL. */
export function editionPath(links: Alternate[], language: 'en' | 'fr', site?: URL): string {
  const home = language === 'en' ? '/en/' : '/';
  const base = site ?? new URL('https://l0g.fr');
  for (const link of links) {
    if (link.hreflang !== language || !URL.canParse(link.href, base)) continue;
    const url = new URL(link.href, base);
    if (url.protocol !== base.protocol || url.origin !== base.origin || url.username || url.password) continue;
    if (!url.pathname.startsWith('/') || url.pathname.startsWith('//')) continue;
    if (url.pathname.startsWith('/en/') === (language === 'en')) return url.pathname;
  }
  return home;
}

export function pairedPages(fr: string, en: string, site?: URL) {
  const base = site ?? new URL('https://l0g.fr');
  const french = new URL(fr, base).href;
  return [
    { hreflang: 'fr', href: french },
    { hreflang: 'en', href: new URL(en, base).href },
    { hreflang: 'x-default', href: french },
  ];
}
