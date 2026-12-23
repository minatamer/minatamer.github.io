# Pictures and project copy

## Work from the existing records

Mina will provide final thumbnails and interior pictures. The planning folder already has usable study images. Preserve these until replacements are supplied. Keep original files intact. Use only the owner’s supplied files, this portfolio’s existing material and explicitly approved public sources. Do not open Upwork or extract material from a logged-in profile.

Inspect the relevant `content/projects.json` record first. Use `slug` as its stable identity. `thumbnail` is the cover. Each `gallery` item has a local `src`, `kind`, `caption` and optional `alt`. `sourceTitle` preserves the long supplied title. `summary` is the shorter caption. `editorial` records review status and capture notes and belongs outside the public rendering. Keep `website` separate from the GitHub `source`. A product and its repository count as one repository.

Run this read-only check from the portfolio folder when a picture or project entry changes.

```sh
node .agents/skills/minatamer-portfolio-design/scripts/check-media.mjs
node .agents/skills/minatamer-portfolio-design/scripts/check-media.mjs --ratios 4:3,3:2,16:10,16:9
```

The script uses only Node’s standard library. It reads the JSON, image headers and paths on disk. It cannot determine what is safe to crop, whether a person consented to publication, whether a public demo still works or whether the supplied artwork is approved. An exit code of 1 identifies a data or file issue. A draft or missing screenshot alone is a review note.

## Choosing a frame

The seven working covers are 960 × 720. The original marketplace grid looked closer to 5∶4 because of its presentation. The current files have a 4∶3 ratio. Mina selected 4∶3 for this build. Reconsider only when new artwork or direction warrants it.

1. Compare real covers at actual card widths, including about 344 px on desktop and 280–350 px on phones. Put the busiest wordmark, lightest product UI and tallest composition beside one another. Check the first and last letters, subtitles, faces, product edges and bottom controls.
2. Start with the entire image visible. When comparing a second ratio, show it alongside the uncropped cover. For a 4∶3 source, filling 3∶2 discards about 11.1% of the height. At 16∶10 the loss is 16.7%, and at 16∶9 it is 25%. Centering shares the loss across both edges. A different focal point moves the crop without recovering the lost area.
3. Choose based on what is still legible, the amount of useful work visible before scrolling and visual balance across all supplied covers. Keep 4∶3 until Mina selects a different frame. If a wider frame wins but clips an important detail, use a fitted image on a quiet matte or a dedicated cover supplied for that frame. Do not stretch, bake in a crop, or synthesize missing pixels.
4. Keep **interior screenshots** at their intrinsic ratio by default. When a crop is expressly requested, preserve the original and apply the same source rectangle to the slide and the viewer. Reserve the exact size of the active picture for the carousel and the enlarged viewer. Fill edge to edge without stretching, empty bars or a fixed-height matte. Interpolate the frame shape as slides move. At rest the entire image or approved crop should fit. Check the loaded width and height against the frame, including new portrait, landscape and square files. Pair a mobile capture with a relevant desktop view only where both remain readable. Let dense screens open at a larger size on demand with a clear way back. Give social previews a separately composed frame when necessary.

Use width and height to reserve space. Show the project name and a quiet progress line while decoding. Keep Retry operable over the card or slide if loading fails. Test that adjacent images stay visible and that focus moves to a usable control on retry. Keep the caption under its own image and the project title outside the artwork. Use empty alt text on decorative covers whose button already names the product and function. For informative figures, describe the useful visible state. Captions explain the significance without repeating the alt text word for word. Label overview artwork distinctly. Never present an illustration as a running interface.

## Writing an honest case study

A client needs the task, the contribution and the visible result. Keep the first reading short. Name the person’s actual work under **My role**. Under **Project description**, explain what a visitor does and what changes. **Skills** should describe tools actually used. **Deliverables** should name two or three concrete capabilities. Include deeper decisions only when supported by a project record or Mina’s explanation.

For example, a concise Choreograph description can say “A customer checks a service policy, gets a quote and confirms a time. The same appointment appears on the business calendar.” This gives two pictures a specific purpose. Do not present that text as a verbatim marketplace entry.

Avoid invented revenue, customer counts, employers, solo authorship, performance claims or promises about production integrations. Keep demos, sample transactions and development screenshots clearly identified. The seven supplied descriptions, roles and skill lists have been transcribed. Treat replacements as drafts until Mina confirms them. Keep screenshots containing account UI, customer data, financial records, CVs or interview transcripts out of public output unless cleared for display.

## What to look for in the next pictures

| Project | Two views that tell one story |
| --- | --- |
| Choreograph | Keep the 14 supplied PNGs in order from landing page to document library. Check direct navigation to all 14 on compact and wide layouts. |
| Retrosum | Ten supplied screenshots in order. Use 16∶9 windows on the tall screens only, showing both charts on slide 6 and totals with the first invoice on slide 9. |
| Bagged | Ten original screenshots in order. Show the tasting event draft and preview, then the Bakery layout before and after edits in Elementor and Ask Bagged. |
| Roomedy | Fourteen original screenshots in order. Keep the 3D and 2D views of the same room together and distinguish the estimated dimensions and proposed changes. |
| ScreenPilot | Preserve the five submitted screens in order, from the landing page through the evidence map and organized notes |
| ClipBuilder | Ten original screenshots in order. Keep the complete editor visible for both full vertical and square video framing. |
| Retailor | Keep all nine screenshots in order. Show the FORME checkout on slide 7 and its matching order on slide 9. Identify the sales figures as demo data. |

These are suggestions for selecting supplied material, not prerequisites for a text-first case. For each delivery, map files by product and visible state. Preserve ambiguous files for review. Never substitute one project’s image into another. Keep unpublished originals outside public build assets.
