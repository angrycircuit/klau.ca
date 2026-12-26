import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/index.md', base: './src/content/projects' }),
  schema: z.object({
    code: z.string(),
    title: z.string(),
    subtitle: z.string(),
    summary: z.string(),
    category: z.enum([
      'Clinical & Biomedical Research',
      'RF Sensing & Instrumentation',
      'Precision Mechatronics & Actuators',
      'Open Scientific Infrastructure',
    ]),
    status: z.enum(['Published', 'Active', 'Prototype', 'Grant-Seeking']),
    featured: z.boolean().default(false),
    order: z.number().default(99),
    tags: z.array(z.string()).default([]),
    metrics: z
      .array(
        z.object({
          label: z.string(),
          value: z.string(),
        }),
      )
      .default([]),
  }),
});

const perspectives = defineCollection({
  loader: glob({ pattern: '**/index.md', base: './src/content/perspectives' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    summary: z.string(),
    author: z.string(),
    authorRole: z.string().default('Contributor, KLau Research'),
    date: z.coerce.date(),
    series: z.string().optional(),
    seriesSlug: z.string().optional(),
    part: z.number().optional(),
    totalParts: z.number().optional(),
    readTime: z.string(),
    podcast: z
      .object({
        title: z.string(),
        file: z.string(),
        description: z.string().optional(),
      })
      .optional(),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    order: z.number().default(99),
  }),
});

export const collections = { projects, perspectives };
