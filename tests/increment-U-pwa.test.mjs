import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import vm from 'node:vm';
const source=readFileSync(new URL('../sw.js',import.meta.url),'utf8');
function simulate(){
 const names=new Map([['techcalc-v115t-20261130',new Map([['./stale','old']])],['otra-app',new Map()]]);
 const handlers={};let claimed=false,skipped=false,connected=true;
 const base='https://colegio.example/techcalc/';const key=r=>typeof r==='string'?new URL(r,base).href:r.url;
 const fake=v=>({ok:true,body:v,clone(){return fake(v)}});
 const caches={
  async open(n){if(!names.has(n))names.set(n,new Map());const m=names.get(n);return {
   async addAll(xs){for(const x of xs){const name=(x==='./'?'index.html':x.replace(/^\.\//,''));assert.ok(existsSync(new URL('../'+name,import.meta.url)),name);m.set(key(x),fake(name))}},
   async put(k,v){m.set(key(k),v)}
  }},async keys(){return [...names.keys()]},async delete(n){return names.delete(n)},
  async match(r){for(const m of names.values())if(m.has(key(r)))return m.get(key(r));return undefined;}
 };
 const self={addEventListener(n,fn){handlers[n]=fn},skipWaiting(){skipped=true},clients:{claim(){claimed=true}}};
 vm.runInNewContext(source,{self,caches,URL,location:{origin:'https://colegio.example'},fetch:async r=>{if(!connected)throw Error('offline');return fake('network '+key(r))}});
 const run=async(n,request)=>{let promise;let response;handlers[n]({request,waitUntil:p=>{promise=p},respondWith:p=>{response=p}});return n==='fetch'?response:promise};
 return {run,names,connected(flag){connected=flag},get claimed(){return claimed},get skipped(){return skipped}};
}
test('U PWA T→U precarga nuevos módulos y no destruye caché de otras apps',async()=>{
 const s=simulate();await s.run('install');await s.run('activate');
 assert.ok(s.claimed&&s.skipped);assert.ok(!s.names.has('techcalc-v115t-20261130'));assert.ok(s.names.has('otra-app'));
 assert.ok(s.names.get(source.match(/const VERSION='([^']+)'/)[1]).has('https://colegio.example/techcalc/js/exercise-search-u.js'));
});
test('U PWA offline sigue abriendo interfaz, ejercicio y módulos preexistentes',async()=>{
 const s=simulate();await s.run('install');await s.run('activate');s.connected(false);
 const nav=await s.run('fetch',{method:'GET',mode:'navigate',url:'https://colegio.example/techcalc/#ejercicios/9/libro-e-b9-area'});
 assert.equal((await nav).body,'index.html');
 const old=await s.run('fetch',{method:'GET',mode:'same-origin',url:'https://colegio.example/techcalc/js/materials-t.js'});
 assert.equal((await old).body,'js/materials-t.js');
 const newModule=await s.run('fetch',{method:'GET',mode:'same-origin',url:'https://colegio.example/techcalc/js/exercise-search-u.js'});
 assert.equal((await newModule).body,'js/exercise-search-u.js');
});
test('U PWA no intercepta datos externos',async()=>{
 const s=simulate();await s.run('install');await s.run('activate');const r=await s.run('fetch',{method:'GET',mode:'same-origin',url:'https://otro.example/app'});assert.equal(r,undefined);
});
