import {test} from 'node:test';
import assert from 'node:assert/strict';
import {REPOSITORY_TYPES_D,SOURCE_TTT_172,SOURCE_TTT_TABLE} from '../js/repository-exercises-d.js';
import {parseTTT} from '../js/heat6.js';
import {newExercise,checkAnswer} from '../js/exercises.js';
test('B6: tabla original del problema 2 p.172-173 transcrita en siete isotermas',()=>{
 assert.equal(REPOSITORY_TYPES_D.filter(t=>t.block===6).length,7);
 assert.equal(SOURCE_TTT_172.length,7);
 assert.deepEqual(SOURCE_TTT_172,[[700,199.5,31623],[650,7.94,125.9],[600,1.58,8.91],[560,.63,6.31],[500,1,15.85],[400,5.01,158.5],[300,100,2818.4]]);
 assert.equal(parseTTT(SOURCE_TTT_TABLE).length,7);
});
test('B6: datos originales para 600°C y clasificación p.171, sin cinética inventada',()=>{
 const expected={'tiempo-inicio':1.58,'tiempo-fin':8.91,dura:7.33,
 'log-inicio':Math.log10(1.58),'log-fin':Math.log10(8.91),situacion:'ENTRE',familia:'PERLITA'};
 for(const [suffix,ref] of Object.entries(expected)){
  const ex=newExercise('libro-d-'+suffix,4);
  if(typeof ref==='number')assert.ok(Math.abs(ex.answer-ref)<1e-8,`${suffix}: ${ex.answer}`);
  else assert.equal(ex.answer,ref);
  assert.ok(ex.diagram);
  assert.equal(checkAnswer(ex,String(ex.answer)).correct,true);
  if(suffix==='familia')assert.equal(ex.sourceType,'ADAPTADO');
  else assert.equal(ex.sourceType,'ORIGINAL_REFORMULADO');
 }
});
test('B6: todas las variantes deterministas, evitando porcentajes y ceros logarítmicos',()=>{
 for(const t of REPOSITORY_TYPES_D.filter(t=>t.block===6))for(let seed=0;seed<90;seed++){
  const e=newExercise(t.id,seed);
  assert.deepEqual(e,newExercise(t.id,seed));
  assert.equal(checkAnswer(e,String(e.answer)).correct,true);
  assert.ok(e.steps.length>=2);
  assert.ok(!e.steps.some(s=>/NaN|Infinity|undefined/.test(s)),t.id);
  if(e.answerType==='number')assert.ok(Number.isFinite(e.answer));
  assert.doesNotMatch(e.prompt,/% transformad(a|o)/i);
 }
});
