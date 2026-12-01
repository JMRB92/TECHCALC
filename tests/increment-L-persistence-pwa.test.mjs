import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {data} from '../js/storage.js';
const PREFIX='techcalc.v101.';
function store(quotaKey=null){
 const map=new Map();let reject=false;
 return {map,block:(b=true)=>reject=b,getItem:k=>map.get(k)??null,setItem:(k,v)=>{
  if(reject&&k===quotaKey)throw Error('Cuota');map.set(k,String(v));
 },removeItem:k=>map.delete(k)};
}
test('L persistencia: restauración de historial, favoritos y precisión',()=>{
 globalThis.localStorage=store();
 data.setFavorites(['ohm3']);data.setHistory([{tool:'ohm3',form:{u:'12',r:'6'}}]);data.setRecent(['ohm3']);data.setSettings({digits:5});
 const backup=data.export();
 data.setFavorites(['bases']);data.setHistory([]);data.setSettings({digits:0});
 assert.ok(data.import(backup));
 assert.deepEqual(data.favorites(),['ohm3']);
 assert.equal(data.history()[0].form.u,'12');assert.deepEqual(data.settings(),{digits:5});
 assert.deepEqual(data.recent(),['ohm3']);
});
test('L persistencia: rollback ante cuota agotada, sin borrado parcial de originales',()=>{
 globalThis.localStorage=store(PREFIX+'settings');
 data.setFavorites(['bases']);data.setHistory([{tool:'bases',form:{num:'10'}}]);data.setRecent(['bases']);data.setSettings({digits:2});
 const before=[data.favorites(),data.history(),data.recent(),data.settings()];
 const replacement={version:1,favoritos:['ohm3'],historial:[{tool:'ohm3',form:{u:'40'}}],recientes:['ohm3'],ajustes:{digits:7}};
 localStorage.block(true);
 assert.throws(()=>data.import(replacement),/No se pudo restaurar/);
 assert.deepEqual([data.favorites(),data.history(),data.recent(),data.settings()],before);
});
test('L persistencia: no importa copias sin estructura o con grupos excesivos',()=>{
 globalThis.localStorage=store();
 const invalid=[null,{version:2,favoritos:[],historial:[],recientes:[]},
  {version:1,favoritos:['a'.repeat(200)],historial:[],recientes:[]},
  {version:1,favoritos:[],historial:[{tool:'x',form:[]}],recientes:[]},
  {version:1,favoritos:Array(101).fill('a'),historial:[],recientes:[]}];
 invalid.forEach(x=>assert.throws(()=>data.import(x)));
});
function simulateWorker(){
 const js=readFileSync(new URL('../sw.js',import.meta.url),'utf8');
 const active=js.match(/const VERSION='([^']+)'/)?.[1];const handlers={};const contents=new Map([['techcalc-v115l-20261129',new Map([['./index.html',{ok:true,body:'OLD'}]] )]]);
 let networkOnline=true;
 const fake=(body)=>({ok:true,body,clone(){return fake(body)}});
 const caches={
  open:async name=>{
   if(!contents.has(name))contents.set(name,new Map());const map=contents.get(name);
   return {addAll:async paths=>paths.forEach(p=>map.set(p,fake(p==='./index.html'?'LOCAL-L':p))),put:async(k,val)=>map.set(typeof k==='string'?k:k.url,val)};
  },
  keys:async()=>Array.from(contents.keys()),
  delete:async name=>contents.delete(name),
  match:async key=>{
   for(const map of contents.values()){const id=typeof key==='string'?key:key.url;const canonical=id.startsWith('https://app.example.test/')?'./'+id.slice('https://app.example.test/'.length):id;if(map.has(canonical))return map.get(canonical);}
   return undefined;
  }
 };
 const self={addEventListener:(name,fn)=>handlers[name]=fn,skipWaiting:async()=>{},clients:{claim:async()=>{}}};
 const sandbox={self,caches,URL,location:{origin:'https://app.example.test'},
 fetch:async(req)=>{if(!networkOnline)throw Error('offline');return fake(req.url)},Promise};
 vm.runInNewContext(js,sandbox,{filename:'sw.js'});
 const dispatch=async(name,req)=>{
  let done;let resolved;const evt={request:req,waitUntil:p=>{done=p},respondWith:p=>{resolved=p}};
  handlers[name](evt);return name==='fetch'?await resolved:await done;
 };
 return {dispatch,contents,active,setNetwork:s=>networkOnline=s};
}
test('L PWA SIMULADA: instalación precarga módulo de procedencia y elimina caché K',async()=>{
 const s=simulateWorker();await s.dispatch('install');
 assert.ok(s.contents.has(s.active));
 assert.ok(s.contents.get(s.active).has('./js/trazabilidad-l.js'));assert.ok(s.contents.get(s.active).has('./js/trazabilidad-m.js'));
 await s.dispatch('activate');assert.ok(!s.contents.has('techcalc-v115l-20261129'));
});
test('L PWA SIMULADA: navegación offline devuelve página precargada',async()=>{
 const s=simulateWorker();await s.dispatch('install');await s.dispatch('activate');s.setNetwork(false);
 const page=await s.dispatch('fetch',{method:'GET',mode:'navigate',url:'https://app.example.test/bloques'});
 assert.equal(page.body,'LOCAL-L');
});
test('L PWA SIMULADA: recursos estáticos se sirven desde caché',async()=>{
 const s=simulateWorker();await s.dispatch('install');await s.dispatch('activate');s.setNetwork(false);
 const res=await s.dispatch('fetch',{method:'GET',mode:'same-origin',url:'https://app.example.test/js/trazabilidad-l.js'});
 assert.ok(res.body);
 // El mock normaliza las URLs absolutas al recurso relativo precargado.
});
