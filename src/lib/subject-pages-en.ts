import { getCollection } from 'astro:content';
import { topics, postMatchesTopic } from '../config/topics.ts';
import { englishSubjects } from '../config/subjects-en.ts';

// Use the original tags to give both editions the same reading list even
// when the English article uses different terms for the same subject.
export async function subjectPages() {
  const [originals, translations, guides] = await Promise.all([
    getCollection('posts', ({ data }) => !data.draft),
    getCollection('postsEn', ({ data }) => !data.draft),
    getCollection('guidesEn', ({ data }) => !data.draft),
  ]);
  const english = new Map(translations.map(post => [post.data.sourceArticle, post]));
  originals.sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
  return {
    total: translations.length,
    items: englishSubjects(guides).map((topic, index) => ({
      topic,
      matched: originals.filter(post => postMatchesTopic(post.data.tags, topics[index], post.id))
        .flatMap(post => english.get(post.id) ?? []),
    })),
  };
}
