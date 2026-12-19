import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    category: z.enum(['essays', 'clinical', 'screening', 'travel']),
    tags: z.array(z.string()).default([]),
    date: z.coerce.date(),
    accentColor: z.string().default('#ff4d79'),
    featured: z.boolean().default(false),
    starterSample: z.boolean().default(false),
  }),
});

export const collections = { blog };
