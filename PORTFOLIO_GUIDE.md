# Portfolio Site — Usage Guide

This is your personal engineering portfolio, built with React + Vite. No backend, no database — everything is edited directly as files.

---

## Adding or Editing Projects

Projects are plain Markdown files located at:

```
artifacts/portfolio/src/content/projects/
```

Each file is one project. The filename (without `.md`) becomes the URL slug.
For example, `pump-control-panel.md` → `/projects/pump-control-panel`

### Frontmatter (required at the top of every project file)

```md
---
title: "Your Project Title"
description: "One sentence shown on the project list card."
tags: ["Tag1", "Tag2", "Tag3"]
date: "Month YYYY – Month YYYY"
status: "Complete"   ← or "In Progress"
image: "/projects/your-image-name.jpg"   ← optional main photo, shown at the top
imageAlt: "Short description of the photo"
imageCaption: "Caption"                 ← optional, shown under the main photo
category: "coursework"                  ← optional, lists the page under "Coursework" instead of the main projects
course: "Power Electronics"             ← for coursework: pages with the same course are grouped together
imageFit: "contain"                     ← optional, for charts and drawings: shows the whole image instead of cropping it
reports: ["Label | /projects/report.pdf"] ← optional, links to full reports at the top of the page; no commas in a label
---
```

### Body

Write normal Markdown below the frontmatter. Headings, bullet lists, bold text, and images all work. The page already shows the title, so start with text rather than a `#` heading.

Every project with an `image` appears in the home page slider automatically. Projects are listed newest first, by the last month and year in `date`.

---

## Adding Images to a Project

1. Copy your image file (`.jpg`, `.png`, etc.) into:
   ```
   artifacts/portfolio/public/projects/
   ```
   Create the `projects/` folder if it doesn't exist yet.

2. In your markdown file, reference it like this:
   ```md
   ![What the picture shows](/projects/your-image-name.jpg "Caption shown under it")
   ```

Images in the `public/` folder are served as static files and render automatically in the project detail page.

---

## Updating Your Personal Information

| What                        | File                                              |
|-----------------------------|---------------------------------------------------|
| Email, LinkedIn, page titles and descriptions | `artifacts/portfolio/src/lib/site.ts` |
| Name, tagline, bio          | `artifacts/portfolio/src/pages/home.tsx`          |
| About page, current work    | `artifacts/portfolio/src/pages/about.tsx`         |
| Resume / CV content, awards, software, languages | `artifacts/portfolio/src/content/cv.ts` |
| Nav logo, footer            | `artifacts/portfolio/src/components/layout.tsx`   |

---

## The CV PDF

The **Download PDF** button serves `artifacts/portfolio/public/Stefanos-Chatzikyriakou-CV.pdf`. This file is made separately, from LaTeX. To update it, replace the file and keep the same name, then make the same changes in `src/content/cv.ts` so the Resume page matches.

The PDF links to project pages on the site, so check those links if you rename a file in `src/content/projects/`. To keep an old address working after a rename, add it to `moved` in `scripts/prerender.mjs`.

---

## Changing Your Photo

Replace `artifacts/portfolio/public/profile.jpg` with a square image of the same name. It is used on the Home and About pages. The image shown when someone shares a link is separate: `artifacts/portfolio/public/social-preview.jpg` (1200 × 630).

---

## Deploying

Every push to `main` builds the site and publishes it to https://chatzikys.github.io through GitHub Actions.
