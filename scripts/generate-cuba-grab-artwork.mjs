import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Resvg } from '@resvg/resvg-js';
import satori from 'satori';
import sharp from 'sharp';
import { cubaGrabEditions } from '../src/config/cuba-grab-publication.mjs';
import { fonts, h, OG } from './og-kit.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const publicRoot = join(root, 'public');
const source = join(root, 'src/epub-assets');

async function typesetCover(book, artwork) {
  const width = book.coverWidth;
  const height = book.coverHeight;
  const subtitle = book.lang === 'fr'
    ? ['De la mine de Moa', 'aux tribunaux de Floride']
    : ['From the Moa mine', 'to the courts of Florida'];
  if (subtitle.join(' ') !== book.subtitle) throw new Error('Cuba cover subtitle mismatch');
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
    h('span', { fontSize: 21, letterSpacing: 2, color: '#ede2c9' }, book.lang === 'fr' ? 'HUIT ENQUÊTES' : 'EIGHT INVESTIGATIONS')),
  h('div', { position: 'absolute', top: 143, left: 72, right: 70, display: 'flex', flexDirection: 'column' },
    ...book.coverLines.map((line, index) => h('div', {
      display: 'flex', fontSize: index ? 150 : 127, letterSpacing: -6, lineHeight: .97, fontWeight: 700,
      color: index ? '#9aebdf' : '#f5f2e9',
    }, line)),
    h('div', { marginTop: 23, marginBottom: 18, height: 3, width: 88, backgroundColor: '#daa269' }),
    ...subtitle.map(line => h('div', {
      display: 'flex', color: '#dce6e9', fontSize: 34, lineHeight: 1.24, letterSpacing: -.55,
    }, line))),
  h('div', { position: 'absolute', bottom: 50, left: 72, right: 72, display: 'flex', flexDirection: 'column', gap: 20 },
    h('div', { height: 1, backgroundColor: '#b5d6da66' }),
    h('div', { display: 'flex', justifyContent: 'space-between', fontSize: 20, color: '#c8d6d9' },
      h('span', {}, book.lang === 'fr' ? 'DÉCEMBRE 2026' : 'DECEMBER 2026'),
      h('span', { color: '#9aebdf' }, 'l0g.fr'))));
  const svg = await satori(tree, { width, height, fonts });
  return new Resvg(svg).render().asPng();
}

export async function generateCubaGrabArtwork() {
  const portrait = readFileSync(join(source, 'cuba-grab-cover-art.jpg'));
  const dimensions = await sharp(portrait).metadata();
  if (dimensions.width !== 1024 || dimensions.height !== 1536) throw new Error('Invalid cuba-grab portrait dimensions');
  mkdirSync(join(publicRoot, 'publications/og/art'), { recursive: true });

  for (const chapter of cubaGrabEditions.fr.chapters) {
    await sharp(join(publicRoot, chapter.image)).resize(640, 336, { fit: 'cover' })
      .webp({ quality: 82 }).toFile(join(publicRoot, chapter.thumbnail));
  }

  for (const book of Object.values(cubaGrabEditions)) {
    if (book.coverLines.join(' ') !== book.title) throw new Error('CubaGrab cover title mismatch');
    const rendered = await typesetCover(book, portrait);
    const jpeg = await sharp(rendered).jpeg({ quality: 87, mozjpeg: true }).toBuffer();
    if (jpeg.length > 500_000) throw new Error('CubaGrab cover exceeds image budget');
    const cover = join(publicRoot, book.cover);
    writeFileSync(cover, jpeg);
    for (const width of [320, 640, 960]) {
      await sharp(rendered).resize({ width }).webp({ quality: 84 }).toFile(cover.replace('.jpg', `-${width}.webp`));
    }
  }

  const panorama = readFileSync(join(source, 'cuba-grab-panorama.jpg'));
  const size = await sharp(panorama).metadata();
  if (size.width !== 1600 || size.height !== 800) throw new Error('Invalid cuba-grab panorama dimensions');
  const output = join(publicRoot, cubaGrabEditions.fr.panorama);
  writeFileSync(output, panorama);
  for (const width of [640, 960, 1600]) {
    await sharp(panorama).resize({ width }).webp({ quality: 83 }).toFile(output.replace('.jpg', `-${width}.webp`));
  }
  // Protect the small edition label against the bright sky in the social layout.
  const shade = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><defs><linearGradient id="top" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#081117" stop-opacity=".85"/><stop offset="1" stop-color="#081117" stop-opacity="0"/></linearGradient></defs><rect width="1200" height="180" fill="url(#top)"/></svg>');
  await sharp(panorama).resize(1200, 630, { fit: 'cover' }).composite([{ input: shade }]).jpeg({ quality: 89, mozjpeg: true })
    .toFile(join(publicRoot, 'publications/og/art/cuba-grab-v1.jpg'));
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await generateCubaGrabArtwork();
}
