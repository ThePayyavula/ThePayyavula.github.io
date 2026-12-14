import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Posts are Markdown files in src/content/blog. The editor at /admin writes them for you.
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string().nullish(),
    cover: z.string().nullish(),
    coverAlt: z.string().nullish(),
    media: z
      .array(z.object({ src: z.string(), caption: z.string().nullish() }))
      .nullish(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
