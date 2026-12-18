import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    summary: z.string(),
    category: z.enum([
      'Agents & LLMs',
      'Graph & RAG',
      'Edge & Offline AI',
      'Tools & Resources',
    ]),
    year: z.string(),
    order: z.number(),
    featured: z.boolean().default(true),
    highlight: z.string(),
    stack: z.array(z.string()),
    repoUrl: z.url(),
    demoUrl: z.url().optional(),
    videoUrl: z.url().optional(),
    extraLinks: z
      .array(
        z.object({
          label: z.string(),
          url: z.url(),
        })
      )
      .optional(),
  }),
});

export const collections = { projects };
