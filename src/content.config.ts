import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    /** For search results and link previews, up to about 160 characters. Defaults to `summary`. */
    description: z.string().max(160).optional(),
    /** Company or context, e.g. "Moniepoint Group". Optional for small products. */
    company: z.string().optional(),
    role: z.string().optional(),
    period: z.string(),
    /** Position in the projects grid, lowest first. */
    order: z.number(),
    /** Short labels for the project card. */
    tags: z.array(z.string()).default([]),
    /**
     * The case study's technology stack, by category, e.g. `- group: Backend` / `items: [NestJS, Fastify]`.
     * Shown at the end of the case study instead of the flat tag list.
     */
    stack: z.array(z.object({ group: z.string(), items: z.array(z.string()).min(1) })).default([]),
    metrics: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
    /** Blog posts about this project, by file name without the extension. Linked both ways. */
    posts: z.array(reference('blog')).default([]),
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
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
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
