import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    code: z.string(),
    title: z.string(),
    subtitle: z.string(),
    summary: z.string(),
    category: z.enum([
      'Computational Science',
      'Hardware & Instrumentation',
      'Applied Physics',
      'Open Scientific Software',
    ]),
    status: z.enum(['Active', 'Prototype', 'Published', 'Archived']),
    year: z.string(),
    featured: z.boolean().default(false),
    order: z.number().default(99),
    lead: z.string().default('KLau Research Group'),
    tags: z.array(z.string()).default([]),
    metrics: z
      .array(
        z.object({
          label: z.string(),
          value: z.string(),
        }),
      )
      .default([]),
    links: z
      .object({
        repo: z.string().url().optional(),
        paper: z.string().url().optional(),
        demo: z.string().url().optional(),
      })
      .optional(),
  }),
});

export const collections = { projects };
