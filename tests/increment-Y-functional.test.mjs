import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {TYPES,newExercise,checkAnswer} from '../js/exercises.js';
import {data,inspectBackup} from '../js/storage.js';
import {BLOCKS,TOOLS} from '../js/catalog.js';
function memory(){const m=new Map();globalThis.localStorage={getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k)};return m;}
for(const magnitude of [1e-5,1e-8,1e-10,1e-12,1e-15,1e-20,1e-120]){
 test(`Y respuesta no nula extremadamente pequeña (${magnitude}) nunca acepta cero`,()=>{
  const ex={answerType:'number',answer:magnitude,unit:'adimensional',tolerance:.005};
  assert.equal(checkAnswer(ex,'0').correct,false);
  assert.equal(checkAnswer(ex,String(magnitude)).correct,true);
  assert.equal(checkAnswer(ex,String(magnitude*1.005)).correct,true);
  assert.equal(checkAnswer(ex,String(magnitude*1.05)).correct,false);
 });
}
for(const magnitude of [-1e-10,-1e-30])test(`Y respuesta negativa diminuta ${magnitude} tampoco admite cero`,()=>{
 const ex={answerType:'number',answer:magnitude,unit:'adimensional'};
 assert.equal(checkAnswer(ex,'0').correct,false);assert.equal(checkAnswer(ex,String(magnitude)).correct,true);
});
test('Y respuesta realmente igual a cero sigue siendo válida',()=>{
 assert.equal(checkAnswer({answerType:'number',answer:0,unit:'V'},'0').correct,true);
});
for(const property of ['token','prototype','__proto__','extra'])test(`Y importación rechaza ajustes no reconocidos sin tocar la copia: ${property}`,()=>{
 const m=memory();m.set('techcalc.v101.history','[{"tool":"ohm3","form":{"U":"12"},"value":"3"}]');
 const before=[...m.entries()];
 const obj=JSON.parse('{"version":1,"favoritos":[],"historial":[],"recientes":[],"ajustes":{"digits":3,"'+property+'":"irreconocible"}}');
 assert.throws(()=>inspectBackup(obj),/ajustes desconocidos/);
 assert.throws(()=>data.import(obj),/ajustes desconocidos/);
 assert.deepEqual([...m.entries()],before);
});
test('Y importación legada sin ajustes mantiene el esquema v1 y datos anteriores',()=>{
 memory();const obj={version:1,favoritos:['ohm3'],historial:[{tool:'ohm3',form:{U:'12',I:'3'},value:'4'}],recientes:['ohm3']};
 assert.ok(data.import(obj));assert.equal(data.history().length,1);assert.deepEqual(data.favorites(),['ohm3']);
});
test('Y no se pueden escribir ajustes inválidos, pero sí 0 u 8 decimales',()=>{
 const m=memory();assert.equal(data.setSettings({digits:2}),true);const raw=m.get('techcalc.v101.settings');
 for(const val of [{digits:15},{digits:'3'}, {digits:3,otro:'x'}, {}, null, {digits:null}])assert.equal(data.setSettings(val),false);
 assert.equal(m.get('techcalc.v101.settings'),raw);assert.equal(data.setSettings({digits:0}),true);assert.equal(data.setSettings({digits:8}),true);
});
test('Y banco completo: 192 tipos y 100 semillas, respuestas exactas y erróneas',()=>{
 let count=0;
 for(const type of TYPES){for(let seed=1;seed<=100;seed++){
  const ex=newExercise(type.id,seed);
  assert.ok(ex.prompt?.length>5,`${type.id} enunciado ${seed}`);
  assert.ok(ex.steps?.length>0,`${type.id} pasos ${seed}`);
  const right=checkAnswer(ex,String(ex.answer));assert.ok(right.valid&&right.correct,`${type.id} ${seed} exacta`);
  if(ex.answerType==='number'){
   const n=Number(ex.answer);assert.ok(Number.isFinite(n),`${type.id} ${seed} finito`);
   const wrong=n===0?1:n*1.1;
   assert.equal(checkAnswer(ex,String(wrong)).correct,false,`${type.id} ${seed} alteración 10 %`);
  }
  count++;
 }}
 assert.equal(count,19200);assert.equal(BLOCKS.length,13);assert.equal(TOOLS.length,60);
});
test('Y PWA mantiene activos todos los módulos y el espacio local de usuario',()=>{
 const sw=readFileSync(new URL('../sw.js',import.meta.url),'utf8');
 assert.match(sw,/const PREVIOUS_VERSION='techcalc-v115[a-z]{1,2}-2026[0-9]{4}'/);
 assert.match(sw,/const VERSION='techcalc-v115[a-z]{1,2}-2026[0-9]{4}'/);
 const assets=JSON.parse(sw.match(/const ASSETS=(\[[^;]+\]);/)[1]);
 assert.equal(new Set(assets).size,assets.length);
 for(const asset of assets)if(asset!=='./')assert.ok(existsSync(new URL('../'+asset.slice(2),import.meta.url)),asset);
 assert.match(readFileSync(new URL('../js/storage.js',import.meta.url),'utf8'),/const PREFIX = 'techcalc\.v101\.'/);
});

test('Y un control de borrado obsoleto no elimina un historial dañado por otra pestaña',()=>{
 const m=memory();m.set('techcalc.v101.history','[{bad');
 assert.equal(data.clearHistory(),false);assert.equal(m.get('techcalc.v101.history'),'[{bad');
});
test('Y el borrado explícito de historial sano sigue funcionando',()=>{
 const m=memory();const entry={tool:'ohm3',form:{U:'12',I:'3'},value:'4'};
 assert.equal(data.setHistory([entry]),true);assert.equal(data.clearHistory(),true);
 assert.equal(m.get('techcalc.v101.history'),'[]');
});
test('Y la ruta de borrado de la interfaz comprueba los datos justo al confirmar',()=>{
 const app=readFileSync(new URL('../js/app.js',import.meta.url),'utf8');
 assert.match(app,/if\(action==='clear-history'\)\{if\(!data\.historyStatus\(\)\.ok\)/);
 assert.match(app,/if\(data\.clearHistory\(\)\)render\(\)/);
});
