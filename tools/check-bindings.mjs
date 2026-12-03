// Validate every actual HTML translation binding, including newly added copy.
// This source contract does not replace browser or owner translation review.
import {readFileSync,writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import vm from 'node:vm';
const project=fileURLToPath(new URL('../',import.meta.url));
const args=process.argv.slice(2);
const option=(key,fallback)=>args.includes(key)?args[args.indexOf(key)+1]:fallback;
const source=resolve(project,option('--source','src'));
const output=option('--output',null);
const ctx=vm.createContext({window:{}});
for(const f of ['content.js','app-core.js'])vm.runInContext(readFileSync(resolve(source,f),'utf8'),ctx,{filename:f});
const c=ctx.window.PORTFOLIO_CONTENT,k=ctx.window.PORTFOLIO_CORE;
const html=readFileSync(resolve(source,'index.html'),'utf8');
const bindings=[...html.matchAll(/\b(data-i18n(?:-text|-placeholder|-aria-label)?)=(['"])(.*?)\2/g)].map(x=>({attribute:x[1],path:x[3]}));
const unique=[...new Map(bindings.map(x=>[x.attribute+':'+x.path,x])).values()];
if(!unique.length)throw new Error('No translation bindings found');
const cases=[];
for(const b of unique)for(const lang of ['kk','ru','en']){
 const value=k.resolveText(c.profile,c.ui,b.path,lang);
 const pass=typeof value==='string'&&value.trim().length>0;
 cases.push({...b,lang,pass});
 if(!pass)console.error('FAIL '+b.attribute+' '+b.path+' '+lang);
}
const result={method:'Each actual HTML translation path resolved against current source for all three languages; source contract only',source,ranAt:new Date().toISOString(),uniqueBindings:unique.length,cases,passed:cases.filter(x=>x.pass).length,failed:cases.filter(x=>!x.pass).length};
if(output)writeFileSync(resolve(project,output),JSON.stringify(result,null,2)+'\n');
console.log(`${unique.length} unique bindings, ${result.passed} passed, ${result.failed} failed`);
process.exitCode=result.failed?1:0;
