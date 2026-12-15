import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    /** Company or context, e.g. "Moniepoint Group". Optional for small products. */
    company: z.string().optional(),
    role: z.string().optional(),
    period: z.string(),
    /** Position in the projects grid, lowest first. */
    order: z.number(),
    tags: z.array(z.string()).default([]),
    metrics: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
    links: z
      .object({
        live: z.url().optional(),
        repo: z.url().optional(),
      })
      .default({}),
    /** Set to false for small projects that get a card but no page of their own. */
    caseStudy: z.boolean().default(true),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    /** Drafts show in `npm run dev` only. */
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, blog };
