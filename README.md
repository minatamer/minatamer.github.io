# ![Mina Tamer · Full-stack software engineer](docs/cairo.svg)

I build web and mobile apps in Cairo, Egypt. This portfolio walks through seven of my projects, screen by screen, with notes on what I designed, what I built and the tools I used.

The computer on the homepage has a view of the Nile. Try the orange key.

[Email me](mailto:minatamer11@gmail.com) · [LinkedIn](https://www.linkedin.com/in/mina-tamer-771156265/) · [View CV (PDF)](public/Mina-Tamer-CV.pdf)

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

## How the portfolio works

I built the site with **Next.js, React and TypeScript**. The build exports the homepage and each [case study](app/work/%5Bslug%5D/page.tsx) as static HTML, with a shareable URL for each project.

- **[The desk](components/Workstation.tsx)** layers interactive keys, a mouse and a floppy disk over pixel art. Both games run inside the monitor.
- **[The gallery](components/Screens.tsx)** lets you swipe through screenshots, use the arrow keys or zoom in to read the interface.
- **[GitHub activity](components/GitHubData.tsx)** starts with a saved contribution calendar. The site shows repositories and source links only after GitHub confirms they’re public.

<details>
<summary><strong>What can I do at the desk?</strong></summary>

- **Orange key** opens [Pong](lib/nile.ts). Drag on the monitor or keyboard, or use ↑ and ↓. First to three wins. Press Space to pause and choose Rematch to play again.
- **Spacebar on the desk** starts a [15-second typing sprint](lib/typing.ts). The clock starts on your first letter. The monitor shows your speed and accuracy at the end.
- **Floppy disk** switches between the Cairo skyline and my photo.
- **Mouse** lets a much smaller mouse loose on the keyboard.

Press Esc or tap the same key on the desk to leave either game.

</details>

## Run locally

Run these commands from the repository root with **Node.js 24** and **npm**.

```sh
npm ci
npm run dev
```

Open [127.0.0.1:3000](http://127.0.0.1:3000/). You can run the site without API keys.

<details>
<summary><strong>Build, test and preview the static site</strong></summary>

Stop the dev server first if it’s using port 3000.

```sh
npm run build
npm run check
npm test
npm run verify
npm start
```

The build writes the site to `out/`. The checks cover TypeScript, media, GitHub feeds and the exported pages. `npm start` serves that export on port 3000. Rebuild after source changes.

</details>

<details>
<summary><strong>Update the content</strong></summary>

- **Projects** appear in [catalog order](content/projects.json). Keep [stack labels](content/order.ts) and [illustrations](components/Print.tsx) aligned with the catalog.
- **Screenshots** live in [media/](media/). Add each file and its caption to the project’s gallery. The [media script](scripts/media.mjs) generates image imports before development and production builds.
- **Profile** details and Upwork figures live in [site.ts](content/site.ts). Edit [About me](components/Bio.tsx) and the [career timeline](components/Experience.tsx) separately.
- **Before publishing**, review the CV and screenshots for personal or client information. Both the repository and the export include the original PDF.

See [content notes](CONTENT.md) and [browser checks](QA.md) for the review history.

</details>
