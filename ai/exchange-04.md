---
id: 4
date: 2026-12-02
tool: Bolt.new
model: not exposed (UI mode Standard)
stage: review
---
## Prompt summary
I requested a read-only review based on the actual first export and reproduced browser failure.

## Exact prompt

READ-ONLY code review for TSIS 01. Inspect the actual current website files and requirements from this project; do not edit, install, publish or connect anything. This is the review stage, not a repair request.

Independent real-browser evidence from the unmodified first export: initial html lang=kk, empty subject status,21 rows; after clicking lang-en, html lang=en and subject names become English, but h1/about/navigation/title remain Kazakh and status is still blank. Console reports TypeError: Cannot read properties of undefined (reading 'other') at app-core.js pickCountTemplate, app.js renderSubjects/applyLang. The43 pure checks really pass, but do not cover this integration failure. Preserve this distinction.

Review translation lookup/render wiring and metadata; preference/error handling; navigation/focus/375px layout; public-content accuracy/privacy; static hosting/preview startup; safe DOM usage and maintainability. Investigate at least5 candidate findings with IDs, exact file/line locations, concrete evidence/trigger, classification (confirmed, plausible/unverified or unsupported), impact and smallest justified correction. Do not invent defects, call every stylistic choice a bug or claim browser tests you did not run. A literal-search implementation must not be called regex injection without evidence. The University System content must remain a team project with only verified README facts.

Also assess two earlier AI statements: the plan suggested grades/GPA could be supplied later, whereas the course excludes their publication; and it said a static client-side architecture guarantees InfinityFree deployment works, which still needs actual hosted HTTPS/assets/function checks. Explain an evidence-based correction or rejection rather than treating AI advice as authority.

Return the review itself and prioritized proposed fixes; apply NONE. Keep final response under900words, with enough source detail to verify important findings.

## Complete response

I'll inspect the current files to verify the reported failure and review the wiring.

Root cause reproduced without a browser: the lookup helper works, but `app.js` calls it with the wrong root object. Here is the review.

# TSIS 01 Code Review (read-only)

## Confirmed findings

**F1 — Translation lookup ignores the language (root cause). CONFIRMED.**
`app.js` lines 13–19: `t(path, lang)` calls `core.lookupPath(content.ui, path)`, but the UI object is nested per language (`content.ui.kk.title`, not `content.ui.title`). The `lang` parameter is never used. Reproduced in Node: `lookupPath(content.ui, 'subjects.count')` → `undefined`; with the correct root (`content.ui.en`) it returns the template. Every `data-i18n` element therefore gets `undefined` and is skipped — exactly matching the browser evidence (h1, about, nav, title stay Kazakh), while subject names switch because `renderSubjects` reads `subject.name[lang]` directly (line 54).
*Smallest fix:* `core.lookupPath(content.ui[lang], path)`.

**F2 — Status line crash cascade. CONFIRMED.**
With F1, `t('subjects.count', lang)` is `undefined`, so `pickCountTemplate` (`app-core.js` lines 54–56) throws "reading 'other'" at `app.js` lines 63–64 (and 72–73). Because the list rows are appended first (lines 43–59), you see 21 rows with a blank status. The throw also aborts `applyLang` before line 139, so the language preference is never saved. The 43 pure checks pass because they call the helpers with the correct root directly — a genuine test blind spot, not a false pass of this wiring.

**F3 — Title/description never update. CONFIRMED (consequence of F1).**
`app.js` lines 26–34: `t('title', lang)` / `t('description', lang)` return `undefined`, so the `typeof` guards skip them. Matches the reported "title remains Kazakh". Fixed by F1; no separate edit needed.

**F4 — Menu aria-label can become the literal string "undefined". CONFIRMED by code path, browser-unverified.**
`app.js` lines 173 and 180 call `menuToggle.setAttribute('aria-label', t('menu.open'|'menu.close', …))` with **no** `typeof` guard, unlike every other i18n site. With F1, `t(...)` is `undefined`, which stringifies to `"undefined"` in the accessibility label. Smallest fix: reuse the same `typeof value === 'string'` guard used elsewhere.

**F5 — Injected external meta tags in deployable file. CONFIRMED.**
`index.html` lines 10–12: `og:image` / `twitter:image` pointing to `https://bolt.new/static/og_default.png`. This is the one real failure from the testing-stage static check. It violates the no-external-calls constraint and leaks a Bolt preview asset into a course deliverable. Smallest fix: delete lines 10–12.

## Plausible / unverified

**F6 — 375px layout, focus order, menu keyboard behavior.** `styles.css` uses fluid clamp() sizing, `overflow-wrap: anywhere` on subject names, and visible `:focus-visible` states; Escape/link-close logic exists (`app.js` 168–190). Structurally sound, but no real-browser or screen-reader evidence exists — classification: plausible, unverified. Not claimable as passed.

**F7 — localStorage under strict browsers (Safari lock-down mode).** `readStoredLang`/`writeStoredLang` (`app-core.js` 19–34) are try/catch-guarded, so failure degrades gracefully. Unverified in an actual restricted browser.

**Rejected as defects:** the literal search is genuinely plain-text — `filterSubjects` (`app-core.js` 38–48) uses `indexOf` only; calling queries "regex injection" would be wrong. `textContent` is used everywhere; no `innerHTML`. University System content (`content.js` 267–275) is a team project with only README-verified facts and the exact URL — accurate. Privacy text (line 208) correctly describes localStorage-only preference and makes no host cookie claims.

## AI-statement corrections

1. The earlier plan's "missing facts (grades/GPA) stay out unless the owner supplies them" is **overruled by the course rules**: the content policy sets `publishGrades: false`, so they must never be published even if supplied. Supply would not change the rule.
2. "Static client-side architecture guarantees InfinityFree deployment works" was an overclaim. What actually passed: local Node checks and static file review. Unverified: hosted HTTPS, MIME behavior for `.js`/`.svg`, all assets resolving at the deployed path, runtime behavior on the host. Deployment must be confirmed by testing the live URL, not asserted.

## Prioritized proposed fixes (none applied)

1. F1 — one-line language-aware lookup root (`app.js:14–16`); resolves F2, F3, and most of F4's trigger.
2. F5 — remove the three injected meta lines (`index.html:10–12`).
3. F4 — add the `typeof` guard before the two menu `aria-label` writes (`app.js:173, 180`).
4. Add an integration check exercising `app.js`'s `t()` path (with a DOM stub) so the test suite can no longer pass while wiring is broken.

Summary: one root-cause wiring bug (lookup root missing the language) explains the whole browser evidence pattern; one real external-asset leak; the rest are guards and unverified browser claims that must stay unclaimed.

## Output used
I used the recorded review to identify translation wiring, metadata/menu consequences, external social-image cleanup and the need for controller integration tests.

## Problems found
The one-line lookup-root suggestion is incomplete for localized profile paths. Its storage assessment misses a throwing window.localStorage getter outside the helper catch. Recorded regression C-07 reproduces that boundary.

## Changes made
Website source was not edited during the review. The decision table distinguishes accepted, corrected and rejected suggestions using the actual source and test evidence.

## Verification sources
I refer to the frozen first-source record, actual browser-failure JSON/screenshot, controller-v1-results.json and the complete Bolt response. Automated verification remains distinct from my personal content review.
