import { defineCollection } from 'astro:content'
import { z } from 'astro/zod'
import { glob } from 'astro/loaders'
import { SITE } from './config.ts'

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    /** Drafts show in the dev server only. */
    draft: z.boolean().default(false),
    tags: z.array(z.string()).default([]),
    author: z.string().default(SITE.author),
    /** Image path or URL; replaces the generated share image and card cover. */
    heroImage: z.string().optional(),
    heroAlt: z.string().optional(),
    /** Posts with the same `slug` are grouped and linked as one series. */
    series: z
      .object({
        slug: z.string(),
        title: z.string(),
        part: z.number().int().positive(),
        description: z.string().optional(),
      })
      .optional(),
  }),
})

/**
 * One Markdown file per project in src/content/projects/. Each gets a card on
 * /projects/ and its own page at /projects/{file-name}/. The Markdown body is
 * shown on that page under "What I did".
 */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    /** Short label on the card, e.g. "Client delivery". */
    kind: z.string(),
    /** One or two sentences for the card. */
    summary: z.string(),
    role: z.string(),
    /** Free text, e.g. "Oct 2025 – Present". */
    period: z.string(),
    /** Who it was for, e.g. the company or client. */
    context: z.string().optional(),
    tags: z.array(z.string()).default([]),
    /** Results, one line each; shown as a numbered list. */
    outcomes: z.array(z.string()).default([]),
    /** The first featured project is shown on the home page. */
    featured: z.boolean().default(false),
    /** Sort order on /projects/, lowest first. */
    order: z.number().default(100),
    /** Image under public/, e.g. `/projects/repair.png`. */
    cover: z.string().optional(),
    /** Hidden from the site when true. */
    draft: z.boolean().default(false),
  }),
})

export const collections = { blog, projects }
