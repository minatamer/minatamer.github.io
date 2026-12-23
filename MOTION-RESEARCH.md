# How the portfolio introduces Mina and his work

Reviewed 20 December 2026. The [earlier portfolio study](RESEARCH.md) and [open-source review](DESIGN-RESEARCH.md) informed this second pass. The design question was how a first-time visitor could reach a particular detail in a long profile while keeping the product grid in view.

## Fourteen ways to open the full story

The first column links to the observed content or control. The second describes a possible adaptation for Mina. Several sites use ordinary pages for the original material.

| Reference and cue | Adaptation | Decision |
| --- | --- | --- |
| [Lee Robinson](https://leerob.com/) offers two profile lengths | A short and long switch | Explicit, though the reader still has to find the answer in the long version. |
| [Brittany Chiang](https://brittanychiang.com/) separates identity from narrative | Keep a fixed identity alongside a scrolling bio | Works on wide screens. Costs too much room in the mobile introduction. |
| [Samuel Kraft](https://samuelkraft.com/) pairs a portrait with compact paragraphs | Let the portrait open an extended profile | A portrait alone looks like a photo viewer. Keep visible text triggers. |
| [Max Stoiber](https://mxstbr.com/) uses concise facts and beliefs | Expand one fact at a time in place | Easy to skim, but the project grid moves down each time. |
| [Anthony Fu](https://antfu.me/) connects roles to projects | Open work examples from specific role names | Useful for a selected project. Less useful for a continuous bio. |
| [Robin Wieruch](https://www.robinwieruch.de/work-with-me/) describes services | Let readers choose a question about what Mina builds | Adopted for clients who have a concrete need. |
| [Matt Farley](https://mattfarley.ca/) groups professional roles | Provide a topic selector for services, tools and process | Adopted with equal, quiet controls. |
| [Tania Rascia](https://www.taniarascia.com/) includes chronological information | Expand chapters along a career timeline | Use a visible timeline in work history. Keep this context out of the opening paragraph. |
| [Matías Martínez](https://matias.me/about/) uses a personal introduction | Use first-person topic headings | Adopted. Each choice names what will appear. |
| [Shu Ding](https://shud.in/) connects a short introduction to deeper material | Link a few words in the summary to a longer answer | Inline links compete with GitHub and LinkedIn. |
| [Emil Kowalski](https://emilkowal.ski/) places current work in context | Switch between current and earlier work | The roles are already visible in the timeline. |
| [Paco Coursey](https://paco.me/) groups different kinds of output | Expose a mini index of projects, writing and background | Too much overlap with the site navigation. |
| [James Ives](https://jamesiv.es/about) gives the personal narrative its own space | A single scrollable sheet with portrait, heading, and close control | The first version used a shared sheet. The current version keeps the gallery in place and shows only the requested answer. |
| [Ian Lunn](https://ianlunn.co.uk/) gives work examples prominence | Link to each relevant piece of the bio from project details | A possible later addition if readers need it. The role already appears beside each project. |

**Selected interaction.** Keep the first two sentences. Offer a separate dialog for each of the [five profile choices](RECRUITER-RESEARCH.md). Use a short entry and a 180 ms exit, keep the heading and close control visible and return focus to the opener. The [browser checks](QA.md) cover narrow layouts and keyboard interaction.

## Motion across 24 portfolio and project sites

I reviewed public pages including project indexes, archives and biographies. Nineteen sites yielded stylesheet evidence. Five entries below are limited to page structure because the stylesheet checks were inconclusive. CSS names and timings show what a stylesheet defines. They do not establish which rules the sites execute on every visit. I tested actual animations on the local portfolio in the Codex browser.

| # | Source | Observed cue | Application here |
| --- | --- | --- | --- |
| 1 | [Samuel Kraft](https://samuelkraft.com/) | An entrance rule lasts 500 ms. | Use a similar duration for the introduction and bring the role in with the name. |
| 2 | [Brittany Chiang](https://brittanychiang.com/) | The stylesheet combines a 700 ms fade with smooth scrolling. | Use native scrolling and shorten the entrance for a dense gallery. |
| 3 | [Sindre Sorhus](https://sindresorhus.com/apps) | The app index includes target highlighting and header border states. | Mark the current section in a stationary header. |
| 4 | [Matt Farley](https://mattfarley.ca/) | The CSS contains indeterminate progress and rotation rules. | Move a short line only while an image is loading. |
| 5 | [Kevin Stephenson](https://www.kevin-stephenson.com/) | The sheet defines smooth scrolling, pulse and shimmer. | Keep the movement of the document native and predictable. |
| 6 | [Pixel Anas](https://www.pixelanas.com/portfolio) | A 700 ms upward fade sits alongside marquee and glow rules. | Use the short lift once. Keep product art still at rest. |
| 7 | [Tobias Ahlin](https://tobiasahlin.com/projects/) | The project index has color transitions around 200 ms plus fade and scale rules. | Reserve short feedback for controls. |
| 8 | [Ian Lunn](https://ianlunn.co.uk/) | Structure only. Project examples are grouped for browsing. | Put the work within the opening viewport. |
| 9 | [Shu Ding](https://shud.in/projects) | The project list includes appearance and color transitions. | Allow each new repository to enter without moving the entire list. |
| 10 | [Delba de Oliveira](https://delba.dev/) | The CSS includes sparkle keyframes. | Concentrate expressive motion in one small signature. |
| 11 | [Clément Omnès](https://clementomnes.dev/en/) | There are character, stroke and entrance rules. | Reveal the name by word. Let the surrounding code marks draw. |
| 12 | [Bradley Elder](https://www.bradleyjelder.com/) | Book opening and closing have separate timing. | Open the profile deliberately and let dismissal feel faster. |
| 13 | [Tania Rascia](https://www.taniarascia.com/projects/) | Structure only. The project archive presents many entries. | Keep search usable while results appear. |
| 14 | [Anthony Fu](https://antfu.me/projects) | Structure only. Project links are grouped for scanning. | Reveal each skills group together, keeping the names readable. |
| 15 | [James Ives](https://jamesiv.es/projects) | The [about page](https://jamesiv.es/about) uses 300 ms transitions for transforms and opacity. | Use a contained portrait entrance and keep the completed portrait still. |
| 16 | [Max Stoiber](https://mxstbr.com/oss) | The small CSS sample for open source work exposed no named keyframes. | Keep project names and destinations visible even if motion is unavailable. |
| 17 | [Michael Currin](https://michaelcurrin.github.io/) | No named keyframes appeared in the inspected CSS. | Give ordinary repository links immediate focus feedback. |
| 18 | [Dave Rupert](https://daverupert.com/projects/) | Structure only. The projects archive links to individual pieces of work. | Avoid delaying navigation while a row animates. |
| 19 | [Simon Willison](https://tools.simonwillison.net/) | A 300 ms transition is present in the tools index CSS. | Keep repository feedback shorter than the opening sequence. |
| 20 | [Matías Martínez](https://matias.me/) | The sheet includes a 150 ms background transition. | Use a quiet tone change for hover and keyboard focus. |
| 21 | [Emil Kowalski](https://emilkowal.ski/) | A popover enters over 150 ms with ease-out. | Use a quick exit for the profile sheet and project dialog. |
| 22 | [Paco Coursey](https://paco.me/) | Separate entrance, dialog and tooltip keyframes include a 600 ms introduction. | Use one motion direction and vary duration by the distance traveled. |
| 23 | [Lee Robinson](https://leerob.com/) | The CSS defines drift and gust for the painting. | Keep recurring movement in the identity mark, away from the reading column. |
| 24 | [Robin Wieruch](https://www.robinwieruch.de/) | Structure only. The site separates written material from professional services. | Make each bio topic immediately selectable. |

## Applying previously reviewed skills

The [ten portfolio skills and six design references](DESIGN-RESEARCH.md) are reading material. The only portfolio design skill used by this project is [the local skill](.agents/skills/minatamer-portfolio-design/SKILL.md).

- [Interactive portfolio](https://github.com/sickn33/agentic-awesome-skills/blob/main/skills/interactive-portfolio/SKILL.md), portfolio-builder and [design taste](https://github.com/Leonxlnx/taste-skill/blob/main/skills/taste-skill/SKILL.md) informed the compact first screen. Show a real product before asking for a click.
- [Editorial portfolio chapters](https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/editorial-portfolio-chapters/SKILL.md), feima-design-portfolio, case-study and portfolio-case-study-writer informed the order of artwork, role and supporting facts. The visitor controls each slide.
- Portfolio-site, portfolio-review-round, [design review](https://github.com/garrytan/gstack/blob/main/design-review/SKILL.md) and the student portfolio checklist informed the keyboard journey from project to project and back, plus the missing-image test. Portfolio-share-pack informed the distinction between the 4∶3 card and its native-size product screenshots.
- [Frontend design](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md), Impeccable and design-md informed one entrance with a shared easing curve. UI UX Pro Max informed visible focus and touch target checks.

## Timing to preserve

The first screen remains readable while the portrait settles in 580 ms, the two name words enter 60 ms apart and the supporting text rises 10 px. The last heading finishes around 710 ms. No typing simulation delays reading. Below the viewport, sections are prepared 7 px lower and repository rows 4 px lower. A shared observer releases them 20 px before entry. Opacity settles over 320 ms, translation over 360 ms. Fast jumps also settle skipped rows. No neighbor delay or second repository animation is applied. The footer only fades so the document height stays constant.

The MT monogram briefly contracts to make room for `<MT/>`, then the full name Mina Tamer, then `{MT}`, then `>MT_` in successive 18-second slots. The full cycle takes 72 seconds. Each variation rests for about 15 seconds before the next movement. The initials, hit area and neighboring controls stay in the same place.

The [Upwork figures](components/UpworkStats.tsx) count up once over one second as they enter view. Larger values ease into place, while five-step values advance in equal increments. The final accessible values remain available throughout.

The name and description stay vertically stacked at every width. Keep the social row ahead of the lead in the entrance sequence.

See [motion styles](app/motion.css), [signature styles](app/refresh.css), [scroll triggers](components/ScrollMotion.tsx) and [bio panel](components/Bio.tsx).
