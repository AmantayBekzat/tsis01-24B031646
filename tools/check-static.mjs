/* Static verification for TSIS 01 (testing stage). Run: node checks/verify-static.mjs */
import { createRequire } from 'node:module';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const require = createRequire(import.meta.url);
const root = join(dirname(fileURLToPath(import.meta.url)), '../src');

function loadClassicScript(path, globalKey) {
  global.window = {};
  require(join(root, path));
  const value = global.window[globalKey];
  delete global.window;
  return value;
}

const content = loadClassicScript('content.js', 'PORTFOLIO_CONTENT');
const core = loadClassicScript('app-core.js', 'PORTFOLIO_CORE');

const html = readFileSync(join(root, 'index.html'), 'utf8');
const css = readFileSync(join(root, 'styles.css'), 'utf8');
const appjs = readFileSync(join(root, 'app.js'), 'utf8');
const corejs = readFileSync(join(root, 'app-core.js'), 'utf8');

let passed = 0, failed = 0;
function check(name, condition, detail) {
  if (condition) { passed += 1; console.log(`ok   - ${name}`); }
  else { failed += 1; console.error(`FAIL - ${name}${detail ? `: ${detail}` : ''}`); }
}

// 1. Exact eight section IDs / data-section markers
const sections = ['intro','education','subjects','activities','projects','plans','contact','privacy'];
for (const s of sections) {
  const idRe = new RegExp(`id="${s}"`);
  const dsRe = new RegExp(`data-section="${s}"`);
  check(`section ${s}: id + data-section present`, idRe.test(html) && dsRe.test(html));
}
const allSections = [...html.matchAll(/data-section="([a-z]+)"/g)].map(m => m[1]);
check('exactly 8 data-section markers in required order',
  JSON.stringify(allSections) === JSON.stringify(sections));

// 2. One correct lang selector group
const langGroup = html.match(/<div class="lang-group"[^>]*>([\s\S]*?)<\/div>/);
const groupOk = langGroup && ['lang-kk','lang-ru','lang-en'].every(t => langGroup[1].includes(`data-testid="${t}"`));
check('single lang-group with lang-kk/lang-ru/lang-en buttons', groupOk);
check('exactly one occurrence of each lang testid',
  ['lang-kk','lang-ru','lang-en'].every(t => html.split(`data-testid="${t}"`).length - 1 === 1));
check('menu testid present with aria-expanded/controls',
  html.includes('data-testid="menu"') && html.includes('aria-expanded') && html.includes('aria-controls'));
check('default lang kk: html lang attribute and aria-pressed',
  html.includes('<html lang="kk">') && /data-lang="kk"[^>]*aria-pressed="true"/.test(html.replace(/\s+/g,' ')));

// 3. 21 distinct subject codes
check('21 subjects, all codes distinct',
  content.profile.subjects.length === 21 &&
  new Set(content.profile.subjects.map(s => s.code)).size === 21);

// 4. Complete kk/ru/en keys incl. metadata, search, menu, feedback
function uiKeys(obj, prefix = '') {
  return Object.entries(obj).flatMap(([k, v]) =>
    v && typeof v === 'object' ? uiKeys(v, `${prefix}${k}.`) : [`${prefix}${k}`]);
}
const base = uiKeys(content.ui.kk).sort();
const mustHave = ['title','description','subjects.searchLabel','subjects.clear','subjects.noResults','subjects.count.one','subjects.count.other','menu.open','menu.close','skip','contact.githubLabel'];
for (const lang of ['kk','ru','en']) {
  const keys = uiKeys(content.ui[lang]).sort();
  check(`UI key parity ${lang} (${keys.length} keys)`, JSON.stringify(keys) === JSON.stringify(base));
  check(`${lang}: required keys present and non-empty`,
    mustHave.every(k => typeof core.lookupPath(content.ui[lang], k) === 'string' && core.lookupPath(content.ui[lang], k).length > 0));
}
check('all subjects translated in kk/ru/en',
  ['kk','ru','en'].every(l => content.profile.subjects.every(s => typeof s.name[l] === 'string' && s.name[l].length > 0)));

// 5. No external fonts/APIs, no private identifiers, no academic marks, no placeholders
const deployable = { 'index.html': html, 'styles.css': css, 'app.js': appjs, 'app-core.js': corejs, 'content.js': readFileSync(join(root,'content.js'),'utf8') };
// Allowed external URLs: the two permitted GitHub links only, plus explicit
// report of anything else so injected tags (e.g. Bolt preview meta) surface.
const ALLOWED_EXTERNAL = ['https://github.com/AmantayBekzat', 'https://github.com/AmantayBekzat/OOP-Project'];
let externalHits = [];
for (const [f, txt] of Object.entries(deployable)) {
  for (const m of txt.matchAll(/https?:\/\/[a-z0-9.-]+\.[a-z]{2,}[^"'\s<)]*/gi)) {
    const hit = m[0].replace(/[.,;]+$/, '');
    if (!ALLOWED_EXTERNAL.includes(hit)) externalHits.push(`${f}: ${hit}`);
  }
}
check('no external URLs except the two allowed GitHub links', externalHits.length === 0, externalHits.join(', '));
check('github links are exactly the two permitted ones',
  (html.match(/https:\/\/github\.com\/AmantayBekzat[^"']*/g) || []).every(u =>
    u === 'https://github.com/AmantayBekzat' || u === 'https://github.com/AmantayBekzat/OOP-Project'));
// Owner explicitly approved the exact public email on 4 December 2026; all other contacts remain excluded.
// Privacy text legitimately names the excluded categories ("no GPA is published"), so
// this checks for actual exposure: identifiers/contact channels, and GPA/credits tied to a number.
const privateRe = /(транскрипт\s+жарияланады|публикуются\s+оценки|publishes\s+grades|@gmail|@mail\.ru|whatsapp|telegram|instagram|\+7\s?\d{3})/i;
check('no private identifiers / unapproved contact channels in deployable files',
  !Object.values(deployable).some(t => privateRe.test(t.replaceAll('amantaybekzat07@gmail.com', 'APPROVED_PUBLIC_EMAIL'))));
const marksRe = /(\b\d{1,3}\s*(балл|кредит|credit)\b)|(\b\d{1,3}\s*(gpa|ажп)\b)|(\b\d\.\d{1,2}\s*(gpa|ажп)\b)|(\b[ABCF]\+?\s*[-–—]?\s*(grade|балл|оценка|белгі)\b)|(\b[gG][pP][aA]\s*[:=]\s*\d)/i;
const marksCleaned = Object.values(deployable).map(t => t
  .replace(/class="[^"]*"/g, '')
  .replace(/href="[^"]*"/g, '')
  .replace(/[a-z]+:[a-z-]+/g, ''));
check('no numeric academic marks or credit/GPA values',
  !marksCleaned.some(t => marksRe.test(t)));
const placeholderRe = /(lorem ipsum|TODO|FIXME|placeholder text|xxx)/i;
check('no placeholder claims in deployable files',
  !Object.values(deployable).some(t => placeholderRe.test(t)));

// 6. Local script/style paths suitable for direct htdocs upload
const srcs = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map(m => m[1].split('?')[0])
  .filter(u => /\.(css|js|svg)$/.test(u));
check('script/style/icon paths are relative (no leading / or remote)',
  srcs.length > 0 && srcs.every(u => !u.startsWith('/') && !u.startsWith('http')));
check('expected local assets referenced',
  ['styles.css','content.js','app-core.js','app.js','favicon.svg'].every(f => srcs.includes(f)));
check('html references no remote font or API call', !/fonts\.googleapis|fonts\.gstatic|fetch\(|XMLHttpRequest|import\s+http/i.test(html + appjs));

// 7. Required project URL and team wording from actual content
check('project URL present', content.profile.project.url === 'https://github.com/AmantayBekzat/OOP-Project');
check('project URL also linked in HTML', html.includes('https://github.com/AmantayBekzat/OOP-Project'));
for (const lang of ['kk','ru','en']) {
  const ctx = content.profile.project.context[lang].toLowerCase();
  const team = { kk: ['топтық'], ru: ['командн'], en: ['team'] }[lang];
  check(`${lang}: project described as team work`, team.some(w => ctx.includes(w)));
}
check('project context mentions Java console + UML diagrams (ru/en/en)',
  ['kk','ru','en'].every(l => /Java/i.test(content.profile.project.context[l]) && /UML/i.test(content.profile.project.context[l])));

// 8. Search sanity (spot re-check through shared helpers)
check('literal search safe with .* / <script>',
  core.filterSubjects(content.profile.subjects, 'en', '.*').length === 0 &&
  core.filterSubjects(content.profile.subjects, 'en', '<script>').length === 0);
check('MAT1245 found exactly once', core.filterSubjects(content.profile.subjects, 'en', 'MAT1245').length === 1);

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
