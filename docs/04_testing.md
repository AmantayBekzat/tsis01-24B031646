# Testing, security and quality

## Automated checks
Planned before implementation: source contract/UTF-8 checks; public-content privacy;
exact data markers; all-language dictionary coverage; literal subject-search cases;
invalid/blocked preference fallback; public HTTPS/assets after deployment.
Only genuinely executed cases belong in tests.csv. The result field is PASS/FAIL;
planned/unexecuted tasks remain here and are not reported as passing test rows.

## Planned traceability
| Planned test | AC | Scope |
| --- | --- | --- |
| T-01 | AC-01 | All eight profile sections and source-accurate content |
| T-02 | AC-02 | Kazakh content, controls and metadata |
| T-03 | AC-02 | Russian content, controls and metadata |
| T-04 | AC-02 | English content, controls and metadata |
| T-05 | AC-03 | Context preserved on language change |
| T-06 | AC-04 | Mobile menu/link/Escape state |
| T-07 | AC-05 | Known subject code search |
| T-08 | AC-05 | Translated subject-name search |
| T-09 | AC-06 | No results and clear reset |
| T-10 | AC-07 | Verified project facts and repository link |
| T-11 | AC-08 | Sanitized source/output/history |
| T-12 | AC-09 | Keyboard/focus/labels/skip link |
| T-13 | AC-10 | 375 px, all three languages |
| T-14 | AC-11 | Desktop, all three languages |
| T-15 | AC-12 | Invalid and blocked language preference |
| T-16 | AC-13 | Actual public InfinityFree release and assets |
| T-17 | AC-14 | Approved GitHub contact |
| T-18 | AC-15 | Actual owner translation review |
| T-19 | AC-16 | Actual test by another person |
| T-20 | | Available browser compatibility, exact browser names |
| T-21 | | Injection-like subject query treated as literal text |

## Manual user testing
On 3 December 2026 the owner confirmed personally reading all 3 versions and the
profile data. He reported working functionality/buttons, no bug seen, and asked
for improved design plus more information. This is actual owner feedback on the
deployed Version 6, not approval of any future content expansion.

The owner explicitly confirmed that the second task-results reply described a
friend's test. Anonymous label: Tester1. Date:03.12.2026. Successful reported tasks:
language switching, subject search, visibility on a phone and opening GitHub.
No defect or additional remark was reported by the friend. Browser and phone
model were not supplied, so no browser/version is invented. Menu opening and clear
were not separately reported by the friend; actual automated browser checks cover
them without attributing those actions to the friend.

Evidence: docs/evidence/owner-feedback-2026-12-03.json. T-18 and T-19 record AC-15
and AC-16. These results apply to deployed Version6; repeat affected review after
material design/content changes. Teacher checkpoints remain unrecorded.

## Defects and corrections
The first generated version failed real language/count rendering while43 pure
helper checks passed. The same baseline failed12/12 actual-controller cases. Bolt
Version 5 fixed selected-language UI/profile resolution and guarded storage access;
all 12 original controller cases then passed. A subsequent actual mobile check
found that changing language while the menu was open reset its label incorrectly.
Actual Version 6 source fixed that state synchronization. Independent extension
kept the original12 assertions and added3 targeted menu/form regressions, all passing.

On 3 December 2026 the current local source passed43 pure,37 static,15 controller
and21 shared-resolver/contrast checks. Actual browser observations are stored in
evidence/v6-browser-qa.json and genuine desktop/mobile screenshots. The 29 executed
test rows in tests.csv cover local acceptance so far. Source/security checks are
bounded and do not constitute a security certification.

Actual public hosted checks on 3 December passed AC-13 and the GitHub contact
check AC-14. All 3 languages and375px/1280 px layouts were checked after upload.
Evidence: hosted-browser-qa.json and genuine hosted screenshots.

The owner and friend records now cover AC-15 and AC-16 for deployed Version 6.
All 16 acceptance criteria have at least one executed record among 29 tests.
The requested next design/content revision remains open and needs affected retests.
Compatibility scope is currently the ChatGPT in-app browser only. No
independent Chrome/Safari or screen-reader result is claimed.

## HTTPS, input validation, secrets, authentication, failure handling, backup
Public URLs/assets must use HTTPS. No authentication or sensitive-content area is
planned. Search and language preferences are untrusted input. Inspect safe DOM
rendering, length limits, invalid-language/storage recovery and missing-result UI.
A public Git repository and a tagged final release back up the submitted source.

## Current staged candidate and interruptedVersion7 defects
The29 recorded acceptance tests apply to the reviewed deployedVersion6. The staged
content-only candidate was checked separately:43 pure,37 static,15 controller,
21 resolver/contrast and147 translation-binding assertions passed. Actual local
kk/ru/en views at1280px/375px had no overflow or captured JavaScript errors.
Evidence: staged-content-update-status.json and content-update-local-qa.json.

The rawVersion7 output is not accepted. Its actual Bolt preview contains artifact
and plan containers but0 rendered items instead of3 each. v7-partial-blocks.json records that FAIL. The existing tests
still pass because they do not exercise these new dynamic sections. They are not
claimed complete or uploaded. A hosting authentication error stopped publication
of the separately verified content file. Repeat public checks after fresh login.

## Version8 design and contact revision,4 December2026
The actual Bolt export completes the previously empty artifact/plan lists and
adds the owner-approved email with exact mailto recipient. AGENTS, contact
requirements and the privacy inventory now permit that exact public address;
no other private contact is allowed. Independent checks pass43 pure,37 static,
18 controller,21 resolver/actual warm-palette contrast and159 bindings.

Actual local browser checks at1280px and375px cover all3 languages:21 subjects,
3 artifacts,3 future steps, localized contact copy and no document overflow.
Menu language switching retains the close label; choosing a link closes it.
Known-code/no-result/clear search works; a fresh Kazakh DOM/retest resolves an
initial immediate0-row read to21 rows and an empty query. Captured console has
no errors. Images and detailed scope: v8-local-browser-qa.json and v8-local-*.jpg.

The frozen generated additions check needs --source . for Bolt's root layout.
Seven cases pass; its child-click case fails because its fixture does not bubble
events or implement closest(). Independent C-15 and real local browser navigation
verify the actual delegated handler. Do not weaken or misreport the frozen test.
The English brand accessible name remains Kazakh despite translated visible text.
This defect and lack of a completed Bolt final report remain recorded.

All six files were uploaded; initial hosted observations show new markup with old
cached scripts/styles. Fresh hosted verification remains open. The exact email
href is verified. Browser policy blocks launching the external mail client, so
no end-to-end email-client result is claimed and no message was sent. Previous
owner/friend reviews apply toVersion6; obtain review of changed content.

## Version9 contact correction,5 December2026
The owner's actual reply confirms the new design appeared and the mail client
opened with the correct recipient. The supplied screenshot still shows mixed
old stylesheet/dictionary assets. Bolt Version9 therefore adds version queries
to the local stylesheet/scripts, two bordered contact cells and a short subtitle:
KK Байланысу жолдары / RU Варианты связи / EN Ways to get in touch.
The English brand accessible name now follows the translated visible child;
the hardcoded Kazakh aria-label is removed and the monogram remains decorative.

All six actual export files are selected verbatim in src/. Independent checks
pass43 pure,37 static,18 controller,21 resolver/contrast and159 bindings. Real
local browser checks at1280px and375px in all3 languages confirm separate bordered
cells (desktop side by side; phone stacked), exact subtitle/recipient,3 artifacts,
3 plan rows and no document overflow. No console errors were captured. No new
website code was authored outside Bolt. Exact evidence is in exchange-09.md,
contact-cards-local-qa.json and the associated actual screenshots/logs.

Publication is pending: fresh hosting SSO opens the InfinityFree login page.
The last public upload isVersion8, with mixed cached assets still observed.
The owner must sign in before Version9 upload and fresh hosted verification.
The nine real Bolt exchanges now include six completed and three interrupted
replies. Earlier interruption records remain unchanged. Final owner review of
all changed translations, final package/tag/fullSHA and allowed GitHub push
remain open. Previous owner/friend review coveredVersion6; only the email
recipient/new-design observations were newly confirmed on5 December.
