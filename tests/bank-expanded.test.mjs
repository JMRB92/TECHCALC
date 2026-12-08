import test from 'node:test';
import assert from 'node:assert/strict';
import {EXPANDED_CASES,EXPANDED_FAMILIES,EXPANDED_TOTAL} from '../js/bank-expanded.js';
import {EXTRA_CASES,extraById,checkExtraAnswer} from '../js/bank-originals.js';
import {CORPUS} from '../js/bank-corpus.js';
test('la ampliación contiene 34 modelos y 238 casos resueltos diferentes',()=>{
 assert.equal(EXPANDED_FAMILIES.length,34);
 assert.equal(EXPANDED_TOTAL,238);
 assert.equal(EXPANDED_CASES.length,238);
 assert.equal(new Set(EXPANDED_CASES.map(e=>e.id)).size,238);
 assert.equal(new Set(EXPANDED_CASES.map(e=>e.slug)).size,238);
 assert.equal(new Set(EXPANDED_FAMILIES.map(e=>e.title)).size,34);
 assert.equal(CORPUS.length+1+EXTRA_CASES.length,476);
});
test('todas las fichas muestran fórmula, sustitución, solución y comprobación',()=>{
 for(const ex of EXPANDED_CASES){
  assert.ok(ex.title && ex.statement && ex.sourcePage);
  assert.equal(ex.provenance,'CREACION_PROPIA');
  assert.equal(ex.steps.length,5);
  assert.ok(ex.steps[1].formula && ex.steps[2].substitution);
  assert.ok(ex.steps[3].substitution && ex.steps[4].description);
  assert.ok(Number.isFinite(ex.answer));
  assert.ok(ex.tolerance>=0);
  assert.equal(extraById(ex.id)?.id,ex.id);
  const good=checkExtraAnswer(ex.id,String(ex.answer));
  assert.equal(good.correct,true,ex.id);
  const bad=checkExtraAnswer(ex.id,String(ex.answer+Math.max(1,ex.tolerance*1000)));
  assert.equal(bad.correct,false,ex.id);
 }
});
test('el filtro documental no incluye casos propios',()=>{
 assert.equal(EXPANDED_CASES.filter(e=>e.provenance==='REFERENCIA_DOCUMENTAL').length,0);
 assert.equal(EXTRA_CASES.filter(e=>e.provenance==='REFERENCIA_DOCUMENTAL').length,45);
});
