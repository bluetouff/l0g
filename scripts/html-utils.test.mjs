import assert from 'node:assert/strict';
import test from 'node:test';
import { removeHtmlElementBlocks, scanHtmlElements, stripHtmlTags } from '../src/lib/html-utils.ts';
import { assertLocalForms } from './form-security.mjs';

test('le scanner ignore le faux HTML contenu dans script et lit les attributs cités', () => {
  const html = `<meta http-equiv='Content-Security-Policy' content="script-src 'self'">
    <script>const fake = '<a href="/jamais/">'; const almost = '</scriptx>';</script><a href='/vrai/' data-x=ok>vrai</a>`;
  const elements = scanHtmlElements(html);
  assert.equal(elements.filter((element) => element.name === 'a').length, 1);
  assert.equal(elements.find((element) => element.name === 'a').attributes.get('href'), '/vrai/');
  assert.match(elements.find((element) => element.name === 'script').body, /jamais/);
  assert.equal(elements.find((element) => element.name === 'meta').attributes.get('http-equiv'), 'Content-Security-Policy');
});

test('le texte brut retire les balises complètes sans avaler les comparaisons', () => {
  assert.equal(stripHtmlTags('1 < 2 <strong title=">">solide</strong>'), '1 < 2  solide ');
  assert.doesNotMatch(stripHtmlTags('<scr<script>ipt>contenu</scr</script>ipt>'), /<script/i);
  assert.equal(removeHtmlElementBlocks('avant<figure><svg><text>x</text></svg></figure>après', 'figure'), 'avant après');
});

test('les commentaires et balises mal fermées ne créent pas de faux éléments', () => {
  const elements = scanHtmlElements('<!-- <script>alert(1)</script> --><a href="/ok/">ok');
  assert.deepEqual(elements.map((element) => element.name), ['a']);
  assert.equal(stripHtmlTags('x<!-- secret -->y'), 'x y');
});

test('formulaires locaux hors réseau, recherche FR et EN en GET', () => {
  for (const action of ['/recherche/', '/en/search/']) {
    assertLocalForms('page', scanHtmlElements(`
      <form class="site-search compact" role="search" method="get" action="${action}"><input type="search" name="q"></form>
      <form autocomplete="off" method="dialog"><textarea></textarea><button type="submit">OK</button></form>
    `));
  }
});

test('la publication refuse un envoi implicite ou une méthode de formulaire remplacée', () => {
  for (const form of [
    '<form autocomplete="off">',
    '<form method="dialog">',
    '<form method="dialog" autocomplete="off" action="/">',
    '<form method="get" class="site-search" role="search" action="/">',
    '<form method="dialog" autocomplete="off" onsubmit="">',
    '<button formmethod="get">',
    '<input type="submit" formaction="/">',
  ]) {
    assert.throws(() => assertLocalForms('page', scanHtmlElements(form)), /^Error: page:/);
  }
});
