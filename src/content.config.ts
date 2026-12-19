import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.enum(['reading', 'daily', 'fashion', 'etc']),
    tags: z.array(z.string()).default([]),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    coverCaption: z.string().optional(),
    coverAspect: z.enum(['landscape', 'portrait', 'square']).default('landscape'),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    issue: z.string().optional(),
    book: z
      .object({
        title: z.string(),
        author: z.string(),
        publisher: z.string().optional(),
        quote: z.string().optional(),
        rating: z.number().min(1).max(5).optional(),
      })
      .optional(),
    fashion: z
      .object({
        season: z.string().optional(),
        items: z.array(z.string()).default([]),
        fabric: z.string().optional(),
      })
      .optional(),
    daily: z
      .object({
        location: z.string().optional(),
        weather: z.string().optional(),
        mood: z.string().optional(),
      })
      .optional(),
  }),
});

export const collections = { posts };
