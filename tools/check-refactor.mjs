// Independent verification of the actual interrupted Bolt refactor.
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync} from 'node:fs';
import vm from 'node:vm';
const root=new URL('../',import.meta.url);
const context=vm.createContext({window:{}});
for(const file of ['content.js','app-core.js']) vm.runInContext(readFileSync(new URL('src/'+file,root),'utf8'),context);
const {PORTFOLIO_CONTENT:c,PORTFOLIO_CORE:k}=context.window;
const results=[];
function test(name,fn){try{fn();results.push({name,pass:true});console.log('PASS '+name);}catch(error){results.push({name,pass:false,error:String(error)});console.error('FAIL '+name+': '+error.message);}}
for(const lang of ['kk','ru','en']){
 test(lang+' selected UI title',()=>assert.equal(k.resolveText(c.profile,c.ui,'title',lang),c.ui[lang].title));
 test(lang+' localized profile about',()=>assert.equal(k.resolveText(c.profile,c.ui,'profile.about',lang),c.profile.about[lang]));
 test(lang+' nested school',()=>assert.equal(k.resolveText(c.profile,c.ui,'profile.education.school',lang),c.profile.education.school[lang]));
 test(lang+' count object',()=>assert.equal(k.resolveText(c.profile,c.ui,'subjects.count',lang),c.ui[lang].subjects.count));
}
for(const path of ['missing.path','profile.missing.path','','profile.missing']) test('unknown '+JSON.stringify(path),()=>assert.equal(k.resolveText(c.profile,c.ui,path,'en'),undefined));
test('unsupported UI language',()=>assert.equal(k.resolveText(c.profile,c.ui,'title','xx'),undefined));
test('unsupported localized profile language',()=>assert.equal(k.resolveText(c.profile,c.ui,'profile.about','xx'),undefined));
function lum(hex){const a=hex.match(/[a-f\d]{2}/gi).map(x=>parseInt(x,16)/255).map(x=>x<=0.04045?x/12.92:((x+0.055)/1.055)**2.4);return a[0]*0.2126+a[1]*0.7152+a[2]*0.0722;}
function contrast(a,b){const x=lum(a),y=lum(b);return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05);}
const css=readFileSync(new URL('src/styles.css',root),'utf8');
const token=css.match(/--ink-faint:\s*(#[a-f\d]{6})/i)[1];
const contrastResults=['#faf8f4','#f3f0e9','#ffffff'].map(background=>({text:token,background,ratio:contrast(token,background)}));
for(const item of contrastResults)test('muted text contrast on '+item.background,()=>assert.ok(item.ratio>=4.5, String(item.ratio)));
const result={date:'2026-12-04',method:'Independent source/helper and calculated WCAG contrast checks; not a browser or human review',results,contrast:contrastResults,passed:results.filter(x=>x.pass).length,failed:results.filter(x=>!x.pass).length};
writeFileSync(new URL('docs/evidence/refactor-independent-results.json',root),JSON.stringify(result,null,2)+'\n');
console.log(`${result.passed} passed, ${result.failed} failed`);
process.exitCode=result.failed?1:0;
