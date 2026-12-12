import { mkdir, writeFile, readFile, readdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseFrontmatter } from '@astrojs/markdown-remark';
import { weeklyEditions } from '../src/config/weekly-editions.ts';
import { englishWeeklyEditions } from '../src/config/weekly-editions-en.ts';
import { weeklySocialCard } from '../src/lib/weekly-social.ts';
import { weeklyIllustrations, weeklyCoverImage } from '../src/lib/weekly-presentation.ts';
import { renderWeeklySocialPng } from './weekly-social-card.mjs';

export async function readWeeklyPosts(lang = 'fr') {
  const directory = new URL(lang === 'en' ? '../src/content/posts-en/' : '../src/content/posts/', import.meta.url);
  const files = (await readdir(directory)).filter((name) => /\.mdx?$/.test(name));
  return Promise.all(files.map(async (name) => ({
    id: name.replace(/\.mdx?$/, ''),
    data: parseFrontmatter(await readFile(new URL(name, directory), 'utf8')).frontmatter,
  })));
}

export async function readWeeklyIllustrations() {
  return weeklyIllustrations(await readWeeklyPosts());
}

async function generateForLanguage(lang) {
  const posts = await readWeeklyPosts(lang);
  const illustrations = weeklyIllustrations(posts, lang);
  const editions = lang === 'en' ? englishWeeklyEditions(posts) : weeklyEditions;
  for (const edition of editions) {
    const card = weeklySocialCard(edition, weeklyCoverImage(edition, illustrations));
    const output = new URL(`../public${card.image}`, import.meta.url);
    await mkdir(dirname(fileURLToPath(output)), { recursive: true });
    await writeFile(output, await renderWeeklySocialPng(card));
    console.log(`[og-hebdo] ${card.issueLabel} · ${edition.slug} -> ${card.image}`);
  }
}

export async function generateWeeklySocial() {
  await generateForLanguage('fr');
  await generateForLanguage('en');
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) await generateWeeklySocial();
