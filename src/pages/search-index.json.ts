import type { APIRoute } from 'astro';
import { CATEGORIES } from '../config/site';
import { formatDate, getPublishedPosts } from '../utils/posts';

export const GET: APIRoute = async () => {
  const posts = await getPublishedPosts();
  const payload = posts.map((post) => ({
    title: post.data.title,
    description: post.data.description,
    url: `/posts/${post.id}/`,
    date: formatDate(post.data.pubDate),
    category: post.data.category,
    categoryLabel: CATEGORIES[post.data.category].labelEn,
    categoryKo: CATEGORIES[post.data.category].labelKo,
    tags: post.data.tags,
    bookTitle: post.data.book?.title ?? '',
    bookAuthor: post.data.book?.author ?? '',
  }));

  return new Response(JSON.stringify(payload), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
