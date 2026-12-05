---
id: 6
date: 2026-12-03
tool: Bolt.new
model: Not exposed in the project UI; Standard mode
stage: refactoring
---
## Prompt summary
I requested a focused refactor following the recorded mobile menu/language and accessible-label findings.

## Exact prompt

```text
Refactoring stage for the existing TSIS portfolio, Iteration 2. Keep the six static deployable files and current verified content, all 21 subject codes, eight data-section/testid contracts and no external dependencies. Do not rebuild or publish. V5 independent reruns passed the original43, static37 and controller12 checks; actual local browser now renders kk/ru/en correctly.

Actual remaining browser evidence: at375px open menu in English, then click lang-ru. aria-expanded remains true, but aria-label changes from Close menu to Открыть меню. The current .header-row puts the full open navigation beside the brand/menu, squeezing the brand into two lines and producing a441px header. Brand aria-label and aside aria-label also remain Kazakh in English. These are observed, not inferred human tests.

Make a focused maintainability/accessibility refactor:
1. Extract translation resolution into a single testable app-core helper, supporting selected-language UI keys and localized profile.* leaves. Reuse it from app.js. Preserve existing43assertions unchanged; add direct helper assertions in a separate check, including unknown paths and supported language cases.
2. Centralize menu state/class/aria-expanded/translated label in one function. Call it after language changes using actual open state; Escape/link close must still work. Add a regression for open menu -> switch language -> correct close label, not only the original closed-menu case. Preserve original12controller assertions; extend its minimal DOM fixture only if required by legitimate new form/attribute wiring and explain changes.
3. On mobile use a two-column header row for brand and menu toggle with opened nav occupying its own full-width row. Keep all language choices reachable. Add appropriate anchor scroll offsets so sticky header does not cover headings; test closed-state geometry, do not claim a real browser test from Node.
4. Localize or remove redundant hard-coded accessible labels on brand/skills aside. Keep useful accessible names in all three languages. Move the inline onsubmit to an addEventListener submit preventDefault handler, so Enter search never navigates/reloads. No new backend or actual contact form.
5. Correct obvious Kazakh draft typos in BOTH content.js and static fallback index.html: студенты -> студенті; Менмен -> Менімен; площадканың -> платформаның. Inspect nearby wording without adding claims. Preserve Russian/English facts.
6. Calculate actual text contrast for --ink-faint #6b7c9c on #eef2f7 and white; if below4.5:1 darken this text token to a measured passing value, preserving the light blue/navy design.

Run original checks/run-checks.mjs, checks/verify-static.mjs, tools/check-controller.mjs --source ., and added regressions. Save exact command/stdout in refactoring-output.txt. Start/restart the existing preview dev script if necessary, no purchases or services. Return concrete changed files, reasons, actual results and remaining limits. Owner translation review, another-person usability testing, teacher checkpoints and hosted portfolio verification are still separate pending actions; never mark them passed. Keep reply under650words.
```

## Complete response

Initially the Copy response control returned an empty string, as recorded at that time. On a later refresh the visible Version6 history exposed the following complete available progress response. The stage still stopped before a final verification report.

All evidence reviewed. Applying the refactor now — shared resolver in app-core first.

Now the HTML changes: submit handler, localized labels for brand/aside, and Kazakh typos.

The fixture's `classList.toggle` ignores the force argument, and the contract is frozen — so `syncMenu` must set classes explicitly instead of relying on toggle-force semantics.

[✗ Streaming failed before any output: You've hit the free plan's token limit for this month.]

## Output used
I retained the actual export containing changes to app-core.js, app.js, content.js, index.html and styles.css. The export has no generated regression file or refactoring-output.txt; separate checks remain individually recorded.

## Problems found
Bolt stopped before its promised checks and final reply. I kept this exchange marked as interrupted and continued with the free Bolt workflow after quota recovery.

## Changes made
The actual Bolt source adds resolveText, synchronizes menu labels, moves mobile navigation to a full-width row, localizes skills/brand names, handles form submission through an event listener, corrects three Kazakh typos and darkens muted text.

## Verification sources
Separate automated reruns passed the original 43 helper and 12 controller checks on Version 6. Further browser, helper and contrast checks are recorded separately. These results do not substitute for my personal review, another person's test or teacher supervision.
