# Mina Tamer · Portfolio

A Next.js App Router portfolio for **minatamer.com**, built as one static page. Each card opens an animated project dialog. The MT home control and project previews keep `/` in the address bar. Browser Back closes the preview and Forward restores it. Copy website link shares the external demo URL. The repository list follows the GitHub calendar. Work on Upwork, work history, education and skills follow in order. The local app is the current version. [The original design plan](PLAN.md) and [earlier HTML study](preview.html) remain available as historical references.

See [goals and acceptance criteria](GOAL.md), [browser checks](QA.md), [hero research and ranking](HERO-RESEARCH.md) and [30 hiring discussions](RECRUITER-RESEARCH.md). Each visit opens in dark mode. The light theme is a manual choice for that page load. Keep only MT, theme and Get in touch in the header at every width. The introduction sits below the identity and social links on all screens. The GitHub heading and profile link group the contribution calendar and repository search together.

Keep the introduction focused on engineering. The first viewport contains the profile, five topics and three shortcuts to relevant projects. View all work restores the full collection without changing the URL. The specialty mapping lives in `components/Collection.tsx`. Assign each new project slug to its primary group. See the [40-site study](ENGINEER-PORTFOLIOS.md). Keep Cairo as location and local time only. Reuse `liquid` on every CTA, including in dialogs and recovery states. Add `primary` to the strongest action and use `quiet` for low-emphasis social and email links. The styles live in `app/glass.css`. One passive listener in `components/LiquidLight.tsx` tracks pointer highlights.

## Run locally

Use Node 24 and npm. From this folder run these commands for a production preview.

```sh
npm ci
npm run build
npm run check
npm test
npm run verify
npm start
```

The [default local preview](http://127.0.0.1:3000/) serves only the static export from `out/`. Set `PORT` to choose another port. The current review session uses [port 3377](http://127.0.0.1:3377/). For live editing, run `npm run dev` on its own. Build again after updating source files to refresh the production preview.

## Where to edit

- **Projects** live in [projects.json](content/projects.json). Preserve slugs so that project buttons, history and icons stay connected. The grid caption is short. The detail subtitle uses the supplied long title. The role, description and five skills per project come from the supplied project captures. Deliverables summarize concrete capabilities.
- **Pictures** live in [media](media/). The seven covers use 960 × 720 WebP at 4∶3. Gallery pictures keep their own proportions by default. When Mina requests a crop, specify `crop` with `x`, `y`, `width` and `height` in pixels measured from the original’s top left. This sets the same visible area in both views and keeps the source intact. See Retrosum slides 6 and 9. Add ordered records to the project’s `gallery` with `src`, `caption` and `kind`. For longer galleries, add a short `label` to each image for the compact picker. Include `alt` when the image needs its own description. The viewer falls back to the caption for older records. For a screenshot with large side gutters, optional `zoomInset` gives the left inset as a fraction of the image width. This affects the initial pan when zoomed and leaves the complete picture available. The carousel adds arrows, keyboard controls, swipe and image positions when there are at least two pictures. Product icons are in `public/marks` and mapped in `content/cases.ts`. Change the records first and then run the build. The media script generates [the image imports](content/pictures.ts). Do not edit the generated imports by hand. Keep private originals outside this directory.
- **Experience and education** use [the timeline and academic layout](components/Experience.tsx). View Full CV (PDF) in Work history opens a [paper preview](components/CvPreview.tsx) with zoom, selectable text and a download of [Mina’s original December 2026 CV](public/Mina-Tamer-CV.pdf). The reader loads PDF.js only when opened. Both the preview and download use the same one-page file. The build copies the matching PDF.js worker locally. The source package and static export contain the entire document, including personal contact details. Review the file before sharing a build or repository.
- **Contact and Upwork** use [site.ts](content/site.ts) and [the homepage](app/page.tsx). Update the period and completed versus active counts together with the four headline values when Mina supplies a new snapshot. The [statistics](components/UpworkStats.tsx) count up once as each enters view. Keep “5 figures USD” together. The [bio](components/Bio.tsx) offers five independent dialogs for team value, services, work style, AI use and tools. The public profile link is a normal outbound link. Upwork data stays manual. See the [approved API process](https://support.upwork.com/hc/en-us/articles/115015857647-How-to-request-an-API-key-from-Upwork) before considering an integration.
- **Repositories** start with [a local snapshot](content/repositories.json). The 31 records include the seven featured products. Each direct source link leads to a public repository. A language is omitted when absent.
- **Styles** are in [globals.css](app/globals.css), [pages.css](app/pages.css), [theme and sections](app/refresh.css) and [dialog and carousel](app/dialog.css), [experience](app/experience.css) and [motion](app/motion.css). The project-specific [design skill](.agents/skills/minatamer-portfolio-design/SKILL.md) also covers media selection and page reviews.

## GitHub activity

The [public profile](https://github.com/minatamer) inspired a calendar that also works when GitHub is offline. GitHub’s [contributions reference](https://docs.github.com/en/account-and-profile/reference/profile-contributions-reference) explains why the label covers more than commits. The [developerFolio discussion](https://github.com/saadpasta/developerFolio/issues/793) and [React GitHub Calendar](https://github.com/grubersjoe/react-github-calendar) informed the interaction. The implementation here is local and uses no third-party widget script.

The first [snapshot](content/github.json) covers December 21, 2025 through December 20, 2026. The 365 visible days sum to **2,071 contributions on 87 days**. The annual headline was 2,074. The card uses the explicit daily values. Focus the chart and use the arrows or point at a day to see its count. No proficiency score or productivity estimate is inferred.

### Automatic updates

The browser checks the [GitHub repositories API](https://docs.github.com/en/rest/repos/repos#list-repositories-for-a-user) and the [public contributions service](https://github.com/grubersjoe/github-contributions-api) when the page is visible and a cached result is missing or 15 minutes old. Returning to the tab checks freshness. Going back online triggers a new attempt. No background job runs when the site is closed. Upstream data can lag a push. The calendar covers contributions of several kinds.

[Feed validation](lib/github.ts) checks ownership, visibility, pagination and daily continuity. The [shared data provider](components/GitHubData.tsx) saves each successful result locally. Invalid responses, timeouts and rate limits preserve the previous data with a retry action. Automatic retry follows in five minutes while visible. Hover over the contribution total or repository result count to see the last successful check. Visitors request the public feeds directly without credentials or a referring URL.

New public repositories appear in the searchable index. The seven selected case studies, private source choices and media remain curated separately. Run `npm test` for offline feed tests. The optional `npm run refresh:activity` updates the bundled offline starting point only.

See [QA.md](QA.md) for the local acceptance checks, device sizes and limitations.

## Review before making it public

The [content notes](CONTENT.md) document all 72 gallery screenshots. Choreograph and Roomedy each use all 14 supplied screenshots. Retrosum, Bagged and ClipBuilder each use all ten screenshots supplied for them. ScreenPilot uses five screenshots. Retailor uses nine, including a demo checkout and the matching order on the sales dashboard. Check any invoice, interview or client data before release. The domain is the intended origin for metadata. No hosting, domain purchase or publication is part of the local build.

[Motion and biography research](MOTION-RESEARCH.md) · [Design references](RESEARCH.md) · [Additional page and GitHub research](DESIGN-RESEARCH.md) · [Cover comparison](cover-comparison.html)
