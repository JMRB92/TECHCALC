import test from 'node:test';
import assert from 'node:assert/strict';
import {TYPES,newExercise,checkAnswer} from '../js/exercises.js';
import {TOOLS,BLOCKS} from '../js/catalog.js';
import {PROFUNDIZACION_G} from '../js/theory-g-data.js';
const seeds=[0,1,2,3,4,5,6,7,8,11,12,16,19,23,31,44,55,78,99,123,128,255,512,999];
for(const block of BLOCKS){
 test(`K propiedad científica mínima: todos los ejercicios del bloque ${block.id} en ${seeds.length} semillas`,()=>{
  const types=TYPES.filter(x=>x.block===block.id); assert.ok(types.length);
  for(const type of types){
   for(const seed of seeds){
    const e=newExercise(type.id,seed);
    assert.equal(e.kind,type.id);assert.equal(e.seed,seed);
    assert.ok(typeof e.prompt==='string'&&e.prompt.length>18,`${type.id}: enunciado`);
    assert.ok(Array.isArray(e.steps)&&e.steps.length>0,`${type.id}: resolución`);
    assert.ok(typeof e.answer==='string'||typeof e.answer==='number',`${type.id}: tipo respuesta`);
    if(typeof e.answer==='number')assert.ok(Number.isFinite(e.answer),`${type.id}: resultado no finito`);
    assert.ok(e.unit!==undefined||e.answerType==='text',`${type.id}: unidad o texto`);
    const c=checkAnswer(e,String(e.answer));assert.ok(c.valid&&c.correct,`${type.id}:${seed} no autocorrige`);
    if(type.sourcePage){assert.equal(e.collection,'repositorio');assert.equal(e.sourcePage,type.sourcePage);assert.ok(['ORIGINAL_REFORMULADO','ADAPTADO'].includes(e.sourceType));}
   }
  }
 });
}
test('K preservación semántica 13 / 60 / 192 / 68',()=>{
 assert.equal(BLOCKS.length,13); assert.equal(TOOLS.length,60); assert.equal(TYPES.length,192);
 assert.equal(TYPES.filter(x=>x.sourcePage).length,153);
 assert.equal(Object.values(PROFUNDIZACION_G).reduce((a,v)=>a+v.length,0),68);
});
