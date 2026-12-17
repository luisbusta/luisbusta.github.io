import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const common = z.object({
  title: z.string(),
  summary: z.string(),
  draft: z.boolean().default(false),
});
export const collections = {
  projects: defineCollection({
    loader: glob({ pattern: '*.md', base: './src/content/projects' }),
    schema: common.extend({
      status: z.string(),
      featured: z.boolean().default(false),
      order: z.number().default(100),
      links: z.array(z.object({ label: z.string(), url: z.url({ protocol: /^https$/ }) })).default([]),
    }),
  }),
  journal: defineCollection({
    loader: glob({ pattern: '*.md', base: './src/content/journal' }),
    schema: common.extend({ date: z.coerce.date() }),
  }),
};

