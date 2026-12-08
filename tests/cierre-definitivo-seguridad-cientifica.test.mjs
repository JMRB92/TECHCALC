import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {hardness} from '../js/blocks8to13.js';
import {BLOCKS,TOOLS} from '../js/catalog.js';
import {TYPES} from '../js/exercises.js';

const input={mode:'brinell',F:2942,D:10,d:4,energy:60,section:0.8};
const near=(x,y)=>assert.ok(Number.isFinite(x)&&Math.abs(x-y)<1e-10*Math.max(1,Math.abs(y)),`${x} ≠ ${y}`);
test('B9: la modalidad de dureza desconocida no se convierte silenciosamente en Brinell',()=>{
 for(const mode of [undefined,null,'','charppi','brinel','Rockwell','__proto__'])
  assert.throws(()=>hardness({...input,mode}),/Selecciona el ensayo/);
});
test('B9: tres modelos válidos conservan sus unidades y oráculos independientes',()=>{
 const b=hardness(input),v=hardness({...input,mode:'vickers'}),c=hardness({...input,mode:'charpy'});
 near(b.raw,.102*2*2942/(Math.PI*10*(10-Math.sqrt(100-16))));
 near(v.raw,.1891*2942/16);near(c.raw,60/.8);
 assert.match(b.unit,/HBW/);assert.match(v.unit,/HV/);assert.match(c.unit,/J\/cm²/);
});
function emulate(){
 const handlers={};const base='https://colegio.example/techcalc/';let online=false;
 const toUrl=k=>typeof k==='string'?new URL(k,base).href:k.url;
 const fake=(body)=>({ok:true,body,clone(){return fake(body)}});
 const cacheData=new Map([['otra-app',new Map([[base+'js/app.js',fake('CORRUPTO_DE_OTRA_APP')]])]]);
 const caches={
  async open(name){if(!cacheData.has(name))cacheData.set(name,new Map());const map=cacheData.get(name);return{
   async addAll(paths){for(const path of paths)map.set(toUrl(path),fake('TECHCALC '+path));},
   async match(req){return map.get(toUrl(req));},
   async put(req,value){map.set(toUrl(req),value);}
  };},
  async match(req){for(const cache of cacheData.values()){const result=cache.get(toUrl(req));if(result)return result;}},
  async keys(){return [...cacheData.keys()]},async delete(name){return cacheData.delete(name)}
 };
 const self={registration:{scope:base},addEventListener(type,fn){handlers[type]=fn},skipWaiting(){},clients:{claim(){}}};
 const src=readFileSync(new URL('../sw.js',import.meta.url),'utf8');
 vm.runInNewContext(src,{self,caches,URL,Response,location:{origin:'https://colegio.example'},fetch:async req=>{if(!online)throw Error('offline');return fake('red '+toUrl(req));}});
 async function run(type,request){let promise,response;handlers[type]({request,waitUntil:p=>{promise=p},respondWith:p=>{response=p}});return type==='fetch'?response:promise;}
 return {run,setOnline(x){online=x},cacheData,base,src};
}
test('PWA: precaché propio tiene preferencia a otras apps y no sirve contenido ajeno',async()=>{
 const e=emulate();await e.run('install');await e.run('activate');
 const r=await e.run('fetch',{method:'GET',mode:'same-origin',url:e.base+'js/app.js'});
 assert.equal(r.body,'TECHCALC ./js/app.js');
 assert.ok(e.cacheData.has('otra-app'));
 assert.match(e.src,/PREVIOUS_VERSION='techcalc-v115be-20261208'/);
 assert.match(e.src,/VERSION='techcalc-v115be-20261208'/);
});
test('PWA: peticiones fuera del ámbito TECHCALC no son interceptadas',async()=>{
 const e=emulate();await e.run('install');
 for(const url of ['https://colegio.example/otra-app/index.html','https://otro.example/techcalc/index.html']){
  const r=await e.run('fetch',{method:'GET',mode:'same-origin',url});assert.equal(r,undefined);
 }
});
test('PWA: aplicación y contenidos pueden abrirse offline sin alterar el catálogo',async()=>{
 const e=emulate();await e.run('install');await e.run('activate');
 for(const [url,needle] of [[e.base+'index.html','index.html'],[e.base+'js/blocks8to13.js','blocks8to13.js']]){
  const r=await e.run('fetch',{method:'GET',mode:'same-origin',url});assert.ok(r.body.includes(needle));
 }
 assert.equal(BLOCKS.length,13);assert.equal(TOOLS.length,60);assert.equal(TYPES.length,192);
});
