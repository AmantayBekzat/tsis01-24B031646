---
id: 3
date: 2026-12-02
tool: Bolt.new
model: not exposed (UI mode Standard)
stage: testing
---
## Prompt summary
I requested actual static checks and a preview diagnosis while keeping website source unchanged.

## Exact prompt

Testing stage for the frozen first portfolio output. Do not change any website source, translations, fixtures or dependencies. Do not publish, install packages or connect services. You may save actual command outputs in testing-output.txt.

The first export was saved before this request. Bolt currently shows No preview available. Inspect actual package scripts/startup state and explain the cause; do not silently repair it in this stage. Run meaningful additional checks beyond a repeated generic pass claim: the exact eight section IDs/data-section markers; one correct lang-kk/lang-ru/lang-en selector group;21 distinct subject codes; complete kk/ru/en keys including metadata/search/menu/feedback; no external font/API calls, private identifiers, numeric academic marks or placeholder claims in deployable files; local script/style paths suitable for direct htdocs upload. Check the required project URL and identify the team-project wording from actual content.

Execute the existing Node runner if needed to obtain a complete saved baseline log, and show the actual command/outcome. Distinguish source/static checks, your command execution, and browser/human checks that have not happened. Return exact files/locations, any real failures or unsupported assumptions, and a short prioritized test plan for desktop/mobile and the deployed URL. Do not call unperformed browser/owner/other-person checks passed. Keep the final reply under500words.

## Complete response

I'll inspect the startup state first, then run the verification checks and save a baseline log.

Three flagged items need inspection before I conclude anything — checking what actually matched.

The three failures are diagnosable: two are false positives in my own checker regexes (the word "GPA" appears only inside privacy text stating GPA is not published; the marks pattern matched the letter "a" in class attributes), and one is real — `index.html` now contains two Bolt-injected meta tags pointing to `https://bolt.new/static/og_default.png`. I'll fix only the checker regexes (test tooling, not website source) and save the full baseline log.

Testing stage complete. Full saved baseline is in `testing-output.txt` at the project root.

**Preview: "No preview available" — cause**

There is no `package.json` and no Node tooling in this project. The deliverable is deliberately plain static files (`index.html`, `content.js`, `app-core.js`, `app.js`, `styles.css`, `favicon.svg`) meant for direct upload to InfinityFree htdocs. The preview relies on a Vite/npm startup, which cannot begin without a `package.json` and start script. I have not repaired this, per the stage instruction — it does not affect the actual deliverable, which runs directly from static hosting.

**Checks actually executed (real commands)**

- `node checks/run-checks.mjs` → **43 passed, 0 failed** (exit 0). Translation-key parity, 21 subjects, search behavior, injection-like queries, invalid-language fallback.
- `node checks/verify-static.mjs` (new, written this stage) → **36 passed, 1 failed** (exit 1). This checks exact section IDs/`data-section` markers, single lang group with `data-testid=lang-kk/lang-ru/lang-en`, 21 distinct subject codes, complete kk/ru/en keys including metadata/search/menu/feedback, no external fonts/APIs, no private identifiers, no numeric academic marks, local script/style paths, and the required GitHub project URL.

**Real failure found (not silenced):** `index.html` contains two injected meta tags pointing to `https://bolt.new/static/og_default.png` — an external URL outside the allowed GitHub links. This looks like preview-tool injection, not content you wrote, but I did not touch it since source edits are out of scope for this stage. It is the one open item to resolve (remove those two meta lines) before deployment. Everything else passed, including confirmation of the exact required project URL (`https://github.com/AmantayBekzat/OOP-Project`) and team-project wording ("Топтық жоба"/"Командный"/"Team") in kk/ru/en.

**Not done (no claims made):** real browser testing, mobile/desktop visual layout, owner translation review, testing by another person, or deployment verification. None of these have occurred.

**Prioritized test plan for later, non-test stages**

1. Remove the two injected `bolt.new` meta tags, then re-run `node checks/verify-static.mjs` to confirm 0 failures.
2. Desktop browser walkthrough: all 8 sections visible, language switcher updates page text/title, subject search finds/clears results.
3. 375px mobile walkthrough: language controls remain visible, no horizontal scroll, menu opens/closes via Escape and link click.
4. After upload to InfinityFree: confirm HTTPS loads, all sections reachable, GitHub links work, and search behaves identically from the live URL.

## Output used
I retained Bolt's reported baseline: 43 core checks passed; the static verifier passed 36 and failed one for default external social-image metadata. Source exports and browser automation are separate evidence.

## Problems found
Two preliminary checker flags were false positives. Bolt corrected the checker while retaining the real external-URL failure. Separate browser automation found English html lang with Kazakh UI/title and a count-template TypeError despite the 43 passing helper checks.

## Changes made
Website source stayed unchanged during this testing stage. I kept the genuine failure evidence for the separate read-only review request.

## Verification sources
I refer to Bolt's response/testing-output.txt, the frozen first export, v1-browser-failure.json and v1-english-failure.jpg. These records do not imply that I manually executed the automated checks.
