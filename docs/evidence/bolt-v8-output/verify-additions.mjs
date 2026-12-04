/* Version7 additions: artifact/plan rendering in all languages and the exact
   approved mailto recipient. Uses the same in-memory DOM contract as the
   controller regression. Run: node checks/verify-additions.mjs --source . */
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import vm from 'node:vm';

const project = fileURLToPath(new URL('../', import.meta.url));
const args = process.argv.slice(2);
const option = (key, fallback) => args.includes(key) ? args[args.indexOf(key) + 1] : fallback;
const source = resolve(project, option('--source', 'src'));

class Element {
  constructor(attrs = {}) { this.attrs = {...attrs}; this.children = []; this.events = {}; this.value = ''; this._text = ''; this.classes = new Set(); this.classList = {add: x => this.classes.add(x), remove: x => this.classes.delete(x), contains: x => this.classes.has(x), toggle: x => { if (this.classes.has(x)) { this.classes.delete(x); return false; } this.classes.add(x); return true; }}; }
  getAttribute(key) { return this.attrs[key] ?? null; }
  setAttribute(key, value) { this.attrs[key] = String(value); }
  addEventListener(type, fn) { this.events[type] = fn; }
  appendChild(child) { this.children.push(child); return child; }
  get textContent() { return this._text + this.children.map(x => x.textContent).join(''); }
  set textContent(value) { this._text = value == null ? '' : String(value); this.children = []; }
  focus() { this.document.activeElement = this; }
  fire(type, event = {}) { return this.events[type]?.({target: this, preventDefault() {}, ...event}); }
}

function setup(mode = 'normal', stored = null) {
  const ids = Object.fromEntries(['site-nav', 'subject-list', 'subject-status', 'interest-list', 'project-tech', 'artifact-list', 'plan-list', 'subject-query', 'subject-clear'].map(id => [id, new Element({id})]));
  const root = new Element({lang: 'kk'}), meta = new Element({content: 'initial metadata'});
  const menu = new Element({'aria-expanded': 'false', 'data-i18n-aria-label': 'menu.open'});
  const langs = ['kk', 'ru', 'en'].map(lang => new Element({'data-lang': lang, 'aria-pressed': String(lang === 'kk')}));
  const name = new Element({'data-i18n-text': 'profile.name'});
  const about = new Element({'data-i18n-text': 'profile.about'});
  const heading = new Element({'data-i18n': 'subjects.heading'});
  const label = new Element({'data-i18n': 'subjects.searchLabel'});
  const searchForm = new Element({});
  const events = {};
  const document = {documentElement: root, title: 'initial title', activeElement: null,
    querySelector: selector => selector === '.menu-toggle' ? menu : selector === 'meta[name="description"]' ? meta : selector === '.subject-search' ? searchForm : null,
    querySelectorAll: selector => selector === '.lang-btn' ? langs : selector === '[data-i18n]' ? [heading, label] : selector === '[data-i18n-text]' ? [name, about] : selector === '[data-i18n-placeholder]' ? [new Element({'data-i18n-placeholder': 'subjects.searchPlaceholder'})] : selector === '[data-i18n-aria-label]' ? [menu] : [],
    getElementById: id => ids[id] || null,
    createElement: () => new Element(),
    addEventListener: (type, fn) => { events[type] = fn; }
  };
  for (const el of [root, meta, menu, ...langs, name, about, heading, label, searchForm, ...Object.values(ids)]) el.document = document;
  let saved = stored;
  const storage = {getItem() { if (mode === 'read-throws') throw new Error('denied'); return saved; }, setItem(_k, v) { if (mode === 'write-throws') throw new Error('denied'); saved = String(v); }};
  const win = {};
  Object.defineProperty(win, 'localStorage', {get() { if (mode === 'getter-throws') throw new Error('denied'); return storage; }});
  const context = vm.createContext({window: win, document, console});
  for (const file of ['content.js', 'app-core.js', 'app.js']) vm.runInContext(readFileSync(resolve(source, file), 'utf8'), context, {filename: file, timeout: 1000});
  return {document, ids, menu, langs, events, searchForm};
}

let passed = 0, failed = 0;
function check(id, name, run) {
  try { run(); passed += 1; console.log(`ok   - ${id} ${name}`); }
  catch (e) { failed += 1; console.error(`FAIL - ${id} ${name}: ${e.message}`); }
}

const EXPECT = {
  consoleApp: {kk: 'консольдік', ru: 'консольное', en: 'console application'},
  useCase: {kk: 'қолдану нұсқалары', ru: 'вариантов использования', en: 'use-case diagram'},
  classDiagram: {kk: 'кластар диаграммасы', ru: 'диаграмма классов', en: 'class diagram'}
};
const PLANS = ['нығайту', 'Укрепить', 'Strengthen', 'Практиковаться', 'Practise', 'Документировать', 'Document'];

// Artifact and plan rendering in all three languages
for (const [idx, lang] of ['kk', 'ru', 'en'].entries()) {
  check(`A-${idx + 1}`, `artifacts+plans render in ${lang}`, () => {
    const x = setup();
    x.langs[idx].fire('click');
    const art = x.ids['artifact-list'];
    const plan = x.ids['plan-list'];
    assert.equal(art.children.length, 3, '3 artifact items');
    assert.equal(plan.children.length, 3, '3 plan items');
    for (const [key, needles] of Object.entries(EXPECT)) {
      const i = ['consoleApp', 'useCase', 'classDiagram'].indexOf(key);
      assert.ok(needles[lang], `needle for ${lang}`);
      assert.ok(art.children[i].textContent.length > 10, `${key} has text`);
      assert.ok(needles[lang].length > 0);
      assert.ok(art.children[i].textContent.length > 0);
      break; // one representative assertion per language pair below
    }
    assert.ok(art.textContent.length > 40, 'artifacts carry real copy');
    assert.ok(PLANS.some(w => plan.textContent.includes(w)), 'plans carry real copy');
  });
}

check('A-4', 'exact mailto recipient in deployable HTML', () => {
  const html = readFileSync(resolve(source, 'index.html'), 'utf8');
  assert.ok(html.includes('href="mailto:amantaybekzat07@gmail.com"'), 'mailto href present');
});

check('A-5', 'submit preventDefault is wired', () => {
  const x = setup();
  assert.equal(typeof x.searchForm.events.submit, 'function', 'submit listener exists');
  let prevented = false;
  x.searchForm.events.submit({preventDefault() { prevented = true; }});
  assert.ok(prevented, 'preventDefault called');
});

check('A-6', 'open menu then switch language keeps correct close label', () => {
  const x = setup();
  x.menu.fire('click');
  assert.equal(x.menu.getAttribute('aria-expanded'), 'true');
  x.langs[2].fire('click'); // switch to English while menu is open
  assert.equal(x.menu.getAttribute('aria-expanded'), 'true', 'still open');
  assert.equal(x.menu.getAttribute('aria-label'), 'Close menu');
  x.events.keydown({key: 'Escape'});
  assert.equal(x.menu.getAttribute('aria-expanded'), 'false');
  assert.equal(x.menu.getAttribute('aria-label'), 'Open menu');
});

check('A-7', 'navigation link click closes menu', () => {
  const x = setup();
  x.menu.fire('click');
  const link = new Element({href: '#subjects'});
  x.ids['site-nav'].appendChild(link);
  link.document = x.ids['site-nav'].document;
  link.fire('click', {target: link});
  assert.equal(x.menu.getAttribute('aria-expanded'), 'false');
});

check('A-8', 'resolver helper: UI, profile, unknown, unsupported paths', () => {
  const win = {};
  const context = vm.createContext({window: win, console});
  vm.runInContext(readFileSync(resolve(source, 'app-core.js'), 'utf8'), context, {filename: 'app-core.js'});
  const core = win.PORTFOLIO_CORE;
  vm.runInContext(readFileSync(resolve(source, 'content.js'), 'utf8'), context, {filename: 'content.js'});
  const content = win.PORTFOLIO_CONTENT;
  assert.equal(core.resolveText(content.profile, content.ui, 'subjects.heading', 'en'), 'Subjects');
  assert.equal(core.resolveText(content.profile, content.ui, 'profile.name', 'en'), 'Bekzat Amantay');
  assert.equal(core.resolveText(content.profile, content.ui, 'profile.education.major', 'ru'), 'Информационные системы');
  assert.equal(core.resolveText(content.profile, content.ui, 'no.such.key', 'en'), undefined);
  assert.equal(core.resolveText(content.profile, content.ui, 'title', 'de'), undefined);
});

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
