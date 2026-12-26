import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Resvg } from '@resvg/resvg-js';
import satori from 'satori';
import sharp from 'sharp';
import { dependenceEditions } from '../src/config/dependence-publication.mjs';
import { fonts, h, OG } from './og-kit.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const publicRoot = join(root, 'public');
const source = join(root, 'src/epub-assets');

async function typesetCover(book, artwork) {
  const width = book.coverWidth;
  const height = book.coverHeight;
  const subtitle = book.lang === 'fr'
    ? ['Six enquêtes sur les', 'infrastructures du quotidien']
    : ['Six investigations into the', 'infrastructure of everyday life'];
  const background = h('img', { position: 'absolute', top: 0, left: 0, width, height });
  background.props.src = `data:image/jpeg;base64,${artwork.toString('base64')}`;
  const tree = h('div', {
    width, height, position: 'relative', display: 'flex',
    backgroundColor: OG.ink, fontFamily: 'JetBrains Mono', color: OG.bright,
  },
  background,
  h('div', {
    position: 'absolute', top: 0, left: 0, width, height,
    backgroundImage: 'linear-gradient(180deg, rgba(6,13,22,.55), rgba(6,13,22,.28) 33%, rgba(6,13,22,0) 58%, rgba(6,13,22,0) 72%, rgba(6,13,22,.54) 100%)',
  }),
  h('div', {
    position: 'absolute', top: 68, left: 72, right: 72, display: 'flex',
    justifyContent: 'space-between', alignItems: 'center',
  },
    h('div', { display: 'flex', fontSize: 44, letterSpacing: -3 }, 'l',
      h('span', { color: OG.teal }, '0'), 'g', h('span', { color: OG.rose, marginLeft: 9 }, '_')),
    h('span', { fontSize: 17, letterSpacing: 2, color: '#c4d2d7' }, book.lang === 'fr' ? 'ÉDITIONS L0G' : 'L0G PUBLICATIONS')),
  h('div', { position: 'absolute', top: 167, left: 72, right: 70, display: 'flex', flexDirection: 'column' },
    ...book.coverLines.map((line, index) => h('div', {
      display: 'flex', fontSize: 95, letterSpacing: -4.7, lineHeight: 1.06, fontWeight: 700,
      color: index ? '#9aebdf' : '#f5f2e9',
    }, line)),
    h('div', { marginTop: 31, marginBottom: 21, height: 2, width: 76, backgroundColor: '#daa269' }),
    ...subtitle.map(line => h('div', {
      display: 'flex', color: '#dce6e9', fontSize: 30, lineHeight: 1.35, letterSpacing: -.55,
    }, line))),
  h('div', { position: 'absolute', bottom: 62, left: 72, right: 72, display: 'flex', flexDirection: 'column', gap: 20 },
    h('div', { height: 1, backgroundColor: '#b5d6da66' }),
    h('div', { display: 'flex', justifyContent: 'space-between', fontSize: 20, color: '#c8d6d9' },
      h('span', {}, book.lang === 'fr' ? 'DÉCEMBRE 2026' : 'DECEMBER 2026'),
      h('span', { color: '#9aebdf' }, 'l0g.fr'))));
  const svg = await satori(tree, { width, height, fonts });
  return new Resvg(svg).render().asPng();
}

export async function generateDependenceArtwork() {
  const portrait = readFileSync(join(source, 'dependence-cover-art.jpg'));
  const dimensions = await sharp(portrait).metadata();
  if (dimensions.width !== 1024 || dimensions.height !== 1536) throw new Error('Invalid dependence portrait dimensions');
  mkdirSync(join(publicRoot, 'publications/og/art'), { recursive: true });

  for (const book of Object.values(dependenceEditions)) {
    if (book.coverLines.join(' ') !== book.title) throw new Error('Dependence cover title mismatch');
    const rendered = await typesetCover(book, portrait);
    const jpeg = await sharp(rendered).jpeg({ quality: 87, mozjpeg: true }).toBuffer();
    if (jpeg.length > 500_000) throw new Error('Dependence cover exceeds image budget');
    const cover = join(publicRoot, book.cover);
    writeFileSync(cover, jpeg);
    for (const width of [320, 640, 960]) {
      await sharp(rendered).resize({ width }).webp({ quality: 84 }).toFile(cover.replace('.jpg', `-${width}.webp`));
    }
  }

  const panorama = readFileSync(join(source, 'dependence-panorama.jpg'));
  const size = await sharp(panorama).metadata();
  if (size.width !== 1600 || size.height !== 800) throw new Error('Invalid dependence panorama dimensions');
  const output = join(publicRoot, dependenceEditions.fr.panorama);
  writeFileSync(output, panorama);
  for (const width of [640, 960, 1600]) {
    await sharp(panorama).resize({ width }).webp({ quality: 83 }).toFile(output.replace('.jpg', `-${width}.webp`));
  }
  await sharp(panorama).resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 89, mozjpeg: true })
    .toFile(join(publicRoot, 'publications/og/art/dependence-v1.jpg'));
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await generateDependenceArtwork();
}
