import { getCollection, type CollectionEntry } from 'astro:content';
import type { CategoryKey } from '../config/site';

export type PostEntry = CollectionEntry<'posts'>;

export async function getPublishedPosts(): Promise<PostEntry[]> {
  const posts = await getCollection('posts', ({ data }) => {
    return import.meta.env.PROD ? !data.draft : true;
  });

  return posts.sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );
}

export async function getPostsByCategory(
  category: CategoryKey
): Promise<PostEntry[]> {
  const posts = await getPublishedPosts();
  return posts.filter((post) => post.data.category === category);
}

export function formatDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}.${m}.${d}`;
}

export function formatMonthDay(date: Date): string {
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${m}.${d}`;
}

export function estimateReadingTime(body: string | undefined): number {
  if (!body) return 1;
  const plain = body
    .replace(/```[\s\S]*?```/g, '')
    .replace(/[#>*_`~\[\]()!-]/g, ' ')
    .trim();

  const koreanChars = (plain.match(/[가-힣]/g) ?? []).length;
  const latinWords = (plain.match(/[A-Za-z0-9]+/g) ?? []).length;

  // Korean reading speed ~360 chars/min, English ~200 words/min for reflective essays
  const minutes = koreanChars / 360 + latinWords / 200;
  return Math.max(2, Math.round(minutes));
}

export function getAspectClass(
  aspect: 'landscape' | 'portrait' | 'square' = 'landscape'
): string {
  switch (aspect) {
    case 'portrait':
      return 'aspect-[3/4]';
    case 'square':
      return 'aspect-square';
    default:
      return 'aspect-[4/3]';
  }
}
