# Design

## Sitemap and wireframes
Single-page navigation: intro, education, subjects, activities, projects, plans,
contact and privacy. Every block has the exact data-section marker.
Editable planning sources are in docs/diagrams/. Desktop and mobile wireframes
describe content hierarchy before implementation.

## UML diagrams
Use docs/diagrams/sequence.mmd and component.mmd. They are editable Mermaid source,
not screenshots substituted for diagram source.

## Architecture and page structure
Buildless semantic HTML, plain CSS and JavaScript. Separate translations/public
content from behaviour. Static files are uploaded directly to InfinityFree htdocs.
Use system fonts and original assets to avoid unnecessary third-party dependencies.

## Navigation
Sticky readable header, main-section links, skip link, visible language controls,
mobile menu with aria-expanded and Escape handling. Respect reduced motion and
provide scroll margins for headings. No false download/contact-submit buttons.

## Language switching
Three explicit selectors: data-testid lang-kk/lang-ru/lang-en. Keep them available
on the single main page at narrow widths. Update html lang, title, description,
navigation, content, form labels and result messages. Preserve the current section.
Default to Kazakh; validate any saved preference and recover if storage is blocked.

## Storage
No server storage, user account, personal-data form, API key or database. Only the
language preference may be stored in localStorage, with a guarded fallback.
Subject filtering is local, literal and rendered with safe text operations.

## Design decisions and trade-offs
| Decision | Benefit | Trade-off / mitigation |
| --- | --- | --- |
| One-page section navigation | Consistent language switching and a compact personal story | Longer page; section anchors, clear headings and subject search |
| Buildless static site | Portable upload to InfinityFree; small dependency surface | No backend features; explicitly exclude login and contact submission |
| Content/translation separation | Easier completeness checks and consistent terminology | JS needed to switch language; initial HTML remains a meaningful default page |
| Light, calm visual direction | Matches my preference; readable profile and portfolio | Keep muted text/borders sufficiently contrasting and focus states distinct |

## Reused components
The actual Bolt export uses semantic HTML, CSS, vanilla JS and an original SVG
favicon. There are no production packages. app-core.js supplies reusable pure
helpers and app.js wires DOM events. The development-only Node preview server
stays outside src and is never uploaded to htdocs. The original wireframes.txt
remains the pre-implementation planning record; later visual wireframes, if added,
are refinements rather than fabricated earlier evidence.


## Version 8 implementation revision
Bolt supplied the warm #faf8f4/#f3f0e9 surfaces, navy text, restrained-blue
links, desktop two-column course grid, single mobile column, artifact panels,
numbered future steps and two contact cards. Added email uses mailto only; no
visitor data is collected or sent through application code. Expanded copy uses
confirmed education/coursework and verified team-project artifact types.

## My requested contact refinement, 5 December 2026
I requested two distinct full-link cells for my email and GitHub. Use two desktop columns
and one mobile column with explicit borders/gap/padding. Replace discussion text
with the neutral localized contact subtitle. Version local CSS/scripts together
to prevent mixed cached translations/layout after static hosting uploads.
