# Portfolio verification · 20 December 2026

The [master goal](GOAL.md) contains the acceptance criteria, test methods and chronological index. This is the verification record for the [local Next.js preview](http://127.0.0.1:3377/). **97 entries map to 55 distinct subgoals in ten groups.** The count includes repeated requests and separates the two answers in the header and footer clarification. The scope is the portfolio conversation available here.

## Current build

| Checks | Result and evidence |
| --- | --- |
| A1 A2 | **Pass.** Verified the Work/portfolio project and static export. The full-size site includes a portrait, compact client-facing copy and real product work. The first screen is now reserved for Mina’s introduction. View all work scrolls to the first project section. This supersedes the earlier first-row visibility preference. |
| A3 A4 A5 A6 | **Records verified.** Counted distinct links in the saved studies. 28 design examples, 15 deeper comparisons with paired URLs, 15 domain checks, 10 open-source portfolios, 10 skill files, six supplementary skills, 14 bio patterns, 24 motion examples and 30 unique hiring discussions. The multi-page work is research only. Domain offers, repository stars and discussions are historical observations. |
| A7 | **Pass.** The repo-specific design instructions include the required QA sentence, the final navigation, profile layout, scroll rules and GUC treatment. The skill validator passed. |
| B1 B2 | **Pass after correction.** The old header had five section controls on desktop and a mobile trigger. The built header now exposes exactly three controls in every measured layout. Tested Tab from MT to theme to Get in touch, Enter to open, then Escape to return focus at 320, 390, 751, 804, 1280 and 1440 px. Contact did not overflow. The email action has an envelope. |
| B3 B4 | **Pass.** The footer retains the approved identity and three links. Clicking the footer mark returned to y=0. Verified the root path, section order, grid entry, Next project, Back, Forward and Escape. The earlier pass checked the skip control and clearing a legacy fragment. |
| C1 C2 C3 C4 C5 C6 | **Pass.** Read the five answers and compared services, tools, team letter, process and AI account with the supplied information. The hero and What I build both mention Upwork clients across multiple projects. At 390, 804 and 1280 px all 15 openings produced the expected heading, one active dialog, a focused close control and a return to the opener. Earlier checks covered the scrolling letter at 320 px. |
| C7 | **Pass.** Verified the new desktop cover loop, click and focus return, two phone actions and work section position. See checks 86–88 and 90–91. |
| D1 D2 | **Pass for supplied assets.** Verified the seven 960 × 720 covers, seven project marks, all project descriptions, roles, 35 skills, 21 deliverables, code and demo URLs and 72 captions. The original covers are unchanged. The 14 Choreograph, ten Retrosum, ten Bagged, 14 Roomedy, five ScreenPilot, ten ClipBuilder and nine Retailor PNGs match the supplied originals. |
| D3 D4 | **Pass.** Eighteen real list-row clicks across 390, 804 and 1280 px opened the expected product. Tested cover, title, summary, arrow, padding and internal gap. Checked grid mode and branded next-product images. Confirmed Retrosum on Forward and through the filtered GitHub results. The earlier copy-link check compared the actual demo destinations. |
| D5 | **Pass for supplied images.** Checked the 14-picture Choreograph carousel, the ten-image Retrosum gallery with its two landscape crops and all ten Bagged screenshots. The earlier ScreenPilot checks cover all five original screenshots. Roomedy has 14 screenshots, ClipBuilder has ten and Retailor has nine. Every project includes a carousel. See the project-specific checks below. |
| E1 E2 | **Pass.** The GitHub heading and profile link stayed on one line across the matrix. The calendar and Repositories sit underneath. ArrowLeft moved the selected date back one week. TypeScript plus Retrosum returned one match. A nonexistent query returned zero, reset restored five, expansion showed 31, collapse returned to five. |
| E3 | **Pass with fixtures.** Separate local phone and desktop origins returned failed feed and image responses. The 2,071 contribution and 31 repo fallback remained visible during independent retries. The fixture calendar then showed 2,079 while repos remained saved. Enter retried repos and 32 fixture records appeared. Focus returned to the calendar and search. Image retry focused Retrosum and opened zero project dialogs. Local test servers exited and their data was excluded from the portfolio. The real preview reported 31 records. No push was made. |
| F1 F2 F3 F4 F5 F6 | **Pass.** Confirmed the mark, supplied profile destination, absence of ranking badges, and final values below. Checked the profile link without opening it. The 320 px title and CTA stayed on the same row. The small USD label is in the earnings value. Computed foreground contrast on the panel is 10.94∶1 dark and 8.08∶1 light. |
| G1 | **Pass.** The intro has GitHub, LinkedIn and Upwork only. View Full CV (PDF) in Work history opens the reader on `/`. The download inside the dialog produced the exact supplied December PDF, confirmed by comparing the in-app browser download with the original, public file and export. SHA-256 is `21fc28a8748fccef92d4bfbecfd42e0c3fc811ca43739cc0bbf034cef8298621`. |
| G6 | **Pass after corrections.** Checked the paper entrance, single A4 sheet, selectable text layer, zoom, Fit, keyboard scroll to the end, fixed download control, Close, Escape and return focus on the ordinary site. Direct page scroll positions matched before and after dismissing at 390 and 1280 px. Trimmed blank space on tall phones and kept the keyboard on the document after retry. See the CV review below. |
| G2 G3 G4 G5 | **Pass after correction.** The work timeline explains client feedback before launch. Verified the original university PNG and separated the red, yellow and black symbol from its wordmark. The 62-pixel source region is rendered at 26 CSS pixels without a backing tile. The university heading now shares the degree’s left edge and uses one or two lines across the matrix. The 751 and 804 px views showed two lines. The degree, thesis and grade remain separate from the technical groups and language levels. |
| H1 H2 H3 H4 H5 | **Pass in the in-app browser.** Dark returned on reload after manual light mode. Verified the warm palette, shared scrollbars, a blurred sticky bar, the full-name expansion and code variations across the current and earlier passes. The shared scroll fix and measurements are below. |
| I1 I2 I3 | **Pass.** Checked both themes, tested representative interactions, audited the request index and build files, validated the skill and compared the source package with Work/portfolio. The Codex browser displays the original site directly at 1366 × 768. |

## Glass and profile checks

Earlier glass review · 28 simulated sizes in each theme. No horizontal document overflow, clipped repository metadata, conflicting row actions, misplaced bio, clipped language cells or profile topic targets below 44 px. The updated introduction is covered by J2 below.

Tested 320 × 720, 350 × 740, 357 × 740, 362 × 740, 375 × 667, 390 × 844, 430 × 932, 540 × 900, 547 × 900, 650 × 900, 651 × 900, 660 × 900, 661 × 900, 680 × 900, 720 × 1000, 751 × 635, 768 × 1024, 804 × 635, 820 × 1180, 830 × 1024, 831 × 1024, 844 × 390, 858 × 900, 960 × 850, 961 × 850, 1280 × 800, 1366 × 768 and 1440 × 900. Targeted interactions below were sampled separately.

Expanded all 31 public entries at 320, 804 and 1366 px. Verified seven previews, 24 fallback marks and no metadata overflow. Moving the pointer on the same topic shifted its highlight from x=28 to x=96 without changing the label. The metrics surface tracked the pointer too. The final tab was left at the root in dark mode, 1366 × 768, scroll position zero with no iframe or open dialog. The browser log contained no warnings or errors.

| ID | Evidence |
| --- | --- |
| J1 | **Pass.** [Ten hero options](HERO-RESEARCH.md) with tradeoffs draw on 18 personal sites, design write-ups, hiring advice and additional guidance. Request 69 retired the first choice. The new introduction uses the specialty from option 5. |
| J2 | **Pass.** The introduction retains Mina’s identity, specialization, social links, clock, client history and five answers. The desktop specialty shortcuts become filters in the phone project section. |
| J3 | **Pass.** The reader opens from More about me. On phones About me reveals the five choices. Verified minimum heights, individual topics, Escape and the matching work shortcut. |
| J4 | **Pass.** The five compact entries show distinct product marks. At 320 px the action changes to an accessible chevron. TypeScript and Retrosum returned a single result. The preview opened the matching project and Escape returned focus to that row’s button. An unmatched search offered reset. Clearing it restored five, expanding showed 31 and collapsing returned to five. The document kept its width through the full list. The soft row highlight extends 12 px into the margin by design. |
| J5 | **Pass.** The first entrance progressed from zero through intermediate figures to 100%, 1,181, 5 and 5 figures USD. The panel kept its data on return. Observed both the four-column layout and two-by-two phone layout. |
| J6 | **Pass.** Checked the rendered CTA classes and dynamic project, CV and retry controls. Opened contact at 375 px, project details at 320 px and the CV reader at 804 px. Observed the PDF move from pending to ready and focus return after Escape. The download still targets the original PDF. The compact social treatment keeps the footer layout intact. Icon controls and inline reading links stay simple. |
| J7 | **Pass.** Inspected the transparent emblem on dark desktop and light tablet. It retains the original red, yellow and black. The black segment has less contrast against charcoal. |
| J8 | **Pass.** Verified four name and level pairs at desktop width and a two-column arrangement on the smallest phone. The visible text and accessible list contain only names and levels. |
| J9 | **Pass.** The [study](ENGINEER-PORTFOLIOS.md) covers 40 distinct websites with individual source links, observations and ten options ranked against Mina’s brief. The grouping was verified against all seven projects on the running site. |

### Engineering introduction · request 69

Tested 320 × 720, 350 × 740, 357 × 740, 362 × 740, 370 × 720, 371 × 720, 375 × 667, 390 × 844, 430 × 932, 480 × 740, 481 × 741, 540 × 900, 620 × 820, 621 × 820, 650 × 900, 651 × 900, 680 × 900, 720 × 1000, 751 × 635, 768 × 1024, 804 × 635, 820 × 1180, 830 × 1024, 831 × 1024, 844 × 390, 858 × 900, 960 × 850, 961 × 850, 1280 × 800, 1366 × 768 and 1440 × 900.

All five dialogs opened individually at 320 and 768 px. Escape returned keyboard focus to the originating button. Checked the booking explanation at laptop size, opened Choreograph from the first project card, verified the shared staff calendar in the project details, and returned with Back. The card regained focus and the URL stayed at the root. The first mobile review showed a split in “e-commerce” and a short final line on tablet. The follow-up kept related words together and balanced the supporting text.

### Full-height hero and specialty actions · requests 71–73

The header and hero together reserve at least one dynamic viewport. The profile, social links, introduction and five topic dialogs precede the three specialties and View all work. Tapping one moves focus to the new heading and scrolls to it without a fragment. On short phones the employment sentence remains in What I build. The booking story remains in What I bring.

**Final responsive run** · In the Codex browser, 86 viewport sizes from 320 × 568 through 1920 × 1080 were measured in each theme. This includes phone landscape at 667 × 375 and 844 × 390, tablet widths 751, 768, 804 and 820, the 1030 and 1031 px breakpoint, and laptop 1366 × 768. In all 172 layouts the projects section started at or below the first viewport, the page had no horizontal overflow, the five profile choices and four work buttons were at least 44 px tall, and View all work was fully within the viewport. A 680 × 500 check initially put that action 42 px too low. A compact landscape layout corrected it. At 320 × 568, 320 × 820 and 667 × 375 the bottom padding extended 10, 2.8 and 7.2 px past the viewport respectively. All actions remained visible. The 1366 × 768 layout began the project section at y = 768. These checks used simulated viewports.

**Interaction checks** · On a phone AI integrations returned Choreograph, Retrosum and ScreenPilot. Switched to List, opened ScreenPilot, selected image 5 of 5 and used Back to results. Focus returned to the exact row. Show all 7 projects restored the grid contents. At tablet width Enter on Interactive tools returned Roomedy and ClipBuilder. Escape restored focus to ClipBuilder. On the laptop Web platforms returned Bagged and Retailor in two full-width columns. Next project cycled from Retailor to Bagged with Back to results returning to Retailor. In the same filtered state, opening Bagged from GitHub showed Roomedy next and Repositories returned to the original preview button. View all work restored seven. Browser Back returned to Choreograph after opening its dialog. The URL stayed at the root throughout.

### Passive hero description · request 97

Both sentences in the introduction use passive voice. The short phone layout keeps only the first sentence. The complete client experience remains in the first-person What I build answer.

- Checked 76 simulated viewport sizes in each theme in the Codex browser. No horizontal overflow or overlap was detected. The short version appeared at 30 sizes per theme. Opened Services on a 390 × 844 viewport and confirmed the original answer.
- Verified the exported hero description separately from the expanded answer. The build, type and media checks, five feed tests and eleven export tests passed.

### Sparkle wave · request 96

This replaces the vertical lift from request 95. The original two words keep their entrance. Four seconds after load, a narrow warm reflection crosses the name, with four small glints appearing in order. The light finishes by 1.8 seconds into each 12-second cycle. Both words stay still. The effect uses CSS with a plain text fallback for print and forced colors.

- In the Codex in-app browser, sampled the desktop at 1366 × 768 in dark mode and the phone at 390 × 844 in light mode. The four glints peaked in sequence. No word moved during either sample. The heading still reads Mina Tamer.
- Checked 76 simulated viewport sizes per theme including 320 × 568, 421 × 635, 568 × 320, 768 × 1024, 820 × 1180, 1312 × 680 and 1440 × 900. No wrapping, horizontal overflow or project heading intrusion. At the 13 original comparison sizes, both word widths, heading height, left position and role position matched the original measurements exactly. No physical screen or device test.
- A local fixture simulated a failed image, partial retry and successful load in dark phone and light desktop layouts. The 338 × 254 and 344 × 258 frames held their sizes. Pointer and keyboard recovery focused Choreograph without opening a dialog. The build, type and media checks, five feed tests and eleven export tests passed.

### Hero name wave · request 95 (superseded)

The two words retain their original entrance. A single wave starts at 4.1 seconds and repeats every 12 seconds. Each letter rises and settles in 720 ms with 90 ms between letters, including a space between words. Each pass takes 1.53 seconds followed by a 10.47-second rest. Print and forced colors keep the normal inline text. The header signature and cover schedule are unchanged.

- Measured the original name at 13 sizes. Separate animated letters initially widened Tamer by 6.78 px at 1366 × 768. Restoring the font’s pair spacing brought both words within 0.08 px of their original widths at every comparison size. Heading height, left position and role position matched the originals.
- In the Codex in-app browser, the name remained a single level-one heading with the accessible name Mina Tamer. Measured the full wave at 1366 × 768 in dark mode and 390 × 844 in light mode. Maximum lifts were 4 and 2.69 CSS pixels respectively. The heading, role, social links and work action stayed in place. The first timing check captured a second pass after a pause of about 10.5 seconds.
- Verified 76 simulated sizes per theme, including 320 × 568, 421 × 635, 568 × 320, 768 × 1024, 820 × 1180, 1312 × 680 and 1440 × 900. The name stayed on one line, no horizontal overflow appeared and the work action remained visible. No physical device or screen reader test.
- On a local fixture, retried a failed Choreograph image by pointer on a dark phone and by keyboard on a light desktop. Checked the partial and complete responses. The covers retained their 338 × 254 and 344 × 258 frames respectively. Both restored focus to the project control with no open dialog. Build, types, media checks, five feed tests and eleven export tests passed.

### Matching phone shortcuts · request 94

On phones, View all work and About me share one row between thin rules. Each takes half the available space, with an outlined icon before its label. The plus rotates to a close icon when the five choices open. The desktop layout stays unchanged.

- Verified 76 simulated viewport sizes in each theme in the Codex in-app browser. The 39 sizes with a pair of actions included 320 × 568, 375 × 812, 390 × 844, 421 × 635 and 568 × 320. Both actions had equal width and at least 46 px of height. The rest included 768 × 1024, 820 × 1180, 1312 × 680 and 1440 × 900. All 152 layouts kept their labels aligned, actions visible and projects below the first screen without horizontal overflow. No physical touch test.
- At 320 × 568, About me revealed five choices. Enter opened Services, then Escape returned focus to Services. AI integrations filtered to three projects. Enter on View all work restored and focused the full seven on the same root URL. Also checked a pointer click at 390 × 844.
- A temporary local server simulated an unavailable first project cover followed by a partial retry and a complete transfer. The phone cover remained 338 × 254 in dark mode and the desktop cover remained 344 × 258 in light mode. Focus moved to Choreograph without opening a dialog. The static build, TypeScript, media checks, five feed tests and ten export tests passed.

### View all work · request 93

The desktop shortcut shares the three specialty links’ type, spacing, quiet surface and leading outline icon. At widths over 1080 px and heights over 680 px, its description shows the actual project count. Phones keep the paired View all work and About me actions.

- Checked 49 simulated viewport sizes in each theme in the Codex in-app browser, from 320 × 568 through 1920 × 1080. The row matched the reference at 1312 × 680. The count appeared alongside the other descriptions at 1440 × 900. All 98 layouts kept the visible controls aligned, at least 44 px tall and in the first viewport. There was no text overlap or horizontal overflow. Tablet checks included 768 × 1024 and 820 × 1180.
- Short landscape phones initially pushed the actions down. Placing the portrait beside the name at 620 × 380 and reducing gaps on the shortest screens kept both 46 px controls visible even at 568 × 320. Checked both sides of the 345 and 530 px height breakpoints. These are browser simulations. Physical touch was not tested.
- AI integrations returned three projects. Using Enter on View all work restored all seven, moved focus to Selected projects and kept the URL at `/`. The light desktop click produced the same result.
- A temporary local fixture tested a failed Choreograph cover, a pending retry and full recovery. The dark 1312 × 680 desktop cover stayed at 344 × 258 with keyboard retry. The light 390 × 844 phone cover stayed at 338 × 254 with pointer retry. Both returned focus to the project control without opening a dialog.
- The static build, TypeScript and media checks, five feed tests and ten export tests passed. No deployment.

### Subtle looping curves · request 92

The existing hero curves move in a 20-second loop using two alternating CSS animations offset by five seconds. The grain and ambient lighting stay fixed. Only the curves change position. Their vertical travel drops from 3.2% to 2.2% for widths through 960 px or heights through 500 px. The print and forced-color exclusions still apply.

- In the Codex in-app browser, sampled the 1366 × 768 hero through all seven project covers and back to Choreograph over 21 seconds. Both motions advanced throughout the cycle. The name stayed at the same coordinates and the page width stayed constant. Switching themes preserved the motion.
- Verified both themes at 320 × 568, 375 × 667, 390 × 844, 421 × 635, 667 × 375, 768 × 1024, 820 × 1180, 844 × 390, 960 × 800, 961 × 800, 1100 × 500, 1100 × 501, 1280 × 720, 1366 × 768, 1440 × 900 and 1920 × 1080. No horizontal overflow. The project heading stayed below the initial viewport. The decorative layer ignored pointer events. Checked tablet keyboard opening and focus return, phone navigation and the still grain behind Selected projects.
- With a local cover failure followed by a partial response and recovery, the frame stayed 323 × 242 on desktop and 338 × 254 on the phone. Keyboard and pointer retry both returned focus to the project and the motion continued. Simulated viewports only. Build, type check, media inventory and 15 tests passed. No deployment.

### Project order and language labels · requests 90–91

- At 1366 × 768, the first hero image and its action matched the first listed item. Observed Choreograph, Retrosum, Bagged, Roomedy, ScreenPilot, ClipBuilder, Retailor, then Choreograph again after 21 seconds. The grid, list and full Next project cycle followed that sequence. Keyboard opening and browser Back restored focus to the cover. All three specialty loops followed their visible results. Escape returned focus to the originating row or card. Restoring all projects returned seven.
- The language section contains Arabic (Native), English (Fluent), French (Low-intermediate) and German (Low-intermediate). Verified the names and levels, two columns up to 660 px, four above that width, and no horizontal clipping in the Codex in-app browser. Checked both themes at 320 × 568, 350 × 670, 351 × 670, 390 × 844, 660 × 830, 661 × 830, 768 × 1024, 820 × 1180, 844 × 390, 1280 × 720, 1366 × 768 and 1440 × 900.
- A temporary local fixture failed the first image, then delivered it in parts. Retry with Enter kept the 323 × 242 desktop frame and returned focus to the cover. Pointer retry kept the 338 × 254 phone frame and returned focus to the card. Neither opened a dialog. These were simulated viewports without physical touch testing. Build, types, media, five feed tests and ten export tests passed. Local changes only.

### Backgrounds in dark and light mode · request 89

The [portfolio study](DESIGN-RESEARCH.md) informed the charcoal and warm ivory reading surfaces. Original fine curves frame the project covers on laptops and the portrait on phones. The decoration was static in this version. Request 92 adds motion to the curves. Both local SVG files are included in the export. The project images retain their original colors.

- Checked 135 viewport sizes in each theme in the Codex in-app browser. All kept the main action in view, with no horizontal overflow, no collection overlap and visible hero buttons at least 44 CSS pixels tall. Reviewed the phone crop, laptop art, tablet gallery and lower sections visually. Opening the profile and pressing Escape returned focus to More about me.
- A local fixture failed the Roomedy cover then streamed a partial retry before completing. The dark laptop deck stayed at 323 × 242 with keyboard retry. The light phone grid stayed at 369 × 277 with pointer retry. Both restored full opacity and focus on the corresponding project control without opening the dialog.
- Type and media checks passed, along with five feed tests and ten export tests. Tested simulated phone viewports only. No physical device test or deployment.

### Automatic covers and a simpler laptop introduction · requests 86–88

**Layout.** Inspected the 1366 × 680 dark layout, the full footer at 1440 × 900, the compact 1024 × 768 light layout and a short 961 × 501 desktop. Measured 135 viewport settings per theme, including 320, 390, 421, 768 and 820 px. View all work fit, the project collection stayed below the first screen, the visible introduction and filter controls were at least 44 px high and the document had no horizontal overflow. The glass highlights extend a few pixels beyond their text controls by design.

**Project loop.** Timed a full loop from Retrosum through the six other covers and back. Each observed full interval was about three seconds. Opened Retrosum directly from the cover, advanced to Bagged, then returned to the same cover with Back to introduction. Also checked browser Back. No extra label, counter or arrow controls remain in the stack. The project galleries still have their own manual controls.

**Profile.** Checked all five reader topics by pointer, arrow keys, Home and End, and tested Escape and focus return. The phone disclosure still opens just the selected answer at 320 × 568 and 390 × 844. On a 961 × 501 screen the first answer initially retained a 66 px scroll offset. After the fix, reopening the reader returned it to 0. Closing across a change in orientation returned focus to a visible trigger on both layouts.

**Work and recovery.** Desktop shortcuts and phone filters returned 3, 2 and 2 matching projects, reset restored all 7 at the root URL, and Roomedy led to ClipBuilder in Interactive tools. A loopback fixture interrupted the first image load and streamed a partial retry. The 323 × 242 desktop and 369 × 277 phone frames retained their dimensions and hid incomplete pixels. Retry restored focus to the correct project control without opening a dialog.

**Pause and resume.** After Back, a stationary pointer could be over a card without a new pointer event. The revised loop now checks hover before every change. Roomedy held for more than nine seconds after Back with the pointer still on it. Moving away let ScreenPilot advance to the front. Keyboard focus held that card for more than four seconds and Enter opened ScreenPilot. The reader and project dialogs also paused rotation.

**Final checks.** Production export, TypeScript, media audit, five feed tests and nine portfolio tests passed. All viewport and keyboard checks ran in the Codex in-app browser. The original 421 × 635 preview was restored to the top after resetting the temporary viewport. No physical touch device or deployment was used.

### Previous phone introduction and desktop project previews · requests 83–85

**Phone.** A portrait, identity, social links and short introduction lead into View all work and About me. The rejected list is gone. At 421 × 635, opening About me revealed five equally sized choices. Each opened one matching dialog. Keyboard and pointer checks included Escape, initial focus and return to the trigger. Repeated the dialogs at 768 × 1024. At 320 × 568, the collection filters showed 3, 2 and 2 projects, and reset restored 7 at the root URL.

**Desktop.** At 1366 × 680 the formerly empty right side shows a manually controlled preview. Browsed all seven covers, verified the count wraps to Roomedy at 1 / 7, and checked arrow keys, opening a case, Next project and Back to the same trigger.

**Layout.** Measured 123 viewport settings per theme in the Codex in-app browser, including short laptop heights. The work button fit, the project collection began at or below the fold, visible controls measured at least 44 px high, and no horizontal overflow was detected. These were viewport simulations with keyboard and pointer checks. Physical touch hardware was unavailable.

**Image recovery.** A temporary loopback fixture returned an unavailable Roomedy image and then a partial stream on retry. The original partial stream covered the loading label. After the CSS fix, verified the label and progress line stayed visible until the image decoded. The frame remained 338 × 254 on a 390 × 844 phone and 304 × 228 on a 1366 × 680 desktop. Retry returned focus to the project control without opening a dialog. The fixture is separate from the site.

**Build.** Static production export, TypeScript, media inspection, five feed tests and nine portfolio tests passed. Reset the viewport, closed the test tab and returned the local preview to the top.

### Previous phone introduction and desktop comparison · requests 80–82 (superseded)

**Design** · The previous phone layout gave the first question a full row and squeezed four more into a grid. A single surface now holds all five answers, with inset dividers and aligned plus signs. Below it, three icon links filter work by specialty. View all work has its own row. Short phones up to 700 px tall keep the second sentence about full-time work in What I build. The compact horizontal layout remains available on short, wide screens. Desktop keeps the existing stacked reading order. A separate offline study compares the original desktop with a column of profile topics and a Roomedy preview. The study also pairs the old and new phone layouts at 407 × 640. It uses static snapshots with the original fonts, portrait and project image.

**Measurements** · The Codex in-app browser checked 94 simulated sizes per theme, including 320 × 568, 320 × 701, 375 × 667, 390 × 844, 407 × 640, 430 × 932, 621 × 501, 667 × 375, 768 × 1024, 820 × 1180, 1280 × 720, 1366 × 680 and 1440 × 900. The sets include both sides of 620/621, 680/681 and 830/831 px. All 188 checks kept the projects section at or below the first viewport, the work button fully visible and the page free of horizontal overflow. Each of the nine profile and work actions measured at least 44 px high. Button contents fit within their edges. A shared secondary style initially reduced contrast on the work button. The phone rule now pairs dark text with the warm background and white text with charcoal in light mode. Compact spacing and a short landscape row corrected extra scrolling on the smallest sizes.

**Interactions** · At 390 and 768 px, keyboard and pointer opened each of the five dialogs individually. Escape returned focus to its trigger. End reached the bottom of What I build at 320 × 568 and the close button remained visible. The three specialty shortcuts showed 3, 2 and 2 projects. Both reset and View all work focused Selected projects with seven results at the root URL. From Interactive tools, Next project advanced from Roomedy to ClipBuilder and browser Back restored focus to Roomedy. Both themes and all four views in the standalone comparison worked. Switching from desktop to 320 px now scales the comparison to fit. Temporary viewports were reset. The portfolio was left at the top of the original 421 × 635 view. These controls use existing local data with no new loading or recovery states. Physical touch was not tested.

**Build** · Static export, TypeScript, media checks, five feed tests and eight portfolio tests passed.

### Retailor · request 79

All nine Retailor screenshots match the supplied PNGs byte for byte in the static export. The product review is 1440 × 900 and the other eight are 1425 × 891. Each has its own caption, alt text and picker label. The demo checkout on slide 7 and the sales detail on slide 9 both show the $115.80 sample order. The two earlier development views and the illustration are absent from the export. The 960 × 720 cover and all six other galleries are unchanged. All 72 gallery images are now product screenshots.

In the Codex in-app browser, opened Retailor from ClipBuilder and directly from the grid. Checked all nine buttons at 1366 × 768, both wrap directions, and all nine named options at 320 × 568. Every label fit and every filename matched the intended position. At 768 × 1024, arrow keys moved from the sales detail through the dashboard to checkout. Escape returned focus to the enlarge button for slide 7. Browser Back closed the project and the URL remained at the root.

Checked the sales slide and zoomed viewer at 32 simulated sizes per theme from 320 × 568 to 1440 × 900. The entire frame fit, the 44 px navigation row stayed together and the caption remained clear of the zoomed image. Fit restored the full sales screenshot. The local preview is open on Retailor slide 1 in dark mode at 1366 × 768. Physical swipes were not tested.

After the first local test server timed out, an isolated loopback server interrupted slide 5 and split its retry response into two parts. Confirmed failed, partially loaded and recovered states with a keyboard retry at 1280 × 800 and a pointer retry at 390 × 844. The image held its space at 597 × 373 and 314 × 196 respectively and focus returned to the enlarge button. The production build, media check, type check and 13 automated tests passed.

### ClipBuilder · request 78

The ten screenshots replace two earlier views and an illustration. All ten PNGs match the supplied files byte for byte in the static export. The first is 1436 × 898 and the others are 1440 × 900. Each has a distinct label, alternative description and caption. The original 960 × 720 cover and the other projects are unchanged. At this stage, there were 66 frames across seven projects, including 65 product screenshots.

In the Codex in-app browser, checked all ten slide buttons at 1366 px and compact selections at 320 px. Every filename matched the supplied order and all labels fit. Tested gallery framing and zoom across 32 simulated sizes per theme from 320 × 568 to 1440 × 900. The first and last frames retained their original proportions. Navigation fit in a single 44 px row and captions stayed clear of the zoomed image. Checked the ScreenPilot entry, direct grid entry, wrap in both directions, tablet keyboard navigation between the two framing examples, Fit, Escape, focus return and browser Back. The URL stayed at the root. Physical swiping was not tested.

An isolated local preview interrupted the caption editor screenshot and returned the retry in two parts. Keyboard retry at 1280 px and pointer retry at 390 px kept the available space fixed through failure, partial loading and recovery at 597 × 373 and 314 × 196 respectively. Both restored the correct screenshot and focused the enlarge control.

### Roomedy · request 77

The 14 original PNGs replace the overview illustration. All 14 match the supplied files byte for byte in the static export. The first frame is 1265 × 712 and the rest are 1280 × 720. Each has a unique short label, caption and alternative description. The 960 × 720 cover and other projects are unchanged. At this stage, there were 59 gallery frames including 57 product screenshots across the seven projects.

In the Codex in-app browser, checked all 14 positions at 1366 px and all 14 compact picker selections at 320 px. All labels fit. Checked the gallery and the zoomed caption at 32 simulated sizes in each theme from 320 × 568 through 1440 × 900. The frames matched the original dimensions proportionally, controls stayed in a single 44 px row and zoom kept the last caption fully visible. Checked the neighboring Bagged entry, direct grid entry, wrap in both directions, keyboard navigation from the 3D room to the estimated 2D plan at 768 px, Fit, Escape, focus return and browser Back. The root URL stayed unchanged. Physical swipes were not tested.

An isolated local preview failed the final layout image and streamed its retry in two parts. Keyboard retry at 1280 px and pointer retry at 390 px kept the frame stable through the unavailable, pending and loaded states, measuring 597 × 336 and 314 × 177 respectively. Both restored the final image and focused its enlarge control.

### Bagged · request 76

The ten new screenshots replace four earlier gallery images. All ten 1366 × 679 PNGs match their originals byte for byte in the export. Each has its own caption, alternative text and picker label. The 960 × 720 cover is unchanged. At this stage, the portfolio had 46 gallery frames across seven projects.

Selected every image in order on the 1366 px laptop and in the compact 320 px picker. Checked wrap in both directions, tablet keyboard navigation, Escape to the same image and browser Back at the root. Entered Bagged from Retrosum and directly from the project grid.

On a separate local test page, the Ask Bagged screenshot failed and the retry arrived in two parts. Both keyboard retry at 1280 px and pointer retry at 390 px restored the correct image and focused the enlarge control. The frame remained 597 × 297 and 314 × 156 respectively during failure, partial loading and recovery.

The first 320 × 568 zoom check exposed caption overlap. The shared viewer now reserves the height of the controls and caption, leaving the image area to scroll. Retested the gallery and zoomed slide 9 at 32 simulated sizes in each theme from 320 × 568 to 1440 × 900. No caption crossed the image, no outer viewer scrolled, and each control row stayed 44 px high without horizontal overflow. All ten picker labels fit at 320 px. Escape returned to the Bagged card. Roomedy had only one image at that time and omitted paging controls. Physical swipes were not tested.

### Retrosum · request 75

The ten supplied PNGs replace the three previous gallery images. The 960 × 720 cover is unchanged. Each exported PNG matches its original byte for byte and has its own short title, description and caption. There were 40 frames across seven galleries after this update.

Slide 6 shows both chart panels at 1152 × 648 from (113, 417). Slide 9 shows the date filters, totals and first invoice at 1216 × 684 from (24, 292). These two 16∶9 windows apply in the gallery and enlarged viewer. The other eight screenshots use their original proportions.

Checked both crop rectangles in the Codex browser at 32 simulated sizes per theme from 320 × 568 through 1440 × 900, including phones, portrait and landscape tablets and laptops. Both returned the intended source coordinates throughout. Controls occupied one 44 px row without overflow. Verified all ten images and counts with the 320 px selector and 1366 px buttons. Tested first to last and last to first, zoom, fit and Escape back to the selected picture. Physical swipe gestures remain untested.

An isolated local test interrupted the chart image and streamed the retry in two parts. At 1280 px with Enter and 390 px with a pointer, the failed, pending and loaded states kept the same space (597 × 336 and 314 × 177 respectively). Focus returned to the enlarge control. Both recovered with the correct crop. The main tab had no console warnings or errors.

### Choreograph · request 74

The 14 original PNGs replace the single overview illustration. The gallery follows the supplied sequence from the home page to the staff document library. Verified each output byte for byte against its original and checked 14 distinct captions, short names and alternative descriptions. The original 960 × 720 cover is intact. The portfolio had 33 gallery frames after this update.

Tested 32 simulated sizes per theme in the Codex browser from 320 × 568 to 1440 × 900, including 620 and 621 px, 768, 804, 820, 844 × 390, 900 and 901 px, 1024, 1280 and 1366 × 768. At each size the active image filled its frame and the navigation occupied one 44 px row without horizontal overflow. Loaded every image in order using the compact selector at 320 px and all 14 buttons at 1366 px. Counts and filenames agreed. Checked wrap in both directions, quick jumps, Home, End, arrow keys, viewer zoom and fit, Escape to the same image, the next project and browser Back. Physical swipe gestures were not tested.

A separate local test interrupted the opening image, then delivered a partial response on retry. At desktop width 1280 px, keyboard retry held the frame at 597 × 336 px. At phone width 390 px, pointer retry held it at 314 × 177 px. Both moved from unavailable to pending to loaded and returned focus to Enlarge Choreograph image 1. The test fixture is excluded from the project.

### ScreenPilot · request 70

The supplied PNGs in order show the overview, CV-based plan, live interview, evidence map and review notes. The previous two WebPs are preserved as source material outside the active gallery. The grid still uses the 960 × 720 cover. No screenshot was re-encoded. All five captions and image descriptions were checked in the production export. Five separate images replace the two earlier references for a total of 20 gallery frames at that point.

In the original browser tab, tested a previous-image wrap from first to last, next from last to first, moving forward, jumping directly between nonadjacent frames, keyboard navigation, opening the image viewer, zooming, fitting the image, navigating in the viewer, and returning to the same frame. At 361 px the fifth dot initially fell to the next row. The revised indicator widths flex between 24 and 30 px. Original zoom at 320 px spent over half the screen on a picture’s built-in left margin. Four centered workspace views now start at the useful part of the picture and permit panning to the original edges. The controls stayed on one 44 px row in 31 checks from 320 to 1440 px, including 360 through 365 px. On the 320 px interview test, zoom started 138 px into the 864 px image and fit returned to the full image at position zero.

## First scroll and return

The old observer could dim and translate a section after it had appeared. Repository rows could also start a second entrance. The first repair exposed another issue. Translating the last block changed the desktop document height from 4,354 to 4,347 px. The final version prepares content only below the viewport, transitions it once, consumes skipped entries on fast jumps and fades the footer in place.

| Browser run | Observed result |
| --- | --- |
| 1280 × 800, List | Three fast scrolls changed 9, 8 and 6 elements. All 23 settled. Height stayed 4,347 px. No sampled opacity regressions. Fast reverse scroll had zero new entrances. |
| 390 × 844, List | Four scrolls changed 10, 7, 5 and 1 elements. Height stayed 5,018 px. No sampled opacity regressions or remaining pending elements. |
| Counters | Ready below the viewport at zero. At 1280 px captured 83% and 981 hours, then 95% and 1,129 hours. At 390 px captured 83% and 980 hours, then 94% and 1,121 hours. Both settled at **100%**, **1,181 hours**, **5 jobs**, **5 figures USD**. Leaving and returning retained the values. The split reads 4 completed and 1 in progress, December 2026. The static export carries the final accessible values. |

## Test matrix and limits

Geometry was measured at 320 × 720, 360 × 740, 375 × 812, 390 × 844, 425 × 880, 426 × 880, 540 × 750, 541 × 720, 620 × 820, 621 × 820, 751 × 635, 768 × 1024, 804 × 635, 820 × 1180, 830 × 920, 831 × 920, 844 × 390, 960 × 768, 961 × 768, 1120 × 800, 1121 × 800, 1280 × 800 and 1440 × 900. Both themes passed horizontal bounds, header count and spacing, stacked intro order, section link alignment, earnings fit and university title alignment. Interaction tests used the subsets listed above.

Production build, TypeScript, media inventory, five feed tests and eight portfolio checks passed. Node emitted a non-fatal module-type warning in the feed suite. No warnings or errors appeared in the primary browser tab. The static portfolio remains local. These are simulated viewports, with no physical touch-device or device-specific frame-rate claim. No Upwork automation or public rollout occurred. See [content notes](CONTENT.md) before publication for the original CV’s personal contact details, provisional images and development examples.

## CV review and browser dimensions

In the Codex browser, dark and manual light passed at 320 × 720, 360 × 740, 390 × 844, 430 × 932, 751 × 635, 804 × 635, 1280 × 800, 1366 × 768 and 1440 × 900. The three social links stayed together. At fit width the toolbar, document and page had no horizontal overflow. The CTA stayed beside Work history. The native reader stays on the same URL. Zooming lets the page pan within its own viewport.

A temporary loopback test interrupted the first PDF request, then split the retry response into two parts. At 390 × 844 in dark and 1366 × 768 in light the paper reserved 501 and 1213 px respectively while loading and after rendering. The failure offered retry and the download remained available. Retested both after the focus correction. The document region kept focus during recovery and Escape restored the opener.

Verified a single Codex browser tab at the original site, with the native viewport set to 1366 × 768, zero frames and three 344 px project columns. Removed the extra server, script and tab. Use the browser’s own dimensions for all future reviews.
