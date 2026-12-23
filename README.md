# ![Mina Tamer · Full-stack software engineer](docs/cairo.svg)

I build web and mobile apps in Cairo, Egypt. This portfolio walks through seven of my projects, screen by screen, with notes on what I designed, what I built and the tools I used.

The computer on the homepage has a view of the Nile. Try the orange key.

[Live portfolio](https://minatamer.github.io/) · [Email me](mailto:minatamer11@gmail.com) · [LinkedIn](https://www.linkedin.com/in/mina-tamer-771156265/) · [View CV (PDF)](public/Mina-Tamer-CV.pdf)

## Projects

| Open app | Feature and screenshot |
| --- | --- |
| [Choreograph](https://trychoreograph.com/) | Ask the AI front desk a question and [see the passage behind its answer](media/choreograph-06-source.png). |
| [Retrosum](https://retrosum.com/) | Trace a figure on a financial dashboard back to [the original PDF](media/retrosum-08-documents.png). |
| [Bagged](https://trybagged.com/) | Build a bakery website in WordPress and [edit the homepage in Elementor](media/bagged-08-elementor.png). |
| [Roomedy](https://tryroomedy.com/) | Turn room photos into a floor plan and [rearrange the furniture in 3D](media/roomedy-13-desk.png). |
| [ScreenPilot](https://tryscreenpilot.com/) | Run a voice interview and [check the notes against the conversation](media/screenpilot-review-notes.png). |
| [ClipBuilder](https://tryclipbuilder.com/) | Cut a conversation into vertical clips and [time captions and camera moves](media/clipbuilder-06-timeline.png). |
| [Retailor](https://tryretailor.com/) | Build a store from clothing photos and [trace a day’s sales to individual orders](media/retailor-09-sales.png). |

## How it works

The site uses **Next.js, React and TypeScript**. It exports a static homepage and seven [project pages](app/work/%5Bslug%5D/page.tsx), each with its own URL.

- **[Pixel art workstation](components/Workstation.tsx)** · The orange key starts Pong. The spacebar starts a 15-second typing test. Both run inside the monitor.
- **[Project galleries](components/Screens.tsx)** · Swipe or use the arrow keys to browse screenshots. Zoom in to read the details.
- **[GitHub activity](components/GitHubData.tsx)** · The calendar starts from a saved snapshot. Repository listings and source links appear once GitHub confirms they’re public.

## Run locally

With **Node.js 24** and **npm** installed, run the following from the repository root.

```sh
npm ci
npm run dev
```

Open [127.0.0.1:31741](http://127.0.0.1:31741/). Development and the exported preview share this default port. No API keys are required.

## Build and test

```sh
npm run build
npm run check
npm test
npm run verify
```

The build writes the static site to `out/`. The checks cover TypeScript, project images, GitHub data, exported pages and game logic.

To preview the export, stop the development server and run `npm start`. Rebuild after source changes.

On each push to `main`, the [Pages workflow](.github/workflows/pages.yml) runs the build and checks, then publishes `out/` to GitHub Pages.

## Update the site

- [Project catalog](content/projects.json) sets the project order, descriptions and screenshot captions. Add images to [media/](media/). The [media script](scripts/media.mjs) generates imports before development and production builds.
- [Stack labels](content/order.ts) and [project illustrations](components/Print.tsx) follow the catalog order.
- [Profile](content/site.ts), [About me](components/Bio.tsx) and [work history](components/Experience.tsx) hold the personal details.
- `npm run refresh:activity` updates the [contribution calendar](content/github.json) from the public GitHub profile.
