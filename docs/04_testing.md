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
No external-person test has occurred or been reported yet. Save actual date,
anonymous tester label, task steps, observations, defects and corrections later.
Owner translation review is also not yet recorded. Never impersonate either review.

## Defects and corrections
No first implementation exists yet. Preserve real failures and focused fixes when
observed. Link each relevant correction to a file/commit and a repeated test.

## HTTPS, input validation, secrets, authentication, failure handling, backup
Public URLs/assets must use HTTPS. No authentication or sensitive-content area is
planned. Search and language preferences are untrusted input. Inspect safe DOM
rendering, length limits, invalid-language/storage recovery and missing-result UI.
A public Git repository and a tagged final release back up the submitted source.
