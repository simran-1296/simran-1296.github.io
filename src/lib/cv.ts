/**
 * The pieces of content/cv.yaml that need resolving before they can be rendered: logo files that
 * may not exist yet, links to pages that do not exist yet, and the Markdown links in the summary.
 */

/**
 * The logos, hashed and emitted by Vite. They live in content/ beside the words rather than in
 * public/, so adding a logo means dropping one file next to the entry that uses it. A glob rather
 * than plain imports because cv.yaml names the files, and any of them is allowed to be missing.
 */
const logos = import.meta.glob<string>(
  ['../../content/logos/*.{svg,png,jpg,jpeg,webp}', '../../content/projects/*/logo.{svg,png,jpg,jpeg,webp}'],
  { query: '?url', import: 'default', eager: true }
);

/** The URL for a `logo:` path from cv.yaml, or nothing when that file is not there yet. */
export function logoUrl(path: string | undefined): string | undefined {
  return path ? logos[`../../content/${path}`] : undefined;
}

/**
 * Whether /projects/<slug> pages have been built yet. Until they have, project titles and the
 * summary's link to Relay are plain text: a link to a page that does not exist would be a dead one.
 * The glob makes this answer itself, so the links light up the session those pages land.
 */
const projectPages = import.meta.glob('../pages/projects/**/*.astro');
export const projectPagesExist = Object.keys(projectPages).length > 0;

/** An internal href, or nothing while its page is still to come. External hrefs always stand. */
export function liveHref(href: string | undefined): string | undefined {
  if (!href) return undefined;
  if (!href.startsWith('/')) return href;
  return projectPagesExist ? href : undefined;
}

export type InlineSegment = { text: string; href?: string };

/**
 * Splits a line of cv.yaml into plain runs and `[text](url)` links, so the summary keeps its one
 * link without a Markdown pipeline. The words are passed through exactly as they are written.
 */
export function inlineSegments(text: string): InlineSegment[] {
  const pattern = /\[([^\]]+)\]\(([^()\s]+)\)/g;
  const segments: InlineSegment[] = [];
  let at = 0;

  for (const match of text.matchAll(pattern)) {
    const start = match.index;
    if (start > at) segments.push({ text: text.slice(at, start) });
    segments.push({ text: match[1], href: match[2] });
    at = start + match[0].length;
  }
  if (at < text.length) segments.push({ text: text.slice(at) });

  return segments;
}
