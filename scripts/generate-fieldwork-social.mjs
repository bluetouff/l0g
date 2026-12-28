import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fieldworkSocialCards } from '../src/config/fieldwork-social.mjs';
import { fieldworkCard } from './fieldwork-social-card.mjs';
import { renderOgPng } from './og-kit.mjs';

for (const card of fieldworkSocialCards) {
  const output = resolve('public', '.' + card.image);
  mkdirSync(dirname(output), { recursive: true });
  writeFileSync(output, await renderOgPng(fieldworkCard(card)));
  console.log(`[og-fieldwork] ${card.path} -> ${card.image}`);
}
