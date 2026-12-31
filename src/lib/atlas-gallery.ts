import { atlases, atlasShortcuts, englishAtlases } from '../config/atlases';
import ai from '../data/engagement-atlas.json';
import credit from '../data/private-credit-atlas.json';
import oil from '../data/oil-financing-atlas.json';
import { assertAtlasDataset, atlasAt } from './engagement-atlas';

// Count reviewed observations at the latest milestone, just like the register.
function relationCount(dataset: unknown) {
  assertAtlasDataset(dataset);
  return atlasAt(dataset, dataset.milestones.at(-1)!.date).relations.length;
}
const totals = { ia: relationCount(ai), credit: relationCount(credit), petrole: relationCount(oil) };

export function atlasGallery(language: 'fr' | 'en') {
  const en = language === 'en';
  return (en ? englishAtlases : atlases).map(atlas => {
    const { theme } = atlas;
    const links = atlasShortcuts[theme];
    const title = theme === 'petrole' && !en ? 'Pétrole' : atlas.label;
    const total = theme === 'public'
      ? `${links.length} ${en ? 'cases' : 'dossiers'}`
      : `${totals[theme]} ${en ? 'relationships' : 'relations'}`;
    return { ...atlas, title, total, links };
  });
}
