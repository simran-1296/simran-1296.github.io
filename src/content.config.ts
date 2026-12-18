import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Every word on the site comes from content/, outside src/, so the copy can be edited without
 * touching code. The loader's base is relative to the project root.
 *
 * Only `name` is required anywhere: a field left empty or missing is simply not rendered, so the
 * CV PDF, the headshot and anything added later can arrive one at a time.
 */
const site = defineCollection({
  loader: glob({ pattern: 'site.md', base: './content' }),
  schema: z.object({
    name: z.string(),
    headline: z.string().optional(),
    location: z.string().optional(),
    email: z.string().optional(),
    linkedin: z.url().optional(),
    github: z.url().optional(),
    /** Path, relative to content/, of the CV to offer for download. */
    cv_pdf: z.string().optional(),
    /** Path, relative to content/, of the headshot. Not on the CV page: it is for a later /about. */
    headshot: z.string().optional()
  })
});

/** The CV itself, rendered word for word. Its h2 headings become sections on the grid. */
const cv = defineCollection({
  loader: glob({ pattern: 'cv.md', base: './content' }),
  schema: z.object({
    title: z.string(),
    /** Where the wording came from. Kept as provenance, never rendered. */
    source: z.string().optional()
  })
});

export const collections = { site, cv };
