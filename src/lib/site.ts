import { getEntry } from 'astro:content';

export type Site = NonNullable<Awaited<ReturnType<typeof getSite>>>;

/** The site's own details, from content/site.md. Every page and the layout read them from here. */
export async function getSite() {
  const entry = await getEntry('site', 'site');
  if (!entry) throw new Error('content/site.md is missing');
  return entry.data;
}

/** The profile links, in the order they appear in the footer and under the CV header. */
export function profileLinks(site: Awaited<ReturnType<typeof getSite>>) {
  return [
    ...(site.linkedin ? [{ label: 'LinkedIn', value: handle(site.linkedin), url: site.linkedin }] : []),
    ...(site.github ? [{ label: 'GitHub', value: handle(site.github), url: site.github }] : [])
  ];
}

/** linkedin.com/in/simransingh1296 from the full URL, so the row shows where it goes. */
function handle(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
}
