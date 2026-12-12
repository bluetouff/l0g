// Seule la recherche du site doit envoyer un formulaire par HTTP.
// Sans dialogue parent, method="dialog" garde la saisie locale même sans JS.
export function assertLocalForms(file, elements) {
  for (const { name, attributes } of elements) {
    if ((name === 'button' || name === 'input') &&
        (attributes.has('formmethod') || attributes.has('formaction'))) {
      throw new Error(`${file}: destination ou méthode imposée par un contrôle`);
    }
    if (name !== 'form') continue;
    if (attributes.has('onsubmit')) {
      throw new Error(`${file}: gestionnaire de formulaire inline interdit`);
    }
    const method = attributes.get('method');
    if (method === 'get' && attributes.get('role') === 'search' &&
        (attributes.get('class') || '').split(/\s+/).includes('site-search') &&
        ['/recherche/', '/en/search/'].includes(attributes.get('action'))) continue;
    if (method !== 'dialog' || attributes.has('action') || attributes.get('autocomplete') !== 'off') {
      throw new Error(`${file}: le formulaire doit conserver la saisie en local`);
    }
  }
}
