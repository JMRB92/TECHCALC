import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {TOOLS,BLOCKS} from '../js/catalog.js';
import {TYPES} from '../js/exercises.js';
import {relatedToolsForExercise,relatedExercisesForTool} from '../js/exercise-tools-v.js';
import {data,inspectBackup} from '../js/storage.js';
import {buildPrintSheet} from '../js/print.js';
import vm from 'node:vm';
const file=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const store=()=>{const m=new Map();globalThis.localStorage={getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)};return m;};
// 13 complete blocks: contextual tool and exercise links never leave the block.
for(let block=1;block<=13;block++)test(`V navegación educativa recíproca en bloque ${block}`,()=>{
 const types=TYPES.filter(t=>t.block===block), tools=TOOLS.filter(t=>t.block===block);
 assert.ok(types.length>0&&tools.length>0);
 for(const type of types){const recommended=relatedToolsForExercise(type,TOOLS);assert.ok(recommended.length>0&&recommended.length<=3);assert.ok(recommended.every(t=>t.block===block&&tools.includes(t)));assert.equal(new Set(recommended.map(x=>x.id)).size,recommended.length);}
 for(const tool of tools){const recommended=relatedExercisesForTool(tool,TYPES);assert.ok(recommended.length>0&&recommended.length<=3);assert.ok(recommended.every(t=>t.block===block&&types.includes(t)));assert.equal(new Set(recommended.map(x=>x.id)).size,recommended.length);}
});
test('V recomendaciones útiles en resiliencia y circuitos',()=>{
 const resilience=TYPES.find(t=>t.title.toLowerCase().includes('resiliencia'));assert.ok(resilience);
 assert.ok(relatedToolsForExercise(resilience,TOOLS).some(t=>t.id==='dureza9'));
 const ohm=TYPES.find(t=>t.title.toLowerCase().includes('resistencia')&&t.block===3);assert.ok(ohm);
 assert.ok(relatedToolsForExercise(ohm,TOOLS).length>0);
});
test('V recomendaciones vacías y límites seguros',()=>{
 assert.deepEqual(relatedToolsForExercise(null,TOOLS),[]);
 assert.deepEqual(relatedExercisesForTool(null,TYPES),[]);
 assert.deepEqual(relatedToolsForExercise({block:99},TOOLS),[]);
 assert.deepEqual(relatedExercisesForTool({block:99},TYPES),[]);
 assert.deepEqual(relatedToolsForExercise(TYPES[0],TOOLS,0),[]);
});
test('V las 60 herramientas tienen hojas de impresión escapadas y completas',()=>{
 for(const t of TOOLS){const html=buildPrintSheet(t,{R:'8',RUnit:'Ω'}, {validity:'valid',value:'2',unit:'Ω',formula:'R = 8/4',steps:['Paso válido'],warning:'Modelo ideal'},BLOCKS.find(b=>b.id===t.block));
 assert.ok(html.includes('Resolución explicada')&&html.includes('Paso válido'),t.id);assert.ok(!html.includes('<script>'),t.id);}
});
test('V la exportación de datos no revela HTML inyectado en campos conocidos',()=>{
 const t=TOOLS[0],b=BLOCKS.find(x=>x.id===t.block);
 const html=buildPrintSheet(t,{R:'<img src=x onerror=alert(1)>',RUnit:'Ω'}, {validity:'valid',value:'<script>ok</script>',unit:'Ω',formula:'<script/>',steps:['<b>danger</b>']},b);
 assert.ok(!html.includes('<img src=x')&&!html.includes('<script>ok')&&!html.includes('<b>danger</b>'));
});
test('V copia JSON con 8 recientes válida sin pérdidas',()=>{
 store();const obj={version:1,favoritos:[],historial:[],recientes:Array.from({length:8},(_,i)=>'id-'+i),ajustes:{digits:4}};
 assert.equal(inspectBackup(obj).recientes,8);data.import(obj);assert.deepEqual(data.recent(),obj.recientes);
});
test('V nueve recientes en copia se rechazan sin truncar datos',()=>{
 store();const obj={version:1,favoritos:[],historial:[],recientes:Array.from({length:9},(_,i)=>'id-'+i),ajustes:{digits:4}};
 assert.throws(()=>data.import(obj),/8 recientes/);assert.deepEqual(data.recent(),[]);
});
for(const digits of [-1,9,2.1,'4',null])test(`V ajustes inválidos (${digits}) se rechazan sin pérdida silenciosa`,()=>{
 store();const backup={version:1,favoritos:[],historial:[],recientes:[],ajustes:{digits}};
 assert.throws(()=>inspectBackup(backup),/decimales incorrecto/);assert.deepEqual(data.history(),[]);
});
test('V la interfaz conserva foco, rutas y recomendaciones escapadas',()=>{
 const app=file('js/app.js');assert.match(app,/relatedToolsForExercise\(type,TOOLS\)/);assert.match(app,/relatedExercisesForTool\(tool,TYPES\)/);assert.match(app,/href="#herramienta\/\$\{esc\(t\.id\)\}"/);assert.match(app,/href="#ejercicios\/\$\{e\.block\}\/\$\{esc\(e\.id\)\}"/);assert.match(app,/contenido-principal'\)\?\.focus/);assert.match(file('js/view.js'),/skip-to-content/);
});
test('V caché tiene todos los módulos y conserva claves de usuario',()=>{
 const sw=file('sw.js'),arr=JSON.parse(sw.match(/const ASSETS=(\[[^;]+\]);/)[1]);
 assert.match(sw,/const PREVIOUS_VERSION='techcalc-v115[a-z]{1,2}-2026[0-9]{4}'/);assert.match(sw,/const VERSION='techcalc-v115[a-z]{1,2}-2026[0-9]{4}'/);
 assert.ok(arr.includes('./js/exercise-tools-v.js'));for(const asset of arr){if(asset==='./')continue;assert.ok(existsSync(new URL('../'+asset.slice(2),import.meta.url)),asset);}
 assert.equal(new Set(arr).size,arr.length);assert.match(file('js/storage.js'),/const PREFIX = 'techcalc\.v101\.'/);
 assert.equal(BLOCKS.length,13);assert.equal(TOOLS.length,60);assert.equal(TYPES.length,192);
});
test('V PWA responde 503 claro cuando no existe recurso offline',async()=>{
 const handlers={};const names=new Map();let online=false;
 const cache={
  async match(){return undefined},async keys(){return [...names.keys()]},async delete(k){return names.delete(k)},
  async open(n){if(!names.has(n))names.set(n,new Map());return{async put(k,v){names.get(n).set(k,v)},async addAll(){}};}
 };
 vm.runInNewContext(file('sw.js'),{self:{addEventListener(n,fn){handlers[n]=fn},clients:{claim(){}},skipWaiting(){}},caches:cache,URL,Response,location:{origin:'https://example.org'},fetch:async()=>{if(!online)throw Error('offline');return new Response('online')}});
 const request={method:'GET',mode:'same-origin',url:'https://example.org/js/falta.js'};
 let result;handlers.fetch({request,respondWith(p){result=p}});
 const response=await result;assert.equal(response.status,503);assert.match(await response.text(),/sin conexión/);
});

test('V enlace de salto accesible no rompe el enrutado SPA',()=>{
 const app=file('js/app.js');assert.match(app,/ev\.target\.closest\('a\.skip-to-content'\)/);
 assert.match(app,/if\(skip\)\{ev\.preventDefault\(\);/);
 assert.match(app,/function route\(\)\{try\{return decodeURIComponent/);
});
