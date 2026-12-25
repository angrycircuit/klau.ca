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
    authors: z.array(z.string()).default([]),
    venue: z.string().optional(),
    affiliations: z.string().optional(),
    funding: z.string().optional(),
    doi: z.string().optional(),
    trialId: z.string().optional(),
    pdfs: z
      .array(
        z.object({
          label: z.string(),
          file: z.string(),
        }),
      )
      .default([]),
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
