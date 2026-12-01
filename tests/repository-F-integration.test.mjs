import {test} from 'node:test';import assert from 'node:assert/strict';
import {REPOSITORY_TYPES_F} from '../js/repository-exercises-f.js';
import {newExercise,checkAnswer,TYPES} from '../js/exercises.js';
import {renderExerciseVisual} from '../js/exercise-visuals.js';
import {BLOCKS,TOOLS} from '../js/catalog.js';
import {readFileSync} from 'node:fs';
const root=new URL('../',import.meta.url);
test('F: inventario 48 nuevos, 144 previos y 60 calculadoras, 13 bloques',()=>{
 assert.equal(REPOSITORY_TYPES_F.length,48);assert.equal(TYPES.length,192);assert.equal(TOOLS.length,60);assert.equal(BLOCKS.length,13);
 assert.deepEqual([...new Set(BLOCKS.map(x=>x.id))].sort((a,b)=>a-b),Array.from({length:13},(_,i)=>i+1));
 assert.equal(new Set(TYPES.map(x=>x.id)).size,192);
 for(const [block,num] of [[10,10],[11,11],[12,13],[13,14]])assert.equal(REPOSITORY_TYPES_F.filter(x=>x.block===block).length,num);
});
test('F: 48 tipos, 48 semillas, autocorrección numérica/textual e identificador documental',()=>{
 for(const m of REPOSITORY_TYPES_F)for(let seed=0;seed<48;seed++){
  const ex=newExercise(m.id,seed);assert.deepEqual(ex,newExercise(m.id,seed));
  assert.equal(ex.collection,'repositorio');assert.equal(ex.block,m.block);
  assert.equal(checkAnswer(ex,String(ex.answer)).correct,true,m.id+' '+seed);
  assert.ok(ex.sourcePage.includes('Volumen II')&&ex.steps.length>=3,`fuente ${m.id}`);
  assert.ok(!ex.steps.join(' ').match(/NaN|Infinity|undefined/));
 }
});
test('F: SVG accesibles, con hipótesis, sin mostrar resultado antes de resolver',()=>{
 for(const m of REPOSITORY_TYPES_F){
  const ex=newExercise(m.id,0),svg=renderExerciseVisual(ex);
  assert.match(svg,/<figure/);assert.match(svg,/<svg/);assert.match(svg,/role="img"/);
  assert.match(svg,/<figcaption>/);assert.ok(svg.length>400,m.id);
  assert.ok(!svg.includes('NaN')&&!svg.includes('undefined'));
 }
});
test('F: diferenciación de problemas históricos y supuestos didácticos',()=>{
 for(const m of REPOSITORY_TYPES_F){
  const doc=newExercise(m.id,0),variation=newExercise(m.id,1);
  assert.equal(variation.sourceType,'ADAPTADO');
  assert.equal(doc.sourceType,m.adapted?'ADAPTADO':'ORIGINAL_REFORMULADO');
 }
});
test('F: no aparece una solución numérica de forma intencionada en los gráficos',()=>{
 for(const m of REPOSITORY_TYPES_F){
  const ex=newExercise(m.id,0);const svg=renderExerciseVisual(ex);
  assert.doesNotMatch(svg,/Resultado de referencia|respuesta correcta|SOLUCIÓN:/i);
 }
});
test('F: cache offline versionada incluye módulos nuevos y no duplica recursos',()=>{
 const sw=readFileSync(new URL('../sw.js',import.meta.url),'utf8');
 assert.match(sw,/techcalc-v115[f-z]/); // F y posteriores conservan sus recursos; G usa nueva caché.
 for(const name of ['repository-exercises-f.js','repository-exercises-f10.js','repository-exercises-f11.js','repository-exercises-f12.js','repository-exercises-f13.js','exercise-visuals-f.js'])assert.ok(sw.includes(name));
 const paths=[...sw.matchAll(/"\.\/js\/([^"]+)"/g)].map(x=>x[1]);assert.equal(paths.length,new Set(paths).size);
});
test('F: casos negativos de Routh cumplen condiciones estrictas y no declaran estable',()=>{
 const t='libro-f-b11-estable';
 assert.equal(newExercise(t,2).answer,'NO');assert.equal(newExercise(t,3).answer,'NO');
});
