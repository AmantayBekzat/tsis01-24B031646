/* Node-based check runner. Run with: node checks/run-checks.mjs */
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);

function loadClassicScript(path, globalKey) {
  global.window = {};
  require(path);
  const value = global.window[globalKey];
  delete global.window;
  if (!value) {
    throw new Error(`${path} did not define window.${globalKey}`);
  }
  return value;
}

const content = loadClassicScript('../src/content.js', 'PORTFOLIO_CONTENT');
const core = loadClassicScript('../src/app-core.js', 'PORTFOLIO_CORE');

let passed = 0;
let failed = 0;

function check(name, condition, detail) {
  if (condition) {
    passed += 1;
    console.log(`ok   - ${name}`);
  } else {
    failed += 1;
    console.error(`FAIL - ${name}${detail ? `: ${detail}` : ''}`);
  }
}

const langs = content.langs;
const subjects = content.profile.subjects;

// 1. Translation-key coverage: every lang has the same UI keys and profile text
function uiKeys(obj, prefix = '') {
  return Object.entries(obj).flatMap(([k, v]) =>
    v && typeof v === 'object' ? uiKeys(v, `${prefix}${k}.`) : [`${prefix}${k}`]
  );
}
const baseKeys = uiKeys(content.ui.kk).sort();
for (const lang of ['ru', 'en']) {
  const keys = uiKeys(content.ui[lang]).sort();
  check(
    `UI key coverage (${lang})`,
    JSON.stringify(keys) === JSON.stringify(baseKeys),
    `kk has ${baseKeys.length} keys, ${lang} has ${keys.length}`
  );
}
for (const lang of ['kk', 'ru', 'en']) {
  check(`UI values are non-empty strings (${lang})`,
    uiKeys(content.ui[lang]).every((k) => typeof core.lookupPath(content.ui[lang], k) === 'string' && core.lookupPath(content.ui[lang], k).length > 0));
  check(`profile name present (${lang})`, typeof content.profile.name[lang] === 'string' && content.profile.name[lang].length > 0);
  check(`profile about present (${lang})`, typeof content.profile.about[lang] === 'string' && content.profile.about[lang].length > 0);
  check(`school name present (${lang})`, typeof content.profile.education.school[lang] === 'string');
  check(`project context present (${lang})`, typeof content.profile.project.context[lang] === 'string');
  check(`future plans present (${lang})`, typeof content.profile.future[lang] === 'string');
  check(`interests non-empty (${lang})`, Array.isArray(content.profile.interests[lang]) && content.profile.interests[lang].length > 0);
}

// 2. Subject data integrity
check('21 unique subject codes',
  subjects.length === 21 && new Set(subjects.map((s) => s.code)).size === 21);
for (const lang of langs) {
  check(`all subjects have a ${lang} name`,
    subjects.every((s) => typeof s.name[lang] === 'string' && s.name[lang].length > 0));
}

// 3. Known subject search finds the right rows
const calc = core.filterSubjects(subjects, 'en', 'MAT1245');
check('search by code MAT1245 finds Calculus I',
  calc.length === 1 && calc[0].code === 'MAT1245');
const db = core.filterSubjects(subjects, 'ru', 'Базы данных');
check('search by ru name "Базы данных" finds CSCI2104',
  db.length === 1 && db[0].code === 'CSCI2104');
const oop = core.filterSubjects(subjects, 'kk', 'объектіге бағытталған');
check('kk search is case-insensitive',
  oop.length === 1 && oop[0].code === 'CSCI2106');
const partial = core.filterSubjects(subjects, 'en', 'programming');
check('en partial name "programming" matches several rows', partial.length > 1);

// 4. Empty and no-result queries
check('empty query returns all 21 subjects',
  core.filterSubjects(subjects, 'en', '').length === 21);
check('whitespace query returns all 21 subjects',
  core.filterSubjects(subjects, 'en', '   ').length === 21);
check('no-match query returns empty list',
  core.filterSubjects(subjects, 'en', 'zzzz-no-such-course').length === 0);

// 5. Injection-like literal queries are treated as plain text
check('regex metacharacters match nothing',
  core.filterSubjects(subjects, 'en', '.*').length === 0);
check('regex metacharacters match nothing (2)',
  core.filterSubjects(subjects, 'en', 'CSCI.*').length === 0);
check('HTML/script query matches nothing',
  core.filterSubjects(subjects, 'en', '<script>').length === 0);

// 6. Invalid-language fallback
check('invalid stored language falls back to default',
  core.resolveLang(langs, content.defaultLang, 'de') === content.defaultLang);
check('null stored language falls back to default',
  core.resolveLang(langs, content.defaultLang, null) === content.defaultLang);
check('object-like injected storage value falls back to default',
  core.resolveLang(langs, content.defaultLang, '{"lang":"de"}') === content.defaultLang);
check('valid stored language is honoured',
  core.resolveLang(langs, content.defaultLang, 'ru') === 'ru');

// 7. Count templates
check('count template formats singular',
  core.formatCount(core.pickCountTemplate(core.lookupPath(content.ui.en, 'subjects.count'), 1), 1) === '1 subject found');
check('count template formats plural',
  core.formatCount(core.pickCountTemplate(core.lookupPath(content.ui.en, 'subjects.count'), 5), 5) === '5 subjects found');

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
