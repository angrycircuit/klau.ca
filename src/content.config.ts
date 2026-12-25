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

export const collections = { projects };
