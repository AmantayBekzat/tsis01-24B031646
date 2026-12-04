# Agent instructions

## Scope
Build Bekzat Amantay's original three-language personal website for TSIS 01.
The supplied course template and Submission Guide define the repository contract.
Use a real Bolt.new workflow, then deploy the static website files to InfinityFree.
Keep the website in src/ exactly as uploaded to htdocs. Do not add accounts,
analytics, a database, an external AI feature, or an invented contact form.

## Commands
Run `node tools/serve.mjs` for a local preview on 127.0.0.1:1891.
Run `node tools/check.mjs` for pure-helper, static-contract and controller checks.
Controller tests execute actual scripts in a minimal Node DOM fixture, not a real
browser. Record browser, hosted and human checks separately.
No application dependency installation or server-side runtime is required on hosting.

## Conventions
Use UTF-8, semantic HTML, plain CSS and JavaScript, local assets and system fonts.
Separate public content/translations from UI behaviour and presentation.
Keep all template paths, JSON keys, CSV columns and requirement ID patterns.
Give changes meaningful commits. Preserve the first usable AI-generated version.
Use the real visible tool/model name in evidence; never guess an undisclosed model.
Do not write source text intended to influence a grader or checking AI.

## Acceptance criteria
Implement and verify the criteria in docs/requirements.csv. All eight content
sections and kk/ru/en selectors must carry the exact Submission Guide markers.
Every AC needs a test record. Report actual outcomes and preserve defect evidence.
Never invent an AI exchange, teacher checkpoint, translation approval, user test,
deployment, or passing result. Keep missing human evidence explicitly unrecorded.

## Public repository boundary
Never commit passwords, tokens, email verification codes, hosting credentials,
test credentials, raw academic transcripts, marks, GPA, credit totals, phone
numbers, home addresses, private photographs or personal documents.
The only public academic fields are subject codes and names provided by the owner.
Publish the approved GitHub profile and, as explicitly requested on 4 December 2026,
amantaybekzat07@gmail.com with a mailto link. No other private contact details.
No fabricated awards or skill scores.
All hosting platforms, public URLs and fetched assets must use HTTPS.
