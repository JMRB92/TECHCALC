import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {TYPES,newExercise,checkAnswer} from '../js/exercises.js';
import {BLOCKS,TOOLS} from '../js/catalog.js';
import {data,inspectBackup} from '../js/storage.js';

const text=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
function memory(){const m=new Map();globalThis.localStorage={getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k)};return m;}

for(const seed of [0,1,2,4,9,13,16,24,32,49])test(`W materiales: deformación unitaria diminuta, variante ${seed}, el cero no se admite`,()=>{
 const e=newExercise('libro-e-b9-strain',seed);assert.ok(e.answer>0&&e.answer<.005);
 assert.equal(checkAnswer(e,'0').correct,false);
 assert.equal(checkAnswer(e,String(e.answer)).correct,true);
 assert.equal(checkAnswer(e,(e.answer*.995).toPrecision(13)).correct,true);
 assert.equal(checkAnswer(e,String(e.answer*1.03)).correct,false);
});
test('W cero exacto de potencia reactiva, distinto de 0,001',()=>{
 const e=newExercise('libro-f-b13-r-potencia-reactiva',0);assert.equal(Number(e.answer),0);
 assert.equal(checkAnswer(e,'0').correct,true);
 assert.equal(checkAnswer(e,'0.001').correct,false);
});
for(const [input] of [['0x10'],['Infinity'],['1/2'],['2,1.3'],['NaN'],[''],['  '],['2<script>']])test(`W rechaza formatos no decimales en autocorrección (${JSON.stringify(input)})`,()=>{
 const e={answerType:'number',answer:16,unit:'V',steps:['a','b']};assert.equal(checkAnswer(e,input).valid,false);
});
test('W admite coma decimal y notación científica explícita',()=>{
 const e={answerType:'number',answer:0.000338,unit:'adimensional'};
 assert.equal(checkAnswer(e,'3,38e-4').correct,true);
 assert.equal(checkAnswer(e,'0,000338').correct,true);
});
for(const ex of TYPES.filter(t=>t.block===9))test(`W los ejercicios numéricos de materiales ${ex.id} no aceptan respuestas sin escala`,()=>{
 for(const seed of [0,3,7,11,14,23,48]){
  const e=newExercise(ex.id,seed);if(e.answerType!=='number'||!Number.isFinite(Number(e.answer)))continue;
  assert.equal(checkAnswer(e,String(e.answer)).correct,true);
  if(e.answer!==0&&Math.abs(Number(e.answer))<.5){assert.equal(checkAnswer(e,String(e.answer*1.2)).correct,false);}
 }
});
test('W exportación conserva copia JSON v1 sin alterar historial válido',()=>{
 memory();data.setFavorites(['ohm3']);data.setHistory([{tool:'ohm3',form:{U:'12',I:'2'},value:'6',unit:'Ω',time:'2026-11-30T12:00:00Z'}]);data.setRecent(['ohm3']);data.setSettings({digits:4});
 const b=data.export();assert.equal(b.version,1);assert.equal(b.historial.length,1);assert.equal(b.historial[0].form.U,'12');assert.deepEqual(inspectBackup(b),{favoritos:1,historial:1,recientes:1});
});
for(const [label,payload] of [['JSON ilegible','[{broken'],['registro inválido','[{"tool":"ohm3","value":"3"}]'],['tipo corrupto','{"historial":99}'],['registro excesivo',JSON.stringify(Array.from({length:101},()=>({tool:'ohm3',form:{U:1}}))) ]])test(`W exportación aborta en vez de perder datos: ${label}`,()=>{
 const m=memory();m.set('techcalc.v101.history',payload);assert.throws(()=>data.export(),/No se puede generar una copia/);
 assert.equal(m.get('techcalc.v101.history'),payload);
});
test('W sin almacenamiento local accesible no genera copia vacía engañosa',()=>{
 globalThis.localStorage={getItem(){throw Error('disabled')},setItem(){throw Error('disabled')},removeItem(){throw Error('disabled')}};
 assert.throws(()=>data.export(),/datos locales es ilegible/);
});
test('W exportación de navegador totalmente nuevo tiene esquema válido',()=>{
 memory();const obj=data.export();assert.deepEqual(obj.favoritos,[]);assert.deepEqual(obj.historial,[]);assert.deepEqual(obj.ajustes,{digits:3});
 assert.ok(data.import(obj));
});
test('W navegación inclusiva, teclado numérico y restauración segura están conectados',()=>{
 const app=text('js/app.js');assert.match(app,/inputmode=.*ex\.answerType/);
 assert.match(app,/try\{downloadFile\('TECHCALC_copia_local.json'/);
 assert.match(app,/No se pudo activar el modo sin conexión/);
 assert.match(app,/Saltar al contenido|skip-to-content/);
});
test('W integridad: 13 bloques, 60 herramientas, 192 tipos y caché W completa',()=>{
 assert.equal(BLOCKS.length,13);assert.equal(TOOLS.length,60);assert.equal(TYPES.length,192);
 const sw=text('sw.js');assert.match(sw,/const VERSION='techcalc-v115[a-z]{1,2}-2026[0-9]{4}'/);
 assert.match(sw,/const PREVIOUS_VERSION='techcalc-v115[a-z]{1,2}-2026[0-9]{4}'/);
 const assets=JSON.parse(sw.match(/const ASSETS=(\[[^;]+\]);/)[1]);
 for(const asset of assets)if(asset!=='./')assert.ok(existsSync(new URL('../'+asset.slice(2),import.meta.url)),asset);
 assert.ok(assets.includes('./js/exercises.js')&&assets.includes('./js/storage.js'));
 assert.match(text('js/storage.js'),/const PREFIX = 'techcalc\.v101\.'/);
});
