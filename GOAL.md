# Mina Tamer · Portfolio acceptance plan

**Goal** — A recruiter or client can understand Mina’s work, open a real example, inspect the code, read the original CV and contact him from `/` and seven dedicated project pages. The site works without a marketplace account. The latest owner decisions below govern the implementation.

**Acceptance** — Each current subgoal must have a result supported by the indicated test. Every request in the chronological index must map to at least one subgoal and every subgoal must map back to a request. Verify visual interactions in the running site. **QA** — Compare the running [local build](http://127.0.0.1:3377/) with the [browser results](QA.md), run the checks under I and verify the exported files. No release or domain change is part of this goal.

## K · Workstation redesign

On `quirky-redesign` group K supersedes the earlier single-page, portrait, theme, motion, navigation and packaging requirements where they differ. Preserve the original professional branch. This review covers the local static export, including seven individual project pages.

| ID | Acceptance criterion | Verification |
| --- | --- | --- |
| K1 | Cream paper, charcoal night mode, orange accents, black MT with an orange square on a rounded white favicon in both themes, pixel social marks, animated moon and sun, lower shortcuts after the hero. In dark mode the monitor shows Cairo in warm white, near-black ink and orange. | Check both themes, mobile and desktop. Verify the monitor palette, game contrast, icon and links in the export. |
| K2 | Give the five About topics project-independent copy and relevant monochrome illustrations. Keep Stack labels and tools easy to scan on small screens. Reveal illustration color on mouse hover only. Keep Cairo on the monitor, the original full-color photo behind the disk, Pong on the orange key and a typing sprint on the illustrated spacebar. Highlight the left mouse button and let a pixel mouse tap Enter to show a heart. | Turn pages, check Stack wrapping and topic height, test disk loading and retry, verify the mouse animation and other controls, test keyboard and pointer input and run the physics and typing checks. |
| K5 | Give Get in touch and the section shortcuts a slow, interruptible scroll. Keep the footer focused on email, social links and the paper airplane. Omit the standalone up arrow. Preserve clean URLs, a compact contact control, precise device highlights, softer single-ink icons and View PDF. | Verify footer links on home and project pages. Check interruption, focus, project returns, the profile disk and mouse, both themes and the PDF dialog. |
| K3 | Keep curated order. Give each project moving ink, a URL, a landing-first gallery with numbered keys and previews, labeled Stack disks, feature icons under What I built, the Skills tree and illustrated navigation. Exclude the two long Retrosum scrolls and trim captured browser gutters. | Verify all seven exported pages, stack names, features, skills and reading order. Check long names and complete rows of keys on phones. Test hover, keyboard navigation, errors, return paths and artwork. |
| K4 | Show only verified public code. Preserve the CV, education and languages. Keep the vertical Work history timeline with pixel art for each role. Describe how Mina manages Upwork projects, designs the architecture and interfaces, gathers feedback and delivers the app. Center Job Success, Hours worked and Total jobs in three equal columns. Omit earnings, status and date rows. Add pixel skill marks and motion to Upwork, GitHub and contact art. | Verify API privacy and retry rules, three aligned counters on phone and desktop, original PDF bytes, the timeline copy and layout in both themes, contact links and artwork interactions. |

## Earlier decisions on the professional branch

- The single page replaces separate project routes, fragment links and the old HTML study. It preserves project history through dialogs.
- The header has only the animated MT home control, manual theme switch and Get in touch. Remove the whole section selector, including its collapsible version. The footer stays as last approved with a home mark, name, role, email, social links and copyright.
- Requests 72 and 73 retire the proposed quote. Place a practical way to browse work by specialty below the profile. Keep all seven available through normal scrolling on first visit and through View all work.
- Follow the phone reading order on every screen. No desktop bio beside the portrait. Each topic opens one answer.
- Dark at every load, warm light by choice, original project colors. Use the original red, yellow and black GUC symbol. Its previous neutral rendering is retired.
- Keep motion enabled and restrained. Prepare an entrance below the viewport, never reset content that is already visible, and keep the footer stationary.
- “5 figures USD” is the only public earnings amount. Use the supplied monthly snapshot. The website must make no automated Upwork requests.

## A · Establish scope and evidence

**Acceptance** — A self-contained local Next.js project, with a repository-specific skill and the requested design, domain and hiring research. **QA** — Verify the project files, inspect section-level counts and sample the cited work. **Result** — Audited against the saved studies. Current prices and popularity were not rechecked.

| ID | Acceptance criterion | QA and evidence |
| --- | --- | --- |
| A1 | The project lives in Work/portfolio, uses Next.js and React, exports static files and runs locally. | Inspect [package.json](package.json), build and open port 3377. Check the PDF and cold root. No backend, marketplace login or deployment required. |
| A2 | The product work dominates a professional, restrained presentation without a blocking intro or unrelated widgets. | Compare the portrait and first project at phone, tablet and desktop widths. Review the seven supplied covers against the short, task-based captions. |
| A3 | Study at least 20 portfolio sites and 15 deeper examples beyond landing pages. | Count 28 [portfolio references](RESEARCH.md), including four marked as indexed, and 15 paired destinations in the [implementation study](DESIGN-RESEARCH.md). Each pair has an adaptation. |
| A4 | Check the four named domains and professional variants. Use minatamer.com as the chosen origin. | Count the 15 saved [Cloudflare checks](DOMAINS.md). Inspect the export’s canonical URL and single sitemap entry. No purchase or ongoing availability claim. |
| A5 | Review ten further open-source portfolio implementations and ten relevant public skills. | Verify 10 distinct repository references and 10 distinct skill files in [DESIGN-RESEARCH.md](DESIGN-RESEARCH.md), plus six broader references. Skill popularity is represented by repository stars, with no per-file estimates. |
| A6 | Research at least 10 biography approaches, 20 motion examples, previously studied skills and more than 20 independent hiring threads. | Count [14 biography patterns and 24 motion references](MOTION-RESEARCH.md) and [30 unique discussion threads](RECRUITER-RESEARCH.md). Check how their recommendations inform C and H. |
| A7 | The design skill stays local and includes the exact device QA instruction. | Follow [AGENTS.md](AGENTS.md) to [SKILL.md](.agents/skills/minatamer-portfolio-design/SKILL.md), validate it, and check “ALWAYS QA IN PHONE TABLET AND DESKTOP IN DIFFERENT SIZES”. |

## B · Navigation and footer

**Acceptance** — Three header controls at every size, a familiar footer and one root URL. **QA** — Inspect rendered buttons, keyboard order and dialog history. **Result** — Verified in the local browser.

| ID | Acceptance criterion | QA and evidence |
| --- | --- | --- |
| B1 | Show MT, theme and Get in touch only. No desktop tabs, hamburger or hidden focusable menu. | Inspect the banner at all widths. Tab from MT to theme and contact. Check [Chrome.tsx](components/Chrome.tsx) for leftover navigation or scroll listeners. |
| B2 | The contact CTA uses an envelope. Contact opens with email and LinkedIn and restores focus. | Use Enter and Escape. Check the mail destination, visible close control, and no horizontal clipping. No messages sent. |
| B3 | Preserve the approved footer with its home mark, identity, email, GitHub, LinkedIn, Upwork and copyright. | Check its links and mobile wrap. Activate MT and verify return to the top without adding a hash. Compare footer source with the approved version. |
| B4 | Order introduction, work samples, GitHub, Upwork, work history, education, skills and footer. Keep `/` throughout. | Check DOM order, open a project, advance, use Back and Forward and close. Confirm no internal fragment or secondary case URLs. Keep the skip action available. |

## C · Recruiter introduction

**Acceptance** — The lead is short and accurate, with five independent answers. **QA** — Read each answer, check keyboard focus and compare the hero at multiple widths. **Result** — Verified against [Bio.tsx](components/Bio.tsx) and the page.

| ID | Acceptance criterion | QA and evidence |
| --- | --- | --- |
| C1 | Show Mina’s portrait, full name, role, Cairo time and exactly three social links – GitHub, LinkedIn and Upwork. Use passive voice in the two-sentence hero description. Keep the plural “Upwork clients across multiple projects” in the introduction and detailed profile. | Check link targets against the supplied profile and CV. Check the plural in both lead and detail. |
| C2 | Keep five independent answers in the same order. More about me opens a reader with the five topics on laptops and tablets. On phones About me reveals the five direct choices. | Check one answer at a time, keyboard selection, scrolling, Escape, focus recovery and reopening at the top. |
| C3 | Preserve the detailed profile’s SaaS, commerce, existing codebases, dashboards, payments, AI, CRM, bookings, extraction, media and interactive apps. | Compare What I build with the supplied profile. Check the three service groups and full-time developer and QA context. |
| C4 | Preserve the work process and technology detail. | Compare How I work and My stack to the provided text, including personal testing, suggestions, React, Next.js, Python, cloud, AI and Flutter. |
| C5 | Sell team value through a personal letter with a specific example of ownership. | Check the booking example for customer and staff against Choreograph, plus QA and handoff against the CV. Reject unsupported testimonials or fabricated metrics. |
| C6 | Explain positive daily AI use since 2025 and ownership of design, flow, architecture, code and quality. | Read the separate AI answer, including its concrete codebase example, reviews and tests. “Cloud Code” was interpreted as Claude Code alongside Codex. |
| C7 | Keep the profile in one column. Use the opposite side on desktop for a clickable stack of covers starting with the first Selected project and following the listed order. | Watch all seven covers loop every three seconds without labels, counters or arrows. Check hover, focus, dialog pauses, direct opening and return. Verify the collection begins at or below the first viewport. |

## D · Selected projects and images

**Acceptance** — Each of the seven supplied projects is useful in either layout, with complete project details and the requested image framing. **QA** — Compare [records](content/projects.json) with the export and inspect grid, list and dialogs. **Result** — Verified for supplied media. Additional photography remains an owner handoff.

| ID | Acceptance criterion | QA and evidence |
| --- | --- | --- |
| D1 | Seven original 4∶3 covers in the supplied order. Clear project names and short summaries. | Check 960 × 720 source dimensions, original file bytes and grid behavior on either side of 620 and 960 px. |
| D2 | Preserve all roles, descriptions, skills, deliverables, site and code links. | Verify 7 roles, 7 descriptions, 35 skills, 21 deliverables, all demo and repository URLs and 72 captions in the export. Deliverables summarize supported features. |
| D3 | The count belongs beside Selected projects. Grid and list controls are distinct. The whole row opens the correct project. | Test cover, title, description, padding, gap and arrow. Open by keyboard, close and check focus. Retry on a failed image must be separate. |
| D4 | Use a smooth dialog with clear project identity, website, code, copy, gallery, content, next-product icon and return action. | Follow the next project, check the product icon and name, then use browser history and Escape. The share action should copy the actual website. |
| D5 | Each regular and enlarged photo fills its native frame or an explicitly requested crop without bars. Multiple pictures enable a smooth, user-controlled carousel. | Verify artwork and screenshots, paging, indicators, zoom and nested Escape. Verify the 14 Choreograph, ten Retrosum, ten Bagged, 14 Roomedy, five ScreenPilot, ten ClipBuilder and nine Retailor images in order, including distinct captions and alternative text. Check that only Retrosum slides 6 and 9 use 16∶9 crops and both show the same area when enlarged. Keep all ten Bagged pictures at 1366 × 679 with the separate 4∶3 cover. Verify that Roomedy shows the same bedroom in 3D and 2D on slides 7 and 8, followed by the proposed layout on slide 14. Keep the whole ClipBuilder interface visible, including the square preview inside slide 10. Verify that Retailor links the sample order in slide 7 to the sales detail in slide 9 and labels the amounts as demo data. Check narrow gallery selection by name, all 14 wide indicators, and retry after failure. Single-image cases omit redundant controls. Check [CONTENT.md](CONTENT.md) for remaining pictures and review items. |

## E · GitHub activity and public work

**Acceptance** — One recognizable GitHub section with an activity calendar and usable index that stays current. **QA** — Test public data, keyboard interaction and independent failures. **Result** — Passed with a live page and isolated test data. An actual push was unnecessary.

| ID | Acceptance criterion | QA and evidence |
| --- | --- | --- |
| E1 | Start after a divider below the projects. Use a GitHub logo, heading and single profile CTA on one line. Put the activity card before a smaller Repositories title and count. | Verify visual order and one profile destination inside the group. Inspect calendar arrow-key readings. Confirm no navbar shortcut or duplicate CTA next to the search field. |
| E2 | Keep name search, All languages, filters, count, direct source links, more or fewer rows and curated project entry. | Try TypeScript with Retrosum, open the case, enter a query with zero matches, reset, expand and collapse. Count 31 public records in the fallback, including the seven cases exactly once. |
| E3 | Automatically refresh contributions and repositories. Keep the last valid data during pending, partial and failed requests. | Check [feed code](components/GitHubData.tsx) and isolated phone and desktop retry tests. Fifteen-minute freshness while visible, focus and reconnect checks, independent retry, and no embedded credentials. The totals can include several kinds of contributions. |

## F · Upwork statistics and presentation

**Acceptance** — Use exactly the owner-supplied December 2026 figures. Visitors can understand the results without opening Upwork. **QA** — Verify values in the export, first scroll, settled state, re-entry and manual theme switch. **Result** — Passed. The dated snapshot is manual.

| ID | Acceptance criterion | QA and evidence |
| --- | --- | --- |
| F1 | Work on Upwork uses its symbol and one Upwork profile CTA in the title row. Omit the rank badge. Keep Upwork alongside the other social links. | Compare href with the supplied profile string without visiting it. Check header alignment down to 320 px. Do not scrape Upwork. Update only from future supplied data or a separately authorized integration. |
| F2 | Job Success settles at **100%**. | Sample intermediate numbers on scroll. Check the final number and percent sign in visible and accessible text. |
| F3 | Hours worked settles at **1,181**. | Verify the thousands separator, stable width and the same final value on phone and desktop. |
| F4 | Show **5 total jobs**, **4 completed**, **1 in progress** and **December 2026**. | Verify the split adds to five and the date is visible next to the breakdown. |
| F5 | Total earnings settles at **5 figures USD**. The currency is smaller, legible and on the same line. No exact earnings amount. | Compare labels, fit and contrast at all tested sizes and both themes. Check exported text and accessible names. |
| F6 | Animate all four metrics once as each becomes visible, without a final-to-zero flash. | Verify the offscreen state, intermediate values, final values, scrolling back and theme toggle. A reload starts a new visit. The static export carries complete values without JavaScript. |

## G · Career, education and skills

**Acceptance** — Distinct, aligned sections and the exact supplied document. **QA** — Check the PDF hash, visible content, narrow layouts, typography and school symbol. **Result** — Passed with the owner’s latest copy and color changes.

| ID | Acceptance criterion | QA and evidence |
| --- | --- | --- |
| G1 | Omit a CV shortcut from the intro. Place View Full CV (PDF) in Work history, with the original PDF download inside its preview. | Confirm the three social links, single download, PDF response and byte equality with the supplied December 2026 document. |
| G2 | Show both roles on a vertical timeline. Explain early client feedback in plain language. | Check dates, titles, O-Projects and independent work. Confirm “I show clients working features early so they can give feedback before launch.” replaces the vague time-zone sentence. |
| G3 | Use only the original red, yellow and black GUC emblem with no wordmark or recoloring. It must remain crisp and readable. | Compare with the university artwork. Check the 62-pixel symbol rendered at 26 CSS pixels without a background tile, using the original colors at over twice the display resolution. |
| G4 | Make skills scan differently from the timeline and academic block. | Check the four groups and distinct language levels. Inspect one, two and four-column behavior. Preserve the CV’s actual technologies and proficiency levels. |
| G5 | Align the university and degree on one left edge. Allow natural breaks, keep “in Cairo” together and keep the thesis distinct. | Check one or two lines at every tested width. Verify the symbol next to the graduation date, June 2025, GPA 1.23, A+ thesis and link. Compare stacked and two-column layouts. |
| G6 | Open the actual PDF in a native dialog on `/`. Expand the sheet from the trigger, settle the corner and return to the opener. Make zoom, scroll and download available without leaving the page. | Check phone, tablet and desktop, light and dark. Exercise zoom, keyboard, dismiss, focus and scroll restoration. Verify loading, interrupted transfers and retry on phone and desktop. |

## H · Typography, theme and motion

**Acceptance** — Consistent surfaces, legible text, intentional movement and no scroll resets. **QA** — Compare themes, reload, inspect visual states and sample scrolling in both directions. **Result** — Passed in the tested environment. Physical device frame rates remain unmeasured.

| ID | Acceptance criterion | QA and evidence |
| --- | --- | --- |
| H1 | Default dark on every load. Use charcoal with bronze highlights by default and warm ivory in manual light mode. Frame the covers with slowly moving curves and carry a still texture through the reading sections. Preserve the original art. | Switch to light, inspect contrast at multiple widths and reload. Verify the root is dark before interaction. No system or stored theme switch. |
| H2 | Share the glass effect across CTAs, overlapping controls and Upwork metrics. Use shared slim rounded scrollbars on all scrolling surfaces. | Inspect sticky header, switch, dialog bar and image controls over art. Compare page, biography, projects and zoom. Preserve native scrolling with transparent tracks and a fallback. |
| H3 | Coordinate portrait, name, supporting content and section entrances. After entry, pass a subtle band of light and a few sparkles across the stationary hero name. Leave a long rest before the next pass. | Check the common easing, reading order and uninterrupted controls. Watch a full 20-second background cycle on the introduction and confirm that the letters, adjoining text and controls stay in place while the shimmer passes. Repository rows must have only one entrance effect. No reduced-motion branch or scroll hijacking. |
| H4 | Keep MT stable between four subtle phases including the full name. | Check angle brackets, Mina Tamer, braces and prompt in 18-second slots over 72 seconds. Inspect the narrow stacked name, stable hit area and clearance from theme and contact. |
| H5 | No flash, late downward reset, repeated animation or scrollbar jump when scrolling. | Measure opacity and document height on rapid entry, scroll past the bottom and return. Content already visible must stay in place. See [scroll measurements](QA.md). |

## I · Verification and delivery

**Acceptance** — One complete record that can be checked again, a passing export and a usable preview. **QA** — Run the commands below, compare the index to the detailed checks, and verify the files delivered. **Result** — See [QA.md](QA.md) for evidence and limits.

| ID | Acceptance criterion | QA and evidence |
| --- | --- | --- |
| I1 | ALWAYS QA IN PHONE TABLET AND DESKTOP IN DIFFERENT SIZES. Test dark and light, annotated viewports, focus, pending, partial, loaded, retry and no clipping. | Use the Codex in-app browser only. Record dimensions and detail which interactions were sampled. Separate viewport simulations from physical devices. |
| I2 | Keep all requests in this conversation in one chronological index. Include revisions, acceptance, QA and outcomes for every group and child. | Check that the identifiers below resolve in both directions. Mark earlier decisions as retired, and update the repo skill with later clarifications. |
| I3 | Build, type-check, verify media, feed rules, project content and local skill. Keep source and ZIP consistent with Work/portfolio. | Run `npm run build`, `npm run check`, `npm test` and `npm run verify`. Compare packaged source bytes, reopen the local root and restore the default viewport. |

## J · Make the introduction memorable and share liquid glass across the site

**Acceptance** — Prioritize Mina’s engineering perspective and specialization, a consistent material for all CTA types and a clear visual hierarchy in the repository, results, education and language sections. **QA** — Use the original local page in both themes at multiple widths. Exercise actions, inspect actual content and run the exported markup tests. **Result** — See [hero ranking](HERO-RESEARCH.md), [40 engineering sites](ENGINEER-PORTFOLIOS.md) and [glass and profile checks](QA.md#glass-and-profile-checks).

| ID | Acceptance criterion | QA and evidence |
| --- | --- | --- |
| J1 | Rank ten different hero additions by usefulness, fit, evidence and upkeep. Explain tradeoffs with sources. | Read the original ranking and compare the later decision with the first screen. Request 69 supersedes the first choice. |
| J2 | Introduce Mina as an engineer with his specialization, Cairo clock, social links, stacked description and five focused answers. Keep illustrative art and quotes out of the hero. | Check the header and hero fill at least the first viewport in both themes. Confirm normal scrolling on short screens. Test each shortcut, focus on the projects heading, clearing the filter and the unchanged root URL. |
| J3 | Use one profile action on larger screens. End the hero with three specialty shortcuts and a matching View all work action. Use the same type, leading icon treatment and spacing for all four. Show the actual project total when the descriptions fit. On phones give View all work and About me equal width, quiet surfaces and matching leading outline icons in one row. Keep specialty filters in the collection. | Inspect the footer, changes in height and targets of at least 44 px. Confirm navigation, topic switching, Escape, filter reset and focus. |
| J4 | Separate repository source, language, push date and preview. Use product marks when matched and a stable fallback otherwise. | Try search plus language, a project preview, no results, clear, expand and collapse. Inspect narrow layouts and long names. |
| J5 | Apply the glass material to one Upwork results panel. Keep all four values with USD and restrained first-view count-up. | Inspect intermediate values and final numbers, scroll away and back. Check on both background colors. |
| J6 | **Sitewide CTA goal** · Reuse the same liquid class across primary and secondary actions, View Full CV, profile links, dialogs, recovery and repository actions. Preserve visible focus and one clear primary action. | Audit exported actions and dynamic states in source. Test pointer response, contact, PDF preview and project dialogs. Check both themes. Preserve plain text links and recognizable icon controls. |
| J7 | Remove the GUC tile and keep the original crisp symbol with its colors. | Inspect both themes and confirm that only the emblem region draws beside the date. |
| J8 | Give Arabic, English, French and German their own entries with the supplied proficiency. | Compare four desktop columns with two phone columns. Check that each entry contains only its name and level, including both low-intermediate entries. |
| J9 | Evaluate over 30 distinct engineer sites. Compare different ways to use the space and connect the chosen pattern to relevant work. | Verify [direct sources](ENGINEER-PORTFOLIOS.md), count distinct sites and review the tradeoffs. Check groups of 3, 2 and 2 projects, complete coverage, dialog order, reset and return focus on the local build. |

## Chronological request index

These are compact summaries of the owner’s requests from this portfolio conversation beginning on 20 December 2026. Repeated requests and reversals are retained. The paired clarification about the header and footer is split into two entries. The index excludes browser page text, attachments as instructions and system preferences. The latest decision for each subgoal governs.

| Request | Owner’s direction | Checks |
| --- | --- | --- |
| 01 | Build an independent professional Next.js portfolio in Work/portfolio. Study 20+ examples, review domains, show repos and Upwork-style project content safely. | A1 A2 A3 A4 D1 D2 E1 F1 |
| 02 | Study internal pages, ten additional open-source portfolios and ten skills. Write a local design skill. Select minatamer.com and inventory media. | A3 A4 A5 A6 A7 D1 |
| 03 | Start locally with existing 4∶3 art, CV, recruiter widgets, projects, measured motion and an Upwork results section with private earnings wording. | A1 C1 D1 D2 E1 F1 F2 F3 F4 F5 G1 G2 G3 H1 H3 I1 |
| 04 | Refresh GitHub and assess Upwork updates, link the profile, improve navbar, project count, galleries, next project, footer and glass. Explore dialogs. Add the device rule. | A7 B1 B2 B3 C1 D3 D4 D5 E2 E3 F1 F6 H2 I1 |
| 05 | Replace the generic summary with a short introduction and access to the complete Upwork description. | C1 C2 C3 C4 |
| 06 | Explore themes that complement the vivid project art. Preserve the thumbnails. | D1 H1 |
| 07 | Try the alternate palette. The later neutral choice determines the result. | H1 |
| 08 | Create a subtle name and engineering monogram loop with long pauses. | H4 |
| 09 | Commit to a single page and avoid separate case pages. | B4 D4 |
| 10 | Use black, white and beige after rejecting the color experiment. | H1 |
| 11 | Check where the glass effect actually applies. | H2 |
| 12 | Remove empty bands around photos, including the Choreograph example. | D5 |
| 13 | Replace print with the attached original PDF. Request 56 moves the download into the preview. | G1 |
| 14 | Give work history, education and skills distinct typography, spacing and layouts, including a vertical timeline. | G2 G3 G4 |
| 15 | Put Repositories directly under GitHub activity. Revisit section order. | B4 E1 |
| 16 | Update the navbar with the revised layout. | B1 B2 |
| 17 | Set a goal with subgoals, browser QA and acceptance criteria. | I1 I2 |
| 18 | Research 10+ alternatives to Read full bio and apply a better interaction. | A6 C2 |
| 19 | Remove hash routes. Keep only the root. | B4 |
| 20 | Research 20+ motion examples and prior skills. Coordinate entrance and scroll effects, including new repository rows. | A6 H3 |
| 21 | Place the Upwork logo in the section heading. | F1 |
| 22 | Preserve the original monogram treatment and add more variants. | H4 |
| 23 | Create a separate GitHub group after a rule, with a single heading link, activity, a smaller Repositories title and the existing controls. | E1 E2 |
| 24 | Display USD immediately with the earnings amount. | F5 |
| 25 | Reconsider the footer and Back to top. The later confirmation keeps the existing footer. | B3 |
| 26 | Collect all goals. Remove the Repositories shortcut, allow natural scrolling and use an envelope for contact. | B1 B2 I2 |
| 27 | Expand MT into Mina Tamer during one phase of the loop. | H4 |
| 28 | Style all scrollbars consistently, including inside dialogs. | H2 |
| 29 | Open just the profile topic requested, in its own dialog. | C2 |
| 30 | Open the correct project from anywhere in a list row. Test it. | D3 |
| 31 | Add contrast to the light theme and verify it. | H1 I1 |
| 32 | Always enter in dark mode. Light mode requires a deliberate switch. | H1 |
| 33 | Review more than 20 hiring discussions and add a persuasive personal letter about the value of working with Mina. | A6 C5 |
| 34 | Carry the expanded scope into the goal, acceptance checks and browser QA. | I1 I2 |
| 35 | Give the main sections, topics and display modes a logical order. | B4 C2 D3 H1 |
| 36 | Use the plural phrase about full-time work for Upwork clients across multiple projects. | C1 C3 |
| 37 | Count the Upwork numbers up on their first entry into view. | F2 F3 F4 F5 F6 |
| 38 | Remove the rank badge permanently and put the Upwork profile CTA in its place. | F1 |
| 39 | Use the German University in Cairo logo in a neutral treatment if possible. | G3 |
| 40 | Add an AI topic explaining everyday use since 2025, efficiency, human design and architecture choices, code quality and accountability. | C6 |
| 41 | Use only the university symbol beside the school name, without a duplicate wordmark. | G3 |
| 42 | Use judgment about the GUC colors. Keep the official shape. | G3 |
| 43 | Make the statistics explicit goals with individual subgoals and QA. | F1 F2 F3 F4 F5 F6 I2 |
| 44 | Gather this conversation into one complete goal. Audit earlier claims, especially the navbar, and address omissions. | I1 I2 I3 B1 |
| 45 | Remove the control containing Projects, Upwork, Experience, Education and Skills. Retain contact and the rest of the header. | B1 B2 |
| 46 | Leave the current footer appearance alone. | B3 |
| 47 | Use the tablet and phone intro layout on desktop. The description belongs below the identity and social links. | C7 I1 |
| 48 | Repair the lag and visible reset on entering sections. Check every section, quick scrolling and return visits. | H3 H5 I1 |
| 49 | Fix the awkward university line breaks and align the name with the rest of the education column. | G3 G5 |
| 50 | Restore the original GUC colors. This replaces the earlier neutral treatment. | G3 |
| 51 | Keep the original symbol sharp at the displayed size. | G3 G5 |
| 52 | Replace vague wording about demos and time zones with a concrete client benefit. | G2 |
| 53 | Show the portfolio using the laptop layout in the in-app browser. | I1 |
| 54 | Resize the live portfolio to laptop dimensions in the Codex browser. | I1 |
| 55 | Remove the View CV button from the profile row. | C1 G1 |
| 56 | Use View Full CV (PDF) in Work history, with a paper transition inspired by Choreograph and Retrosum and a download inside the dialog. | G1 G6 I1 |
| 57 | Use the Codex browser’s native viewport on the original site only. Remove the extra preview, toolbar and server. | I1 |
| 58 | Make the five profile topics glass CTAs. | J3 |
| 59 | Use liquid glass for the material. | J3 J6 |
| 60 | Improve the repository list using the portfolio design skill. | J4 |
| 61 | Apply liquid glass to the Upwork statistics. | J5 |
| 62 | Make View Full CV use a shared liquid glass CTA style. | J6 |
| 63 | Remove the background behind the GUC mark. | G3 J7 |
| 64 | Rework the language layout with the portfolio design skill. | J8 |
| 65 | Research ten potential hero additions, rank the choices, implement the winner and share the other nine. | J1 J2 |
| 66 | Document the design goal, subgoals, acceptance criteria and QA. | I1 I2 J1 J2 J3 J4 J5 J6 J7 J8 |
| 67 | Make the overall hero more impressive. | J2 |
| 68 | Treat consistent use of the liquid glass CTA class everywhere as its own goal. | J6 |
| 69 | Retire the hero illustration. Express a concrete engineering opinion and describe the specialty behind the five topics. | J2 C1 C2 C5 C7 |
| 70 | Use the five submitted ScreenPilot screenshots in the project gallery, in the supplied order. | D1 D2 D5 I1 |
| 71 | The header and hero should fill the first screen on every device. Use the remaining space for a useful addition. Keep the whole Selected projects section below the fold. | C7 J2 I1 |
| 72 | Remove the quote and try a different approach. | J2 J9 |
| 73 | Research over 30 engineers’ portfolio sites for ideas. | J9 |
| 74 | Use the full set of 14 Choreograph screenshots in supplied order in the project carousel. | D1 D2 D5 I1 |
| 75 | Use the ten Retrosum screenshots in order and crop the two tall ones to match the landscape slides. | D1 D2 D5 I1 |
| 76 | Replace the Bagged gallery with the ten supplied screenshots, preserving their order and framing. | D1 D2 D5 I1 |
| 77 | Replace the Roomedy illustration with all 14 supplied screenshots in order and preserve the 4∶3 cover. | D1 D2 D5 I1 |
| 78 | Replace the three ClipBuilder gallery images with all ten supplied screenshots in order and keep the 4∶3 cover. | D1 D2 D5 I1 |
| 79 | Replace the three Retailor gallery images with all nine supplied screenshots in order and keep the 4∶3 cover. | D1 D2 D5 I1 |
| 80 | Compare two uses for the space beside the desktop introduction. Keep the alternatives in a separate study. | J2 J3 I1 |
| 81 | Redesign the phone layout for the five profile choices and the links to work. | C2 C7 J3 J6 J9 I1 |
| 82 | Apply the portfolio and frontend design skills to the phone redesign. | A7 J2 J3 I1 |
| 83 | Remove the rejected boxed list from the phone introduction. | C2 C7 J3 |
| 84 | Use the marked space beside the desktop introduction for the work itself. | C7 J2 J6 I1 |
| 85 | Give the profile and actions more room on a phone and reduce competing choices. | C7 J3 J9 I1 |
| 86 | Remove the preview label and arrows. Cycle the clickable project covers automatically every few seconds. | C7 H3 I1 |
| 87 | Replace the repetitive row of five laptop buttons with one route to all five answers. | C2 J2 J3 J6 |
| 88 | Improve the layout of the hero footer and retain its work shortcuts. | C7 J3 J9 I1 |
| 89 | Use the portfolio research to give both theme backgrounds more character while keeping a professional feel. | H1 H2 I1 |
| 90 | Keep the rotating project covers in the same order as the list, starting with its first project. | C7 D1 D3 J9 |
| 91 | Remove the greetings from Languages and keep each language and its proficiency. | J8 I1 |
| 92 | Add a subtle continuous loop to the existing background in both themes. | H1 H3 H5 I1 |
| 93 | Make View all work visually consistent with the neighboring specialty shortcuts in the hero. | J3 J9 I1 |
| 94 | Extend the matching View all work treatment to the phone layout. | J3 J6 C7 I1 |
| 95 | Try a subtle looping wave on the hero name and leave a buffer between passes. | H3 H5 I1 |
| 96 | Replace the vertical letter wave with a sparkle wave over the still name. Keep the long pause. | H3 H5 I1 |
| 97 | Use passive voice in the hero description. | C1 J2 I1 |
| 98 | Build the approved workstation as the actual Next.js site. Retain the retro palette, ordered projects, animated ink, day and night controls, Cairo game, clean galleries and professional evidence. | K1 K2 K3 K4 I1 |
| 99 | Restore the complete About me content without crowding the hero. | K2 I1 |
| 100 | Hide a palette-matched portrait behind a toggle and add another playful detail. | K2 I1 |
| 101 | Keep Pong inside the monitor at its illustrated size on all screens. Use the orange key again to exit. | K2 I1 |
| 102 | Rework the hover illustrations with ImageGen. Keep color inside each object and animate a distinct action for each project across the grid, case studies and navigation. | K3 I1 |
| 103 | Rewrite all five About me topics, remove the booking anecdote from Team fit and use ImageGen to give the section a more personal design. | K2 I1 |
| 104 | Describe flexibility, quick prototypes and personal responsibility for AI work. Remove project names and Cairo postage from About. Color each topical illustration only on mouse hover. | K2 I1 |
| 105 | Refine the Upwork mark, metrics, skill and PDF icons, tighten the header, remove hash routes and make the floppy disk and mouse highlights match their shapes. | K5 I1 |
| 106 | Make Get in touch and the up arrow scroll slowly and smoothly in both directions. | K5 I1 |
| 107 | Remove the completion breakdown and December 2026 row from the Upwork section. | K4 I1 |
| 108 | Improve the layout of My usual setup in the Stack topic, especially on phones. | K2 I1 |
| 109 | Highlight only the left mouse button and replace the shooting stars with a mouse Easter egg. | K2 K5 I1 |
| 110 | Keep the browser tab icon white with black MT lettering and an orange accent, regardless of the browser theme. | K1 I1 |
| 111 | Improve the Skills layout on project detail pages so each named skill is easy to scan. | K3 I1 |
| 112 | Explore retro alternatives to the scrolling screenshot strip. Keep the large slideshow, controls and captions. | K3 I1 |
| 113 | Replace the navy background on the dark-mode PC screen with a white, black and orange Cairo scene. | K1 K2 I1 |
| 114 | Use Pong as the name of the miniature paddle game on the monitor and in its controls. | K2 |
| 115 | Use Mina’s original photo when the portrait disk is selected. | K2 I1 |
| 116 | Click the illustrated spacebar to play a typing speed game on the PC monitor. | K2 I1 |
| 117 | Use ImageGen to adapt the original Work history timeline to the retro portfolio. | K4 G2 I1 |
| 118 | Have the little mouse press Enter to show the heart, keeping both game keys separate. | K2 I1 |
| 119 | Give Stack and What I built their own retro details on project pages while keeping the Skills tree. | K3 I1 |
| 120 | Remove the separate Back to top arrow from the shared contact footer. | K5 I1 |
| 121 | Remove Upwork earnings and space the remaining three metrics evenly in one row. | K4 I1 |
| 122 | Explain the Upwork engineer’s responsibility for project management, scheduling, interface design, system architecture and delivery in Work history. | G2 K4 I1 |
| 123 | Give Education subtle pixel artwork for graduation and the navigation thesis. Keep the original GUC emblem. | G3 K4 I1 |
| 124 | Use one icon for the Languages heading with the same placement, sizing and hover as the skill icons. | G4 K4 |
| 125 | Match the full illustrated spacebar, distinguish hover from play and toggle the typing sprint with the illustrated key or focused keyboard control. | K2 I1 |
| 126 | Fit typing results to the CRT glass, keep focus on Replay, and verify WPM against timed samples and mistakes. | K2 I1 |
| 127 | Inset the original portrait inside the CRT bezel. Apply subtle screen shading and scanlines to the glass while keeping the photo in full color. | K2 I1 |
| 128 | Match the Work history computer and briefcase to the monochrome Skills and Upwork icons. Change the entire drawing to the hover color while retaining the cursor and lid animations. | K4 I1 |
| 129 | Remove the horizontal rule between the three Upwork labels and their numbers in both themes. | K4 I1 |
| 130 | Title the gallery Projects and keep its separate project count and existing destinations. | K3 |
| 131 | Follow the hero with standalone About me, Projects, Work on Upwork, Work history, Education, Skills with Languages, GitHub and Get in touch. Keep the shortcuts in reading order. | K1 K2 K3 K4 I1 |
| 132 | Fit the Enter key to the illustrated keyboard during the mouse Easter egg. Match the spacebar bevel, keep the return arrow visible and move only the cap with the paw. | K2 I1 |
| 133 | Use a bound thesis and pencil for the thesis entry in Education. Keep the artwork legible at phone size and animate the pencil on hover. | G5 K4 I1 |
| 134 | Bring the landing page to life with a brief CRT power-on before Cairo and coordinated pixel reveals. Keep controls usable throughout and avoid replay on theme or Easter egg changes. | K1 K2 I1 |
| 135 | End Pong at the first score of three. Show a pixel win or loss, final score and explicit Rematch button in the monitor. Make the rival beatable with slower movement and a reaction delay. | K2 I1 |
