import {test} from 'node:test';
import assert from 'node:assert/strict';
import {REPOSITORY_TYPES_D} from '../js/repository-exercises-d.js';
import {newExercise,checkAnswer} from '../js/exercises.js';
const numeric=(a,b)=>Math.abs(a-b)<1e-8;
const tests={fem:105,pabs:3450,pconv:3300,'eta-elec':100*3300/3450,peje:3050,'eta-total':100*3050/3450,pjoule:150,
 'corriente-n':5/.3,'corriente-a':220/.3,'res-arranque':6.3,
 raiz13:(150-Math.sqrt(150*150-4*.3*2400))/(2*.3),
 e13:150-.3*((150-Math.sqrt(150*150-4*.3*2400))/(2*.3)),
 eta13:100*2400/(150*(5+(150-Math.sqrt(150*150-4*.3*2400))/(2*.3))),
 par13:2400*60/(2*Math.PI*1000)};
test('B4: inventario sin duplicados con páginas verificadas 85-106',()=>{
 const a=REPOSITORY_TYPES_D.filter(x=>x.block===4);assert.equal(a.length,14);
 assert.equal(new Set(a.map(x=>x.id)).size,14);
 for(const a1 of a)assert.match(a1.sourcePage,/Volumen I · p\. (85|86|87|105|106)/);
});
test('B4: casos con datos exactos del original resueltos sin redondeos intermedios',()=>{
 for(const [suffix,ans] of Object.entries(tests)){
  const e=newExercise('libro-d-'+suffix,4);
  assert.ok(numeric(e.answer,ans),suffix+': '+e.answer+' vs '+ans);
  assert.equal(e.sourceType,'ORIGINAL_REFORMULADO');
  assert.equal(checkAnswer(e,String(e.answer)).correct,true);
 }
});
test('B4: cuatro variantes y documentación inequívoca',()=>{
 for(const t of REPOSITORY_TYPES_D.filter(t=>t.block===4))for(let seed=0;seed<36;seed++){
  const e=newExercise(t.id,seed);assert.deepEqual(e,newExercise(t.id,seed));
  assert.equal(e.sourceType,seed%4===0?'ORIGINAL_REFORMULADO':'ADAPTADO');
  assert.equal(checkAnswer(e,String(e.answer)).correct,true,`${t.id}: ${seed}`);
  assert.ok(e.steps.length>=3&&e.prompt.length>60);
  assert.ok(!e.steps.some(s=>/NaN|Infinity|undefined/.test(s)),t.id);
 }
});
