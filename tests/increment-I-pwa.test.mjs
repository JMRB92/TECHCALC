import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import vm from 'node:vm';
const sw=readFileSync(new URL('../sw.js',import.meta.url),'utf8');
const currentCache=sw.match(/const VERSION='([^']+)'/)?.[1];
if(!currentCache)throw new Error('No se encontró la versión de caché del servicio');

test('I: actualización simulada de PWA elimina caché H y permite navegar sin red',async()=>{
 const events=new Map(),storage=new Map(),base='https://ejemplo.test/techcalc/';let claiming=false,skipped=false,online=true;
 const toUrl=k=>k instanceof Object&&k.url?k.url:new URL(k,base).href;
 const caches={
  async open(n){if(!storage.has(n))storage.set(n,new Map());const map=storage.get(n);return {
   async addAll(items){for(const x of items){const f=x==='./'?'index.html':x.replace(/^\.\//,'');if(!existsSync(new URL('../'+f,import.meta.url)))throw Error('recurso no encontrado '+f);map.set(toUrl(x),{ok:true,body:f,clone(){return this;}})}},
   async put(k,v){map.set(toUrl(k),v)}
  };},
  async keys(){return [...storage.keys()]},async delete(k){return storage.delete(k)},
  async match(k){for(const m of storage.values())if(m.has(toUrl(k)))return m.get(toUrl(k));return undefined;}
 };
 storage.set('techcalc-v115h-20261129',new Map([['obsolete',{}]]));storage.set('techcalc-v115i-20261129',new Map([['oldI',{}]]));storage.set('unrelated-cache',new Map());
 const self={addEventListener:(name,fn)=>events.set(name,fn),skipWaiting:()=>{skipped=true},clients:{claim:()=>{claiming=true}}};
 const env={self,caches,location:{origin:'https://ejemplo.test',href:base},URL,fetch:async()=>{if(!online)throw Error('sin conexión');return {ok:true,body:'ONLINE',clone(){return this}};}};
 vm.runInNewContext(sw,env,{filename:'sw.js'});
 const when=async(name)=>{let promise;events.get(name)({waitUntil:(p)=>{promise=p}});await promise;};
 await when('install');assert.equal(skipped,true);
 assert.ok(storage.has(currentCache));
 assert.ok(storage.get(currentCache).size>35);
 await when('activate');assert.equal(claiming,true);
 assert.ok(!storage.has('techcalc-v115h-20261129'));assert.ok(!storage.has('techcalc-v115i-20261129'));assert.ok(storage.has('unrelated-cache'));
 online=false;
 const offlineNav={url:base+'ruta-inexistente',method:'GET',mode:'navigate'};
 let response;events.get('fetch')({request:offlineNav,respondWith:p=>{response=p}});
 const fallback=await response;assert.equal(fallback.body,'index.html');
 const external={url:'https://otracosa.test/file',method:'GET',mode:'no-cors'};let intercepted=false;
 events.get('fetch')({request:external,respondWith:()=>{intercepted=true}});assert.equal(intercepted,false);
});
