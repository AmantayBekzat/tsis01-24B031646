---
id: 1
date: 2026-12-02
tool: Bolt.new
model: not exposed (UI mode Standard)
stage: planning
---
## Prompt summary
I asked Bolt to assess my prepared public-content and design baseline before generating code.

## Exact prompt

Planning only for TSIS 01: do not generate or edit website code yet.

Plan an original personal portfolio for Bekzat Amantay, a third-year Information Systems student at KBTU, previously at Gymnasium No.140 named after Mukagali Makatayev in Almaty. He is currently learning machine learning and considering it as a future direction. Confirmed technologies: Python, SQL, C++, Java. Confirmed project: University System, team Java OOP course project. The public README confirms a Java console application and UML use-case/class diagrams. Repository https://github.com/AmantayBekzat/OOP-Project; do not invent project features. Interests: sport, music, learning guitar, reading and walking with friends. No awards, photo or private contact details supplied. GitHub contact only: https://github.com/AmantayBekzat . The subject portfolio contains 21 actual course codes/names; no grades, GPA, credit totals or transcript.

Required eight data-section blocks: intro, education, subjects, activities, projects, plans, contact, privacy. Complete kk/ru/en content, controls, feedback and metadata; data-testid lang-kk/lang-ru/lang-en, optional menu; html lang follows selection. One page, light calm original design, responsive at375px and desktop, keyboard operable. A local literal subject search is useful. Keep public content separate from CSS and behaviour. Prefer semantic HTML, plain CSS/JS, system fonts and original assets: static files must upload directly to InfinityFree htdocs with HTTPS, no paid service, database, login or external API. Public GitHub source must retain README, AGENTS, licenses, meaningful commits and the exact course-template structure. Do not publish anything yet.

Requirements and public-content baseline are already prepared outside Bolt before this planning request. The owner reports no teacher checkpoint yet; do not call this exchange teacher approval. Actual owner translation review and testing by another person are still to be performed. Never fabricate tests, feedback, credentials, awards or skill percentages.

Return a concise requirements/architecture assessment, a two-iteration implementation plan and the main risks/trade-offs. Mention any missing facts. Keep the response under600words. This is a planning exchange, not an implementation or a passing-test report.

## Complete response

**Assessment: TSIS 01 Portfolio — Bekzat Amantay**

The requirements are complete and internally consistent. The static-file constraint (plain HTML/CSS/JS, uploadable to InfinityFree htdocs, no database, no login, no external APIs) supersedes the default suggestion to use a database here — no Bolt Database is needed or appropriate; all content lives in a single data source file, keeping public content separate from styling and behaviour. The eight required blocks, three full languages with `data-testid` controls and matching `html lang`, responsive 375px/desktop layout, keyboard operability, and literal subject search are all achievable with semantic HTML, plain CSS, and a small vanilla JS layer. Content boundaries are clear: only confirmed facts (education path, four technologies, one verified project described strictly by its public README — Java console app with UML use-case/class diagrams), GitHub as the sole contact, no photo, awards, or invented metrics.

**Plan — Iteration 1: Structure, content, languages**

- Build the single-page layout with the eight sections in order (intro, education, subjects, activities, projects, plans, contact, privacy), semantic landmarks, system fonts, and a calm light original design.
- Create one separate data file holding all public text in Kazakh, Russian, and English; the language switcher updates visible text and the page language attribute, with `data-testid` values `lang-kk`, `lang-ru`, `lang-en`.
- Add the subject list (all 21 real course codes/names, no grades or credits) and a local search box that filters it by literal text match.
- Write the projects section using only the confirmed University System facts; contact section links to GitHub only; privacy section states what is and is not published.
- Keep the repository structure from the course template intact, with README, AGENTS, license files, and meaningful commit messages. Nothing is published during this work.

**Plan — Iteration 2: Behaviour, polish, verification**

- Make the layout responsive (verified at 375px and desktop), ensure full keyboard operability of the switcher, search, and any menu.
- Add page metadata (title, descriptions) in the three languages; optional simple navigation menu.
- Run an accessibility and responsiveness pass, then have the owner review translations and a second person test the page — these checks are still outstanding and must not be presumed done.

**Main risks and trade-offs**

- Translation quality: kk/ru/en content must be reviewed by the owner; machine-drafted wording risks inaccuracy in a graded work.
- Search scope: a literal match is simple and reliable but won't tolerate typos or transliteration — acceptable given the requirement.
- Static hosting limits: language switching and search must be client-side only; this constrains future features but guarantees the InfinityFree deployment works.
- Single-file vs multi-file: keeping all sections on one page is required, so the page will grow; a clear section order and optional menu mitigate this.

**Missing facts**

- No photo, awards, GPA, grades, or private contact details — these stay out unless the owner later supplies them.
- Whether the optional navigation menu is wanted is undecided.
- No teacher checkpoint has occurred yet; nothing here constitutes approval or a test report.

Next step: switch to build mode (or use "Implement this plan") to start Iteration 1 — no code has been written in this planning exchange.

## Output used
I retained the proposed content/CSS/behavior separation, literal local subject search, trilingual metadata and two iterations.

## Problems found
The missing-facts sentence suggests that grades/GPA could be supplied later. I exclude their publication under the course privacy rules. Static architecture alone does not prove that hosting works.

## Changes made
I kept the no-marks privacy boundary and required actual post-deployment evidence. No implementation existed in this planning exchange.

## Verification sources
I refer to requirements.csv, public-profile-baseline.json, the Submission Guide privacy rules and the actual Bolt planning response/screenshot.
