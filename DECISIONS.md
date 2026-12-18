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
