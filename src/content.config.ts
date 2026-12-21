import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      order: z.number(),
      // flagship: large card · featured: paired card · list: row in "Coursework and side projects"
      tier: z.enum(['flagship', 'featured', 'list']),
      summary: z.string(),
      stack: z.array(z.string()),
      repo: z.url(),
      live: z.url().optional(),
      meta: z.string().optional(),
      award: z.string().optional(),
      points: z.array(z.string()).default([]),
      images: z
        .array(z.object({ src: image(), alt: z.string() }))
        .default([]),
      demoVideo: z.string().optional(),
    }),
});

export const collections = { projects };
