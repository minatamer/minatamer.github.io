# Page design for minatamer.com

Use the implemented app for current details. These values are starting points from Mina’s original study. Preserve the current implementation where it works. Adapt if Mina supplies a new direction.

## One page at different widths

| Decision | Working value | Why |
| --- | --- | --- |
| Frame | Center content up to 1,080 px. Start at 20 px phone gutters, 16 px on narrow phones. | Align the portrait, social links, first card and project back link. |
| Type | Geist Sans for body text, Geist Mono for dates and Geist Serif for the university. Desktop name up to 76 px and case title up to 35 px, phone 27–32 px, product names 20 px, body 16–17 px at 1.5–1.65, captions 14–15 px. | Hierarchy comes from alignment, weight and whitespace. Keep each text column near 55–70 characters when possible. |
| Dark | Page `#101114`, text `#FAF9F7`, supporting text `#B6B0A9`, divider `#353330`, active accent `#DFCBB7`. | A soft beige primary button echoes the portrait background on a charcoal canvas. |
| Light | Page `#F4EFE6`, panel `#FBF9F5`, text `#1B1916`, supporting text `#625C54`, divider `#CEC5B9`, active accent `#63472F`. | Enable manually for this visit. Always start dark. Preserve the same content hierarchy. |
| Surface | Small 10–12 px corner radius on media, hairline edge only where needed. Plain text below. | Avoid putting an already framed product shot inside another heavy card. |
| Movement | Instant navigation and content. Keep feedback brief, with 150–280 ms for controls and up to 460 ms for gallery and bio transitions. Let MT draw `<MT/>`, Mina Tamer, `{MT}` and `>MT_` in successive 18-second slots. Keep targets usable during movement. | The site should feel settled even while an image is loading. |

Keep the engraved curves of `app/surface.css` beside the portrait on phones and around the covers on desktops. Move the curves gently over 20 seconds, with less vertical movement on smaller screens. Keep the grain, lighting and reading sections still. Preserve the print and forced-color fallbacks.

Use the warm neutral tokens in `app/refresh.css` for UI, loading states, badges and calendar levels. The sticky header, dialog toolbar and image expand affordance use backdrop blur. Control outlines and the layout switch get a soft inner highlight. Preserve full-color pictures and logos. Check glass effects while scrolling over real thumbnails. Use the shared `liquid` class for all calls to action, including preview, retry, download and project navigation. Use `liquid quiet` for secondary social and email links. Keep statistics in one glass panel with no hover lift. Keep the introduction typographic. Set one engineering belief in Geist Serif and the short specialization in the existing sans serif. Preserve the location and clock. Omit decorative illustrations and rotating taglines. See [hero research](../../../../HERO-RESEARCH.md).

Reuse one header treatment, spacing scale, link style and focus ring. Changing from three columns to a reading view is useful. Changing fonts, backgrounds and the navigation model on every case study weakens continuity. Never theme the entire page to a project’s brand.

## Gallery · `/`

- Stack identity, GitHub, LinkedIn and Upwork, then the introduction and profile actions. Write the hero description in passive voice. Keep the expanded profile answers in the first person. Leave quotes and decorative graphics out. On wide screens, loop the seven supplied project covers every three seconds from the first entry in `content/projects.json`, following the listed order. Open a project by clicking the cover. Omit the redundant label, count and previous and next buttons. Check pointer, keyboard and dialog pauses, opening a case and returning to the same cover. Keep More about me as the only desktop profile action, with all five answers in a single reader. End the hero with four aligned actions. View all work shares the type, leading icon and quiet hover style of the three specialty links. Use the full project count for the fourth description when the descriptions are visible.
- On portrait phones, give the portrait its own line. Show just View all work and About me after the summary. Give both shortcuts equal space in a single row between fine rules. Use matching leading outline icons and the shared quiet action style. About me reveals five compact choices. Each opens its own answer. Keep the longer experience detail in What I build on short phones. Move the filters to Selected projects and keep tap targets at least 44 px high. Account for the sticky header and dynamic viewport height so the collection begins at or below the fold. Keep normal scrolling, keyboard focus and the root URL intact.
- Map the featured records in their maintained order. Use three equal columns above 960 px, two from 621 to 960 px and one below 621 px as a starting point. Aim for a 24 px desktop gap and 30–36 px between rows. Check the transition at 620/621 and 960/961 with real titles. Let an incomplete final row end naturally.
- Treat each card as one semantic button with a name and plain-language function. Use an internal directional cue for opening a case. Avoid nested external buttons or captions visible only on hover.
- Keep the title and summary in HTML even when printed on the image. Prefer “Retrosum” and “Financial dashboards from PDFs” over a stack-heavy heading. There is room for implementation details inside.

## Project dialog on `/`

Check entry from the grid, the entire list row and a filtered repository result. Keep the independent image retry above the row’s hit area. Use the shared scrollbar treatment in all dialogs and viewers. The dialog needs an identity, an explanation and a way to explore related work without prior history.

1. **Orientation.** Keep the copy and close controls in a sticky bar. Restore focus on close to the original control or the projects heading if that control is gone. Keep the same theme, outer margins and type family. Avoid repeating the entire homepage introduction.
2. **Opening.** Name the product and its function. Show Visit website as the primary external action when the URL is usable, then View code when the repository is public. Omit missing actions. Copy website link shares the exact external demo URL.
3. **Work.** On desktop start with roughly 60% media and 40% text, a 24–42 px gutter and aligned top edges. Give My role, Project description, Skills and Deliverables distinct labels. Size the gallery to each image’s intrinsic ratio with visible navigation, swiping, and an enlarging viewer. Hide navigation for a single image. A long annotated diagram can span the frame.
4. **Phone.** Stack the name and actions, first meaningful figure, role and description, skills, deliverables, with all figures reachable in the carousel. Do this in reading order when possible. Four Bagged pictures once pushed the role below 1,200 px. Test that the contribution stays easy to reach even when the gallery grows.
5. **Exit.** Label the return action All projects, Back to results or Repositories according to the origin. Include the next case’s icon and name. Keep Next within the selected specialty for filtered cards. Repository launches use the full collection. Preserve browser Back, scroll position and the originating card’s focus. Avoid wrapping the last case to itself or trapping users in an overlay.

Open projects in a native dialog with a brief entrance and exit. Store the selected slug in the current history entry. Next project replaces that selection so Back returns to the gallery or filtered results. Keep the URL at `/` on entry, change, return and reload. Keep metadata and the sitemap on the single canonical homepage. Update the document title while a project is open. Exclude raw editorial notes from public output.

## Repository index immediately below GitHub activity

Start a distinct GitHub section after the project divider. Use the logo, title and profile link on the same line above the calendar. Place the smaller Repositories heading, count and filters below the calendar. Use the full width for simple rows with repository name, primary language if present and a direct public source link. Let long names wrap on mobile. Avoid rows of decorative thumbnails, activity charts or star counts. Start with the reviewed snapshot, then refresh public data with independent validated fallbacks. Show the five latest pushes first. Offer an explicit control to expand every public repository. Search the entire set locally, including hidden rows. A query for “navigation app” should match a hyphenated name. Clearing search restores the prior view, count and input focus. Render the initial profile and public snapshots in the static export.

## Page rhythm and section navigation

The header has only the animated MT home button, manual theme switch and Get in touch. Do not restore section tabs or a mobile menu. Discover work and GitHub by scrolling. Give Work on Upwork the same monochrome Upwork mark as the social row. Keep the profile link beside the heading. Count each metric up on first entry and preserve the dated totals, including “5 figures USD”.

Use a vertical rule and dated entries for work history. Put the approved PDF download next to the heading, or below it on the smallest screens. Verify the attachment and original bytes. Place the original red, yellow and black GUC symbol at 26 CSS pixels without a background tile beside the graduation date. Give the live university name and degree the same left edge. Keep “in Cairo” together. Place the degree and linked thesis side by side where there is room, then stack them. Let the skill groups shift from four columns to two to one. Keep the spoken language levels separate. Use only the four language names and their levels in a definition list, two per row on phones. Omit greetings.

Use the shared easing for portrait, two name words, short summary and first heading. After the two-word entrance, keep both words still. Sweep a warm highlight through the name every 12 seconds and let small points of light sparkle on the letters in sequence. Leave at least ten seconds of rest and preserve the heading’s accessible name, letter spacing and footprint. Keep the mark’s footprint fixed. Prepare sections below the viewport for one transition. The footer fades in place. Never begin by dimming content that is already visible. Keep already seen rows still when scrolling back. Test both themes and compare the timing in [the motion study](../../../../MOTION-RESEARCH.md).

## Smaller surfaces

- **About and contact.** Provide a separate dialog for each topic in this order – What I bring, What I build, How I work, How I use AI and My stack. Keep the underlying page still and restore focus on close. Keep GitHub, LinkedIn and Upwork together. Open View Full CV (PDF) from Work history only. Keep the download in that dialog. Pair Get in touch with a mail icon. Keep the footer mark, email and social links. Omit a separate up-arrow. Add only evidence that helps a visitor understand how Mina works.
- **Missing route.** Show a specific heading and a working link to the root within the normal site frame. Keep the HTTP 404 behavior. No countdown redirects or animated illustrations.
- **Loading.** Static text and links should render immediately. Keep the media's reserved dimensions, muted surface and brief context while decoding. Let each image finish independently. Show an honest count only when there is a real total.
- **Unavailable image.** Keep the title and working project link. Use a quiet, distinct unavailable state without a broken image icon. Provide retry for recoverable requests. A case with no supplied pictures should omit its gallery and retain the text.
- **Empty content.** Distinguish a search with zero matches, an empty portfolio and an error reading data. A zero-match search offers Clear search. An invalid local record needs repair in the source and should never produce a fictitious project.

## Checks for affected pages

Navigate from the grid to a case, follow an adjacent case, return to the original card, then check Forward and the shared external website URL. Compare a single-image and multi-image project. Test a long repository name and no results. Check an image stalled beside a completed one, an error and recovery without a layout jump. Verify visible focus, 44 px primary targets, non-hover navigation, usable contrast and responsive motion. ALWAYS QA IN PHONE TABLET AND DESKTOP IN DIFFERENT SIZES. Test at least two widths in each class. Use only Codex’s in-app browser. Describe viewport simulation and physical-device results separately.
