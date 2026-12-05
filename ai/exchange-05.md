---
id: 5
date: 2026-12-03
tool: Bolt.new
model: Not exposed in the project UI; Standard mode
stage: debugging
---
## Prompt summary
I asked Bolt to repair the verified translation/controller and storage-boundary defects and restore preview.

## Exact prompt

```text
Debugging stage, Iteration 2, after the completed read-only review. Repair the existing portfolio in this Bolt project; do not rebuild it or change its content/scope. The first output, full AI exchanges and real failing browser evidence are frozen in our public repository. No purchases, external services, publication, database, login or new application dependencies.

Apply focused, verified corrections:
1. Fix t(path,lang) in app.js for BOTH the selected UI dictionary and localized profile paths such as profile.name, profile.about, profile.education.major/school, profile.project.context and profile.future. A one-line content.ui[lang] edit alone does not resolve the profile prefix and language-valued objects. All visible copy, labels, title/description and count templates must actually follow kk/ru/en.
2. Guard access to the window.localStorage PROPERTY itself, before passing its value to readStoredLang/writeStoredLang. A property getter may throw before the existing helper catch. Null/blocked storage must still leave the page usable; do not claim an actual restricted Safari test.
3. Ensure menu aria-label is never undefined, while preserving native controls and state.
4. Remove default Bolt og:image/twitter-image metadata from deployable index.html. Keep all public source/assets local except approved HTTPS GitHub navigation links.

Independent real-browser baseline: after lang-en, html lang=en and subject rows are English, but profile/nav/title stay Kazakh and count is blank. Console TypeError at pickCountTemplate explains the crash. The43 pure helper checks pass despite this. The controller regression below was run against unmodified source and records0 passed/12 failed, including the separate throwing-storage-property failure. Preserve its assertions. Save it as tools/check-controller.mjs and run it from this Bolt root with --source . (the public GitHub repo stores website files in src/, but this Bolt project has them at root). It is an in-memory DOM contract test, NOT a browser or a human check.

Restore a real Bolt preview without adding framework dependencies: add a minimal package.json with a dev script and a small Node-built-in static preview server on the usual Bolt port5173, binding0.0.0.0. Serve only the public static files, use correct MIME types, and prevent path traversal. Start the dev script. This server/package are development tools and must not be needed in InfinityFree htdocs. Keep the deployed site as static HTML/CSS/JS.

Run the original43 checks and existing static verifier without weakening them, plus the supplied controller regression. Save the actual commands/output to debugging-output.txt. If a test expectation is legitimately wrong, explain the precise mismatch and do not silently change it. Do not assert browser, owner translation, another-person or teacher tests. Return changed files, actual results and remaining limits under500words.

EXACT INDEPENDENT CONTROLLER REGRESSION SOURCE:
// Controller integration regressions using a small in-memory DOM contract.
// Executes the actual content/core/controller scripts. This is not a browser,
// a layout test, a translation approval, or a substitute for the CUA UI checks.
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import vm from 'node:vm';

const project=fileURLToPath(new URL('../',import.meta.url));
const args=process.argv.slice(2);
const option=(key,fallback)=>args.includes(key)?args[args.indexOf(key)+1]:fallback;
const source=resolve(project,option('--source','src'));
const output=option('--output',null);

class Element {
 constructor(attrs={}){this.attrs={...attrs};this.children=[];this.events={};this.value='';this._text='';this.classes=new Set();this.classList={add:x=>this.classes.add(x),remove:x=>this.classes.delete(x),contains:x=>this.classes.has(x),toggle:x=>{if(this.classes.has(x)){this.classes.delete(x);return false;}this.classes.add(x);return true;}};}
 getAttribute(key){return this.attrs[key]??null;}
 setAttribute(key,value){this.attrs[key]=String(value);}
 addEventListener(type,fn){this.events[type]=fn;}
 appendChild(child){this.children.push(child);return child;}
 get textContent(){return this._text+this.children.map(x=>x.textContent).join('');}
 set textContent(value){this._text=value==null?'':String(value);this.children=[];}
 focus(){this.document.activeElement=this;}
 fire(type,event={}){return this.events[type]?.({target:this,preventDefault(){},...event});}
}

function setup(mode='normal',stored=null){
 const ids=Object.fromEntries(['site-nav','subject-list','subject-status','interest-list','project-tech','subject-query','subject-clear'].map(id=>[id,new Element({id})]));
 const root=new Element({lang:'kk'}),meta=new Element({content:'initial metadata'});
 const menu=new Element({'aria-expanded':'false','data-i18n-aria-label':'menu.open'});
 const langs=['kk','ru','en'].map(lang=>new Element({'data-lang':lang,'aria-pressed':String(lang==='kk')}));
 const name=new Element({'data-i18n-text':'profile.name'});
 const about=new Element({'data-i18n-text':'profile.about'});
 const heading=new Element({'data-i18n':'subjects.heading'});
 const label=new Element({'data-i18n':'subjects.searchLabel'});
 const events={};
 const document={documentElement:root,title:'initial title',activeElement:null,
  querySelector:selector=>selector==='.menu-toggle'?menu:selector==='meta[name="description"]'?meta:null,
  querySelectorAll:selector=>selector==='.lang-btn'?langs:selector==='[data-i18n]'?[heading,label]:selector==='[data-i18n-text]'?[name,about]:selector==='[data-i18n-placeholder]'?[new Element({'data-i18n-placeholder':'subjects.searchPlaceholder'})]:selector==='[data-i18n-aria-label]'?[menu]:[],
  getElementById:id=>ids[id]||null,
  createElement:()=>new Element(),
  addEventListener:(type,fn)=>{events[type]=fn;}
 };
 for(const el of [root,meta,menu,...langs,name,about,heading,label,...Object.values(ids)])el.document=document;
 let saved=stored;
 const storage={getItem(){if(mode==='read-throws')throw new Error('storage getItem denied');return saved;},setItem(_key,value){if(mode==='write-throws')throw new Error('storage setItem denied');saved=String(value);}};
 const window={};
 Object.defineProperty(window,'localStorage',{get(){if(mode==='getter-throws')throw new Error('storage property denied');return storage;}});
 const context=vm.createContext({window,document,console});
 for(const file of ['content.js','app-core.js','app.js'])vm.runInContext(readFileSync(resolve(source,file),'utf8'),context,{filename:file,timeout:1000});
 return {document,ids,menu,langs,name,about,heading,label,meta,window,events,saved:()=>saved};
}

const cases=[];
function check(id,name,run){try{run();cases.push({id,name,pass:true});console.log('PASS '+id+' '+name);}catch(error){cases.push({id,name,pass:false,error:String(error),stack:error.stack});console.log('FAIL '+id+' '+name+': '+error.message);}}
check('C-01','Actual controller boots in default Kazakh',()=>{const x=setup();assert.equal(x.document.documentElement.getAttribute('lang'),'kk');assert.equal(x.ids['subject-list'].children.length,21);assert.match(x.ids['subject-status'].textContent,/21/);});
check('C-02','Default metadata and profile are rendered',()=>{const x=setup();assert.equal(x.name.textContent,'Бекзат Амантай');assert.match(x.about.textContent,/машиналық/);assert.match(x.document.title,/Бекзат/);assert.notEqual(x.meta.getAttribute('content'),'initial metadata');});
check('C-03','English button updates complete controller outputs',()=>{const x=setup();x.langs[2].fire('click');assert.equal(x.document.documentElement.getAttribute('lang'),'en');assert.equal(x.name.textContent,'Bekzat Amantay');assert.equal(x.heading.textContent,'Subjects');assert.match(x.about.textContent,/machine learning/);assert.match(x.document.title,/Bekzat/);assert.equal(x.ids['subject-status'].textContent,'21 subjects found');});
check('C-04','Russian button updates labels and profile',()=>{const x=setup();x.langs[1].fire('click');assert.equal(x.document.documentElement.getAttribute('lang'),'ru');assert.equal(x.heading.textContent,'Предметы');assert.match(x.about.textContent,/машинное обучение/);assert.match(x.ids['subject-status'].textContent,/21/);});
check('C-05','Saved valid language is applied to real controller',()=>{const x=setup('normal','en');assert.equal(x.name.textContent,'Bekzat Amantay');assert.equal(x.document.documentElement.getAttribute('lang'),'en');});
check('C-06','Unsupported saved language uses valid fallback',()=>{const x=setup('normal','xx');assert.equal(x.document.documentElement.getAttribute('lang'),'kk');assert.equal(x.ids['subject-list'].children.length,21);});
check('C-07','Throwing localStorage getter cannot break startup',()=>{const x=setup('getter-throws');assert.equal(x.document.documentElement.getAttribute('lang'),'kk');assert.equal(x.ids['subject-list'].children.length,21);});
check('C-08','Denied getItem still gives usable default content',()=>{const x=setup('read-throws');assert.equal(x.name.textContent,'Бекзат Амантай');assert.equal(x.ids['subject-list'].children.length,21);});
check('C-09','Denied setItem does not break language switching',()=>{const x=setup('write-throws');x.langs[2].fire('click');assert.equal(x.name.textContent,'Bekzat Amantay');assert.equal(x.heading.textContent,'Subjects');});
check('C-10','Input event reaches search and localized count',()=>{const x=setup();x.langs[2].fire('click');x.ids['subject-query'].value='CSCI2104';x.ids['subject-query'].fire('input');assert.equal(x.ids['subject-list'].children.length,1);assert.match(x.ids['subject-list'].textContent,/Databases/);assert.equal(x.ids['subject-status'].textContent,'1 subject found');});
check('C-11','Literal no-result query and clear control work',()=>{const x=setup();x.langs[2].fire('click');x.ids['subject-query'].value='<script>';x.ids['subject-query'].fire('input');assert.equal(x.ids['subject-list'].children.length,0);assert.match(x.ids['subject-status'].textContent,/No|nothing/i);x.ids['subject-clear'].fire('click');assert.equal(x.ids['subject-query'].value,'');assert.equal(x.ids['subject-list'].children.length,21);assert.equal(x.document.activeElement,x.ids['subject-query']);});
check('C-12','Menu state changes and Escape closes it',()=>{const x=setup();x.menu.fire('click');assert.equal(x.menu.getAttribute('aria-expanded'),'true');x.events.keydown({key:'Escape'});assert.equal(x.menu.getAttribute('aria-expanded'),'false');assert.equal(x.ids['site-nav'].classList.contains('is-open'),false);assert.notEqual(x.menu.getAttribute('aria-label'),'undefined');});
const result={ranAt:new Date().toISOString(),node:process.version,method:'Actual scripts executed with an in-memory DOM contract; not browser/layout/human testing',source,cases,passed:cases.filter(x=>x.pass).length,failed:cases.filter(x=>!x.pass).length};
if(output)writeFileSync(resolve(project,output),JSON.stringify(result,null,2)+'\n');
console.log(`${result.passed} passed, ${result.failed} failed`);
process.exitCode=result.failed?1:0;

```

## Complete response

Starting Iteration 2 repairs: the translation-lookup root cause, storage-property guard, menu label guard, meta-tag removal, plus the controller regression and preview server.

Repairs applied and verified. Full command output is saved in `debugging-output.txt`.

**Changed files**

- `app.js` — `t(path, lang)` now resolves UI keys inside `content.ui[lang]` and `profile.*` paths against language-keyed profile objects (covering name, about, major/school, project context, future). All visible copy, title/description, and count templates now follow the selected language. Storage access is wrapped in `safeStorage()` so a throwing `window.localStorage` property getter cannot break startup; menu/search aria-labels use the same `typeof string` guard as other text, never `"undefined"`.
- `index.html` — removed the injected Bolt `og:image` / `twitter:image` meta tags; no external assets remain beyond the two permitted GitHub links.
- `tools/check-controller.mjs` — the supplied 12-case controller regression, preserved verbatim, run with `--source .` since this project keeps website files at root (the GitHub repo uses `src/`).
- `package.json` + `tools/bin/serve.cjs` — zero-dependency dev script and a Node built-in static server on port 5173 (0.0.0.0), correct MIME types, path-traversal protection. Development tooling only; not needed in htdocs.

**Actual results**

- `node checks/run-checks.mjs` — 43 passed, 0 failed (original suite, unweakened)
- `node checks/verify-static.mjs` — 37 passed, 0 failed (the previous 1 failure — the bolt.new meta — is now resolved)
- `node tools/check-controller.mjs --source .` — 12 passed, 0 failed, including the previously failing throwing-storage getter case
- Server smoke test: all root files return 200 with correct MIME types; traversal attempt returns 404; missing file returns 404. The dev script was verified via a direct Node invocation because this shell cannot hold a long-lived server open.

**Remaining limits**

No real browser session, owner translation review, other-person testing, or teacher check has occurred — the controller test is an in-memory DOM contract, not a browser. Hosted HTTPS behavior on InfinityFree is still unverified until the site is actually uploaded and the live URL checked.

## Output used
I used the actual Bolt Version 5 export as the repaired source. Its six static files were copied to src through the AI-assisted workflow.

## Problems found
The saved baseline had 12 failing controller cases despite 43 passing helper checks.

## Changes made
Bolt repaired selected-language UI and localized profile paths, storage-property access and menu-label guards, and removed default external social metadata. Its development preview server stays outside the deployed website.

## Verification sources
Bolt's command log is docs/evidence/debugging-output.txt. Separate automated reruns and browser observations are recorded independently. At this stage I had not yet completed my translation review, obtained the friend test or attended teacher checkpoints.
