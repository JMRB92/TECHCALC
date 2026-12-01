import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import vm from 'node:vm';
const sw=readFileSync(new URL('../sw.js',import.meta.url),'utf8');
function simulate(){
 const names=new Map([['techcalc-v115p-20261130',new Map([['./stale','old']])],['otro-sitio',new Map()]]);
 const handlers={};let claimed=false,skipped=false,connected=true;
 const base='https://ejemplo.test/techcalc/';
 const key=r=>typeof r==='string'?new URL(r,base).href:r.url;
 const fake=(v)=>({ok:true,body:v,clone(){return fake(v)}});
 const caches={
  async open(n){if(!names.has(n))names.set(n,new Map());const m=names.get(n);return {
   async addAll(xs){for(const x of xs){const name=(x==='./'?'index.html':x.replace(/^\.\//,''));assert.ok(existsSync(new URL('../'+name,import.meta.url)));m.set(key(x),fake(name))}},
   async put(k,v){m.set(key(k),v)}
  }},async keys(){return [...names.keys()]},async delete(n){return names.delete(n)},
  async match(r){for(const m of names.values())if(m.has(key(r)))return m.get(key(r));return undefined;}
 };
 const self={addEventListener(n,fn){handlers[n]=fn},skipWaiting(){skipped=true},clients:{claim(){claimed=true}}};
 vm.runInNewContext(sw,{self,caches,URL,location:{origin:'https://ejemplo.test'},fetch:async r=>{if(!connected)throw Error('offline');return fake('network '+key(r))}});
 const run=async(n,request)=>{let promise;let response;handlers[n]({request,waitUntil:p=>{promise=p},respondWith:p=>{response=p}});return n==='fetch'?response:promise};
 return {run,names,connected(flag){connected=flag},get claimed(){return claimed},get skipped(){return skipped}};
}
test('P PWA simulada: precarga P preservada, versión activa y purga de caché antigua',async()=>{
 const s=simulate();await s.run('install');await s.run('activate');
 assert.ok(s.skipped);assert.ok(s.claimed);
 const sw=readFileSync(new URL('../sw.js',import.meta.url),'utf8');
 const active=sw.match(/const VERSION='([^']+)'/)[1];
 assert.ok(s.names.has(active));
 assert.ok(!s.names.has('techcalc-v115p-20261130'));
 assert.ok(s.names.has('otro-sitio'));
 assert.ok(s.names.get(active).has('https://ejemplo.test/techcalc/js/trazabilidad-p.js'));
});
test('P PWA simulada: offline devuelve la portada y los recursos anteriores',async()=>{
 const s=simulate();await s.run('install');await s.run('activate');s.connected(false);
 const nav=await s.run('fetch',{method:'GET',mode:'navigate',url:'https://ejemplo.test/techcalc/otra'});
 assert.equal((await nav).body,'index.html');
 const script=await s.run('fetch',{method:'GET',mode:'same-origin',url:'https://ejemplo.test/techcalc/js/trazabilidad-n.js'});
 assert.equal((await script).body,'js/trazabilidad-n.js');
});
test('P accesibilidad estática: summary nativo y foco visible en evidencia puntual',()=>{
 const js=readFileSync(new URL('../js/trazabilidad-p.js',import.meta.url),'utf8');
 const css=readFileSync(new URL('../css/styles.css',import.meta.url),'utf8');
 assert.match(js,/<details class="evidencia-l evidencia-p"><summary>/);
 assert.match(js,/<strong>Límite:<\/strong>/);
 assert.match(css,/\.evidencia-p summary:focus-visible/);
 assert.match(css,/prefers-reduced-motion:reduce/);
 assert.match(css,/@media print\{\.evidencia-p/);
});
