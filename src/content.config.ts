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

/**
 * How much of the badge a logo fills, where 1 is the full 32px. A mark drawn to the edges of its
 * own file needs a little less, so it sits inside the disc with some air around it.
 */
const logoScale = z.number().positive().max(1).optional();

/** A link under a project title: the words to show and where they go. */
const link = z.object({
  label: z.string(),
  url: z.url()
});

/**
 * The CV, word for word, from content/cv.yaml. It is data rather than prose so each part can take
 * its own place on the timeline: the date column, the logo badge, the title, the bullets.
 *
 * `logo` is a path relative to content/. The file is allowed not to exist yet: src/lib/cv.ts hands
 * back nothing and the badge shows a plain dot instead.
 */
const cvSchema = z.object({
  headings: z.object({
    projects: z.string(),
    experience: z.string(),
    education: z.string(),
    skills: z.string(),
    learning: z.string()
  }),
  /** The opening paragraph. May carry Markdown links, which src/lib/cv.ts pulls out. */
  summary: z.string().optional(),
  projects: z
    .array(
      z.object({
        title: z.string(),
        /** The project's own page. Linked once that page exists; plain text until then. */
        page: z.string().optional(),
        /** Shown where a date would go: "MSc Dissertation Project". */
        meta: z.string().optional(),
        logo: z.string().optional(),
        logo_scale: logoScale,
        links: z.array(link).default([]),
        bullets: z.array(z.string()).default([])
      })
    )
    .default([]),
  experience: z
    .array(
      z.object({
        role: z.string(),
        org: z.string().optional(),
        dates: z.string().optional(),
        logo: z.string().optional(),
        logo_scale: logoScale,
        bullets: z.array(z.string()).default([])
      })
    )
    .default([]),
  education: z
    .array(
      z.object({
        title: z.string(),
        org: z.string().optional(),
        /** Grades and awards, one line each, under the institution. */
        results: z.array(z.string()).default([]),
        date: z.string().optional(),
        logo: z.string().optional(),
        logo_scale: logoScale,
        /** Modules, shown as pills. */
        tags: z.array(z.string()).default([]),
        detail: z.string().optional()
      })
    )
    .default([]),
  /** Skills and Continuous learning: a label in the date column, the list beside it, no badge. */
  skills: z.array(z.object({ label: z.string(), items: z.string() })).default([]),
  learning: z.array(z.object({ label: z.string(), items: z.string() })).default([])
});

const cv = defineCollection({
  loader: glob({ pattern: 'cv.yaml', base: './content' }),
  schema: cvSchema
});

/**
 * The shape of content/cv.yaml once it has been validated. `astro:content` hands back `data` as
 * `any` here, so the page annotates it with this and gets the schema's own types back.
 */
export type CvData = z.infer<typeof cvSchema>;

export const collections = { site, cv };
