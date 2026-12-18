/**
 * Fails the build if a built page links to something the build did not produce.
 *
 * The CV links to project pages only once those pages exist (see src/lib/cv.ts), so the one thing
 * that could put a dead link on the live site is a hand-written href. This walks dist/, reads every
 * href and src out of the HTML, and checks each internal one against the files on disk. External
 * links are left alone: this runs in CI, and a slow third-party host should never fail a deploy.
 *
 *   node scripts/check-links.mjs [dir]   # dir defaults to dist
 */

import { readdir, readFile } from 'node:fs/promises';
import { existsSync, statSync } from 'node:fs';
import { argv, exit } from 'node:process';
import { join, posix, relative, resolve } from 'node:path';

const root = resolve(argv[2] || 'dist');

/** Every .html file under dist, at any depth. */
async function htmlFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const found = await Promise.all(
    entries.map((entry) => {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) return htmlFiles(path);
      return entry.name.endsWith('.html') ? [path] : [];
    })
  );
  return found.flat();
}

/** The href and src values of one page, in source order, srcset candidates included. */
function linksIn(html) {
  const links = [];
  for (const [, value] of html.matchAll(/(?:href|src)\s*=\s*"([^"]*)"/g)) links.push(value);
  for (const [, value] of html.matchAll(/srcset\s*=\s*"([^"]*)"/g)) {
    for (const candidate of value.split(',')) links.push(candidate.trim().split(/\s+/)[0]);
  }
  return links.filter(Boolean);
}

/** The ids and anchor names a page offers, so a #fragment can be checked against its own page. */
function anchorsIn(html) {
  const anchors = new Set();
  for (const [, value] of html.matchAll(/\bid\s*=\s*"([^"]*)"/g)) anchors.add(value);
  for (const [, value] of html.matchAll(/<a\b[^>]*\bname\s*=\s*"([^"]*)"/g)) anchors.add(value);
  return anchors;
}

/** Off-site, or not a link to a file at all: nothing here can check these. */
function isExternal(link) {
  return /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(link);
}

/**
 * The file dist/ would serve for an internal path, or nothing if it serves none. The site is built
 * with trailingSlash: 'never', so /404 is 404.html; a directory is still tried, in case a later
 * page ships as an index.
 */
function served(pathname) {
  const path = join(root, decodeURIComponent(pathname));
  const candidates = [path, `${path}.html`, join(path, 'index.html')];
  return candidates.find((candidate) => existsSync(candidate) && statSync(candidate).isFile());
}

const pages = await htmlFiles(root);
if (pages.length === 0) {
  console.error(`check-links: no HTML in ${root}. Run npm run build first.`);
  exit(1);
}

const problems = [];
let checked = 0;

for (const page of pages) {
  const html = await readFile(page, 'utf8');
  const where = `/${relative(root, page)}`;
  const anchors = anchorsIn(html);

  for (const link of linksIn(html)) {
    if (isExternal(link)) continue;
    checked += 1;

    const [path, fragment] = link.split('#');
    const target = path.split('?')[0];

    // A bare #fragment points inside the page it sits on.
    if (!target) {
      if (fragment && !anchors.has(fragment)) problems.push(`${where} -> #${fragment} (no such id on the page)`);
      continue;
    }

    // Relative hrefs resolve against the page's own directory; absolute ones against dist.
    const pathname = target.startsWith('/') ? target : posix.join(posix.dirname(where), target);
    const file = served(pathname);
    if (!file) problems.push(`${where} -> ${link} (nothing built at ${pathname})`);
    else if (fragment && file.endsWith('.html') && !anchorsIn(await readFile(file, 'utf8')).has(fragment)) {
      problems.push(`${where} -> ${link} (no such id on that page)`);
    }
  }
}

if (problems.length > 0) {
  console.error(`check-links: ${problems.length} dead link(s) in ${pages.length} page(s):`);
  for (const problem of problems) console.error(`  ${problem}`);
  exit(1);
}

console.log(`check-links: ${checked} internal link(s) across ${pages.length} page(s), all resolve.`);
