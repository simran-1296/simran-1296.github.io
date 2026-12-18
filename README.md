# Portfolio: Simran Singh

A two-page portfolio for software engineering roles in applied AI: a CV at `/` and the projects
behind it at `/projects`. Built with [Astro](https://astro.build) as a static site and deployed to
GitHub Pages.

Every word and image on the site lives in `content/` as Markdown with frontmatter, read through
Astro content collections, so adding a project means adding one file.

## Running it

```sh
npm install
npm run dev     # http://localhost:4321
npm run build   # static output in dist/
npm run check   # type-check the content collections and components
npm run check:links  # check every internal link in dist/ against the files that were built
```

Requires Node 22.23.4 or newer.

## Deploying

Every push to `main` runs [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml), which
type-checks, builds, checks the built pages for dead internal links, and publishes `dist/` to
GitHub Pages at <https://simran-1296.github.io>. The same deploy can be run by hand from the
Actions tab.

## Licensing

The site code and design system come from the [Structural](https://github.com/arpitflex/astro-structural)
theme by Arpit and are MIT-licensed: see [LICENSE](./LICENSE).

Everything in `content/`, including the CV text, project write-ups, images and logos, is
© Simran Singh. All rights reserved.
