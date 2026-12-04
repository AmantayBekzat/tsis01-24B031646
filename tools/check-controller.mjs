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

function setup(mode='normal',stored=null,extraIds=[]){
 const ids=Object.fromEntries(['site-nav','subject-list','subject-status','interest-list','project-tech','subject-query','subject-clear',...extraIds].map(id=>[id,new Element({id})]));
 const form=new Element();
 const root=new Element({lang:'kk'}),meta=new Element({content:'initial metadata'});
 const menu=new Element({'aria-expanded':'false','data-i18n-aria-label':'menu.open'});
 const langs=['kk','ru','en'].map(lang=>new Element({'data-lang':lang,'aria-pressed':String(lang==='kk')}));
 const name=new Element({'data-i18n-text':'profile.name'});
 const about=new Element({'data-i18n-text':'profile.about'});
 const heading=new Element({'data-i18n':'subjects.heading'});
 const label=new Element({'data-i18n':'subjects.searchLabel'});
 const events={};
 const document={documentElement:root,title:'initial title',activeElement:null,
  querySelector:selector=>selector==='.subject-search'?form:selector==='.menu-toggle'?menu:selector==='meta[name="description"]'?meta:null,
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
 return {document,ids,menu,form,langs,name,about,heading,label,meta,window,events,saved:()=>saved};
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
check('C-13','Open menu retains translated close label after language changes',()=>{const x=setup();x.menu.fire('click');for(const [index,label] of [[2,'Close menu'],[1,'Закрыть меню'],[0,'Мәзірді жабу']]){x.langs[index].fire('click');assert.equal(x.menu.getAttribute('aria-expanded'),'true');assert.equal(x.menu.getAttribute('aria-label'),label);}});
check('C-14','Search form submit prevents navigation',()=>{const x=setup();let prevented=false;x.form.fire('submit',{preventDefault(){prevented=true;}});assert.equal(prevented,true);});
check('C-15','Navigation link closes actual controller menu',()=>{const x=setup();x.menu.fire('click');x.ids['site-nav'].fire('click',{target:{closest:selector=>selector==='a'?{}:null}});assert.equal(x.menu.getAttribute('aria-expanded'),'false');assert.equal(x.ids['site-nav'].classList.contains('is-open'),false);});
// New design/content regressions supplement the original fifteen cases unchanged.
check('C-16','Three project artifacts render and change language',()=>{const x=setup('normal',null,['artifact-list','plan-list']);for(const i of [2,1,0]){x.langs[i].fire('click');const l=['kk','ru','en'][i];const rows=x.ids['artifact-list'].children;assert.equal(rows.length,3);for(const [j,key] of ['consoleApp','useCase','classDiagram'].entries())assert.equal(rows[j].textContent,x.window.PORTFOLIO_CONTENT.profile.project.artifacts[key][l]);}});
check('C-17','Three future plan rows render and change language',()=>{const x=setup('normal',null,['artifact-list','plan-list']);for(const i of [2,1,0]){x.langs[i].fire('click');const l=['kk','ru','en'][i];const rows=x.ids['plan-list'].children;assert.equal(rows.length,3);rows.forEach((row,j)=>assert.equal(row.textContent,x.window.PORTFOLIO_CONTENT.profile.learningPlan[j][l]));}});
check('C-18','Exactly approved mailto recipient without a sending form',()=>{const html=readFileSync(resolve(source,'index.html'),'utf8');const targets=[...html.matchAll(/href=["'](mailto:[^"']+)["']/g)].map(m=>m[1]);assert.deepEqual(targets,['mailto:amantaybekzat07@gmail.com']);assert.doesNotMatch(html,/<form[^>]+(?:action=["'](?:https?:|mailto:))/i);});
const result={ranAt:new Date().toISOString(),node:process.version,method:'Actual scripts executed with an in-memory DOM contract; not browser/layout/human testing',source,cases,passed:cases.filter(x=>x.pass).length,failed:cases.filter(x=>!x.pass).length};
if(output)writeFileSync(resolve(project,output),JSON.stringify(result,null,2)+'\n');
console.log(`${result.passed} passed, ${result.failed} failed`);
process.exitCode=result.failed?1:0;
