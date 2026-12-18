# Decisions log

One dated line per decision, mistake or fix: what, why, and how it was caught.

- 2026-12-18: Started from the Structural Astro theme (MIT) instead of generating a design from scratch. Faster, cheaper in tokens, and the base is already tested.
- 2026-12-18: Borrowed ideas only, no code, from Lucenta (a colour block per project) and Kai's theme (a logo grid). Lucenta's licence isn't stated.
- 2026-12-18: All copy and images live in `content/` as Markdown, separate from code, so adding a project means adding one file.
- 2026-12-18: Source files (dissertation, videos, slides, code) stay in `resources/`, git-ignored, so nothing private is published by accident.
- 2026-12-18: Project colours come from each logo (Relay #5E6AD2, Upty #2850C0), so there's nothing extra to design.
- 2026-12-18: Hosting on GitHub Pages through GitHub Actions keeps code, pipeline and hosting in one place. A custom domain can come later.
- 2026-12-18: Phone number left off the public CV. Upty slides with student numbers left out.
- 2026-12-18: Tiles grouped into Projects and Experience, so Education can be added later as one more group. Outside-work line parked for now.
- 2026-12-18: Scaffolded the theme with npm, not its pnpm set-up, since CLAUDE.md gates a task on `npm run build`. Its `engines.node >= 26` was relaxed to >= 22.23.4, which is what Astro 7 itself asks for; this machine runs node 24, so the original field would have warned on every install.
- 2026-12-18: Dropped @astrojs/mdx, @astrojs/rss and Shiki highlighting with the sample docs. Nothing in `content/` is MDX or code, and Shiki's inline styles would have needed a looser content security policy. Caught by the build, which warned about Shiki and CSP on the first run.
- 2026-12-18: Site copy moved out of the theme's `src/data/site.ts` into the `site` collection reading `content/site.md`, so the layout, meta bar and footer all draw on the same file as the pages. CLAUDE.md says copy never lives in components.
- 2026-12-18: Kept the light/dark toggle. It is a feature, so the "no client-side JavaScript" rule does not bite, and Astro hashes both scripts into the CSP automatically.
- 2026-12-18: Headshot left out of the CV page and not copied from `resources/`. Simran wants it on a separate About me page with a short bio, written later. CLAUDE.md updated to match.
- 2026-12-18: The Download CV button resolves the PDF with `import.meta.glob`, not a plain import, so a missing file hides the button instead of failing the build. Verified by renaming the PDF away and rebuilding.
- 2026-12-18: The CV PDF is served from `content/`, not copied into `public/`, so there is one copy of it. Vite emits it with a content hash and the link keeps the original file name for the download.
- 2026-12-18: Deleted the theme's FactGrid. Session 2's fact panel has to hold lists and a grade table, which its `Record<string, string>` cannot.
- 2026-12-18: Nav bar left empty this session. `/projects` does not exist yet, and session 3 adds an internal link check that a dead link would fail.
- 2026-12-18: `astro check` was reading `resources/`, which CLAUDE.md puts off limits, and reported type hints on Upty's source. Excluded `resources/` in `tsconfig.json` and added `content/` and `resources/` to `.prettierignore` so no tool reformats Simran's words. Caught by running `npm run check`.
- 2026-12-18: The CV page reads `content/cv.yaml` instead of `content/cv.md`, which is deleted. Option B needs each part of an entry in its own place (date column, logo badge, title, bullets), and a prose Markdown body cannot carry that without the page guessing at its structure.
- 2026-12-18: Project titles and the summary's link to Relay render as plain text until `/projects/<slug>` exists. `src/lib/cv.ts` works that out from a glob over the routes, so the links appear on their own the session those pages land and no dead link can ship. Simran's call.
- 2026-12-18: The visible column grid came off the page and moved on to the meta bar and footer, which still sit on it. Option B has nothing behind the CV. The page keeps its 1px right border, now transparent, so the layout does not shift. Simran's call.
- 2026-12-18: The summary's grey is the design's own (#a8a8a8 in dark) rather than a theme token, with #5a5a56 as its light counterpart: 7.8:1 on ink and 6.2:1 on paper, both past AA. Simran's call.
- 2026-12-18: `astro:content` hands back `data` as `any` for both collections in this Astro version, so `content.config.ts` exports `CvData` and the page annotates `cv.data` with it. Caught by `npm run check`, which failed with 15 implicit-any errors the moment the page started mapping over the CV's arrays.
- 2026-12-18: The email link lost its `target="_blank"`: a mailto has nowhere to open. It keeps the north-east arrow of the links beside it. Caught by reading the built HTML.
- 2026-12-18: The 375px check is a CDP screenshot with device metrics, not `--window-size`: headless Chrome will not open a window under 500px, and its first 375px capture was a crop of a 500px page that read as a broken layout. Caught by probing `document.documentElement.clientWidth` in the page.
- 2026-12-18: The five new institution logos are cropped to their marks (the Glasgow crest, the IGNOU emblem, the GD Goenka bird) with a little white padding, and renamed to the slugs cv.yaml already named. A full wordmark contained in a 32px badge comes out about 10px tall and unreadable; the crest at the same size reads. The uncropped originals were replaced, and IIIT's SVG was kept as it is.
- 2026-12-18: `logo_scale` added to cv.yaml, at 0.8 for Relay. A mark drawn to the edges of its own file has its corners cut off by the round badge, and the knob sits in content so the next logo needing air costs no code.
- 2026-12-18: The visible column grid is now off everywhere, the meta bar and footer included, which supersedes the entry above. Simran asked for those ticks in black: black is invisible on the dark page but glaring on the light one, so the lines come off instead. Two declarations in `portfolio.css` bring them back.
