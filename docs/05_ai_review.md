# AI workflow and agentic review

## Actual planning exchange, 2 December 2026
I used Bolt Plan mode to obtain an assessment before website code was generated. The exact
prompt, complete response and evaluation are in ai/exchange-01.md. The visible
mode was Standard; the underlying model name was not exposed.

Useful plan suggestions: separate public data/CSS/behaviour, literal local subject
search, complete translated controls/metadata, and two iterations. These are design
choices, not test passes. I rejected its suggestion that grades/GPA could be
supplied later because the course privacy rule excludes their publication.
I base the later accepted/corrected/rejected table on the actual source and
verified findings. The planning assessment alone was not a completed code review.

## Actual read-only code review and independent evaluation
The complete Bolt review is preserved in ai/exchange-04.md. This was a completed
review before the free quota was exhausted. Bolt debugging Version 5 applied the selected repairs on 3 December 2026.

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| --- | --- | --- | --- | --- |
| R-01 | Repair language-aware UI lookup and resulting count/metadata failures | accepted | Actual English click leaves Kazakh copy/title and triggers a TypeError | v1-browser-failure.json; app.js:13-19; controller V1 failures |
| R-02 | Remove default Bolt social-image metadata from deployable HTML | accepted | Unexpected platform metadata is not part of the original personal portfolio | index.html:10-12; Bolt static checker real failure |
| R-03 | Add controller integration regressions beyond pure helper tests | accepted | The 43 pure tests pass while the actual page initialization fails | tools/check-controller.mjs; controller-v1-results.json; real browser evidence |
| R-04 | One-line UI-root change alone resolves every translation symptom | corrected | Localized profile paths also need prefix/value resolution; a UI-root-only correction is incomplete | app.js t() and profile.* bindings in index.html |
| R-05 | Storage helpers guarantee graceful failure | corrected | window.localStorage is evaluated before the helper catch; a throwing property getter breaks startup | controller-v1-results.json C-07; app.js initial call and persist call |
| R-06 | Grades/GPA could be supplied later for the profile | rejected | The earlier planning suggestion conflicts with the course privacy rule; only course names/codes are publishable | exchange-01 complete response; docs/02_content_privacy.md |
| R-07 | Static architecture guarantees successful hosting | corrected | Portability is a design property; HTTPS/assets/MIME and public runtime still require actual deployment checks | exchange-01; exchange-04; later actual hosted checks in v9-hosted-browser-qa.json |

R-01, R-02 and R-03 were implemented in Bolt Version 5 and preserved in commit
618257f. Independent reruns passed 43 pure checks, 37 static checks and all 12
controller cases. The initial controller run had 0 passed and 12 failed. The real
local browser then rendered correct kk/ru/en profile, title and counts. These
results do not imply hosted or human approval. I chose to wait for the free Bolt
quota on 2 December 2026; no alternate agent was used.

A subsequent actual 375 px browser check found the open-menu label regressed
when changing language. The sixth real Bolt exchange requests centralized menu
state, a shared translation resolver and focused accessibility/translation polish.
Its actual source was exported before a quota interruption. Independent checks
passed 43 pure,37 static,15 controller and 21 resolver/contrast cases. Actual local
browser retesting confirmed the menu label correction and 375px document width
in all three languages. Bolt produced no final textual response or refactoring
log, so exchange-06 remains explicitly interrupted, not claimed complete.

## Version 7 continuation and selection
The seventh real Bolt exchange is preserved in ai/exchange-07.md. Copy response
returned the complete available progress text, but the request stopped before a
final report. A later refresh also recovered progress text for exchange06, so its
original empty-copy observation and recovered response are both retained.

Independent review rejects the rawVersion7 export as ready: new lists have no
renderer and the stylesheet did not change. The actual preview has0 artifact and
0 plan rows despite3 items in each data group. Existing15 controller tests and 156
source-binding cases pass but do not establish those new blocks work. This is a
newly observed coverage boundary. Select only the reviewed content file with the
previously verified interface; newsource publication still requires fresh hosting
authentication at that stage. Neither my earlier review nor teacher approval
is inferred for a future redesign.

## Completed refinement and current outcome
Nine real exchanges are saved. Exchanges01-05 and 09 contain completed replies;
06-08 contain all available text from actual quota interruptions. Exchange09 is a
completed debugging/refactoring continuation with actual 43/37/12 command outputs.
Independent checks extend controller coverage to18 and verify current public UI.

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| --- | --- | --- | --- | --- |
| R-08 | Use versioned relative CSS/script URLs after the observed mixed-cache upload | accepted | My screenshot and the actual DOM combine new markup with older styles/dictionaries; current versioned URLs load correct complete content | index.html; contact-cards-local-qa.json; v9-hosted-browser-qa.json |
| R-09 | Treat the generated additions test's failed child-click case as a real navigation defect | corrected | The stub lacks bubbling/closest; unchanged independent C-15 and actual hosted link clicks correctly close the menu | frozen bolt-v8-output/verify-additions.mjs; tools/check-controller.mjs; actual browser menu record |
| R-10 | Deploy rawVersion7 because existing helper/controller checks pass | rejected | Actual new containers have0 rows instead of 3 each; those passing suites do not cover new renderers | v7-partial-blocks.json; frozen partial output; later C-16/C-17 and actual current lists |

R-08 is verified after the 5 December upload. The brand name correction also passes
source/local/current English checks. I personally reviewed the current KK/RU/EN
data and translations and confirmed they are correct. Earlier negative observations remain dated and scoped.
