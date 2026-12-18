# Portfolio site: Simran Singh

A two-page portfolio for software engineering roles in applied AI. Visitors should see the CV in seconds and be able to dig into the projects.

## Stack
- Astro, built on the Structural theme (github.com/arpitflex/astro-structural, MIT). Keep its LICENSE, fonts and CSS. No Tailwind, no UI framework, and no client-side JavaScript unless a feature needs it.
- Static build, deployed to GitHub Pages from the public repo `simran-1296.github.io` by a GitHub Actions workflow.

## Content rules (most important)
- All words and images live in `content/`: Markdown with frontmatter, plus `content/cv.yaml` for the CV, read through Astro content collections. Never hard-code copy in components.
- Use the text exactly as written. Never invent, reword or "improve" it. If something looks missing or wrong, ask me.
- Hide any field, section or link that is empty or whose file doesn't exist yet (headshot, CV PDF, grade, learned, links with no url).
- Never open files in `resources/` (PDFs, videos, code). Everything the site needs is in `content/`. One exception: when the About me page is built, if an image with "headshot" in its name appears in `resources/`, copy it to `content/headshot.jpg`. Keep `resources/` and `START-HERE.md` git-ignored.
- British English. No em dashes in any UI text you write.

## Pages (v1)
- `/` CV page: header from `content/site.md` (name, headline, location line, email, LinkedIn, GitHub), the "Download CV" button (only if `content/Simran_Singh_CV.pdf` exists), then the CV from `content/cv.yaml` word for word. Project titles in the CV link to their project pages once those pages exist.
- `/projects` (heading: Projects and experience): logo tiles for `content/projects/*.md`, in sections by `group` (Projects, then Experience; Education comes later), each sorted by `order`.
- `/projects/[slug]`: one page per entry. It opens with the colour block holding the logo, title and tagline, then the links as buttons, then the written sections. Other frontmatter renders as a fact panel (context, date, role, team, stack, grade, grades, feedback, website); `images` render as a captioned gallery using each `alt`.
- `/about` (later, not built yet): the headshot and a short bio. The photo belongs there, not on the CV page.
- Delete everything else the theme ships with (sample posts, bio, career data, docs, trace, RSS) so none of the theme author's content is published. Footer credit: "Theme: Structural by Arpit (MIT)".

## Design
- CV page: match `design/cv-page-b.html` (option B from the design canvas) for sizes, colours and spacing. In short: a big, wide, uppercase name; headline, location, links, dates and section labels in Martian Mono; a purple Download CV button; a 920px bio in 15px grey; and every section as a timeline of date, logo badge and content (projects show their `meta` where the date goes).
- Timeline badges: a 44px white circle with a 2px accent ring and the entry's `logo` inside at 32px. With no logo file yet, the same circle holds a small accent dot. The line joins the badges within one section and stops at the last. Skills and Continuous learning use the same grid, with their label in the date column and no badge.
- Every text link ends with a small north-east arrow (the theme's ArrowLink). The Download CV button doesn't need one.
- Dark mode accent #8C96F0 with dark button text. Light mode: the same layout and type on Structural's paper and ink, accent #5E6AD2 with white button text.
- Under 640px: one column, the date sits above the title and the badge shrinks to 32px.
- Everywhere else, keep Structural's grid, type and ink-on-paper look as the base.
- Project pages open with a full-width block in the project's `colour` and a very large title. Projects without a `colour` use the paper background.
- Project tiles show the logo large. Relay and Upty tiles use their colour; Kelvin Rooms and The Mavericks stay on paper, since their logos are dark on white.
- WCAG AA contrast, visible focus states and alt text on every image.
- Check every page at 375px and 1280px wide.

## How we work
- For each task, propose a plan and wait for my OK before editing.
- One task per session. Commit after each working step.
- `npm run build` must pass before you say a task is done.
- Append one dated line to `DECISIONS.md` for every decision, mistake or fix: what, why, and how it was caught.
