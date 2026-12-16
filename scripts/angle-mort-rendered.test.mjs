import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { fromHtml } from 'hast-util-from-html';
import { toText } from 'hast-util-to-text';
import { experimentView } from '../src/lib/angle-mort-view.mjs';

const experiments = {
  gaz: {
    fr: '/posts/gaz-europe-capacite-soutirage/',
    en: '/en/analysis/europe-gas-storage-withdrawal-capacity/',
    initial: [30, 100], choices: [80, 60, 30], ranges: [[10, 180, 1]],
    sources: { S06: 'https://aegis.acer.europa.eu/chest/dataitems/1320/view' },
  },
  yen: {
    fr: '/guides/lire-le-carry-trade/',
    en: '/en/guides/read-the-carry-trade/',
    initial: [5, 10], choices: [], ranges: [[-10, 10, 0.1], [1, 20, 1]],
    sources: {},
  },
  ia: {
    fr: '/posts/nvidia-credit-oracle-amazon/',
    en: '/en/analysis/nvidia-oracle-amazon-payment-terms/',
    initial: [364, 365], choices: [0, 30, 90, 180, 364], ranges: [[0, 694, 1]],
    sources: {
      S01: 'https://live.euronext.com/en/financial-news/nvidia-offers-amazon-year-pay-ai-chips-ft-reports',
      S11: 'https://www.sec.gov/Archives/edgar/data/1045810/000104581026000101/nvda-20261025.htm',
      S12: 'https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm',
    },
  },
};

function elements(root, skipHidden = false) {
  const result = [];
  function visit(node) {
    if (skipHidden && node.properties?.hidden) return;
    if (node.type === 'element') result.push(node);
    node.children?.forEach(visit);
  }
  visit(root);
  return result;
}

function page(path) {
  return fromHtml(readFileSync(`dist${path}index.html`, 'utf8'));
}

function unique(nodes, match, description) {
  const found = nodes.filter(match);
  assert.equal(found.length, 1, description);
  return found[0];
}

function hasLink(nodes, href) {
  return nodes.some(n => n.tagName === 'a' && n.properties.href === href && toText(n).trim());
}

for (const [lang, catalogue] of [['fr', '/outils/'], ['en', '/en/tools/']]) {
  for (const [kind, spec] of Object.entries(experiments)) {
    const path = spec[lang];
    test(`Angle mort ${path}`, () => {
      const root = page(path);
      const nodes = elements(root);
      const id = 'angle-mort-' + kind;
      const section = unique(nodes, n => n.properties.id === id, id);
      assert.equal(section.tagName, 'section');
      assert.ok(section.properties.className.includes('angle-mort'));
      assert.equal(section.properties.dataExperiment, kind);
      assert.equal(section.properties.lang, lang);
      assert.deepEqual(section.properties.ariaLabelledBy, [id + '-question']);
      unique(nodes, n => n.properties.id === id + '-question', 'Question');
      const displayed = elements(root, true);
      assert.ok(displayed.includes(section), 'Experiment is present without JavaScript');
      const intro = displayed.slice(0, displayed.indexOf(section));
      assert.ok(hasLink(intro, path + '#' + id) || hasLink(intro, '#' + id), 'Page shortcut');
      assert.ok(hasLink(elements(page(catalogue), true), path + '#' + id), catalogue);

      const visible = elements(section, true);
      assert.ok(!visible.some(n => ['input', 'button', 'select'].includes(n.tagName)), 'Controls require JavaScript');
      unique(visible, n => n.properties.ariaLive === 'polite', 'Live results');
      unique(visible, n => n.tagName === 'summary', 'Method disclosure');
      const { text, tone } = experimentView(kind, lang, ...spec.initial);
      for (const [key, value] of Object.entries(text)) {
        const field = unique(visible, n => n.properties.dataAmText === key, key);
        assert.equal(toText(field).replace(/\s+/gu, ' ').trim(), value.replace(/\s+/gu, ' '), key);
      }
      for (const [key, value] of Object.entries(tone)) {
        const markers = visible.filter(n => n.properties.dataAmTone === key);
        assert.ok(markers.length && markers.every(n => n.properties.dataTone === value), key);
      }

      const controls = elements(section);
      unique(controls, n => n.tagName === 'button' && n.properties.type === 'button', 'Reset');
      const inputs = controls.filter(n => n.tagName === 'input').map(n => n.properties);
      const radios = inputs.filter(p => p.type === 'radio');
      const sliders = inputs.filter(p => p.type === 'range');
      assert.deepEqual(radios.map(p => p.value), spec.choices.map(String));
      assert.deepEqual(sliders.map(p => [p.min, p.max, p.step]), spec.ranges.map(r => r.map(String)));
      assert.deepEqual(inputs.filter(p => p.type === 'range' || p.checked).map(p => p.value), spec.initial.map(String));
      for (const slider of sliders) assert.equal(slider.ariaValueText, text[slider.name]);

      for (const [ref, url] of Object.entries(spec.sources)) {
        const sourceId = 'source-' + ref;
        assert.ok(hasLink(visible, '#' + sourceId), sourceId);
        const source = unique(nodes, n => n.properties.id === sourceId, sourceId);
        assert.ok(hasLink(elements(source), url), url);
      }
      if (kind === 'yen') assert.ok(hasLink(nodes, lang === 'fr' ? '/methodologie/yen-carry/' : '/en/methodology/yen-carry/'));
    });
  }
}
