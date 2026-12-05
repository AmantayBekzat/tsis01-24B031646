# Testing, security and quality

## Method and traceability
My test plan uses stable Given/When/Then criteria defined before implementation.
I distinguish my personal checks and my friend's feedback from command execution
and browser checks performed through AI-assisted automation.
All16 AC appear in docs/tests.csv. Records use the required PASS/FAIL values and
preserve actual dates, scope, evidence and corrections. Historical FAIL rows stay
visible when a later retest passes; unperformed checks are not fabricated.

## Automated results on actualVersion9 source
`node tools/check.mjs` independently executes43 pure-helper assertions,37 static
contract checks,18 controller cases,21 resolver/calculated-contrast assertions and
159 binding assertions. All pass. The original 12 controller cases remain intact.
C-13 through C-18 add menu/form, new-list/language and exact-mailto regressions.
The controller executes actual scripts against a minimal DOM contract. It does
not establish browser rendering, human translation approval or accessibility in a
screen reader. Binding checks verify real HTML paths in all dictionaries.

Bolt's completed final patch log separately records43/37/12 passes. Its earlier
frozen additions suite has7 passes and one fixture failure: a child click does not
bubble in that stub and closest() is absent, whereas the actual controller uses
parent delegation. Independent C-15 and real browser link clicks verify that
behavior. The frozen test is preserved unchanged and is not reported as all green.
Evidence: contact-cards-bolt-output.txt, contact-cards-independent-output.txt,
contact-cards-local-qa.json and design-contact-independent-output.txt.

## Real current hosted browser tests
Public root https://bekzat-amantay.freedev.app/ was checked after the six-file
upload on 5 December in KK/RU/EN at 1280px/375px. Each version has the correct
profile/title/description,21 subjects,3 artifact/3 plan items and a neutral contact
subtitle. Bordered email/GitHub cells occupy separate desktop columns and stacked
mobile rows. There is no document overflow. Subject code search, localized
no-result feedback, clear reset, mobile menu language synchronization/link-close
and preference persistence work. Actual versioned stylesheet/scripts load over
HTTPS and there are no captured JavaScript errors.

Evidence: v9-hosted-browser-qa.json and genuine current desktop/mobile screenshots.
Earlier checks followed both public GitHub destinations. The targets remain the
approved profile and team project. Exact mailto recipient is checked in source and
DOM. I personally clicked the email link and confirmed the correct recipient.
The assistant did not send a message or work around browser policy.

## Additional browser compatibility checks, 5 December
The recorded native Safari desktop checks, executed through automation, verified
trusted HTTPS loading, the Kazakh
initial page, switching to English and Russian, translated profile/navigation/
subject/contact text and window titles, subject search for 2104 returning
CSCI2104 Databases, clearing back to21 subjects, contact navigation and separate
contact cells, English preference after a real reload, and returning to Kazakh.
Eight additional PASS records T-54 through T-61 bring the traceability log to60
executed records (59 PASS and one preserved historical FAIL). Evidence:
cross-browser-final-review.json, safari-final-ax.txt and safari-final-contact.png.
Safari mobile dimensions, console and a screen reader were not checked.
Chrome visibly loaded the current Russian desktop design, contact cells and
privacy text. Native control then lost its window, so no further Chrome result
is inferred. The detailed 1280px/375px walkthrough remains the in-app browser run.

## Real human testing and translation review
3 December: I personally read all three Version 6 language versions, found the
reported functionality working and requested better design and more information.
My friend performed the other-person test and reported successful language
switching, subject search, phone visibility and GitHub access without defects.
I confirmed that this feedback came from my friend. The phone/browser model was
not supplied. Menu opening and clearing were not separately reported.

5 December: I confirmed the updated design and correct mail recipient and requested
separate contact cells with a neutral subtitle. After the final update I personally
reviewed KK/RU/EN and confirmed the data and translations. My replies remain in
the owner-contact-feedback and owner-final-review JSON files. This is my personal
review; it does not replace a friend or teacher review. Teacher checkpoints remain
not conducted.

## Actual defects and correction history
The first43 helper checks passed despite failed UI translation/count initialization;
independent controller tests reproduced12 failures. BoltVersion5 repaired UI/profile
resolution, the throwing localStorage property boundary and default external
metadata. A later real mobile test found an incorrect menu close label after a
language change;Version 6 centralized synchronization and resolved it.

RawVersion7 had empty artifact/plan lists despite data. It was held back. Version 8
completed renderers and richer design/content but retained a hardcoded English
brand accessible-name defect. Version 9 removes that label, preserves the decorative
monogram and uses the translated visible name. T-38 preserves the failure and T-39
records the local retest. My screenshot showed mixed cached CSS/scripts;
versioned local asset URLs and current hosted retests resolve that issue.

## Security, privacy, dependability and scope
Search is literal, length-bounded and rendered with textContent. Language codes
are validated and unavailable storage degrades gracefully. Static/source checks
exclude unapproved URLs, secrets and numeric academic marks. Only the exact
email I approved is permitted as public contact. No login, form submission,
API key, analytics or backend exists. Source/history are checked before release;
a public tagged repository backs up source. These bounded checks are not a
security certification. Compatibility evidence covers the in-app browser and
the scoped desktop Safari checks above, with a limited Chrome render observation.
No screen-reader result is claimed.
