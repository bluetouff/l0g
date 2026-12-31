#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import sharp from 'sharp';
import { publicationSocialCards } from '../src/config/publication-social.mjs';
import { englishPageSocialCards } from '../src/config/english-page-social.mjs';
import { cyberRecoveryEditions } from '../src/config/cyber-recovery-publication.mjs';
import { insurancePromiseEditions } from '../src/config/insurance-promise-publication.mjs';
import { cumcumEditions } from '../src/config/cumcum-publication.mjs';
import { ordinaryMachinesEditions } from '../src/config/ordinary-machines-publication.mjs';
import { nvidiaEditions } from '../src/config/nvidia-publication.mjs';
import { nvidiaVolumeTwoEditions } from '../src/config/nvidia-volume-two-publication.mjs';
import { cubaGrabEditions } from '../src/config/cuba-grab-publication.mjs';
import { dependenceEditions } from '../src/config/dependence-publication.mjs';
import { shadowFleetEditions } from '../src/config/shadow-fleet-publication.mjs';
import { trumpWarChestEditions } from '../src/config/trump-war-chest-publication.mjs';
import { aiCreditorsEditions } from '../src/config/ai-creditors-publication.mjs';
import { encryptionBackdoorEditions } from '../src/config/encryption-backdoor-publication.mjs';
import { runDerivedTask } from './derived-assets-cache.mjs';
import { epubDerivedTasks } from './epub-derived-catalog.mjs';
import { epubDependencyClosure } from './epub-dependencies.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const publicPath = (name) => `public${name}`;
const covers = ['eau-electricite', 'water-electricity', 'euro-numerique', 'digital-euro'];
const coverOutputs = covers.flatMap((name) => [
  ...[320, 640, 960].map((width) => `public/publications/${name}-cover-${width}.webp`),
  `public/publications/${name}-cover.jpg`, `public/publications/${name}-cover-social.jpg`,
]);
const artworkOutputs = [
  ...Object.values(aiCreditorsEditions), ...Object.values(nvidiaEditions), ...Object.values(nvidiaVolumeTwoEditions), ...Object.values(cyberRecoveryEditions), ...Object.values(insurancePromiseEditions), ...Object.values(cumcumEditions), ...Object.values(ordinaryMachinesEditions), ...Object.values(encryptionBackdoorEditions),
].map((book) => `src/epub-assets/${book.directory}-cover.png`);
artworkOutputs.push(...cubaGrabEditions.fr.chapters.map(chapter => publicPath(chapter.thumbnail)));
const artworkPrefixes = [
  'cyber-recovery', 'insurance-promise', 'cumcum', 'ordinary-machines', 'encryption-backdoor',
  'nvidia', 'nvidia-volume-two', 'ai-creditors', 'shadow-fleet', 'trump-war-chest', 'dependence', 'cuba-grab',
];
const artworkGenerators = artworkPrefixes.map(prefix => `scripts/generate-${prefix}-artwork.mjs`);
const artworkCommand = artworkGenerators.map(generator => `node ${generator}`).join(' && ');
for (const prefix of artworkPrefixes) {
  artworkOutputs.push(`public/publications/${prefix}-publication-panorama.jpg`);
  for (const width of [640, 960, 1600]) artworkOutputs.push(`public/publications/${prefix}-publication-panorama-${width}.webp`);
  artworkOutputs.push(`public/publications/og/art/${prefix}-v1.jpg`);
}
for (const book of [...Object.values(cubaGrabEditions), ...Object.values(dependenceEditions), ...Object.values(trumpWarChestEditions), ...Object.values(shadowFleetEditions), ...Object.values(aiCreditorsEditions), ...Object.values(nvidiaEditions), ...Object.values(nvidiaVolumeTwoEditions), ...Object.values(cumcumEditions), ...Object.values(ordinaryMachinesEditions), ...Object.values(encryptionBackdoorEditions)]) {
  artworkOutputs.push(publicPath(book.cover));
  for (const width of [320, 640, 960]) artworkOutputs.push(publicPath(book.cover.replace('.jpg', `-${width}.webp`)));
}
const ogOutputs = [...new Set([
  'public/og',
  ...['home', 'default', 'manifeste', 'terminal', 'status', 'donnees', 'protocole-editorial', 'changelog-editorial', 'l-argent-d-epstein', 'epsteins-money'].map((name) => `public/og-${name}.png`),
  ...publicationSocialCards.map((card) => publicPath(card.image)),
  ...englishPageSocialCards.map((card) => publicPath(card.image)),
])].filter((name) => !name.startsWith('public/og/'));
const commonInputs = ['package.json', 'package-lock.json', 'scripts'];
const fonts = ['public/fonts', 'node_modules/@fontsource', 'node_modules/@fontsource-variable'];

// Broad inputs cover generators that consume project-wide content. Artwork
// reads a fixed set of source images and tracks executable imports separately.
export const derivedTasks = {
  icons: {
    script: 'icons:generate',
    inputs: [...commonInputs, 'public/favicon.svg'],
    outputs: ['public/favicon-32x32.png', 'public/apple-touch-icon.png', 'public/apple-touch-icon-precomposed.png', 'public/favicon.ico'],
  },
  artwork: {
    script: 'build:artwork:generate',
    inputs: ['package-lock.json', 'scripts/derived-assets.mjs', 'scripts/derived-assets-cache.mjs',
      'scripts/epub-dependencies.mjs', ...fonts,
      ...cubaGrabEditions.fr.chapters.map(chapter => publicPath(chapter.image)),
      'src/epub-assets/cuba-grab-cover-art.jpg', 'src/epub-assets/cuba-grab-panorama.jpg',
      'src/epub-assets/dependence-cover-art.jpg', 'src/epub-assets/dependence-panorama.jpg',
      'src/epub-assets/trump-war-chest-cover-art.jpg', 'src/epub-assets/trump-war-chest-panorama.jpg',
      'src/epub-assets/shadow-fleet-cover-art.jpg', 'src/epub-assets/shadow-fleet-panorama.jpg',
      'src/epub-assets/ai-creditors-cover-art.png', 'src/epub-assets/ai-creditors-publication-art.png',
      ...['nvidia', 'nvidia-volume-two', 'cyber-recovery', 'insurance-promise', 'cumcum', 'ordinary-machines', 'encryption-backdoor']
        .flatMap(name => [`src/epub-assets/${name}-cover-art.png`, `src/epub-assets/${name}-panorama.png`]),
    ],
    outputs: artworkOutputs,
  },
  og: {
    script: 'og:generate',
    inputs: [...commonInputs, ...fonts, 'src/config', 'src/content', 'public/publications/og/art', 'src/lib/weekly-social.ts', 'src/lib/weekly-presentation.ts', 'src/lib/article-social.mjs', 'src/lib/guide-social.mjs', 'public/illustrations'],
    outputs: ogOutputs,
    overrides: ['OUT', 'TITLE', 'SUBTITLE', 'EYEBROW', 'COMMAND', 'CHIPS', 'ACCENT', 'POSTS_DIR', 'OG_LANG', 'OUT_DIR'],
  },
  epub: {
    script: 'build:epub:generate',
    inputs: [...commonInputs, ...fonts, 'src/content', 'src/components', 'src/config', 'src/lib', 'src/assets', 'src/data', 'src/figures', 'src/styles', 'src/publication-text', 'src/epub-assets', 'src/epub', 'public/illustrations', 'public/infographies', 'public/styles', 'public/og', { path: 'public/publications', exclude: coverOutputs }],
    outputs: ['src/epub', { path: 'public/publications', exclude: [...coverOutputs, 'public/publications/og', ...ogOutputs.filter((name) => name.startsWith('public/publications/')), ...artworkOutputs.filter((name) => name.startsWith('public/publications/'))] }],
    overrides: ['REGENERATE_DIGITAL_EURO_COVER'],
  },
  covers: {
    script: 'build:cover-variants:generate',
    inputs: [...commonInputs, ...covers.map((name) => `public/publications/${name}-cover.png`)],
    outputs: coverOutputs,
  },
};

// These original source books are templates as well as packaging inputs. Other
// src/epub trees and publication derivatives are rewritten by this stage.
derivedTasks.epub.stableInputs = [
  ...derivedTasks.epub.inputs.filter((input) => input !== 'src/epub' && typeof input === 'string'),
  'src/epub/l-argent-d-epstein', 'src/epub/auditer-l-opacite',
];

function execute(command, args, options = {}) {
  const result = spawnSync(command, args, { cwd: ROOT, stdio: 'inherit', ...options });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`Derived asset command failed (${result.status ?? result.signal})`);
  return result;
}

export async function generateDerivedAssets(name) {
  if (!Object.hasOwn(derivedTasks, name)) throw new Error(`Unknown derived asset group: ${name}`);
  const task = derivedTasks[name];
  const packageJson = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
  const identity = {
    command: packageJson.scripts[task.script],
    runtime: process.versions, platform: process.platform, architecture: process.arch, sharp: sharp.versions,
    locale: Intl.DateTimeFormat().resolvedOptions(),
    zipOptions: name === 'epub' ? process.env.ZIPOPT ?? null : null,
  };
  if (name === 'epub') identity.zip = execute('zip', ['-v'], { stdio: 'pipe', encoding: 'utf8' }).stdout;
  if (name === 'epub') {
    const results = [];
    for (const group of epubDerivedTasks(ROOT)) {
      results.push(await runDerivedTask({
        root: ROOT, ...group,
        identity: { ...identity, generators: group.generators, books: group.books },
        cache: !task.overrides?.some((key) => process.env[key] !== undefined),
        run: () => {
          for (const generator of group.generators) execute(process.execPath, [generator]);
          execute(process.execPath, ['scripts/build-epub.mjs', ...group.books]);
        },
      }));
    }
    const reused = results.filter(result => result.cached).length;
    console.log(`[derived] epub: ${reused}/${results.length} groups reused; ${results.length - reused} regenerated`);
    return results;
  }
  // The fixed artwork inputs and outputs describe the known command only.
  // Custom npm commands and lifecycle hooks must generate fresh outputs.
  const artwork = name === 'artwork';
  const artworkCache = artwork && identity.command === artworkCommand
    && !['pre', 'post'].some(prefix => Object.hasOwn(packageJson.scripts, prefix + task.script));
  const inputs = artworkCache
    ? [...task.inputs, ...epubDependencyClosure(ROOT, artworkGenerators)]
    : task.inputs;
  await runDerivedTask({
    root: ROOT, name, inputs, outputs: task.outputs, stableInputs: task.stableInputs, identity,
    snapshot: artworkCache,
    // Keep existing one-off generator overrides effective when the declared
    // outputs do not include a caller's custom paths.
    cache: (!artwork || artworkCache) && !task.overrides?.some((key) => process.env[key] !== undefined),
    run: () => execute('npm', ['run', task.script]),
  });
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  if (process.argv.length !== 3) throw new Error('Usage: node scripts/derived-assets.mjs icons|artwork|og|epub|covers');
  await generateDerivedAssets(process.argv[2]);
}
