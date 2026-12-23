# Mina Tamer · Original planning study

**Historical reference only.** Current decisions are in [GOAL.md](GOAL.md). Use the [local Next.js site](http://127.0.0.1:3377/) for review. The old preview, routes, navigation, color, motion and implementation suggestions below predate the final one-page design.

[Archived HTML study](preview.html) · [28 design references](RESEARCH.md) · [15 domain checks](DOMAINS.md) · [Content and image review](CONTENT.md)

Research and design plan · 20 December 2026

[Repository design skill](.agents/skills/minatamer-portfolio-design/SKILL.md) · [Multi-page and GitHub research](DESIGN-RESEARCH.md) · [Compare the seven covers](cover-comparison.html)

## Recommended direction

Mina selected **minatamer.com**. Use a compact engineering profile and a gallery of the seven products. Keep all 31 public repositories one click away. Visitors should be able to understand a project, see what Mina contributed, try the website and inspect the code without needing a marketplace account.

The preview is a self-contained HTML design study. Open a cover, follow the website or code link, try the repository search, or use the small sun icon to compare a light background. The planned production frontend is Next.js and React. This phase did not create a production app, publish a site or purchase a domain.

## Using the project design skill

Open this folder in Codex. [AGENTS.md](AGENTS.md) points to the project’s own skill. For example, ask “Use `$minatamer-portfolio-design` to review the Roomedy page on desktop and phone. Check whether the first picture and my role make sense to someone who opens the link directly.”

The [page guide](.agents/skills/minatamer-portfolio-design/references/pages.md) covers shared styling, project details, the repository index and recovery states. The [picture guide](.agents/skills/minatamer-portfolio-design/references/media.md) explains how to evaluate new covers. From the project root, run `node .agents/skills/minatamer-portfolio-design/scripts/check-media.mjs` for current image dimensions and crop estimates.

## What appears on the site

### 1. Home

Show Mina’s GitHub portrait, name, **Full-stack software engineer**, Cairo, Egypt and GitHub link. Add one direct contact link when an address or professional profile has been chosen. Keep the title and work visible without a full-screen introduction.

> I build web apps with React, Next.js and Python. Recent projects include an AI booking assistant, a 3D room planner and a video editor.

Give the gallery and the repository list two ordinary navigation links with counts derived from the data. The repository total **includes** the seven featured projects.

| First column | Second column | Third column |
| --- | --- | --- |
| **Choreograph** · Service booking | **Retrosum** · Financial PDFs | **Bagged** · WordPress builder |
| **Roomedy** · 2D and 3D planning | **ScreenPilot** · Voice interviews | **ClipBuilder** · Video editing |
| **Retailor** · E-commerce | | |

Preserve the screenshot order for the first version. All seven appear in one continuous page. Leave the last row naturally incomplete. Each card has a cover, product name and plain-language function. The preview shows the existing 4∶3 files at full height. The final cover ratio is open until Mina supplies the pictures and compares the options. The whole card is a single link. Nothing essential is hidden on hover.

The screenshot artwork already has seven different identities. Use one neutral background, quiet text and consistent gutters to hold them together. Skip badges, earnings, hourly rates, marketplace UI, colored skill chips, looping animations, decorative code, counters and made-up client outcomes.

### 2. Project detail

Each project earns its own permanent URL such as `/projects/choreograph/`. A prospective client can share one relevant product and a recruiter can go straight to its source.

| Order | Wide screens | Small screens |
| --- | --- | --- |
| 1 | Back to all projects, name and summary | Same, with actions on their own row |
| 2 | Visit website and View code | Both actions visible before the first picture |
| 3 | Images and short captions on the left | Strongest picture and caption |
| 4 | My role, Project description, Skills and Deliverables on the right | All four text fields immediately after the first picture |
| 5 | Remaining screens in reading order | Remaining screens below the text |
| 6 | All projects and next project | Same, with large tap targets |

Use a normal vertical gallery. No autoplay, drag requirement or nested scrolling. Keep each screenshot at its natural aspect ratio. Identify concept artwork as artwork. Prefer two or three useful views that demonstrate a task. A single clear picture is enough when no second screen adds evidence.

### 3. All repositories

Use a compact alphabetical list at `/repositories/`. Each entry links directly to its public GitHub page and shows the primary language when known. Search by repository or language locally, accepting spaces in place of hyphens. A query such as “navigation app” should find the thesis project. Keep a visible count and a Clear search action.

The [public profile](https://github.com/minatamer) returned 31 repositories at review time. The 24 additional repositories remain discoverable here without requiring 24 more covers. Sayno and Voyagenda have local artwork but were absent from the public list. Keep them outside the public data until selected for release.

## Visual rules

| Element | Direction |
| --- | --- |
| Canvas | Charcoal `#171819`, primary text `#F5F4F0`, supporting text `#B2B4B7`, rules `#353638`. A light alternative uses warm white `#FAFAF8` and ink `#1A1B1D`. |
| Typography | Native system sans. Name 36 px on desktop, 27 px on typical phones. Card names 20 px, body 16–17 px and secondary labels 14–15 px. Keep long paragraphs under about 70 characters per line. |
| Layout | Maximum width 1,080 px. Three columns above 960 px, two from 621–960 px and one below 621 px. The preview’s 4∶3 desktop covers are 344 × 258 px at maximum width. Use 24 px desktop column gaps and 20 px phone margins, reducing margins for very narrow screens. |
| Interaction | Visible keyboard outline, underlined active navigation, minimum 44 px targets for primary actions. Color and border changes up to 120 ms. Honor reduced motion. Avoid transforms, reveals and scroll effects. |
| Image states | Reserve dimensions before decode. Show the product name and a quiet pending state in place, reveal each image independently and preserve the caption on failure. Keep the detail link usable when its image fails. |

## Simple Next.js implementation

**Static frontend only.** Use the App Router, React, TypeScript and ordinary CSS. Read a checked-in list at build time. Keep the seven detail pages and the archive available even when a third-party service is down. No database, backend, authentication, CMS, live GitHub dependency, Upwork integration or animation package is needed.

```text
app/
  layout.tsx
  page.tsx
  projects/[slug]/page.tsx
  repositories/page.tsx
  not-found.tsx
  globals.css
components/
  Profile.tsx
  ProjectCard.tsx
  ProjectGallery.tsx
  RepositoryList.tsx
content/
  projects.json
  repositories.json
public/media/
next.config.ts
```

1. **Prepare the content.** Review the [seven project drafts](content/projects.json). Keep editorial notes, source titles and unpublished candidates out of public props. Validate unique slugs, HTTPS links, gallery paths, explicit roles and deliverables. Use [the repository snapshot](content/repositories.json) for the full index. Only reviewed public entries go into the build.
2. **Build the pages.** Set `output: 'export'` and `trailingSlash: true`. Generate project routes with [generateStaticParams](https://nextjs.org/docs/app/api-reference/functions/generate-static-params). Render the header, cards, case studies and source links as HTML. Use small client components for search and any appearance switch. Provide a useful 404 with links back to Projects and Repositories.
3. **Prepare media.** Reuse the local WebP assets. For production, generate narrower variants at build time and use native responsive images with width, height, sizes and srcset. Load the first visible covers promptly and defer below-fold media. This follows the constraints of [Next.js static export](https://nextjs.org/docs/app/guides/static-exports). Do not ship the preview’s single-file image embedding in production.
4. **Make sharing work.** Give each project a distinct title, one-sentence description and social preview using its cover. Use `https://minatamer.com` as the canonical origin for project URLs, the sitemap and sharing metadata. A basic mail link or professional profile is enough for contact.
5. **Keep maintenance small.** For each addition, add the card record, images, website and public source, then rebuild. Refresh the repository snapshot when publishing new work. If a demo is retired, hide its website action, preserve the case study and link to the repository where appropriate.

## Before publication

- Confirm the preferred email or professional contact URL and role wording. The name and portrait currently come from GitHub. A usable GitHub link stands in for the unconfirmed contact route.
- Check each description against the actual contribution. These are drafts from code documentation and the supplied images. For exact marketplace wording, copy only the project fields and original pictures into local files. No account access is needed.
- Mina will supply the final pictures. Review the two artwork-only cases, replace development captures and check every image for private or client data. The [content checklist](CONTENT.md) spells out what to capture.
- Test the static output with deep links, back navigation and direct reloads. Confirm keyboard order, focus return, touch, reduced motion, slow and failed images, empty search, clear search and a missing route. Measure real performance before making performance claims.
- The selected name is minatamer.com. Registration, DNS setup and deployment are separate from this design work.

## What was checked in the design study

The preview loaded all seven project pages at widths of 320, 390 and 1,280 px in Codex’s in-app browser. All four content sections appeared, images loaded and none of those pages overflowed horizontally. The 800 px layout used two columns. At 390 px the role begins within the first 572 px on all seven pages. Keyboard opening, Escape, returning focus, the light appearance and repository search were exercised. An isolated test held one cover pending and returned a missing-image response for another. Their reserved dimensions matched the loaded version on desktop and phone-sized viewports.

These checks use emulated viewport widths. Physical-device touch, screen-reader testing, production Next.js behavior and end-to-end use of the linked demos remain unverified.
