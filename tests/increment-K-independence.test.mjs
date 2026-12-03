import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {TYPES,newExercise,checkAnswer} from '../js/exercises.js';
const refs=JSON.parse(readFileSync(new URL('../auditorias/datos/auditoria_K/ORACULOS_INDEPENDIENTES_K.json',import.meta.url)));
const gen=JSON.parse(readFileSync(new URL('../auditorias/datos/auditoria_K/GENERADOS_39_ORACULOS_K.json',import.meta.url)));
const close=(v,x)=>typeof x==='number'?typeof v==='number'&&Number.isFinite(v)&&Math.abs(v-x)<=Math.max(.02,Math.abs(x)*3e-5):String(v)===String(x);
for(const c of refs){
 test(`K valor independiente a semilla 0: ${c.id}`,()=>{
  const t=TYPES.find(x=>x.id===c.id);assert.ok(t?.sourcePage);
  const e=newExercise(c.id,0);
  assert.ok(close(e.answer,c.expected),`Esperado ${c.expected}, obtenido ${e.answer}`);
  assert.ok(checkAnswer(e,String(c.expected)).correct);
  assert.ok(c.pagina_visible.length>4&&c.evidence.length>8);
 });
}
for(const c of gen){
 test(`K fórmula externa en tipo generado: ${c.id}`,()=>{
  const t=TYPES.find(x=>x.id===c.id);assert.ok(t&&!t.sourcePage);
  const e=newExercise(c.id,0);
  assert.ok(close(e.answer,c.expected),`Esperado ${c.expected}, obtenido ${e.answer}`);
  assert.ok(checkAnswer(e,String(c.expected)).correct);
 });
}
test('K estados de procedencia y cita no se confunden con aprobación literal',()=>{
 const f=readFileSync(new URL('../js/repository-exercises-f-common.js',import.meta.url),'utf8');
 const app=readFileSync(new URL('../js/app.js',import.meta.url),'utf8');
 assert.ok(!f.includes('reformulados y contrastados.'));
 assert.match(f,/no garantiza equivalencia literal/);
 assert.match(app,/no implica que todos los subapartados estén cotejados literalmente/);
});
test('K accesibilidad: movimiento reducido y foco contrastado',()=>{
 const css=readFileSync(new URL('../css/styles.css',import.meta.url),'utf8');
 assert.match(css,/prefers-reduced-motion: reduce/);
 assert.match(css,/focus-visible/);
});
test('K nueva caché PWA sin modificar namespace histórico de datos',()=>{
 const sw=readFileSync(new URL('../sw.js',import.meta.url),'utf8');
 const store=readFileSync(new URL('../js/storage.js',import.meta.url),'utf8');
 assert.match(sw,/techcalc-v115k-20261129/);assert.match(sw,/techcalc-v115l-20261129/);assert.match(sw,/const VERSION='techcalc-v115[a-z]{1,2}-2026[0-9]+'/);
 assert.match(sw,/techcalc-v115j-20261129/);
 assert.match(store,/techcalc\.v101\./);
});
