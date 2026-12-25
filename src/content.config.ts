import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      order: z.number(),
      // featured: large block with screenshots, needs a layout · list: row under the featured projects
      tier: z.enum(['featured', 'list']),
      layout: z.enum(['wide', 'phones', 'side']).default('wide'),
      summary: z.string(),
      stack: z.array(z.string()),
      repo: z.url(),
      live: z.url().optional(),
      award: z.string().optional(),
      images: z
        .array(z.object({ src: image(), alt: z.string() }))
        .default([]),
      demoVideo: z.string().optional(),
    }),
});

export const collections = { projects };
